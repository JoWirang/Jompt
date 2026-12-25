// The bot's public hellos. When somebody joins (welcome.ts, within a minute), in #verifikasi, the only channel they
// can see before they have a role. And the moment they open the Jompt rooms, in #general, where the others are.
// Only the newcomers are pinged. Both are Indonesian, with an "English" button (speak.ts).
import "server-only";
import { deleteMessage, discord, type BotConfig } from "./api";
import { guildChannels, textChannel } from "./jose-guild";
import { FOOTER } from "./look";
import { VERIFY_CHANNEL } from "./names";
import type { Lang } from "./text";

const HELLO = "😻 Miaw, selamat datang";

// The "English" button under a message that everyone sees (english.ts answers it).
export const englishButton = (what: string) => ({ type: 1, components: [{ type: 2, style: 2, label: "English", custom_id: `jose:hi:${what}` }] });

export function joinText(users: string[], lang: Lang = "id"): string {
  const who = users.map((u) => `<@${u}>`).join(" ");
  const lines =
    lang === "id"
      ? [`${HELLO} ${who}!`, "Pilih salah satu tombol di pesan di atas supaya ruangnya terbuka. JoSe gratis untuk anggota: tekan **Dapatkan JoSe gratis**."]
      : [`😻 Meow, welcome ${who}!`, "Press a button on the message above to open the rooms. JoSe is free for members. That message has an **English** button too."];
  return [...lines, `-# ${FOOTER}`].join("\n");
}

// One greeting at a time under the message with the buttons: the one before goes, so the channel stays short and the
// bot still finds its buttons among the last messages.
export async function greetJoined(cfg: BotConfig, channel: string, users: string[]): Promise<void> {
  try {
    const last = await discord<{ id: string; content?: string; author?: { bot?: boolean } }[]>("GET", `/channels/${channel}/messages?limit=20`, cfg.token);
    for (const m of last.filter((x) => x.author?.bot && x.content?.startsWith(HELLO)).slice(0, 3)) await deleteMessage(cfg.token, channel, m.id);
    await discord("POST", `/channels/${channel}/messages`, cfg.token, { content: joinText(users), components: [englishButton("join")], allowed_mentions: { parse: [], users } });
  } catch (err) {
    console.error("Newcomers could not be greeted", err instanceof Error ? err.message.slice(0, 200) : "error");
  }
}

// Two quick presses can both arrive before the role is on.
const greeted = new Set<string>();

export function greetingText(user: string, ids: { intro?: string; verify?: string }, lang: Lang = "id"): string {
  const intro = ids.intro ? `<#${ids.intro}>` : "#introductions";
  const verify = ids.verify ? `<#${ids.verify}>` : "#verifikasi";
  const lines =
    lang === "id"
      ? [`${HELLO} <@${user}>!`, `Senang kamu gabung di Jompt. Kenalan dulu di ${intro}, atau langsung ngobrol di sini.`, `🎁 JoSe gratis untuk anggota, tombolnya di ${verify}.`]
      : [`😻 Meow, welcome <@${user}>!`, `Glad you are here. Say hi in ${intro}, or just chat here.`, `🎁 JoSe is free for members, the button is in ${verify}.`];
  return [...lines, `-# ${FOOTER}`].join("\n");
}

export async function greetNewcomer(cfg: BotConfig, user: string): Promise<void> {
  if (greeted.has(user)) return;
  greeted.add(user);
  if (greeted.size > 500) greeted.delete(greeted.values().next().value as string);
  try {
    const channels = await guildChannels(cfg);
    const general = textChannel(channels, "general");
    if (!general) return;
    const content = greetingText(user, { intro: textChannel(channels, "introductions")?.id, verify: textChannel(channels, VERIFY_CHANNEL)?.id });
    await discord("POST", `/channels/${general.id}/messages`, cfg.token, { content, components: [englishButton("gen")], allowed_mentions: { parse: [], users: [user] } });
  } catch (err) {
    console.error("A newcomer could not be greeted", err instanceof Error ? err.message.slice(0, 200) : "error");
  }
}
