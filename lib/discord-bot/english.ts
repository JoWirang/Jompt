// The "English" button under a message the bot wrote in Indonesian (greetings, the welcome DM, the reminder after a
// deleted secret): the same message in English, to whoever pressed. Nothing is stored: who was greeted is read from
// the pressed message.
import "server-only";
import { botConfig } from "./api";
import { greetingText, joinText } from "./greet";
import { guildChannels, textChannel, type GuildChannel } from "./jose-guild";
import { secretReminder } from "./jose-secrets";
import { slug, VERIFY_CHANNEL } from "./names";
import { reply } from "./search";
import type { Interaction } from "./types";
import { welcomeText } from "./welcome";

export const ENGLISH_BUTTON = /^jose:hi:(join|gen|dm|secret:jose-[a-z-]{1,40})$/;

export async function englishComponent(i: Interaction): Promise<unknown | null> {
  const what = ENGLISH_BUTTON.exec(i.data?.custom_id ?? "")?.[1];
  if (!what) return null;
  const say = (content: string) => reply({ content }, true);
  const greeted = [...(i.message?.content ?? "").matchAll(/<@!?(\d{15,21})>/g)].map((m) => m[1]).slice(0, 10);
  if (what === "join") return say(joinText(greeted, "en"));
  if (what.startsWith("secret:")) return say(secretReminder(what.slice("secret:".length), "en"));

  const cfg = botConfig();
  let channels: GuildChannel[] = [];
  try {
    if (cfg) channels = await guildChannels(cfg);
  } catch {
    /* plain channel names are enough */
  }
  const verify = textChannel(channels, VERIFY_CHANNEL)?.id;
  if (what === "gen") return say(greetingText(greeted[0] ?? "", { intro: textChannel(channels, "introductions")?.id, verify }, "en"));
  const config = new Map(channels.filter((c) => c.type === 0 || c.type === 5).map((c) => [`channel:${slug(c.name)}`, c.id]));
  return say(welcomeText(config, verify, "en"));
}
