// How the JoSe screens look, and every text a buyer reads in the shop. Cards in the cat's ginger (look.ts), green once
// a sale is done, amber when something is missing. Pure functions, no I/O; jose-shop.ts decides when each is shown.
// The owner has seen these texts: keep them in step with docs/discord-bot.md.
import type { Embed, MessageBody } from "./api";
import { COLOR } from "./look";
import { SITE } from "@/lib/site";
import type { Lang } from "./text";

export type Kind = "new" | "renew";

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

export const SHOP_TEXT = {
  offerTitle: { id: "JoSe: semua agent Muse kamu, dalam satu obrolan.", en: "JoSe: all your Muse agents in one chat." },
  offerLead: {
    id: "Aplikasi Windows. Kamu menulis sekali, lalu beberapa agent membaca, menjawab, dan saling membantu di layar yang sama.",
    en: "A Windows app. Write once, and several agents read it, answer, and help each other on the same screen.",
  },
  price: { id: "**Rp 20.000** per bulan\nSatu akun untuk satu laptop", en: "**Rp 20,000** per month\nOne account for one laptop" },
  needs: { id: "Windows 10 atau 11\nMinimal dua akun Muse\n(akun Muse tidak termasuk)", en: "Windows 10 or 11\nAt least two Muse accounts\n(Muse accounts are not included)" },
  madeBy: { id: "JoSe dibuat oleh Jompt, tidak terkait dengan Meta atau Muse.", en: "JoSe is made by Jompt and is not affiliated with Meta or Muse." },
  pay: {
    id: "Bayar **Rp 20.000** dengan cara di atas. Sudah? Tekan **Sudah bayar**.",
    en: "Pay **Rp 20,000** as shown above. Done? Press **I have paid**.",
  },
  ordered: {
    id: "Pesananmu sudah masuk. Kami cek pembayarannya, lalu kodenya dikirim di sini.",
    en: "We have your order. We check the payment, then send your code here.",
  },
  orderedRenew: {
    id: "Pesanan perpanjanganmu sudah masuk. Kami cek pembayarannya, lalu kabarnya dikirim di sini.",
    en: "We have your renewal order. We check the payment, then write to you here.",
  },
  notFound: {
    id: "Kami belum menemukan pembayarannya. Cek lagi nama pengirim dan jumlahnya, lalu tulis di sini.",
    en: "We cannot find the payment yet. Please check the sender name and the amount, then write here.",
  },
};

// Where the buyer is: "✓ Pilih › ● Bayar › ○ Dicek › ○ Selesai". `at` is the step in hand, 1 to 4.
export function steps(lang: Lang, at: number): string {
  const names = lang === "id" ? ["Pilih", "Bayar", "Dicek", "Selesai"] : ["Choose", "Pay", "Check", "Done"];
  return names.map((n, i) => `${i + 1 < at ? "✓" : i + 1 === at ? "●" : "○"} ${n}`).join("  ›  ");
}

// ---- the offer and how to pay (private) ----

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
    title: `✨ ${SHOP_TEXT.offerTitle[lang]}`,
    description: SHOP_TEXT.offerLead[lang] + until,
    color: COLOR,
    fields: [
      { name: T(lang, "💰 Harga", "💰 Price"), value: SHOP_TEXT.price[lang], inline: true },
      { name: T(lang, "💻 Yang dibutuhkan", "💻 You need"), value: SHOP_TEXT.needs[lang], inline: true },
    ],
    footer: { text: SHOP_TEXT.madeBy[lang] },
  };
  const buttons = account.canRenew
    ? row(button(3, T(lang, "🔁 Perpanjang 1 bulan", "🔁 Renew for 1 month"), "jose:buy:renew"), button(2, T(lang, "➕ Beli untuk akun lain", "➕ Buy for another account"), "jose:buy:new"))
    : row(button(3, T(lang, "🛒 Beli 1 bulan", "🛒 Buy 1 month"), "jose:buy:new"));
  return { embeds: [card, ...more], components: [buttons] };
}

export function payMessage(lang: Lang, kind: Kind, pay: { text: string; qr: string }): MessageBody {
  return {
    embeds: [
      { title: T(lang, "💳 Cara bayar", "💳 How to pay"), description: pay.text.slice(0, 4000), color: COLOR, image: { url: pay.qr } },
      { description: SHOP_TEXT.pay[lang], color: COLOR, footer: { text: steps(lang, 2) } },
    ],
    components: [row(button(3, T(lang, "✅ Sudah bayar", "✅ I have paid"), `jose:paid:${kind}`))],
  };
}

// "Your order is in" and "you still have an open order", each with a button that jumps to the thread.
export function threadNote(lang: Lang, state: "placed" | "open", guild: string, thread: string): MessageBody {
  const placed = state === "placed";
  return {
    embeds: [
      {
        title: placed ? T(lang, "✅ Pesananmu sudah masuk", "✅ We have your order") : T(lang, "📦 Masih ada pesanan terbuka", "📦 You still have an open order"),
        description: placed ? T(lang, `Lanjut di thread ini: <#${thread}>`, `Carry on in this thread: <#${thread}>`) : T(lang, `Kamu masih punya pesanan yang belum selesai: <#${thread}>. Lanjutkan di sana.`, `You still have an open order: <#${thread}>. Carry on there.`),
        color: placed ? DONE : WAIT,
      },
    ],
    components: [row(linkButton(T(lang, "💬 Buka thread", "💬 Open the thread"), `https://discord.com/channels/${guild}/${thread}`))],
  };
}

// ---- in the buyer's private thread (the buyer is mentioned, so they get a notification) ----

export function orderedMessage(lang: Lang, kind: Kind, buyer: string): MessageBody {
  return {
    content: `<@${buyer}>`,
    allowed_mentions: ping(buyer),
    embeds: [
      {
        title: T(lang, "📦 Pesanan diterima", "📦 Order received"),
        description: (kind === "renew" ? SHOP_TEXT.orderedRenew : SHOP_TEXT.ordered)[lang],
        color: COLOR,
        fields: [
          { name: T(lang, "Pesanan", "Order"), value: kind === "renew" ? T(lang, "Perpanjang 1 bulan", "Renew 1 month") : T(lang, "Beli 1 bulan", "Buy 1 month"), inline: true },
          { name: T(lang, "Harga", "Price"), value: PRICE[lang], inline: true },
        ],
        footer: { text: steps(lang, 3) },
      },
    ],
  };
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
        title: T(lang, "🎉 Pembayaran diterima", "🎉 Payment received"),
        // A code block can be copied with one press.
        description: `${T(lang, "Kode pembelianmu:", "Your purchase code:")}\n\`\`\`\n${code}\n\`\`\``,
        color: DONE,
        fields: [{ name: T(lang, "Cara memakainya", "How to use it"), value: how.slice(0, 1024) }],
        footer: { text: T(lang, "Ruang pembeli terbuka sendiri paling lama 10 menit setelah kamu masuk.", "The rooms for buyers open by themselves within 10 minutes after you sign in.") },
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
        title: T(lang, "✅ JoSe kamu diperpanjang", "✅ Your JoSe is renewed"),
        description: T(lang, `Pembayaran diterima. JoSe kamu aktif sampai ${date}. Kalau JoSe-nya terkunci, tekan **Sudah bayar** di sana.`, `Payment received. Your JoSe is active until ${date}. If JoSe is locked, press **I have paid** there.`),
        color: DONE,
        footer: { text: steps(lang, 5) },
      },
    ],
  };
}

export function notFoundMessage(lang: Lang, buyer: string): MessageBody {
  return {
    content: `<@${buyer}>`,
    allowed_mentions: ping(buyer),
    embeds: [{ title: T(lang, "🔎 Pembayaran belum ketemu", "🔎 Payment not found yet"), description: SHOP_TEXT.notFound[lang], color: WAIT, footer: { text: steps(lang, 3) } }],
  };
}

// ---- the order, for the owner (Indonesian) ----

export function orderCard(o: { owner: string | null; buyer: string; username: string; kind: Kind; sender: string; thread: string; proof: string; picture?: string; tail: string }): MessageBody {
  return {
    content: o.owner ? `<@${o.owner}>` : "",
    allowed_mentions: { parse: [], ...(o.owner ? { users: [o.owner] } : {}) },
    embeds: [
      {
        title: "🧾 Pesanan JoSe baru",
        color: COLOR,
        fields: [
          { name: "Pembeli", value: `<@${o.buyer}>\n\`${o.username}\``, inline: true },
          { name: "Jenis", value: o.kind === "renew" ? "🔁 Perpanjang 1 bulan" : "🛒 Beli baru, 1 bulan", inline: true },
          { name: "Harga", value: PRICE.id, inline: true },
          { name: "Nama pengirim", value: o.sender, inline: true },
          { name: "Thread", value: `<#${o.thread}>`, inline: true },
          { name: "Bukti bayar", value: o.proof, inline: true },
        ],
        ...(o.picture ? { image: { url: `attachment://${o.picture}` } } : {}),
        footer: { text: "Cek uangnya dulu. Tekan Uang masuk, kirim hanya kalau uangnya benar-benar sudah masuk. Membatalkan pesanan: hapus pesan ini." },
      },
    ],
    components: [row(button(3, "💰 Uang masuk, kirim", `jose:ord:ok:${o.tail}`), button(2, "⌛ Uang belum masuk", `jose:ord:no:${o.tail}`))],
  };
}
