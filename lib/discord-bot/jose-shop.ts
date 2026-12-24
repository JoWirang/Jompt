// Selling JoSe through the bot (handoffs from the JoSe chat, 23 Dec 2026). Nobody has to press anything for a sale:
//   "Saya ingin beli JoSe" in #verifikasi -> what JoSe is, three photos, the price, "Beli 1 bulan" (or "Perpanjang")
//   -> a private thread under #verifikasi (buyer, bot, and the owner until the code is there) with a QR whose amount
//      is already filled in, shown as
//   good for 15 minutes ("QR baru" opens it again)
//   -> once the JoSe account server sees the money, the code (or the new end date) appears there (jose-deliver.ts).
// The server makes the sale, the amount and the picture, and knows when it is paid: the bot only shows and writes.
// A late payment is still recognised, so the bot never cancels anything.
//
// For when the payment is not seen: "Saya sudah bayar" puts one card in #pesanan-jose (owner and bot only), where
// the owner, who saw the money, presses "Uang masuk, kirim". Nobody else can make the server count a sale as paid.
//
// No table in the bot: the sales are kept by the account server. A buyer who cannot pay writes in their thread, where
// the owner is.
import "server-only";
import { botConfig, discord, type BotConfig } from "./api";
import { adminDown, newOrderCard } from "./jose-admin";
import { joseDoor, type BotDiscord, type OpenSale } from "./jose-akun";
import { memberOf, notHere } from "./jose-connect";
import { addMember, deliverSales, historyOf, isDelivery, newThread, ORDER_BUTTON, orderOn, PAY_BUTTON, stripPayButtons, type Delivery, type Stored } from "./jose-deliver";
import { guildChannels, ownerOf, textChannel, type GuildChannel } from "./jose-guild";
import { orderIndex } from "./jose-orders";
import { cannotRenewMessage, button, notSeenText, offerMessage, paidCard, qrMessage, row, SHOP_TEXT, threadNote, WANT_BUTTON, type Kind } from "./jose-ui";
import { ORDERS_CHANNEL } from "./names";
import { reply } from "./search";
import type { Lang } from "./text";
import type { Interaction } from "./types";
import { TG_ORDER_BUTTON } from "@/lib/telegram-bot/cards";
import { telegramOwnerPress } from "@/lib/telegram-bot/owner";

export { WANT_BUTTON };

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const say = (content: string) => reply({ content }, true);
const show = (body: Parameters<typeof reply>[0]) => reply(body, true);
const unix = (ms: number) => Math.floor(ms / 1000);

const closed = (lang: Lang) => T(lang, "🙀 Meong, penjualan JoSe lagi tutup. Coba lagi nanti.", "🙀 Meow, JoSe is not on sale right now. Try again later.");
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

// For /history and /recover. A sale goes on whether or not this can be written.
const noted = (order: string, user: string, thread: string, kind: Kind, amount: number) =>
  orderIndex()
    .opened({ order, user, thread, kind: kind === "renew" ? "r" : "n", amount })
    .catch((err) => console.error("JoSe order could not be noted", err instanceof Error ? err.message : err));

// The QR message: a new one in the thread, or (with `replace`) put where a QR or a reminder was.
async function sendQr(cfg: BotConfig, thread: string, lang: Lang, kind: Kind, buyer: string, sale: OpenSale, replace?: string): Promise<void> {
  const file = "qris.png";
  const message = qrMessage(lang, kind, buyer, sale.order, sale.amount, sale.until, file, adminDown(sale.adminSeen));
  const form = new FormData();
  form.set("payload_json", JSON.stringify({ ...message, attachments: [{ id: 0, filename: file }] }));
  form.set("files[0]", new Blob([new Uint8Array(sale.picture)], { type: "image/png" }), file);
  await discord(replace ? "PATCH" : "POST", `/channels/${thread}/messages${replace ? `/${replace}` : ""}`, cfg.token, form);
}

// Members whose QR is being made right now (in this Worker instance), so that a double press makes one.
const opening = new Set<string>();
const busy = (lang: Lang) => T(lang, "🐾 QR-mu sedang dibuat, tunggu sebentar.", "🐾 Your QR is being made, one moment.");

// "Beli 1 bulan" / "Perpanjang": the thread with the QR. Again within 3 days: the same thread, with a new QR message.
async function buy(i: Interaction, lang: Lang, kind: Kind) {
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!cfg || !user) return say(notHere(lang));
  if (!salesState(await guildChannels(cfg))) return say(closed(lang));
  const door = joseDoor()!;
  if (opening.has(user)) return say(busy(lang));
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
    await sendQr(cfg, thread, lang, kind, user, sale);
    await noted(sale.order, user, thread, kind, sale.amount);
    // Only the newest QR keeps its buttons.
    await stripPayButtons(cfg, thread, history);
    if (sale.place === null && sale.adminSeen === undefined) await newOrderCard(cfg, { order: sale.order, buyer: `<@${user}>`, amount: sale.amount, renew: kind === "renew" });
    return show(threadNote(lang, made ? "placed" : "open", cfg.guildId, thread));
  } finally {
    opening.delete(user);
  }
}

const seenText = (lang: Lang, renew: boolean) => (renew ? T(lang, "😸 Meong, pembayaranmu sudah masuk. Lihat kabarnya di thread ini.", "😸 Meow, we have your payment. See the news in this thread.") : T(lang, "😸 Meong, pembayaranmu sudah masuk. Kodenya ada di thread ini.", "😸 Meow, we have your payment. Your code is in this thread."));

// Writes what is paid before anything else is done about `order`. `said`: the answer when it is paid for, otherwise
// null. `manual`: JoSe Admin is off.
async function alreadyPaid(cfg: BotConfig, thread: string, lang: Lang, renew: boolean, order: string): Promise<{ said: string | null; manual: boolean }> {
  let delivery: Delivery | null = null;
  try {
    delivery = await deliverSales(cfg, { first: order });
  } catch (err) {
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  const manual = adminDown(delivery?.adminSeen);
  if (delivery?.sent.includes(order)) return { said: seenText(lang, renew), manual };
  // Paid, but the message did not get through: the next run writes it.
  if (delivery?.failed.includes(order)) return { said: T(lang, "😸 Meong, pembayaranmu sudah masuk. Kabarnya menyusul di thread ini sebentar lagi.", "😸 Meow, we have your payment. It follows in this thread in a moment."), manual };
  return { said: (await historyOf(cfg, thread))?.some(isDelivery) ? seenText(lang, renew) : null, manual };
}

// The buyer is whom the QR message or the reminder names, whoever presses.
const buyerOf = (i: Interaction, presser: string) => /<@(\d{15,21})>/.exec(i.message?.content ?? "")?.[1] ?? presser;

// "QR baru", on the QR message or on the reminder: the pressed message becomes a QR with 15 fresh minutes.
async function freshQr(i: Interaction, lang: Lang, kind: Kind, threadLang: Lang, order: string) {
  const cfg = botConfig();
  const presser = memberOf(i, cfg);
  const thread = i.channel_id;
  const pressed = i.message?.id;
  if (!cfg || !presser || !isSnowflake(thread) || !isSnowflake(pressed)) return say(notHere(lang));
  const door = joseDoor();
  if (!door) return say(SHOP_TEXT.cannotOpen[lang]);
  const buyer = buyerOf(i, presser);
  if (opening.has(buyer)) return say(busy(lang));
  opening.add(buyer);
  try {
    // Asking for a QR for something already paid would start a second sale.
    const paidFor = (await alreadyPaid(cfg, thread, lang, kind === "renew", order)).said;
    if (paidFor) return say(paidFor);
    const sale = await openSale(door, { user: buyer, renew: kind === "renew" });
    if (!sale) return say(SHOP_TEXT.cannotOpen[lang]);
    if (sale.result === "cannot_renew") return show(cannotRenewMessage(lang));
    // An old sale has run out and the server made another: it belongs to this thread too.
    if (sale.place !== thread) await door.placeSale({ order: sale.order, place: thread });
    await sendQr(cfg, thread, threadLang, kind, buyer, sale, pressed);
    await noted(sale.order, buyer, thread, kind, sale.amount);
    await stripPayButtons(cfg, thread, (await historyOf(cfg, thread)) ?? [], pressed);
    if (sale.place === null && sale.adminSeen === undefined) await newOrderCard(cfg, { order: sale.order, buyer: `<@${buyer}>`, amount: sale.amount, renew: kind === "renew" });
    return say(T(lang, `😺 Meong! QR baru sudah siap, berlaku sampai <t:${unix(sale.until)}:t>.`, `😺 Meow! Your new QR is ready, good until <t:${unix(sale.until)}:t>.`));
  } finally {
    opening.delete(buyer);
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
async function paid(i: Interaction, lang: Lang, renew: boolean, threadLang: Lang, order: string, amount: number | null) {
  const cfg = botConfig();
  const presser = memberOf(i, cfg);
  const thread = i.channel_id;
  if (!cfg || !presser || !isSnowflake(thread)) return say(notHere(lang));
  const { said, manual } = await alreadyPaid(cfg, thread, lang, renew, order);
  if (said) return say(said);
  const told = await tellOwner(cfg, { buyer: buyerOf(i, presser), renew, amount, thread, lang: threadLang, order });
  return say(notSeenText(lang, renew, told, manual));
}

const isSnowflake = (v: unknown): v is string => typeof v === "string" && /^\d{15,21}$/.test(v);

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

export async function shopComponent(i: Interaction, lang: Lang): Promise<unknown | null> {
  const telegram = TG_ORDER_BUTTON.exec(i.data?.custom_id ?? "");
  if (telegram) {
    // The owner's card of a Telegram order, in the same channel as the Discord ones.
    try {
      return await telegramOwnerPress(i, telegram[1] as "ok" | "new", telegram[2] as Lang, telegram[3]);
    } catch (err) {
      console.error("JoSe shop failed", err instanceof Error ? err.message : err);
      return say(failed("id"));
    }
  }
  const id = i.data?.custom_id ?? "";
  const bought = BUY_BUTTON.exec(id);
  const pay = PAY_BUTTON.exec(id);
  const ord = ORDER_BUTTON.exec(id);
  if (id !== WANT_BUTTON && !bought && !pay && !ord) return null;
  try {
    if (ord) return await ownerPress(i, ord[1] as "ok" | "new", ord[2] as Lang, ord[3]);
    if (pay) {
      const [, what, kind, threadLang, amount, order] = pay;
      return what === "done" ? await paid(i, lang, kind === "r", threadLang as Lang, order, amount ? Number(amount) : null) : await freshQr(i, lang, kind === "r" ? "renew" : "new", threadLang as Lang, order);
    }
    return bought ? await buy(i, lang, bought[1] as Kind) : await offer(i, lang);
  } catch (err) {
    console.error("JoSe shop failed", err instanceof Error ? err.message : err);
    return say(failed(ord ? "id" : lang));
  }
}

// The deferral that fits each of these (see defer.ts): all of them call Discord or the JoSe server. "QR baru" and the
// owner's buttons change the message they are on, so no "thinking…" note is put under it.
export const shopDeferral = {
  component: (id: string) => {
    if (ORDER_BUTTON.test(id) || TG_ORDER_BUTTON.test(id) || PAY_BUTTON.exec(id)?.[1] === "new") return { type: 6 as const, ephemeral: false };
    return id === WANT_BUTTON || BUY_BUTTON.test(id) || PAY_BUTTON.test(id) ? { type: 5 as const, ephemeral: true } : null;
  },
};
