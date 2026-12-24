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
// The sales and the wallet's balance are kept by the account server; the bot's table (jose-orders.ts) only says who
// bought what and in which thread. A buyer who cannot pay writes in their thread, where the owner is.
//
// The wallet (handoff of 24 Dec 2026): "Isi saldo" opens the same kind of thread with a QR. With enough in it, "Beli"
// and "Perpanjang" first ask whether to pay from the balance; then the thread is made and the code appears in it.
import "server-only";
import { botConfig, discord, type BotConfig } from "./api";
import { adminDown, newOrderCard, paymentsClosed } from "./jose-admin";
import { joseDoor, type BotDiscord, type OpenSale } from "./jose-akun";
import { memberOf, notHere } from "./jose-connect";
import { addMember, deliverSales, dropPayMessages, historyOf, isDelivery, newThread, ORDER_BUTTON, orderOn, PAY_BUTTON, type Delivery, type Stored } from "./jose-deliver";
import { guildChannels, ownerOf, textChannel, type GuildChannel } from "./jose-guild";
import { orderIndex } from "./jose-orders";
import { cannotRenewMessage, button, notEnoughMessage, notSeenText, offerMessage, paidCard, pausedText, qrMessage, row, SHOP_TEXT, threadNote, walletAsk, walletPaidMessage, walletStuckText, WANT_BUTTON, type Kind } from "./jose-ui";
import { chosenAmount, MONTH_PRICE, newRequest, type Wallet, type WalletPay } from "./jose-wallet";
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

type Month = "new" | "renew";
type Wish = { user: string } & ({ kind: Month } | { kind: "topup"; base: number });
const letter = (kind: Kind): "n" | "r" | "t" => (kind === "topup" ? "t" : kind === "renew" ? "r" : "n");

// Asking twice gives the same sale, so a failed call is simply made again. Not when the server says why.
async function openSale(door: BotDiscord, wish: Wish): Promise<OpenSale | { result: "cannot_renew" } | null> {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      if (wish.kind !== "topup") return await door.openSale({ user: wish.user, renew: wish.kind === "renew" });
      const made = await door.openTopUp({ user: wish.user, amount: wish.base });
      return made.result === "open" ? made : null;
    } catch (err) {
      const why = err instanceof Error ? err.message.slice(0, 100) : "error";
      console.error("JoSe sale could not be opened:", why);
      if (/no_qris|busy/.test(why)) break;
    }
  }
  return null;
}

// Null when the account server did not answer. The balance is only there; nothing of it is kept here.
export async function walletOf(user: string): Promise<Wallet | null> {
  try {
    return (await joseDoor()?.wallet({ user })) ?? null;
  } catch (err) {
    console.error("JoSe wallet could not be read", err instanceof Error ? err.name : "error");
    return null;
  }
}

// For /history and /recover. A sale goes on whether or not this can be written.
const noted = (order: string, user: string, thread: string, kind: Kind, amount: number) =>
  orderIndex()
    .opened({ order, user, thread, kind: letter(kind), amount })
    .catch((err) => console.error("JoSe order could not be noted", err instanceof Error ? err.message : err));

// The QR message, new at the end of the thread. Returns its id.
async function sendQr(cfg: BotConfig, thread: string, lang: Lang, kind: Kind, buyer: string, sale: OpenSale): Promise<string> {
  const file = "qris.png";
  const message = qrMessage(lang, kind, buyer, sale.order, sale.amount, sale.until, file);
  const form = new FormData();
  form.set("payload_json", JSON.stringify({ ...message, attachments: [{ id: 0, filename: file }] }));
  form.set("files[0]", new Blob([new Uint8Array(sale.picture)], { type: "image/png" }), file);
  return (await discord<{ id: string }>("POST", `/channels/${thread}/messages`, cfg.token, form)).id;
}

const newCard = async (cfg: BotConfig, sale: OpenSale, buyer: string, kind: Kind) => {
  if (sale.place === null && sale.adminSeen == null) await newOrderCard(cfg, { order: sale.order, buyer: `<@${buyer}>`, amount: sale.amount, renew: kind === "renew", topup: kind === "topup" });
};

// Discord usernames are letters, digits, "_" and "."; anything else is dropped.
const threadName = (i: Interaction) => (i.member?.user?.username ?? "").replace(/[^\w.]/g, "").slice(0, 32) || "member";

// Members whose QR is being made or whose wallet is being paid from right now (in this Worker instance), so that a
// double press makes one.
const opening = new Set<string>();
const busy = (lang: Lang) => T(lang, "🐾 QR-mu sedang dibuat, tunggu sebentar.", "🐾 Your QR is being made, one moment.");

// The thread with the QR, for a month or a top-up. Again within 3 days: the same thread, with a new QR message.
async function qrThread(i: Interaction, cfg: BotConfig, door: BotDiscord, lang: Lang, wish: Wish) {
  const { user, kind } = wish;
  if (await paymentsClosed(door)) return say(pausedText(lang));
  const sale = await openSale(door, wish);
  if (!sale) return say(SHOP_TEXT.cannotOpen[lang]);
  if (sale.result === "cannot_renew") return show(cannotRenewMessage(lang));

  let thread = sale.place;
  let history = thread ? await historyOf(cfg, thread) : null;
  const made = !thread || !history;
  if (!thread || !history) {
    const opened = await newThread(cfg, door, { order: sale.order, buyer: user, kind, name: threadName(i) });
    if (!opened.joined) throw new Error("the buyer could not be put in the thread");
    thread = opened.id;
    history = [];
  } else if (!(await addMember(cfg, thread, user))) throw new Error("the buyer could not be put in the thread");
  await sendQr(cfg, thread, lang, kind, user, sale);
  await noted(sale.order, user, thread, kind, sale.amount);
  // Only the newest QR stays.
  await dropPayMessages(cfg, thread, history);
  await newCard(cfg, sale, user, kind);
  return show(threadNote(lang, made ? "placed" : "open", cfg.guildId, thread));
}

// "Beli 1 bulan" / "Perpanjang". With enough in the wallet the member is asked first; `byQr` is that question's answer.
async function buy(i: Interaction, lang: Lang, kind: Month, byQr: boolean) {
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!cfg || !user) return say(notHere(lang));
  if (!salesState(await guildChannels(cfg))) return say(closed(lang));
  if (!byQr) {
    const wallet = await walletOf(user);
    if (wallet && wallet.balance >= MONTH_PRICE) {
      if (await paymentsClosed(joseDoor()!)) return say(pausedText(lang));
      return show(walletAsk(lang, kind, wallet.balance, newRequest()));
    }
  }
  if (opening.has(user)) return say(busy(lang));
  opening.add(user);
  try {
    return await qrThread(i, cfg, joseDoor()!, lang, { user, kind });
  } finally {
    opening.delete(user);
  }
}

// "Isi saldo": a QR for the chosen amount.
async function topUp(i: Interaction, lang: Lang, base: number) {
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!cfg || !user) return say(notHere(lang));
  if (!salesState(await guildChannels(cfg))) return say(closed(lang));
  if (opening.has(user)) return say(busy(lang));
  opening.add(user);
  try {
    return await qrThread(i, cfg, joseDoor()!, lang, { user, kind: "topup", base });
  } finally {
    opening.delete(user);
  }
}

// A QR for a month that is still open in one of the member's threads would buy it a second time.
async function dropOpenQrs(cfg: BotConfig, user: string, except: string): Promise<void> {
  const open = (await orderIndex().list(user, 10)).filter((o) => !o.delivered && o.kind !== "t" && o.thread && o.thread !== except && Date.now() - o.created < 24 * 60 * 60 * 1000);
  for (const thread of [...new Set(open.map((o) => o.thread!))].slice(0, 2)) {
    const history = await historyOf(cfg, thread);
    if (history) await dropPayMessages(cfg, thread, history);
  }
}

// "Bayar dari saldo". Asking again with the same `request` is safe: the server takes the money once.
async function payWallet(i: Interaction, lang: Lang, kind: Month, request: string) {
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!cfg || !user) return say(notHere(lang));
  const door = joseDoor();
  if (!door) return say(walletStuckText(lang));
  if (opening.has(user)) return say(busy(lang));
  opening.add(user);
  try {
    if (await paymentsClosed(door)) return say(pausedText(lang));
    let paid: WalletPay | null = null;
    for (let tries = 0; !paid && tries < 2; tries++) {
      try {
        paid = await door.payFromWallet({ user, renew: kind === "renew", request });
      } catch (err) {
        console.error("JoSe wallet payment failed", err instanceof Error ? err.name : "error");
      }
    }
    if (!paid) return say(walletStuckText(lang));
    if (paid.result === "cannot_renew") return show(cannotRenewMessage(lang));
    if (paid.result === "not_enough") return { type: 7, data: { ...notEnoughMessage(lang, kind, paid.balance, paid.price), allowed_mentions: { parse: [] } } };

    const order = paid.order;
    // Pressed again later: the thread of that purchase is there already.
    let thread = (await orderIndex().list(user, 20).catch(() => [])).find((o) => o.order === order)?.thread ?? null;
    if (!thread) {
      const opened = await newThread(cfg, door, { order, buyer: user, kind, name: threadName(i), paid: true });
      if (!opened.joined) throw new Error("the buyer could not be put in the thread");
      thread = opened.id;
      await noted(order, user, thread, kind, MONTH_PRICE);
      await dropOpenQrs(cfg, user, thread).catch((err) => console.error("JoSe old QRs could not be removed", err instanceof Error ? err.message : err));
      // Should this fail, the run of the next minute writes it.
      await deliverSales(cfg, { first: order, lang }).catch((err) => console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error"));
    }
    return { type: 7, data: { ...walletPaidMessage(lang, cfg.guildId, thread), allowed_mentions: { parse: [] } } };
  } finally {
    opening.delete(user);
  }
}

const seenText = (lang: Lang, kind: Kind) =>
  kind === "topup"
    ? T(lang, "😸 Meong, saldonya sudah masuk. Lihat kabarnya di thread ini.", "😸 Meow, your balance is in. See the news in this thread.")
    : kind === "renew"
      ? T(lang, "😸 Meong, pembayaranmu sudah masuk. Lihat kabarnya di thread ini.", "😸 Meow, we have your payment. See the news in this thread.")
      : T(lang, "😸 Meong, pembayaranmu sudah masuk. Kodenya ada di thread ini.", "😸 Meow, we have your payment. Your code is in this thread.");

// Writes what is paid before anything else is done about `order`. `said`: the answer when it is paid for, otherwise
// null. `manual`: JoSe Admin is off.
async function alreadyPaid(cfg: BotConfig, thread: string, lang: Lang, kind: Kind, order: string): Promise<{ said: string | null; manual: boolean }> {
  let delivery: Delivery | null = null;
  try {
    delivery = await deliverSales(cfg, { first: order });
  } catch (err) {
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  const manual = adminDown(delivery?.adminSeen);
  if (delivery?.sent.includes(order)) return { said: seenText(lang, kind), manual };
  // Paid, but the message did not get through: the next run writes it.
  if (delivery?.failed.includes(order)) return { said: T(lang, "😸 Meong, pembayaranmu sudah masuk. Kabarnya menyusul di thread ini sebentar lagi.", "😸 Meow, we have your payment. It follows in this thread in a moment."), manual };
  return { said: (await historyOf(cfg, thread))?.some(isDelivery) ? seenText(lang, kind) : null, manual };
}

// The buyer is whom the QR message or the reminder names, whoever presses.
const buyerOf = (i: Interaction, presser: string) => /<@(\d{15,21})>/.exec(i.message?.content ?? "")?.[1] ?? presser;

// "QR baru", on the QR message or on the reminder: a QR with 15 fresh minutes at the end of the thread, the old one and
// the reminder gone. `base`: the chosen amount, for a top-up.
async function freshQr(i: Interaction, lang: Lang, kind: Kind, threadLang: Lang, order: string, base: number | null) {
  const cfg = botConfig();
  const presser = memberOf(i, cfg);
  const thread = i.channel_id;
  if (!cfg || !presser || !isSnowflake(thread)) return say(notHere(lang));
  const door = joseDoor();
  if (!door || (kind === "topup" && !base)) return say(SHOP_TEXT.cannotOpen[lang]);
  const buyer = buyerOf(i, presser);
  if (opening.has(buyer)) return say(busy(lang));
  opening.add(buyer);
  try {
    // Asking for a QR for something already paid would start a second sale.
    const { said: paidFor, manual } = await alreadyPaid(cfg, thread, lang, kind, order);
    if (paidFor) return say(paidFor);
    if (manual) return say(pausedText(lang));
    const sale = await openSale(door, kind === "topup" ? { user: buyer, kind, base: base! } : { user: buyer, kind });
    if (!sale) return say(SHOP_TEXT.cannotOpen[lang]);
    if (sale.result === "cannot_renew") return show(cannotRenewMessage(lang));
    // An old sale has run out and the server made another: it belongs to this thread too.
    if (sale.place !== thread) await door.placeSale({ order: sale.order, place: thread });
    const sent = await sendQr(cfg, thread, threadLang, kind, buyer, sale);
    await noted(sale.order, buyer, thread, kind, sale.amount);
    await dropPayMessages(cfg, thread, (await historyOf(cfg, thread)) ?? [], sent);
    await newCard(cfg, sale, buyer, kind);
    return say(T(lang, `😺 Meong! QR baru sudah siap di bawah, berlaku sampai <t:${unix(sale.until)}:t>.`, `😺 Meow! Your new QR is below, good until <t:${unix(sale.until)}:t>.`));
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
async function paid(i: Interaction, lang: Lang, kind: Kind, threadLang: Lang, order: string, amount: number | null) {
  const cfg = botConfig();
  const presser = memberOf(i, cfg);
  const thread = i.channel_id;
  if (!cfg || !presser || !isSnowflake(thread)) return say(notHere(lang));
  const { said, manual } = await alreadyPaid(cfg, thread, lang, kind, order);
  if (said) return say(said);
  const told = await tellOwner(cfg, { buyer: buyerOf(i, presser), renew: kind === "renew", topup: kind === "topup", amount, thread, lang: threadLang, order });
  return say(notSeenText(lang, kind === "renew", told, manual, kind === "topup"));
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

const BUY_BUTTON = /^jose:buy:(new|renew)(:qr)?$/;
const WALLET_PAY = /^jose:w:pay:(n|r):([\w-]{1,40})$/;
const TOP_BUTTON = /^jose:top:(\d{2,3})$/;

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
  const wallet = WALLET_PAY.exec(id);
  const top = TOP_BUTTON.exec(id);
  const pay = PAY_BUTTON.exec(id);
  const ord = ORDER_BUTTON.exec(id);
  if (id !== WANT_BUTTON && !bought && !wallet && !top && !pay && !ord) return null;
  try {
    if (ord) return await ownerPress(i, ord[1] as "ok" | "new", ord[2] as Lang, ord[3]);
    if (pay) {
      const [, what, mark, threadLang, amount, order] = pay;
      const kind: Kind = mark === "r" ? "renew" : mark === "t" ? "topup" : "new";
      const sum = amount ? Number(amount) : null;
      return what === "done" ? await paid(i, lang, kind, threadLang as Lang, order, sum) : await freshQr(i, lang, kind, threadLang as Lang, order, sum ? chosenAmount(sum) : null);
    }
    if (wallet) return await payWallet(i, lang, wallet[1] === "r" ? "renew" : "new", wallet[2]);
    if (top) return await topUp(i, lang, Number(top[1]) * 1000);
    return bought ? await buy(i, lang, bought[1] as Month, Boolean(bought[2])) : await offer(i, lang);
  } catch (err) {
    console.error("JoSe shop failed", err instanceof Error ? err.message : err);
    return say(failed(ord ? "id" : lang));
  }
}

// The deferral that fits each of these (see defer.ts): all of them call Discord or the JoSe server. "QR baru" and the
// owner's buttons change the message they are on, so no "thinking…" note is put under it.
export const shopDeferral = {
  component: (id: string) => {
    if (ORDER_BUTTON.test(id) || TG_ORDER_BUTTON.test(id) || WALLET_PAY.test(id) || PAY_BUTTON.exec(id)?.[1] === "new") return { type: 6 as const, ephemeral: false };
    return id === WANT_BUTTON || BUY_BUTTON.test(id) || TOP_BUTTON.test(id) || PAY_BUTTON.test(id) ? { type: 5 as const, ephemeral: true } : null;
  },
};
