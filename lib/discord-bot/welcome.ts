// Welcoming whoever joins: a greeting in #verifikasi and a DM. Without a permanent connection the bot is not told
// about joins, so a cron trigger asks for the member list every minute and welcomes whoever joined in that minute.
// Needs the Server Members Intent. The database is only touched when somebody new is there, so it is not kept awake
// for nothing.
import "server-only";
import { DISCORD_BONUS } from "@/lib/prd/config";
import { SITE } from "@/lib/site";
import { discord, sendDm, type BotConfig } from "./api";
import { greetJoined } from "./greet";
import { slug, VERIFY_CHANNEL } from "./names";
import { loadConfig, type Q } from "./store";

export const WELCOME_WINDOW_MS = 60 * 1000; // how often the job runs (worker.ts)
const PER_RUN = 10;

// verifyChannel: the id of #verifikasi when the server has that channel (then it is the first place to go).
export function welcomeText(config: Map<string, string>, verifyChannel?: string): string {
  const ch = (name: string) => (config.get(`channel:${name}`) ? `<#${config.get(`channel:${name}`)}>` : `#${name}`);
  return [
    "### 🐱 Meow, welcome to Jompt!",
    "I'm the house cat. Here is what you need.",
    "",
    "🎟️ **Free Spec tokens**",
    `Sign in at <${SITE.url}/account> and press **Connect Discord** (+${DISCORD_BONUS}). Watch ${ch("announcements")} for token events.`,
    "",
    "📜 **Rules, short**",
    `Be kind. No spam, scam links or adult content. Details in ${ch("rules")}.`,
    "",
    "🧭 **Where to go**",
    verifyChannel ? `- <#${verifyChannel}>: pick who you are, then the rooms open` : `- ${ch("get-role")}: become a Kitten`,
    `- ${ch("prompt-lab")}: find templates`,
    `- ${ch("showcase")}: show your build`,
    `- ${ch("help")}: ask anything`,
    "",
    `🤝 Invited by a friend? Press **A friend invited me** in ${ch("welcome")}.`,
    "",
    "🎁 **JoSe is free for Jompt members / JoSe gratis untuk anggota**",
    verifyChannel
      ? `Press **Get JoSe for free** in <#${verifyChannel}> and your code appears there, only for you. Then start in **#jose-mulai-di-sini**. · Tekan **Dapatkan JoSe gratis** di <#${verifyChannel}>, kodemu muncul di situ. Lalu mulai dari **#jose-mulai-di-sini**.`
      : "Type **/start** in the server to get your code, then start in **#jose-mulai-di-sini**. · Ketik **/start** di server untuk ambil kodemu, lalu mulai dari **#jose-mulai-di-sini**.",
    "-# *purr* See you around. 🐾",
  ].join("\n");
}

interface Member {
  user: { id: string; bot?: boolean };
  joined_at: string;
}

export async function welcomeNewMembers(cfg: BotConfig, until: number, q?: Q): Promise<{ joined: number; sent: number }> {
  const members = await discord<Member[]>("GET", `/guilds/${cfg.guildId}/members?limit=1000`, cfg.token);
  const fresh = members
    .filter((m) => {
      const at = Date.parse(m.joined_at);
      return !m.user.bot && at >= until - WELCOME_WINDOW_MS && at < until;
    })
    .slice(0, PER_RUN);
  if (!fresh.length) return { joined: 0, sent: 0 };
  let verifyChannel: string | undefined;
  try {
    const channels = await discord<{ id: string; name: string; type: number }[]>("GET", `/guilds/${cfg.guildId}/channels`, cfg.token);
    verifyChannel = channels.find((c) => (c.type === 0 || c.type === 5) && slug(c.name) === VERIFY_CHANNEL)?.id;
  } catch {
    /* the usual text is fine */
  }
  if (verifyChannel) await greetJoined(cfg, verifyChannel, fresh.map((m) => m.user.id));
  const text = welcomeText(await loadConfig(q), verifyChannel);
  let sent = 0;
  for (const m of fresh) {
    try {
      await sendDm(cfg.token, m.user.id, { content: text });
      sent++;
    } catch {
      /* their DMs are closed: the welcome panel says the same */
    }
  }
  return { joined: fresh.length, sent };
}
