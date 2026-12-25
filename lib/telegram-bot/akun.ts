// The door to the JoSe account server for the Telegram bot: the service binding JOSE_TELEGRAM to the Worker
// "jose-akun", entrypoint BotTelegram (handoff from the JoSe chat, 24 Dec 2026: JoSe is free). `user` is the Telegram
// user id as a string of digits. The bot keeps no code; asking again gives the same one.
import "server-only";
import type { FreeDoor } from "@/lib/discord-bot/jose-free";
import type { ReleaseDoor } from "@/lib/discord-bot/jose-release";

// The news of a new version (release.ts) is counted for Telegram apart from Discord.
export type BotTelegram = FreeDoor & ReleaseDoor;

const CF_CONTEXT = Symbol.for("__cloudflare-context__");

// scripts/check-telegram-bot.ts puts a stand-in here; in the Worker it stays empty and the binding is used.
export const telegramAkunHooks: { door?: BotTelegram | null } = {};

export function telegramDoor(): BotTelegram | null {
  if (telegramAkunHooks.door !== undefined) return telegramAkunHooks.door;
  const ctx = (globalThis as Record<symbol, { env?: Record<string, unknown> } | undefined>)[CF_CONTEXT];
  const door = ctx?.env?.JOSE_TELEGRAM as Partial<BotTelegram> | undefined;
  return door && typeof door.freeCode === "function" ? (door as BotTelegram) : null;
}
