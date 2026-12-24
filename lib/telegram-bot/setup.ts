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
  await tg("setMyCommands", { scope: groups, commands: [{ command: "jose", description: "Get JoSe for free" }] });
  await tg("setMyCommands", { scope: groups, language_code: "en", commands: [{ command: "jose", description: "Get JoSe for free" }] });
  await tg("setMyCommands", { scope: groups, language_code: "id", commands: [{ command: "jose", description: "Dapatkan JoSe gratis" }] });
}

async function commandsCurrent(): Promise<boolean> {
  const now = await tg<{ command: string; description: string }[]>("getMyCommands", { scope: private_, language_code: "id" });
  return Array.isArray(now) && JSON.stringify(now.map((c) => [c.command, c.description])) === JSON.stringify(commandList("id").map((c) => [c.command, c.description]));
}

// What a newcomer reads above the Start button. Written while the bot has none, or still has one from the shop (the price,
// paying by QR); any other text the owner puts there with BotFather stays.
export const ABOUT = {
  en: {
    description: "The official Jompt bot 🐾\nJoSe: all your Muse agents in one chat, for Windows 10 and 11.\nFree for members of the Jompt group.\nJoSe is made by Jompt and is not affiliated with Meta or Muse.\n\nPress Start to get your code.",
    short: "JoSe by Jompt: free for members of the Jompt group.",
  },
  id: {
    description: "Bot resmi Jompt 🐾\nJoSe: semua agent Muse kamu dalam satu obrolan, untuk Windows 10 dan 11.\nGratis untuk anggota grup Jompt.\nJoSe dibuat oleh Jompt, tidak terkait dengan Meta atau Muse.\n\nTekan Start untuk ambil kodemu.",
    short: "JoSe by Jompt: gratis untuk anggota grup Jompt.",
  },
};

const outdated = (text: string | undefined): boolean => text === "" || /Rp\s?20|(pay by|bayar lewat) QR/i.test(text ?? "");

async function describe(): Promise<void> {
  for (const lang of ["en", "id"] as const) {
    const where = lang === "en" ? {} : { language_code: lang };
    if (outdated((await tg<{ description?: string }>("getMyDescription", where))?.description)) await tg("setMyDescription", { description: ABOUT[lang].description, ...where });
    if (outdated((await tg<{ short_description?: string }>("getMyShortDescription", where))?.short_description)) await tg("setMyShortDescription", { short_description: ABOUT[lang].short, ...where });
  }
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
