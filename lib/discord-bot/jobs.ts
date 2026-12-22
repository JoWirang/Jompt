// What the cron triggers do besides announcing new templates: count activity points, give the next cat role,
// pay waiting referrals, run the weekly build challenge and the monthly showcase badge. Everything is
// idempotent, so running it twice changes nothing. The Worker allows few calls per run, so the settings are read
// once and votes are read from one page of messages, not one message at a time.
//
// Without a permanent connection the bot cannot watch chat as it happens, so it reads the last messages of the
// community channels twice a day. Points: 1 per real message (10+ characters or an attachment, no repeats, at
// most 5 a day per member), 2 per reaction received (at most 10 per message), 10 per showcase submission.
// Lasagna Cat at 50 points, Nermal at 150.
import "server-only";
import { botConfig, discord, postMessage, type BotConfig, type MessageBody } from "./api";
import { note } from "./audit";
import { isoWeek } from "./community";
import { card } from "./look";
import { statsText } from "./staff";
import * as db from "./store";
import type { Q } from "./store";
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
  content?: string;
  attachments?: unknown[];
  author: { id: string; bot?: boolean; global_name?: string | null; username?: string };
  reactions?: { count: number; me?: boolean }[];
}
const votesOf = (m: Message) => (m.reactions ?? []).reduce((s, r) => s + r.count - (r.me ? 1 : 0), 0);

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
  // Without the Message Content Intent Discord sends every content empty; then length cannot be judged.
  const readable = messages.some((m) => m.content);
  const said = new Set<string>();
  for (const m of recent) {
    const owner = owners.get(m.id);
    if (m.author.bot && !owner) continue;
    const who = owner ?? { id: m.author.id, name: m.author.global_name || m.author.username || "member" };
    const text = (m.content ?? "").trim().toLowerCase();
    const real = !readable || Boolean(m.attachments?.length) || (text.length >= 10 && !said.has(`${who.id}:${text}`));
    said.add(`${who.id}:${text}`);
    if (!owner && real) {
      const day = `${who.id}:${m.timestamp.slice(0, 10)}`;
      const n = (perDay.get(day) ?? 0) + 1;
      perDay.set(day, n);
      if (n <= 5) out.push({ ref: `msg:${m.id}`, discord_id: who.id, name: who.name, points: 1 });
    }
    // The bot's own 🔥 on a showcase post does not count.
    const reactions = Math.min(votesOf(m), 10);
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
    for (const s of await db.showcasesOfWeek(week, q)) m.set(s.message_id, { id: s.discord_id, name: s.name ?? "member" });
  }
  return m;
}

type Config = Map<string, string>;

export async function scoreActivity(cfg: BotConfig, config: Config, q?: Q): Promise<{ channels: number; awards: number }> {
  const map = await owners(q);
  const all: Award[] = [];
  let read = 0;
  for (const name of ACTIVE_CHANNELS) {
    const channel = config.get(`channel:${name}`);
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

// Gives the rank roles to members who reached them (never takes one away). A few per run.
const PROMOTIONS_PER_RUN = 4;
export async function promote(cfg: BotConfig, config: Config, q: Q = dbq): Promise<string[]> {
  const done: string[] = [];
  const kitten = config.get("role:kitten");
  let tried = 0;
  for (const rank of RANKS) {
    const role = config.get(rank.key);
    if (!role) continue;
    const due = await q<{ discord_id: string }>(
      `select s.discord_id from discord_scores s where s.points >= $1::int
       and not exists (select 1 from discord_score_log l where l.ref = $2::text || s.discord_id) order by s.points desc limit $3::int`,
      [rank.points, `rank:${rank.key}:`, PROMOTIONS_PER_RUN],
    );
    for (const { discord_id: id } of due) {
      if (tried++ >= PROMOTIONS_PER_RUN) return done;
      try {
        const member = await discord<{ roles: string[] }>("GET", `/guilds/${cfg.guildId}/members/${id}`, cfg.token);
        if (kitten && !member.roles.includes(kitten)) continue; // Strays wait until they have joined properly
        await discord("PUT", `/guilds/${cfg.guildId}/members/${id}/roles/${role}`, cfg.token);
        await q(`insert into discord_score_log (ref, discord_id, points) values ($1, $2, 0) on conflict do nothing`, [`rank:${rank.key}:${id}`, id]);
        await db.writeLog("promotion", id, rank.name, 0, q);
        done.push(`${id}:${rank.name}`);
        await note(`⬆️ <@${id}> climbed to **${rank.name}** · ${rank.points}+ points`, config.get("channel:mod-log") ?? "", q);
      } catch (e) {
        console.error("Discord promotion failed", e instanceof Error ? e.message : e);
      }
    }
  }
  return done;
}

// Referrals wait until both members connected their accounts.
export async function payReferrals(config: Config, q?: Q): Promise<number> {
  let paid = 0;
  for (const r of await db.pendingReferrals(3, q)) {
    if (!(await db.payReferral(r.invitee, q))) continue;
    paid++;
    await note(`🤝 **+${db.REFERRAL_TOKENS}** token to <@${r.inviter}> for inviting <@${r.invitee}>`, config.get("channel:mod-log") ?? "", q);
  }
  return paid;
}

// Reaction counts of the showcase posts, from the newest pages of the channel.
async function showcaseVotes(cfg: BotConfig, channel: string, pages: number): Promise<Map<string, number>> {
  const votes = new Map<string, number>();
  let before = "";
  for (let n = 0; n < pages; n++) {
    const messages = await discord<Message[]>("GET", `/channels/${channel}/messages?limit=100${before}`, cfg.token);
    for (const m of messages) votes.set(m.id, votesOf(m));
    if (messages.length < 100) break;
    before = `&before=${messages[messages.length - 1].id}`;
  }
  return votes;
}

function mostVoted<T extends { message_id: string }>(posts: T[], votes: Map<string, number>): (T & { votes: number }) | null {
  let best: (T & { votes: number }) | null = null;
  for (const p of posts) {
    const v = votes.get(p.message_id) ?? 0;
    if (v > 0 && (!best || v > best.votes)) best = { ...p, votes: v };
  }
  return best;
}

const addRole = (cfg: BotConfig, member: string, role: string) =>
  discord("PUT", `/guilds/${cfg.guildId}/members/${member}/roles/${role}`, cfg.token).catch((e) => console.error("Discord role failed", e instanceof Error ? e.message : e));

// The public posts of the challenge. Plain text where there is a member's link, so Discord previews the site.
interface Winner {
  discord_id: string;
  title: string;
  votes: number;
  link: string;
}
export function winnerPost(best: Winner, paid: boolean): MessageBody {
  const prize = paid ? `🐟 **+${WEEKLY_BONUS_TOKENS} Spec tokens** added.` : `🐟 Connect your Discord at <https://jompt.my.id/account> and ask a mod for your **${WEEKLY_BONUS_TOKENS} bonus tokens**.`;
  return { content: `### 👑 Top cat of last week\n<@${best.discord_id}> with **${best.title}** · 🔥 ${best.votes}\n${best.link}\n${prize}` };
}
export function monthlyPost(month: string, best: Winner): MessageBody {
  return { content: `### 🌟 Best showcase of ${month}\n<@${best.discord_id}> with **${best.title}** · 🔥 ${best.votes}\n${best.link}\n😻 The **Best Showcase** badge is yours for a month.` };
}
export function challengePost(theme: string, showcase?: string): MessageBody {
  return {
    embeds: [
      card(
        "🏆 This week's challenge",
        `**${theme}**\n\n` +
          "1. Build it with any Jompt template\n" +
          `2. Press **Submit my build**${showcase ? ` in <#${showcase}>` : ""}\n` +
          "3. Collect 🔥\n\n" +
          `**Prize:** the Arlene role and ${WEEKLY_BONUS_TOKENS} Spec tokens 🐟`,
        { footer: { text: "🐾 Jompt Cat · new theme every Monday" } },
      ),
    ],
  };
}

async function closeWeek(cfg: BotConfig, config: Config, week: string, channel: string, q?: Q): Promise<string | null> {
  const showcase = config.get("channel:showcase");
  const posts = await db.showcasesOfWeek(week, q);
  if (!showcase || !posts.length) return null;
  const best = mostVoted(posts, await showcaseVotes(cfg, showcase, 1));
  if (!best) return null;
  await db.setWinner(week, best.discord_id, q);
  const arlene = config.get("role:arlene");
  if (arlene) await addRole(cfg, best.discord_id, arlene);
  const paid = await db.grantTokens(best.discord_id, WEEKLY_BONUS_TOKENS, `weekly winner ${week}`, q);
  await postMessage(cfg.token, channel, winnerPost(best, paid === "paid"));
  await db.writeLog("weekly-winner", best.discord_id, week, 0, q);
  return best.discord_id;
}

export async function weeklyChallenge(cfg: BotConfig, config: Config, q?: Q, now = new Date()): Promise<{ week: string; posted: boolean; winner?: string | null }> {
  const channel = config.get("channel:weekly-challenge");
  const week = isoWeek(now);
  if (!channel) return { week, posted: false };
  const n = Number(week.split("-W")[1]) || 0;
  const theme = THEMES[n % THEMES.length];
  if (!(await db.claimWeek(week, theme, q))) return { week, posted: false };
  const prev = await db.previousWeek(week, q);
  const winner = prev ? await closeWeek(cfg, config, prev, channel, q) : null;
  const showcase = config.get("channel:showcase");
  await postMessage(cfg.token, channel, challengePost(theme, showcase));
  return { week, posted: true, winner };
}

// Once a month: the most voted showcase of the month before gets the Best Showcase badge (role) until the next.
export async function monthlyBest(cfg: BotConfig, config: Config, q?: Q, now = new Date()): Promise<{ month: string; winner: string | null; skipped?: boolean }> {
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const month = start.toISOString().slice(0, 7);
  const showcase = config.get("channel:showcase");
  const role = config.get("role:best");
  if (!showcase || !role || !(await db.claimMonth(month, q))) return { month, winner: null, skipped: true };
  const posts = await db.showcasesBetween(start.toISOString(), end.toISOString(), q);
  const best = posts.length ? mostVoted(posts, await showcaseVotes(cfg, showcase, 3)) : null;
  if (!best) return { month, winner: null };
  const last = await db.lastMonthWinner(month, q);
  await db.setMonthWinner(month, best.discord_id, q);
  if (last && last !== best.discord_id) await discord("DELETE", `/guilds/${cfg.guildId}/members/${last}/roles/${role}`, cfg.token).catch(() => undefined);
  await addRole(cfg, best.discord_id, role);
  await postMessage(cfg.token, showcase, monthlyPost(month, best));
  await db.writeLog("monthly-winner", best.discord_id, month, 0, q);
  return { month, winner: best.discord_id };
}

export type Part = "activity" | "weekly";

// Two halves, each run by its own cron trigger, so neither uses up the other's allowance.
export async function runJobs(part: Part, q?: Q): Promise<Record<string, unknown>> {
  const cfg = botConfig();
  if (!cfg) return { status: "skipped", reason: "bot not configured" };
  const config = await db.loadConfig(q);
  // Nothing to do until the server setup has run.
  if (!config.get("channel:prompt-lab")) return { status: "skipped", reason: "run the provision setup first" };
  const jobs: [string, () => Promise<unknown>][] =
    part === "activity"
      ? [
          ["activity", () => scoreActivity(cfg, config, q)],
          ["promotions", () => promote(cfg, config, q)],
          ["referrals", () => payReferrals(config, q)],
        ]
      : [
          [
            "weekly",
            async () => {
              const w = await weeklyChallenge(cfg, config, q);
              // A new week: the numbers of the last one go to #mod-log.
              if (w.posted) await note(await statsText(cfg.guildId, config, q), config.get("channel:mod-log") ?? "", q);
              return w;
            },
          ],
          ["monthly", () => monthlyBest(cfg, config, q)],
        ];
  const out: Record<string, unknown> = {};
  for (const [name, run] of jobs) {
    try {
      out[name] = await run();
    } catch (e) {
      console.error(`Discord job ${name} failed`, e instanceof Error ? e.message : e);
      out[name] = { error: e instanceof Error ? e.message : "failed" };
    }
  }
  return out;
}
