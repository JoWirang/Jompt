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

// What the group reads is Indonesian only, with an "English" button under it.

// When somebody joins the group. names: the newcomers, already escaped and linked.
export const greetingText = (names: string) =>
  [`😻 <b>Miaw, selamat datang,</b> ${names}<b>!</b>`, "Senang kamu gabung di Jompt. Kenalan dulu di sini, ya. JoSe gratis untuk anggota, ambil lewat tombol di bawah.", "", `<i>${FOOTER}</i>`].join("\n");
// "English" under a greeting. A group cannot show one person another text, but it can open a small window for whoever
// pressed (200 characters at most, no formatting): handle.ts does that.
export const GREETING_EN = "hi:en";
export const greetingInEnglish = (name: string) => `😻 Hi ${name.slice(0, 40)}! Welcome to Jompt. Say hi to everyone. JoSe is free for members: get it with the button under the greeting.`;
export const greetingKeyboard = (bot: string) => keyboard([{ text: "🎁 Dapatkan JoSe gratis", style: "success", url: getLink(bot) }], [{ text: "English", callback_data: GREETING_EN }]);

// Posted by /pasang, for the owner to pin. "English" under it opens the private chat, which shows the same in English.
export function pinnedText(lang: Lang = "id"): string {
  return [
    "🐾 <b>JoSe by Jompt</b>",
    `😺 <b>${freeTitle(lang)}</b> ${freeLead(lang)}`,
    T(lang, "Ambil kodemu lewat bot (tombol di bawah), bukan lewat chat pribadi dengan orang lain.", "Get your code from the bot (button below), not from people in private messages."),
    `Discord: ${invite()}`,
    "",
    T(lang, "⚠️ Admin tidak pernah menghubungi duluan dan tidak pernah meminta kode, kata sandi, atau uang.", "⚠️ Admins never message you first and never ask for codes, passwords or money."),
    T(lang, "Jangan membagikan kode JoSe, kata sandi, atau nomor kartu. Jangan berjualan di sini.", "Do not share JoSe codes, passwords or card numbers, and do not sell anything here."),
    "",
    `<i>${madeBy(lang)}</i>`,
  ].join("\n");
}
// What that "English" opens the private chat with: "/start aturan-en".
export const PINNED_EN_START = "aturan-en";
export const pinnedKeyboard = (bot: string) => keyboard([{ text: "🎁 Dapatkan JoSe gratis", style: "success", url: getLink(bot) }], [{ text: "English", url: `https://t.me/${bot}?start=${PINNED_EN_START}` }]);
