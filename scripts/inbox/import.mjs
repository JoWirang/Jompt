// Inbox import: turns finished prompt files dropped into inbox/<gallery>/<slug>.md
// into catalog records, without anyone organizing them by hand.
//
//   node scripts/inbox/import.mjs --inbox <dir>                  dry run: check everything, write only the report
//   node scripts/inbox/import.mjs --inbox <dir> --apply          also write data/prompts shards, index.json, site-types.json
//   node scripts/inbox/import.mjs --finish <result.json> --inbox <dir>
//                                                                tidy the inbox: delete what was imported, move rejects aside
//
// Options: --report <file> (markdown, default import-report.md), --result <file> (json, default
// import-result.json), --max <n> files per run (default 1500), --today YYYY-MM-DD.
// Format and rules: inbox/README.md and docs/import-pipeline.md.
import { existsSync, lstatSync, promises as fs } from "node:fs";
import path from "node:path";
import {
  GALLERIES, STYLES, AUTHORS, LIMITS, REMOVED_GALLERIES, MOBBIN_REMOVED_MSG, isRemovedHost,
  parseInboxFile, parseList, urlKey, aliasKey, isGalleryHost, validSlug, idForSlug, brandName, workingNotes, siteName,
  checkPrompt, tokenSet, makeExcerpt, guessStyle, classifySiteType, mapSiteTypeText, shardName,
} from "./lib.mjs";

const ROOT = process.cwd();
const DATA = path.join(ROOT, "data", "prompts");
const HERE = path.dirname(new URL(import.meta.url).pathname);
// Each catalog record costs about one Cloudflare static asset (its record file; screenshots are
// served by a second Worker) and the free plan allows 20,000 per deploy. The owner set 10,000 records; the
// build gate (cf:build) is the real check of the asset limit, this stops a runaway batch early.
const MAX_CATALOG = 10000;
const KNOWN_KEYS = new Set(["title", "sourceUrl", "siteType", "category", "style", "tags", "author", "foreignCopy", "differentSite"]);

const argv = process.argv.slice(2);
const opt = (name, def) => {
  const i = argv.indexOf(name);
  return i === -1 ? def : argv[i + 1];
};
const flag = (name) => argv.includes(name);

const inboxDir = path.resolve(opt("--inbox", "inbox"));
const reportFile = path.resolve(opt("--report", "import-report.md"));
const resultFile = path.resolve(opt("--result", "import-result.json"));
const maxFiles = Number(opt("--max", 1500));
const today = opt("--today", new Date().toISOString().slice(0, 10));

const readJson = async (p) => JSON.parse(await fs.readFile(p, "utf-8"));

// ---------------------------------------------------------------------------
// --finish: clean the inbox after the data was pushed.

async function finish() {
  const result = await readJson(path.resolve(opt("--finish")));
  const rm = (p) => fs.rm(p, { force: true });
  for (const f of [...result.accepted, ...result.duplicates]) {
    await rm(path.join(inboxDir, f.path));
    const stem = f.path.replace(/\.md$/, "");
    await rm(path.join(inboxDir, "_rejected", `${stem}.md`));
    await rm(path.join(inboxDir, "_rejected", `${stem}.reasons.txt`));
  }
  for (const f of result.rejected) {
    const dest = path.join(inboxDir, "_rejected", f.path);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    if (existsSync(path.join(inboxDir, f.path))) await fs.rename(path.join(inboxDir, f.path), dest);
    await fs.writeFile(
      dest.replace(/\.md$/, ".reasons.txt"),
      f.reasons.map((r) => `- [${r.code}] ${r.msg}`).join("\n") + "\n",
    );
  }
  for (const f of result.ignored) await rm(path.join(inboxDir, f.path));
  await fs.copyFile(reportFile, path.join(inboxDir, "REPORT.md"));
  console.log(`inbox tidied: ${result.accepted.length} imported, ${result.duplicates.length} duplicates removed, ${result.rejected.length} moved to _rejected`);
}

// ---------------------------------------------------------------------------
// Catalog

async function loadCatalog() {
  const manifest = await readJson(path.join(DATA, "index.json"));
  const records = [];
  const shardOf = new Map();
  for (const shard of manifest.shards) {
    for (const r of (await readJson(path.join(DATA, shard))).items) { records.push(r); shardOf.set(r.slug, shard); }
  }
  const bySlug = new Map(records.map((r) => [r.slug, r]));
  const byKey = new Map();
  for (const r of records) {
    const k = urlKey(r.sourceUrl)?.key;
    if (k && !byKey.has(k)) byKey.set(k, r.slug);
  }
  // Templates merged because they were one real site: every address of that site leads to the one
  // that stayed, and the slugs taken away stay taken (they redirect). An entry without `keep` was
  // removed outright: its addresses are not imported again.
  const mergedFile = path.join(DATA, "..", "merged.json");
  const merged = existsSync(mergedFile) ? await readJson(mergedFile) : [];
  const retired = new Set(merged.map((m) => m.removed));
  const removedKeys = new Set();
  for (const m of merged) {
    for (const u of m.urls) {
      const k = urlKey(u)?.key;
      if (!k) continue;
      if (!m.keep) removedKeys.add(k);
      else if (bySlug.has(m.keep) && !byKey.has(k)) byKey.set(k, m.keep);
    }
  }
  const sitesManifest = path.join(ROOT, "sites", "manifest.json");
  if (existsSync(sitesManifest)) {
    for (const s of (await readJson(sitesManifest)).sites ?? []) {
      for (const a of [s.url, s.display_url, ...(s.aliases ?? [])]) {
        const k = a && aliasKey(a);
        if (k && !byKey.has(k)) byKey.set(k, s.slug);
      }
    }
  }
  const siteTypes = [...new Set(records.map((r) => r.siteType).filter(Boolean))];
  const categoryByType = {};
  for (const t of siteTypes) {
    const counts = {};
    for (const r of records) if (r.siteType === t) counts[r.category] = (counts[r.category] ?? 0) + 1;
    categoryByType[t] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  }
  const model = JSON.parse(await fs.readFile(path.join(HERE, "site-type-model.json"), "utf-8").catch(() => "{}"));
  return { manifest, records, bySlug, byKey, retired, removedKeys, shardOf, siteTypes, categoryByType, model };
}

function documentFrequency(records) {
  const df = new Map();
  for (const r of records) for (const t of tokenSet(r.prompt)) df.set(t, (df.get(t) ?? 0) + 1);
  return df;
}

// ---------------------------------------------------------------------------
// Scan

async function scanInbox() {
  const found = [];
  const ignored = [];
  if (!existsSync(inboxDir)) return { found, ignored };
  for (const g of (await fs.readdir(inboxDir, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
    if (g.name.startsWith("_") || g.name.startsWith(".")) continue;
    if (!g.isDirectory()) {
      if (g.name !== "README.md" && g.name !== "REPORT.md") ignored.push({ path: g.name, reason: "Files must live in inbox/<gallery>/<slug>.md, not in the inbox root." });
      continue;
    }
    for (const f of (await fs.readdir(path.join(inboxDir, g.name), { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
      const rel = `${g.name}/${f.name}`;
      if (f.name.startsWith(".")) continue;
      if (!(g.name in GALLERIES) && !REMOVED_GALLERIES.includes(g.name)) ignored.push({ path: rel, reason: `Unknown gallery folder "${g.name}". Use one of: ${Object.keys(GALLERIES).join(", ")}.` });
      else if (!f.isFile() || lstatSync(path.join(inboxDir, rel)).isSymbolicLink() || !f.name.endsWith(".md")) ignored.push({ path: rel, reason: "Only regular .md files are read." });
      else found.push({ path: rel, gallery: g.name, name: f.name.slice(0, -3) });
    }
  }
  return { found, ignored };
}

// ---------------------------------------------------------------------------
// Main import

async function run() {
  const cat = await loadCatalog();
  const { found, ignored } = await scanInbox();
  const batch = found.slice(0, maxFiles);
  const deferred = found.slice(maxFiles).map((f) => f.path);

  const result = { date: today, accepted: [], duplicates: [], rejected: [], deferred, ignored: ignored.map((i) => ({ path: i.path, reason: i.reason })), warnings: [], lowConfidence: [], renamed: [], replaced: [] };
  const pending = []; // records to add
  const updates = []; // { old, rec } remakes that replace an existing record in place
  const batchKeys = new Map();
  const batchSlugs = new Set();
  let df = null;
  // fictional name (lower case) -> slugs that use it, for the "duplicate-name" warning
  const nameHolders = new Map();
  const nameKey = (t) => brandName(t).toLowerCase();
  const holdName = (t, slug) => nameHolders.set(nameKey(t), (nameHolders.get(nameKey(t)) ?? new Set()).add(slug));
  for (const r of cat.records) if (!String(r.id).startsWith("fp-")) holdName(r.title, r.slug);
  // Names the agents have reserved but not pushed yet: nama-ready/<agent>.txt, "name | slug" lines.
  const reserved = new Map(); // fictional name (lower case) -> [{ file, slug }]
  const readyDir = path.join(inboxDir, "..", "nama-ready");
  if (existsSync(readyDir)) {
    for (const file of (await fs.readdir(readyDir)).filter((n) => n.endsWith(".txt")).sort()) {
      if (!lstatSync(path.join(readyDir, file)).isFile()) continue;
      for (const line of (await fs.readFile(path.join(readyDir, file), "utf-8")).split("\n")) {
        const [name, slug] = line.split("|").map((x) => x.trim());
        if (name && slug) reserved.set(name.toLowerCase(), [...(reserved.get(name.toLowerCase()) ?? []), { file, slug }]);
      }
    }
  }
  // site name -> the sites that carry it, for two domains with one name (brand.com, brand.io)
  const siteHolders = new Map();
  const holdSite = (url, slug) => {
    const host = urlKey(url)?.host;
    if (!host || isGalleryHost(host)) return;
    const { domain, label } = siteName(host);
    siteHolders.set(label, [...(siteHolders.get(label) ?? []), { domain, host, slug, url }]);
  };
  for (const r of cat.records) holdSite(r.sourceUrl, r.slug);

  const reject = (f, reasons) => result.rejected.push({ path: f.path, reasons });

  for (const f of batch) {
    const reasons = [];
    const warnings = [];
    if (REMOVED_GALLERIES.includes(f.gallery)) { reject(f, [{ code: "mobbin-removed", msg: MOBBIN_REMOVED_MSG }]); continue; }
    const full = path.join(inboxDir, f.path);
    const stat = lstatSync(full);
    if (stat.size > LIMITS.maxFileBytes) {
      reject(f, [{ code: "file-too-big", msg: `The file is ${stat.size} bytes; the limit is ${LIMITS.maxFileBytes}.` }]);
      continue;
    }
    const { meta, body, problems } = parseInboxFile(await fs.readFile(full, "utf-8"));
    for (const p of problems) reasons.push({ code: "format", msg: p });
    for (const k of Object.keys(meta)) if (!KNOWN_KEYS.has(k)) warnings.push({ code: "unknown-key", msg: `Unknown header key "${k}" was ignored.` });
    if (!meta.title) reasons.push({ code: "missing-title", msg: "Header key title is missing (the fictional brand name shown as the template's title)." });
    if (!meta.sourceUrl) reasons.push({ code: "missing-source-url", msg: "Header key sourceUrl is missing (the real site this prompt recreates)." });
    if (!validSlug(f.name)) reasons.push({ code: "bad-slug", msg: `File name "${f.name}" is not a valid slug: use 3-60 lowercase letters, digits and single hyphens.` });
    if (reasons.length) { reject(f, reasons); continue; }

    const title = meta.title.replace(/\s+/g, " ").trim();
    if (title.length < 2 || title.length > LIMITS.maxTitle) reasons.push({ code: "bad-title", msg: `Title must be 2-${LIMITS.maxTitle} characters.` });
    else if (/[<>]/.test(title)) reasons.push({ code: "bad-title", msg: "Title must not contain < or >." });
    const src = urlKey(meta.sourceUrl);
    if (!src) reasons.push({ code: "bad-source-url", msg: `sourceUrl "${meta.sourceUrl.slice(0, 100)}" is not a valid http(s) address.` });
    if (src && isRemovedHost(src.host)) reasons.push({ code: "mobbin-removed", msg: MOBBIN_REMOVED_MSG });
    if (src && cat.removedKeys.has(src.key)) reasons.push({ code: "site-removed", msg: `${src.host} was removed from Jompt on purpose, so this file was not imported. Do not submit it again.` });
    if (reasons.length) { reject(f, reasons); continue; }

    // Same site already in the catalog or earlier in this batch: skipped, not an error.
    // A second file for a site that is already in the catalog is a REMAKE: it replaces the old
    // record in place (id, slug and price stay, so URLs and screenshots stay valid). Every template
    // is replaced, rebuilt ones included: their live preview was built from the old prompt, so the
    // record drops it and the page shows the real site (the files in sites/ are left in place).
    // Not replaced: a site twice in this batch, a manifest-only alias, a bare gallery home page
    // (not one real site) and a file whose prompt did not change.
    const inBatch = batchKeys.get(src.key);
    if (inBatch) { result.duplicates.push({ path: f.path, of: inBatch }); continue; }
    let existingSlug = cat.byKey.get(src.key);
    // Same file name and same real-site host but another page of it (the agent moved the address): still a remake.
    if (!existingSlug && cat.bySlug.has(f.name) && urlKey(cat.bySlug.get(f.name).sourceUrl)?.host === src.host) existingSlug = f.name;
    const old = existingSlug ? cat.bySlug.get(existingSlug) : null;
    if (existingSlug && !old) { result.duplicates.push({ path: f.path, of: existingSlug }); continue; }
    if (old && batchSlugs.has(old.slug)) { result.duplicates.push({ path: f.path, of: old.slug }); continue; }
    if (old && isGalleryHost(src.host) && src.key === src.host) { result.duplicates.push({ path: f.path, of: old.slug }); continue; }
    if (old && old.prompt.trim() === body.trim()) { result.duplicates.push({ path: f.path, of: old.slug, note: "same-prompt" }); continue; }

    df ??= documentFrequency(cat.records);
    const checks = checkPrompt({ title, body, srcHost: src.host, df, total: cat.records.length, foreignCopyOk: /^(true|yes|1)$/i.test(meta.foreignCopy ?? "") });
    if (checks.errors.length) { reject(f, checks.errors); continue; }
    warnings.push(...checks.warnings);

    // A new template whose site shares its name with another domain is often the same site twice, so
    // it is held until the agent says the two really differ.
    if (!old && !isGalleryHost(src.host)) {
      const { domain, label } = siteName(src.host);
      const twins = (siteHolders.get(label) ?? []).filter((t) => t.domain !== domain);
      if (twins.length) {
        const list = twins.slice(0, 3).map((t) => `${t.slug} (${t.host})`).join(", ");
        if (!/^(true|yes|1)$/i.test(meta.differentSite ?? "")) {
          reject(f, [{ code: "same-name-other-domain", msg: `${src.host} has the same name as ${list}. If it is the same site, do not add a second template: set sourceUrl to ${twins[0].url} so your file replaces that one. If the sites really differ, add the header line differentSite: yes and push again.` }]);
          continue;
        }
        warnings.push({ code: "same-name-other-domain", msg: `Imported as a different site (differentSite: yes), but the name is shared with ${list}. Check that they are not one site.` });
      }
    }

    if (isGalleryHost(src.host)) warnings.push({ code: "gallery-url", msg: "sourceUrl is a gallery page, not the real site, so no screenshot of the original can be taken." });

    // Slug: unique across the whole catalog (the template URL has no gallery in it).
    let slug = old ? old.slug : f.name;
    const taken = (s) => cat.bySlug.has(s) || cat.retired.has(s) || batchSlugs.has(s) || existsSync(path.join(ROOT, "public", "originals", `${s}.webp`));
    if (!old && taken(slug)) {
      const base = slug;
      for (const cand of [`${base}-${f.gallery}`, ...Array.from({ length: 20 }, (_, i) => `${base}-${i + 2}`)]) {
        if (!taken(cand) && validSlug(cand)) { slug = cand; break; }
      }
      if (taken(slug)) { reject(f, [{ code: "slug-taken", msg: `The slug "${base}" is already used and no free variant was found.` }]); continue; }
      result.renamed.push({ path: f.path, slug });
    }

    if (old) nameHolders.get(nameKey(old.title))?.delete(slug);
    const others = [...(nameHolders.get(nameKey(title)) ?? [])].filter((s) => s !== slug);
    const held = (reserved.get(nameKey(title)) ?? []).filter((x) => x.slug !== slug && x.slug !== f.name);
    const clashes = [
      [others.filter((s) => !batchSlugs.has(s)), (list) => `used in the live catalog by ${list}`],
      [others.filter((s) => batchSlugs.has(s)), (list) => `used in this same import by ${list}`],
      [held.map((x) => `${x.slug} (nama-ready/${x.file})`), (list) => `reserved as ready stock for ${list}`],
    ].filter(([list]) => list.length).map(([list, say]) => say(list.slice(0, 3).join(", ")));
    if (clashes.length) warnings.push({ code: "duplicate-name", msg: `The fictional name "${brandName(title)}" is ${clashes.join("; ")}. Pick an unused one (SINKRON-nama-terpakai.txt).` });
    holdName(title, slug);
    if (!old) holdSite(meta.sourceUrl.trim(), slug);
    const marks = workingNotes(body);
    if (marks.notes || marks.indonesian) warnings.push({ code: "working-notes", msg: "The prompt still has working notes or Indonesian text. It is published as it is, so remake it without them." });

    // Classification: header values win when valid, else the keyword model.
    let siteType = cat.siteTypes.find((t) => t.toLowerCase() === (meta.siteType ?? "").toLowerCase());
    if (meta.siteType && !siteType) {
      const mapped = mapSiteTypeText(meta.siteType, cat.siteTypes);
      if (mapped) siteType = mapped;
      warnings.push({ code: "unknown-site-type", msg: `siteType "${meta.siteType}" is not one of: ${cat.siteTypes.join(", ")}. ${mapped ? `It was mapped to "${mapped}".` : "It was guessed instead."}` });
    }
    if (!siteType) {
      const guess = classifySiteType({ ...cat.model, types: cat.model.types ?? cat.siteTypes }, { title, host: src.host, body, gallery: f.gallery });
      siteType = guess.type;
      if (guess.confidence < 0.35) result.lowConfidence.push({ slug, siteType, confidence: Number(guess.confidence.toFixed(2)) });
    }
    const category = cat.manifest.categories.find((c) => c.toLowerCase() === (meta.category ?? "").toLowerCase()) ?? cat.categoryByType[siteType] ?? "Landing Pages";
    const style = STYLES.find((s) => s.toLowerCase() === (meta.style ?? "").toLowerCase()) ?? guessStyle(body);
    const author = AUTHORS.includes((meta.author ?? "").toLowerCase()) ? meta.author.toLowerCase() : "agot";
    const extraTags = parseList((meta.tags ?? "").toLowerCase()).map((t) => t.replace(/[^a-z0-9 -]/g, "").trim().replace(/\s+/g, "-")).filter((t) => t.length > 1 && t.length <= 30);
    const catSlug = category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const tags = [...new Set([f.gallery, catSlug, ...extraTags])].slice(0, 8);

    batchSlugs.add(slug);
    batchKeys.set(src.key, slug);
    if (old) {
      // Remake: take the new text and labels, keep what identifies and prices the old record.
      const catSlugOld = category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const keepTags = [...new Set([old.gallery, catSlugOld, ...extraTags])].slice(0, 8);
      const rec = {
        ...old, title, author, category, siteType, tags: keepTags, style, sourceUrl: meta.sourceUrl.trim(),
        promptExcerpt: makeExcerpt(body), prompt: body, sanitised: true, updatedAt: today,
        preview: null, previewSite: null,
      };
      const hadPreview = old.rebuiltRank != null;
      delete rec.rebuiltRank;
      const urlChanged = urlKey(old.sourceUrl)?.key !== src.key;
      updates.push({ old, rec, urlChanged });
      result.accepted.push({ path: f.path, slug, id: old.id, gallery: old.gallery, siteType, replaced: true });
      result.replaced.push({ path: f.path, slug, oldTitle: old.title, title, urlChanged, previewDropped: hadPreview });
      for (const w of warnings) result.warnings.push({ slug, ...w });
      continue;
    }
    pending.push({
      id: idForSlug(slug), slug, title, author, gallery: f.gallery, category, siteType, tags, style,
      priceIDR: null, sourceUrl: meta.sourceUrl.trim(), sourceGallery: GALLERIES[f.gallery],
      preview: null, promptExcerpt: makeExcerpt(body), prompt: body, previewSite: null,
      sanitised: true, updatedAt: today,
    });
    result.accepted.push({ path: f.path, slug, id: idForSlug(slug), gallery: f.gallery, siteType });
    for (const w of warnings) result.warnings.push({ slug, ...w });
  }

  if (cat.records.length + pending.length > MAX_CATALOG) {
    throw new Error(`Importing ${pending.length} would take the catalog to ${cat.records.length + pending.length} records; the Cloudflare free plan asset budget allows ${MAX_CATALOG}.`);
  }
  if (flag("--apply") && updates.length) await writeUpdates(cat, updates);
  if (flag("--apply") && pending.length) await writeData(cat, pending);

  result.catalogBefore = cat.records.length;
  result.catalogAfter = cat.records.length + (flag("--apply") ? pending.length : 0);
  await fs.writeFile(resultFile, JSON.stringify(result, null, 2));
  await fs.writeFile(reportFile, renderReport(result, flag("--apply")));
  const s = result;
  console.log(`inbox: ${found.length} files -> ${s.accepted.length} (${s.replaced.length} replacing old templates) ${flag("--apply") ? "imported" : "would import"}, ${s.duplicates.length} duplicates, ${s.rejected.length} rejected, ${s.deferred.length} deferred, ${s.ignored.length} ignored`);
}

// ---------------------------------------------------------------------------
// Writing data/

async function writeUpdates(cat, updates) {
  const byShard = new Map();
  for (const u of updates) {
    const sh = cat.shardOf.get(u.old.slug);
    byShard.set(sh, [...(byShard.get(sh) ?? []), u]);
  }
  for (const [sh, list] of byShard) {
    const shard = await readJson(path.join(DATA, sh));
    for (const u of list) shard.items[shard.items.findIndex((r) => r.slug === u.old.slug)] = u.rec;
    await fs.writeFile(path.join(DATA, sh), JSON.stringify({ ...shard, count: shard.items.length }));
  }
  const typesFile = path.join(ROOT, "data", "site-types.json");
  if (existsSync(typesFile)) {
    const types = await readJson(typesFile);
    for (const u of updates) types[u.rec.id] = u.rec.siteType;
    await fs.writeFile(typesFile, "{\n" + Object.entries(types).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n") + "\n}");
  }
  // A new real-site address needs a new screenshot: forget the old one so capture-originals takes it again.
  for (const u of updates.filter((x) => x.urlChanged)) {
    await fs.rm(path.join(ROOT, "public", "originals", `${u.rec.slug}.webp`), { force: true });
    for (const f of ["original-status.json", "original-failures.json"]) {
      const p = path.join(ROOT, "data", f);
      if (!existsSync(p)) continue;
      const j = await readJson(p);
      if (u.rec.slug in j) { delete j[u.rec.slug]; await fs.writeFile(p, JSON.stringify(j)); }
    }
  }
}

async function writeData(cat, pending) {
  const { manifest } = cat;
  const perShardMax = manifest.perShardMax ?? 100;
  const byGallery = new Map();
  for (const r of pending) byGallery.set(r.gallery, [...(byGallery.get(r.gallery) ?? []), r]);

  for (const [gallery, items] of byGallery) {
    // The gallery's last shard first (if it has room), then new ones.
    const nums = manifest.shards
      .map((s) => new RegExp(`^shards/${gallery}(?:-(\\d+))?\\.json$`).exec(s))
      .filter(Boolean)
      .map((m) => (m[1] ? Number(m[1]) : 1));
    let n = nums.length ? Math.max(...nums) : 1;
    let name = shardName(gallery, n);
    let shard = nums.length ? await readJson(path.join(DATA, name)) : { gallery, count: 0, items: [] };
    if (!nums.length) manifest.shards.push(name);
    for (const rec of items) {
      if (shard.items.length >= perShardMax) {
        await fs.writeFile(path.join(DATA, name), JSON.stringify({ ...shard, count: shard.items.length }));
        n++;
        name = shardName(gallery, n);
        shard = { gallery, count: 0, items: [] };
        manifest.shards.push(name);
      }
      shard.items.push(rec);
    }
    await fs.writeFile(path.join(DATA, name), JSON.stringify({ ...shard, count: shard.items.length }));
    manifest.countsByGallery[gallery] = (manifest.countsByGallery[gallery] ?? 0) + items.length;
  }
  manifest.total += pending.length;
  await fs.writeFile(path.join(DATA, "index.json"), JSON.stringify(manifest, null, 2));

  // data/site-types.json: one "id": "type" per line, no trailing newline (the existing layout).
  const typesFile = path.join(ROOT, "data", "site-types.json");
  const types = existsSync(typesFile) ? await readJson(typesFile) : {};
  for (const r of pending) types[r.id] = r.siteType;
  await fs.writeFile(typesFile, "{\n" + Object.entries(types).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(",\n") + "\n}");
}

// ---------------------------------------------------------------------------
// Report (markdown). Text from the files is shown as inline code, so it cannot ping anyone.

const code = (s) => "`" + String(s).replace(/`/g, "'").replace(/\n/g, " ").slice(0, 160) + "`";

function renderReport(r, applied) {
  const L = [];
  L.push(`# Inbox import report (${r.date})`, "");
  L.push(`- ${applied ? "Imported" : "Would import"}: **${r.accepted.length}**`);
  L.push(`- Replaced (remakes that overwrote the old template of the same site): **${r.replaced.length}**`);
  L.push(`- Duplicates (already in the catalog or twice in the inbox, removed): **${r.duplicates.length}**`);
  L.push(`- Rejected (fix and push again, see below): **${r.rejected.length}**`);
  if (r.deferred.length) L.push(`- Left for the next run (run size limit): **${r.deferred.length}**`);
  if (r.ignored.length) L.push(`- Ignored files: **${r.ignored.length}**`);
  if (r.catalogBefore != null) L.push(`- Catalog size: ${r.catalogBefore} -> ${r.catalogAfter}`);
  L.push("");
  const byGallery = {};
  for (const a of r.accepted) byGallery[a.gallery] = (byGallery[a.gallery] ?? 0) + 1;
  if (r.accepted.length) L.push("Imported per gallery: " + Object.entries(byGallery).map(([g, n]) => `${g} ${n}`).join(", "), "");
  if (r.rejected.length) {
    L.push("## Rejected", "", "Each file was moved to `inbox/_rejected/<gallery>/<slug>.md` with a `.reasons.txt` next to it. Fix it and push it to `inbox/<gallery>/<slug>.md` again.", "");
    for (const f of r.rejected) {
      L.push(`- ${code(f.path)}`);
      for (const x of f.reasons) L.push(`  - \`${x.code}\`: ${x.msg.replace(/[`@]/g, "'")}`);
    }
    L.push("");
  }
  if (r.replaced.length) {
    L.push("## Replaced (remake of a site already in the catalog)", "", "Same slug, id and address; text, title, tags and labels were replaced.", "");
    for (const d of r.replaced.slice(0, 200)) L.push(`- ${code(d.slug)}: ${code(d.oldTitle)} -> ${code(d.title)}${d.urlChanged ? " (new real-site address, screenshot will be retaken)" : ""}${d.previewDropped ? " (old live preview removed, the page shows the original site)" : ""}`);
    L.push("");
  }
  if (r.duplicates.length) {
    L.push("## Duplicates", "");
    for (const d of r.duplicates.slice(0, 200)) L.push(`- ${code(d.path)} is the same site as ${code(d.of)}`);
    if (r.duplicates.length > 200) L.push(`- ... and ${r.duplicates.length - 200} more`);
    L.push("");
  }
  if (r.renamed.length) {
    L.push("## Slug already taken, renamed", "");
    for (const d of r.renamed) L.push(`- ${code(d.path)} -> ${code(d.slug)}`);
    L.push("");
  }
  if (r.lowConfidence.length) {
    L.push("## Site type was guessed with low confidence", "", "Add `siteType:` to the header to set it yourself.", "");
    for (const d of r.lowConfidence.slice(0, 100)) L.push(`- ${code(d.slug)} -> ${d.siteType}`);
    L.push("");
  }
  if (r.warnings.length) {
    L.push("## Warnings (imported anyway)", "");
    for (const w of r.warnings.slice(0, 200)) L.push(`- ${code(w.slug)} \`${w.code}\`: ${w.msg.replace(/[`@]/g, "'")}`);
    if (r.warnings.length > 200) L.push(`- ... and ${r.warnings.length - 200} more`);
    L.push("");
  }
  if (r.ignored.length) {
    L.push("## Ignored", "");
    for (const i of r.ignored.slice(0, 100)) L.push(`- ${code(i.path)}: ${i.reason.replace(/[`@]/g, "'")}`);
    L.push("");
  }
  return L.join("\n");
}

if (flag("--finish")) await finish();
else await run();
