// Builds data/prompts/cards.generated.json: one small entry per prompt
// (card fields + sort/filter fields + which shard holds the full record).
// Runs automatically before `next build` (npm "prebuild"), so the server
// can list and page the catalog without parsing ~50 MB of prompt shards,
// and can open a single shard to serve one record. hasSite records whether
// sites/<gallery>/<slug>/index.html exists, so detail pages do not need the
// sites/ folder in their server bundle. Generated, not committed.
import { createHash } from "crypto";
import { existsSync, readFileSync, promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data", "prompts");
const OUT = path.join(DATA_DIR, "cards.generated.json");

function thumb(site, title) {
  if (!site) return null;
  const first = site.sections?.[0];
  return {
    brand: site.brand,
    palette: site.palette,
    nav: (site.nav ?? []).slice(0, 3),
    heading: first && "title" in first ? first.title : title,
  };
}

// Card thumbnail image (public/thumbs/<gallery>/<slug>.webp, made by
// scripts/generate-thumbs.mjs), used only while it still matches the site's
// current index.html. ?v=<hash> lets browsers cache it for good.
const THUMBS = path.join(process.cwd(), "public", "thumbs");
const shots = existsSync(path.join(THUMBS, "manifest.json"))
  ? JSON.parse(readFileSync(path.join(THUMBS, "manifest.json"), "utf-8"))
  : {};
function shotFor(gallery, slug) {
  const key = `${gallery}/${slug}`;
  const html = path.join(process.cwd(), "sites", key, "index.html");
  if (!shots[key] || !existsSync(html) || !existsSync(path.join(THUMBS, `${key}.webp`))) return null;
  const hash = createHash("sha1").update(readFileSync(html)).digest("hex").slice(0, 12);
  return hash === shots[key] ? `/thumbs/${key}.webp?v=${hash}` : null;
}

// Real-site host (null when the source URL is only a gallery page).
const GALLERY_HOSTS = ["awwwards.com", "godly.website", "land-book.com", "lapa.ninja", "siteinspire.com", "onepagelove.com", "cssdesignawards.com", "mobbin.com"];
function realHost(url) {
  try {
    const u = new URL(url);
    if (!/^https?:$/.test(u.protocol)) return null;
    const host = u.hostname.replace(/^www\./, "");
    return GALLERY_HOSTS.some((g) => host === g || host.endsWith("." + g)) ? null : host;
  } catch {
    return null;
  }
}
// Screenshot of the real site. When the image Worker serves them (data/screenshots.json) the index keeps only
// the file's version, which lib/store.ts turns into the address: shorter, and a retaken picture gets a new one.
const { host: shotHost } = JSON.parse(readFileSync(path.join(process.cwd(), "data", "screenshots.json"), "utf-8"));
function origFor(slug) {
  const file = path.join(process.cwd(), "public", "originals", `${slug}.webp`);
  if (!existsSync(file)) return null;
  return shotHost ? createHash("md5").update(readFileSync(file)).digest("hex").slice(0, 8) : `/originals/${slug}.webp`;
}

const manifest = JSON.parse(await fs.readFile(path.join(DATA_DIR, "index.json"), "utf-8"));
const items = [];
for (const shard of manifest.shards) {
  const parsed = JSON.parse(await fs.readFile(path.join(DATA_DIR, shard), "utf-8"));
  for (const r of parsed.items) {
    items.push({
      id: r.id,
      slug: r.slug,
      title: r.title,
      gallery: r.gallery,
      category: r.category,
      siteType: r.siteType ?? null,
      style: r.style,
      sourceGallery: r.sourceGallery,
      preview: r.preview ?? null,
      // Only rebuilt templates draw the mini thumbnail; the rest show a screenshot (keeps the index small).
      thumb: r.slug === "adcker" || r.rebuiltRank != null ? thumb(r.previewSite, r.title) : null,
      // Only bespoke rebuilds get a generated-site screenshot; the rest use the real site's.
      shot: r.slug === "adcker" || r.rebuiltRank != null ? shotFor(r.gallery, r.slug) : null,
      built: r.slug === "adcker" || r.rebuiltRank != null,
      orig: origFor(r.slug),
      host: realHost(r.sourceUrl),
      rebuiltRank: r.rebuiltRank ?? 0,
      updatedAt: r.updatedAt,
      shard,
      hasSite: existsSync(path.join(process.cwd(), "sites", r.gallery, r.slug, "index.html")),
    });
  }
}
await fs.writeFile(OUT, JSON.stringify({ total: items.length, items }));
const kb = Math.round((await fs.stat(OUT)).size / 1024);
console.log(`card index: ${items.length} prompts, ${items.filter((i) => i.shot).length} thumbnails, ${kb} KB -> ${path.relative(process.cwd(), OUT)}`);
