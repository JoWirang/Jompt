// The texts of buying and paying in the Telegram shop, and the group's. Pure functions, no I/O. The sentences are the
// table of the handoff from the JoSe chat (24 Dec 2026), told in the voice of the shop's cat
// (a face at the start, the signature at the end; the sentences themselves stay). HTML parse mode, so a new line is a
// real new line. The menu screens are in menu-ui.ts.
import "server-only";
import { discordInvite } from "@/lib/prd/config";
import { SITE } from "@/lib/site";
import { rupiah, steps } from "@/lib/discord-bot/jose-ui";
import { chosenAmount, MONTH_PRICE } from "@/lib/discord-bot/jose-wallet";
import { FOOTER } from "@/lib/discord-bot/look";
import type { Lang } from "@/lib/discord-bot/text";
import { esc } from "./api";

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
// What is being paid: "n" buy, "r" renew, "t" top up the wallet.
export type Kind = "n" | "r" | "t";
// The same in a button's data, where a top-up also names the chosen amount in thousands: "t60" is Rp 60.000.
export type Code = "n" | "r" | `t${number}`;
export const kindOf = (code: Code): Kind => (code.startsWith("t") ? "t" : (code as Kind));
export const topUpOf = (code: Code): number => Number(code.slice(1)) * 1000;
export const topUpCode = (qrAmount: number): Code => `t${chosenAmount(qrAmount) / 1000}`;
const k = (lang: Lang, code: Code) => `${lang}:${code}`;
const SIGNED = `\n\n<i>${FOOTER}</i>`;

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

// While JoSe Admin is off nothing can be paid (lib/discord-bot/jose-admin.ts).
export const pausedText = (lang: Lang) =>
  T(
    lang,
    "😿 <b>Meong, pembayaran lagi ditutup sebentar.</b>\nPengecekan pembayarannya sedang mati. Coba lagi nanti.",
    "😿 <b>Meow, payments are closed for a moment.</b>\nPayment checking is off. Try again later.",
  );
// The caption of a QR message once its picture has been taken back; its two buttons stay.
export const closedQrText = (lang: Lang) =>
  T(
    lang,
    "😿 <b>Meong, pembayaran lagi ditutup.</b>\nPengecekan pembayaran sedang mati, jadi QR ini dicabut dulu. Jangan bayar sekarang.\n\nSudah terlanjur bayar? Tekan <b>Saya sudah bayar</b> supaya dicek. Mau lanjut nanti? Tekan <b>QR baru</b>.",
    "😿 <b>Meow, payments are closed for now.</b>\nPayment checking is off, so this QR has been taken back. Please do not pay now.\n\nAlready paid? Press <b>I have paid</b> so it gets checked. To carry on later, press <b>New QR</b>.",
  );

const clock = (lang: Lang, ms: number) => new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(ms);
export const dayText = (lang: Lang, ms: number) => new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", { timeZone: "Asia/Jakarta", day: "numeric", month: "long", year: "numeric" }).format(ms);

export function qrText(lang: Lang, code: Code, amount: number, until: number): string {
  const kind = kindOf(code);
  const sum = rupiah(lang, amount);
  const at = clock(lang, until);
  const what =
    kind === "t"
      ? T(lang, `Meong! Isi saldo ${rupiah(lang, topUpOf(code))}`, `Meow! Top up ${rupiah(lang, topUpOf(code))}`)
      : kind === "r"
        ? T(lang, "Meong! Bayar perpanjangan 1 bulan", "Meow! Pay for your 1-month renewal")
        : T(lang, "Meong! Bayar JoSe 1 bulan", "Meow! Pay for 1 month of JoSe");
  const head = `😺 <b>${what}</b>\n<i>${steps(lang, 2)}</i>\n\n`;
  const waiting = `\n\n😽 <i>${T(lang, "Kucingnya nungguin di sini, ya.", "The cat waits right here.")}</i>`;
  const after = T(lang, "otomatis", "by itself");
  const news =
    kind === "t"
      ? T(lang, `Saldonya masuk di sini, ${after}.`, `Your balance is added here ${after}.`)
      : kind === "r"
        ? T(lang, `Kabar perpanjangannya dikirim di sini, ${after}.`, `Your renewal is confirmed here ${after}.`)
        : T(lang, `Kodenya dikirim di sini, ${after}.`, `Your code arrives here ${after}.`);
  const whole = kind === "t" ? T(lang, " Semuanya masuk saldo.", " All of it goes into your balance.") : "";
  return head + (lang === "id"
    ? [
        `Scan QR ini. Jumlahnya sudah terisi: <b>${sum}</b>.${whole}`,
        "Buka Telegram di HP yang sama? Simpan gambarnya, lalu pilih dari galeri di aplikasi bank atau e-wallet kamu.",
        "Nama yang muncul harus <b>Jompt</b>. Jangan ubah jumlahnya, karena dari situ kami mengenali pembayaranmu.",
        `${news} Berlaku sampai ${at} WIB.`,
      ].join("\n")
    : [
        `Scan this QR. The amount is already filled in: <b>${sum}</b>.${whole}`,
        "Reading this on the phone you pay with? Save the picture and pick it from the gallery in your bank or e-wallet app.",
        "The name shown must be <b>Jompt</b>. Please do not change the amount: it is how we recognise your payment.",
        `${news} Good until ${at} (Jakarta time). QRIS works with Indonesian banks and e-wallets.`,
      ].join("\n")) + waiting;
}

const newQr = (lang: Lang, code: Code, order: string): Button => ({ text: T(lang, "🔄 QR baru", "🔄 New QR"), style: "primary", callback_data: `qr:${k(lang, code)}:${order}` });

export const qrKeyboard = (lang: Lang, code: Code, order: string) => keyboard([{ text: T(lang, "✅ Saya sudah bayar", "✅ I have paid"), style: "success", callback_data: `paid:${k(lang, code)}:${order}` }], [newQr(lang, code, order)]);

export function reminderText(lang: Lang, kind: Kind): string {
  const still =
    kind === "t"
      ? T(lang, "Masih mau isi saldo?", "Still want to top up?")
      : kind === "r"
        ? T(lang, "Masih mau perpanjang?", "Still want to renew?")
        : T(lang, "Masih mau beli?", "Still want to buy?");
  const ask = `${T(lang, "😼 <b>Meong!</b> QR kamu habis 5 menit lagi.", "😼 <b>Meow!</b> Your QR runs out in 5 minutes.")} ${still}`;
  const how = T(lang, "Bayar sekarang, atau tekan <b>QR baru</b>.", "Pay now, or press <b>New QR</b>.");
  const wait = kind === "t"
    ? T(lang, "Sudah bayar? Tunggu saja, saldonya masuk otomatis.", "Already paid? Just wait, your balance is added by itself.")
    : kind === "r"
      ? T(lang, "Sudah bayar? Tunggu saja, kabarnya dikirim otomatis.", "Already paid? Just wait, the news arrives by itself.")
      : T(lang, "Sudah bayar? Tunggu saja, kodenya dikirim otomatis.", "Already paid? Just wait, your code arrives by itself.");
  return `${ask} ${how} ${wait}`;
}
export const reminderKeyboard = (lang: Lang, code: Code, order: string) => keyboard([newQr(lang, code, order)]);

// ---- the wallet ----

// Opens a screen as a new message, so that the message with the button stays as it is.
export const walletButton = (lang: Lang, text = T(lang, "👛 Dompet", "👛 Wallet")): Button => ({ text, callback_data: `open:${lang}:wallet` });
// Straight to the QR, past the question about the balance.
const byQr = (lang: Lang, kind: "n" | "r"): Button => ({ text: T(lang, "📷 Bayar pakai QR", "📷 Pay by QR"), style: "primary", callback_data: `buyq:${k(lang, kind)}` });
const monthName = (lang: Lang, kind: "n" | "r") => (kind === "r" ? T(lang, "perpanjang 1 bulan", "a 1-month renewal") : T(lang, "JoSe 1 bulan", "1 month of JoSe"));

export const askWalletText = (lang: Lang, kind: "n" | "r", balance: number) =>
  `👛 <b>${T(lang, "Meong! Bayar dari saldo?", "Meow! Pay from your balance?")}</b>\n` +
  T(
    lang,
    `Saldo kamu <b>${rupiah(lang, balance)}</b>. Bayar <b>${rupiah(lang, MONTH_PRICE)}</b> dari saldo untuk ${monthName(lang, kind)}?`,
    `Your balance is <b>${rupiah(lang, balance)}</b>. Pay <b>${rupiah(lang, MONTH_PRICE)}</b> from it for ${monthName(lang, kind)}?`,
  );
// `request` makes this one button pay once, however often it is pressed. `qr`: the shop sells by QR right now.
export const askWalletKeyboard = (lang: Lang, kind: "n" | "r", request: string, qr: boolean) =>
  keyboard([{ text: T(lang, "✅ Bayar dari saldo", "✅ Pay from balance"), style: "success", callback_data: `pay:${k(lang, kind)}:${request}` }], qr ? [byQr(lang, kind)] : []);

export const notEnoughText = (lang: Lang, balance: number, price: number) =>
  T(
    lang,
    `🙀 Meong, saldonya kurang. Saldo kamu <b>${rupiah(lang, balance)}</b>, harganya <b>${rupiah(lang, price)}</b>.`,
    `🙀 Meow, not enough balance. You have <b>${rupiah(lang, balance)}</b>, the price is <b>${rupiah(lang, price)}</b>.`,
  );
export const notEnoughKeyboard = (lang: Lang, kind: "n" | "r", selling: boolean) => keyboard(selling ? [walletButton(lang, T(lang, "➕ Isi saldo", "➕ Top up"))] : [], selling ? [byQr(lang, kind)] : []);

export const walletPaidText = (lang: Lang) => T(lang, "😸 <b>Dibayar dari saldo.</b> Kabarnya ada di bawah. 🐾", "😸 <b>Paid from your balance.</b> The news is below. 🐾");
export const walletStuckText = (lang: Lang) =>
  T(lang, "😿 Meong, saldonya belum bisa dipakai. Tekan lagi sebentar lagi, tidak akan terpotong dua kali.", "😿 Meow, your balance cannot be used right now. Press again in a moment, it is never taken twice.");

export const topUpText = (lang: Lang, added: number, balance: number) =>
  `😻 <b>${T(lang, "Purr... saldo masuk!", "Purr... your balance is in!")}</b>\n` +
  T(
    lang,
    `Pembayaran diterima. <b>${rupiah(lang, added)}</b> masuk dompetmu. Saldo sekarang <b>${rupiah(lang, balance)}</b>.`,
    `Payment received. <b>${rupiah(lang, added)}</b> went into your wallet. Your balance is now <b>${rupiah(lang, balance)}</b>.`,
  ) +
  SIGNED;
export const topUpKeyboard = (lang: Lang) => keyboard([buyButton(lang)], [renewButton(lang)], [walletButton(lang)]);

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

export function notSeenText(lang: Lang, kind: Kind, told: boolean, manual = false): string {
  const first = T(lang, "🙀 Pembayaranmu belum terlihat.", "🙀 We cannot see your payment yet.");
  const then = manual ? T(lang, "Pengecekan otomatis lagi mati, jadi harus dicek manual.", "Automatic checking is off, so it has to be checked by hand.") : kind === "t" ? T(lang, "Saldonya masuk di sini otomatis begitu terbaca.", "Your balance is added here by itself once we do.") : kind === "r" ? T(lang, "Kabarnya dikirim di sini otomatis begitu masuk.", "Your renewal is confirmed here by itself once we do.") : T(lang, "Kodenya dikirim di sini otomatis begitu masuk.", "Your code arrives here by itself once we do.");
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
