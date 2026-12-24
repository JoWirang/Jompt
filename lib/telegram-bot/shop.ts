// What a buyer does in the private chat with the bot: the start screen, buying, a new QR and "I have paid". The
// account server makes the sale, the amount and the picture; this only shows and sends. Nothing here ever runs for a
// group: handle.ts sends only private chats this way.
import "server-only";
import type { Lang } from "@/lib/discord-bot/text";
import { telegramDoor, type TelegramSale } from "./akun";
import { isBlocked, tg, type TgMessage, type TgUser } from "./api";
import { notSeenCard } from "./cards";
import { deliverTelegram } from "./deliver";
import { tgStore, type TgOrder } from "./store";
import {
  busyText, buyKeyboard, cannotOpenText, cannotRenewText, closedText, followsText, langFor, notSeenText, photoUrl, qrKeyboard, qrText,
  seenText, selling, startKeyboard, startText,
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

// ---- the start screen ----

export async function showStart(chat: number, lang: Lang): Promise<void> {
  try {
    await tg("sendPhoto", { chat_id: chat, photo: photoUrl(lang), caption: startText(lang), parse_mode: "HTML", reply_markup: startKeyboard(lang) });
  } catch (err) {
    if (isBlocked(err)) return;
    console.error("JoSe Telegram start picture could not be sent", why(err));
    await say(chat, startText(lang), startKeyboard(lang));
  }
}

// English / Indonesia: the same message in the other language.
async function switchLang(press: Press, lang: Lang): Promise<void> {
  const { chat, message_id, photo } = press.message;
  try {
    if (photo) await tg("editMessageMedia", { chat_id: chat.id, message_id, media: { type: "photo", media: photoUrl(lang), caption: startText(lang), parse_mode: "HTML" }, reply_markup: startKeyboard(lang) });
    else await tg("editMessageText", { chat_id: chat.id, message_id, text: startText(lang), parse_mode: "HTML", reply_markup: startKeyboard(lang) });
  } catch {
    await showStart(chat.id, lang);
  }
}

// ---- buying ----

// People whose sale is being opened right now, so that two taps do not send two pictures.
const opening = new Set<string>();

async function open(user: string, renew: boolean): Promise<TelegramSale | { result: "cannot_renew" } | null> {
  const door = telegramDoor();
  if (!door) return null;
  for (let tries = 0; ; tries++) {
    try {
      return await door.openSale({ user, renew });
    } catch (err) {
      if (tries === 0 && !/no_qris|busy/.test(why(err))) continue;
      console.error("JoSe Telegram sale could not be opened", why(err));
      return null;
    }
  }
}

function withPicture(sale: TelegramSale, field: string, fields: Record<string, string>): FormData {
  const form = new FormData();
  for (const [name, value] of Object.entries(fields)) form.append(name, value);
  form.append(field, new Blob([new Uint8Array(sale.picture)], { type: "image/png" }), "qr-jose.png");
  return form;
}

// Sends the QR, or with `replace` puts it into that message. Returns the message that holds it now.
async function showQr(chat: number, lang: Lang, kind: "n" | "r", sale: TelegramSale, replace?: number): Promise<number> {
  const caption = qrText(lang, kind, sale.amount, sale.until);
  const reply_markup = JSON.stringify(qrKeyboard(lang, kind, sale.order));
  if (replace) {
    try {
      const media = JSON.stringify({ type: "photo", media: "attach://qr", caption, parse_mode: "HTML" });
      await tg("editMessageMedia", withPicture(sale, "qr", { chat_id: String(chat), message_id: String(replace), media, reply_markup }));
      return replace;
    } catch (err) {
      // Deleted or too old: a new message.
      console.error("JoSe Telegram QR could not be replaced", why(err));
    }
  }
  const sent = await tg<{ message_id: number }>("sendPhoto", withPicture(sale, "photo", { chat_id: String(chat), caption, parse_mode: "HTML", reply_markup }));
  return sent.message_id;
}

async function remember(chat: number, user: TgUser, lang: Lang, kind: "n" | "r", sale: TelegramSale, qrMessage: number): Promise<void> {
  const before = await stored(sale.order);
  await tgStore()
    .save({ order: sale.order, user: String(user.id), lang, name: nameOf(user), kind, amount: sale.amount, qrMessage })
    .catch((err) => console.error("JoSe Telegram order could not be saved", why(err)));
  // One set of buttons stays: those of the QR that was just shown.
  if (before?.qrMessage && before.qrMessage !== qrMessage) await tg("editMessageReplyMarkup", { chat_id: chat, message_id: before.qrMessage }).catch(() => undefined);
}

async function sell(press: Press, lang: Lang, kind: "n" | "r", replace?: number): Promise<void> {
  const chat = press.message.chat.id;
  const user = String(press.from.id);
  if (!selling()) return void (await say(chat, closedText(lang)));
  if (opening.has(user)) return;
  opening.add(user);
  try {
    const sale = await open(user, kind === "r");
    if (!sale) return void (await say(chat, cannotOpenText(lang)));
    if (sale.result === "cannot_renew") return void (await say(chat, cannotRenewText(lang), buyKeyboard(lang)));
    const shown = await showQr(chat, lang, kind, sale, replace);
    await remember(chat, press.from, lang, kind, sale, shown);
  } catch (err) {
    console.error("JoSe Telegram QR could not be sent", why(err));
    if (!isBlocked(err)) await say(chat, cannotOpenText(lang));
  } finally {
    opening.delete(user);
  }
}

// ---- paying ----

// Sends what is paid, this order first. True when nothing more is to be said about this order.
async function paidAlready(chat: number, lang: Lang, order: string): Promise<boolean> {
  const out = await deliverTelegram({ first: order }).catch((err) => {
    console.error("JoSe Telegram sales could not be checked", why(err));
    return null;
  });
  if (out?.sent.includes(order)) return true; // the code is the answer
  if (out?.busy.includes(order) || out?.failed.includes(order)) {
    await say(chat, followsText(lang));
    return true;
  }
  return false;
}

async function newQr(press: Press, lang: Lang, kind: "n" | "r", order: string): Promise<void> {
  const chat = press.message.chat.id;
  const info = await stored(order);
  if (info && info.user !== String(press.from.id)) return;
  if (info?.delivered) return void (await say(chat, seenText(lang)));
  // Paid meanwhile: the code goes out instead of a new QR.
  if (await paidAlready(chat, lang, order)) return;
  // On the QR itself the picture is replaced; under the reminder a new one is sent.
  await sell(press, lang, kind, press.message.photo ? press.message.message_id : undefined);
}

async function iHavePaid(press: Press, lang: Lang, kind: "n" | "r", order: string): Promise<void> {
  const chat = press.message.chat.id;
  const info = await stored(order);
  if (info && info.user !== String(press.from.id)) return;
  if (info?.delivered) return void (await say(chat, seenText(lang)));
  if (await paidAlready(chat, lang, order)) return;
  // Only an order the bot knows to be theirs makes a card for the owner.
  const told = info ? await notSeenCard({ name: info.name, kind: info.kind, order, amount: info.amount, lang: info.lang }) : false;
  await say(chat, notSeenText(lang, kind, told));
}

// ---- what comes in ----

export async function privateMessage(message: TgMessage): Promise<void> {
  if (!message.from || message.from.is_bot) return;
  await showStart(message.chat.id, langFor(message.from.language_code));
}

const LANG = /^lang:(id|en)$/;
const BUY = /^buy:(id|en):(n|r)$/;
const AGAIN = /^(qr|paid):(id|en):(n|r):([\w-]{1,64})$/;

export async function privatePress(press: Press): Promise<void> {
  const switching = LANG.exec(press.data);
  const buying = BUY.exec(press.data);
  const again = AGAIN.exec(press.data);
  const lang = (switching?.[1] ?? buying?.[1] ?? again?.[2] ?? langFor(press.from.language_code)) as Lang;
  const busy = (buying || again?.[1] === "qr") && opening.has(String(press.from.id));
  // First of all, so that the button stops spinning.
  await tg("answerCallbackQuery", { callback_query_id: press.id, ...(busy ? { text: busyText(lang) } : {}) }).catch(() => undefined);
  if (switching) return switchLang(press, lang);
  if (buying) return sell(press, lang, buying[2] as "n" | "r");
  if (again) return (again[1] === "qr" ? newQr : iHavePaid)(press, lang, again[3] as "n" | "r", again[4]);
}
