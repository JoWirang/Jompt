// News of a new JoSe version also goes to the Telegram group: the same words as the announcement in Discord.
import "server-only";
import type { MessageBody } from "@/lib/discord-bot/api";
import { botToken, esc, tg } from "./api";
import { groupName } from "./ui";

const plainText = (text: string | undefined) => esc((text ?? "").replace(/\*\*/g, ""));

export function newsText(body: MessageBody): string {
  return (body.embeds ?? [])
    .map((e) => [`<b>${plainText(e.title)}</b>`, plainText(e.description), e.footer?.text ? `<i>${plainText(e.footer.text)}</i>` : ""].filter(Boolean).join("\n"))
    .join("\n\n");
}

// "skipped" when the group is not set up. Never throws: the Discord announcement has already gone out.
export async function announceTelegram(body: MessageBody): Promise<"sent" | "skipped" | "failed"> {
  const group = groupName();
  if (!group || !botToken()) return "skipped";
  try {
    let text = newsText(body);
    // Telegram takes 4096 characters. Too long: without formatting, so that no tag is cut in half.
    const long = text.length > 4096;
    if (long) text = `${text.replace(/<\/?[bi]>/g, "").slice(0, 4000).replace(/&[a-z]*$/, "")}…`;
    await tg("sendMessage", { chat_id: `@${group}`, text, parse_mode: "HTML" });
    return "sent";
  } catch (err) {
    console.error("JoSe news could not be sent to the Telegram group", err instanceof Error ? err.message : "error");
    return "failed";
  }
}
