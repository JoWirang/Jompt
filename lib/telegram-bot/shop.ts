// What a buyer does in the private chat with the bot: the menu (menu.ts), buying, a new QR and "I have paid". The
// account server makes the sale, the amount and the picture; this only shows and sends. Nothing here ever runs for a
// group: handle.ts sends only private chats this way.
import "server-only";
import { botConfig } from "@/lib/discord-bot/api";
import { adminDown, newOrderCard, paymentsClosed } from "@/lib/discord-bot/jose-admin";
import { MONTH_PRICE, newRequest, type WalletPay } from "@/lib/discord-bot/jose-wallet";
import type { Lang } from "@/lib/discord-bot/text";
import { telegramDoor, type TelegramSale } from "./akun";
import { dropMessage, isBlocked, tg, type TgMessage, type TgUser } from "./api";
import { cardName, notSeenCard } from "./cards";
import { deliverTelegram } from "./deliver";
import { sendAgain, showScreen, walletOf } from "./menu";
import { COMMANDS, SCREENS, type Screen } from "./menu-ui";
import { tgStore, type TgOrder } from "./store";
import {
  askWalletKeyboard, askWalletText, busyText, buyKeyboard, cannotOpenText, cannotRenewText, closedText, followsText, kindOf, langFor,
  notEnoughKeyboard, notEnoughText, notSeenText, pausedText, qrKeyboard, qrText, seenText, selling, topUpOf, walletPaidText, walletStuckText, type Code,
} from "./ui";

const why = (err: unknown) => (err instanceof Error ? err.message.slice(0, 200) : "error");

export interface Press {
  id: string;
  from: TgUser;
  message: TgMessage;
  data: string;
}

const say = (chat: number, text: string, keyboard?: object) =>
  tg("sendMessage", { chat_id: chat, text, parse_mode: "HTML", link_preview_options: { is_disabled: true }, ...(keyboard ? { reply_markup: keyboard } : {}) });

// JoSe Admin is off: nothing is sold or paid.
const closedNow = async (): Promise<boolean> => {
  const door = telegramDoor();
  return door ? paymentsClosed(door) : false;
};

const nameOf = (u: TgUser) => [u.first_name, u.last_name].filter(Boolean).join(" ").slice(0, 100);

const stored = async (order: string): Promise<TgOrder | undefined> =>
  (
    await tgStore()
      .get([order])
      .catch((err) => {
        console.error("JoSe Telegram order could not be read", why(err));
        return new Map<string, TgOrder>();
      })
  ).get(order);

// ---- buying ----

// People whose sale is being opened or paid right now, so that two taps do not make two.
const opening = new Set<string>();

async function open(user: string, code: Code): Promise<TelegramSale | { result: "cannot_renew" } | null> {
  const door = telegramDoor();
  if (!door) return null;
  for (let tries = 0; ; tries++) {
    try {
      if (kindOf(code) !== "t") return await door.openSale({ user, renew: code === "r" });
      const made = await door.openTopUp({ user, amount: topUpOf(code) });
      return made.result === "open" ? made : null;
    } catch (err) {
      if (tries === 0 && !/no_qris|busy/.test(why(err))) continue;
      console.error("JoSe Telegram sale could not be opened", why(err));
      return null;
    }
  }
}

function withPicture(sale: TelegramSale, fields: Record<string, string>): FormData {
  const form = new FormData();
  for (const [name, value] of Object.entries(fields)) form.append(name, value);
  form.append("photo", new Blob([new Uint8Array(sale.picture)], { type: "image/png" }), "qr-jose.png");
  return form;
}

async function showQr(chat: number, lang: Lang, code: Code, sale: TelegramSale): Promise<number> {
  const caption = qrText(lang, code, sale.amount, sale.until);
  const reply_markup = JSON.stringify(qrKeyboard(lang, code, sale.order));
  return (await tg<{ message_id: number }>("sendPhoto", withPicture(sale, { chat_id: String(chat), caption, parse_mode: "HTML", reply_markup }))).message_id;
}

// Takes unpaid QRs and their reminders out of the chat, so that no old one is scanned: every one but `keep`, or only
// those of the orders `only` picks. `also`: further messages to take out.
async function dropQrs(chat: number, user: string, keep: number | null, also: (number | null | undefined)[], only: (o: TgOrder) => boolean = () => true): Promise<void> {
  const orders = await tgStore()
    .list(user, 10)
    .catch(() => [] as TgOrder[]);
  const old = orders.filter((o) => !o.delivered && (o.qrMessage || o.reminderMessage) && only(o));
  const messages = new Set([...old.flatMap((o) => [o.qrMessage, o.reminderMessage]), ...also]);
  for (const message of messages) if (message && message !== keep) await dropMessage(chat, message);
  await tgStore()
    .forgetQr(old.filter((o) => o.qrMessage !== keep).map((o) => o.order))
    .catch((err) => console.error("JoSe Telegram old QRs could not be noted", why(err)));
}

// Notes the QR just shown and takes the older ones out. True when this is an order the bot had not seen before.
async function remember(chat: number, user: TgUser, lang: Lang, code: Code, sale: TelegramSale, qrMessage: number, pressed?: number): Promise<boolean> {
  const before = await stored(sale.order);
  await tgStore()
    .save({ order: sale.order, user: String(user.id), lang, name: nameOf(user), kind: kindOf(code), amount: sale.amount, qrMessage })
    .catch((err) => console.error("JoSe Telegram order could not be saved", why(err)));
  await dropQrs(chat, String(user.id), qrMessage, [before?.qrMessage, before?.reminderMessage, pressed]);
  return !before;
}

// A new QR at the end of the chat; `pressed` is the QR or reminder whose button asked for it, which then goes.
async function sell(press: Press, lang: Lang, code: Code, pressed?: number): Promise<void> {
  const chat = press.message.chat.id;
  const user = String(press.from.id);
  if (!selling()) return void (await say(chat, closedText(lang)));
  if (opening.has(user)) return;
  opening.add(user);
  try {
    if (await closedNow()) return void (await say(chat, pausedText(lang)));
    const sale = await open(user, code);
    if (!sale) return void (await say(chat, cannotOpenText(lang)));
    if (sale.result === "cannot_renew") return void (await say(chat, cannotRenewText(lang), buyKeyboard(lang)));
    const shown = await showQr(chat, lang, code, sale);
    const fresh = await remember(chat, press.from, lang, code, sale, shown, pressed);
    if (fresh && sale.adminSeen == null) await newOrderCard(botConfig(), { order: sale.order, buyer: `${cardName(nameOf(press.from))} (Telegram)`, amount: sale.amount, renew: code === "r", topup: kindOf(code) === "t" });
  } catch (err) {
    console.error("JoSe Telegram QR could not be sent", why(err));
    if (!isBlocked(err)) await say(chat, cannotOpenText(lang));
  } finally {
    opening.delete(user);
  }
}

// "Beli" or "Perpanjang": with enough in the wallet the buyer is asked first, otherwise the QR comes at once.
async function buy(press: Press, lang: Lang, kind: "n" | "r"): Promise<void> {
  const user = String(press.from.id);
  if (opening.has(user)) return;
  opening.add(user);
  try {
    const wallet = await walletOf(user);
    if (wallet && wallet.balance >= MONTH_PRICE) {
      if (await closedNow()) return void (await say(press.message.chat.id, pausedText(lang)));
      return void (await say(press.message.chat.id, askWalletText(lang, kind, wallet.balance), askWalletKeyboard(lang, kind, newRequest(), selling())));
    }
  } finally {
    opening.delete(user);
  }
  await sell(press, lang, kind);
}

// ---- paying ----

// Sends what is paid, this order first. `said`: nothing more is to be said about this order. `manual`: JoSe Admin is off.
async function paidAlready(chat: number, lang: Lang, order: string): Promise<{ said: boolean; manual: boolean }> {
  const out = await deliverTelegram({ first: order }).catch((err) => {
    console.error("JoSe Telegram sales could not be checked", why(err));
    return null;
  });
  const manual = adminDown(out?.adminSeen);
  if (out?.sent.includes(order)) return { said: true, manual }; // the code is the answer
  if (out?.busy.includes(order) || out?.failed.includes(order)) {
    await say(chat, followsText(lang));
    return { said: true, manual };
  }
  return { said: false, manual };
}

// Turns the message with the pressed button into `text`; a new message when that cannot be done.
async function change(press: Press, text: string, keys?: object): Promise<void> {
  const chat = press.message.chat.id;
  try {
    await tg("editMessageText", { chat_id: chat, message_id: press.message.message_id, text, parse_mode: "HTML", reply_markup: keys ?? { inline_keyboard: [] } });
  } catch {
    await say(chat, text, keys);
  }
}

// "Bayar dari saldo". Asking again with the same `request` is safe: the server takes the money once.
async function payFromBalance(press: Press, lang: Lang, kind: "n" | "r", request: string): Promise<void> {
  const chat = press.message.chat.id;
  const user = String(press.from.id);
  if (opening.has(user)) return;
  opening.add(user);
  try {
    if (await closedNow()) return void (await say(chat, pausedText(lang)));
    let paid: WalletPay | null = null;
    for (let tries = 0; !paid && tries < 2; tries++) {
      try {
        paid = (await telegramDoor()?.payFromWallet({ user, renew: kind === "r", request })) ?? null;
      } catch (err) {
        console.error("JoSe wallet payment failed", why(err));
      }
    }
    if (!paid) return void (await say(chat, walletStuckText(lang)));
    if (paid.result === "cannot_renew") return void (await say(chat, cannotRenewText(lang), buyKeyboard(lang)));
    if (paid.result === "not_enough") return change(press, notEnoughText(lang, paid.balance, paid.price), notEnoughKeyboard(lang, kind, selling()));
    await change(press, walletPaidText(lang));
    if (!(await stored(paid.order))) {
      await tgStore()
        .save({ order: paid.order, user, lang, name: nameOf(press.from), kind, amount: MONTH_PRICE, qrMessage: null })
        .catch((err) => console.error("JoSe Telegram order could not be saved", why(err)));
    }
    // A QR for the same thing that is still open would buy it a second time.
    await dropQrs(chat, user, null, [], (o) => o.kind !== "t");
    if ((await paidAlready(chat, lang, paid.order)).said) return;
    await say(chat, (await stored(paid.order))?.delivered ? seenText(lang) : followsText(lang));
  } finally {
    opening.delete(user);
  }
}

async function newQr(press: Press, lang: Lang, code: Code, order: string): Promise<void> {
  const chat = press.message.chat.id;
  const info = await stored(order);
  if (info && info.user !== String(press.from.id)) return;
  if (info?.delivered) return void (await say(chat, seenText(lang)));
  // Paid meanwhile: the code goes out instead of a new QR.
  if ((await paidAlready(chat, lang, order)).said) return;
  await sell(press, lang, code, press.message.message_id);
}

async function iHavePaid(press: Press, lang: Lang, code: Code, order: string): Promise<void> {
  const chat = press.message.chat.id;
  const info = await stored(order);
  if (info && info.user !== String(press.from.id)) return;
  if (info?.delivered) return void (await say(chat, seenText(lang)));
  const { said, manual } = await paidAlready(chat, lang, order);
  if (said) return;
  // Only an order the bot knows to be theirs makes a card for the owner.
  const told = info ? await notSeenCard({ name: info.name, kind: info.kind, order, amount: info.amount, lang: info.lang }) : false;
  await say(chat, notSeenText(lang, kindOf(code), told, manual));
}

// ---- what comes in ----

const COMMAND = /^\/([a-z]+)(?:@\w+)?(?=\s|$)/i;

export async function privateMessage(message: TgMessage): Promise<void> {
  if (!message.from || message.from.is_bot) return;
  // A menu command opens its screen; /start and anything else opens the first.
  const typed = COMMAND.exec(message.text ?? "")?.[1]?.toLowerCase();
  const screen = COMMANDS.find((c) => c.command === typed)?.screen ?? "home";
  await showScreen(message.chat.id, screen, langFor(message.from.language_code), message.from);
}

const GO = /^go:(id|en):([a-z]+)$/;
const OPEN = /^open:(id|en):([a-z]+)$/; // a screen as a new message
const LANG = /^lang:(id|en)$/; // the language button of start messages sent before the menu
const SEND = /^send:(id|en):([\w-]{1,64})$/;
const BUY = /^buy:(id|en):(n|r)$/;
const BY_QR = /^buyq:(id|en):(n|r)$/;
const PAY = /^pay:(id|en):(n|r):([\w-]{1,40})$/;
const TOP = /^top:(id|en):(\d{2,3})$/;
const AGAIN = /^(qr|paid):(id|en):(n|r|t\d{2,3}):([\w-]{1,64})$/;

export async function privatePress(press: Press): Promise<void> {
  const going = GO.exec(press.data);
  const opened = OPEN.exec(press.data);
  const switching = LANG.exec(press.data);
  const sending = SEND.exec(press.data);
  const buying = BUY.exec(press.data);
  const byQr = BY_QR.exec(press.data);
  const paying = PAY.exec(press.data);
  const topping = TOP.exec(press.data);
  const again = AGAIN.exec(press.data);
  const lang = ((going ?? opened ?? switching ?? sending ?? buying ?? byQr ?? paying ?? topping)?.[1] ?? again?.[2] ?? langFor(press.from.language_code)) as Lang;
  const busy = (buying || byQr || paying || topping || again?.[1] === "qr") && opening.has(String(press.from.id));
  // First of all, so that the button stops spinning.
  await tg("answerCallbackQuery", { callback_query_id: press.id, ...(busy ? { text: busyText(lang) } : {}) }).catch(() => undefined);
  const chat = press.message.chat.id;
  const named = (going ?? opened)?.[2] as Screen | undefined;
  const screen = named && SCREENS.includes(named) ? named : switching ? "home" : null;
  if (screen) return showScreen(chat, screen, lang, press.from, opened ? undefined : press.message);
  if (sending) return sendAgain(chat, lang, press.from, sending[2]);
  if (buying) return buy(press, lang, buying[2] as "n" | "r");
  // The question about the balance has been answered: it leaves once the QR is there.
  if (byQr) return sell(press, lang, byQr[2] as "n" | "r", press.message.message_id);
  if (paying) return payFromBalance(press, lang, paying[2] as "n" | "r", paying[3]);
  if (topping) return sell(press, lang, `t${Number(topping[2])}`);
  if (again) return (again[1] === "qr" ? newQr : iHavePaid)(press, lang, again[3] as Code, again[4]);
}
