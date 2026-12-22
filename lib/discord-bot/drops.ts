// "New drop" notice: when templates that were never announced before are in the catalog, post one
// message about them in the announcements channel.
//
// How it works
// - A Cloudflare cron trigger (worker.ts, twice a day, after the import and screenshot runs and their
//   deploys) calls POST /api/discord/drops with the admin secret. Nothing else ever posts.
// - The catalog on the deployed Worker is compared with the table discord_drops (slugs already announced).
//   The very first run only records what exists, without posting, so a new server is not told about
//   thousands of old templates. After that every slug that is new gets announced once.
// - The new slugs are written to the table BEFORE the message is posted (INSERT .. ON CONFLICT DO NOTHING
//   RETURNING), so two overlapping runs cannot both announce the same template. If posting fails the rows
//   are deleted again and the next run tries once more.
// - One message with up to 8 previews and "…and N more", however big the batch was (an import can add hundreds).
//
// Needs DISCORD_BOT_TOKEN and DISCORD_DROPS_CHANNEL_ID. Without them the run does nothing at all (it does not
// even record the baseline), so the feature is switched on by setting the channel.
import "server-only";
import { q } from "@/lib/db";
import { SITE } from "@/lib/site";
import { listedCards } from "@/lib/store";
import { botToken, postMessage, type Embed, type MessageBody } from "./api";
import { COLOR } from "./look";
import { langOf, strings, type Lang } from "./text";

const SHOWN = 8;

export type DropsResult =
  | { status: "skipped"; reason: string }
  | { status: "seeded"; known: number }
  | { status: "nothing-new"; known: number }
  | { status: "posted"; announced: number; shown: number }
  | { status: "failed"; error: string };

export interface Candidate {
  slug: string;
  title: string;
  siteType: string | null;
  style: string;
  built: boolean;
  img: string | null;
  host: string | null;
  updatedAt: string;
}

function absolute(url: string | null): string | null {
  if (!url) return null;
  if (/^https:\/\//i.test(url)) return url;
  return url.startsWith("/") ? `${SITE.url}${url}` : null;
}

// Which of the new templates are shown: the ones that look best in a message first (a picture, a live
// preview), then the newest. The rest are only counted.
export function pickShown(list: Candidate[], n = SHOWN): Candidate[] {
  return [...list]
    .sort(
      (a, b) =>
        Number(Boolean(b.img)) - Number(Boolean(a.img)) ||
        Number(b.built) - Number(a.built) ||
        b.updatedAt.localeCompare(a.updatedAt) ||
        a.slug.localeCompare(b.slug),
    )
    .slice(0, n);
}

export function dropMessage(fresh: Candidate[], lang: Lang) {
  const s = strings(lang);
  const shown = pickShown(fresh);
  const rest = fresh.length - shown.length;
  const embeds: Embed[] = shown.map((c, n) => {
    const bits = [c.siteType, c.style, c.built ? s.live : null].filter(Boolean) as string[];
    const img = absolute(c.img);
    return {
      title: c.title.length > 250 ? c.title.slice(0, 249) + "…" : c.title,
      url: `${SITE.url}/templates/${encodeURIComponent(c.slug)}`,
      description: bits.join(" · ") + (c.host ? `\n🌐 ${c.host}` : ""),
      color: COLOR,
      ...(img ? (n === 0 ? { image: { url: img } } : { thumbnail: { url: img } }) : {}),
    };
  });
  return {
    content: `### 🆕 ${s.dropTitle(fresh.length)}\n${s.dropSub}${rest > 0 ? `\n-# ${s.dropMore(rest)}` : ""}`,
    embeds,
    components: [{ type: 1, components: [{ type: 2, style: 5, label: s.dropAll, url: `${SITE.url}/templates` }] }],
  };
}

// What announceDrops talks to. The defaults are the real database, catalog and Discord; scripts/check-discord-bot.ts
// swaps them for fakes.
export interface DropsDeps {
  q: <T = Record<string, unknown>>(text: string, params?: unknown[]) => Promise<T[]>;
  catalog: () => Promise<Candidate[]>;
  post: (token: string, channelId: string, body: MessageBody) => Promise<unknown>;
}

async function realCatalog(): Promise<Candidate[]> {
  return (await listedCards()).map<Candidate>((e) => ({
    slug: e.card.slug,
    title: e.card.title,
    siteType: e.card.siteType ?? null,
    style: e.card.style,
    built: e.card.built ?? false,
    img: e.card.orig ?? e.card.shot ?? null,
    host: e.card.host ?? null,
    updatedAt: e.updatedAt,
  }));
}

const REAL: DropsDeps = { q, catalog: realCatalog, post: postMessage };

// One statement each, so a batch is written completely or not at all (a catalog of thousands is about 150 KB of text).
async function insertSlugs(d: DropsDeps, slugs: string[]): Promise<string[]> {
  const rows = await d.q<{ slug: string }>(
    `insert into discord_drops (slug) select jsonb_array_elements_text($1::jsonb) on conflict do nothing returning slug`,
    [JSON.stringify(slugs)],
  );
  return rows.map((r) => r.slug);
}

async function release(d: DropsDeps, slugs: string[]): Promise<void> {
  await d.q(`delete from discord_drops where slug in (select jsonb_array_elements_text($1::jsonb))`, [JSON.stringify(slugs)]);
}

export async function announceDrops(d: DropsDeps = REAL): Promise<DropsResult> {
  const token = botToken();
  if (!token) return { status: "skipped", reason: "DISCORD_BOT_TOKEN is not set" };
  // The channel: an explicit setting, else #announcements as found by the server setup.
  let channel = (process.env.DISCORD_DROPS_CHANNEL_ID ?? "").trim();
  if (!channel) channel = (await d.q<{ value: string }>(`select value from discord_config where key = 'channel:announcements'`))[0]?.value ?? "";
  if (!/^\d{15,21}$/.test(channel)) return { status: "skipped", reason: "no announcements channel yet (run the server setup)" };
  const lang = langOf(process.env.DISCORD_DROPS_LANG ?? "en");

  const all = await d.catalog();
  if (all.length === 0) return { status: "skipped", reason: "the catalog is empty (refusing to treat that as news)" };

  const [{ n }] = await d.q<{ n: number }>(`select count(*)::int as n from discord_drops`);
  if (n === 0) {
    await insertSlugs(d, all.map((c) => c.slug));
    return { status: "seeded", known: all.length };
  }

  const known = new Set((await d.q<{ slug: string }>(`select slug from discord_drops`)).map((r) => r.slug));
  const fresh = all.filter((c) => !known.has(c.slug));
  if (fresh.length === 0) return { status: "nothing-new", known: known.size };

  // Claim first, post second.
  const claimed = new Set(await insertSlugs(d, fresh.map((c) => c.slug)));
  const mine = fresh.filter((c) => claimed.has(c.slug));
  if (mine.length === 0) return { status: "nothing-new", known: known.size };
  try {
    await d.post(token, channel, dropMessage(mine, lang));
  } catch (err) {
    await release(d, mine.map((c) => c.slug)).catch(() => undefined);
    return { status: "failed", error: err instanceof Error ? err.message : "posting failed" };
  }
  return { status: "posted", announced: mine.length, shown: Math.min(mine.length, SHOWN) };
}
