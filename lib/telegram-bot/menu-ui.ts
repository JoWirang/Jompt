// The menu screens of the Telegram bot: /start, /products, /wallet, /profile, /history, /recover. Each is one picture
// with a caption and buttons, and moving between them changes the same message. Pure functions, no I/O.
import "server-only";
import { rupiah, SHOP_TEXT } from "@/lib/discord-bot/jose-ui";
import { MONTH_PRICE, signed, TOPUPS, whatText, type Wallet } from "@/lib/discord-bot/jose-wallet";
import { FOOTER } from "@/lib/discord-bot/look";
import type { Lang } from "@/lib/discord-bot/text";
import { SITE } from "@/lib/site";
import { esc } from "./api";
import type { TgOrder } from "./store";
import { buyButton, closedText, dayText, groupLink, keyboard, renewButton, selling, type Button } from "./ui";

export const SCREENS = ["home", "products", "wallet", "profile", "history", "recover"] as const;
export type Screen = (typeof SCREENS)[number];

// The commands in Telegram's "/" menu. "home" is /start.
export const COMMANDS: { command: string; screen: Screen; id: string; en: string }[] = [
  { command: "start", screen: "home", id: "😺 Mulai dan buka menu", en: "😺 Start and open the menu" },
  { command: "products", screen: "products", id: "😸 Lihat produk", en: "😸 Show available products" },
  { command: "wallet", screen: "wallet", id: "👛 Saldo dan isi saldo", en: "👛 Your balance and top-up" },
  { command: "profile", screen: "profile", id: "🐱 Lihat profil kamu", en: "🐱 View your profile" },
  { command: "history", screen: "history", id: "🐾 Riwayat pembelian", en: "🐾 See your purchase history" },
  { command: "recover", screen: "recover", id: "😽 Kirim ulang pesanan", en: "😽 Re-send a delivered order" },
];

export interface Account {
  canRenew: boolean;
  paidUntil: number | null;
}

export interface ScreenData {
  name: string;
  user: string;
  account?: Account | null; // profile: null when the account server did not answer
  orders?: TgOrder[]; // profile, history, recover: the newest first
  wallet?: Wallet | null; // wallet: null when the account server did not answer
}

export interface Page {
  photo: string;
  caption: string;
  reply_markup: ReturnType<typeof keyboard>;
}

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);

// Telegram and Discord keep a picture by its address: raise v when the files change.
export const banner = (screen: Screen, lang: Lang) => `${SITE.url}/jose/menu/${screen}-${lang}.jpg?v=3`;

const go = (lang: Lang, screen: Screen, text: string): Button => ({ text, callback_data: `go:${lang}:${screen}` });
const back = (lang: Lang) => go(lang, "home", "🐾 Menu");

const when = (lang: Lang, ms: number) =>
  new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", { timeZone: "Asia/Jakarta", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(ms);

export const orderName = (lang: Lang, kind: "n" | "r" | "t") => (kind === "t" ? T(lang, "Isi saldo", "Top-up") : kind === "r" ? T(lang, "Perpanjang 1 bulan", "1-month renewal") : T(lang, "JoSe 1 bulan", "JoSe, 1 month"));

// An unpaid sale can be opened again for 3 days (the account server's rule), after that it is over.
const OPEN_FOR = 3 * 24 * 60 * 60 * 1000;

function status(lang: Lang, o: TgOrder, now: number): string {
  if (o.delivered) return o.kind === "t" ? T(lang, "✅ masuk saldo", "✅ added") : T(lang, "✅ terkirim", "✅ delivered");
  return now - o.created < OPEN_FOR ? T(lang, "⏳ menunggu pembayaran", "⏳ waiting for payment") : T(lang, "✖️ tidak dibayar", "✖️ not paid");
}

// Orders whose code can be sent again: delivered purchases whose message the bot knows.
export const sendable = (orders: TgOrder[]) => orders.filter((o) => o.delivered && o.kind === "n" && o.codeMessage !== null).slice(0, 5);

function home(lang: Lang, d: ScreenData): { text: string; rows: Button[][] } {
  const hello = d.name ? T(lang, `😺 Meong! Hai <b>${esc(d.name)}</b>, selamat datang di <b>Jompt</b>!`, `😺 Meow! Hi <b>${esc(d.name)}</b>, welcome to <b>Jompt</b>!`) : T(lang, "😺 Meong! Selamat datang di <b>Jompt</b>!", "😺 Meow! Welcome to <b>Jompt</b>!");
  const lines = [
    hello,
    "",
    T(
      lang,
      "<b>JoSe</b>. Semua agent Muse kamu dalam satu obrolan grup, di laptop Windows. Kamu yang memutuskan, mereka yang mengerjakan.",
      "<b>JoSe</b>. All your Muse agents in one group chat, on your Windows laptop. You decide, they do the work.",
    ),
    "",
    T(
      lang,
      "<blockquote>💰 <b>Rp 20.000</b> per bulan\n💻 Satu akun untuk satu laptop\n🔒 Tidak ada pemotongan otomatis</blockquote>",
      "<blockquote>💰 <b>Rp 20,000</b> per month\n💻 One account for one laptop\n🔒 Nothing is charged automatically</blockquote>",
    ),
    selling() ? T(lang, "Pilih menu di bawah, purr~ 👇", "Pick from the menu below, purr~ 👇") : closedText(lang),
    "",
    `<i>${FOOTER}</i>`,
  ];
  const buy: Button[][] = selling() ? [[buyButton(lang)], [renewButton(lang)]] : [];
  const link = groupLink();
  return {
    text: lines.join("\n"),
    rows: [
      ...buy,
      [go(lang, "products", T(lang, "🛍 Produk", "🛍 Products")), go(lang, "wallet", T(lang, "👛 Dompet", "👛 Wallet"))],
      [go(lang, "profile", T(lang, "👤 Profil", "👤 Profile")), go(lang, "history", T(lang, "🧾 Riwayat", "🧾 History"))],
      [go(lang, "recover", T(lang, "📨 Kirim ulang", "📨 Re-send")), ...(link ? [{ text: T(lang, "👥 Grup Jompt", "👥 Jompt group"), url: link }] : [])],
      [go(lang === "id" ? "en" : "id", "home", T(lang, "🌐 English", "🌐 Indonesia"))],
    ],
  };
}

function products(lang: Lang): { text: string; rows: Button[][] } {
  const lines = [
    T(lang, "😸 <b>Produk Jompt</b> 🐾", "😸 <b>Jompt products</b> 🐾"),
    "",
    `<b>${SHOP_TEXT.offerTitle[lang]}</b>`,
    SHOP_TEXT.offerLead[lang],
    "",
    T(
      lang,
      "<blockquote>💰 <b>Rp 20.000</b> per bulan, satu akun untuk satu laptop\n💻 Windows 10 atau 11\n🤖 Minimal dua akun Muse (akun Muse tidak termasuk)</blockquote>",
      "<blockquote>💰 <b>Rp 20,000</b> per month, one account for one laptop\n💻 Windows 10 or 11\n🤖 At least two Muse accounts (Muse accounts are not included)</blockquote>",
    ),
    `<i>${SHOP_TEXT.madeBy[lang]}</i>`,
    ...(selling() ? [] : ["", closedText(lang)]),
  ];
  return { text: lines.join("\n"), rows: [...(selling() ? [[buyButton(lang)], [renewButton(lang)]] : []), [{ text: "🌐 jompt.my.id", url: SITE.url }, back(lang)]] };
}

// The balance and its last lines come from the account server; the bot keeps none of it. Topping up closes with the
// shop (TELEGRAM_JUAL), a balance that is there can still be seen and used.
function wallet(lang: Lang, d: ScreenData): { text: string; rows: Button[][] } {
  const w = d.wallet;
  const enough = Boolean(w && w.balance >= MONTH_PRICE);
  const latest = (w?.history ?? []).slice(0, 5).map((l) => `${when(lang, l.at)} · <b>${signed(lang, l.amount)}</b> · ${whatText(lang, l.what)}`);
  const text = [
    T(lang, "👛 <b>Dompet</b> 🐾", "👛 <b>Wallet</b> 🐾"),
    "",
    w
      ? T(lang, `<blockquote>Saldo: <b>${rupiah(lang, w.balance)}</b></blockquote>`, `<blockquote>Balance: <b>${rupiah(lang, w.balance)}</b></blockquote>`)
      : T(lang, "😿 Saldo tidak bisa dicek sekarang. Coba lagi sebentar lagi.", "😿 Your balance cannot be checked right now. Try again in a moment."),
    ...(latest.length ? latest : w ? [T(lang, "🐈 Belum ada isi saldo.", "🐈 No top-ups yet.")] : []),
    "",
    T(lang, "Saldo ini untuk beli atau perpanjang JoSe di sini. Saldo Telegram dan Discord terpisah.", "This balance buys or renews JoSe here. Telegram and Discord balances are separate."),
    selling() ? T(lang, "Mau isi saldo? Pilih jumlahnya 👇", "Want to top up? Pick an amount 👇") : T(lang, "Isi saldo lagi tutup.", "Top-ups are closed right now."),
    "",
    `<i>${FOOTER}</i>`,
  ].join("\n");
  const use: Button[][] = selling() || enough ? [[buyButton(lang)], [renewButton(lang)]] : [];
  const amount = (thousands: number): Button => ({ text: `➕ ${rupiah(lang, thousands * 1000)}`, callback_data: `top:${lang}:${thousands}` });
  const top: Button[][] = selling() ? [TOPUPS.slice(0, 2).map(amount), TOPUPS.slice(2).map(amount)] : [];
  return { text, rows: [...use, ...top, [back(lang)]] };
}

function profile(lang: Lang, d: ScreenData, now: number): { text: string; rows: Button[][] } {
  const a = d.account;
  let jose: string;
  if (!a) jose = T(lang, "tidak bisa dicek sekarang", "cannot be checked right now");
  else if (!a.canRenew) jose = T(lang, "belum ada akun tersambung", "no account connected yet");
  else if (a.paidUntil && a.paidUntil <= now) jose = T(lang, `⏰ habis pada ${dayText(lang, a.paidUntil)}`, `⏰ ran out on ${dayText(lang, a.paidUntil)}`);
  else jose = a.paidUntil ? T(lang, `✅ aktif sampai ${dayText(lang, a.paidUntil)}`, `✅ active until ${dayText(lang, a.paidUntil)}`) : T(lang, "✅ aktif", "✅ active");
  const done = (d.orders ?? []).filter((o) => o.delivered && o.kind !== "t").length;
  const lines = [
    T(lang, "🐱 <b>Profil</b> 🐾", "🐱 <b>Profile</b> 🐾"),
    "",
    T(lang, `Nama: <b>${esc(d.name || "-")}</b>`, `Name: <b>${esc(d.name || "-")}</b>`),
    `ID Telegram: <code>${esc(d.user)}</code>`,
    "",
    `<blockquote>JoSe: ${jose}\n${T(lang, "Pesanan selesai", "Completed orders")}: ${done} 🐾</blockquote>`,
    ...(a && !a.canRenew ? [T(lang, "Akun tersambung sendiri setelah kode dari sini dipakai di JoSe.", "Your account connects by itself once a code from here is used in JoSe.")] : []),
  ];
  const buy = selling() ? [[a?.canRenew ? renewButton(lang) : buyButton(lang)]] : [];
  return { text: lines.join("\n"), rows: [...buy, [go(lang, "history", T(lang, "🧾 Riwayat", "🧾 History")), back(lang)]] };
}

function history(lang: Lang, d: ScreenData, now: number): { text: string; rows: Button[][] } {
  const orders = (d.orders ?? []).slice(0, 8);
  const list = orders.map((o) => `<b>${orderName(lang, o.kind)}</b>${o.amount === null ? "" : ` · ${rupiah(lang, o.amount)}`}\n${when(lang, o.created)} · ${status(lang, o, now)}`);
  const text = [T(lang, "🧾 <b>Riwayat pembelian</b> 🐾", "🧾 <b>Purchase history</b> 🐾"), "", orders.length ? list.join("\n\n") : T(lang, "🐈 Belum ada pesanan. Kucingnya menunggu yang pertama.", "🐈 No orders yet. The cat is waiting for the first one.")].join("\n");
  return { text, rows: [sendable(d.orders ?? []).length ? [go(lang, "recover", T(lang, "📨 Kirim ulang kode", "📨 Send a code again"))] : [], [back(lang)]] };
}

function recover(lang: Lang, d: ScreenData): { text: string; rows: Button[][] } {
  const list = sendable(d.orders ?? []);
  const text = [
    T(lang, "😽 <b>Kirim ulang pesanan</b> 🐾", "😽 <b>Re-send an order</b> 🐾"),
    "",
    list.length
      ? T(lang, "Pilih pesanannya, kucingnya ambilkan. Kodenya dikirim lagi di chat ini.", "Pick the order and the cat fetches it. Its code is sent again in this chat.")
      : T(lang, "🙀 Belum ada kode terkirim yang bisa dikirim ulang.", "🙀 There is no delivered code to send again yet."),
  ].join("\n");
  return { text, rows: [...list.map((o): Button[] => [{ text: `📨 ${orderName(lang, o.kind)} · ${when(lang, o.created)}`, callback_data: `send:${lang}:${o.order}` }]), [back(lang)]] };
}

export function page(screen: Screen, lang: Lang, d: ScreenData, now = Date.now()): Page {
  const made =
    screen === "products" ? products(lang)
    : screen === "wallet" ? wallet(lang, d)
    : screen === "profile" ? profile(lang, d, now)
    : screen === "history" ? history(lang, d, now)
    : screen === "recover" ? recover(lang, d)
    : home(lang, d);
  return { photo: banner(screen, lang), caption: made.text, reply_markup: keyboard(...made.rows) };
}
