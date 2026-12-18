/**
 * Import prompt.md files (format Agot/Tole) into sharded JSON.
 *
 * Usage:
 *   npm run import-prompts -- <folder-with-prompt.md> [gallery]
 *   npm run import-prompts -- ./inbox-prompts awwwards
 *
 * - Reads all **\/prompt.md recursively.
 * - Takes metadata from the header comment (name, source/gallery, live URL, tech).
 * - Dedupes by slug (already in data/prompts: skipped, reported).
 * - Writes to data/prompts/shards/<gallery>.json, max 100 records/shard
 *   (overflow shard: <gallery>-2.json, etc. — and registered in index.json).
 * - NEVER overwrites preview files in public/previews/.
 * - After running, check: npm run build && open /templates.
 */
import { promises as fs } from "fs";
import path from "path";

const ROOT = path.join(process.cwd(), "data", "prompts");
const MAX_PER_SHARD = 100;

interface Rec {
  id: string; slug: string; title: string; author: "moy" | "agot" | "tole";
  gallery: string; category: string; tags: string[]; style: string;
  priceIDR: number | null; sourceUrl: string; sourceGallery: string;
  preview: string | null; promptExcerpt: string; prompt: string;
  previewSite: null; sanitised: boolean; updatedAt: string;
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "untitled";
}

async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p));
    else if (e.name === "prompt.md") out.push(p);
  }
  return out;
}

function parsePromptMd(text: string, file: string): Omit<Rec, "id"> | null {
  const title = (text.match(/^#\s+(.+)$/m)?.[1] ?? path.basename(path.dirname(file))).trim();
  const gallery = (text.match(/galeri[:\s]+([A-Za-z]+)/i)?.[1] ?? "awwwards").toLowerCase();
  const sourceUrl = text.match(/https?:\/\/[^\s)"]+/)?.[0] ?? "";
  // FULL prompt text goes in `prompt` — never truncate it. The excerpt is a
  // short 1–2 line summary taken from the GENERATION PROMPT section when the
  // file has one, else the first 600 chars of the file.
  const genIdx = text.search(/GENERATION PROMPT/i);
  const genText = genIdx >= 0 ? text.slice(genIdx) : text;
  const excerpt = genText.replace(/[#*`>|]/g, " ").replace(/\s+/g, " ").trim().slice(0, 400);
  const author: Rec["author"] = /agot/i.test(file) ? "agot" : /tole/i.test(file) ? "tole" : "moy";
  const slug = slugify(title);
  return {
    slug, title, author, gallery,
    category: "Landing Pages", tags: [gallery], style: "Modern", priceIDR: null,
    sourceUrl, sourceGallery: gallery, preview: null, promptExcerpt: excerpt,
    prompt: text, previewSite: null,
    sanitised: slug === "adcker" ? false : true,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
}

async function main() {
  const [folder, galleryArg] = process.argv.slice(2);
  if (!folder) { console.error("Usage: npm run import-prompts -- <folder> [gallery]"); process.exit(1); }
  const manifest = JSON.parse(await fs.readFile(path.join(ROOT, "index.json"), "utf-8"));
  const existing = new Set<string>();
  for (const shard of manifest.shards as string[]) {
    const data = JSON.parse(await fs.readFile(path.join(ROOT, shard), "utf-8"));
    for (const item of data.items as Rec[]) existing.add(item.slug);
  }
  const files = await walk(path.resolve(folder));
  let added = 0, skipped = 0;
  const byGallery = new Map<string, Rec[]>();
  for (const file of files) {
    const text = await fs.readFile(file, "utf-8");
    const parsed = parsePromptMd(text, file);
    if (!parsed) { skipped++; continue; }
    if (galleryArg) { parsed.gallery = galleryArg.toLowerCase(); parsed.sourceGallery = galleryArg; }
    if (existing.has(parsed.slug)) { skipped++; continue; }
    const rec: Rec = { ...parsed, id: `fp-${Date.now()}-${added}` };
    byGallery.set(rec.gallery, [...(byGallery.get(rec.gallery) ?? []), rec]);
    existing.add(rec.slug);
    added++;
  }
  for (const [gallery, items] of byGallery) {
    // fill the existing shard first, then a new one when full
    let shardNo = 1;
    let shardPath = path.join(ROOT, "shards", `${gallery}.json`);
    let shard = JSON.parse(await fs.readFile(shardPath, "utf-8").catch(() => JSON.stringify({ gallery, count: 0, items: [] })));
    for (const item of items) {
      if (shard.items.length >= MAX_PER_SHARD) {
        await fs.writeFile(shardPath, JSON.stringify({ ...shard, count: shard.items.length }, null, 2));
        shardNo++;
        shardPath = path.join(ROOT, "shards", `${gallery}-${shardNo}.json`);
        shard = { gallery, count: 0, items: [] };
        manifest.shards.push(`shards/${gallery}-${shardNo}.json`);
      }
      shard.items.push(item);
    }
    await fs.writeFile(shardPath, JSON.stringify({ ...shard, count: shard.items.length }, null, 2));
    manifest.countsByGallery[gallery] = (manifest.countsByGallery[gallery] ?? 0) + items.length;
  }
  manifest.total += added;
  await fs.writeFile(path.join(ROOT, "index.json"), JSON.stringify(manifest, null, 2));
  console.log(`Import done: ${added} added, ${skipped} skipped (duplicate/parse failed). Total now: ${manifest.total}.`);
  console.log("Previews NOT touched — add files to public/previews/ or Supabase Storage, then fill the preview field in the JSON.");
}
main().catch((e) => { console.error(e); process.exit(1); });
