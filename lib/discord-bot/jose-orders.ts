// The Discord shop's index of orders, for /history, /profile and /recover: who bought what, in which thread, and which
// message holds the code. The sale itself stays on the account server, and no code or money data is kept here. Writing
// is never allowed to stop a sale: a row that could not be written only means a shorter history.
import "server-only";
import { q as dbq } from "@/lib/db";

export interface DcOrder {
  order: string;
  user: string;
  thread: string | null;
  kind: "n" | "r" | "t"; // buy, renew, top up the wallet
  amount: number | null;
  message: string | null; // the message with the purchase code, once written
  delivered: boolean;
  created: number; // milliseconds
}

export interface OpenedOrder {
  order: string;
  user: string;
  thread: string;
  kind: "n" | "r" | "t";
  amount: number;
}

export interface WrittenOrder {
  order: string;
  user: string;
  thread: string;
  kind: "n" | "r" | "t";
  message: string | null;
}

export interface OrderIndex {
  opened(o: OpenedOrder): Promise<void>;
  written(list: WrittenOrder[]): Promise<void>;
  /** The newest orders of one buyer first. */
  list(user: string, limit: number): Promise<DcOrder[]>;
  /** Threads of the last 7 days whose sale has not been written yet, newest first: a QR may still be in them. */
  openThreads(limit: number): Promise<string[]>;
  /** A paid sale without a thread, noted the first time it is seen: the thread the bot made for it, if any, and since
   *  when it has been known (milliseconds). */
  unplaced(o: { order: string; user: string; kind: "n" | "r" | "t" }): Promise<{ thread: string | null; since: number }>;
}

export type Q = <T = Record<string, unknown>>(text: string, params?: unknown[]) => Promise<T[]>;

export function sqlOrders(q: Q): OrderIndex {
  return {
    async opened(o) {
      await q(
        `insert into discord_orders (order_id, user_id, thread_id, kind, amount) values ($1, $2, $3, $4, $5::int)
         on conflict (order_id) do update set thread_id = excluded.thread_id, kind = excluded.kind, amount = excluded.amount`,
        [o.order, o.user, o.thread, o.kind, o.amount],
      );
    },
    async written(list) {
      if (!list.length) return;
      await q(
        `insert into discord_orders (order_id, user_id, thread_id, kind, message_id, delivered_at)
         select x."order", x."user", x.thread, x.kind, x.message, now()
           from jsonb_to_recordset($1::jsonb) as x("order" text, "user" text, thread text, kind text, message text)
         on conflict (order_id) do update set thread_id = excluded.thread_id, kind = excluded.kind,
           message_id = coalesce(excluded.message_id, discord_orders.message_id), delivered_at = coalesce(discord_orders.delivered_at, now())`,
        [JSON.stringify(list)],
      );
    },
    async unplaced(o) {
      const rows = await q<{ thread_id: string | null; since: string | number }>(
        `insert into discord_orders (order_id, user_id, kind) values ($1, $2, $3)
         on conflict (order_id) do update set order_id = excluded.order_id
         returning thread_id, (extract(epoch from created_at) * 1000)::bigint as since`,
        [o.order, o.user, o.kind],
      );
      return { thread: rows[0]?.thread_id ?? null, since: Number(rows[0]?.since ?? 0) };
    },
    async openThreads(limit) {
      const rows = await q<{ thread_id: string }>(
        `select thread_id from discord_orders where delivered_at is null and thread_id is not null and created_at > now() - interval '7 days'
         group by thread_id order by max(created_at) desc limit $1::int`,
        [limit],
      );
      return rows.map((r) => r.thread_id);
    },
    async list(user, limit) {
      const rows = await q<{ order_id: string; user_id: string; thread_id: string | null; kind: string; amount: number | null; message_id: string | null; delivered: boolean; created: string | number }>(
        `select order_id, user_id, thread_id, kind, amount, message_id, delivered_at is not null as delivered,
                (extract(epoch from created_at) * 1000)::bigint as created
           from discord_orders where user_id = $1 order by created_at desc limit $2::int`,
        [user, limit],
      );
      return rows.map((r) => ({ order: r.order_id, user: r.user_id, thread: r.thread_id, kind: r.kind === "r" || r.kind === "t" ? r.kind : "n", amount: r.amount, message: r.message_id, delivered: r.delivered, created: Number(r.created) }));
    },
  };
}

// scripts/check-discord-bot.ts puts a table in memory here; in the Worker it stays empty (the real database).
export const orderHooks: { index?: OrderIndex } = {};
const real = sqlOrders(dbq);
export const orderIndex = (): OrderIndex => orderHooks.index ?? real;
