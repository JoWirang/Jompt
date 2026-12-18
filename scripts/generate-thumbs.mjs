// Screenshots every generated site (sites/<gallery>/<slug>/index.html) into a
// small WebP card thumbnail at public/thumbs/<gallery>/<slug>.webp, so the
// catalog shows a plain image instead of booting a live site per card.
//
// public/thumbs/manifest.json maps "<gallery>/<slug>" to a hash of the
// index.html the thumbnail was taken from. A site whose HTML changed since
// (or that has no thumbnail yet) falls back to the live preview on its card
// until this script is run again; unchanged sites are skipped.
//
// Run after generating or rebuilding sites, then commit public/thumbs:
//   npm i --no-save playwright && npx playwright install chromium
//   node scripts/generate-thumbs.mjs            # only new/changed sites
//   node scripts/generate-thumbs.mjs --all      # redo every thumbnail
//   node scripts/generate-thumbs.mjs awwwards/h2a cssda/nospr
import { createHash } from "crypto";
import { createServer } from "http";
import { existsSync, promises as fs } from "fs";
import path from "path";

const ROOT = process.cwd();
const SITES = path.join(ROOT, "sites");
const OUT = path.join(ROOT, "public", "thumbs");
const MANIFEST = path.join(OUT, "manifest.json");
const WIDTH = 1280, HEIGHT = 800;           // page is laid out at desktop size
const THUMB_W = 640, THUMB_H = 400;         // stored at half size (cards are ~400 px wide)
const SETTLE_MS = Number(process.env.THUMB_SETTLE_MS ?? 2500);
const CONCURRENCY = Number(process.env.THUMB_CONCURRENCY ?? 6);
// Hardware GPU flags (Windows/D3D11 only). CI and Linux run on software GL and set THUMB_GPU_CHECK=0.
const GPU_ARGS = process.platform === "win32" ? ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist", "--force_high_performance_gpu"] : [];

const HIDE = `html,body{overflow:hidden!important;scrollbar-width:none!important}.loader,.preloader,#loader,#preloader,[class*="preloader"],[id*="preloader"]{display:none!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important}`;

const args = process.argv.slice(2);
const all = args.includes("--all");
const only = args.filter((a) => !a.startsWith("--"));

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? "playwright");
let sharp = null;
try { sharp = (await import("sharp")).default; } catch { /* fall back to JPEG bytes in a .webp-less file */ }
if (!sharp) throw new Error("sharp is required (it ships with Next.js: npm install)");

const manifest = existsSync(MANIFEST) ? JSON.parse(await fs.readFile(MANIFEST, "utf-8")) : {};

const jobs = [];
for (const gallery of (await fs.readdir(SITES, { withFileTypes: true })).filter((d) => d.isDirectory())) {
  for (const site of (await fs.readdir(path.join(SITES, gallery.name), { withFileTypes: true })).filter((d) => d.isDirectory())) {
    const key = `${gallery.name}/${site.name}`;
    const file = path.join(SITES, key, "index.html");
    if (!existsSync(file)) continue;
    if (only.length && !only.includes(key)) continue;
    const hash = createHash("sha1").update(await fs.readFile(file)).digest("hex").slice(0, 12);
    const out = path.join(OUT, `${key}.webp`);
    if (!all && !only.length && manifest[key] === hash && existsSync(out)) continue;
    jobs.push({ key, hash, out });
  }
}
console.log(`thumbnails to take: ${jobs.length}`);
if (!jobs.length) process.exit(0);

// Tiny static server: /sites/... and /site-assets/... (absolute asset paths
// used by some generated sites).
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".woff2": "font/woff2", ".json": "application/json" };
const server = createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const base = url.startsWith("/site-assets/") ? path.join(ROOT, "public") : ROOT;
  const file = path.normalize(path.join(base, url));
  if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  try {
    const body = await fs.readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream" }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const origin = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
  args: GPU_ARGS,
});
const context = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT }, reducedMotion: process.env.THUMB_MOTION === "1" ? "no-preference" : "reduce" });
// Block everything outside the local server (no external fonts/images/trackers).
await context.route("**/*", (route) => (route.request().url().startsWith(origin) || route.request().url().startsWith("data:") ? route.continue() : route.abort()));
if (process.env.THUMB_NO_HIDE !== "1") await context.addInitScript((css) => {
  const add = () => { const s = document.createElement("style"); s.textContent = css; (document.head || document.documentElement).appendChild(s); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", add); else add();
}, HIDE);

let done = 0, failed = 0;
async function worker() {
  const page = await context.newPage();
  for (;;) {
    const job = jobs.shift();
    if (!job) break;
    try {
      await page.goto(`${origin}/sites/${job.key}/index.html`, { waitUntil: "load", timeout: 20000 });
      if (process.env.THUMB_GPU_CHECK !== "0" && process.platform === "win32") {
        const renderer = await page.evaluate(() => {
          const gl = document.createElement("canvas").getContext("webgl2");
          const ext = gl?.getExtension("WEBGL_debug_renderer_info");
          return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : "WebGL renderer unavailable";
        });
        if (!/NVIDIA/i.test(renderer)) throw new Error(`thumbnail capture requires NVIDIA GPU; detected ${renderer}`);
        if (done === 0) console.log(`GPU renderer: ${renderer}`);
      }
      await page.waitForTimeout(SETTLE_MS);
      const png = await page.screenshot({ type: "png" });
      await fs.mkdir(path.dirname(job.out), { recursive: true });
      await sharp(png).resize(THUMB_W, THUMB_H).webp({ quality: 72, effort: 5 }).toFile(job.out);
      manifest[job.key] = job.hash;
    } catch (e) {
      failed++;
      console.warn(`failed ${job.key}: ${e.message.split("\n")[0]}`);
    }
    if (++done % 100 === 0) {
      console.log(`${done} done`);
      await fs.writeFile(MANIFEST, JSON.stringify(sortKeys(manifest), null, 0));
    }
  }
  await page.close();
}
function sortKeys(o) { return Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]])); }

await Promise.all(Array.from({ length: CONCURRENCY }, worker));
await fs.mkdir(OUT, { recursive: true });
await fs.writeFile(MANIFEST, JSON.stringify(sortKeys(manifest), null, 0));
await browser.close();
server.close();
console.log(`done: ${done - failed} taken, ${failed} failed`);
