// Captures a screenshot of each template's REAL site (record.sourceUrl), for
// every template including the ones Jompt has rebuilt (the real site is what
// cards and detail pages show first; the rebuild is one click away), and
// records whether the real site shows inside the template page's frame (tried
// in a real browser, see scripts/frame-check.mjs). Output:
//   public/originals/<slug>.webp      960 px wide screenshot of the top of the page
//   data/original-status.json         { "<slug>": { shot: boolean, embed: boolean } }
//   data/original-failures.json       { "<slug>": "why no screenshot" } (dns, timeout, http-403, challenge, blank, ...)
//   data/original-recheck.json        [ "<slug>", ... ] templates already tried in a frame
//
// Runs in CI (.github/workflows/capture-originals.yml) or locally:
//   npm i --no-save playwright && npx playwright install chromium
//   node scripts/capture-originals.mjs                # only templates not captured yet
//   node scripts/capture-originals.mjs --retry        # also retry failed ones
//   node scripts/capture-originals.mjs slug-a slug-b
//   node scripts/capture-originals.mjs --frames       # no screenshots: try the "refuses the frame" ones
//                                                     # again, turn the live view on where the site shows
// Environment: ORIGINALS_CONCURRENCY (default 6), ORIGINALS_LIMIT (max sites this run)
import { existsSync, promises as fs } from "fs";
import path from "path";
import { frameVerdict } from "./frame-check.mjs";

const ROOT = process.cwd();
const SHARDS = path.join(ROOT, "data", "prompts", "shards");
const OUT = path.join(ROOT, "public", "originals");
const STATUS = path.join(ROOT, "data", "original-status.json");
const FAILURES = path.join(ROOT, "data", "original-failures.json");
const CHECKED = path.join(ROOT, "data", "original-recheck.json");
const CONCURRENCY = Number(process.env.ORIGINALS_CONCURRENCY ?? 6);
const LIMIT = Number(process.env.ORIGINALS_LIMIT ?? Infinity);
const VIEW_W = 1440, VIEW_H = 1600, OUT_W = 960;
const GALLERY_HOSTS = ["awwwards.com", "godly.website", "land-book.com", "lapa.ninja", "siteinspire.com", "onepagelove.com", "cssdesignawards.com", "mobbin.com"];

const args = process.argv.slice(2);
const retry = args.includes("--retry");
const blankMode = args.includes("--blank"); // retake screenshots that came out (nearly) blank, e.g. caught on a loader
const framesMode = args.includes("--frames");
const only = args.filter((a) => !a.startsWith("--"));

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const sharp = (await import("sharp")).default;

function realSiteUrl(url) {
  try {
    const u = new URL(url);
    if (!/^https?:$/.test(u.protocol)) return null;
    const host = u.hostname.replace(/^www\./, "");
    return GALLERY_HOSTS.some((g) => host === g || host.endsWith("." + g)) ? null : url;
  } catch {
    return null;
  }
}

// Same rule the browser applies to a frame: X-Frame-Options and CSP frame-ancestors.
// Only the fallback for when the site cannot be tried in a frame (too slow, bot check).
function embeddable(headers) {
  const xfo = (headers["x-frame-options"] || "").toLowerCase();
  if (xfo.includes("deny") || xfo.includes("sameorigin") || xfo.includes("allow-from")) return false;
  const m = /frame-ancestors([^;]*)/i.exec(headers["content-security-policy"] || "");
  if (m) {
    const tokens = m[1].trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length || tokens.includes("'none'")) return false;
    if (!tokens.some((t) => t === "*" || t === "https:" || t === "http:")) return false;
  }
  return true;
}

// A screenshot with almost no contrast is a loader or an empty page.
async function contrast(buf) {
  const st = await sharp(buf).resize(96, 60, { fit: "fill" }).greyscale().stats();
  return st.channels[0].stdev;
}
const BLANK_RETAKE = 6, BLANK_DROP = 3;

const status = existsSync(STATUS) ? JSON.parse(await fs.readFile(STATUS, "utf-8")) : {};
const failures = existsSync(FAILURES) ? JSON.parse(await fs.readFile(FAILURES, "utf-8")) : {};
const checked = new Set(existsSync(CHECKED) ? JSON.parse(await fs.readFile(CHECKED, "utf-8")) : []);
await fs.mkdir(OUT, { recursive: true });

const jobs = [];
for (const f of (await fs.readdir(SHARDS)).filter((n) => n.endsWith(".json")).sort()) {
  const data = JSON.parse(await fs.readFile(path.join(SHARDS, f), "utf-8"));
  for (const r of data.items) {
    const url = realSiteUrl(r.sourceUrl);
    if (!url) continue;
    if (framesMode) {
      if (!status[r.slug] || status[r.slug].embed) continue;
      if (only.length ? !only.includes(r.slug) : checked.has(r.slug)) continue;
    } else if (blankMode) {
      const f = path.join(OUT, `${r.slug}.webp`);
      if (!existsSync(f) || (await contrast(await fs.readFile(f))) >= BLANK_RETAKE) continue;
    } else if (only.length ? !only.includes(r.slug) : status[r.slug] && !(retry && !status[r.slug].shot)) continue;
    jobs.push({ slug: r.slug, url });
  }
}
const todo = jobs.slice(0, LIMIT);
console.log(`${framesMode ? "sites to recheck" : "originals to capture"}: ${todo.length} (of ${jobs.length} pending)`);

const browser = await chromium.launch({ args: ["--disable-blink-features=AutomationControlled"] });
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
let done = 0;

// Why a capture failed, in a word, for data/original-failures.json.
function whyFailed(e) {
  const m = String(e?.message ?? e);
  if (/ERR_NAME_NOT_RESOLVED|ENOTFOUND/.test(m)) return "dns";
  if (/Timeout/i.test(m)) return "timeout";
  if (/ERR_CERT|SSL/.test(m)) return "tls";
  if (/ERR_CONNECTION|ECONN|ERR_EMPTY|ERR_ABORTED|ERR_HTTP2/.test(m)) return "connection";
  return "error";
}

async function capture({ slug, url }) {
  const context = await browser.newContext({
    viewport: { width: VIEW_W, height: 900 },
    ignoreHTTPSErrors: true,
    locale: "en-US",
    userAgent: UA,
  });
  const page = await context.newPage();
  const result = { shot: false, embed: false };
  let why = null;
  try {
    const resp = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    if (resp) {
      result.embed = resp.status() < 400 && embeddable(resp.headers());
      await page.waitForLoadState("load", { timeout: 8000 }).catch(() => {});
      await page.waitForTimeout(2500);
      // A "Just a moment" check page usually clears itself within seconds.
      for (let i = 0; i < 6 && /just a moment|checking your browser|security check/i.test(await page.title().catch(() => "")); i++) {
        await page.waitForTimeout(2500);
      }
      const title = (await page.title().catch(() => "")).toLowerCase();
      const challenge = /just a moment|access denied|attention required|are you a robot|security check|checking your browser/.test(title);
      const blocked = resp.status() >= 400 || challenge || /forbidden|not found|403|404/.test(title);
      if (!blocked) {
        await page.addStyleTag({ content: "html,body{overflow:hidden!important}" }).catch(() => {});
        await page.setViewportSize({ width: VIEW_W, height: VIEW_H });
        await page.waitForTimeout(600);
        let png = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: VIEW_W, height: VIEW_H } });
        if ((await contrast(png)) < BLANK_RETAKE) {
          // Probably still on a loader: give it longer, then look again.
          await page.waitForTimeout(7000);
          png = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: VIEW_W, height: VIEW_H } });
        }
        const verdict = await frameVerdict(browser, url, { userAgent: UA });
        result.embed = verdict === "ok" || (verdict === "unknown" && result.embed);
        checked.add(slug);
        if ((await contrast(png)) < BLANK_DROP) {
          await fs.rm(path.join(OUT, `${slug}.webp`), { force: true }); // blank: better no screenshot than an empty one
          why = "blank";
        } else {
          const webp = await sharp(png).resize({ width: OUT_W }).webp({ quality: 55 }).toBuffer();
          await fs.writeFile(path.join(OUT, `${slug}.webp`), webp);
          result.shot = true;
        }
      } else {
        result.embed = false;
        why = challenge ? "challenge" : `http-${resp.status()}`;
      }
    } else {
      why = "no-response";
    }
  } catch (e) {
    result.embed = false;
    why = whyFailed(e);
  } finally {
    await context.close().catch(() => {});
  }
  status[slug] = result;
  if (result.shot) delete failures[slug];
  else failures[slug] = why ?? "unknown";
  await progress();
}

async function progress() {
  done += 1;
  if (done % 25 === 0) {
    await save();
    console.log(`${done}/${todo.length}`);
  }
}

async function save() {
  await fs.writeFile(STATUS, JSON.stringify(status));
  await fs.writeFile(FAILURES, JSON.stringify(failures));
  await fs.writeFile(CHECKED, JSON.stringify([...checked].sort()));
}

let opened = 0;
async function recheck({ slug, url }) {
  if ((await frameVerdict(browser, url, { userAgent: UA })) === "ok") {
    status[slug] = { ...status[slug], embed: true };
    opened += 1;
  }
  checked.add(slug);
  await progress();
}

const queue = [...todo];
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (queue.length) await (framesMode ? recheck : capture)(queue.shift());
}));
await browser.close();
const sorted = Object.fromEntries(Object.entries(status).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(STATUS, JSON.stringify(sorted));
await fs.writeFile(FAILURES, JSON.stringify(Object.fromEntries(Object.entries(failures).sort(([a], [b]) => a.localeCompare(b))), null, 0));
await fs.writeFile(CHECKED, JSON.stringify([...checked].sort()));
if (framesMode) console.log(`now showing live: ${opened} of ${todo.length} rechecked`);
const shots = Object.values(sorted).filter((s) => s.shot).length;
console.log(`done. screenshots: ${shots}, embeddable: ${Object.values(sorted).filter((s) => s.embed).length}, total: ${Object.keys(sorted).length}`);
const why = {};
for (const w of Object.values(failures)) why[w] = (why[w] ?? 0) + 1;
console.log("no screenshot, by reason:", JSON.stringify(why));
