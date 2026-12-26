// Runs after `opennextjs-cloudflare build` (npm run cf:build).
// Cloudflare Workers have no file system, so the data files the server reads
// (see lib/files.ts) are copied into the Worker's static assets under /_files/:
//   data/prompts/index.json, cards.generated.json   catalog manifest + card index
//   data/prompts/records/<slug>.json                one file per prompt record
//   data/prompts/search.generated.json              small search index (no prompt text)
//   sites/<gallery>/<slug>/index.html.txt           generated live previews
// Only what a visitor can see is uploaded (a deploy may hold 20,000 asset files):
// live previews of rebuilt templates, since no other template page shows one, and
// card thumbnails of templates without a screenshot of the real site, since a card
// shows that screenshot first. Screenshots of real sites are served by a second Worker
// (data/screenshots.json, scripts/deploy-images.mjs), so none of them is uploaded
// here. The files stay in the repository, so a template that is rebuilt, or loses its
// screenshot, gets its file back on the next build.
// It also writes the _headers file that gives card thumbnails a long cache.
import { existsSync, promises as fs } from "fs";
import path from "path";

const ROOT = process.cwd();
const ASSETS = path.join(ROOT, ".open-next", "assets");
const OUT = path.join(ASSETS, "_files");
if (!existsSync(ASSETS)) {
  console.error("No .open-next/assets folder. Run `opennextjs-cloudflare build` first.");
  process.exit(1);
}
await fs.rm(OUT, { recursive: true, force: true });

const PROMPTS = path.join(ROOT, "data", "prompts");
const outPrompts = path.join(OUT, "data", "prompts");
await fs.mkdir(path.join(outPrompts, "records"), { recursive: true });
await fs.copyFile(path.join(PROMPTS, "index.json"), path.join(outPrompts, "index.json"));
await fs.copyFile(path.join(PROMPTS, "cards.generated.json"), path.join(outPrompts, "cards.generated.json"));

const manifest = JSON.parse(await fs.readFile(path.join(PROMPTS, "index.json"), "utf-8"));
const search = [];
let records = 0;
for (const shard of manifest.shards) {
  const { items } = JSON.parse(await fs.readFile(path.join(PROMPTS, shard), "utf-8"));
  for (const r of items) {
    await fs.writeFile(path.join(outPrompts, "records", `${r.slug}.json`), JSON.stringify(r));
    records++;
    const hay = [r.slug, r.title, r.category, r.gallery, r.sourceGallery, r.siteType ?? "", r.style ?? "", ...(r.tags ?? [])]
      .join(" ")
      .toLowerCase();
    search.push({ id: r.id, hay });
  }
}
await fs.writeFile(path.join(outPrompts, "search.generated.json"), JSON.stringify({ items: search }));

const cards = JSON.parse(await fs.readFile(path.join(PROMPTS, "cards.generated.json"), "utf-8")).items;
const key = (c) => `${c.gallery}/${c.slug}`;
const rebuilt = new Set(cards.filter((c) => c.built).map(key));
const needThumb = new Set(cards.filter((c) => c.shot && !c.orig).map(key));
if (!rebuilt.size) {
  console.error("The card index marks no template as rebuilt: refusing to drop every live preview.");
  process.exit(1);
}

let sites = 0;
const SITES = path.join(ROOT, "sites");
for (const gallery of await fs.readdir(SITES, { withFileTypes: true })) {
  if (!gallery.isDirectory()) continue;
  for (const slug of await fs.readdir(path.join(SITES, gallery.name), { withFileTypes: true })) {
    if (!slug.isDirectory()) continue;
    const src = path.join(SITES, gallery.name, slug.name, "index.html");
    if (!existsSync(src) || !rebuilt.has(`${gallery.name}/${slug.name}`)) continue;
    const dir = path.join(OUT, "sites", gallery.name, slug.name);
    await fs.mkdir(dir, { recursive: true });
    await fs.copyFile(src, path.join(dir, "index.html.txt"));
    sites++;
  }
}

// OpenNext has already copied all of public/ into the assets: take the unused thumbnails out again.
let thumbsSkipped = 0;
const THUMBS = path.join(ASSETS, "thumbs");
if (existsSync(THUMBS)) {
  for (const gallery of await fs.readdir(THUMBS, { withFileTypes: true })) {
    if (!gallery.isDirectory()) continue;
    for (const name of await fs.readdir(path.join(THUMBS, gallery.name))) {
      if (!name.endsWith(".webp") || needThumb.has(`${gallery.name}/${name.slice(0, -".webp".length)}`)) continue;
      await fs.rm(path.join(THUMBS, gallery.name, name));
      thumbsSkipped++;
    }
  }
}

const { host: shotHost } = JSON.parse(await fs.readFile(path.join(ROOT, "data", "screenshots.json"), "utf-8"));
if (shotHost) await fs.rm(path.join(ASSETS, "originals"), { recursive: true, force: true });

await fs.writeFile(
  path.join(ASSETS, "_headers"),
  "/thumbs/*\n  Cache-Control: public, max-age=31536000, immutable\n",
);

let files = 0;
async function count(dir) {
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) await count(path.join(dir, e.name));
    else files++;
  }
}
await count(ASSETS);
// The pages built ahead of time (.open-next/cache) join the assets at deploy time, so they count too.
const built = files;
const CACHE = path.join(ROOT, ".open-next", "cache");
if (existsSync(CACHE)) await count(CACHE);
console.log(
  `cloudflare assets: ${records} records, ${sites} sites, ${thumbsSkipped} unused thumbnails left out, screenshots ${shotHost ? "served by the image Worker" : "included"}, ${files - built} prebuilt pages, ${files} asset files in total (limit 20000)`,
);
if (files > 20000) {
  console.error("Too many static asset files for Cloudflare Workers (20000 per deploy).");
  process.exit(1);
}
