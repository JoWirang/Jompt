// SQL for the community features. Every function takes the query function so scripts/check-discord-bot.ts can
// run the same statements against an in-process Postgres.
import "server-only";
import { q as dbq } from "@/lib/db";

export type Q = <T = Record<string, unknown>>(text: string, params?: unknown[]) => Promise<T[]>;
const real: Q = dbq;

// ---- config (channel and role ids found by the setup) ----
export async function getConfig(key: string, q: Q = real): Promise<string | null> {
  const [r] = await q<{ value: string }>(`select value from discord_config where key = $1`, [key]);
  return r?.value ?? null;
}
export async function setConfig(key: string, value: string, q: Q = real): Promise<void> {
  await q(`insert into discord_config (key, value) values ($1, $2) on conflict (key) do update set value = excluded.value`, [key, value]);
}

// ---- tokens ----
export async function tokenBalance(discordId: string, q: Q = real): Promise<{ free: number; paid: number } | null> {
  const [r] = await q<{ free_tokens: number; paid_tokens: number }>(
    `select u.free_tokens, u.paid_tokens from prd_discord d join prd_users u on u.id = d.user_id where d.discord_id = $1`,
    [discordId],
  );
  return r ? { free: r.free_tokens, paid: r.paid_tokens } : null;
}

// Add free tokens to the Jompt account linked to a Discord id. False when there is none.
export async function grantTokens(discordId: string, tokens: number, q: Q = real): Promise<boolean> {
  const rows = await q(
    `update prd_users u set free_tokens = u.free_tokens + $2::int from prd_discord d where d.discord_id = $1 and d.user_id = u.id returning u.id`,
    [discordId, tokens],
  );
  return rows.length > 0;
}

// ---- requests ----
export async function addRequest(discordId: string, name: string, idea: string, details: string, q: Q = real): Promise<number> {
  const [r] = await q<{ id: number }>(`insert into discord_requests (discord_id, name, idea, details) values ($1, $2, $3, $4) returning id`, [discordId, name, idea, details]);
  return r.id;
}
export async function openRequests(discordId: string, q: Q = real): Promise<number> {
  const [r] = await q<{ n: number }>(`select count(*)::int as n from discord_requests where discord_id = $1 and created_at > now() - interval '1 day'`, [discordId]);
  return r.n;
}
export async function setRequestStatus(id: number, status: "progress" | "done" | "declined", q: Q = real): Promise<{ discord_id: string; idea: string } | null> {
  const [r] = await q<{ discord_id: string; idea: string }>(`update discord_requests set status = $2 where id = $1 returning discord_id, idea`, [id, status]);
  return r ?? null;
}

// ---- showcase and weekly challenge ----
export async function addShowcase(s: { discordId: string; name: string; title: string; link: string; week: string }, q: Q = real): Promise<number> {
  const [r] = await q<{ id: number }>(`insert into discord_showcase (discord_id, name, title, link, week) values ($1, $2, $3, $4, $5) returning id`, [s.discordId, s.name, s.title, s.link, s.week]);
  return r.id;
}
export async function setShowcaseMessage(id: number, channelId: string, messageId: string, q: Q = real): Promise<void> {
  await q(`update discord_showcase set channel_id = $2, message_id = $3 where id = $1`, [id, channelId, messageId]);
}
export async function showcasesOfWeek(week: string, q: Q = real) {
  return q<{ discord_id: string; name: string | null; title: string; link: string; channel_id: string; message_id: string }>(
    `select discord_id, name, title, link, channel_id, message_id from discord_showcase where week = $1 and message_id is not null order by id`,
    [week],
  );
}
export async function showcaseCountToday(discordId: string, q: Q = real): Promise<number> {
  const [r] = await q<{ n: number }>(`select count(*)::int as n from discord_showcase where discord_id = $1 and created_at > now() - interval '1 day'`, [discordId]);
  return r.n;
}
// True only for the run that creates the week, so a theme is posted once.
export async function claimWeek(week: string, theme: string, q: Q = real): Promise<boolean> {
  return (await q(`insert into discord_weeks (week, theme) values ($1, $2) on conflict do nothing returning week`, [week, theme])).length > 0;
}
export async function previousWeek(week: string, q: Q = real): Promise<string | null> {
  const [r] = await q<{ week: string }>(`select week from discord_weeks where week < $1 order by week desc limit 1`, [week]);
  return r?.week ?? null;
}
export async function setWinner(week: string, discordId: string, q: Q = real): Promise<void> {
  await q(`update discord_weeks set winner = $2 where week = $1`, [week, discordId]);
}

// ---- activity points ----
// One award per ref, ever: the log row and the score change go in together.
export async function addPoints(ref: string, discordId: string, name: string, points: number, q: Q = real): Promise<boolean> {
  const rows = await q(
    `with log as (insert into discord_score_log (ref, discord_id, points) values ($1, $2, $4::int) on conflict do nothing returning discord_id)
     insert into discord_scores (discord_id, name, points) select discord_id, $3, $4::int from log
     on conflict (discord_id) do update set points = discord_scores.points + excluded.points, name = excluded.name
     returning discord_id`,
    [ref, discordId, name, points],
  );
  return rows.length > 0;
}
export async function topScores(n: number, q: Q = real) {
  return q<{ discord_id: string; name: string | null; points: number }>(`select discord_id, name, points from discord_scores order by points desc, discord_id limit $1`, [n]);
}
export async function scoreOf(discordId: string, q: Q = real): Promise<{ points: number; rank: number } | null> {
  const [r] = await q<{ points: number; rank: number }>(
    `select s.points, (select count(*)::int + 1 from discord_scores o where o.points > s.points) as rank from discord_scores s where s.discord_id = $1`,
    [discordId],
  );
  return r ?? null;
}

// ---- token events ----
export async function createEvent(e: { title: string; tokens: number; slots: number; hours: number; by: string }, q: Q = real): Promise<{ id: number; endsAt: string }> {
  const [r] = await q<{ id: number; ends_at: string }>(
    `insert into discord_events (title, tokens, slots, ends_at, created_by) values ($1, $2, $3, now() + make_interval(hours => $4::int), $5) returning id, ends_at`,
    [e.title, e.tokens, e.slots, e.hours, e.by],
  );
  return { id: r.id, endsAt: new Date(r.ends_at).toISOString() };
}

export type ClaimResult = { status: "claimed"; tokens: number } | { status: "no-account" | "already" | "over" };

// One statement: take a slot, record the claim, add the tokens. A second claim by the same member is refused by
// the primary key, and the whole statement (slot included) rolls back.
export async function claimEvent(eventId: number, discordId: string, q: Q = real): Promise<ClaimResult> {
  const [link] = await q<{ user_id: string }>(`select user_id from prd_discord where discord_id = $1`, [discordId]);
  if (!link) return { status: "no-account" };
  const [done] = await q(`select 1 as x from discord_claims where event_id = $1 and discord_id = $2`, [eventId, discordId]);
  if (done) return { status: "already" };
  try {
    const [r] = await q<{ tokens: number }>(
      `with slot as (
         update discord_events set claimed = claimed + 1 where id = $1 and claimed < slots and ends_at > now() returning id, tokens
       ), ins as (
         insert into discord_claims (event_id, discord_id, user_id) select slot.id, $2, $3 from slot returning user_id
       )
       update prd_users set free_tokens = free_tokens + (select tokens from slot) from ins where prd_users.id = ins.user_id
       returning (select tokens from slot) as tokens`,
      [eventId, discordId, link.user_id],
    );
    return r ? { status: "claimed", tokens: r.tokens } : { status: "over" };
  } catch (err) {
    if (/duplicate key/i.test(err instanceof Error ? err.message : "")) return { status: "already" };
    throw err;
  }
}
