// Showing the menu screens (menu-ui.ts) and sending a delivered code again. Only ever in a private chat: handle.ts sends
// only private chats this way.
import "server-only";
import type { Wallet } from "@/lib/discord-bot/jose-wallet";
import type { Lang } from "@/lib/discord-bot/text";
import { telegramDoor } from "./akun";
import { isBlocked, tg, type TgMessage, type TgUser } from "./api";
import { deliverTelegram } from "./deliver";
import { page, type Account, type Screen, type ScreenData } from "./menu-ui";
import { tgStore, type TgOrder } from "./store";
import { downloadKeyboard } from "./ui";

const why = (err: unknown) => (err instanceof Error ? err.message.slice(0, 200) : "error");
const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);

async function ordersOf(user: string): Promise<TgOrder[]> {
  return tgStore()
    .list(user, 20)
    .catch((err) => {
      console.error("JoSe Telegram orders could not be listed", why(err));
      return [];
    });
}

// Null when the account server did not answer. The balance is only there; nothing of it is kept here.
export async function walletOf(user: string): Promise<Wallet | null> {
  try {
    return (await telegramDoor()?.wallet({ user })) ?? null;
  } catch (err) {
    console.error("JoSe wallet could not be read", why(err));
    return null;
  }
}

async function accountOf(user: string): Promise<Account | null> {
  try {
    return (await telegramDoor()?.customer({ user })) ?? null;
  } catch (err) {
    console.error("JoSe account server did not answer", why(err));
    return null;
  }
}

async function dataFor(screen: Screen, from: TgUser): Promise<ScreenData> {
  const user = String(from.id);
  const full = [from.first_name, from.last_name].filter(Boolean).join(" ");
  const d: ScreenData = { user, name: (screen === "home" ? (from.first_name ?? "") : full).slice(0, 64) };
  if (screen === "profile") [d.account, d.orders] = await Promise.all([accountOf(user), ordersOf(user)]);
  if (screen === "history") d.orders = await ordersOf(user);
  if (screen === "wallet") d.wallet = await walletOf(user);
  if (screen === "recover") {
    d.orders = await ordersOf(user);
    // Paid and not yet sent: send it now, which is what somebody here is looking for.
    if (d.orders.some((o) => !o.delivered)) {
      const out = await deliverTelegram().catch((err) => {
        console.error("JoSe Telegram sales could not be checked", why(err));
        return null;
      });
      if (out?.sent.length) d.orders = await ordersOf(user);
    }
  }
  return d;
}

// Sends a screen, or with `replace` turns that message into it.
export async function showScreen(chat: number, screen: Screen, lang: Lang, from: TgUser, replace?: TgMessage): Promise<void> {
  const { photo, caption, reply_markup } = page(screen, lang, await dataFor(screen, from));
  if (replace) {
    try {
      if (replace.photo) await tg("editMessageMedia", { chat_id: chat, message_id: replace.message_id, media: { type: "photo", media: photo, caption, parse_mode: "HTML" }, reply_markup });
      else await tg("editMessageText", { chat_id: chat, message_id: replace.message_id, text: caption, parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup });
      return;
    } catch (err) {
      // Pressing the button of the screen that is shown already changes nothing.
      if (/not modified/i.test(why(err))) return;
      console.error("JoSe Telegram menu could not be changed", why(err));
    }
  }
  try {
    await tg("sendPhoto", { chat_id: chat, photo, caption, parse_mode: "HTML", reply_markup });
  } catch (err) {
    if (isBlocked(err)) return;
    console.error("JoSe Telegram menu picture could not be sent", why(err));
    await tg("sendMessage", { chat_id: chat, text: caption, parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup });
  }
}

const gone = (lang: Lang) =>
  T(
    lang,
    "😿 Meong, pesannya sudah tidak bisa diambil. Cari kode JoSe di chat ini, atau tanyakan admin di grup Jompt.",
    "😿 Meow, that message cannot be fetched any more. Look for your JoSe code in this chat, or ask an admin in the Jompt group.",
  );

// "Kirim ulang": the message that held the code is copied, so the code itself is never kept by the bot.
export async function sendAgain(chat: number, lang: Lang, from: TgUser, order: string): Promise<void> {
  const info = (await ordersOf(String(from.id))).find((o) => o.order === order);
  // Only the buyer's own, and only one that went out.
  if (!info || !info.delivered || info.codeMessage === null) return void (await tg("sendMessage", { chat_id: chat, text: gone(lang) }));
  try {
    await tg("copyMessage", { chat_id: chat, from_chat_id: chat, message_id: info.codeMessage, ...(info.download ? { reply_markup: downloadKeyboard(lang, info.download) } : {}) });
  } catch (err) {
    if (isBlocked(err)) return;
    console.error("JoSe Telegram code message could not be copied", why(err));
    await tg("sendMessage", { chat_id: chat, text: gone(lang) });
  }
}
