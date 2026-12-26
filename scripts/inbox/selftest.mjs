// Self-test for the inbox pipeline: `npm run inbox:test`.
// Builds a tiny throw-away catalog in a temp folder, drops sample files into a temp inbox and
// runs scripts/inbox/import.mjs against them, then checks what was imported, skipped and rejected.
//   node scripts/inbox/selftest.mjs             the checks
//   node scripts/inbox/selftest.mjs --catalog   also run the prompt checks over the real catalog (information only)
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { GALLERIES, checkPrompt, tokenSet, parseInboxFile, parseList, mapSiteTypeText } from "./lib.mjs";

const HERE = path.dirname(new URL(import.meta.url).pathname);
const SCRIPT = path.join(HERE, "import.mjs");
let passed = 0;
const ok = (name, fn) => {
  try { fn(); passed++; console.log(`  ok  ${name}`); } catch (e) { console.error(`  FAIL ${name}\n${e.message}`); process.exitCode = 1; }
};

// --- fixtures -------------------------------------------------------------

function goodPrompt(brand, extra = "") {
  const para = [
    "The page is a single column with a large headline and a short line of text for the visitor.",
    "Each section has a title and a grid of cards, and every card shows an image with a small label.",
    "The header stays at the top of the page and the menu opens as a full screen panel when it is pressed.",
    "Buttons are rounded, use the accent colour and grow a little when the pointer is over them.",
    "On a phone the grid becomes one column and the spacing between the sections is reduced.",
  ];
  const sections = ["Hero", "Collections", "Story", "Journal", "Contact"].map((name, i) =>
    `## Section ${i + 1}: ${name}\n\n${para.join(" ")} The ${name.toLowerCase()} block is used for ${brand} and keeps the same rhythm as the rest of the page. ${extra}\n`,
  );
  return [
    `# ${brand} - 1:1 Replica Prompt`, "",
    "## Role", "", "You are a front-end developer who builds calm, editorial sites with a strong grid.", "",
    "## Goal", "", `Rebuild ${brand}, a fictional studio, as one index.html with a header, five sections and a footer.`, "",
    "## Palette", "", "Cream #F7F4EF, ink #1A1A1A, accent #C2410C and a soft grey #E5E1DA are used across the whole page.", "",
    ...sections,
  ].join("\n");
}

const header = (o) => "---\n" + Object.entries(o).map(([k, v]) => `${k}: ${v}`).join("\n") + "\n---\n";
const file = (o, body) => header(o) + body + "\n";

function makeRoot() {
  const root = mkdtempSync(path.join(tmpdir(), "inbox-test-"));
  mkdirSync(path.join(root, "data", "prompts", "shards"), { recursive: true });
  mkdirSync(path.join(root, "sites"), { recursive: true });
  const existing = (slug, url, extra = {}) => ({
    id: `dps-${slug}`, slug, title: `Existing ${slug}`, author: "tole", gallery: "awwwards", category: "Landing Pages",
    siteType: "Tech & SaaS", tags: ["awwwards"], style: "Modern", priceIDR: null, sourceUrl: url, sourceGallery: "Awwwards",
    preview: null, promptExcerpt: "x", prompt: goodPrompt("Existing Brand"), previewSite: null, sanitised: true, updatedAt: "2026-12-01", ...extra,
  });
  const items = [existing("already-here", "https://www.alreadyhere.com/", { price: 0, priceIDR: 25000 }), existing("taken-slug", "https://taken.example.org/"),
    existing("built-one", "https://builtsite.example.com/", { previewSite: { kind: "generic" }, rebuiltRank: 3 }),
    existing("moved-one", "https://movedsite.example.com/old-page"),
    existing("same-prompt", "https://sameprompt.example.com/", { prompt: goodPrompt("Same Brand") })];
  writeFileSync(path.join(root, "data", "prompts", "shards", "awwwards.json"), JSON.stringify({ gallery: "awwwards", count: items.length, items }));
  writeFileSync(path.join(root, "data", "prompts", "index.json"), JSON.stringify({
    total: items.length, galleries: ["Awwwards"], categories: ["Landing Pages", "SaaS", "Food"],
    countsByGallery: { awwwards: items.length }, shards: ["shards/awwwards.json"], perShardMax: 5,
  }));
  writeFileSync(path.join(root, "data", "site-types.json"), '{\n"dps-already-here": "Tech & SaaS"\n}');
  writeFileSync(path.join(root, "sites", "manifest.json"), JSON.stringify({ sites: [{ slug: "old-one", url: "oldsite.io", display_url: "https://oldsite.io/", aliases: ["oldsite.io", "oldsite.io/en"] }] }));
  return root;
}

function put(root, rel, content) {
  const p = path.join(root, "inbox", rel);
  mkdirSync(path.dirname(p), { recursive: true });
  writeFileSync(p, content);
}

function run(root, args) {
  const r = spawnSync("node", [SCRIPT, ...args], { cwd: root, encoding: "utf-8" });
  if (r.status !== 0) throw new Error(`import.mjs failed: ${r.stderr || r.stdout}`);
  return r.stdout;
}
const resultOf = (root) => JSON.parse(readFileSync(path.join(root, "import-result.json"), "utf-8"));
const reasonCodes = (res, p) => (res.rejected.find((x) => x.path === p)?.reasons ?? []).map((r) => r.code);

// --- main scenario ----------------------------------------------------------

console.log("inbox import");
const root = makeRoot();
const fine = (o = {}) => ({ title: "Alba Botanicals", sourceUrl: "https://www.albabotanical-shop.com/", author: "agot", ...o });

put(root, "awwwards/alba-botanicals.md", file(fine({ siteType: "food & drink", tags: "Botanical, Skin Care" }), goodPrompt("Alba Botanicals")));
put(root, "godly/no-header.md", goodPrompt("No Header"));
put(root, "godly/short-one.md", file(fine({ title: "Short One", sourceUrl: "https://short-one.com/" }), "# Tiny\n\n## A\n\n## B\n\nToo little."));
put(root, "godly/indonesian.md", file(fine({ title: "Toko Kopi", sourceUrl: "https://tokokopi.example.net/" }),
  goodPrompt("Toko Kopi").replace(/The page is a single column/g, "Halaman ini adalah satu kolom yang harus dibuat untuk setiap bagian dengan warna yang sudah ada dan tidak boleh lebih dari satu").repeat(1)));
put(root, "godly/brand-leak.md", file(fine({ title: "Clean Title", sourceUrl: "https://www.zorbaflux.com/work" }), goodPrompt("Clean Title", "Copy the zorbaflux wordmark exactly.")));
put(root, "godly/real-mail.md", file(fine({ title: "Mail Co", sourceUrl: "https://mailco-site.com/" }), goodPrompt("Mail Co", "Contact jane.doe@gmail.com for details.")));
put(root, "godly/has-secret.md", file(fine({ title: "Secret Co", sourceUrl: "https://secretco-site.com/" }), goodPrompt("Secret Co", "token " + ["ghp", "_", "A1b2".repeat(10)].join(""))));
put(root, "godly/fake-mail-ok.md", file(fine({ title: "Fake Mail Co", sourceUrl: "https://fakemail-site.com/" }), goodPrompt("Fake Mail Co", "Contact hello@fakemailco.example or hero@2x.png.")));
put(root, "lapa/dup-existing.md", file(fine({ title: "Dup One", sourceUrl: "https://alreadyhere.com/en" }), goodPrompt("Dup One")));
put(root, "lapa/remake-built.md", file(fine({ title: "Built Remake", sourceUrl: "https://builtsite.example.com/" }), goodPrompt("Built Remake")));
put(root, "lapa/remake-same.md", file(fine({ title: "Same Remake", sourceUrl: "https://sameprompt.example.com/" }), goodPrompt("Same Brand")));
put(root, "lapa/remake-moved.md", file(fine({ title: "Taken Remade", sourceUrl: "https://taken.example.org/" }), goodPrompt("Taken Remade")));
put(root, "awwwards/moved-one.md", file(fine({ title: "Moved Page", sourceUrl: "https://movedsite.example.com/new-home" }), goodPrompt("Moved Page")));
put(root, "lapa/dup-alias.md", file(fine({ title: "Dup Alias", sourceUrl: "https://www.oldsite.io" }), goodPrompt("Dup Alias")));
put(root, "lapa/twin-a.md", file(fine({ title: "Twin A", sourceUrl: "https://twin-site.com/" }), goodPrompt("Twin A")));
put(root, "lapa/twin-b.md", file(fine({ title: "Twin B", sourceUrl: "https://www.twin-site.com" }), goodPrompt("Twin B")));
put(root, "cssda/taken-slug.md", file(fine({ title: "Slug Clash", sourceUrl: "https://slugclash-site.com/" }), goodPrompt("Slug Clash")));
put(root, "mobbin/screen-one.md", file(fine({ title: "Pixel Pay", sourceUrl: "https://mobbin.com/explore/screens/450fda65-6456-4d82-ac49-932badb575a7", siteType: "Finance" }), goodPrompt("Pixel Pay")));
put(root, "lapa/mobbin-site.md", file(fine({ title: "Pixel Site", sourceUrl: "https://mobbin.com/" }), goodPrompt("Pixel Site")));
put(root, "nogallery/x.md", "hello");
put(root, "lapa/html-title.md", file(fine({ title: "Evil </script>", sourceUrl: "https://evil-title-site.com/" }), goodPrompt("Evil Title")));
put(root, "other/Bad_Name.md", file(fine({ title: "Bad Name", sourceUrl: "https://badname-site.com/" }), goodPrompt("Bad Name")));
put(root, "README.md", "ignored readme");

const dry = run(root, ["--inbox", "inbox"]);
ok("dry run writes nothing to data/", () => {
  assert.equal(JSON.parse(readFileSync(path.join(root, "data/prompts/index.json"), "utf-8")).total, 5);
  assert.match(dry, /would import/);
});
run(root, ["--inbox", "inbox", "--apply", "--today", "2026-12-10"]);
const res = resultOf(root);
const manifest = JSON.parse(readFileSync(path.join(root, "data/prompts/index.json"), "utf-8"));
const allItems = manifest.shards.flatMap((s) => JSON.parse(readFileSync(path.join(root, "data/prompts", s), "utf-8")).items);
const bySlug = Object.fromEntries(allItems.map((r) => [r.slug, r]));

ok("good files are accepted", () => {
  assert.deepEqual(res.accepted.map((a) => a.slug).sort(), ["alba-botanicals", "already-here", "built-one", "fake-mail-ok", "moved-one", "taken-slug", "taken-slug-cssda", "twin-a"]);
});
ok("record fields", () => {
  const r = bySlug["alba-botanicals"];
  assert.equal(r.title, "Alba Botanicals");
  assert.equal(r.gallery, "awwwards");
  assert.equal(r.sourceGallery, "Awwwards");
  assert.ok(r.siteType); // a guess here: the temp catalog only knows "Tech & SaaS"
  assert.ok(r.id.startsWith("inb-"));
  assert.equal(r.previewSite, null);
  assert.equal(r.sanitised, true);
  assert.equal(r.updatedAt, "2026-12-10");
  assert.ok(r.tags.includes("botanical") && r.tags.includes("skin-care") && r.tags.includes("awwwards"));
  assert.ok(r.promptExcerpt.length > 50 && r.promptExcerpt.length < 260);
  assert.equal(r.prompt.startsWith("# Alba Botanicals"), true);
  assert.equal(r.sourceUrl, "https://www.albabotanical-shop.com/");
  assert.equal(r.rebuiltRank, undefined);
});
ok("a header siteType that is not in the catalog is guessed, not trusted", () => {
  assert.ok(res.warnings.some((w) => w.slug === "alba-botanicals" && w.code === "unknown-site-type"));
});
ok("Mobbin files are rejected, from a mobbin folder or from a mobbin.com address", () => {
  assert.equal(bySlug["screen-one"], undefined);
  assert.equal(bySlug["mobbin-site"], undefined);
  assert.deepEqual(reasonCodes(res, "mobbin/screen-one.md"), ["mobbin-removed"]);
  assert.deepEqual(reasonCodes(res, "lapa/mobbin-site.md"), ["mobbin-removed"]);
});
ok("email on a .example address and image@2x are fine", () => assert.ok(bySlug["fake-mail-ok"]));
ok("missing header is rejected", () => assert.deepEqual(reasonCodes(res, "godly/no-header.md"), ["format", "missing-title", "missing-source-url"]));
ok("too short is rejected", () => assert.ok(reasonCodes(res, "godly/short-one.md").includes("too-short")));
ok("Indonesian is rejected", () => assert.ok(reasonCodes(res, "godly/indonesian.md").includes("not-english")));
ok("original brand name in the prompt is rejected", () => assert.ok(reasonCodes(res, "godly/brand-leak.md").includes("brand-in-prompt")));
ok("real email is rejected", () => assert.ok(reasonCodes(res, "godly/real-mail.md").includes("real-email")));
ok("token is rejected", () => assert.ok(reasonCodes(res, "godly/has-secret.md").includes("secret")));
ok("a title with < or > is rejected", () => assert.deepEqual(reasonCodes(res, "lapa/html-title.md"), ["bad-title"]));
ok("bad slug is rejected", () => assert.ok(reasonCodes(res, "other/Bad_Name.md").includes("bad-slug")));
ok("remake of a site in the catalog (www, locale path) replaces the old record in place", () => {
  assert.ok(res.replaced.some((d) => d.path === "lapa/dup-existing.md" && d.slug === "already-here"));
  const r = bySlug["already-here"];
  assert.equal(r.id, "dps-already-here");
  assert.equal(r.title, "Dup One");
  assert.equal(r.priceIDR, 25000);
  assert.equal(r.gallery, "awwwards");
  assert.equal(r.updatedAt, "2026-12-10");
  assert.ok(r.prompt.startsWith("# Dup One"));
  assert.equal(allItems.filter((x) => x.slug === "already-here").length, 1);
  assert.ok(!bySlug["already-here-lapa"] && !bySlug["dup-existing"]);
});
ok("a remake replaces by site, whatever its file name is", () => {
  assert.equal(bySlug["taken-slug"].title, "Taken Remade");
  assert.ok(res.replaced.some((d) => d.slug === "taken-slug" && d.urlChanged === false));
});
ok("a rebuilt template is overwritten too and drops its old live preview", () => {
  const r = bySlug["built-one"];
  assert.equal(r.title, "Built Remake");
  assert.equal(r.id, "dps-built-one");
  assert.equal(r.previewSite, null);
  assert.equal(r.rebuiltRank, undefined);
  assert.ok(res.replaced.some((d) => d.slug === "built-one" && d.previewDropped === true));
});
ok("a remake with the same prompt changes nothing", () => {
  assert.notEqual(bySlug["same-prompt"].title, "Same Remake");
  // the same file name on another page of the same host is a real remake, and its screenshot is retaken
  assert.equal(bySlug["moved-one"].title, "Moved Page");
  assert.ok(res.replaced.some((d) => d.slug === "moved-one" && d.urlChanged === true));
  assert.ok(res.duplicates.some((d) => d.path === "lapa/remake-same.md" && d.note === "same-prompt"));
});
ok("same site as a manifest alias is a duplicate", () => assert.ok(res.duplicates.some((d) => d.path === "lapa/dup-alias.md" && d.of === "old-one")));
ok("same site twice in one batch keeps the first", () => {
  assert.ok(bySlug["twin-a"] && !bySlug["twin-b"]);
  assert.ok(res.duplicates.some((d) => d.path === "lapa/twin-b.md" && d.of === "twin-a"));
});
ok("slug taken by another site gets a gallery suffix", () => {
  assert.deepEqual(res.renamed, [{ path: "cssda/taken-slug.md", slug: "taken-slug-cssda" }]);
});
ok("unknown gallery folders are ignored, the root README is skipped silently", () => {
  assert.deepEqual(res.ignored.map((i) => i.path), ["nogallery/x.md"]);
});
ok("catalog totals and shard layout (perShardMax 5)", () => {
  assert.equal(manifest.total, 5 + 4);
  assert.equal(manifest.countsByGallery.awwwards, 6);
  assert.equal(manifest.countsByGallery.mobbin, undefined);
  for (const s of manifest.shards) assert.ok(JSON.parse(readFileSync(path.join(root, "data/prompts", s), "utf-8")).items.length <= 5, s);
  assert.ok(manifest.shards.includes("shards/awwwards-2.json"));
  assert.equal(new Set(allItems.map((r) => r.slug)).size, allItems.length);
  assert.equal(new Set(allItems.map((r) => r.id)).size, allItems.length);
});
ok("data/site-types.json gets the new ids", () => {
  const t = JSON.parse(readFileSync(path.join(root, "data/site-types.json"), "utf-8"));
  assert.equal(t["dps-already-here"], bySlug["already-here"].siteType); // a remake refreshes its label too
});

run(root, ["--finish", "import-result.json", "--inbox", "inbox"]);
ok("finish: imported files are removed, rejects are moved with reasons", () => {
  const left = (d) => (existsSync(path.join(root, "inbox", d)) ? readdirSync(path.join(root, "inbox", d)) : []);
  assert.deepEqual(left("awwwards"), []);
  assert.ok(left("_rejected/godly").includes("brand-leak.md") && left("_rejected/godly").includes("brand-leak.reasons.txt"));
  assert.match(readFileSync(path.join(root, "inbox/_rejected/godly/brand-leak.reasons.txt"), "utf-8"), /brand-in-prompt/);
  assert.ok(existsSync(path.join(root, "inbox/REPORT.md")));
  assert.equal(left("lapa").length, 0);
});
ok("report is plain markdown and never pings anyone", () => {
  const rep = readFileSync(path.join(root, "import-report.md"), "utf-8");
  assert.match(rep, /# Inbox import report/);
  assert.doesNotMatch(rep, /(^|[^`\w])@\w/);
});

// Running again with a fixed file: the second run is idempotent and imports only the new file.
put(root, "godly/brand-leak.md", file(fine({ title: "Clean Title", sourceUrl: "https://www.zorbaflux.com/work" }), goodPrompt("Clean Title")));
run(root, ["--inbox", "inbox", "--apply", "--today", "2026-12-11"]);
run(root, ["--finish", "import-result.json", "--inbox", "inbox"]);
ok("a corrected file is imported on the next run and its reject copy is cleared", () => {
  assert.deepEqual(resultOf(root).accepted.map((a) => a.slug), ["brand-leak"]);
  assert.equal(existsSync(path.join(root, "inbox/_rejected/godly/brand-leak.md")), false);
});
run(root, ["--inbox", "inbox", "--apply"]);
ok("an empty inbox changes nothing", () => assert.equal(resultOf(root).accepted.length, 0));

put(root, "lapa/name-reuse.md", file(fine({ title: "Alba Botanicals — Second Shop", sourceUrl: "https://another-shop-site.com/" }),
  goodPrompt("Alba Botanicals", "The /tmp/x folder has been deleted.")));
run(root, ["--inbox", "inbox", "--apply", "--today", "2026-12-12"]);
ok("a reused name and leftover notes are warnings, not rejections", () => {
  const r = resultOf(root);
  assert.deepEqual(r.accepted.map((a) => a.slug), ["name-reuse"]);
  const codes = r.warnings.filter((w) => w.slug === "name-reuse").map((w) => w.code);
  assert.ok(codes.includes("duplicate-name") && codes.includes("working-notes"), codes.join(","));
});
ok("the lists for the agents are built from the catalog", () => {
  const r = spawnSync("node", [path.join(HERE, "lists.mjs"), "--out", root], { cwd: root, encoding: "utf-8" });
  assert.equal(r.status, 0, r.stderr);
  assert.match(readFileSync(path.join(root, "SINKRON-nama-terpakai.txt"), "utf-8"), /^Alba Botanicals {2}\[2x\]$/m);
  assert.match(readFileSync(path.join(root, "SINKRON-daftar-prompt.txt"), "utf-8"), /^lapa\/name-reuse \(agot\)$/m);
});

// One real site, one template: a shared name on another domain is held until the agent says the sites differ.
put(root, "lapa/twin-dot-io.md", file(fine({ title: "Harbor Fern", sourceUrl: "https://alreadyhere.io/" }), goodPrompt("Harbor Fern")));
put(root, "lapa/shared-host-one.md", file(fine({ title: "Quill Orchard", sourceUrl: "https://zzqx-one.vercel.app/" }), goodPrompt("Quill Orchard")));
put(root, "lapa/shared-host-two.md", file(fine({ title: "Cedar Signal", sourceUrl: "https://zzqx-two.vercel.app/" }), goodPrompt("Cedar Signal")));
run(root, ["--inbox", "inbox", "--apply", "--today", "2026-12-13"]);
ok("a second domain with a known name is held, two sites on one shared host are not", () => {
  const r = resultOf(root);
  assert.deepEqual(r.accepted.map((a) => a.slug), ["shared-host-one", "shared-host-two"]);
  assert.deepEqual(r.rejected.map((x) => x.reasons[0].code), ["same-name-other-domain"]);
  assert.match(r.rejected[0].reasons[0].msg, /already-here/);
});
run(root, ["--finish", "import-result.json", "--inbox", "inbox"]);
mkdirSync(path.join(root, "nama-ready"), { recursive: true });
writeFileSync(path.join(root, "nama-ready", "tole.txt"), "Lantern Moss | another-site\n");
put(root, "lapa/twin-dot-io.md", file(fine({ title: "Lantern Moss", sourceUrl: "https://alreadyhere.io/", differentSite: "yes" }), goodPrompt("Lantern Moss")));
run(root, ["--inbox", "inbox", "--apply", "--today", "2026-12-13"]);
ok("differentSite: yes imports it with a warning, and a reserved name is pointed out", () => {
  const r = resultOf(root);
  assert.deepEqual(r.accepted.map((a) => a.slug), ["twin-dot-io"]);
  assert.ok(r.warnings.some((w) => w.code === "same-name-other-domain"));
  assert.match(r.warnings.find((w) => w.code === "duplicate-name").msg, /ready stock for another-site \(nama-ready\/tole\.txt\)/);
});
run(root, ["--finish", "import-result.json", "--inbox", "inbox"]);
writeFileSync(path.join(root, "data", "merged.json"), JSON.stringify([{ keep: "already-here", removed: "gone-twin", urls: ["https://alreadyhere.com/", "https://gonetwin.net/"] }]));
put(root, "lapa/from-old-domain.md", file(fine({ title: "Copper Tide", sourceUrl: "https://gonetwin.net/" }), goodPrompt("Copper Tide")));
put(root, "lapa/gone-twin.md", file(fine({ title: "Velvet Anchor", sourceUrl: "https://zzqx-three.com/" }), goodPrompt("Velvet Anchor")));
run(root, ["--inbox", "inbox", "--apply", "--today", "2026-12-14"]);
ok("a merged address remakes the template that stayed, and a retired slug is not reused", () => {
  const r = resultOf(root);
  assert.deepEqual(r.replaced.map((a) => a.slug), ["already-here"]);
  assert.ok(r.renamed.some((x) => x.slug === "gone-twin-lapa"), JSON.stringify(r.renamed));
});

writeFileSync(path.join(root, "data", "merged.json"), JSON.stringify([{ removed: "closed-shop", urls: ["https://zzqx-closed.com/"] }]));
put(root, "lapa/closed-shop.md", file(fine({ title: "Marble Heron", sourceUrl: "https://zzqx-closed.com/" }), goodPrompt("Marble Heron")));
run(root, ["--inbox", "inbox", "--apply", "--today", "2026-12-15"]);
ok("a site that was removed on purpose is not imported again", () => {
  const rejected = resultOf(root).rejected.find((x) => x.path === "lapa/closed-shop.md");
  assert.equal(rejected?.reasons[0].code, "site-removed");
});

// --- git flow (scripts/inbox/ci.sh) --------------------------------------------

console.log("git flow");
{
  const base = mkdtempSync(path.join(tmpdir(), "inbox-git-"));
  const idEnv = { GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@example.com", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@example.com", GIT_CONFIG_GLOBAL: "/dev/null" };
  const sh = (cmd, cwd, env = {}, withId = true) => {
    const r = spawnSync("bash", ["-c", cmd], { cwd, encoding: "utf-8", env: { ...process.env, GIT_CONFIG_GLOBAL: "/dev/null", ...(withId ? idEnv : {}), ...env } });
    if (r.status !== 0) throw new Error(`${cmd}\n${r.stdout}\n${r.stderr}`);
    return r.stdout;
  };
  const remote = path.join(base, "remote.git");
  sh(`git init -q --bare -b main "${remote}"`, base);

  // main: tools, guide and a tiny catalog
  const seed = makeRoot();
  mkdirSync(path.join(seed, "scripts"), { recursive: true });
  mkdirSync(path.join(seed, "docs"), { recursive: true });
  cpSync(HERE, path.join(seed, "scripts", "inbox"), { recursive: true });
  cpSync(path.join(HERE, "..", "..", "docs", "inbox-agent-guide.md"), path.join(seed, "docs", "inbox-agent-guide.md"));
  sh(`git init -q -b main && git add -A && git commit -q -m seed && git remote add origin "${remote}" && git push -q origin main`, seed);

  // inbox branch: orphan, only inbox/
  const author = path.join(base, "author");
  sh(`git clone -q "${remote}" author`, base);
  sh("git checkout -q --orphan inbox && git rm -rqf . && git commit -q --allow-empty -m start", author);
  const good = (name, url, body = goodPrompt(name)) => file(fine({ title: name, sourceUrl: url }), body);
  mkdirSync(path.join(author, "inbox", "lapa"), { recursive: true });
  writeFileSync(path.join(author, "inbox", "lapa", "kiln-works.md"), good("Kiln Works", "https://kilnworks-shop.com/"));
  writeFileSync(path.join(author, "inbox", "lapa", "bad-one.md"), "no header here");
  sh("git add -A && git commit -q -m batch && git push -q origin inbox", author);

  const runner = path.join(base, "runner");
  sh(`git clone -q "${remote}" runner`, base);
  const env = { INBOX_WT: path.join(base, "wt"), OUT_DIR: path.join(base, "out"), GITHUB_OUTPUT: path.join(base, "gho"), REMOTE: "origin" };
  // No author in the environment: the script must set the bot identity itself.
  const ci = (cmd) => sh(`bash scripts/inbox/ci.sh ${cmd}`, runner, env, false);

  ok("peek finds the waiting files", () => {
    ci("peek");
    assert.match(readFileSync(env.GITHUB_OUTPUT, "utf-8"), /has_work=true/);
  });
  ok("import accepts the good file, rejects the bad one", () => {
    ci("import");
    assert.match(readFileSync(env.GITHUB_OUTPUT, "utf-8"), /accepted=1/);
  });
  // someone else pushes to main between the import and the push
  sh(`git clone -q "${remote}" other && cd other && echo hi > note.txt && git add note.txt && git commit -q -m other && git push -q origin main`, base);
  ok("publish-main survives a push race by importing again on the newest main", () => {
    ci("publish-main");
    const check = path.join(base, "check");
    sh(`git clone -q "${remote}" check`, base);
    const m = JSON.parse(readFileSync(path.join(check, "data/prompts/index.json"), "utf-8"));
    assert.equal(m.total, 6);
    assert.ok(existsSync(path.join(check, "note.txt")));
    assert.match(sh("git log -1 --format=%an%n%s", check), /github-actions\[bot\]\nImport 1 prompts from the inbox/);
  });
  ok("tidy-inbox removes imported files, keeps rejects with reasons and syncs the guide", () => {
    ci("tidy-inbox");
    const check = path.join(base, "check-inbox");
    sh(`git clone -q --branch inbox "${remote}" check-inbox`, base);
    assert.equal(existsSync(path.join(check, "inbox/lapa/kiln-works.md")), false);
    assert.ok(existsSync(path.join(check, "inbox/_rejected/lapa/bad-one.md")));
    assert.match(readFileSync(path.join(check, "inbox/_rejected/lapa/bad-one.reasons.txt"), "utf-8"), /format/);
    assert.match(readFileSync(path.join(check, "inbox/REPORT.md"), "utf-8"), /Imported: \*\*1\*\*/);
    assert.match(readFileSync(path.join(check, "inbox/README.md"), "utf-8"), /Jompt inbox/);
  });
  ok("peek says nothing to do once the inbox holds no waiting files", () => {
    const again = path.join(base, "runner2");
    sh(`git clone -q "${remote}" runner2`, base);
    writeFileSync(env.GITHUB_OUTPUT, "");
    sh("bash scripts/inbox/ci.sh peek", again, env, false);
    assert.match(readFileSync(env.GITHUB_OUTPUT, "utf-8"), /has_work=false/);
  });
  ok("fail-note leaves a REPORT.md for the agent", () => {
    ci("fail-note");
    const check = path.join(base, "check-fail");
    sh(`git clone -q --branch inbox "${remote}" check-fail`, base);
    assert.match(readFileSync(path.join(check, "inbox/REPORT.md"), "utf-8"), /did not run/);
  });
}

// --- parser and checks ------------------------------------------------------

console.log("parser and checks");
ok("front matter: a YAML block list under tags is accepted", () => {
  const p = parseInboxFile("---\ntitle: T\nsourceUrl: https://a.example/\ntags:\n  - fintech\n  - \"on boarding\"\nstyle: Minimal\n---\nBody\n");
  assert.deepEqual(p.problems, []);
  assert.deepEqual(parseList(p.meta.tags), ["fintech", "on boarding"]);
  assert.equal(p.meta.style, "Minimal");
  const q = parseInboxFile("---\ntitle: T\n  - stray\n---\nBody\n");
  assert.equal(q.problems.length, 1);
});
ok("an invented siteType is mapped to a catalog type when the words fit", () => {
  const types = ["Business & Services", "Finance", "Portfolio", "Health & Wellness", "Tech & SaaS", "Agency & Studio", "Food & Drink"];
  assert.equal(mapSiteTypeText("Website — Fintech", types), "Finance");
  assert.equal(mapSiteTypeText("Dental Clinic", types), "Health & Wellness");
  assert.equal(mapSiteTypeText("SaaS & Productivity", types), "Tech & SaaS");
  assert.equal(mapSiteTypeText("Designer Portfolio", types), "Portfolio");
  assert.equal(mapSiteTypeText("zzz", types), null);
  assert.equal(mapSiteTypeText("", types), null);
});
ok("front matter: quotes, CRLF, BOM, duplicate key", () => {
  const p = parseInboxFile('﻿---\r\ntitle: "Quoted: Title"\r\nsourceUrl: https://a.example/\r\ntitle: again\r\n---\r\nBody\r\n');
  assert.equal(p.meta.title, "again");
  assert.equal(p.body, "Body");
  assert.ok(p.problems.some((x) => /twice/.test(x)));
});
ok("English words in a name do not trip the Indonesian check", () => {
  const r = checkPrompt({ title: "A", body: goodPrompt("Dan Yang Studio"), srcHost: "x.com", df: new Map(), total: 1 });
  assert.deepEqual(r.errors, []);
});
ok("common words as brand names are not leaks", () => {
  const df = new Map([["units", 400]]);
  const r = checkPrompt({ title: "A", body: goodPrompt("B", "Show the units in a row."), srcHost: "units.com", df, total: 1000 });
  assert.deepEqual(r.errors, []);
});
ok("gallery list matches lib/prompts.ts", () => {
  const src = readFileSync(path.join(HERE, "..", "..", "lib", "prompts.ts"), "utf-8");
  const m = [...src.matchAll(/\{ key: "([a-z]+)", name: "([A-Za-z]+)" \}/g)].map((x) => [x[1], x[2]]);
  assert.deepEqual(Object.fromEntries(m), GALLERIES);
});

if (process.argv.includes("--catalog")) {
  console.log("existing catalog through the checks (information only)");
  const dataDir = path.join(HERE, "..", "..", "data", "prompts");
  const man = JSON.parse(readFileSync(path.join(dataDir, "index.json"), "utf-8"));
  const recs = man.shards.flatMap((s) => JSON.parse(readFileSync(path.join(dataDir, s), "utf-8")).items).filter((r) => !r.id.startsWith("fp-"));
  const df = new Map();
  for (const r of recs) for (const t of tokenSet(r.prompt)) df.set(t, (df.get(t) ?? 0) + 1);
  const counts = {};
  let clean = 0;
  for (const r of recs) {
    let host = "";
    try { host = new URL(r.sourceUrl).hostname.replace(/^www\./, ""); } catch { /* none */ }
    const { errors } = checkPrompt({ title: r.title, body: r.prompt, srcHost: host, df, total: recs.length, foreignCopyOk: false });
    if (!errors.length) clean++;
    for (const e of errors) counts[e.code] = (counts[e.code] ?? 0) + 1;
  }
  console.log(`  ${clean} of ${recs.length} would pass; errors by code:`, counts);
}

console.log(process.exitCode ? "\nSome checks FAILED" : `\nAll ${passed} checks passed`);
