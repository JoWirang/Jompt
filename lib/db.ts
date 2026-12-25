import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

// Postgres over HTTP (Neon). DATABASE_URL is set in the Cloudflare Worker's variables.
export function dbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL);
}

let client: NeonQueryFunction<false, false> | null = null;
function sql(): NeonQueryFunction<false, false> {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) throw new Error("DATABASE_URL is not set.");
  client ??= neon(url);
  return client;
}

// Tables are created on first use, so a fresh database needs no setup step.
const SCHEMA = [
  `create table if not exists prd_users (
    id text primary key,
    email text,
    name text,
    free_tokens integer not null default 0 check (free_tokens >= 0),
    paid_tokens integer not null default 0 check (paid_tokens >= 0),
    created_at timestamptz not null default now()
  )`,
  `create table if not exists prd_documents (
    id uuid primary key default gen_random_uuid(),
    user_id text not null references prd_users (id) on delete cascade,
    template_slug text not null,
    title text not null,
    markdown text not null,
    tier text not null,
    engine text not null,
    input jsonb not null,
    created_at timestamptz not null default now()
  )`,
  `create index if not exists prd_documents_user_idx on prd_documents (user_id, created_at desc)`,
  // Revisions: each is a row of its own that points at the first version (root_id). The structured form
  // of a Spec (data) is what a revision starts from; the count of revisions used lives on the first one.
  `alter table prd_documents add column if not exists data jsonb`,
  `alter table prd_documents add column if not exists root_id uuid references prd_documents (id) on delete cascade`,
  `alter table prd_documents add column if not exists revision integer not null default 0`,
  `alter table prd_documents add column if not exists revisions_used integer not null default 0`,
  `create index if not exists prd_documents_root_idx on prd_documents (root_id) where root_id is not null`,
  // One row per Spec attempt. The token is taken when the row is created and is given back
  // if the attempt fails or is never settled, so a crash cannot keep a token.
  `create table if not exists prd_charges (
    id uuid primary key default gen_random_uuid(),
    user_id text not null references prd_users (id) on delete cascade,
    tier text not null,
    status text not null default 'pending',
    created_at timestamptz not null default now()
  )`,
  // Which template the attempt is for, so the cat helper can say what is being written.
  `alter table prd_charges add column if not exists template_slug text`,
  // Set for a revision attempt (tier 'revision', no token): the first version whose count it took one of.
  `alter table prd_charges add column if not exists doc_id uuid`,
  `create index if not exists prd_charges_pending_idx on prd_charges (user_id) where status = 'pending'`,
  // Public usage totals shown on the home page. One row per counter, no personal data.
  `create table if not exists site_counters (
    key text primary key,
    value bigint not null default 0 check (value >= 0),
    updated_at timestamptz not null default now()
  )`,
  // The Discord bonus: at most one row per Jompt account (primary key) and per Discord account
  // (unique), so a bonus is paid once whichever way somebody tries. The row is written in the same
  // statement that adds the tokens (see claimDiscordBonus in lib/prd/accounts.ts). Only the Discord
  // id and the display name are kept; the OAuth token is never stored.
  `create table if not exists prd_discord (
    user_id text primary key references prd_users (id) on delete cascade,
    discord_id text not null unique,
    discord_name text,
    tokens integer not null,
    created_at timestamptz not null default now()
  )`,
  // Templates the Discord bot has already announced as "new" (lib/discord-bot/drops.ts), so each one is
  // announced once. A row is written before the message is posted and removed again if posting fails.
  `create table if not exists discord_drops (
    slug text primary key,
    announced_at timestamptz not null default now()
  )`,
  // Discord community features (lib/discord-bot/): where the channels are, template requests, showcase posts,
  // activity points, token events and the weekly challenge. Discord ids only, no personal data beyond display names.
  `create table if not exists discord_config (key text primary key, value text not null)`,
  `create table if not exists discord_requests (
    id serial primary key, discord_id text not null, name text, idea text not null, details text,
    status text not null default 'open', created_at timestamptz not null default now()
  )`,
  `create table if not exists discord_showcase (
    id serial primary key, discord_id text not null, name text, title text not null, link text not null,
    channel_id text, message_id text, week text not null, created_at timestamptz not null default now()
  )`,
  `create table if not exists discord_scores (discord_id text primary key, name text, points integer not null default 0)`,
  `create table if not exists discord_score_log (ref text primary key, discord_id text not null, points integer not null, created_at timestamptz not null default now())`,
  `create table if not exists discord_events (
    id serial primary key, title text not null, tokens integer not null check (tokens > 0), slots integer not null check (slots > 0),
    claimed integer not null default 0, ends_at timestamptz not null, created_by text not null, created_at timestamptz not null default now()
  )`,
  `create table if not exists discord_claims (
    event_id integer not null references discord_events (id) on delete cascade, discord_id text not null, user_id text not null,
    created_at timestamptz not null default now(), primary key (event_id, discord_id)
  )`,
  `create table if not exists discord_weeks (week text primary key, theme text not null, winner text, created_at timestamptz not null default now())`,
  // What the bot did (claims, grants, promotions, moderation-relevant actions), for auditing and the daily token cap.
  `create table if not exists discord_log (
    id serial primary key, kind text not null, discord_id text not null, tokens integer not null default 0,
    detail text not null default '', created_at timestamptz not null default now()
  )`,
  `create table if not exists discord_referrals (
    invitee text primary key, inviter text not null, status text not null default 'pending',
    created_at timestamptz not null default now(), paid_at timestamptz
  )`,
  `create table if not exists discord_months (month text primary key, winner text, created_at timestamptz not null default now())`,
  `create table if not exists discord_usage (day date not null default current_date, key text not null, n integer not null default 0, primary key (day, key))`,
  `create table if not exists discord_issues (
    id bigserial primary key, discord_id text not null, day date not null default current_date, seq integer not null,
    fp text not null, url text, created_at timestamptz not null default now(), unique (day, seq)
  )`,
  `create table if not exists discord_jose_drafts (
    id serial primary key, owner_id text not null, version text not null, body jsonb not null,
    status text not null default 'draft', message_id text, created_at timestamptz not null default now()
  )`,
  // Telegram updates already taken (lib/telegram-bot/store.ts). The order tables below are what is left of the shop
  // that sold JoSe before it became free: nothing writes them any more, and past orders stay.
  `create table if not exists telegram_updates (id bigint primary key, at timestamptz not null default now())`,
  // JoSe version news sent to the Telegram group (lib/telegram-bot/release.ts).
  `create table if not exists telegram_news (version text primary key, sent boolean not null default false, at timestamptz not null default now())`,
  `create table if not exists telegram_orders (
    order_id text primary key, user_id text not null, lang text not null default 'id', name text not null default '',
    kind text not null default 'n', amount integer, qr_message bigint, sending_at timestamptz, delivered_at timestamptz,
    blocked_at timestamptz, created_at timestamptz not null default now()
  )`,
  // What /recover needs to send a delivered order again: which message holds it, and the download button's link.
  `alter table telegram_orders add column if not exists code_message bigint`,
  `alter table telegram_orders add column if not exists download text`,
  // The "your QR runs out" message, so that it leaves the chat with its QR.
  `alter table telegram_orders add column if not exists reminder_message bigint`,
  `create table if not exists discord_orders (
    order_id text primary key, user_id text not null, thread_id text, kind text not null default 'n', amount integer,
    message_id text, delivered_at timestamptz, created_at timestamptz not null default now()
  )`,
  `create table if not exists prd_payments (
    id uuid primary key default gen_random_uuid(),
    user_id text not null references prd_users (id) on delete cascade,
    provider text not null,
    provider_ref text not null unique,
    currency text not null,
    amount numeric not null,
    tokens integer not null,
    status text not null default 'pending',
    created_at timestamptz not null default now(),
    paid_at timestamptz
  )`,
];

let ready: Promise<void> | null = null;
// All statements go in one request (one round trip, one transaction): a cold Worker pays for it once, and it
// stays far below the Worker's limit of calls per request.
function ensureSchema(): Promise<void> {
  ready ??= (async () => {
    await sql().transaction(SCHEMA.map((stmt) => sql().query(stmt)));
  })().catch((e) => {
    ready = null;
    throw e;
  });
  return ready;
}

// Run one parameterised statement and return its rows.
export async function q<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T[]> {
  await ensureSchema();
  return (await sql().query(text, params)) as T[];
}
