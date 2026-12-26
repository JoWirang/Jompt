// The public group "JoSe by Jompt". The bot does four things there: it greets whoever joins, removes messages that
// carry a JoSe code, answers /jose (and /beli, /start) with one button to the private chat, and posts the message to
// pin when an admin types /pasang. Everything else is ignored. No message text is kept or logged, and a code is never
// sent here.
import "server-only";
import { detectSecret, looksLikePurchaseCode } from "@/lib/discord-bot/jose-secrets";
import { esc, tg, type TgMessage, type TgUser } from "./api";
import { GREETING_EN, greetingInEnglish, greetingKeyboard, greetingText, groupKeyboard, groupName, groupText, langFor, pinnedKeyboard, pinnedText } from "./ui";

const why = (err: unknown) => (err instanceof Error ? err.message.slice(0, 200) : "error");

let me: string | null = null;
export async function botUsername(): Promise<string> {
  me ??= (await tg<{ username: string }>("getMe")).username;
  return me;
}

const COMMAND = /^\/(jose|beli|start|pasang)(?:@(\w+))?(?=\s|$)/i;

// When the command was last answered, per group: a flood of them gets one reply in ten seconds.
const answered = new Map<number, number>();

// An anonymous admin writes as the group itself.
async function isAdmin(message: TgMessage): Promise<boolean> {
  if (message.sender_chat) return message.sender_chat.id === message.chat.id;
  if (!message.from) return false;
  const member = await tg<{ status: string }>("getChatMember", { chat_id: message.chat.id, user_id: message.from.id });
  return member.status === "creator" || member.status === "administrator";
}

// One greeting for everybody who came in with this message, with the way to the code. Only in the Jompt group, so
// that somebody who adds the bot elsewhere gets nothing.
async function greet(chat: TgMessage["chat"], members: TgUser[]): Promise<void> {
  if (!groupName() || chat.username?.toLowerCase() !== groupName().toLowerCase()) return;
  const people = members.filter((u) => !u.is_bot).slice(0, 10);
  if (!people.length) return;
  const names = people.map((u) => `<a href="tg://user?id=${u.id}">${esc((u.first_name || "teman").slice(0, 40))}</a>`).join(", ");
  await tg("sendMessage", { chat_id: chat.id, text: greetingText(names), parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: greetingKeyboard(await botUsername()) });
}

// A button pressed in a group: "English" under a greeting opens a window that only the presser sees. Any other press
// is just closed.
export async function groupPress(press: { id: string; from: TgUser; data?: string }): Promise<void> {
  const answer = press.data === GREETING_EN ? { text: greetingInEnglish(press.from.first_name || "friend"), show_alert: true } : {};
  await tg("answerCallbackQuery", { callback_query_id: press.id, ...answer });
}

export async function groupMessage(message: TgMessage): Promise<void> {
  if (message.new_chat_members?.length) return greet(message.chat, message.new_chat_members);
  const chat = message.chat.id;
  const text = message.text ?? message.caption ?? "";
  if (!text) return;
  const remove = () => tg("deleteMessage", { chat_id: chat, message_id: message.message_id });
  if (looksLikePurchaseCode(text) || detectSecret(text) === "purchase-code") {
    await remove().catch((err) => console.error("JoSe Telegram message with a code could not be deleted", why(err)));
    return;
  }
  const command = COMMAND.exec(message.text ?? "");
  if (!command) return;
  const bot = await botUsername();
  if (command[2] && command[2].toLowerCase() !== bot.toLowerCase()) return;
  if (command[1].toLowerCase() === "pasang") {
    if (!(await isAdmin(message))) return;
    await tg("sendMessage", { chat_id: chat, text: pinnedText(), parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup: pinnedKeyboard(bot) });
    await remove().catch(() => undefined);
    return;
  }
  if (Date.now() - (answered.get(chat) ?? 0) < 10_000) return;
  answered.set(chat, Date.now());
  const lang = langFor(message.from?.language_code);
  await tg("sendMessage", { chat_id: chat, text: groupText(lang), parse_mode: "HTML", reply_markup: groupKeyboard(lang, bot), reply_parameters: { message_id: message.message_id, allow_sending_without_reply: true } });
}
