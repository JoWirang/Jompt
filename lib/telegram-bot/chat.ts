// What somebody does in the private chat with the bot: the menu (menu.ts) and getting the code (code.ts). Nothing here
// ever runs for a group: handle.ts sends only private chats this way.
import "server-only";
import type { Lang } from "@/lib/discord-bot/text";
import { tg, type TgMessage, type TgUser } from "./api";
import { giveCode } from "./code";
import { showScreen } from "./menu";
import { COMMANDS, SCREENS } from "./menu-ui";
import { askedVersion, sendEnglishNews } from "./release";
import { getButton, keyboard, langFor, PINNED_EN_START, pinnedText } from "./ui";

export interface Press {
  id: string;
  from: TgUser;
  message: TgMessage;
  data: string;
}

const COMMAND = /^\/([a-z]+)(?:@\w+)?(?=\s|$)/i;
// What the group's buttons open the chat with ("beli" is on buttons of the shop that was).
const START_CODE = /^\/start(?:@\w+)?\s+(jose|beli)(?=\s|$)/i;
const PINNED_EN = new RegExp(`^/start(?:@\\w+)?\\s+${PINNED_EN_START}(?=\\s|$)`, "i");

export async function privateMessage(message: TgMessage): Promise<void> {
  if (!message.from || message.from.is_bot) return;
  const lang = langFor(message.from.language_code);
  const text = message.text ?? "";
  // "English" under a version news in the group.
  const version = askedVersion(text);
  if (version) return sendEnglishNews(message.chat.id, version);
  // "English" under the pinned message of the group.
  if (PINNED_EN.test(text)) return void (await tg("sendMessage", { chat_id: message.chat.id, text: pinnedText("en"), parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: keyboard([getButton("en")]) }));
  const typed = COMMAND.exec(text)?.[1]?.toLowerCase();
  // A menu command opens its screen; /start and anything else opens the first.
  const screen = START_CODE.test(text) || typed === "jose" ? "code" : (COMMANDS.find((c) => c.command === typed)?.screen ?? "home");
  if (screen === "code") return giveCode(message.chat.id, lang, message.from);
  await showScreen(message.chat.id, screen, lang, message.from);
}

// "code:id" shows the code. "go" changes the pressed message into a screen, "open" sends the screen as a new one.
const CODE = /^code:(id|en)$/;
const SCREEN = /^(go|open):(id|en):([a-z]+)$/;
// Buttons of the shop that was, on messages that are still in the chat.
const OLD_GET = /^(?:buy|buyq|send):(id|en):|^go:(id|en):recover$/;
const OLD = /^(?:lang|pay|top|qr|paid):(id|en)/;

export async function privatePress(press: Press): Promise<void> {
  // First of all, so that the button stops spinning.
  await tg("answerCallbackQuery", { callback_query_id: press.id }).catch(() => undefined);
  const chat = press.message.chat.id;
  const own = langFor(press.from.language_code);
  const code = CODE.exec(press.data);
  if (code) return giveCode(chat, code[1] as Lang, press.from);
  const get = OLD_GET.exec(press.data);
  if (get) return giveCode(chat, (get[1] ?? get[2]) as Lang, press.from);
  const screen = SCREEN.exec(press.data);
  if (screen) return showScreen(chat, SCREENS.find((s) => s === screen[3]) ?? "home", screen[2] as Lang, press.from, screen[1] === "go" ? press.message : undefined);
  const old = OLD.exec(press.data);
  if (old) await showScreen(chat, "home", (old[1] as Lang | undefined) ?? own, press.from);
}
