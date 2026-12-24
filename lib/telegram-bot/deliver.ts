// What the Telegram bot sends on its own: the code (or the new end date) of a paid sale, and the reminder that a QR is
// about to run out. Both run every minute (cron trigger, /api/telegram/cron); the delivery also when a buyer presses
// "I have paid" or "New QR", and when the owner confirms a payment. A sale is reported as told only when the message
// really went out.
import "server-only";
import { botConfig } from "@/lib/discord-bot/api";
import { adminDown } from "@/lib/discord-bot/jose-admin";
import { closeCards } from "@/lib/discord-bot/jose-deliver";
import { telegramDoor, type TelegramPaidSale } from "./akun";
import { botToken, dropMessage, isBlocked, TelegramError, tg } from "./api";
import { blockedCard, TG_ORDER_BUTTON } from "./cards";
import { banner } from "./menu-ui";
import { tgStore, type SentSale, type TgOrder } from "./store";
import { closedQrText, codeKeyboard, codeText, downloadLink, qrKeyboard, renewedText, reminderKeyboard, reminderText, topUpCode, topUpKeyboard, topUpText, type Code } from "./ui";

// Sales per run: one takes up to 6 of the Worker's 50 calls per request (two to the database, up to four to Telegram).
const PER_RUN = 6;

export interface TgDelivery {
  pending: number; // what the server had to send
  sent: string[];
  failed: string[];
  blocked: string[]; // the buyer blocked the bot
  busy: string[]; // another run is sending it right now
  adminSeen?: number | null; // from the account server (jose-admin.ts)
}
const nothing = (): TgDelivery => ({ pending: 0, sent: [], failed: [], blocked: [], busy: [] });
const why = (err: unknown) => (err instanceof Error ? err.message : "error");

// Buyers who blocked the bot are tried again every 10 minutes, not every minute, so that one of them does not keep the
// database awake all day. Their own press ("I have paid") tries at once.
const BLOCKED_AGAIN = 10 * 60_000;
const later = new Map<string, number>();

// Telegram's 🎉 effect, shown over the chat when the message arrives. Should Telegram ever refuse it, the message
// goes without.
const PARTY = "5046509860389126442";

async function celebrate(params: Record<string, unknown>): Promise<number> {
  try {
    return (await tg<{ message_id: number }>("sendMessage", { ...params, message_effect_id: PARTY })).message_id;
  } catch (err) {
    if (!(err instanceof TelegramError && err.code === 400)) throw err;
    return (await tg<{ message_id: number }>("sendMessage", params)).message_id;
  }
}

async function send(sale: TelegramPaidSale, info: TgOrder | undefined): Promise<SentSale> {
  const lang = info?.lang ?? "id";
  const answer = sale.answer;
  const base = { chat_id: sale.user, parse_mode: "HTML", link_preview_options: { is_disabled: true } };
  if (answer.result === "topup") {
    await celebrate({ ...base, text: topUpText(lang, answer.added, answer.balance), reply_markup: topUpKeyboard(lang) });
    return { kind: "t", codeMessage: null, download: null };
  }
  if (answer.result === "renewed") {
    await celebrate({ ...base, text: renewedText(lang, answer.paidUntil) });
    return { kind: "r", codeMessage: null, download: null };
  }
  const link = downloadLink(answer.download);
  const codeMessage = await celebrate({ ...base, text: codeText(lang, answer.code, Boolean(link)), reply_markup: codeKeyboard(lang, answer.code, link) });
  return { kind: "n", codeMessage, download: link };
}

// Everything that is paid and not yet sent. `first` goes before the others; `keepCard` is an order whose card in
// #pesanan-jose the caller updates itself. Codes are never written to the log.
export async function deliverTelegram(opts: { first?: string; keepCard?: string } = {}): Promise<TgDelivery> {
  const door = telegramDoor();
  if (!door || !botToken()) return nothing();
  const { sales, adminSeen } = await door.salesToTell();
  const out: TgDelivery = { ...nothing(), pending: sales.length, adminSeen };
  const due = sales.filter((s) => s.order === opts.first || (later.get(s.order) ?? 0) <= Date.now());
  out.blocked = sales.filter((s) => !due.includes(s)).map((s) => s.order);
  if (!due.length) return out;
  // With more than fit in one run, each minute starts elsewhere, so that ones that keep failing do not block the rest.
  const turn = due.length > PER_RUN ? Math.floor(Date.now() / 60_000) % due.length : 0;
  const queue = [...due.slice(turn), ...due.slice(0, turn)].sort((a, b) => Number(b.order === opts.first) - Number(a.order === opts.first)).slice(0, PER_RUN);
  const store = tgStore();
  const orders = await store.get(queue.map((s) => s.order)).catch((err) => {
    console.error("JoSe Telegram orders could not be read", why(err));
    return new Map<string, TgOrder>();
  });

  for (const sale of queue) {
    const info = orders.get(sale.order);
    // Sent before, but the server did not hear it: report it, do not send it twice.
    if (info?.delivered) {
      out.sent.push(sale.order);
      continue;
    }
    // Without the database the code is still sent: a second copy does less harm than none.
    const mine = await store.claim(sale.order, sale.user).catch(() => true);
    if (!mine) {
      out.busy.push(sale.order);
      continue;
    }
    let done: SentSale;
    try {
      done = await send(sale, info);
    } catch (err) {
      await store.release(sale.order).catch(() => undefined);
      if (isBlocked(err)) {
        later.set(sale.order, Date.now() + BLOCKED_AGAIN);
        out.blocked.push(sale.order);
        if (await store.firstBlock(sale.order).catch(() => false)) await blockedCard({ name: info?.name ?? "", kind: sale.answer.result === "topup" ? "t" : sale.answer.result === "renewed" ? "r" : "n", order: sale.order });
      } else {
        out.failed.push(sale.order);
        console.error("JoSe Telegram sale could not be sent", why(err));
      }
      continue;
    }
    out.sent.push(sale.order);
    await store.delivered(sale.order, done).catch((err) => console.error("JoSe Telegram order could not be marked", why(err)));
    // The QR has served: it leaves the chat, and its reminder with it.
    for (const message of [info?.qrMessage, info?.reminderMessage]) if (message) await dropMessage(sale.user, message);
  }

  if (out.sent.length > 0) {
    await door.salesTold(out.sent).catch((err) => console.error("JoSe Telegram sales could not be reported as sent", why(err)));
    const cfg = botConfig();
    if (cfg) await closeCards(cfg, out.sent.filter((order) => order !== opts.keepCard), TG_ORDER_BUTTON).catch((err) => console.error("JoSe order cards could not be updated", why(err)));
  }
  return out;
}

// The reminder, once per QR: the server keeps who is due and who has had it. A buyer who blocked the bot counts as
// reminded. One takes two calls, so all 20 fit in one run.
export async function remindTelegram(): Promise<TgDelivery> {
  const door = telegramDoor();
  if (!door || !botToken()) return nothing();
  const { sales, adminSeen } = await door.salesEnding();
  // Nothing to hurry anybody with while payments are closed. Not reported, so it follows if the QR is still good then.
  if (adminDown(adminSeen)) return nothing();
  const out = { ...nothing(), pending: sales.length };
  if (!sales.length) return out;
  const orders = await tgStore()
    .get(sales.map((s) => s.order))
    .catch(() => new Map<string, TgOrder>());
  for (const sale of sales) {
    const info = orders.get(sale.order);
    const lang = info?.lang ?? "id";
    const kind = sale.topup ? "t" : (info?.kind ?? "n");
    // Without knowing what is being bought there is no button: a new QR needs to know it.
    const code: Code | null = !info ? null : kind !== "t" ? kind : info.amount ? topUpCode(info.amount) : null;
    try {
      const sent = await tg<{ message_id: number }>("sendMessage", { chat_id: sale.user, text: reminderText(lang, kind), parse_mode: "HTML", ...(code ? { reply_markup: reminderKeyboard(lang, code, sale.order) } : {}) });
      out.sent.push(sale.order);
      if (info) await tgStore().reminded(sale.order, sent.message_id).catch((err) => console.error("JoSe Telegram reminder could not be noted", why(err)));
    } catch (err) {
      if (isBlocked(err)) out.sent.push(sale.order);
      else {
        out.failed.push(sale.order);
        console.error("JoSe Telegram reminder could not be sent", why(err));
      }
    }
  }
  if (out.sent.length > 0) await door.salesReminded(out.sent).catch((err) => console.error("JoSe Telegram reminders could not be reported", why(err)));
  return out;
}

// JoSe Admin has just gone silent: a QR still in a chat could be paid with nobody reading it. The QR picture is swapped
// for the cat (an edit notifies nobody) and the two buttons stay, for who has paid already and for later. A reminder,
// which says to pay now, is deleted. A message that cannot be changed is deleted. Says how many QRs were taken back.
export async function closeTelegramQrs(): Promise<number> {
  if (!botToken()) return 0;
  let closed = 0;
  for (const order of await tgStore().openQrs(20)) {
    const code: Code | null = order.kind !== "t" ? order.kind : order.amount ? topUpCode(order.amount) : null;
    if (order.reminderMessage) await dropMessage(order.user, order.reminderMessage);
    try {
      await tg("editMessageMedia", {
        chat_id: order.user,
        message_id: order.qrMessage,
        media: { type: "photo", media: banner("home", order.lang), caption: closedQrText(order.lang), parse_mode: "HTML" },
        ...(code ? { reply_markup: qrKeyboard(order.lang, code, order.order) } : {}),
      });
      closed++;
    } catch (err) {
      console.error("JoSe Telegram open QR could not be changed", why(err));
      await dropMessage(order.user, order.qrMessage!);
    }
    await tgStore().closedQr(order.order).catch((err) => console.error("JoSe Telegram open QR could not be noted", why(err)));
  }
  return closed;
}
