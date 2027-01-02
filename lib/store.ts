import type {
  CardThumb,
  PromptCardListResult,
  PromptCardRecord,
  PromptQuery,
  PromptRecord,
  PromptStore,
} from "./prompts";
import { toCardThumb } from "./prompts";
import { createHash } from "crypto";
import { existsSync, readFileSync, promises as fs } from "fs";
import path from "path";
import { shortName } from "./template-seo";
import { onCloudflare, readDataFile } from "./files";
import screenshots from "../data/screenshots.json";

// JSON-shard store (seed stage). One shard per gallery, max 100 records/shard.
// Server-side only — client pages fetch /api/prompts and never load all records.
//
// Listing and paging use a small card index (data/prompts/cards.generated.json,
// built by scripts/build-card-index.mjs before every production build), so a
// cold server does not parse ~50 MB of prompt text just to show 24 cards.
// One record is read from its own shard. Only free-text search, which looks
// inside the prompt text, loads every shard. In `next dev`, or if the index
// is missing, the index is derived from the shards so edits show up at once.
const DATA_REL = "data/prompts";

async function readJson<T>(rel: string): Promise<T> {
  const raw = await readDataFile(rel);
  if (raw === null) throw new Error(`Missing data file: ${rel}`);
  return JSON.parse(raw) as T;
}

interface ShardFile { gallery: string; count: number; items: PromptRecord[]; }
interface Manifest {
  total: number; galleries: string[]; categories: string[];
  countsByGallery: Record<string, number>; shards: string[]; perShardMax: number;
}
interface IndexEntry extends PromptCardRecord {
  rebuiltRank: number;
  updatedAt: string;
  shard: string;
  hasSite?: boolean; // set by the generated index; derived from disk otherwise
}

let manifestCache: Manifest | null = null;
let allCache: PromptRecord[] | null = null;
let indexCache: IndexEntry[] | null = null;
const shardCache = new Map<string, PromptRecord[]>();

async function loadManifest(): Promise<Manifest> {
  if (manifestCache) return manifestCache;
  manifestCache = await readJson<Manifest>(`${DATA_REL}/index.json`);
  return manifestCache;
}

async function loadShard(shard: string): Promise<PromptRecord[]> {
  const hit = shardCache.get(shard);
  if (hit) return hit;
  const items = (await readJson<ShardFile>(`${DATA_REL}/${shard}`)).items;
  shardCache.set(shard, items);
  return items;
}

// Cloudflare Workers cannot parse ~50 MB of shards inside one request, so
// there search uses a small index of each prompt's card fields and tags
// (data/prompts/search.generated.json, made by scripts/cloudflare-assets.mjs)
// instead of the full prompt text.
let searchCache: { id: string; hay: string }[] | null = null;
async function loadSearchCache(): Promise<{ id: string; hay: string }[]> {
  searchCache ??= (await readJson<{ items: { id: string; hay: string }[] }>(`${DATA_REL}/search.generated.json`)).items;
  return searchCache;
}
async function searchIds(q: string): Promise<Set<string>> {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean).slice(0, 8);
  if (onCloudflare()) {
    const cache = await loadSearchCache();
    return new Set(cache.filter((e) => words.every((w) => e.hay.includes(w))).map((e) => e.id));
  }
  return new Set((await loadAll()).filter((r) => matches(r, q)).map((r) => r.id));
}

async function loadAll(): Promise<PromptRecord[]> {
  if (allCache) return allCache;
  const manifest = await loadManifest();
  const all: PromptRecord[] = [];
  for (const shard of manifest.shards) all.push(...(await loadShard(shard)));
  allCache = all;
  return all;
}

// Dev/fallback twin of shotFor in scripts/build-card-index.mjs.
let shotManifest: Record<string, string> | null = null;
function shotFor(gallery: string, slug: string): string | null {
  const thumbs = path.join(process.cwd(), "public", "thumbs");
  if (!shotManifest) {
    try {
      shotManifest = JSON.parse(readFileSync(path.join(thumbs, "manifest.json"), "utf-8"));
    } catch {
      shotManifest = {};
    }
  }
  const key = `${gallery}/${slug}`;
  const html = path.join(process.cwd(), "sites", key, "index.html");
  if (!shotManifest![key] || !existsSync(html) || !existsSync(path.join(thumbs, `${key}.webp`))) return null;
  const hash = createHash("sha1").update(readFileSync(html)).digest("hex").slice(0, 12);
  return hash === shotManifest![key] ? `/thumbs/${key}.webp?v=${hash}` : null;
}

// Real-site host (null when the source URL is only a gallery page).
const GALLERY_HOSTS = ["awwwards.com", "godly.website", "land-book.com", "lapa.ninja", "siteinspire.com", "onepagelove.com", "cssdesignawards.com", "mobbin.com"];
function realHost(url: string) {
  try {
    const u = new URL(url);
    if (!/^https?:$/.test(u.protocol)) return null;
    const host = u.hostname.replace(/^www\./, "");
    return GALLERY_HOSTS.some((g) => host === g || host.endsWith("." + g)) ? null : host;
  } catch {
    return null;
  }
}
function origFor(slug: string): string | null {
  return existsSync(path.join(process.cwd(), "public", "originals", `${slug}.webp`)) ? `/originals/${slug}.webp` : null;
}

function entryFor(r: PromptRecord, shard: string): IndexEntry {
  // Only rebuilt templates draw the mini thumbnail; the rest show a screenshot, so the card index leaves it out.
  const built = r.slug === "adcker" || r.rebuiltRank != null;
  const thumb: CardThumb | null = built ? toCardThumb(r.previewSite, r.title) : null;
  return {
    id: r.id, slug: r.slug, title: r.title, gallery: r.gallery, category: r.category,
    siteType: r.siteType ?? null,
    style: r.style, sourceGallery: r.sourceGallery, preview: r.preview, thumb,
    shot: r.slug === "adcker" || r.rebuiltRank != null ? shotFor(r.gallery, r.slug) : null,
    built,
    orig: origFor(r.slug),
    host: realHost(r.sourceUrl),
    rebuiltRank: r.rebuiltRank ?? 0, updatedAt: r.updatedAt, shard,
    hasSite: existsSync(path.join(process.cwd(), "sites", r.gallery, r.slug, "index.html")),
  };
}

async function loadIndex(): Promise<IndexEntry[]> {
  if (indexCache) return indexCache;
  if (process.env.NODE_ENV === "production") {
    try {
      indexCache = (await readJson<{ items: IndexEntry[] }>(`${DATA_REL}/cards.generated.json`)).items;
      return indexCache;
    } catch {
      /* no generated index: derive it from the shards below */
    }
  }
  const manifest = await loadManifest();
  const entries: IndexEntry[] = [];
  for (const shard of manifest.shards) {
    for (const r of await loadShard(shard)) entries.push(entryFor(r, shard));
  }
  indexCache = entries;
  return entries;
}

// The 24 early seed mockups (ids fp-001..fp-024: generic drawn previews, no real site behind them)
// stay reachable by URL but are left out of every listing. Everything else is listed, with or
// without a generated site folder: templates added through the inbox pipeline (scripts/inbox)
// show a screenshot of the real site and have no sites/<gallery>/<slug>/ folder.
function isListed(e: IndexEntry): boolean {
  return !e.id.startsWith("fp-");
}

function matches(r: PromptRecord, q: string): boolean {
  const hay = `${r.slug} ${r.title} ${r.category} ${r.gallery} ${r.sourceGallery} ${r.tags.join(" ")} ${r.prompt}`.toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
}

// The address of the real site's screenshot. The generated index holds only the file's version when the
// pictures are served by the image Worker; a path ("/originals/...", `next dev`) is used as it is.
function origUrl(e: IndexEntry): string | null {
  if (!e.orig) return null;
  return e.orig.startsWith("/") ? e.orig : `${screenshots.host}/originals/${encodeURIComponent(e.slug)}.webp?v=${e.orig}`;
}

// The default order: rebuilt templates first, then the most recently changed.
function newestFirst(a: IndexEntry, b: IndexEntry): number {
  return b.rebuiltRank - a.rebuiltRank || b.updatedAt.localeCompare(a.updatedAt);
}

function toCardOnly(e: IndexEntry): PromptCardRecord {
  return {
    id: e.id, slug: e.slug, title: e.title, gallery: e.gallery, category: e.category,
    siteType: e.siteType ?? null, style: e.style, sourceGallery: e.sourceGallery, preview: e.preview, thumb: e.thumb,
    shot: e.shot ?? null,
    built: e.built ?? false, orig: origUrl(e), host: e.host ?? null,
  };
}

// Seeded order: mixes a 32-bit hash of the id with the seed, so the same
// seed always gives the same order and paging stays consistent.
function seededKey(id: string, seed: number): number {
  let h = (2166136261 ^ seed) >>> 0;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  h ^= h >>> 15;
  h = Math.imul(h, 2246822507) >>> 0;
  h ^= h >>> 13;
  return h >>> 0;
}

export const jsonStore: PromptStore = {
  async list(query: PromptQuery): Promise<PromptCardListResult> {
    const perPage = Math.min(Math.max(query.perPage ?? 24, 1), 100);
    const page = Math.max(query.page ?? 1, 1);
    // Everything is listed except the 24 early seed mockups (see isListed).
    let items = (await loadIndex()).filter(isListed);
    if (query.q) {
      const hits = await searchIds(query.q);
      items = items.filter((e) => hits.has(e.id));
    }
    if (query.gallery) items = items.filter((r) => r.gallery === query.gallery);
    if (query.style) items = items.filter((r) => r.style === query.style);
    if (query.category) items = items.filter((r) => r.category === query.category);
    // Live-only is applied before the type counts, so the type chips show how
    // many live templates each type has. liveCount ignores the live-only
    // filter itself, so the filter UI can always show how many exist.
    const liveCount = items.reduce((n, r) => n + (r.built && (!query.siteType || r.siteType === query.siteType) ? 1 : 0), 0);
    if (query.live) items = items.filter((r) => r.built);
    const typeCounts: Record<string, number> = {};
    for (const r of items) if (r.siteType) typeCounts[r.siteType] = (typeCounts[r.siteType] ?? 0) + 1;
    if (query.siteType) items = items.filter((r) => r.siteType === query.siteType);
    if (query.sort === "random") {
      const seed = (query.seed ?? 1) >>> 0;
      const keys = new Map(items.map((r) => [r.id, seededKey(r.id, seed)]));
      items.sort((a, b) => keys.get(a.id)! - keys.get(b.id)!);
    } else if (query.sort === "az") items.sort((a, b) => a.title.localeCompare(b.title, "en"));
    else items.sort(newestFirst); // newest (default)
    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / perPage));
    const start = (page - 1) * perPage;
    return { items: items.slice(start, start + perPage).map(toCardOnly), total, page, perPage, totalPages, typeCounts, liveCount };
  },
  async getBySlug(slug: string) {
    const entry = (await loadIndex()).find((e) => e.slug === slug);
    if (!entry) return null;
    // On Cloudflare each record is its own small file, so one page view
    // does not parse a whole 2 MB shard.
    if (onCloudflare()) return readJson<PromptRecord>(`${DATA_REL}/records/${slug}.json`).catch(() => null);
    return (await loadShard(entry.shard)).find((r) => r.slug === slug) ?? null;
  },
  async screenshotOf(slug: string) {
    const entry = (await loadIndex()).find((e) => e.slug === slug);
    return entry ? origUrl(entry) : null;
  },
  async getCategories() {
    const m = await loadManifest();
    return m.categories;
  },
  async getGalleries() {
    const m = await loadManifest();
    const { GALLERIES } = await import("./prompts");
    return GALLERIES.map((g) => ({ ...g, count: m.countsByGallery[g.key] ?? 0 }));
  },
  async getTotal() {
    const m = await loadManifest();
    return m.total;
  },
};

// The template pages built ahead of time (generateStaticParams in app/templates/[slug]). A built page is
// sent as it is, for a small part of the CPU that drawing it on request takes (the free Workers plan allows
// 10 ms a request). Each one is one more static asset file and a deploy holds 20,000, so it gets the room
// the other files leave: one record per template, and OTHER_ASSETS for previews, thumbnails, scripts and
// pictures. Newest first; any left over are drawn when asked for. scripts/cloudflare-assets.mjs checks the
// real total.
const ASSET_BUDGET = 19_500;
const OTHER_ASSETS = 2_500;

export async function prerenderSlugs(): Promise<string[]> {
  const index = await loadIndex();
  const room = Math.max(0, ASSET_BUDGET - OTHER_ASSETS - index.length);
  return index.filter(isListed).sort(newestFirst).slice(0, room).map((e) => e.slug);
}

// For the cat helper (lib/helper/find.ts): every listed template with the words it can be found
// by (slug, title, category, gallery, site type, style and tags, never the prompt text), so
// the helper can rank by meaning instead of only AND-matching words. Built once per server instance.
export interface HelperEntry {
  card: PromptCardRecord;
  rank: number; // rebuiltRank: higher = a more complete live rebuild
  updatedAt: string;
  words: string[]; // normalised, unique
}
let helperCache: HelperEntry[] | null = null;
export async function helperEntries(): Promise<HelperEntry[]> {
  if (helperCache) return helperCache;
  const { tokens } = await import("./helper/text");
  const visible = (await loadIndex()).filter(isListed);
  const hayById = new Map<string, string>();
  if (onCloudflare()) {
    for (const e of await loadSearchCache()) hayById.set(e.id, e.hay);
  } else {
    for (const r of await loadAll()) {
      hayById.set(r.id, [r.slug, r.title, r.category, r.gallery, r.sourceGallery, r.siteType ?? "", r.style ?? "", ...(r.tags ?? [])].join(" "));
    }
  }
  helperCache = visible.map((e) => ({
    card: toCardOnly(e),
    rank: e.rebuiltRank,
    updatedAt: e.updatedAt,
    words: [...new Set(tokens(hayById.get(e.id) ?? `${e.slug} ${e.title}`))],
  }));
  return helperCache;
}

// The card records of a hand-picked list, in its order (home page hero).
export async function cardsBySlug(slugs: string[]): Promise<PromptCardRecord[]> {
  const by = new Map((await loadIndex()).filter(isListed).map((e) => [e.slug, e]));
  return slugs.flatMap((s) => (by.has(s) ? [toCardOnly(by.get(s)!)] : []));
}

// For the Discord drop notice (lib/discord-bot/drops.ts): every listed template, card fields only.
export async function listedCards(): Promise<{ card: PromptCardRecord; updatedAt: string; rank: number }[]> {
  return (await loadIndex()).filter(isListed).map((e) => ({ card: toCardOnly(e), updatedAt: e.updatedAt, rank: e.rebuiltRank }));
}

// Whether more than one listed template is called this once the tagline is cut (lib/template-seo.ts).
let sharedNames: Set<string> | null = null;
export async function isSharedName(name: string): Promise<boolean> {
  if (!sharedNames) {
    const seen = new Set<string>();
    const shared = new Set<string>();
    for (const e of (await loadIndex()).filter(isListed)) {
      const short = shortName(e.title);
      (seen.has(short) ? shared : seen).add(short);
    }
    sharedNames = shared;
  }
  return sharedNames.has(name);
}

// The list pages per site type (/templates/type/<slug>), biggest type first, each in the catalog's
// filtered order. They give search engines a path of plain links to every template.
export const TYPE_PAGE_SIZE = 30;
export function typeSlug(type: string): string {
  return type.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
export async function browseTypes(): Promise<{ type: string; slug: string; cards: PromptCardRecord[] }[]> {
  const byType = new Map<string, IndexEntry[]>();
  for (const e of (await loadIndex()).filter(isListed).sort(newestFirst)) {
    if (e.siteType) byType.set(e.siteType, [...(byType.get(e.siteType) ?? []), e]);
  }
  return [...byType]
    .sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
    .map(([type, list]) => ({ type, slug: typeSlug(type), cards: list.map(toCardOnly) }));
}

// The templates changed last, whatever their type.
export async function newestCards(count: number): Promise<PromptCardRecord[]> {
  return (await loadIndex())
    .filter(isListed)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.slug.localeCompare(b.slug))
    .slice(0, count)
    .map(toCardOnly);
}

// "More like this" on a template page: three templates of the same type, taken
// 1, 7 and 49 places further on in a fixed mixed-up order (wrapping around).
// Every template is then linked from three others, so a search engine reaches
// the whole catalog by following links, not only the first few of each type.
const RELATED_STEPS = [1, 7, 49];

export async function relatedCards(slug: string): Promise<PromptCardRecord[]> {
  const index = await loadIndex();
  const self = index.find((e) => e.slug === slug);
  if (!self) return [];
  const sameKind = (e: IndexEntry) => (self.siteType ? e.siteType === self.siteType : e.category === self.category);
  const ring = index
    .filter((e) => isListed(e) && sameKind(e))
    .map((e) => ({ e, key: seededKey(e.id, 1) }))
    .sort((a, b) => a.key - b.key)
    .map((x) => x.e);
  const at = ring.findIndex((e) => e.slug === slug);
  const picked: IndexEntry[] = [];
  // The fixed steps first; small groups then fill up with the nearest ones.
  for (const step of [...RELATED_STEPS, ...ring.map((_, i) => i + 1)]) {
    if (picked.length === RELATED_STEPS.length) break;
    const next = ring[(at + step) % ring.length];
    if (next && next.slug !== slug && !picked.includes(next)) picked.push(next);
  }
  return picked.map(toCardOnly);
}

// Whether sites/<gallery>/<slug>/index.html exists (the generated live
// preview served by /api/site-preview). Production reads it from the card
// index, because the detail page's server bundle does not ship sites/.
export async function hasSitePreview(slug: string): Promise<boolean> {
  const entry = (await loadIndex()).find((e) => e.slug === slug);
  if (!entry) return false;
  if (typeof entry.hasSite === "boolean") return entry.hasSite;
  try {
    await fs.access(path.join(process.cwd(), "sites", entry.gallery, entry.slug, "index.html"));
    return true;
  } catch {
    return false;
  }
}

// Default store used by the app today. Swap this single export for Supabase.
export const store: PromptStore = jsonStore;
