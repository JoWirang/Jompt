// How the JoSe screens look, and every text a buyer reads in the shop, in the voice of the shop's cat: a face at the
// start, the signature at the end. Cards in the cat's ginger (look.ts), green once a sale is done, amber when something
// is missing. Pure functions, no I/O; jose-shop.ts decides when each is shown.
// The owner has seen these texts: keep them in step with docs/discord-bot.md.
import type { Embed, MessageBody } from "./api";
import { chosenAmount, MONTH_PRICE } from "./jose-wallet";
import { COLOR, FOOTER } from "./look";
import { SITE } from "@/lib/site";
import type { Lang } from "./text";

export type Kind = "new" | "renew" | "topup";
export const WALLET_BUTTON = "jose:wallet:open"; // the wallet screen as a card of one's own

export const DONE = 0x3ba55d;
export const WAIT = 0xfaa61a;
export const WANT_BUTTON = "jose:v:want";
export const PHOTOS = ["obrolan", "rapat", "pribadi"]; // public/jose/<name>-<id|en>.webp
export const PRICE: Record<Lang, string> = { id: "Rp 20.000", en: "Rp 20,000" };

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const unix = (ms: number) => Math.floor(ms / 1000);
export const button = (style: number, label: string, custom_id: string) => ({ type: 2, style, label, custom_id });
export const linkButton = (label: string, url: string) => ({ type: 2, style: 5, label, url });
export const row = (...buttons: unknown[]) => ({ type: 1, components: buttons });
const ping = (buyer: string) => ({ parse: [], users: [buyer] });
// While JoSe Admin is off nothing can be paid (jose-admin.ts).
export const pausedText = (lang: Lang) =>
  T(
    lang,
    "😿 **Meong, pembayaran lagi ditutup sebentar.** Pengecekan pembayarannya sedang mati. Coba lagi nanti.",
    "😿 **Meow, payments are closed for a moment.** Payment checking is off. Try again later.",
  );
// What a QR message turns into when JoSe Admin goes off: its picture is taken off, its two buttons stay.
export const closedQrEmbed = (lang: Lang): Embed => ({
  title: T(lang, "😿 Meong, pembayaran lagi ditutup", "😿 Meow, payments are closed for now"),
  description: T(
    lang,
    "Pengecekan pembayaran sedang mati, jadi QR ini dicabut dulu. Jangan bayar sekarang.\n\nSudah terlanjur bayar? Tekan **Saya sudah bayar** supaya dicek. Mau lanjut nanti? Tekan **QR baru**.",
    "Payment checking is off, so this QR has been taken back. Please do not pay now.\n\nAlready paid? Press **I have paid** so it gets checked. To carry on later, press **New QR**.",
  ),
  color: WAIT,
  footer: { text: FOOTER },
});

export const SHOP_TEXT = {
  offerTitle: { id: "JoSe: semua agent Muse kamu, dalam satu obrolan.", en: "JoSe: all your Muse agents in one chat." },
  offerLead: {
    id: "Aplikasi Windows. Kamu menulis sekali, lalu beberapa agent membaca, menjawab, dan saling membantu di layar yang sama.",
    en: "A Windows app. Write once, and several agents read it, answer, and help each other on the same screen.",
  },
  price: { id: "**Rp 20.000** per bulan\nSatu akun untuk satu laptop", en: "**Rp 20,000** per month\nOne account for one laptop" },
  needs: { id: "Windows 10 atau 11\nMinimal dua akun Muse\n(akun Muse tidak termasuk)", en: "Windows 10 or 11\nAt least two Muse accounts\n(Muse accounts are not included)" },
  madeBy: { id: "JoSe dibuat oleh Jompt, tidak terkait dengan Meta atau Muse.", en: "JoSe is made by Jompt and is not affiliated with Meta or Muse." },
  cannotOpen: { id: "😿 Meong, tokonya sedang tidak bisa dibuka. Coba lagi sebentar lagi.", en: "😿 Meow, the shop cannot be opened right now. Try again in a moment." },
  cannotRenew: {
    id: "🙀 **Meong, akunmu belum ketemu.**\nJoSe kamu belum tersambung ke Discord ini, jadi pilih yang cocok.\n\n**JoSe masih bisa dibuka?** Buka Pengaturan, tekan **Sambungkan**, ketik kodenya di sini dengan `/sambung`, lalu tekan **Perpanjang 1 bulan** lagi.\n\n**JoSe sudah terkunci?** Tekan **Beli 1 bulan**, lalu pakai kodenya di JoSe dengan email dan kata sandi lamamu. Akunmu bertambah 1 bulan.",
    en: "🙀 **Meow, we cannot find your account yet.**\nYour JoSe is not connected to this Discord account yet, so pick what fits.\n\n**Can you still open JoSe?** Go to Settings, press **Connect**, type the code here with `/sambung`, then press **Renew for 1 month** again.\n\n**Is JoSe locked?** Press **Buy 1 month**, then use the code in JoSe with the email and password you already have. Your account gets 1 more month.",
  },
};

// Where the buyer is, in paw prints: "🐾 Pilih › 😺 Bayar › ○ Dicek › ○ Selesai". `at` is the step in hand, 1 to 4.
export function steps(lang: Lang, at: number): string {
  const names = lang === "id" ? ["Pilih", "Bayar", "Dicek", "Selesai"] : ["Choose", "Pay", "Check", "Done"];
  return names.map((n, i) => `${i + 1 < at ? "🐾" : i + 1 === at ? "😺" : "○"} ${n}`).join("  ›  ");
}

// ---- the offer (private) ----

export function offerMessage(lang: Lang, account: { canRenew: boolean; paidUntil: number | null }, now = Date.now()): MessageBody {
  let until = "";
  if (account.canRenew && account.paidUntil) {
    const date = `<t:${unix(account.paidUntil)}:D>`; // shown in the reader's own language and time zone
    until = account.paidUntil > now ? T(lang, `\n\n📅 Akun JoSe-mu aktif sampai ${date}.`, `\n\n📅 Your JoSe account is active until ${date}.`) : T(lang, `\n\n📅 Akun JoSe-mu habis pada ${date}.`, `\n\n📅 Your JoSe account ran out on ${date}.`);
  }
  // Embeds that share a url are shown as one card with a gallery of their pictures.
  const [first, ...more] = PHOTOS.map((name) => ({ url: SITE.url, image: { url: `${SITE.url}/jose/${name}-${lang}.webp` } }));
  const card: Embed = {
    ...first,
    title: `😺 ${SHOP_TEXT.offerTitle[lang]}`,
    description: SHOP_TEXT.offerLead[lang] + until,
    color: COLOR,
    fields: [
      { name: T(lang, "💰 Harga", "💰 Price"), value: SHOP_TEXT.price[lang], inline: true },
      { name: T(lang, "💻 Yang dibutuhkan", "💻 You need"), value: SHOP_TEXT.needs[lang], inline: true },
    ],
    footer: { text: SHOP_TEXT.madeBy[lang] },
  };
  // Renewing is always offered: an account that is not connected here yet is told what to do when it is pressed.
  const renew = (style: 2 | 3) => button(style, T(lang, "🔁 Perpanjang 1 bulan", "🔁 Renew for 1 month"), "jose:buy:renew");
  const buttons = account.canRenew
    ? row(renew(3), button(2, T(lang, "➕ Beli untuk akun lain", "➕ Buy for another account"), "jose:buy:new"))
    : row(button(3, T(lang, "🛒 Beli 1 bulan", "🛒 Buy 1 month"), "jose:buy:new"), renew(2));
  return { embeds: [card, ...more], components: [buttons] };
}

// "Your QR is ready" and "you still have an open order", each with a button that jumps to the thread.
export function threadNote(lang: Lang, state: "placed" | "open", guild: string, thread: string): MessageBody {
  const placed = state === "placed";
  return {
    embeds: [
      {
        title: placed ? T(lang, "😺 Meong! QR-mu sudah siap", "😺 Meow! Your QR is ready") : T(lang, "😼 Meong, masih ada pesanan terbuka", "😼 Meow, you still have an open order"),
        description: placed ? T(lang, `Buka thread ini untuk scan QR-nya: <#${thread}>`, `Open this thread to scan it: <#${thread}>`) : T(lang, `Kamu masih punya pesanan yang belum dibayar. QR barunya sudah ada di <#${thread}>.`, `You still have an unpaid order. A new QR is waiting in <#${thread}>.`),
        color: placed ? DONE : WAIT,
        footer: { text: FOOTER },
      },
    ],
    components: [row(linkButton(T(lang, "💬 Buka thread", "💬 Open the thread"), `https://discord.com/channels/${guild}/${thread}`))],
  };
}

export function cannotRenewMessage(lang: Lang): MessageBody {
  return { embeds: [{ description: SHOP_TEXT.cannotRenew[lang], color: WAIT, footer: { text: FOOTER } }], components: [row(button(3, T(lang, "🛒 Beli 1 bulan", "🛒 Buy 1 month"), "jose:buy:new"))] };
}

// Rp 20.037 in Indonesian, Rp 20,037 in English.
export const rupiah = (lang: Lang, amount: number) => `Rp ${String(Math.trunc(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "id" ? "." : ",")}`;

// ---- in the buyer's private thread (the buyer is mentioned, so they get a notification) ----

// The pay buttons carry the kind of sale, the buyer's language and the order number (see jose-deliver.ts). The number
// before the order is the amount of the QR on "done", and the chosen amount of a top-up on "new".
const payId = (what: "done" | "new", lang: Lang, kind: Kind, order: string, amount?: number) =>
  `jose:pay:${what}:${kind === "renew" ? "r" : kind === "topup" ? "t" : "n"}:${lang}:${amount ? `${Math.trunc(amount)}:` : ""}${order}`;
const newQrButton = (lang: Lang, kind: Kind, order: string, base?: number) => button(1, T(lang, "🔄 QR baru", "🔄 New QR"), payId("new", lang, kind, order, base));

// The QR, its amount already filled in. The picture is attached to the same message as `file`. `until` is written as
// Discord time, so the countdown runs by itself.
export function qrMessage(lang: Lang, kind: Kind, buyer: string, order: string, amount: number, until: number, file: string): MessageBody {
  const sum = rupiah(lang, amount);
  const renew = kind === "renew";
  const topup = kind === "topup";
  const chosen = rupiah(lang, chosenAmount(amount));
  const whole = topup ? T(lang, " Semuanya masuk saldo.", " All of it goes into your balance.") : "";
  const at = `<t:${unix(until)}:t>`;
  const left = `<t:${unix(until)}:R>`;
  const text =
    lang === "id"
      ? [
          `Scan QR ini. Jumlahnya sudah terisi: **${sum}**.${whole}`,
          "Buka Discord di HP? Simpan gambarnya, lalu pilih dari galeri di aplikasi bank atau e-wallet kamu.",
          "Nama yang muncul harus **Jompt**. Jangan ubah jumlahnya, karena dari situ kami mengenali pembayaranmu.",
          `${topup ? "Saldonya masuk" : renew ? "Kabar perpanjangannya dikirim" : "Kodenya dikirim"} di sini, otomatis.`,
          `Berlaku sampai ${at} (${left}). Lewat waktu? Tekan **QR baru**.`,
        ]
      : [
          `Scan this QR. The amount is already filled in: **${sum}**.${whole}`,
          "Reading this on your phone? Save the picture and pick it from the gallery in your bank or e-wallet app.",
          "The name shown must be **Jompt**. Please do not change the amount: it is how we recognise your payment.",
          `${topup ? "Your balance is added" : renew ? "Your renewal is confirmed" : "Your code arrives"} here by itself.`,
          "QRIS works with Indonesian banks and e-wallets.",
          `Good until ${at} (${left}). Too late? Press **New QR**.`,
        ];
  return {
    content: `<@${buyer}>`,
    allowed_mentions: ping(buyer),
    embeds: [
      {
        title: topup
          ? T(lang, `😺 Meong! Isi saldo ${chosen}`, `😺 Meow! Top up ${chosen}`)
          : renew
            ? T(lang, "😺 Meong! Bayar perpanjangan 1 bulan", "😺 Meow! Pay for your 1-month renewal")
            : T(lang, "😺 Meong! Bayar JoSe 1 bulan", "😺 Meow! Pay for 1 month of JoSe"),
        description: [...text, T(lang, "😽 *Kucingnya nungguin di sini, ya.*", "😽 *The cat waits right here.*")].join("\n\n"),
        color: COLOR,
        image: { url: `attachment://${file}` },
        footer: { text: `${steps(lang, 2)}\n${FOOTER}` },
      },
    ],
    components: [row(button(3, T(lang, "✅ Saya sudah bayar", "✅ I have paid"), payId("done", lang, kind, order, amount)), newQrButton(lang, kind, order, topup ? chosenAmount(amount) : undefined))],
  };
}

// Five minutes before the QR runs out, in the buyer's thread. `kind` is null when the QR message is not there any
// more: then there is no button, because a new QR has to know what is being bought. `base`: the chosen amount of a
// top-up, which its "New QR" needs.
export function reminderMessage(lang: Lang, kind: Kind | null, buyer: string, order: string, until: number, base?: number): MessageBody {
  const left = `<t:${unix(until)}:R>`;
  const renew = kind === "renew";
  const topup = kind === "topup";
  const ask = topup ? T(lang, "Masih mau isi saldo?", "Still want to top up?") : renew ? T(lang, "Masih mau perpanjang?", "Still want to renew?") : T(lang, "Masih mau beli?", "Still want to buy?");
  const how = kind ? T(lang, "Bayar sekarang, atau tekan **QR baru**.", "Pay now, or press **New QR**.") : T(lang, "Bayar sekarang.", "Pay now.");
  const wait = topup
    ? T(lang, "Sudah bayar? Tunggu saja, saldonya masuk otomatis.", "Already paid? Just wait, your balance is added by itself.")
    : renew
      ? T(lang, "Sudah bayar? Tunggu saja, kabarnya dikirim otomatis.", "Already paid? Just wait, the news arrives by itself.")
      : T(lang, "Sudah bayar? Tunggu saja, kodenya dikirim otomatis.", "Already paid? Just wait, your code arrives by itself.");
  return {
    content: `<@${buyer}> ${T(lang, `😼 Meong! QR kamu habis ${left}.`, `😼 Meow! Your QR runs out ${left}.`)} ${ask} ${how} ${wait} 🐾`,
    allowed_mentions: ping(buyer),
    ...(kind && (!topup || base) ? { components: [row(newQrButton(lang, kind, order, topup ? base : undefined))] } : {}),
  };
}

// "I have paid" while nothing has been seen. `told`: the owner has a card about it.
export function notSeenText(lang: Lang, renew: boolean, told: boolean, manual = false, topup = false): string {
  const first = T(lang, "🙀 Pembayaranmu belum terlihat.", "🙀 We cannot see your payment yet.");
  const then = manual ? T(lang, "Pengecekan otomatis lagi mati, jadi harus dicek manual.", "Automatic checking is off, so it has to be checked by hand.") : topup ? T(lang, "Saldonya masuk di sini otomatis begitu terbaca.", "Your balance is added here by itself once we do.") : renew ? T(lang, "Kabarnya dikirim di sini otomatis begitu masuk.", "Your renewal is confirmed here by itself once we do.") : T(lang, "Kodenya dikirim di sini otomatis begitu masuk.", "Your code arrives here by itself once we do.");
  const last = told ? T(lang, " Kami juga sudah diberi tahu.", " We have been told too.") : "";
  return `${first} ${then}${last} 🐾`;
}

export function codeMessage(lang: Lang, buyer: string, code: string, download: string | null): MessageBody {
  const link = download && /^https:\/\/\S+$/.test(download) ? download : null;
  const how = [
    T(lang, "1. Unduh dan pasang JoSe: ", "1. Download and install JoSe: ") + (link ? T(lang, `[unduh di sini](${link}).`, `[download it here](${link}).`) : T(lang, "link unduhannya dikirim admin di sini.", "an admin will send the download link here.")),
    T(lang, "2. Di JoSe tekan **Baru beli, atau lupa kata sandi?**, lalu isi email dan kode ini.", "2. In JoSe, press **Just bought it, or forgot your password?**, then enter your email and this code."),
    T(lang, "3. Buat kata sandimu. Simpan kodenya, dan jangan dibagikan.", "3. Create your password. Keep the code, and do not share it."),
  ].join("\n");
  return {
    content: `<@${buyer}>`,
    allowed_mentions: ping(buyer),
    embeds: [
      {
        title: T(lang, "😻 Purr... Pembayaran diterima", "😻 Purr... Payment received"),
        // A code block can be copied with one press.
        description: `${T(lang, "Kode pembelianmu:", "Your purchase code:")}\n\`\`\`\n${code}\n\`\`\``,
        color: DONE,
        fields: [{ name: T(lang, "Cara memakainya", "How to use it"), value: how.slice(0, 1024) }],
        footer: { text: `${T(lang, "Ruang pembeli terbuka sendiri paling lama 10 menit setelah kamu masuk.", "The rooms for buyers open by themselves within 10 minutes after you sign in.")}\n${FOOTER}` },
      },
    ],
    ...(link && link.length <= 512 ? { components: [row(linkButton(T(lang, "⬇️ Unduh JoSe", "⬇️ Download JoSe"), link))] } : {}),
  };
}

export const renewedMark = (paidUntil: number) => `<t:${unix(paidUntil)}:D>`;

export function renewedMessage(lang: Lang, buyer: string, paidUntil: number): MessageBody {
  const date = renewedMark(paidUntil);
  return {
    content: `<@${buyer}>`,
    allowed_mentions: ping(buyer),
    embeds: [
      {
        title: T(lang, "😻 Purr... JoSe kamu diperpanjang", "😻 Purr... your JoSe is renewed"),
        description: T(lang, `Pembayaran diterima. JoSe kamu aktif sampai ${date}. Kalau JoSe-nya terkunci, tekan **Cek lagi** di sana.`, `Payment received. Your JoSe is active until ${date}. If JoSe is locked, press **Check again** there.`),
        color: DONE,
        footer: { text: `${steps(lang, 5)}\n${FOOTER}` },
      },
    ],
  };
}

// ---- the wallet ----

// A finished top-up. The order in the footer keeps the message from being written twice.
export function topUpMessage(lang: Lang, buyer: string, added: number, balance: number, order: string): MessageBody {
  return {
    content: `<@${buyer}>`,
    allowed_mentions: ping(buyer),
    embeds: [
      {
        title: T(lang, "😻 Purr... saldo masuk!", "😻 Purr... your balance is in!"),
        description: T(lang, `Pembayaran diterima. **${rupiah(lang, added)}** masuk dompetmu. Saldo sekarang **${rupiah(lang, balance)}**.`, `Payment received. **${rupiah(lang, added)}** went into your wallet. Your balance is now **${rupiah(lang, balance)}**.`),
        color: DONE,
        footer: { text: `${FOOTER} · ${order}` },
      },
    ],
    components: [row(button(3, T(lang, "🛒 Beli 1 bulan", "🛒 Buy 1 month"), "jose:buy:new"), button(1, T(lang, "🔁 Perpanjang 1 bulan", "🔁 Renew for 1 month"), "jose:buy:renew"), button(2, T(lang, "👛 Dompet", "👛 Wallet"), WALLET_BUTTON))],
  };
}

type Month = "new" | "renew";
const byQr = (lang: Lang, kind: Month) => button(2, T(lang, "📷 Bayar pakai QR", "📷 Pay by QR"), `jose:buy:${kind}:qr`);
const card = (title: string, description: string, color: number, components: unknown[]): MessageBody => ({ embeds: [{ title, description, color, footer: { text: FOOTER } }], components });

// Asked before anything is taken from the balance. `request` makes this one button pay once, however often pressed.
export function walletAsk(lang: Lang, kind: Month, balance: number, request: string): MessageBody {
  const what = kind === "renew" ? T(lang, "perpanjang 1 bulan", "a 1-month renewal") : T(lang, "JoSe 1 bulan", "1 month of JoSe");
  return card(
    T(lang, "👛 Meong! Bayar dari saldo?", "👛 Meow! Pay from your balance?"),
    T(lang, `Saldo kamu **${rupiah(lang, balance)}**. Bayar **${rupiah(lang, MONTH_PRICE)}** dari saldo untuk ${what}?`, `Your balance is **${rupiah(lang, balance)}**. Pay **${rupiah(lang, MONTH_PRICE)}** from it for ${what}?`),
    COLOR,
    [row(button(3, T(lang, "✅ Bayar dari saldo", "✅ Pay from balance"), `jose:w:pay:${kind === "renew" ? "r" : "n"}:${request}`), byQr(lang, kind))],
  );
}

export function notEnoughMessage(lang: Lang, kind: Month, balance: number, price: number): MessageBody {
  return card(
    T(lang, "🙀 Meong, saldonya kurang", "🙀 Meow, not enough balance"),
    T(lang, `Saldo kamu **${rupiah(lang, balance)}**, harganya **${rupiah(lang, price)}**.`, `You have **${rupiah(lang, balance)}**, the price is **${rupiah(lang, price)}**.`),
    WAIT,
    [row(button(3, T(lang, "➕ Isi saldo", "➕ Top up"), WALLET_BUTTON), byQr(lang, kind))],
  );
}

export function walletPaidMessage(lang: Lang, guild: string, thread: string): MessageBody {
  return card(
    T(lang, "😸 Meong! Dibayar dari saldo", "😸 Meow! Paid from your balance"),
    T(lang, `Kabarnya ada di <#${thread}>.`, `The news is in <#${thread}>.`),
    DONE,
    [row(linkButton(T(lang, "💬 Buka thread", "💬 Open the thread"), `https://discord.com/channels/${guild}/${thread}`))],
  );
}

export const walletStuckText = (lang: Lang) =>
  T(lang, "😿 Meong, saldonya belum bisa dipakai. Tekan lagi sebentar lagi, tidak akan terpotong dua kali.", "😿 Meow, your balance cannot be used right now. Press again in a moment, it is never taken twice.");

// ---- for the owner (Indonesian) ----

// Posted in #pesanan-jose when a buyer says they paid and the money has not been seen.
export function paidCard(o: { owner: string | null; buyer: string; renew: boolean; topup?: boolean; amount: number | null; thread: string; lang: Lang; order: string }): MessageBody {
  return {
    content: o.owner ? `<@${o.owner}>` : "",
    allowed_mentions: { parse: [], ...(o.owner ? { users: [o.owner] } : {}) },
    embeds: [
      {
        title: "🙀 Pembeli bilang sudah bayar, uangnya belum terbaca",
        color: WAIT,
        fields: [
          { name: "Pembeli", value: `<@${o.buyer}>`, inline: true },
          { name: "Jumlah", value: o.amount ? rupiah("id", o.amount) : "lihat di thread", inline: true },
          { name: "Jenis", value: o.topup ? "👛 Isi saldo" : o.renew ? "🔁 Perpanjang 1 bulan" : "🛒 Beli baru, 1 bulan", inline: true },
          { name: "Thread", value: `<#${o.thread}>`, inline: true },
        ],
        footer: { text: "Kalau JoSe Admin membaca pembayarannya, kodenya terkirim sendiri. Tekan Uang masuk, kirim hanya kalau kamu sendiri sudah melihat uang sejumlah itu masuk." },
      },
    ],
    components: [row(button(3, "💰 Uang masuk, kirim", `jose:ord:ok:${o.lang}:${o.order}`))],
  };
}
