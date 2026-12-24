// The door to the JoSe account server (the Worker "jose-akun"), which decides who may have the role Pembeli.
// It is a Cloudflare service binding (JOSE_AKUN in wrangler.jsonc): an inner door that the internet cannot
// reach, so there is no address and no key to keep. The bot never sees an email address, a purchase code or a
// name of the buyer: only a short code that the buyer typed, their Discord user id, and who should have the role.
import "server-only";
import { discord, type BotConfig } from "./api";
import type { TopUpDone, TopUpRefused, Wallet, WalletPay } from "./jose-wallet";
import { slug, VERIFIED_ROLE } from "./names";

export interface RoleChange {
  user: string;
  role: boolean; // true: give the role, false: take it
}

export interface BotDiscord {
  /** Someone typed a code. `user` is the Discord user id from the interaction, as a string. */
  connectMember(typed: { code: string; user: string }): Promise<
    | { result: "connected"; active: boolean; paidUntil: number | null } // milliseconds; null = no end date
    | { result: "wrong_code" } // unknown, used or too old
    | { result: "slow_down"; waitMs: number } // too many wrong codes from this member
  >;
  /** Whose role is not as it should be: at most 20. The same answer comes again until it is reported done. */
  roleChanges(): Promise<{ changes: RoleChange[] }>;
  /** What was given (true) or taken (false). */
  rolesDone(done: RoleChange[]): Promise<{ ok: true }>;
  /** Whether this member can be offered a renewal, and until when their account is paid (milliseconds). */
  customer(member: { user: string }): Promise<{ canRenew: boolean; paidUntil: number | null }>;
  // Selling (handoff of 23 Dec 2026). The server makes the sale, its amount and the QR picture, and knows when the
  // money is in. The bot only shows the QR and writes the answer. (The server still has `deliver`, the old manual
  // way; it is not used any more.)
  /** A member wants to buy, or wants a new QR. Asked again within 3 days and still unpaid: the same sale, the same
   *  amount, and its 15 minutes start again. Throws "no_qris" (the shop is not set up) or "busy" (too many open sales). */
  openSale(wish: { user: string; renew: boolean }): Promise<OpenSale | { result: "cannot_renew" }>; // renew: true, but the account is not clear
  /** The thread the bot made for that sale. */
  placeSale(where: { order: string; place: string }): Promise<{ ok: boolean }>;
  /** Paid and not yet written to the buyer: at most 20. The same answer comes again until salesTold is called. */
  salesToTell(): Promise<{ sales: PaidSale[]; adminSeen?: number | null }>;
  /** Written where the buyer sees it. */
  salesTold(orders: string[]): Promise<{ ok: true }>;
  /** Unpaid and the QR runs out within 5 minutes: at most 20. The same answer comes again until salesReminded. */
  salesEnding(): Promise<{ sales: { order: string; user: string; place: string; until: number; topup?: boolean }[]; adminSeen?: number | null }>;
  /** The reminder is in the thread. A QR that is opened again later is reminded of again. */
  salesReminded(orders: string[]): Promise<{ ok: true }>;
  /** ONLY after the owner pressed that they saw the money come in. */
  confirmSale(sale: { order: string; asNew?: boolean }): Promise<{ result: "done" | "held" | "unknown" }>; // unknown: older than 90 days
  // The wallet (handoff of 24 Dec 2026). The balance of a Discord member is separate from the one of a Telegram buyer.
  wallet(who: { user: string }): Promise<Wallet>;
  /** Like openSale, for a top-up: the same amount asked again gives the same QR. */
  openTopUp(wish: { user: string; amount: number }): Promise<OpenSale | TopUpRefused>;
  /** Takes the price from the balance and makes the code, both or neither. The same `request` pays once. The sale then
   *  comes through salesToTell, without a place until the bot has made a thread and called placeSale. */
  payFromWallet(wish: { user: string; renew: boolean; request: string }): Promise<WalletPay>;
}

export interface OpenSale {
  result: "open";
  order: string;
  amount: number; // rupiah; only this sale's for 7 days, which is how the server knows who paid
  qris: string;
  picture: Uint8Array; // a PNG, ready to send
  until: number; // milliseconds: how long the QR is shown as good. A payment after that is still recognised.
  place: string | null; // the thread id, null when there is none yet
  adminSeen?: number | null; // when JoSe Admin, which reads the payments, was last heard from (jose-admin.ts)
}

export interface PaidSale {
  order: string;
  user: string;
  place: string | null;
  answer: { result: "code"; code: string; months: number; download: string | null } | { result: "renewed"; paidUntil: number } | TopUpDone;
}

const CF_CONTEXT = Symbol.for("__cloudflare-context__");

// scripts/check-discord-bot.ts puts a stand-in here; in the Worker it stays empty and the binding is used.
export const akunHooks: { door?: BotDiscord | null } = {};

export function joseDoor(): BotDiscord | null {
  if (akunHooks.door !== undefined) return akunHooks.door;
  const ctx = (globalThis as Record<symbol, { env?: Record<string, unknown> } | undefined>)[CF_CONTEXT];
  const door = ctx?.env?.JOSE_AKUN as Partial<BotDiscord> | undefined;
  return door && typeof door.connectMember === "function" && typeof door.roleChanges === "function" && typeof door.rolesDone === "function" ? (door as BotDiscord) : null;
}

// Both roles with one call: Pembeli (the JoSe rooms; JOSE_BUYER_ROLE_ID, or the role called "Pembeli", an emoji in
// front is fine) and the role that opens the Jompt rooms (JOSE_MEMBER_ROLE_ID, or the role called Kitten). A role
// that does not exist is null.
export async function rolesOf(cfg: BotConfig): Promise<{ buyer: string | null; verified: string | null }> {
  const id = (name: string) => {
    const fixed = (process.env[name] ?? "").trim();
    return /^\d{15,21}$/.test(fixed) ? fixed : null;
  };
  let buyer = id("JOSE_BUYER_ROLE_ID");
  let verified = id("JOSE_MEMBER_ROLE_ID");
  if (buyer && verified) return { buyer, verified };
  const roles = await discord<{ id: string; name: string }[]>("GET", `/guilds/${cfg.guildId}/roles`, cfg.token);
  buyer ??= roles.find((r) => slug(r.name) === "pembeli")?.id ?? null;
  verified ??= roles.find((r) => slug(r.name) === VERIFIED_ROLE)?.id ?? null;
  return { buyer, verified };
}

// Gives a role; false (and a line in the log, without the member) when Discord refuses.
export async function giveRole(cfg: BotConfig, user: string, role: string): Promise<boolean> {
  try {
    await discord("PUT", `/guilds/${cfg.guildId}/members/${user}/roles/${role}`, cfg.token);
    return true;
  } catch (err) {
    console.error("A role could not be given", err instanceof Error ? err.message : err);
    return false;
  }
}

export const isUserId = (v: unknown): v is string => typeof v === "string" && /^\d{15,21}$/.test(v);
