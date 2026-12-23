import "server-only";
import { q } from "@/lib/db";
import { syncPendingPayments } from "@/lib/payments";
import type { SessionUser } from "@/lib/session";
import { PRD_FREE_TOKENS, type PrdEngine } from "./config";
import type { PrdInput } from "./types";

export type TokenTier = "free" | "paid";

export interface Balance {
  free: number;
  paid: number;
  total: number;
}

export interface PrdDocumentRow {
  id: string;
  template_slug: string;
  title: string;
  markdown: string;
  tier: TokenTier;
  created_at: string;
}

// Create the account row on first visit; new accounts get the starter tokens.
export async function ensureUser(u: SessionUser): Promise<void> {
  await q(
    `insert into prd_users (id, email, name, free_tokens) values ($1, $2, $3, $4)
     on conflict (id) do update set email = excluded.email, name = excluded.name`,
    [u.id, u.email, u.name, PRD_FREE_TOKENS],
  );
}

// What the account page needs to know about the Discord bonus.
export async function discordLink(userId: string): Promise<{ name: string | null; tokens: number } | null> {
  const [r] = await q<{ discord_name: string | null; tokens: number }>(
    `select discord_name, tokens from prd_discord where user_id = $1`,
    [userId],
  );
  return r ? { name: r.discord_name, tokens: r.tokens } : null;
}

export type BonusResult = "granted" | "account-used" | "discord-used";

// Pay the Discord bonus once. One statement: the claim row and the tokens go in together, and
// "on conflict do nothing" covers both rules at once (one bonus per Jompt account, one per Discord
// account), so two parallel callbacks can never pay it twice. The bonus tokens are free tokens.
export async function claimDiscordBonus(u: SessionUser, discordId: string, discordName: string | null, tokens: number): Promise<BonusResult> {
  await ensureUser(u);
  const rows = await q<{ id: string }>(
    `with claim as (
       insert into prd_discord (user_id, discord_id, discord_name, tokens) values ($1, $2, $3, $4)
       on conflict do nothing returning user_id
     )
     update prd_users set free_tokens = free_tokens + $4::int from claim where prd_users.id = claim.user_id returning prd_users.id`,
    [u.id, discordId, discordName?.slice(0, 80) ?? null, tokens],
  );
  if (rows.length) return "granted";
  // Which rule stopped it? Look the Discord account up: if it belongs to somebody else, say so.
  const [other] = await q<{ user_id: string }>(`select user_id from prd_discord where discord_id = $1`, [discordId]);
  return other && other.user_id !== u.id ? "discord-used" : "account-used";
}

export async function getBalance(u: SessionUser): Promise<Balance> {
  await ensureUser(u);
  await refundStaleCharges(u.id).catch((e) => console.error("Stale refund failed", e));
  await syncPendingPayments(u.id); // credits paid orders whose notification never arrived
  const [r] = await q<{ free_tokens: number; paid_tokens: number }>(
    `select free_tokens, paid_tokens from prd_users where id = $1`,
    [u.id],
  );
  const free = r?.free_tokens ?? 0;
  const paid = r?.paid_tokens ?? 0;
  return { free, paid, total: free + paid };
}

// A Spec attempt that holds one token. The token is taken and the attempt recorded in one
// statement, so it is never taken without a record. Paid tokens are spent first. Each
// statement is one guarded UPDATE (the balance is checked in its own WHERE), so two requests,
// or a request and a payment credit, can never take the same token or push a balance below
// zero. (A CTE with "for update" reads a stale balance when a credit lands between the lock
// and the update, which can fail the CHECK; a plain guarded UPDATE does not.)
export interface Charge {
  id: string;
  tier: TokenTier;
}

// How long an attempt may stay pending before its token is given back. The writer gives up
// well before this (see aiTimeouts), so a pending row this old belongs to a request that died.
const STALE_MINUTES = 6;

export async function startCharge(u: SessionUser, templateSlug?: string): Promise<Charge | null> {
  await ensureUser(u);
  await refundStaleCharges(u.id); // a token held by an earlier attempt that died comes back first
  for (const tier of ["paid", "free"] as const) {
    const col = tier === "paid" ? "paid_tokens" : "free_tokens";
    const rows = await q<{ id: string }>(
      `with spent as (update prd_users set ${col} = ${col} - 1 where id = $1 and ${col} > 0 returning id)
       insert into prd_charges (user_id, tier, template_slug) select id, $2::text, $3::text from spent returning id`,
      [u.id, tier, templateSlug?.slice(0, 200) ?? null],
    );
    if (rows.length) return { id: rows[0].id, tier };
  }
  return null;
}

// Free tokens share a number of AI Specs per day (Jakarta time), so that many new accounts cannot run up the AI bill.
// One guarded upsert on site_counters, so requests that arrive together cannot pass the cap. Returns the key that
// now counts one more (give it back with releaseAiSlot), or null when the day is full.
export async function takeFreeAiSlot(cap: number): Promise<string | null> {
  if (cap <= 0) return null;
  const [r] = await q<{ key: string }>(
    `insert into site_counters (key, value) values ('ai_free:' || to_char(now() at time zone 'Asia/Jakarta', 'YYYY-MM-DD'), 1)
     on conflict (key) do update set value = site_counters.value + 1, updated_at = now() where site_counters.value < $1::int
     returning key`,
    [cap],
  );
  return r?.key ?? null;
}

// No AI Spec came out of the attempt: it does not count against the day.
export async function releaseAiSlot(key: string): Promise<void> {
  await q(`update site_counters set value = value - 1 where key = $1 and value > 0`, [key]);
}

// The Spec was saved: the token stays spent.
export async function settleCharge(id: string): Promise<void> {
  await q(`update prd_charges set status = 'done' where id = $1 and status = 'pending'`, [id]);
}

// The Spec was not delivered: give the token back, once. Returns false if it was already settled or refunded.
export async function refundCharge(id: string): Promise<boolean> {
  const rows = await q(
    `with c as (update prd_charges set status = 'refunded' where id = $1 and status = 'pending' returning user_id, tier)
     update prd_users u set
       paid_tokens = u.paid_tokens + (case when c.tier = 'paid' then 1 else 0 end),
       free_tokens = u.free_tokens + (case when c.tier = 'free' then 1 else 0 end)
     from c where u.id = c.user_id returning u.id`,
    [id],
  );
  return rows.length > 0;
}

// Give back the tokens of attempts that never finished (the request was killed, the tab was
// closed, the server restarted). Called whenever a balance is read or an attempt starts.
export async function refundStaleCharges(userId: string): Promise<number> {
  const [r] = await q<{ n: number }>(
    `with c as (
       update prd_charges set status = 'refunded'
       where user_id = $1 and status = 'pending' and created_at < now() - make_interval(mins => $2::int)
       returning tier
     ), u as (
       update prd_users set
         paid_tokens = paid_tokens + (select count(*) from c where tier = 'paid')::int,
         free_tokens = free_tokens + (select count(*) from c where tier = 'free')::int
       where id = $1 and exists (select 1 from c) returning id
     )
     select count(*)::int as n from c`,
    [userId, STALE_MINUTES],
  );
  return r?.n ?? 0;
}

export async function saveDocument(
  userId: string,
  doc: { title: string; markdown: string; tier: TokenTier; engine: PrdEngine; input: PrdInput },
): Promise<string> {
  const [r] = await q<{ id: string }>(
    `insert into prd_documents (user_id, template_slug, title, markdown, tier, engine, input)
     values ($1, $2, $3, $4, $5, $6, $7) returning id`,
    [userId, doc.input.templateSlug, doc.title, doc.markdown, doc.tier, doc.engine, JSON.stringify(doc.input)],
  );
  return r.id;
}

export async function listDocuments(userId: string): Promise<Omit<PrdDocumentRow, "markdown">[]> {
  return q(
    `select id, template_slug, title, tier, created_at from prd_documents
     where user_id = $1 order by created_at desc limit 100`,
    [userId],
  );
}

export async function getDocument(userId: string, id: string): Promise<PrdDocumentRow | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const [r] = await q<PrdDocumentRow>(
    `select id, template_slug, title, markdown, tier, created_at from prd_documents where user_id = $1 and id = $2`,
    [userId, id],
  );
  return r ?? null;
}

// What the cat helper shows about the signed-in visitor's Specs. One statement, so a poll costs
// one round trip: the attempts still being written (pending and not yet stale), the latest saved
// Specs, attempts that ended without a Spec in the last half hour (the token came back), and
// the token balance (null when the account row does not exist yet).
export interface SpecStatusRow {
  tokens: number | null;
  generating: { id: string; template_slug: string | null; age: number }[];
  recent: { id: string; title: string; template_slug: string; age: number }[];
  failed: { id: string; template_slug: string | null; age: number }[];
}

export async function specStatus(userId: string): Promise<SpecStatusRow> {
  const [r] = await q<{
    tokens: number | null;
    generating: SpecStatusRow["generating"] | string | null;
    recent: SpecStatusRow["recent"] | string | null;
    failed: SpecStatusRow["failed"] | string | null;
  }>(
    `select
       (select free_tokens + paid_tokens from prd_users where id = $1) as tokens,
       (select coalesce(json_agg(x), '[]'::json) from (
          select id, template_slug, extract(epoch from now() - created_at)::int as age from prd_charges
          where user_id = $1 and status = 'pending' and created_at > now() - make_interval(mins => $2::int)
          order by created_at desc limit 5) x) as generating,
       (select coalesce(json_agg(x), '[]'::json) from (
          select id, title, template_slug, extract(epoch from now() - created_at)::int as age from prd_documents
          where user_id = $1 order by created_at desc limit 4) x) as recent,
       (select coalesce(json_agg(x), '[]'::json) from (
          select id, template_slug, extract(epoch from now() - created_at)::int as age from prd_charges
          where user_id = $1 and status = 'refunded' and created_at > now() - interval '30 minutes'
          order by created_at desc limit 3) x) as failed`,
    [userId, STALE_MINUTES],
  );
  const list = <T,>(v: T[] | string | null | undefined): T[] => (typeof v === "string" ? (JSON.parse(v) as T[]) : (v ?? []));
  const recent = list(r?.recent);
  // A failed attempt that was followed by a saved Spec is old news.
  const failed = list(r?.failed).filter((f) => !recent.some((d) => d.age < f.age));
  return { tokens: r?.tokens ?? null, generating: list(r?.generating), recent, failed };
}
