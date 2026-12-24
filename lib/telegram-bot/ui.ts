// The texts of buying and paying in the Telegram shop, and the group's. Pure functions, no I/O. The sentences are the
// table of the handoff from the JoSe chat (24 Dec 2026), told in the voice of the shop's cat
// (a face at the start, the signature at the end; the sentences themselves stay). HTML parse mode, so a new line is a
// real new line. The menu screens are in menu-ui.ts.
import "server-only";
import { discordInvite } from "@/lib/prd/config";
import { SITE } from "@/lib/site";
import { rupiah, steps } from "@/lib/discord-bot/jose-ui";
import { FOOTER } from "@/lib/discord-bot/look";
import type { Lang } from "@/lib/discord-bot/text";
import { esc } from "./api";

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const k = (lang: Lang, kind: "n" | "r") => `${lang}:${kind}`;
const SIGNED = `\n\n<i>${FOOTER}</i>`;
// Added to a QR while JoSe Admin is off: the payment is not read by itself then.
const manualNote = (lang: Lang) =>
  `\n\n${T(
    lang,
    "😿 <b>Pengecekan otomatis lagi mati.</b> Sesudah bayar, tekan <b>Saya sudah bayar</b> supaya dicek manual. Bisa lebih lama dari biasanya.",
    "😿 <b>Automatic checking is off right now.</b> After paying, press <b>I have paid</b> so it is checked by hand. It can take longer than usual.",
  )}`;

export const langFor = (code: string | undefined): Lang => (code?.toLowerCase().startsWith("id") ? "id" : "en");

// TELEGRAM_JUAL=tidak (or off, no, 0, false, mati) takes the buy buttons away. Paid sales are still sent.
export const selling = (): boolean => !/^(tidak|no|off|0|false|mati)$/i.test((process.env.TELEGRAM_JUAL ?? "").trim());

// The public group, as TELEGRAM_GROUP: "josebyjompt", "@josebyjompt" or "https://t.me/josebyjompt". "" when not set.
export function groupName(): string {
  const v = (process.env.TELEGRAM_GROUP ?? "").trim().replace(/^https:\/\/t\.me\//i, "").replace(/^@/, "").replace(/\/$/, "");
  return /^[A-Za-z][A-Za-z0-9_]{3,31}$/.test(v) ? v : "";
}
export const groupLink = () => (groupName() ? `https://t.me/${groupName()}` : "");
export const buyLink = (bot: string) => `https://t.me/${bot}?start=beli`;
const invite = () => discordInvite() || "https://discord.gg/sFVxmQgg22";

// Button colours: "success" green, "primary" blue. Telegram apps older than February 2026 show them plain.
type Style = "primary" | "success" | "danger";
export type Button = { text: string; style?: Style } & ({ callback_data: string } | { url: string } | { copy_text: { text: string } });
export const keyboard = (...rows: Button[][]) => ({ inline_keyboard: rows.filter((r) => r.length) });

export const buyButton = (lang: Lang): Button => ({ text: T(lang, "🛒 Beli 1 bulan", "🛒 Buy 1 month"), style: "success", callback_data: `buy:${k(lang, "n")}` });
export const renewButton = (lang: Lang): Button => ({ text: T(lang, "🔁 Perpanjang 1 bulan", "🔁 Renew for 1 month"), style: "primary", callback_data: `buy:${k(lang, "r")}` });

// ---- buying ----

export const closedText = (lang: Lang) => T(lang, "🙀 Meong, penjualan JoSe lagi tutup. Coba lagi nanti.", "🙀 Meow, JoSe is not on sale right now. Try again later.");
export const cannotOpenText = (lang: Lang) => T(lang, "😿 Meong, tokonya sedang tidak bisa dibuka. Coba lagi sebentar lagi.", "😿 Meow, the shop cannot be opened right now. Try again in a moment.");
export const busyText = (lang: Lang) => T(lang, "🐾 QR-mu sedang dibuat, tunggu sebentar.", "🐾 Your QR is being made, one moment.");

const clock = (lang: Lang, ms: number) => new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(ms);
export const dayText = (lang: Lang, ms: number) => new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" }).format(ms);

export function qrText(lang: Lang, kind: "n" | "r", amount: number, until: number, manual = false): string {
  const sum = rupiah(lang, amount);
  const at = clock(lang, until);
  const head = `😺 <b>${kind === "r" ? T(lang, "Meong! Bayar perpanjangan 1 bulan", "Meow! Pay for your 1-month renewal") : T(lang, "Meong! Bayar JoSe 1 bulan", "Meow! Pay for 1 month of JoSe")}</b>\n<i>${steps(lang, 2)}</i>\n\n`;
  const waiting = manual ? manualNote(lang) : `\n\n😽 <i>${T(lang, "Kucingnya nungguin di sini, ya.", "The cat waits right here.")}</i>`;
  return head + (lang === "id"
    ? [
        `Scan QR ini. Jumlahnya sudah terisi: <b>${sum}</b>.`,
        "Buka Telegram di HP yang sama? Simpan gambarnya, lalu pilih dari galeri di aplikasi bank atau e-wallet kamu.",
        "Nama yang muncul harus <b>Jompt</b>. Jangan ubah jumlahnya, karena dari situ kami mengenali pembayaranmu.",
        `${kind === "r" ? `Kabar perpanjangannya dikirim di sini, ${manual ? "sesudah dicek" : "otomatis"}.` : `Kodenya dikirim di sini, ${manual ? "sesudah dicek" : "otomatis"}.`} Berlaku sampai ${at} WIB.`,
      ].join("\n")
    : [
        `Scan this QR. The amount is already filled in: <b>${sum}</b>.`,
        "Reading this on the phone you pay with? Save the picture and pick it from the gallery in your bank or e-wallet app.",
        "The name shown must be <b>Jompt</b>. Please do not change the amount: it is how we recognise your payment.",
        `${kind === "r" ? `Your renewal is confirmed here ${manual ? "after the check" : "by itself"}.` : `Your code arrives here ${manual ? "after the check" : "by itself"}.`} Good until ${at} (Jakarta time). QRIS works with Indonesian banks and e-wallets.`,
      ].join("\n")) + waiting;
}

const newQr = (lang: Lang, kind: "n" | "r", order: string): Button => ({ text: T(lang, "🔄 QR baru", "🔄 New QR"), style: "primary", callback_data: `qr:${k(lang, kind)}:${order}` });

export const qrKeyboard = (lang: Lang, kind: "n" | "r", order: string) => keyboard([{ text: T(lang, "✅ Saya sudah bayar", "✅ I have paid"), style: "success", callback_data: `paid:${k(lang, kind)}:${order}` }], [newQr(lang, kind, order)]);

export function reminderText(lang: Lang, kind: "n" | "r", manual = false): string {
  const renew = kind === "r";
  const ask = renew
    ? T(lang, "😼 <b>Meong!</b> QR kamu habis 5 menit lagi. Masih mau perpanjang?", "😼 <b>Meow!</b> Your QR runs out in 5 minutes. Still want to renew?")
    : T(lang, "😼 <b>Meong!</b> QR kamu habis 5 menit lagi. Masih mau beli?", "😼 <b>Meow!</b> Your QR runs out in 5 minutes. Still want to buy?");
  const how = T(lang, "Bayar sekarang, atau tekan <b>QR baru</b>.", "Pay now, or press <b>New QR</b>.");
  const wait = manual
    ? T(lang, "Sudah bayar? Tekan <b>Saya sudah bayar</b> di pesan QR, karena pengecekan otomatis lagi mati.", "Already paid? Press <b>I have paid</b> on the QR message, because automatic checking is off.")
    : renew
      ? T(lang, "Sudah bayar? Tunggu saja, kabarnya dikirim otomatis.", "Already paid? Just wait, the news arrives by itself.")
      : T(lang, "Sudah bayar? Tunggu saja, kodenya dikirim otomatis.", "Already paid? Just wait, your code arrives by itself.");
  return `${ask} ${how} ${wait}`;
}
export const reminderKeyboard = (lang: Lang, kind: "n" | "r", order: string) => keyboard([newQr(lang, kind, order)]);

export function cannotRenewText(lang: Lang): string {
  return T(
    lang,
    "🙀 <b>Meong, akunmu belum ketemu.</b>\nJoSe kamu belum tersambung ke Telegram ini. Tekan <b>Beli 1 bulan</b>, lalu pakai kodenya di JoSe dengan email dan kata sandi lamamu. Akunmu bertambah 1 bulan, dan lain kali bisa langsung diperpanjang dari sini.",
    "🙀 <b>Meow, we cannot find your account yet.</b>\nYour JoSe is not connected to this Telegram yet. Press <b>Buy 1 month</b>, then use the code in JoSe with the email and password you already have. Your account gets 1 more month, and next time you can renew right here.",
  );
}
export const buyKeyboard = (lang: Lang) => keyboard([buyButton(lang)]);

// ---- paid ----

export function codeText(lang: Lang, code: string, download: boolean): string {
  // The account server gives the link (its setting UNDUHAN); without one there is no button, so say where to look.
  const noLink = !download && groupName() ? T(lang, ` Link unduhannya diumumkan di grup Jompt: ${groupLink()}`, ` The download link is announced in the Jompt group: ${groupLink()}`) : "";
  const thanks = `😻 <b>${T(lang, "Purr... makasih ya!", "Purr... thank you!")}</b>\n`;
  return thanks + (lang === "id"
    ? [
        `Pembayaran diterima. Ini kode pembelianmu: <code>${esc(code)}</code> (ketuk untuk menyalin).`,
        `1. Unduh dan pasang JoSe.${noLink}`,
        "2. Tekan <b>Baru beli, atau lupa kata sandi?</b>",
        "3. Isi email, tempel kodenya, lalu buat kata sandi.",
        "Jangan kirim kode ini ke orang lain.",
      ].join("\n")
    : [
        `Payment received. This is your purchase code: <code>${esc(code)}</code> (tap to copy).`,
        `1. Download and install JoSe.${noLink}`,
        "2. Press <b>Just bought it, or forgot your password?</b>",
        "3. Fill in your email, paste the code, and make a password.",
        "Do not send this code to anybody.",
      ].join("\n")) + SIGNED;
}

export const downloadLink = (url: string | null): string | null => (url && /^https:\/\/\S+$/.test(url) ? url : null);
const downloadButton = (lang: Lang, url: string): Button => ({ text: T(lang, "⬇️ Unduh JoSe", "⬇️ Download JoSe"), style: "primary", url });
// Under the code: download, and one press to copy it.
export const codeKeyboard = (lang: Lang, code: string, url: string | null) => keyboard(url ? [downloadButton(lang, url)] : [], [{ text: T(lang, "📋 Salin kode", "📋 Copy code"), copy_text: { text: code } }]);
// Under a code that was sent again (/recover): the bot does not keep the code, so only the download button.
export const downloadKeyboard = (lang: Lang, url: string) => keyboard([downloadButton(lang, url)]);

export const renewedText = (lang: Lang, paidUntil: number) =>
  `😻 <b>${T(lang, "Purr... makasih ya!", "Purr... thank you!")}</b>\n` +
  T(
    lang,
    `Pembayaran diterima. JoSe kamu aktif sampai <b>${dayText(lang, paidUntil)}</b>. Kalau JoSe-nya terkunci, tekan <b>Cek lagi</b> di sana.`,
    `Payment received. Your JoSe is active until <b>${dayText(lang, paidUntil)}</b>. If JoSe is locked, press <b>Check again</b> there.`,
  ) +
  SIGNED;

export const seenText = (lang: Lang) => T(lang, "😸 Meong, pembayaranmu sudah masuk. Kabarnya ada di chat ini.", "😸 Meow, we have your payment. The news is in this chat.");
export const followsText = (lang: Lang) => T(lang, "😸 Meong, pembayaranmu sudah masuk. Kabarnya menyusul di sini sebentar lagi.", "😸 Meow, we have your payment. It follows here in a moment.");

export function notSeenText(lang: Lang, kind: "n" | "r", told: boolean, manual = false): string {
  const first = T(lang, "🙀 Pembayaranmu belum terlihat.", "🙀 We cannot see your payment yet.");
  const then = manual ? T(lang, "Pengecekan otomatis lagi mati, jadi harus dicek manual.", "Automatic checking is off, so it has to be checked by hand.") : kind === "r" ? T(lang, "Kabarnya dikirim di sini otomatis begitu masuk.", "Your renewal is confirmed here by itself once we do.") : T(lang, "Kodenya dikirim di sini otomatis begitu masuk.", "Your code arrives here by itself once we do.");
  return `${first} ${then}${told ? T(lang, " Kami juga sudah diberi tahu.", " We have been told too.") : ""} 🐾`;
}

// ---- the group ----

export const groupBuyText = (lang: Lang) => T(lang, "😺 Meong! Beli JoSe lewat chat pribadi dengan bot.", "😺 Meow! Buy JoSe in a private chat with the bot.");
export const groupBuyKeyboard = (lang: Lang, bot: string) => keyboard([{ text: T(lang, "🛒 Beli JoSe", "🛒 Buy JoSe"), style: "success", url: buyLink(bot) }]);

// Posted once by /pasang, for the owner to pin. One message for both languages: the group is mixed.
export function pinnedText(): string {
  return [
    "🐾 <b>JoSe by Jompt</b>",
    "😺 Semua agent Muse kamu dalam satu obrolan grup, di laptop Windows.",
    "Rp 20.000 per bulan, satu akun untuk satu laptop. Tidak ada pemotongan otomatis.",
    "Beli lewat bot (tombol di bawah), bukan lewat chat pribadi.",
    `Discord: ${invite()}`,
    "",
    "⚠️ Admin tidak pernah menghubungi duluan dan tidak pernah meminta kode, kata sandi, atau transfer ke rekening.",
    "Jangan membagikan kode pembelian, kata sandi, atau nomor kartu. Jangan berjualan yang lain.",
    "",
    "🇬🇧 All your Muse agents in one group chat, on your Windows laptop. Rp 20,000 per month, one account for one laptop. Nothing is charged automatically. Buy through the bot (button below), not through private messages.",
    "Admins never message you first and never ask for codes, passwords or bank transfers. Do not share purchase codes, passwords or card numbers, and do not sell anything else.",
  ].join("\n");
}
export const pinnedKeyboard = (bot: string) => keyboard([{ text: "🛒 Beli JoSe · Buy JoSe", style: "success", url: buyLink(bot) }]);
