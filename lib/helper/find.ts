// Ranks templates for a sentence typed to the cat helper. Server side only (it reads the
// catalog). It reads the sentence with parseQuery (site type, style, category, gallery,
// brand words, typos) and scores every listed template. No AI, no external calls.
import "server-only";
import { helperEntries, type HelperEntry } from "@/lib/store";
import { closeEnough, stem } from "./text";
import { parseQuery, type Parsed } from "./facets";
import { isHelperWord } from "./intent";
import type { HelperCard, HelperFound } from "./types";

export function toHelperCard(e: HelperEntry): HelperCard {
  const c = e.card;
  return {
    slug: c.slug,
    title: c.title,
    siteType: c.siteType,
    style: c.style,
    gallery: c.gallery,
    built: c.built,
    img: c.orig ?? c.shot ?? null,
    host: c.host,
  };
}

// Style words are not equally useful: nearly half the catalog is "Modern", so asking for it
// narrows little; "Retro" or "Minimal" narrow a lot.
const STYLE_WEIGHT: Record<string, number> = { Modern: 2, Bold: 4, Dark: 4, Minimal: 5, Retro: 5, Light: 3 };

let vocab: Map<string, number> | null = null;
async function vocabulary(entries: HelperEntry[]): Promise<Map<string, number>> {
  if (vocab) return vocab;
  const m = new Map<string, number>();
  for (const e of entries) for (const w of e.words) if (w.length >= 3) m.set(w, (m.get(w) ?? 0) + 1);
  vocab = m;
  return m;
}

// A word the catalog has never seen: the closest known word within the typo budget, if there is
// exactly one clear winner. ("adker" -> "adcker")
function nearestKnown(word: string, known: Map<string, number>): string | null {
  if (word.length < 5) return null;
  let best: string | null = null;
  let bestScore = -1;
  let tie = false;
  for (const [w, df] of known) {
    if (Math.abs(w.length - word.length) > 2 || !closeEnough(word, w)) continue;
    if (df > bestScore) {
      best = w;
      bestScore = df;
      tie = false;
    } else if (df === bestScore) tie = true;
  }
  return tie ? null : best;
}

function wordScore(e: HelperEntry, w: string): number {
  if (e.words.includes(w)) return 6;
  const sw = stem(w);
  let best = 0;
  for (const t of e.words) {
    if (stem(t) === sw) return 6;
    if (w.length >= 4 && t.startsWith(w)) best = Math.max(best, 3);
    else if (t.length >= 4 && w.startsWith(t)) best = Math.max(best, 2);
  }
  return best;
}

function hrefFor(p: Parsed): { href: string | null; filter: (e: HelperEntry) => boolean; countable: boolean } {
  const sp = new URLSearchParams();
  const type = p.types[0];
  const style = p.styles[0];
  const gallery = p.galleries[0];
  if (type) sp.set("type", type);
  if (style) sp.set("style", style);
  if (gallery) sp.set("gallery", gallery);
  if (p.live) sp.set("live", "1");
  const facetOnly = sp.size > 0;
  if (!facetOnly && p.words.length) sp.set("q", p.words.join(" "));
  const href = sp.size ? `/templates?${sp}` : null;
  return {
    href,
    countable: facetOnly,
    filter: (e) =>
      (!type || e.card.siteType === type) &&
      (!style || e.card.style === style) &&
      (!gallery || e.card.gallery === gallery) &&
      (!p.live || e.card.built),
  };
}

export async function findTemplates(text: string, opts: { limit?: number; offset?: number } = {}): Promise<HelperFound> {
  const limit = Math.min(Math.max(opts.limit ?? 5, 1), 8);
  const offset = Math.max(opts.offset ?? 0, 0);
  const entries = await helperEntries();
  const known = await vocabulary(entries);
  // A word the catalog itself uses (a brand name) is never "completed" into something else.
  const parsed = parseQuery(text, { isWord: (w) => known.has(w) || isHelperWord(w) });

  // Brand words the catalog does not know: try a typo-corrected spelling.
  const words: string[] = [];
  for (const w of parsed.words) {
    if (known.has(w) || [...known.keys()].some((k) => k.startsWith(w) && w.length >= 4)) {
      words.push(w);
      continue;
    }
    const near = nearestKnown(w, known);
    if (near) {
      words.push(near);
      parsed.fixed.push({ from: w, to: near });
    }
  }
  parsed.words = words;

  const hasFacet = parsed.types.length + parsed.styles.length + parsed.categories.length + parsed.galleries.length > 0;
  const types = new Set(parsed.types);

  const nothingElse = !hasFacet && parsed.words.length === 0;
  const score = (e: HelperEntry, useGallery: boolean): number => {
    const c = e.card;
    if (types.size && !(c.siteType && types.has(c.siteType))) return 0;
    const galleryOn = useGallery && parsed.galleries.length > 0;
    if (galleryOn && !parsed.galleries.includes(c.gallery)) return 0;
    let s = 0;
    if (types.size) s += c.siteType === parsed.types[0] ? 10 : 6;
    for (const st of parsed.styles) if (c.style === st) s += STYLE_WEIGHT[st] ?? 3;
    // Category is a looser label than site type, so it only nudges.
    if (parsed.categories.includes(c.category)) s += 3;
    let w = 0;
    for (const word of parsed.words) w += wordScore(e, word);
    for (const hint of parsed.hints) if (wordScore(e, hint) >= 6) s += 3;
    // Brand words on their own must match; next to a site type they only rank.
    if (!hasFacet && parsed.words.length && w === 0) return 0;
    s += w;
    if (galleryOn) s += 1;
    // "live previews" with nothing else: every live template qualifies.
    if (s === 0 && nothingElse && parsed.live && c.built) s = 1;
    if (s === 0) return 0;
    if (c.built) s += parsed.live ? 8 : 1.5;
    return s + Math.min(e.rank, 100) / 1000;
  };

  let scored: { e: HelperEntry; s: number }[] = [];
  for (const useGallery of [true, false]) {
    scored = [];
    for (const e of entries) {
      const s = score(e, useGallery);
      if (s > 0) scored.push({ e, s });
    }
    if (scored.length > 0 || !parsed.galleries.length) break;
    parsed.galleries = []; // that gallery has nothing for this search: say so by dropping it
  }
  // "Fits" = also meets every style, category, brand word and live-preview wish, not only the site type.
  const fits = (e: HelperEntry): boolean =>
    (!parsed.styles.length || parsed.styles.includes(e.card.style)) &&
    (!parsed.categories.length || parsed.categories.includes(e.card.category)) &&
    (!parsed.words.length || parsed.words.some((w) => wordScore(e, w) > 0)) &&
    (!parsed.live || e.card.built);
  const withFit = scored.map((x) => ({ ...x, fit: fits(x.e) }));
  withFit.sort(
    (a, b) =>
      Number(b.fit) - Number(a.fit) ||
      b.s - a.s ||
      b.e.rank - a.e.rank ||
      b.e.updatedAt.localeCompare(a.e.updatedAt) ||
      a.e.card.id.localeCompare(b.e.card.id),
  );

  const link = hrefFor(parsed);
  const hrefTotal = link.countable ? entries.filter(link.filter).length : null;
  return {
    items: withFit.slice(offset, offset + limit).map((x) => toHelperCard(x.e)),
    total: withFit.length,
    fit: withFit.reduce((n, x) => n + (x.fit ? 1 : 0), 0),
    offset,
    understood: parsed,
    href: link.href,
    hrefTotal,
    liveInTotal: withFit.reduce((n, x) => n + (x.e.card.built ? 1 : 0), 0),
  };
}
