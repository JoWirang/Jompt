// The door to the JoSe account server: the service binding JOSE_AKUN to the Worker "jose-akun", entrypoint BotDiscord
// (handoffs from the JoSe chat: 23 Dec 2026 for the role, 24 Dec 2026 when JoSe became free). `user` is the Discord user
// id as a string. The bot never receives an email address or a name, and keeps no code.
import "server-only";
import { discord, type BotConfig } from "./api";
import type { FreeDoor } from "./jose-free";
import type { ReleaseDoor } from "./jose-release";
import { slug, VERIFIED_ROLE } from "./names";

export interface RoleChange {
  user: string;
  role: boolean; // true: give the role, false: take it
}

export interface BotDiscord extends FreeDoor, ReleaseDoor {
  connectMember(typed: { code: string; user: string }): Promise<
    | { result: "connected"; active: boolean; paidUntil: number | null } // paidUntil is null now that JoSe is free
    | { result: "wrong_code" } // unknown, used or too old
    | { result: "slow_down"; waitMs: number } // too many wrong codes from this member
  >;
  /** Whose role is not as it should be: at most 20. The same answer comes again until it is reported done. */
  roleChanges(): Promise<{ changes: RoleChange[] }>;
  rolesDone(done: RoleChange[]): Promise<{ ok: true }>;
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

// Both roles with one call: the JoSe role (the JoSe rooms; JOSE_BUYER_ROLE_ID, or the role called "Pembeli" until the
// owner renames it, then "JoSe"; an emoji in front is fine) and the role that opens the Jompt rooms
// (JOSE_MEMBER_ROLE_ID, or the role called Kitten). A role that does not exist is null.
export async function rolesOf(cfg: BotConfig): Promise<{ jose: string | null; verified: string | null }> {
  const id = (name: string) => {
    const fixed = (process.env[name] ?? "").trim();
    return /^\d{15,21}$/.test(fixed) ? fixed : null;
  };
  let jose = id("JOSE_BUYER_ROLE_ID");
  let verified = id("JOSE_MEMBER_ROLE_ID");
  if (jose && verified) return { jose, verified };
  const roles = await discord<{ id: string; name: string }[]>("GET", `/guilds/${cfg.guildId}/roles`, cfg.token);
  jose ??= roles.find((r) => slug(r.name) === "pembeli")?.id ?? roles.find((r) => slug(r.name) === "jose")?.id ?? null;
  verified ??= roles.find((r) => slug(r.name) === VERIFIED_ROLE)?.id ?? null;
  return { jose, verified };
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
