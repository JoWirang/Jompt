// Getting the free JoSe code in Telegram. Membership of the group is checked first, because the account server cannot
// see it (handoff from the JoSe chat, 24 Dec 2026). Only ever in a private chat: a code never goes to a group.
import "server-only";
import { askCode, blockedText, failedText } from "@/lib/discord-bot/jose-free";
import type { Lang } from "@/lib/discord-bot/text";
import { telegramDoor } from "./akun";
import { isBlocked, tg, type TgUser } from "./api";
import { banner } from "./menu-ui";
import { againKeyboard, codeKeyboard, codeText, groupName, joinKeyboard, notMemberText } from "./ui";

const why = (err: unknown) => (err instanceof Error ? err.message.slice(0, 200) : "error");

interface Member {
  status: string;
  is_member?: boolean; // only with "restricted"
}

// True or false, or null when it cannot be told: then no code is given. The bot has to be admin of the group.
export async function isMember(user: number): Promise<boolean | null> {
  const group = groupName();
  if (!group) return null;
  try {
    const member = await tg<Member>("getChatMember", { chat_id: `@${group}`, user_id: user });
    return ["creator", "administrator", "member"].includes(member.status) || (member.status === "restricted" && member.is_member === true);
  } catch (err) {
    // Telegram answers like this about somebody the group has never seen.
    if (/user not found|participant_id_invalid|member not found/i.test(why(err))) return false;
    console.error("JoSe Telegram membership could not be checked", why(err));
    return null;
  }
}

const say = (chat: number, text: string, reply_markup: object) => tg("sendMessage", { chat_id: chat, text, parse_mode: "HTML", link_preview_options: { is_disabled: true }, reply_markup });

export async function giveCode(chat: number, lang: Lang, from: TgUser): Promise<void> {
  try {
    const member = await isMember(from.id);
    if (member === null) return void (await say(chat, failedText(lang), againKeyboard(lang)));
    if (!member) return void (await say(chat, notMemberText(lang), joinKeyboard(lang)));
    const answer = await askCode(telegramDoor(), String(from.id));
    if (answer.kind === "blocked") return void (await say(chat, blockedText(lang), { inline_keyboard: [] }));
    if (answer.kind === "failed") return void (await say(chat, failedText(lang), againKeyboard(lang)));
    const text = codeText(lang, answer.code, answer.used, Boolean(answer.download));
    const reply_markup = codeKeyboard(lang, answer.code, answer.download);
    try {
      await tg("sendPhoto", { chat_id: chat, photo: banner("recover", lang), caption: text, parse_mode: "HTML", reply_markup });
    } catch (err) {
      if (isBlocked(err)) return;
      console.error("JoSe Telegram code picture could not be sent", why(err));
      await say(chat, text, reply_markup);
    }
  } catch (err) {
    if (!isBlocked(err)) console.error("JoSe Telegram code could not be sent", why(err));
  }
}
