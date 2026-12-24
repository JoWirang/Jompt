// The door to the JoSe account server for the Telegram shop: the service binding JOSE_TELEGRAM to the Worker
// "jose-akun", entrypoint BotTelegram (handoff from the JoSe chat, 24 Dec 2026). The server makes the sale, its
// amount and the QR picture, and knows when the money is in; the bot only shows and sends. `user` is the buyer's
// Telegram user id as a string of digits. Telegram and Discord sales are separate: this door only answers about
// Telegram buyers. In a private chat the chat id is the user id, so there is no placeSale here.
import "server-only";
import type { TopUpDone, TopUpRefused, Wallet, WalletPay } from "@/lib/discord-bot/jose-wallet";

export interface TelegramSale {
  result: "open";
  order: string;
  amount: number; // rupiah
  qris: string;
  picture: Uint8Array; // PNG 520 x 520, ready to send
  until: number; // milliseconds. A payment after that is still recognised.
  adminSeen?: number | null; // when JoSe Admin, which reads the payments, was last heard from (jose-admin.ts)
}

export interface TelegramPaidSale {
  order: string;
  user: string;
  answer: { result: "code"; code: string; months: number; download: string | null } | { result: "renewed"; paidUntil: number } | TopUpDone;
}

export interface BotTelegram {
  customer(who: { user: string }): Promise<{ canRenew: boolean; paidUntil: number | null }>;
  /** Asked again within 3 days and still unpaid: the same sale and amount, and its 15 minutes start again.
   *  Throws "no_qris" or "busy". */
  openSale(wish: { user: string; renew: boolean }): Promise<TelegramSale | { result: "cannot_renew" }>;
  /** Paid and not yet sent: at most 20. The same answer comes again until salesTold is called. */
  salesToTell(): Promise<{ sales: TelegramPaidSale[]; adminSeen?: number | null }>;
  salesTold(orders: string[]): Promise<{ ok: true }>;
  /** Unpaid and the QR runs out within 5 minutes. The same answer comes again until salesReminded. */
  salesEnding(): Promise<{ sales: { order: string; user: string; until: number; topup?: boolean }[]; adminSeen?: number | null }>;
  salesReminded(orders: string[]): Promise<{ ok: true }>;
  /** ONLY after the owner pressed that they saw the money come in. */
  confirmSale(sale: { order: string; asNew?: boolean }): Promise<{ result: "done" | "held" | "unknown" }>;
  // The wallet. The balance of a Telegram buyer is separate from the one of a Discord member.
  wallet(who: { user: string }): Promise<Wallet>;
  /** Like openSale, for a top-up: the same amount asked again gives the same QR. */
  openTopUp(wish: { user: string; amount: number }): Promise<TelegramSale | TopUpRefused>;
  /** Takes the price from the balance and makes the code, both or neither. The same `request` pays once. */
  payFromWallet(wish: { user: string; renew: boolean; request: string }): Promise<WalletPay>;
}

const CF_CONTEXT = Symbol.for("__cloudflare-context__");

// scripts/check-telegram-bot.ts puts a stand-in here; in the Worker it stays empty and the binding is used.
export const telegramAkunHooks: { door?: BotTelegram | null } = {};

export function telegramDoor(): BotTelegram | null {
  if (telegramAkunHooks.door !== undefined) return telegramAkunHooks.door;
  const ctx = (globalThis as Record<symbol, { env?: Record<string, unknown> } | undefined>)[CF_CONTEXT];
  const door = ctx?.env?.JOSE_TELEGRAM as Partial<BotTelegram> | undefined;
  return door && typeof door.openSale === "function" && typeof door.salesToTell === "function" && typeof door.confirmSale === "function" ? (door as BotTelegram) : null;
}
