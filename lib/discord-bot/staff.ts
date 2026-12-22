// Admin-only answers: /stats (the week's numbers) and /reel (announce an Instagram post).
import "server-only";
import { botToken, discord, postMessage } from "./api";
import { record } from "./audit";
import { plain } from "./text";
import * as db from "./store";

interface Member {
  user: { id: string; bot?: boolean };
  roles: string[];
  joined_at: string;
}

// The week's numbers as one message. Parts that cannot be read say so instead of failing the whole report.
export async function statsText(guildId: string, config: Map<string, string>, q?: db.Q): Promise<string> {
  const token = botToken();
  const n = await db.numbers(q);
  let members = "not readable (turn on Server Members Intent)";
  try {
    const all = (await discord<Member[]>("GET", `/guilds/${guildId}/members?limit=1000`, token)).filter((m) => !m.user.bot);
    const kitten = config.get("role:kitten");
    const k = kitten ? all.filter((m) => m.roles.includes(kitten)).length : 0;
    const joined = all.filter((m) => Date.now() - Date.parse(m.joined_at) < 7 * 86_400_000).length;
    members = `${all.length} (${joined} new), Kitten ${k} (${all.length ? Math.round((k * 100) / all.length) : 0}%)`;
  } catch {
    /* intent off */
  }
  let blocked = "-";
  const modLog = config.get("channel:mod-log");
  if (modLog) {
    try {
      // Type 24 is Discord's own AutoMod alert.
      const messages = await discord<{ type?: number; timestamp: string }[]>("GET", `/channels/${modLog}/messages?limit=100`, token);
      blocked = String(messages.filter((m) => m.type === 24 && Date.now() - Date.parse(m.timestamp) < 7 * 86_400_000).length);
    } catch {
      /* not readable */
    }
  }
  return [
    "### 📊 Jompt server, last 7 days",
    `- 👥 Members: ${members}`,
    `- 🔗 Connected to Jompt (all time): **${n.linked}** · used Spec: **${n.used_spec}**`,
    `- 🔎 Searches: **${n.prompt_today}** today · **${n.prompt_week}** this week`,
    `- 🎨 Showcase posts: **${n.showcase_week}** · 📝 Requests: **${n.requests_week}**`,
    `- 🎟️ Event claims: **${n.claims_week}** · Tokens given: **${n.tokens_week}**`,
    `- 🛡️ AutoMod alerts: **${blocked}**`,
  ].join("\n");
}

export function instagramLink(raw: string): string | null {
  try {
    const u = new URL(raw.trim());
    if (u.protocol !== "https:" || !/^(www\.)?instagram\.com$/.test(u.hostname) || u.username || u.password) return null;
    const m = /^\/(?:[\w.]+\/)?(reel|p|tv)\/([\w-]{5,30})\/?$/.exec(u.pathname);
    return m ? `https://www.instagram.com/${m[1]}/${m[2]}/` : null;
  } catch {
    return null;
  }
}

export function reelPost(caption: string, link: string) {
  return { content: `### 🎬 New on Instagram${caption ? `\n${caption}` : ""}\n${link}\n-# 🐾 Drop a paw on it` };
}

export async function announceReel(by: string, url: string, caption: string): Promise<"posted" | "bad-link" | "not-set-up"> {
  const link = instagramLink(url);
  if (!link) return "bad-link";
  const token = botToken();
  const channel = await db.getConfig("channel:announcements");
  if (!token || !channel) return "not-set-up";
  const text = plain(caption, 300);
  await postMessage(token, channel, reelPost(text, link));
  await record("reel", by, link, `🎬 <@${by}> announced ${link}`);
  return "posted";
}
