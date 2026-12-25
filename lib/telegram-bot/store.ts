// The little the Telegram bot keeps: which updates it has taken, because Telegram sends one again when the answer is
// slow. No code, no name and no chat is kept: the code lives on the account server and is asked for each time.
// Also which version news went to the group (release.ts). (The table telegram_orders of the shop that was is left as it is.)
import "server-only";
import { q as dbq } from "@/lib/db";

export interface TelegramStore {
  /** False when this update was already taken. */
  firstSight(updateId: number): Promise<boolean>;
  cleanUp(): Promise<void>;
  /** Takes a version's news for the group: "mine" to send it, "sent" when it is there, "unsure" when a send got no answer. */
  claimNews(version: string): Promise<"mine" | "sent" | "unsure">;
  newsSent(version: string): Promise<void>;
  /** Telegram refused it, so it may be tried again. */
  freeNews(version: string): Promise<void>;
}

export type Q = <T = Record<string, unknown>>(text: string, params?: unknown[]) => Promise<T[]>;

export function sqlStore(q: Q): TelegramStore {
  return {
    async firstSight(updateId) {
      return (await q(`insert into telegram_updates (id) values ($1::bigint) on conflict (id) do nothing returning id`, [updateId])).length > 0;
    },
    async cleanUp() {
      await q(`delete from telegram_updates where at < now() - interval '2 days'`);
    },
    async claimNews(version) {
      if ((await q(`insert into telegram_news (version) values ($1) on conflict (version) do nothing returning version`, [version])).length) return "mine";
      const [row] = await q<{ sent: boolean }>(`select sent from telegram_news where version = $1`, [version]);
      return row?.sent ? "sent" : "unsure";
    },
    async newsSent(version) {
      await q(`insert into telegram_news (version, sent) values ($1, true) on conflict (version) do update set sent = true, at = now()`, [version]);
    },
    async freeNews(version) {
      await q(`delete from telegram_news where version = $1 and not sent`, [version]);
    },
  };
}

// scripts/check-telegram-bot.ts puts a list in memory here; in the Worker it stays empty (the real database).
export const telegramStoreHooks: { store?: TelegramStore } = {};
const real = sqlStore(dbq);
export const tgStore = (): TelegramStore => telegramStoreHooks.store ?? real;
