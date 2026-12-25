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
// Everything at once: one call instead of one per channel.
export async function loadConfig(q: Q = real): Promise<Map<string, string>> {
  const rows = await q<{ key: string; value: string }>(`select key, value from discord_config`);
  return new Map(rows.map((r) => [r.key, r.value]));
}
export async function setConfig(key: string, value: string, q: Q = real): Promise<void> {
  await setMany([[key, value]], q);
}
export async function setMany(entries: [string, string][], q: Q = real): Promise<void> {
  if (!entries.length) return;
  await q(
    `insert into discord_config (key, value) select x.key, x.value from jsonb_to_recordset($1::jsonb) as x(key text, value text)
     on conflict (key) do update set value = excluded.value`,
    [JSON.stringify(entries.map(([key, value]) => ({ key, value })))],
  );
}

// ---- the action log (audit) ----
export async function writeLog(kind: string, discordId: string, detail: string, tokens = 0, q: Q = real): Promise<void> {
  await q(`insert into discord_log (kind, discord_id, tokens, detail) values ($1, $2, $3::int, $4)`, [kind, discordId, tokens, detail.slice(0, 300)]);
}

// ---- bug reports that become GitHub issues ----
// One statement takes a place under every limit. Reports that arrive at once aim at the same (day, seq), so
// only one of them gets it.
export async function reserveIssue(discordId: string, text: string, perMember: number, perDay: number, q: Q = real): Promise<{ id: number } | { same: string | null } | null> {
  const [row] = await q<{ id: number }>(
    `insert into discord_issues (discord_id, seq, fp)
     select $1, t.top + 1, md5($2)
       from (select coalesce(max(seq), 0)::int as top, count(*)::int as n, count(*) filter (where discord_id = $1)::int as mine
               from discord_issues where day = current_date) t
      where t.mine < $3::int and t.n < $4::int
        and not exists (select 1 from discord_issues where fp = md5($2) and created_at > now() - interval '30 days')
     on conflict (day, seq) do nothing returning id`,
    [discordId, text, perMember, perDay],
  );
  if (row) return { id: row.id };
  const [same] = await q<{ url: string | null }>(`select url from discord_issues where fp = md5($1) and created_at > now() - interval '30 days' order by id desc limit 1`, [text]);
  return same ? { same: same.url } : null;
}
export async function setIssueUrl(id: number, url: string, q: Q = real): Promise<void> {
  await q(`update discord_issues set url = $2 where id = $1::int`, [id, url]);
}
export async function releaseIssue(id: number, q: Q = real): Promise<void> {
  await q(`delete from discord_issues where id = $1::int`, [id]);
}

// Free tokens the bot may hand out per day, over all members and reasons.
export function dailyTokenCap(): number {
  return Math.max(Math.floor(Number(process.env.DISCORD_DAILY_TOKEN_CAP)) || 100, 1);
}
const GIVEN_TODAY = `(select coalesce(sum(tokens), 0) from discord_log where created_at >= date_trunc('day', now()))`;

// ---- tokens ----
export async function tokenBalance(discordId: string, q: Q = real): Promise<{ free: number; paid: number } | null> {
  const [r] = await q<{ free_tokens: number; paid_tokens: number }>(
    `select u.free_tokens, u.paid_tokens from prd_discord d join prd_users u on u.id = d.user_id where d.discord_id = $1`,
    [discordId],
  );
  return r ? { free: r.free_tokens, paid: r.paid_tokens } : null;
}

// Add free tokens to the linked Jompt account, unless that would pass the day's cap. Logged in the same statement.
export async function grantTokens(discordId: string, tokens: number, reason: string, q: Q = real): Promise<"paid" | "no-account" | "cap"> {
  const [link] = await q<{ user_id: string }>(`select user_id from prd_discord where discord_id = $1`, [discordId]);
  if (!link) return "no-account";
  const rows = await q(
    `with upd as (
       update prd_users set free_tokens = free_tokens + $2::int where id = $3 and ${GIVEN_TODAY} + $2::int <= $4::int returning id
     )
     insert into discord_log (kind, discord_id, tokens, detail) select 'grant', $1, $2::int, $5 from upd returning id`,
    [discordId, tokens, link.user_id, dailyTokenCap(), reason],
  );
  return rows.length ? "paid" : "cap";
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
  const [r] = await q<{ discord_id: string; idea: string }>(`update discord_requests set status = $2 where id = $1 and status <> $2 returning discord_id, idea`, [id, status]);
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
         update discord_events set claimed = claimed + 1
         where id = $1 and claimed < slots and ends_at > now() and ${GIVEN_TODAY} + tokens <= $4::int
         returning id, tokens
       ), ins as (
         insert into discord_claims (event_id, discord_id, user_id) select slot.id, $2, $3 from slot returning user_id
       ), upd as (
         update prd_users set free_tokens = free_tokens + (select tokens from slot) from ins where prd_users.id = ins.user_id
         returning prd_users.id
       )
       insert into discord_log (kind, discord_id, tokens, detail) select 'event-claim', $2, (select tokens from slot), 'event #' || $1::int from upd
       returning tokens`,
      [eventId, discordId, link.user_id, dailyTokenCap()],
    );
    return r ? { status: "claimed", tokens: r.tokens } : { status: "over" };
  } catch (err) {
    if (/duplicate key/i.test(err instanceof Error ? err.message : "")) return { status: "already" };
    throw err;
  }
}

// ---- referrals ----
export const REFERRAL_TOKENS = 1;
export const REFERRALS_PER_MONTH = 5;

// False when this member was already recorded as somebody's invite.
export async function addReferral(invitee: string, inviter: string, q: Q = real): Promise<boolean> {
  return (await q(`insert into discord_referrals (invitee, inviter) values ($1, $2) on conflict do nothing returning invitee`, [invitee, inviter])).length > 0;
}
export async function pendingReferrals(limit: number, q: Q = real) {
  return q<{ invitee: string; inviter: string }>(
    `select invitee, inviter from discord_referrals where status = 'pending' and created_at > now() - interval '30 days'
     and invitee in (select discord_id from prd_discord) and inviter in (select discord_id from prd_discord) order by created_at limit $1`,
    [limit],
  );
}
// Pays the inviter once both accounts are connected, within the month's limit and the day's cap. One statement.
export async function payReferral(invitee: string, q: Q = real): Promise<boolean> {
  const rows = await q(
    `with ref as (
       update discord_referrals r set status = 'paid', paid_at = now()
       where r.invitee = $1 and r.status = 'pending'
         and exists (select 1 from prd_discord where discord_id = r.invitee)
         and exists (select 1 from prd_discord where discord_id = r.inviter)
         and (select count(*) from discord_referrals o where o.inviter = r.inviter and o.status = 'paid' and o.paid_at >= date_trunc('month', now())) < $2::int
         and ${GIVEN_TODAY} + $3::int <= $4::int
       returning r.inviter
     ), upd as (
       update prd_users u set free_tokens = u.free_tokens + $3::int from prd_discord d, ref where d.discord_id = ref.inviter and d.user_id = u.id
       returning d.discord_id
     )
     insert into discord_log (kind, discord_id, tokens, detail) select 'referral', discord_id, $3::int, 'invited ' || $1 from upd returning id`,
    [invitee, REFERRALS_PER_MONTH, REFERRAL_TOKENS, dailyTokenCap()],
  );
  return rows.length > 0;
}

// ---- monthly best showcase ----
export async function claimMonth(month: string, q: Q = real): Promise<boolean> {
  return (await q(`insert into discord_months (month) values ($1) on conflict do nothing returning month`, [month])).length > 0;
}
export async function lastMonthWinner(before: string, q: Q = real): Promise<string | null> {
  const [r] = await q<{ winner: string }>(`select winner from discord_months where month < $1 and winner is not null order by month desc limit 1`, [before]);
  return r?.winner ?? null;
}
export async function setMonthWinner(month: string, discordId: string, q: Q = real): Promise<void> {
  await q(`update discord_months set winner = $2 where month = $1`, [month, discordId]);
}
export async function showcasesBetween(from: string, to: string, q: Q = real) {
  return q<{ discord_id: string; title: string; link: string; message_id: string }>(
    `select discord_id, title, link, message_id from discord_showcase where created_at >= $1::timestamptz and created_at < $2::timestamptz and message_id is not null order by id`,
    [from, to],
  );
}

// ---- usage and weekly numbers ----
export async function bumpUsage(key: string, q: Q = real): Promise<void> {
  await q(`insert into discord_usage (key, n) values ($1, 1) on conflict (day, key) do update set n = discord_usage.n + 1`, [key]);
}
export interface Numbers {
  linked: number;
  used_spec: number;
  prompt_today: number;
  prompt_week: number;
  showcase_week: number;
  requests_week: number;
  claims_week: number;
  tokens_week: number;
}
export async function numbers(q: Q = real): Promise<Numbers> {
  const [r] = await q<Numbers>(
    `select
       (select count(*)::int from prd_discord) as linked,
       (select count(distinct d.discord_id)::int from prd_discord d join prd_charges c on c.user_id = d.user_id where c.status = 'done') as used_spec,
       (select coalesce(sum(n), 0)::int from discord_usage where key = 'prompt' and day = current_date) as prompt_today,
       (select coalesce(sum(n), 0)::int from discord_usage where key = 'prompt' and day > current_date - 7) as prompt_week,
       (select count(*)::int from discord_showcase where created_at > now() - interval '7 days') as showcase_week,
       (select count(*)::int from discord_requests where created_at > now() - interval '7 days') as requests_week,
       (select count(*)::int from discord_log where kind = 'event-claim' and created_at > now() - interval '7 days') as claims_week,
       (select coalesce(sum(tokens), 0)::int from discord_log where created_at > now() - interval '7 days') as tokens_week`,
  );
  return r;
}

// ---- JoSe announcements: a draft is saved when the owner submits the form and sent when they press Send ----
export async function addJoseDraft(ownerId: string, version: string, body: unknown, q: Q = real): Promise<number> {
  const [r] = await q<{ id: number }>(`insert into discord_jose_drafts (owner_id, version, body) values ($1, $2, $3::jsonb) returning id`, [ownerId, version, JSON.stringify(body)]);
  return r.id;
}
export async function joseDraftBody(id: number, q: Q = real): Promise<{ embeds?: unknown[] } | null> {
  const [r] = await q<{ body: { embeds?: unknown[] } }>(`select body from discord_jose_drafts where id = $1::int`, [id]);
  return r?.body ?? null;
}
// One statement: only the first press on Send gets the draft (status draft -> sending), so a double press posts once.
// A draft older than a day is not sent.
export async function claimJoseDraft(id: number, ownerId: string, q: Q = real): Promise<{ version: string; body: { embeds?: unknown[] } } | null> {
  const [r] = await q<{ version: string; body: { embeds?: unknown[] } }>(
    `update discord_jose_drafts set status = 'sending'
     where id = $1::int and owner_id = $2 and status = 'draft' and created_at > now() - interval '24 hours' returning version, body`,
    [id, ownerId],
  );
  return r ?? null;
}
export async function finishJoseDraft(id: number, status: "sent" | "draft", messageId: string | null, q: Q = real): Promise<void> {
  await q(`update discord_jose_drafts set status = $2, message_id = coalesce($3, message_id) where id = $1::int and status = 'sending'`, [id, status, messageId]);
}
export async function cancelJoseDraft(id: number, ownerId: string, q: Q = real): Promise<boolean> {
  return (await q(`update discord_jose_drafts set status = 'cancelled' where id = $1::int and owner_id = $2 and status = 'draft' returning id`, [id, ownerId])).length > 0;
}
