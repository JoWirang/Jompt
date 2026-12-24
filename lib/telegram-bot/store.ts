// The little the Telegram bot keeps: which updates it has taken, because Telegram sends one again when the answer is
// slow. No code, no name and no chat is kept: the code lives on the account server and is asked for each time.
// (The table telegram_orders of the shop that was is left as it is.)
import "server-only";
import { q as dbq } from "@/lib/db";

export interface TelegramStore {
  /** False when this update was already taken. */
  firstSight(updateId: number): Promise<boolean>;
  cleanUp(): Promise<void>;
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
  };
}

// scripts/check-telegram-bot.ts puts a list in memory here; in the Worker it stays empty (the real database).
export const telegramStoreHooks: { store?: TelegramStore } = {};
const real = sqlStore(dbq);
export const tgStore = (): TelegramStore => telegramStoreHooks.store ?? real;
