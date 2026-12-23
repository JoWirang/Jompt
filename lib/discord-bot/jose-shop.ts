// Selling JoSe through the bot (handoffs from the JoSe chat, 23 Dec 2026). Nobody has to press anything for a sale:
//   "Saya ingin beli JoSe" in #verifikasi -> what JoSe is, three photos, the price, "Beli 1 bulan" (or "Perpanjang")
//   -> a private thread under #verifikasi (buyer, bot, owner) with a QR whose amount is already filled in
//   -> once the JoSe account server sees the money, the code (or the new end date) appears there (jose-deliver.ts).
// The server makes the sale, the amount and the picture, and knows when it is paid: the bot only shows and writes.
//
// For when the payment is not seen: "Saya sudah bayar" puts one card in #pesanan-jose (owner and bot only), where
// the owner, who saw the money, presses "Uang masuk, kirim". Nobody else can make the server count a sale as paid.
//
// No table in the bot: the sales are kept by the account server. "QR tidak bisa dibayar?" shows the shop's plain QR,
// which is not in the code (the repo is public): the owner attaches it in #pesanan-jose and pins that message.
import "server-only";
import { botConfig, discord, type BotConfig } from "./api";
import { joseDoor, type BotDiscord, type OpenSale } from "./jose-akun";
import { memberOf, notHere } from "./jose-connect";
import { addMember, customIds, deliverSales, historyOf, isDelivery, newThread, ORDER_BUTTON, orderOn, PAY_BUTTON, type Delivery, type Stored } from "./jose-deliver";
import { guildChannels, ownerOf, textChannel, type GuildChannel } from "./jose-guild";
import { cannotRenewMessage, button, notSeenText, offerMessage, paidCard, qrMessage, row, SHOP_TEXT, staticQrMessage, threadNote, WANT_BUTTON, type Kind } from "./jose-ui";
import { ORDERS_CHANNEL } from "./names";
import { reply } from "./search";
import type { Lang } from "./text";
import type { Interaction } from "./types";

export { WANT_BUTTON };

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const say = (content: string) => reply({ content }, true);
const show = (body: Parameters<typeof reply>[0]) => reply(body, true);
const unix = (ms: number) => Math.floor(ms / 1000);

const closed = (lang: Lang) => T(lang, "🙀 Penjualan JoSe lagi tutup. Coba lagi nanti.", "🙀 JoSe is not on sale right now. Try again later.");
const failed = (lang: Lang) => T(lang, "😿 Ada yang gagal di sisi bot. Coba lagi sebentar lagi, atau tanya admin.", "😿 Something failed on the bot's side. Try again in a moment, or ask an admin.");

// For the message in #verifikasi: the buy button needs #pesanan-jose (where the owner is told) and the door to the
// account server.
export const salesState = (channels: GuildChannel[]): boolean => Boolean(textChannel(channels, ORDERS_CHANNEL) && joseDoor());

// ---- the buyer ----

// "Saya ingin beli JoSe": the offer. Somebody who already has an account that can be renewed is offered that first.
async function offer(i: Interaction, lang: Lang) {
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!cfg || !user) return say(notHere(lang));
  if (!salesState(await guildChannels(cfg))) return say(closed(lang));
  let customer: Awaited<ReturnType<BotDiscord["customer"]>> | null = null;
  try {
    customer = (await joseDoor()?.customer({ user })) ?? null;
  } catch (err) {
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  if (!customer) return say(T(lang, "😿 Server JoSe sedang tidak bisa dihubungi. Coba lagi sebentar lagi.", "😿 The JoSe server cannot be reached right now. Try again in a moment."));
  return show(offerMessage(lang, customer));
}

// Asking twice gives the same sale, so a failed call is simply made again. Not when the server says why.
async function openSale(door: BotDiscord, wish: { user: string; renew: boolean }) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      return await door.openSale(wish);
    } catch (err) {
      const why = err instanceof Error ? err.message.slice(0, 100) : "error";
      console.error("JoSe sale could not be opened:", why);
      if (/no_qris|busy/.test(why)) break;
    }
  }
  return null;
}

async function sendQr(cfg: BotConfig, thread: string, lang: Lang, kind: Kind, buyer: string, sale: OpenSale): Promise<void> {
  const file = "qris.png";
  const form = new FormData();
  form.set("payload_json", JSON.stringify({ ...qrMessage(lang, kind, buyer, sale.order, sale.amount, file), attachments: [{ id: 0, filename: file }], nonce: `q${sale.order}`.slice(0, 25), enforce_nonce: true }));
  form.set("files[0]", new Blob([new Uint8Array(sale.picture)], { type: "image/png" }), file);
  await discord("POST", `/channels/${thread}/messages`, cfg.token, form);
}

// Members whose sale is being opened right now (in this Worker instance), so that a double press makes one thread.
const opening = new Set<string>();

// "Beli 1 bulan" / "Perpanjang": the thread with the QR, or the way back to it.
async function buy(i: Interaction, lang: Lang, kind: Kind) {
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!cfg || !user) return say(notHere(lang));
  if (!salesState(await guildChannels(cfg))) return say(closed(lang));
  const door = joseDoor()!;
  if (opening.has(user)) return say(T(lang, "⏳ QR-mu sedang dibuat, tunggu sebentar.", "⏳ Your QR is being made, one moment."));
  opening.add(user);
  try {
    const sale = await openSale(door, { user, renew: kind === "renew" });
    if (!sale) return say(SHOP_TEXT.cannotOpen[lang]);
    if (sale.result === "cannot_renew") return show(cannotRenewMessage(lang));

    let thread = sale.place;
    let history = thread ? await historyOf(cfg, thread) : null;
    const made = !thread || !history;
    if (!thread || !history) {
      // Discord usernames are letters, digits, "_" and "."; anything else is dropped.
      const username = (i.member?.user?.username ?? "").replace(/[^\w.]/g, "").slice(0, 32) || "member";
      const opened = await newThread(cfg, door, { order: sale.order, buyer: user, kind, name: username });
      if (!opened.joined) throw new Error("the buyer could not be put in the thread");
      thread = opened.id;
      history = [];
    } else if (!(await addMember(cfg, thread, user))) throw new Error("the buyer could not be put in the thread");
    // Also when an earlier try made the thread but not the QR.
    if (!history.some((m) => orderOn(m, PAY_BUTTON) === sale.order || isDelivery(m))) await sendQr(cfg, thread, lang, kind, user, sale);
    return show(threadNote(lang, made ? "placed" : "open", cfg.guildId, thread));
  } finally {
    opening.delete(user);
  }
}

// Orders whose card is being posted right now.
const carding = new Set<string>();

// One card per sale in #pesanan-jose. False when the owner could not be told.
async function tellOwner(cfg: BotConfig, card: Omit<Parameters<typeof paidCard>[0], "owner">): Promise<boolean> {
  if (carding.has(card.order)) return true;
  carding.add(card.order);
  try {
    const channel = textChannel(await guildChannels(cfg), ORDERS_CHANNEL);
    if (!channel) return false;
    const messages = await discord<Stored[]>("GET", `/channels/${channel.id}/messages?limit=100`, cfg.token);
    if (messages.some((m) => orderOn(m, ORDER_BUTTON) === card.order)) return true;
    await discord("POST", `/channels/${channel.id}/messages`, cfg.token, { ...paidCard({ ...card, owner: await ownerOf(cfg) }), nonce: `c${card.order}`.slice(0, 25), enforce_nonce: true });
    return true;
  } catch (err) {
    console.error("JoSe owner could not be told", err instanceof Error ? err.message : err);
    return false;
  } finally {
    carding.delete(card.order);
  }
}

// "Saya sudah bayar": look at once; if the money has not been seen, the owner is told.
async function paid(i: Interaction, lang: Lang, renew: boolean, threadLang: Lang, order: string) {
  const cfg = botConfig();
  const presser = memberOf(i, cfg);
  const thread = i.channel_id;
  if (!cfg || !presser || !isSnowflake(thread)) return say(notHere(lang));
  const seen = () => say(renew ? T(lang, "✅ Pembayaranmu sudah masuk. Lihat kabarnya di thread ini.", "✅ We have your payment. See the news in this thread.") : T(lang, "✅ Pembayaranmu sudah masuk. Kodenya ada di thread ini.", "✅ We have your payment. Your code is in this thread."));
  let delivery: Delivery | null = null;
  try {
    delivery = await deliverSales(cfg, { first: order });
  } catch (err) {
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  if (delivery?.sent.includes(order)) return seen();
  // Paid, but the message did not get through: the next run writes it.
  if (delivery?.failed.includes(order)) return say(T(lang, "✅ Pembayaranmu sudah masuk. Kabarnya menyusul di thread ini sebentar lagi.", "✅ We have your payment. It follows in this thread in a moment."));
  if ((await historyOf(cfg, thread))?.some(isDelivery)) return seen();
  // The buyer is whom the QR message names; the amount is on its other button.
  const buyer = /<@(\d{15,21})>/.exec(i.message?.content ?? "")?.[1] ?? presser;
  const amount = customIds(i.message ?? {}).map((id) => /^jose:pay:qr:(?:id|en):(\d{1,9})$/.exec(id)?.[1]).find(Boolean);
  const told = await tellOwner(cfg, { buyer, renew, amount: amount ? Number(amount) : null, thread, lang: threadLang, order });
  return say(notSeenText(lang, renew, told));
}

const isSnowflake = (v: unknown): v is string => typeof v === "string" && /^\d{15,21}$/.test(v);

// "QR tidak bisa dibayar?": the newest picture the owner pinned in #pesanan-jose.
async function staticQr(i: Interaction, lang: Lang, amount: number) {
  const cfg = botConfig();
  if (!cfg || !memberOf(i, cfg)) return say(notHere(lang));
  const channel = textChannel(await guildChannels(cfg), ORDERS_CHANNEL);
  const owner = await ownerOf(cfg);
  let picture: string | null = null;
  if (channel && owner) {
    const res = await discord<{ items?: { pinned_at?: string; message?: Stored }[] }>("GET", `/channels/${channel.id}/messages/pins?limit=50`, cfg.token);
    const pins = [...(res.items ?? [])].sort((a, b) => String(b.pinned_at).localeCompare(String(a.pinned_at)));
    for (const { message } of pins) {
      if (message?.author?.id !== owner) continue;
      picture = message.attachments?.find((a) => a.url && (a.content_type?.startsWith("image/") || /\.(png|jpe?g|webp|gif)$/i.test(a.filename ?? "")))?.url ?? null;
      if (picture) break;
    }
  }
  return show(staticQrMessage(lang, amount, picture));
}

// ---- the owner ----

// The order card, with a line added above it and its buttons replaced.
const update = (i: Interaction, line: string, components: unknown[]) => ({ type: 7, data: { content: `${i.message?.content ?? ""}\n${line}`.slice(-2000), components, allowed_mentions: { parse: [] } } });

async function ownerPress(i: Interaction, action: "ok" | "new", buyerLang: Lang, order: string) {
  const cfg = botConfig();
  const presser = memberOf(i, cfg);
  const owner = cfg ? await ownerOf(cfg) : null;
  // The private channel is not enough: whoever gets past this line gets JoSe for free.
  if (!cfg || !presser || !owner || presser !== owner) return say("😼 Cuma pemilik server yang bisa menekan tombol ini.");

  let result: "done" | "held" | "unknown" | null = null;
  try {
    result = (await joseDoor()?.confirmSale({ order, ...(action === "new" ? { asNew: true } : {}) }))?.result ?? null;
  } catch (err) {
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  if (!result) return say("Server JoSe tidak menjawab. Tekan lagi sebentar lagi.");
  if (result === "unknown") return update(i, "⌛ Pesanan ini sudah lewat 90 hari, tidak bisa dikirim dari sini.", []);
  if (result === "held") {
    return update(i, "⚠️ Bulannya tidak bisa ditambahkan ke akun mana pun. Pembeli belum dikirimi apa pun. Tekan **Kirim kode baru** kalau mau mengirim kode.", [row(button(1, "Kirim kode baru", `jose:ord:new:${buyerLang}:${order}`))]);
  }
  let delivery: Delivery | null = null;
  try {
    delivery = await deliverSales(cfg, { first: order, keepCard: order });
  } catch (err) {
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  if (!delivery || delivery.failed.includes(order)) return update(i, "⏳ Uangnya sudah dicatat, tapi pesannya belum bisa ditulis di thread. Dicoba lagi otomatis tiap menit.", []);
  // Not in the list any more also means written: an earlier run did it.
  return update(i, `✅ Terkirim <t:${unix(Date.now())}:f>`, []);
}

// ---- routing from jose.ts ----

const BUY_BUTTON = /^jose:buy:(new|renew)$/;
const QR_BUTTON = /^jose:pay:qr:(id|en):(\d{1,9})$/;

export async function shopComponent(i: Interaction, lang: Lang): Promise<unknown | null> {
  const id = i.data?.custom_id ?? "";
  const bought = BUY_BUTTON.exec(id);
  const done = PAY_BUTTON.exec(id);
  const qr = QR_BUTTON.exec(id);
  const ord = ORDER_BUTTON.exec(id);
  if (id !== WANT_BUTTON && !bought && !done && !qr && !ord) return null;
  try {
    if (ord) return await ownerPress(i, ord[1] as "ok" | "new", ord[2] as Lang, ord[3]);
    if (done) return await paid(i, lang, done[1] === "r", done[2] as Lang, done[3]);
    if (qr) return await staticQr(i, lang, Number(qr[2]));
    return bought ? await buy(i, lang, bought[1] as Kind) : await offer(i, lang);
  } catch (err) {
    console.error("JoSe shop failed", err instanceof Error ? err.message : err);
    return say(failed(ord ? "id" : lang));
  }
}

// The deferral that fits each of these (see defer.ts): all of them call Discord or the JoSe server.
export const shopDeferral = {
  component: (id: string) => (id === WANT_BUTTON || BUY_BUTTON.test(id) || PAY_BUTTON.test(id) || QR_BUTTON.test(id) ? { type: 5 as const, ephemeral: true } : ORDER_BUTTON.test(id) ? { type: 6 as const, ephemeral: false } : null),
};
