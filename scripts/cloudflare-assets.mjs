// Runs after `opennextjs-cloudflare build` (npm run cf:build).
// Cloudflare Workers have no file system, so the data files the server reads
// (see lib/files.ts) are copied into the Worker's static assets under /_files/:
//   data/prompts/index.json, cards.generated.json   catalog manifest + card index
//   data/prompts/records/<slug>.json                one file per prompt record
//   data/prompts/search.generated.json              small search index (no prompt text)
//   sites/<gallery>/<slug>/index.html.txt           generated live previews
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

let sites = 0;
const SITES = path.join(ROOT, "sites");
for (const gallery of await fs.readdir(SITES, { withFileTypes: true })) {
  if (!gallery.isDirectory()) continue;
  for (const slug of await fs.readdir(path.join(SITES, gallery.name), { withFileTypes: true })) {
    if (!slug.isDirectory()) continue;
    const src = path.join(SITES, gallery.name, slug.name, "index.html");
    if (!existsSync(src)) continue;
    const dir = path.join(OUT, "sites", gallery.name, slug.name);
    await fs.mkdir(dir, { recursive: true });
    await fs.copyFile(src, path.join(dir, "index.html.txt"));
    sites++;
  }
}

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
console.log(`cloudflare assets: ${records} records, ${sites} sites, ${files} asset files in total (limit 20000)`);
if (files > 20000) {
  console.error("Too many static asset files for Cloudflare Workers (20000 per deploy).");
  process.exit(1);
}
