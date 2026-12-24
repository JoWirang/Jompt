// Showing the menu screens (menu-ui.ts). Only ever in a private chat: handle.ts sends only private chats this way.
import "server-only";
import type { Lang } from "@/lib/discord-bot/text";
import { isBlocked, tg, type TgMessage, type TgUser } from "./api";
import { page, type Screen } from "./menu-ui";

const why = (err: unknown) => (err instanceof Error ? err.message.slice(0, 200) : "error");

// Sends a screen, or with `replace` turns that message into it.
export async function showScreen(chat: number, screen: Screen, lang: Lang, from: TgUser, replace?: TgMessage): Promise<void> {
  const full = [from.first_name, from.last_name].filter(Boolean).join(" ");
  const { photo, caption, reply_markup } = page(screen, lang, { user: String(from.id), name: (screen === "home" ? (from.first_name ?? "") : full).slice(0, 64) });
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
