// The menu screens of the Discord shop: /start, /products, /wallet, /profile, /history, /recover, the same six as in
// Telegram. Each is one card (Components V2: a container with a banner, text and buttons), shown only to the member, and
// moving between them changes the same card. Pure functions, no I/O; jose-menu.ts fills them.
import { MESSAGE_FLAGS, type MessageBody } from "./api";
import type { DcOrder } from "./jose-orders";
import { PHOTOS, rupiah, SHOP_TEXT } from "./jose-ui";
import { signed, TOPUPS, whatText, type Wallet } from "./jose-wallet";
import { COLOR, FOOTER } from "./look";
import type { Lang } from "./text";
import { plain } from "./text";
import { SITE } from "@/lib/site";

export const SCREENS = ["home", "products", "wallet", "profile", "history", "recover"] as const;
export type Screen = (typeof SCREENS)[number];

export const MENU_COMMANDS: { name: string; screen: Screen; id: string; en: string }[] = [
  { name: "start", screen: "home", id: "Mulai dan buka menu", en: "Start and open the menu" },
  { name: "products", screen: "products", id: "Lihat produk", en: "Show available products" },
  { name: "wallet", screen: "wallet", id: "Saldo dan isi saldo", en: "Your balance and top-up" },
  { name: "profile", screen: "profile", id: "Lihat profil kamu", en: "View your profile" },
  { name: "history", screen: "history", id: "Riwayat pembelian", en: "See your purchase history" },
  { name: "recover", screen: "recover", id: "Kirim ulang pesanan", en: "Re-send a delivered order" },
];

// The button on the message in #verifikasi (members cannot type commands there): a menu of one's own.
export const OPEN_MENU = "jose:menu:open";

export interface MenuData {
  user: string;
  name: string;
  avatar: string;
  selling: boolean;
  account?: { canRenew: boolean; paidUntil: number | null } | null; // profile: null when the account server did not answer
  orders?: DcOrder[]; // profile, history, recover: the newest first
  wallet?: Wallet | null; // wallet: null when the account server did not answer
}

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const unix = (ms: number) => Math.floor(ms / 1000);

// Telegram and Discord keep a picture by its address: raise v when the files change.
export const banner = (screen: Screen, lang: Lang) => `${SITE.url}/jose/menu/${screen}-${lang}.jpg?v=3`;

const text = (content: string) => ({ type: 10, content });
const line = () => ({ type: 14, divider: true, spacing: 1 });
const gallery = (...urls: string[]) => ({ type: 12, items: urls.map((url) => ({ media: { url } })) });
const row = (...buttons: unknown[]) => ({ type: 1, components: buttons });
const button = (style: number, label: string, custom_id: string) => ({ type: 2, style, label, custom_id });
const link = (label: string, url: string) => ({ type: 2, style: 5, label, url });

const go = (screen: Screen, label: string) => button(2, label, `jose:menu:${screen}`);
const back = () => go("home", "🐾 Menu");
const buy = (lang: Lang) => button(3, T(lang, "🛒 Beli 1 bulan", "🛒 Buy 1 month"), "jose:buy:new");
const renew = (lang: Lang) => button(1, T(lang, "🔁 Perpanjang 1 bulan", "🔁 Renew for 1 month"), "jose:buy:renew");
const closed = (lang: Lang) => T(lang, "🙀 Meong, penjualan JoSe lagi tutup. Coba lagi nanti.", "🙀 Meow, JoSe is not on sale right now. Try again later.");

export const orderName = (lang: Lang, kind: "n" | "r" | "t") => (kind === "t" ? T(lang, "Isi saldo", "Top-up") : kind === "r" ? T(lang, "Perpanjang 1 bulan", "1-month renewal") : T(lang, "JoSe 1 bulan", "JoSe, 1 month"));

// An unpaid sale can be opened again for 3 days (the account server's rule), after that it is over.
const OPEN_FOR = 3 * 24 * 60 * 60 * 1000;

function status(lang: Lang, o: DcOrder, now: number): string {
  if (o.delivered) return o.kind === "t" ? T(lang, "✅ masuk saldo", "✅ added") : T(lang, "✅ terkirim", "✅ delivered");
  return now - o.created < OPEN_FOR ? T(lang, "⏳ menunggu pembayaran", "⏳ waiting for payment") : T(lang, "✖️ tidak dibayar", "✖️ not paid");
}

// Orders whose code can be shown again: delivered purchases whose message the bot knows.
export const sendable = (orders: DcOrder[]) => orders.filter((o) => o.delivered && o.kind === "n" && o.message && o.thread).slice(0, 5);

// A button cannot hold Discord's own dates, so this one is written in Jakarta time.
const day = (lang: Lang, ms: number) =>
  new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", { timeZone: "Asia/Jakarta", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(ms);

function home(lang: Lang, d: MenuData): unknown[] {
  return [
    text(
      T(
        lang,
        `## 😺 Meong! Hai <@${d.user}>, selamat datang di Jompt!\n**JoSe**. Semua agent Muse kamu dalam satu obrolan grup, di laptop Windows. Kamu yang memutuskan, mereka yang mengerjakan.\n> 💰 **Rp 20.000** per bulan\n> 💻 Satu akun untuk satu laptop\n> 🔒 Tidak ada pemotongan otomatis\n-# 🐾 Jompt Cat · pilih menu di bawah, purr~`,
        `## 😺 Meow! Hi <@${d.user}>, welcome to Jompt!\n**JoSe**. All your Muse agents in one group chat, on your Windows laptop. You decide, they do the work.\n> 💰 **Rp 20,000** per month\n> 💻 One account for one laptop\n> 🔒 Nothing is charged automatically\n-# 🐾 Jompt Cat · pick from the menu below, purr~`,
      ),
    ),
    line(),
    d.selling ? row(buy(lang), renew(lang)) : text(closed(lang)),
    row(
      go("products", T(lang, "🛍 Produk", "🛍 Products")),
      go("wallet", T(lang, "👛 Dompet", "👛 Wallet")),
      go("profile", T(lang, "👤 Profil", "👤 Profile")),
      go("history", T(lang, "🧾 Riwayat", "🧾 History")),
      go("recover", T(lang, "📨 Kirim ulang", "📨 Re-send")),
    ),
  ];
}

function products(lang: Lang, d: MenuData): unknown[] {
  return [
    text(`## ${T(lang, "😸 Produk Jompt 🐾", "😸 Jompt products 🐾")}\n### ${SHOP_TEXT.offerTitle[lang]}\n${SHOP_TEXT.offerLead[lang]}`),
    gallery(...PHOTOS.map((name) => `${SITE.url}/jose/${name}-${lang}.webp`)),
    text(
      T(
        lang,
        "> 💰 **Rp 20.000** per bulan, satu akun untuk satu laptop\n> 💻 Windows 10 atau 11\n> 🤖 Minimal dua akun Muse (akun Muse tidak termasuk)",
        "> 💰 **Rp 20,000** per month, one account for one laptop\n> 💻 Windows 10 or 11\n> 🤖 At least two Muse accounts (Muse accounts are not included)",
      ) + `\n-# ${SHOP_TEXT.madeBy[lang]}`,
    ),
    line(),
    d.selling ? row(buy(lang), renew(lang)) : text(closed(lang)),
    row(link("🌐 jompt.my.id", SITE.url), back()),
  ];
}

// The balance and its last lines come from the account server; the bot keeps none of it.
function wallet(lang: Lang, d: MenuData): unknown[] {
  const w = d.wallet;
  const latest = (w?.history ?? []).slice(0, 5).map((l) => `<t:${unix(l.at)}:f> · **${signed(lang, l.amount)}** · ${whatText(lang, l.what)}`);
  const balance = w
    ? T(lang, `> Saldo: **${rupiah(lang, w.balance)}**`, `> Balance: **${rupiah(lang, w.balance)}**`)
    : T(lang, "😿 Saldo tidak bisa dicek sekarang. Coba lagi sebentar lagi.", "😿 Your balance cannot be checked right now. Try again in a moment.");
  const lines = latest.length ? latest : w ? [T(lang, "🐈 Belum ada isi saldo.", "🐈 No top-ups yet.")] : [];
  const note = T(lang, "Saldo ini untuk beli atau perpanjang JoSe di sini. Saldo Discord dan Telegram terpisah.", "This balance buys or renews JoSe here. Discord and Telegram balances are separate.");
  const amount = (thousands: number) => button(2, `➕ ${rupiah(lang, thousands * 1000)}`, `jose:top:${thousands}`);
  return [
    text([`## 👛 ${T(lang, "Dompet", "Wallet")} 🐾`, balance, ...lines, `-# ${note}`].join("\n")),
    line(),
    ...(d.selling ? [row(buy(lang), renew(lang)), text(T(lang, "Mau isi saldo? Pilih jumlahnya 👇", "Want to top up? Pick an amount 👇")), row(...TOPUPS.map(amount))] : [text(closed(lang))]),
    row(back()),
  ];
}

function profile(lang: Lang, d: MenuData, now: number): unknown[] {
  const a = d.account;
  let jose: string;
  if (!a) jose = T(lang, "tidak bisa dicek sekarang", "cannot be checked right now");
  else if (!a.canRenew) jose = T(lang, "belum ada akun tersambung", "no account connected yet");
  else if (a.paidUntil && a.paidUntil <= now) jose = T(lang, `⏰ habis pada <t:${unix(a.paidUntil)}:D>`, `⏰ ran out on <t:${unix(a.paidUntil)}:D>`);
  else jose = a.paidUntil ? T(lang, `✅ aktif sampai <t:${unix(a.paidUntil)}:D>`, `✅ active until <t:${unix(a.paidUntil)}:D>`) : T(lang, "✅ aktif", "✅ active");
  const done = (d.orders ?? []).filter((o) => o.delivered && o.kind !== "t").length;
  const how = a && !a.canRenew ? T(lang, "\n-# Akun tersambung sendiri setelah kode dari sini dipakai di JoSe.", "\n-# Your account connects by itself once a code from here is used in JoSe.") : "";
  return [
    {
      type: 9,
      components: [text(T(lang, `## 🐱 Profil 🐾\nNama: **${plain(d.name) || "-"}**\nID Discord: \`${d.user}\``, `## 🐱 Profile 🐾\nName: **${plain(d.name) || "-"}**\nDiscord ID: \`${d.user}\``))],
      accessory: { type: 11, media: { url: d.avatar } },
    },
    text(`> JoSe: ${jose}\n> ${T(lang, "Pesanan selesai", "Completed orders")}: ${done} 🐾${how}`),
    line(),
    row(...(d.selling ? [a?.canRenew ? renew(lang) : buy(lang)] : []), go("history", T(lang, "🧾 Riwayat", "🧾 History")), back()),
  ];
}

function history(lang: Lang, d: MenuData, now: number): unknown[] {
  const list = (d.orders ?? [])
    .slice(0, 8)
    .map((o) => `**${orderName(lang, o.kind)}**${o.amount === null ? "" : ` · ${rupiah(lang, o.amount)}`}\n<t:${unix(o.created)}:f> · ${status(lang, o, now)}`);
  return [
    text(`## ${T(lang, "🧾 Riwayat pembelian 🐾", "🧾 Purchase history 🐾")}\n${list.length ? list.join("\n\n") : T(lang, "🐈 Belum ada pesanan. Kucingnya menunggu yang pertama.", "🐈 No orders yet. The cat is waiting for the first one.")}`),
    line(),
    row(...(sendable(d.orders ?? []).length ? [go("recover", T(lang, "📨 Kirim ulang kode", "📨 Send a code again"))] : []), back()),
  ];
}

function recover(lang: Lang, d: MenuData): unknown[] {
  const list = sendable(d.orders ?? []);
  return [
    text(
      `## ${T(lang, "😽 Kirim ulang pesanan 🐾", "😽 Re-send an order 🐾")}\n${
        list.length
          ? T(lang, "Pilih pesanannya, kucingnya ambilkan. Kodenya ditampilkan lagi, hanya untuk kamu.", "Pick the order and the cat fetches it. Its code is shown again, only to you.")
          : T(lang, "🙀 Belum ada kode terkirim yang bisa dikirim ulang.", "🙀 There is no delivered code to send again yet.")
      }`,
    ),
    ...list.map((o) => row(button(1, `📨 ${orderName(lang, o.kind)} · ${day(lang, o.created)}`, `jose:send:${o.order}`))),
    line(),
    row(back()),
  ];
}

export function menuMessage(screen: Screen, lang: Lang, d: MenuData, now = Date.now()): MessageBody {
  const body =
    screen === "products" ? products(lang, d)
    : screen === "wallet" ? wallet(lang, d)
    : screen === "profile" ? profile(lang, d, now)
    : screen === "history" ? history(lang, d, now)
    : screen === "recover" ? recover(lang, d)
    : home(lang, d);
  return { flags: MESSAGE_FLAGS.COMPONENTS_V2, allowed_mentions: { parse: [] }, components: [{ type: 17, accent_color: COLOR, components: [gallery(banner(screen, lang)), ...body] }] };
}
