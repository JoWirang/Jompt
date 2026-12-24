// The texts of getting the code in Telegram, and the group's. Pure functions, no I/O. The sentences are those of the
// handoff from the JoSe chat (24 Dec 2026, JoSe is free), told in the voice of the shop's cat (a face at the start,
// the signature at the end). HTML parse mode, so a new line is a real new line. The menu screens are in menu-ui.ts.
import "server-only";
import { discordInvite } from "@/lib/prd/config";
import { codeLines, codeTitle, downloadLabel, freeLead, freeTitle, getLabel, madeBy } from "@/lib/discord-bot/jose-free";
import { FOOTER } from "@/lib/discord-bot/look";
import type { Lang } from "@/lib/discord-bot/text";
import { esc } from "./api";

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const SIGNED = `\n\n<i>${FOOTER}</i>`;

export const langFor = (code: string | undefined): Lang => (code?.toLowerCase().startsWith("id") ? "id" : "en");

// The public group, as TELEGRAM_GROUP: "josebyjompt", "@josebyjompt" or "https://t.me/josebyjompt". "" when not set.
export function groupName(): string {
  const v = (process.env.TELEGRAM_GROUP ?? "").trim().replace(/^https:\/\/t\.me\//i, "").replace(/^@/, "").replace(/\/$/, "");
  return /^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(v) ? v : "";
}
export const groupLink = () => (groupName() ? `https://t.me/${groupName()}` : "");
// Opens the private chat with the bot and shows the code there.
export const getLink = (bot: string) => `https://t.me/${bot}?start=jose`;
const invite = () => discordInvite() || "https://discord.gg/sFVxmQgg22";

// Button colours: "success" green, "primary" blue. Telegram apps older than February 2026 show them plain.
type Style = "primary" | "success" | "danger";
export type Button = { text: string; style?: Style } & ({ callback_data: string } | { url: string } | { copy_text: { text: string } });
export const keyboard = (...rows: Button[][]) => ({ inline_keyboard: rows.filter((r) => r.length) });

export const getButton = (lang: Lang): Button => ({ text: getLabel(lang), style: "success", callback_data: `code:${lang}` });

// ---- the code (private chat only) ----

export function codeText(lang: Lang, code: string, used: boolean, download: boolean): string {
  const noLink = !download && groupName() ? T(lang, ` Link unduhannya diumumkan di grup Jompt: ${groupLink()}`, ` The download link is announced in the Jompt group: ${groupLink()}`) : "";
  return `<b>${codeTitle(lang, used)}</b>\n\n${codeLines(lang, { b: (t) => `<b>${t}</b>`, code: (t) => `<code>${esc(t)}</code>` }, code, used, noLink)}${SIGNED}`;
}

// Under the code: download, one press to copy it, and the way back to the menu (as a new message, the code stays).
export const codeKeyboard = (lang: Lang, code: string, url: string | null) =>
  keyboard(url ? [{ text: downloadLabel(lang), style: "primary", url }] : [], [{ text: T(lang, "📋 Salin kode", "📋 Copy code"), copy_text: { text: code } }], [{ text: "🐾 Menu", callback_data: `open:${lang}:home` }]);

export const notMemberText = (lang: Lang) =>
  T(lang, "😺 Meong! Kodenya khusus anggota grup Jompt. Gabung dulu, lalu tekan <b>Sudah gabung</b>.", "😺 Meow! The code is for members of the Jompt group. Join first, then press <b>I joined</b>.");
export const joinKeyboard = (lang: Lang) =>
  keyboard(groupLink() ? [{ text: T(lang, "👥 Gabung grup", "👥 Join the group"), style: "primary", url: groupLink() }] : [], [{ text: T(lang, "✅ Sudah gabung", "✅ I joined"), style: "success", callback_data: `code:${lang}` }]);
export const againKeyboard = (lang: Lang) => keyboard([getButton(lang)]);

// ---- the group (a code is never sent there) ----

export const groupText = (lang: Lang) => `😺 <b>${freeTitle(lang)}</b>\n${T(lang, "Ambil kodemu lewat chat pribadi dengan bot.", "Get your code in a private chat with the bot.")}`;
export const groupKeyboard = (lang: Lang, bot: string) => keyboard([{ text: getLabel(lang), style: "success", url: getLink(bot) }]);

// When somebody joins the group. names: the newcomers, already escaped and linked.
export const greetingText = (names: string) =>
  [
    `😻 <b>Miaw, selamat datang,</b> ${names}<b>!</b>`,
    "Senang kamu gabung di Jompt. Kenalan dulu di sini, ya. JoSe gratis untuk anggota, ambil lewat tombol di bawah.",
    "",
    "🇬🇧 <b>Welcome!</b> Glad you are here. Say hi, and get JoSe free with the button below.",
    "",
    `<i>${FOOTER}</i>`,
  ].join("\n");

// Posted once by /pasang, for the owner to pin. One message for both languages: the group is mixed.
export function pinnedText(): string {
  return [
    "🐾 <b>JoSe by Jompt</b>",
    `😺 <b>${freeTitle("id")}</b> ${freeLead("id")}`,
    "Ambil kodemu lewat bot (tombol di bawah), bukan lewat chat pribadi dengan orang lain.",
    `Discord: ${invite()}`,
    "",
    "⚠️ Admin tidak pernah menghubungi duluan dan tidak pernah meminta kode, kata sandi, atau uang.",
    "Jangan membagikan kode JoSe, kata sandi, atau nomor kartu. Jangan berjualan di sini.",
    "",
    `🇬🇧 <b>${freeTitle("en")}</b> ${freeLead("en")} Get your code from the bot (button below), not from people in private messages.`,
    "Admins never message you first and never ask for codes, passwords or money. Do not share JoSe codes, passwords or card numbers, and do not sell anything here.",
    "",
    `<i>${madeBy("id")}</i>`,
    `<i>${madeBy("en")}</i>`,
  ].join("\n");
}
export const pinnedKeyboard = (bot: string) => keyboard([{ text: "🎁 Dapatkan JoSe gratis · Get JoSe free", style: "success", url: getLink(bot) }]);
