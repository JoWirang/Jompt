// What the cron trigger does besides announcing new templates: count activity points, give the next cat role,
// and run the weekly build challenge. Everything is idempotent, so running it twice changes nothing.
//
// Without a permanent connection the bot cannot watch chat as it happens, so it reads the last messages of the
// community channels twice a day. Points: 1 per message (at most 5 a day per member), 2 per reaction received
// (at most 10 reactions per message), 10 per showcase submission. Lasagna Cat at 50 points, Nermal at 150.
import "server-only";
import { botConfig, discord, postMessage, type BotConfig } from "./api";
import { isoWeek } from "./community";
import { claimWeek, getConfig, grantTokens, previousWeek, setWinner, showcasesOfWeek, type Q } from "./store";
import { q as dbq } from "@/lib/db";

export const RANKS = [
  { key: "role:lasagna", name: "Lasagna Cat", points: 50 },
  { key: "role:nermal", name: "Nermal", points: 150 },
];
export const WEEKLY_BONUS_TOKENS = 3;
const ACTIVE_CHANNELS = ["general", "introductions", "showcase", "help", "feedback", "prompt-requests"];
const WINDOW_DAYS = 4;

export const THEMES = [
  "A coffee shop that feels like a Sunday morning",
  "A portfolio for a photographer of city nights",
  "A landing page for an app that waters your plants",
  "A restaurant menu site in one bold colour",
  "A museum page for objects nobody remembers",
  "A SaaS pricing page that is actually fun to read",
  "A travel site for a village with one hotel",
  "A fashion lookbook with huge typography",
  "A retro arcade for a real bakery",
  "A charity page that makes you want to help today",
];

interface Message {
  id: string;
  timestamp: string;
  author: { id: string; bot?: boolean; global_name?: string | null; username?: string };
  reactions?: { count: number; me?: boolean }[];
}

interface Award {
  ref: string;
  discord_id: string;
  name: string;
  points: number;
}

// Which points the fetched messages are worth. `owners` maps a bot's showcase post to the member who submitted it.
export function awardsFrom(messages: Message[], owners: Map<string, { id: string; name: string }>, now = Date.now()): Award[] {
  const out: Award[] = [];
  const perDay = new Map<string, number>();
  const recent = messages.filter((m) => now - new Date(m.timestamp).getTime() < WINDOW_DAYS * 86_400_000).sort((a, b) => (BigInt(a.id) < BigInt(b.id) ? -1 : 1));
  for (const m of recent) {
    const owner = owners.get(m.id);
    if (m.author.bot && !owner) continue;
    const who = owner ?? { id: m.author.id, name: m.author.global_name || m.author.username || "member" };
    if (!owner) {
      const day = `${who.id}:${m.timestamp.slice(0, 10)}`;
      const n = (perDay.get(day) ?? 0) + 1;
      perDay.set(day, n);
      if (n <= 5) out.push({ ref: `msg:${m.id}`, discord_id: who.id, name: who.name, points: 1 });
    }
    // The bot's own 🔥 on a showcase post does not count.
    const reactions = Math.min((m.reactions ?? []).reduce((s, r) => s + r.count - (r.me ? 1 : 0), 0), 10);
    for (let n = 1; n <= reactions; n++) out.push({ ref: `react:${m.id}:${n}`, discord_id: who.id, name: who.name, points: 2 });
  }
  return out;
}

export async function saveAwards(awards: Award[], q: Q = dbq): Promise<void> {
  if (!awards.length) return;
  await q(
    `with rows as (select * from jsonb_to_recordset($1::jsonb) as x(ref text, discord_id text, name text, points integer)),
     log as (insert into discord_score_log (ref, discord_id, points) select ref, discord_id, points from rows on conflict do nothing returning ref),
     agg as (select r.discord_id, max(r.name) as name, sum(r.points)::integer as points from rows r join log l using (ref) group by r.discord_id)
     insert into discord_scores (discord_id, name, points) select discord_id, name, points from agg
     on conflict (discord_id) do update set points = discord_scores.points + excluded.points, name = excluded.name`,
    [JSON.stringify(awards)],
  );
}

async function owners(q?: Q): Promise<Map<string, { id: string; name: string }>> {
  const m = new Map<string, { id: string; name: string }>();
  const now = new Date();
  for (const week of [isoWeek(now), isoWeek(new Date(now.getTime() - 7 * 86_400_000))]) {
    for (const s of await showcasesOfWeek(week, q)) m.set(s.message_id, { id: s.discord_id, name: s.name ?? "member" });
  }
  return m;
}

export async function scoreActivity(cfg: BotConfig, q?: Q): Promise<{ channels: number; awards: number }> {
  const map = await owners(q);
  const all: Award[] = [];
  let read = 0;
  for (const name of ACTIVE_CHANNELS) {
    const channel = await getConfig(`channel:${name}`, q);
    if (!channel) continue;
    try {
      const messages = await discord<Message[]>("GET", `/channels/${channel}/messages?limit=100`, cfg.token);
      all.push(...awardsFrom(messages, map));
      read++;
    } catch (e) {
      console.error(`Discord points: #${name} not readable`, e instanceof Error ? e.message : e);
    }
  }
  await saveAwards(all, q);
  return { channels: read, awards: all.length };
}

// Gives the rank roles to members who reached them (never takes one away). At most 10 promotions per run.
export async function promote(cfg: BotConfig, q: Q = dbq): Promise<string[]> {
  const done: string[] = [];
  const kitten = await getConfig("role:kitten", q);
  const modLog = await getConfig("channel:mod-log", q);
  for (const rank of RANKS) {
    const role = await getConfig(rank.key, q);
    if (!role) continue;
    const due = await q<{ discord_id: string }>(
      `select s.discord_id from discord_scores s where s.points >= $1::int
       and not exists (select 1 from discord_score_log l where l.ref = $2 || s.discord_id) order by s.points desc limit 10`,
      [rank.points, `rank:${rank.key}:`],
    );
    for (const { discord_id: id } of due) {
      if (done.length >= 10) return done;
      try {
        const member = await discord<{ roles: string[] }>("GET", `/guilds/${cfg.guildId}/members/${id}`, cfg.token);
        if (kitten && !member.roles.includes(kitten)) continue; // Strays wait until they have joined properly
        await discord("PUT", `/guilds/${cfg.guildId}/members/${id}/roles/${role}`, cfg.token);
        await q(`insert into discord_score_log (ref, discord_id, points) values ($1, $2, 0) on conflict do nothing`, [`rank:${rank.key}:${id}`, id]);
        done.push(`${id}:${rank.name}`);
        if (modLog) await postMessage(cfg.token, modLog, { content: `⬆️ <@${id}> reached **${rank.name}** (${rank.points}+ points).` }).catch(() => undefined);
      } catch (e) {
        console.error("Discord promotion failed", e instanceof Error ? e.message : e);
      }
    }
  }
  return done;
}

async function closeWeek(cfg: BotConfig, week: string, channel: string, q?: Q): Promise<string | null> {
  const posts = (await showcasesOfWeek(week, q)).slice(0, 25);
  let best: { discord_id: string; title: string; link: string; votes: number } | null = null;
  for (const p of posts) {
    try {
      const m = await discord<Message>("GET", `/channels/${p.channel_id}/messages/${p.message_id}`, cfg.token);
      const votes = (m.reactions ?? []).reduce((s, r) => s + r.count - (r.me ? 1 : 0), 0);
      if (votes > 0 && (!best || votes > best.votes)) best = { discord_id: p.discord_id, title: p.title, link: p.link, votes };
    } catch {
      /* a deleted post has no votes */
    }
  }
  if (!best) return null;
  await setWinner(week, best.discord_id, q);
  const arlene = await getConfig("role:arlene", q);
  if (arlene) await discord("PUT", `/guilds/${cfg.guildId}/members/${best.discord_id}/roles/${arlene}`, cfg.token).catch((e) => console.error("Arlene role failed", e instanceof Error ? e.message : e));
  const paid = await grantTokens(best.discord_id, WEEKLY_BONUS_TOKENS, q);
  await postMessage(cfg.token, channel, {
    content: `🏆 Winner of last week: <@${best.discord_id}> with **${best.title}** (${best.votes} 🔥) · ${best.link}\n${paid ? `+${WEEKLY_BONUS_TOKENS} Spec tokens added.` : `Connect your Discord at https://jompt.my.id/account and ask a mod for your ${WEEKLY_BONUS_TOKENS} bonus tokens.`}`,
  });
  return best.discord_id;
}

export async function weeklyChallenge(cfg: BotConfig, q?: Q, now = new Date()): Promise<{ week: string; posted: boolean; winner?: string | null }> {
  const channel = await getConfig("channel:weekly-challenge", q);
  const week = isoWeek(now);
  if (!channel) return { week, posted: false };
  const n = Number(week.split("-W")[1]) || 0;
  const theme = THEMES[n % THEMES.length];
  if (!(await claimWeek(week, theme, q))) return { week, posted: false };
  const prev = await previousWeek(week, q);
  const winner = prev ? await closeWeek(cfg, prev, channel, q) : null;
  const showcase = await getConfig("channel:showcase", q);
  await postMessage(cfg.token, channel, {
    embeds: [
      {
        title: `This week's challenge: ${theme}`,
        description: `Build it with any Jompt template, then submit it${showcase ? ` in <#${showcase}>` : ""} with the **Submit my build** button. Most 🔥 wins the Arlene role and ${WEEKLY_BONUS_TOKENS} Spec tokens.`,
        color: 0xffffff,
      },
    ],
  });
  return { week, posted: true, winner };
}

export async function runJobs(q?: Q): Promise<Record<string, unknown>> {
  const cfg = botConfig();
  if (!cfg) return { status: "skipped", reason: "bot not configured" };
  // Nothing to do until the server setup has run.
  if (!(await getConfig("channel:prompt-lab", q))) return { status: "skipped", reason: "run the provision setup first" };
  const out: Record<string, unknown> = {};
  for (const [name, run] of [
    ["activity", () => scoreActivity(cfg, q)],
    ["promotions", () => promote(cfg, q)],
    ["weekly", () => weeklyChallenge(cfg, q)],
  ] as const) {
    try {
      out[name] = await run();
    } catch (e) {
      console.error(`Discord job ${name} failed`, e instanceof Error ? e.message : e);
      out[name] = { error: e instanceof Error ? e.message : "failed" };
    }
  }
  return out;
}
