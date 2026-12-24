// The public group "JoSe by Jompt". The bot does three things there: it removes messages that carry a purchase code,
// answers /beli (and /start) with one button to the private chat, and posts the message to pin when an admin types
// /pasang. Everything else is ignored. No message text is kept or logged, and nothing about a sale is ever said here.
import "server-only";
import { detectSecret, looksLikePurchaseCode } from "@/lib/discord-bot/jose-secrets";
import { tg, type TgMessage } from "./api";
import { groupBuyKeyboard, groupBuyText, langFor, pinnedKeyboard, pinnedText } from "./ui";

const why = (err: unknown) => (err instanceof Error ? err.message.slice(0, 200) : "error");

let me: string | null = null;
export async function botUsername(): Promise<string> {
  me ??= (await tg<{ username: string }>("getMe")).username;
  return me;
}

const COMMAND = /^\/(beli|start|pasang)(?:@(\w+))?(?=\s|$)/i;

// When /beli was last answered, per group: a flood of them gets one reply in ten seconds.
const answered = new Map<number, number>();

// An anonymous admin writes as the group itself.
async function isAdmin(message: TgMessage): Promise<boolean> {
  if (message.sender_chat) return message.sender_chat.id === message.chat.id;
  if (!message.from) return false;
  const member = await tg<{ status: string }>("getChatMember", { chat_id: message.chat.id, user_id: message.from.id });
  return member.status === "creator" || member.status === "administrator";
}

export async function groupMessage(message: TgMessage): Promise<void> {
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
  await tg("sendMessage", { chat_id: chat, text: groupBuyText(lang), reply_markup: groupBuyKeyboard(lang, bot), reply_parameters: { message_id: message.message_id, allow_sending_without_reply: true } });
}
