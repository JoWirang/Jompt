// Tells Telegram where the webhook is, and what the bot's "/" menu holds. Runs from the cron and does nothing until
// both the bot token and the door to the account server are there, and nothing again while Telegram has the right
// address and commands. The webhook secret is made from the token, so the owner has one secret to set, not two.
import "server-only";
import { SITE } from "@/lib/site";
import { telegramDoor } from "./akun";
import { botToken, tg } from "./api";
import { COMMANDS } from "./menu-ui";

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

const commandList = (lang: "id" | "en") => COMMANDS.map((c) => ({ command: c.command, description: c[lang] }));

// English unless the reader's Telegram is Indonesian, like the menu itself.
async function setCommands(): Promise<void> {
  await tg("setMyCommands", { scope: private_, commands: commandList("en") });
  await tg("setMyCommands", { scope: private_, language_code: "en", commands: commandList("en") });
  await tg("setMyCommands", { scope: private_, language_code: "id", commands: commandList("id") });
  await tg("setMyCommands", { scope: groups, commands: [{ command: "beli", description: "Buy JoSe through the bot" }] });
  await tg("setMyCommands", { scope: groups, language_code: "en", commands: [{ command: "beli", description: "Buy JoSe through the bot" }] });
  await tg("setMyCommands", { scope: groups, language_code: "id", commands: [{ command: "beli", description: "Beli JoSe lewat bot" }] });
}

async function commandsCurrent(): Promise<boolean> {
  const now = await tg<{ command: string; description: string }[]>("getMyCommands", { scope: private_, language_code: "id" });
  return Array.isArray(now) && JSON.stringify(now.map((c) => [c.command, c.description])) === JSON.stringify(commandList("id").map((c) => [c.command, c.description]));
}

// What a newcomer reads above the Start button. Written only while the bot has none, so that a text the owner puts
// there with BotFather stays.
export const ABOUT = {
  en: {
    description: "The official Jompt shop 🐾\nJoSe: all your Muse agents in one group chat, on your Windows laptop.\nRp 20,000 per month. Pay by QR, the code arrives by itself.\n\nPress Start to open the menu.",
    short: "The official Jompt shop: buy JoSe, pay by QR, get the code by itself.",
  },
  id: {
    description: "Toko resmi Jompt 🐾\nJoSe: semua agent Muse kamu dalam satu obrolan grup, di laptop Windows.\nRp 20.000 per bulan. Bayar lewat QR, kodenya dikirim otomatis.\n\nTekan Start untuk buka menu.",
    short: "Toko resmi Jompt: beli JoSe, bayar lewat QR, kode dikirim otomatis.",
  },
};

async function describe(): Promise<void> {
  const now = await tg<{ description?: string }>("getMyDescription");
  if (now?.description !== "") return;
  await tg("setMyDescription", { description: ABOUT.en.description });
  await tg("setMyDescription", { description: ABOUT.id.description, language_code: "id" });
  await tg("setMyShortDescription", { short_description: ABOUT.en.short });
  await tg("setMyShortDescription", { short_description: ABOUT.id.short, language_code: "id" });
}

export async function setupTelegram(): Promise<{ state: "waiting" | "ok" | "set" }> {
  if (!botToken() || !telegramDoor()) return { state: "waiting" };
  const info = await tg<WebhookInfo>("getWebhookInfo");
  // Telegram being turned away lately means it has another secret, from an older token.
  const refused = Boolean(info.last_error_date && Date.now() / 1000 - info.last_error_date < 15 * 60 && /\b40[13]\b/.test(info.last_error_message ?? ""));
  const same = info.url === webhookUrl() && ALLOWED.every((a) => info.allowed_updates?.includes(a)) && info.allowed_updates?.length === ALLOWED.length;
  // Looks only, unless something is out of date. The texts are no reason to fail the run.
  await describe().catch((err) => console.error("JoSe Telegram description could not be set", err instanceof Error ? err.message.slice(0, 200) : "error"));
  const commands = await commandsCurrent();
  if (same && !refused) {
    if (commands) return { state: "ok" };
    await setCommands();
    return { state: "set" };
  }
  await setCommands();
  await tg("setWebhook", { url: webhookUrl(), secret_token: await webhookSecret(), allowed_updates: ALLOWED });
  return { state: "set" };
}
