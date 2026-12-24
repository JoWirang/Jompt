// Tells Telegram where the webhook is. Runs from the cron and does nothing until both the bot token and the door to
// the account server are there, and nothing again while Telegram has the right address. The webhook secret is made
// from the token, so the owner has one secret to set, not two.
import "server-only";
import { SITE } from "@/lib/site";
import { telegramDoor } from "./akun";
import { botToken, tg } from "./api";

const ALLOWED = ["message", "callback_query"];
export const webhookUrl = () => `${SITE.url}/api/telegram`;

export async function webhookSecret(): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(botToken()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signed = await crypto.subtle.sign("HMAC", key, enc.encode("jompt telegram webhook"));
  return [...new Uint8Array(signed)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

interface WebhookInfo {
  url: string;
  allowed_updates?: string[];
  last_error_date?: number;
  last_error_message?: string;
}

const private_ = { type: "all_private_chats" };
const groups = { type: "all_group_chats" };

export async function setupTelegram(): Promise<{ state: "waiting" | "ok" | "set" }> {
  if (!botToken() || !telegramDoor()) return { state: "waiting" };
  const info = await tg<WebhookInfo>("getWebhookInfo");
  // Telegram being turned away lately means it has another secret, from an older token.
  const refused = Boolean(info.last_error_date && Date.now() / 1000 - info.last_error_date < 15 * 60 && /\b40[13]\b/.test(info.last_error_message ?? ""));
  const same = info.url === webhookUrl() && ALLOWED.every((a) => info.allowed_updates?.includes(a)) && info.allowed_updates?.length === ALLOWED.length;
  if (same && !refused) return { state: "ok" };
  await tg("setMyCommands", { scope: private_, commands: [{ command: "start", description: "Mulai" }] });
  await tg("setMyCommands", { scope: private_, language_code: "en", commands: [{ command: "start", description: "Start" }] });
  await tg("setMyCommands", { scope: groups, commands: [{ command: "beli", description: "Beli JoSe lewat bot" }] });
  await tg("setMyCommands", { scope: groups, language_code: "en", commands: [{ command: "beli", description: "Buy JoSe through the bot" }] });
  await tg("setWebhook", { url: webhookUrl(), secret_token: await webhookSecret(), allowed_updates: ALLOWED });
  return { state: "set" };
}
