// Selling JoSe through the bot (handoff from the JoSe chat, 23 Dec 2026). What a buyer sees, every answer private:
//   "Saya ingin beli JoSe" in #verifikasi -> what JoSe is, three photos, the price, "Beli 1 bulan" (or "Perpanjang")
//   -> how to pay and "Sudah bayar" -> a box for the sender's name and, if wanted, a picture of the payment
//   -> a private thread under #verifikasi (buyer, bot, owner) and an order in #pesanan-jose (owner and bot only).
// The owner checks the money by hand and presses "Uang masuk, kirim": the JoSe account server (jose-akun.ts) makes
// the code or adds the month, and the bot writes it in the thread. Nothing is ever delivered by any other press.
//
// No table: an open order is a message in #pesanan-jose that still has its buttons (their custom_id holds buyer,
// thread, renewal and language), and that message's id is the order number the account server remembers. To cancel
// an order the owner deletes its message.
//
// The payment instructions are not in the code (the repo is public): the owner writes them in #pesanan-jose, with the
// QR picture attached, and pins that message. Without such a pin there is no buy button.
import "server-only";
import { botConfig, discord, DiscordApiError, type BotConfig, type Embed } from "./api";
import { SITE } from "@/lib/site";
import { isUserId, joseDoor, type BotDiscord } from "./jose-akun";
import { memberOf, notHere } from "./jose-connect";
import { guildChannels, ownerOf, textChannel, type GuildChannel } from "./jose-guild";
import { ORDERS_CHANNEL, VERIFY_CHANNEL } from "./names";
import { reply } from "./search";
import { plain, type Lang } from "./text";
import type { Interaction } from "./types";

export const WANT_BUTTON = "jose:v:want";
const PHOTOS = ["obrolan", "rapat", "pribadi"]; // public/jose/<name>-<id|en>.webp
const MAX_PROOF = 8_000_000; // bytes; a bigger picture is asked for in the thread instead

type Kind = "new" | "renew";
type Sale = Awaited<ReturnType<BotDiscord["deliver"]>>;

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const say = (content: string) => reply({ content }, true);
const button = (style: number, label: string, custom_id: string) => ({ type: 2, style, label, custom_id });
const row = (...buttons: unknown[]) => ({ type: 1, components: buttons });
const unix = (ms: number) => Math.floor(ms / 1000);

// ---- every text a buyer reads (the owner has seen them: keep them in step with docs/discord-bot.md) ----

export const SHOP_TEXT = {
  offer: {
    id: "**JoSe: semua agent Muse kamu, dalam satu obrolan.** Aplikasi Windows. Kamu menulis sekali, lalu beberapa agent membaca, menjawab, dan saling membantu di layar yang sama. Rp 20.000 per bulan, satu akun untuk satu laptop. Yang dibutuhkan: Windows 10 atau 11, dan minimal dua akun Muse. Akun Muse tidak termasuk. JoSe dibuat oleh Jompt, tidak terkait dengan Meta atau Muse.",
    en: "**JoSe: all your Muse agents in one chat.** A Windows app. Write once, and several agents read it, answer, and help each other on the same screen. Rp 20,000 per month, one account for one laptop. You need Windows 10 or 11 and at least two Muse accounts. Muse accounts are not included. JoSe is made by Jompt and is not affiliated with Meta or Muse.",
  },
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

export function codeText(lang: Lang, code: string, download: string | null): string {
  const link = download && /^https:\/\/\S+$/.test(download) ? `<${download}>` : null;
  return lang === "id"
    ? [
        `Pembayaran diterima. Kode pembelianmu: \`${code}\`.`,
        `1. Unduh dan pasang JoSe: ${link ?? "link unduhannya dikirim admin di sini."}`,
        "2. Di JoSe tekan **Baru beli, atau lupa kata sandi?**, lalu isi email dan kode ini.",
        "3. Buat kata sandimu. Simpan kodenya, dan jangan dibagikan.",
        "Ruang pembeli terbuka sendiri paling lama 10 menit setelah kamu masuk.",
      ].join("\n")
    : [
        `Payment received. Your purchase code: \`${code}\`.`,
        `1. Download and install JoSe: ${link ?? "an admin will send the download link here."}`,
        "2. In JoSe, press **Just bought it, or forgot your password?**, then enter your email and this code.",
        "3. Create your password. Keep the code, and do not share it.",
        "The rooms for buyers open by themselves within 10 minutes after you sign in.",
      ].join("\n");
}

export function renewedText(lang: Lang, paidUntil: number): string {
  const date = `<t:${unix(paidUntil)}:D>`; // shown in the reader's own language and time zone
  return T(lang, `Pembayaran diterima. JoSe kamu aktif sampai ${date}. Kalau JoSe-nya terkunci, tekan **Sudah bayar** di sana.`, `Payment received. Your JoSe is active until ${date}. If JoSe is locked, press **I have paid** there.`);
}

const closed = (lang: Lang) => T(lang, "🙀 Penjualan JoSe lagi tutup. Coba lagi nanti.", "🙀 JoSe is not on sale right now. Try again later.");
const openText = (lang: Lang, thread: string) => T(lang, `📦 Kamu masih punya pesanan yang belum selesai: <#${thread}>. Lanjutkan di sana.`, `📦 You still have an open order: <#${thread}>. Carry on there.`);
const failed = (lang: Lang) => T(lang, "😿 Ada yang gagal di sisi bot. Coba lagi sebentar lagi, atau tanya admin.", "😿 Something failed on the bot's side. Try again in a moment, or ask an admin.");

// ---- is the shop open ----

interface Stored {
  id: string;
  content?: string;
  author?: { id?: string; bot?: boolean };
  attachments?: { url?: string; filename?: string; content_type?: string }[];
  components?: { components?: { custom_id?: string }[] }[];
}

// The newest pinned message by the owner that has both text and a picture.
async function paySettings(cfg: BotConfig, ordersChannel: string): Promise<{ text: string; qr: string } | null> {
  const owner = await ownerOf(cfg);
  if (!owner) throw new Error("the server owner is not known");
  const res = await discord<{ items?: { pinned_at?: string; message?: Stored }[] }>("GET", `/channels/${ordersChannel}/messages/pins?limit=50`, cfg.token);
  const pins = [...(res.items ?? [])].sort((a, b) => String(b.pinned_at).localeCompare(String(a.pinned_at)));
  for (const { message } of pins) {
    if (message?.author?.id !== owner) continue;
    const text = (message.content ?? "").trim();
    const picture = message.attachments?.find((a) => a.url && (a.content_type?.startsWith("image/") || /\.(png|jpe?g|webp|gif)$/i.test(a.filename ?? "")));
    if (text && picture?.url) return { text, qr: picture.url };
  }
  return null;
}

// For the message in #verifikasi: true with the buy button, false without, null when it cannot be told.
export async function salesState(cfg: BotConfig, channels: GuildChannel[]): Promise<boolean | null> {
  const orders = textChannel(channels, ORDERS_CHANNEL);
  if (!orders) return false;
  try {
    return (await paySettings(cfg, orders.id)) !== null;
  } catch (err) {
    console.error("JoSe payment settings could not be read", err instanceof Error ? err.message : err);
    return null;
  }
}

// The thread of this member's open order, if there is one.
async function openOrder(cfg: BotConfig, ordersChannel: string, buyer: string): Promise<string | null> {
  const messages = await discord<Stored[]>("GET", `/channels/${ordersChannel}/messages?limit=100`, cfg.token);
  for (const m of messages) {
    if (!m.author?.bot) continue;
    for (const c of (m.components ?? []).flatMap((r) => r.components ?? [])) {
      const [a, b, , member, thread] = (c.custom_id ?? "").split(":");
      if (a === "jose" && b === "ord" && member === buyer && thread) return thread;
    }
  }
  return null;
}

// The shop for this member right now, or the answer that says why not.
async function shopFor(i: Interaction, lang: Lang): Promise<{ answer: unknown } | { cfg: BotConfig; user: string; pay: { text: string; qr: string } }> {
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!cfg || !user) return { answer: say(notHere(lang)) };
  const orders = textChannel(await guildChannels(cfg), ORDERS_CHANNEL);
  if (!orders) return { answer: say(closed(lang)) };
  const thread = await openOrder(cfg, orders.id, user);
  if (thread) return { answer: say(openText(lang, thread)) };
  const pay = await paySettings(cfg, orders.id);
  return pay ? { cfg, user, pay } : { answer: say(closed(lang)) };
}

// ---- the buyer ----

// "Saya ingin beli JoSe": the offer. Somebody who already has an account that can be renewed is offered that first.
async function offer(i: Interaction, lang: Lang) {
  const shop = await shopFor(i, lang);
  if ("answer" in shop) return shop.answer;
  let customer: Awaited<ReturnType<BotDiscord["customer"]>> | null = null;
  try {
    customer = (await joseDoor()?.customer({ user: shop.user })) ?? null;
  } catch (err) {
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  if (!customer) return say(T(lang, "😿 Server JoSe sedang tidak bisa dihubungi. Coba lagi sebentar lagi.", "😿 The JoSe server cannot be reached right now. Try again in a moment."));

  let until = "";
  if (customer.canRenew && customer.paidUntil) {
    const date = `<t:${unix(customer.paidUntil)}:D>`;
    until = customer.paidUntil > Date.now() ? T(lang, `\n\nAkun JoSe-mu aktif sampai ${date}.`, `\n\nYour JoSe account is active until ${date}.`) : T(lang, `\n\nAkun JoSe-mu habis pada ${date}.`, `\n\nYour JoSe account ran out on ${date}.`);
  }
  const buttons = customer.canRenew
    ? row(button(1, T(lang, "Perpanjang 1 bulan", "Renew for 1 month"), "jose:buy:renew"), button(2, T(lang, "Beli untuk akun lain", "Buy for another account"), "jose:buy:new"))
    : row(button(1, T(lang, "Beli 1 bulan", "Buy 1 month"), "jose:buy:new"));
  const embeds: Embed[] = PHOTOS.map((name) => ({ image: { url: `${SITE.url}/jose/${name}-${lang}.webp` } }));
  return reply({ content: SHOP_TEXT.offer[lang] + until, embeds, components: [buttons] }, true);
}

// "Beli 1 bulan" / "Perpanjang": the owner's payment instructions and QR, then the price.
async function howToPay(i: Interaction, lang: Lang, kind: Kind) {
  const shop = await shopFor(i, lang);
  if ("answer" in shop) return shop.answer;
  return reply(
    {
      embeds: [{ description: shop.pay.text.slice(0, 4000), image: { url: shop.pay.qr } }, { description: SHOP_TEXT.pay[lang] }],
      components: [row(button(3, T(lang, "Sudah bayar", "I have paid"), `jose:paid:${kind}`))],
    },
    true,
  );
}

// "Sudah bayar": the box. It has to open at once, so nothing is looked up first.
function paidBox(lang: Lang, kind: Kind) {
  return {
    type: 9,
    data: {
      custom_id: `jose:m:paid:${kind}`,
      title: T(lang, "Sudah bayar", "I have paid"),
      components: [
        {
          type: 18,
          label: T(lang, "Nama pengirim", "Sender name"),
          description: T(lang, "Nama yang muncul di pembayaranmu", "The name shown on your payment"),
          component: { type: 4, custom_id: "nama", style: 1, min_length: 2, max_length: 60, required: true },
        },
        {
          type: 18,
          label: T(lang, "Bukti bayar (opsional)", "Proof of payment (optional)"),
          component: { type: 19, custom_id: "bukti", min_values: 0, max_values: 1, required: false, file_types: ["image"] },
        },
      ],
    },
  };
}

const answerOf = (i: Interaction, id: string) => (i.data?.components ?? []).map((c) => c.component).find((c) => c?.custom_id === id);

// The picture of the payment, taken from Discord so that it can be shown with the order.
async function proofOf(i: Interaction): Promise<{ blob: Blob; name: string } | "none" | "failed"> {
  const id = answerOf(i, "bukti")?.values?.[0];
  if (!id) return "none";
  try {
    const file = i.data?.resolved?.attachments?.[id];
    const url = new URL(file?.url ?? "");
    if (url.protocol !== "https:" || !["cdn.discordapp.com", "media.discordapp.net"].includes(url.hostname) || (file?.size ?? 0) > MAX_PROOF) return "failed";
    const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return "failed";
    const blob = await res.blob();
    if (blob.size > MAX_PROOF) return "failed";
    return { blob, name: `bukti.${/\.(png|jpe?g|webp|gif|heic)$/i.exec(file?.filename ?? "")?.[1]?.toLowerCase() ?? "png"}` };
  } catch {
    return "failed";
  }
}

// Members whose order is being made right now (in this Worker instance), so that a box sent twice makes one thread.
const busy = new Set<string>();

async function placeOrder(i: Interaction, lang: Lang, kind: Kind) {
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!cfg || !user) return say(notHere(lang));
  const sender = plain(answerOf(i, "nama")?.value ?? "", 60);
  if (!sender) return say(T(lang, "😼 Nama pengirimnya kosong. Tekan Sudah bayar lagi.", "😼 The sender name is empty. Press I have paid again."));
  if (busy.has(user)) return say(T(lang, "⏳ Pesananmu sedang dibuat, tunggu sebentar.", "⏳ Your order is being made, one moment."));
  busy.add(user);
  try {
    const channels = await guildChannels(cfg);
    const orders = textChannel(channels, ORDERS_CHANNEL);
    const lobby = textChannel(channels, VERIFY_CHANNEL);
    // The pin is not asked for here: somebody who has just paid must get their order in.
    if (!orders || !lobby) return say(closed(lang));
    const open = await openOrder(cfg, orders.id, user);
    if (open) return say(openText(lang, open));

    // Discord usernames are letters, digits, "_" and "."; anything else is dropped.
    const username = (i.member?.user?.username ?? "").replace(/[^\w.]/g, "").slice(0, 32) || "member";
    const owner = await ownerOf(cfg);
    // Opened as "invitable" so that the bot can put the two people in, then closed to further invites.
    const thread = await discord<{ id: string }>("POST", `/channels/${lobby.id}/threads`, cfg.token, { name: `JoSe ${kind === "renew" ? "perpanjang" : "beli"} · ${username}`.slice(0, 100), type: 12, invitable: true, auto_archive_duration: 10080 });
    await discord("PUT", `/channels/${thread.id}/thread-members/${user}`, cfg.token);
    // The owner sees every thread anyway; being in it is what brings the notifications.
    if (owner) await discord("PUT", `/channels/${thread.id}/thread-members/${owner}`, cfg.token).catch(() => undefined);
    await discord("PATCH", `/channels/${thread.id}`, cfg.token, { invitable: false }).catch(() => undefined);
    await discord("POST", `/channels/${thread.id}/messages`, cfg.token, { content: `<@${user}> ${(kind === "renew" ? SHOP_TEXT.orderedRenew : SHOP_TEXT.ordered)[lang]}`, allowed_mentions: { parse: [], users: [user] } });

    const proof = await proofOf(i);
    const lines = (proofLine: string) =>
      [
        `🧾 **Pesanan JoSe**${owner ? ` <@${owner}>` : ""}`,
        `Pembeli: <@${user}> (\`${username}\`)`,
        `Jenis: ${kind === "renew" ? "perpanjang 1 bulan" : "beli baru, 1 bulan"}`,
        "Harga: Rp 20.000",
        `Nama pengirim: ${sender}`,
        `Thread: <#${thread.id}>`,
        `Bukti bayar: ${proofLine}`,
        "-# Cek uangnya dulu. Tekan **Uang masuk, kirim** hanya kalau uangnya benar-benar sudah masuk. Membatalkan pesanan: hapus pesan ini.",
      ].join("\n");
    const tail = `${user}:${thread.id}:${kind === "renew" ? "r" : "n"}:${lang}`;
    const body = (proofLine: string) => ({
      content: lines(proofLine),
      components: [row(button(3, "Uang masuk, kirim", `jose:ord:ok:${tail}`), button(2, "Uang belum masuk", `jose:ord:no:${tail}`))],
      allowed_mentions: { parse: [], ...(owner ? { users: [owner] } : {}) },
    });
    const post = (payload: unknown) => discord("POST", `/channels/${orders.id}/messages`, cfg.token, payload);
    try {
      let sent = false;
      if (typeof proof === "object") {
        const form = new FormData();
        form.set("payload_json", JSON.stringify({ ...body("terlampir"), attachments: [{ id: 0, filename: proof.name }] }));
        form.set("files[0]", proof.blob, proof.name);
        sent = await post(form).then(
          () => true,
          (err) => (console.error("JoSe proof could not be attached", err instanceof Error ? err.message : err), false),
        );
      }
      if (!sent) await post(body(proof === "none" ? "tidak dikirim" : "gambarnya gagal diambil, minta di thread"));
    } catch (err) {
      await discord("POST", `/channels/${thread.id}/messages`, cfg.token, { content: T(lang, "😿 Pesananmu belum sampai ke admin. Tekan **Sudah bayar** sekali lagi.", "😿 Your order did not reach the admin. Press **I have paid** once more."), allowed_mentions: { parse: [] } }).catch(() => undefined);
      throw err;
    }
    return say(T(lang, `✅ Pesananmu sudah masuk. Lanjut di thread ini: <#${thread.id}>`, `✅ We have your order. Carry on in this thread: <#${thread.id}>`));
  } finally {
    busy.delete(user);
  }
}

// ---- the owner ----

// The order message, with a line added and its buttons replaced.
const update = (i: Interaction, line: string, components: unknown[]) => ({ type: 7, data: { content: `${i.message?.content ?? ""}\n${line}`.slice(-2000), components, allowed_mentions: { parse: [] } } });

// Writes the code (or the new end date) in the thread once: not again when the bot already wrote it there.
async function writeOnce(cfg: BotConfig, thread: string, buyer: string, order: string, text: string, mark: string): Promise<void> {
  const messages = await discord<Stored[]>("GET", `/channels/${thread}/messages?limit=50`, cfg.token);
  if (messages.some((m) => m.author?.bot && m.content?.includes(mark))) return;
  // The nonce makes Discord drop a second copy when two presses run side by side.
  await discord("POST", `/channels/${thread}/messages`, cfg.token, { content: `<@${buyer}> ${text}`, nonce: `o${order}`, enforce_nonce: true, allowed_mentions: { parse: [], users: [buyer] } });
}

async function ownerPress(i: Interaction, action: "ok" | "no" | "new", buyer: string, thread: string, renewal: boolean, buyerLang: Lang) {
  const cfg = botConfig();
  const presser = memberOf(i, cfg);
  const owner = cfg ? await ownerOf(cfg) : null;
  // The private channel is not enough: whoever gets past this line gets JoSe for free.
  if (!cfg || !presser || !owner || presser !== owner) return say("😼 Cuma pemilik server yang bisa menekan tombol ini.");
  const order = i.message?.id;
  if (!isUserId(order)) return say("🙀 Pesan pesanannya tidak terbaca. Coba tekan lagi.");

  if (action === "no") {
    try {
      await discord("POST", `/channels/${thread}/messages`, cfg.token, { content: `<@${buyer}> ${SHOP_TEXT.notFound[buyerLang]}`, allowed_mentions: { parse: [], users: [buyer] } });
    } catch (err) {
      console.error("JoSe thread could not be written", err instanceof Error ? err.message : err);
      return say("😿 Gagal menulis di thread. Coba tekan lagi.");
    }
    return say(`Sudah ditulis di <#${thread}> bahwa uangnya belum ketemu. Pesanannya masih terbuka.`);
  }

  let sale: Sale | null = null;
  try {
    sale = (await joseDoor()?.deliver({ order, user: buyer, renew: action === "ok" && renewal })) ?? null;
  } catch (err) {
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  if (!sale) return say("Server JoSe tidak menjawab. Tekan lagi sebentar lagi.");
  if (sale.result === "cannot_renew") {
    return update(i, "⚠️ Tidak bisa diperpanjang otomatis karena akunnya tidak jelas. Belum ada yang ditambahkan dan pembeli belum dikirimi apa pun. Tekan **Kirim kode baru** kalau mau mengirim kode.", [row(button(1, "Kirim kode baru", `jose:ord:new:${buyer}:${thread}:r:${buyerLang}`))]);
  }

  try {
    if (sale.result === "code") await writeOnce(cfg, thread, buyer, order, codeText(buyerLang, sale.code, sale.download), sale.code);
    else await writeOnce(cfg, thread, buyer, order, renewedText(buyerLang, sale.paidUntil), `<t:${unix(sale.paidUntil)}:D>`);
  } catch (err) {
    // The code is not in this message or in the log: it is kept by the account server, and the same press gets it again.
    console.error("JoSe sale could not be written in its thread", err instanceof Error ? err.message : err);
    if (err instanceof DiscordApiError && err.code === 10003) {
      return say(`🙀 Thread pesanannya sudah tidak ada. ${sale.result === "code" ? `Kodenya ada di JoSe Admin, di daftar kode terkirim dengan catatan \`Discord ${buyer}\`. Kirim sendiri ke <@${buyer}>.` : `Bulannya sudah masuk ke akunnya. Kabari <@${buyer}> sendiri.`}`);
    }
    return say("😿 Gagal menulis di thread. Tekan lagi, hasilnya tetap sama (tidak dobel).");
  }
  const note = sale.result === "code" && !sale.download ? "\n⚠️ Server tidak memberi link unduhan. Kirim link-nya di thread." : "";
  return update(i, `✅ Terkirim <t:${unix(Date.now())}:f>${note}`, []);
}

// ---- routing from jose.ts ----

const ORDER_BUTTON = /^jose:ord:(ok|no|new):(\d{15,21}):(\d{15,21}):(n|r):(id|en)$/;

export async function shopComponent(i: Interaction, lang: Lang): Promise<unknown | null> {
  const id = i.data?.custom_id ?? "";
  const paid = /^jose:paid:(new|renew)$/.exec(id);
  if (paid) return paidBox(lang, paid[1] as Kind);
  const buy = /^jose:buy:(new|renew)$/.exec(id);
  const ord = ORDER_BUTTON.exec(id);
  if (id !== WANT_BUTTON && !buy && !ord) return null;
  try {
    if (ord) return await ownerPress(i, ord[1] as "ok" | "no" | "new", ord[2], ord[3], ord[4] === "r", ord[5] as Lang);
    return buy ? await howToPay(i, lang, buy[1] as Kind) : await offer(i, lang);
  } catch (err) {
    console.error("JoSe shop failed", err instanceof Error ? err.message : err);
    return say(failed(ord ? "id" : lang));
  }
}

export async function shopModal(i: Interaction, lang: Lang): Promise<unknown | null> {
  const m = /^jose:m:paid:(new|renew)$/.exec(i.data?.custom_id ?? "");
  if (!m) return null;
  try {
    return await placeOrder(i, lang, m[1] as Kind);
  } catch (err) {
    console.error("JoSe order could not be made", err instanceof Error ? err.message : err);
    return say(failed(lang));
  }
}

// The deferral that fits each of these (see defer.ts). "Sudah bayar" opens its box at once, so it is not deferred.
export const shopDeferral = {
  component: (id: string) => (id === WANT_BUTTON || /^jose:buy:(new|renew)$/.test(id) ? { type: 5 as const, ephemeral: true } : ORDER_BUTTON.test(id) ? { type: 6 as const, ephemeral: false } : null),
  modal: (id: string) => (/^jose:m:paid:(new|renew)$/.test(id) ? { type: 5 as const, ephemeral: true } : null),
};
