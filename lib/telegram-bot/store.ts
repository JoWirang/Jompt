// The little the Telegram bot keeps for itself. Telegram does not let a bot read its old messages back, so for each
// order it remembers the buyer's language, their display name, which messages hold the QR and its reminder (so that they
// can be taken out of the chat), whether the code went out
// and which message holds it (/recover copies that message again, so the code itself is never kept here). No code, no
// email address and no money data is kept here: those stay on the account server.
import "server-only";
import { q as dbq } from "@/lib/db";
import type { Lang } from "@/lib/discord-bot/text";

export interface TgOrder {
  order: string;
  user: string;
  lang: Lang;
  name: string;
  kind: "n" | "r" | "t"; // buy, renew, top up the wallet
  amount: number | null;
  qrMessage: number | null;
  reminderMessage: number | null;
  delivered: boolean;
  codeMessage: number | null; // the message with the purchase code, once sent
  download: string | null; // the link of the download button under it
  created: number; // milliseconds
}

export interface SentSale {
  kind: "n" | "r" | "t";
  codeMessage: number | null;
  download: string | null;
}

export interface TelegramStore {
  /** False when this update was already taken: Telegram sends one again when the answer is slow. */
  firstSight(updateId: number): Promise<boolean>;
  get(orders: string[]): Promise<Map<string, TgOrder>>;
  save(o: Pick<TgOrder, "order" | "user" | "lang" | "name" | "kind" | "amount" | "qrMessage">): Promise<void>;
  /** The reminder of this order's QR. */
  reminded(order: string, message: number): Promise<void>;
  /** These orders have no QR and no reminder in the chat any more. */
  forgetQr(orders: string[]): Promise<void>;
  /** The newest orders of one buyer first. */
  list(user: string, limit: number): Promise<TgOrder[]>;
  /** Orders of the last 7 days, not delivered yet, whose QR is still in the chat; newest first. */
  openQrs(limit: number): Promise<TgOrder[]>;
  /** This order's QR message has no picture any more. It is still taken out of the chat later, like a reminder. */
  closedQr(order: string): Promise<void>;
  /** Before sending a code: false when another run is sending it right now, or it has been sent. */
  claim(order: string, user: string): Promise<boolean>;
  release(order: string): Promise<void>;
  delivered(order: string, sent: SentSale): Promise<void>;
  /** True the first time: the owner is told once that a buyer has blocked the bot. */
  firstBlock(order: string): Promise<boolean>;
  cleanUp(): Promise<void>;
}

export type Q = <T = Record<string, unknown>>(text: string, params?: unknown[]) => Promise<T[]>;

const COLUMNS = `order_id, user_id, lang, name, kind, amount, qr_message, reminder_message, code_message, download,
  delivered_at is not null as delivered, (extract(epoch from created_at) * 1000)::bigint as created`;

interface Row {
  order_id: string;
  user_id: string;
  lang: string;
  name: string;
  kind: string;
  amount: number | null;
  qr_message: string | null;
  reminder_message: string | null;
  code_message: string | null;
  download: string | null;
  delivered: boolean;
  created: string | number;
}

const toOrder = (r: Row): TgOrder => ({
  order: r.order_id,
  user: r.user_id,
  lang: r.lang === "en" ? "en" : "id",
  name: r.name,
  kind: r.kind === "r" || r.kind === "t" ? r.kind : "n",
  amount: r.amount,
  qrMessage: r.qr_message === null ? null : Number(r.qr_message),
  reminderMessage: r.reminder_message === null ? null : Number(r.reminder_message),
  delivered: r.delivered,
  codeMessage: r.code_message === null ? null : Number(r.code_message),
  download: r.download,
  created: Number(r.created),
});

export function sqlStore(q: Q): TelegramStore {
  return {
    async firstSight(updateId) {
      return (await q(`insert into telegram_updates (id) values ($1::bigint) on conflict (id) do nothing returning id`, [updateId])).length > 0;
    },
    async get(orders) {
      if (!orders.length) return new Map();
      const rows = await q<Row>(`select ${COLUMNS} from telegram_orders where order_id in (select jsonb_array_elements_text($1::jsonb))`, [JSON.stringify(orders)]);
      return new Map(rows.map((r) => [r.order_id, toOrder(r)]));
    },
    async save(o) {
      await q(
        `insert into telegram_orders (order_id, user_id, lang, name, kind, amount, qr_message) values ($1, $2, $3, $4, $5, $6::int, $7::bigint)
         on conflict (order_id) do update set lang = excluded.lang, name = excluded.name, kind = excluded.kind, amount = excluded.amount, qr_message = excluded.qr_message, reminder_message = null`,
        [o.order, o.user, o.lang, o.name, o.kind, o.amount, o.qrMessage],
      );
    },
    async reminded(order, message) {
      await q(`update telegram_orders set reminder_message = $2::bigint where order_id = $1`, [order, message]);
    },
    async forgetQr(orders) {
      if (orders.length) await q(`update telegram_orders set qr_message = null, reminder_message = null where order_id in (select jsonb_array_elements_text($1::jsonb))`, [JSON.stringify(orders)]);
    },
    async list(user, limit) {
      return (await q<Row>(`select ${COLUMNS} from telegram_orders where user_id = $1 order by created_at desc limit $2::int`, [user, limit])).map(toOrder);
    },
    async openQrs(limit) {
      return (
        await q<Row>(`select ${COLUMNS} from telegram_orders where delivered_at is null and qr_message is not null and created_at > now() - interval '7 days' order by created_at desc limit $1::int`, [limit])
      ).map(toOrder);
    },
    async closedQr(order) {
      await q(`update telegram_orders set reminder_message = qr_message, qr_message = null where order_id = $1`, [order]);
    },
    async claim(order, user) {
      const rows = await q(
        `insert into telegram_orders (order_id, user_id, sending_at) values ($1, $2, now())
         on conflict (order_id) do update set sending_at = now()
           where telegram_orders.delivered_at is null and (telegram_orders.sending_at is null or telegram_orders.sending_at < now() - interval '2 minutes')
         returning order_id`,
        [order, user],
      );
      return rows.length > 0;
    },
    async release(order) {
      await q(`update telegram_orders set sending_at = null where order_id = $1`, [order]);
    },
    async delivered(order, sent) {
      await q(`update telegram_orders set delivered_at = now(), sending_at = null, kind = $2, code_message = $3::bigint, download = $4 where order_id = $1`, [order, sent.kind, sent.codeMessage, sent.download]);
    },
    async firstBlock(order) {
      return (await q(`update telegram_orders set blocked_at = now() where order_id = $1 and blocked_at is null returning order_id`, [order])).length > 0;
    },
    async cleanUp() {
      await q(`delete from telegram_updates where at < now() - interval '2 days'`);
    },
  };
}

// scripts/check-telegram-bot.ts puts a table in memory here; in the Worker it stays empty (the real database).
export const telegramStoreHooks: { store?: TelegramStore } = {};
const real = sqlStore(dbq);
export const tgStore = (): TelegramStore => telegramStoreHooks.store ?? real;
