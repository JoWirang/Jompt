import "server-only";
import { dbConfigured, q } from "@/lib/db";

// Public usage totals for the home page: how many Specs people generated and how many
// prompts they copied. Only totals are kept, nothing about who did it.
//
// Specs are counted from the saved documents, so the number is always the real one and
// needs no extra writes. Prompt copies have no other record, so they live in one row of
// site_counters (created with the other tables, see lib/db.ts).
export interface SiteStats {
  specs: number;
  copies: number;
}

const COPIES_KEY = "prompt_copies";

// Home page visitors poll the totals every few seconds so the card stays live; a short memory
// cache keeps that from turning into one database query per poll (the database sleeps when
// idle, and every query wakes it). Raise it to trade freshness for fewer wake-ups.
const CACHE_MS = 8_000;
let cached: { at: number; stats: SiteStats } | null = null;

export async function getSiteStats(): Promise<SiteStats | null> {
  if (!dbConfigured()) return null;
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.stats;
  try {
    const [r] = await q<{ specs: string; copies: string }>(
      `select (select count(*) from prd_documents where root_id is null) as specs,
              coalesce((select value from site_counters where key = $1), 0) as copies`,
      [COPIES_KEY],
    );
    const stats = { specs: Number(r?.specs ?? 0), copies: Number(r?.copies ?? 0) };
    cached = { at: Date.now(), stats };
    return stats;
  } catch (err) {
    console.error("Site stats failed", err);
    return cached?.stats ?? null; // an old number is better than none
  }
}

// One prompt was copied.
export async function recordCopy(): Promise<void> {
  if (!dbConfigured()) return;
  await q(
    `insert into site_counters (key, value) values ($1, 1)
     on conflict (key) do update set value = site_counters.value + 1, updated_at = now()`,
    [COPIES_KEY],
  );
  if (cached) cached.stats = { ...cached.stats, copies: cached.stats.copies + 1 };
}
