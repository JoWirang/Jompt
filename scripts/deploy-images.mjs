// Puts the screenshots of real sites (public/originals) on the second Worker (wrangler.img.jsonc), so they
// do not count toward the site's limit of 20,000 static files. Part of `npm run cf:build`, so the pictures
// are there before the site that shows them is deployed. Runs on Cloudflare's builds of main only; a
// failed deploy fails the build and the previous version stays live.
// By hand (after `npx wrangler login`): IMAGES_DEPLOY=1 node scripts/deploy-images.mjs
import { execFileSync } from "child_process";
import { promises as fs } from "fs";
import path from "path";

const ROOT = process.cwd();
const SOURCE = path.join(ROOT, "public", "originals");
const OUT = path.join(ROOT, ".img-assets");

const { WORKERS_CI, WORKERS_CI_BRANCH, IMAGES_DEPLOY } = process.env;
if (!IMAGES_DEPLOY && !(WORKERS_CI && WORKERS_CI_BRANCH === "main")) {
  console.log("images: nothing deployed (this is not a Cloudflare build of main)");
  process.exit(0);
}

const files = (await fs.readdir(SOURCE)).filter((name) => name.endsWith(".webp"));
// A deploy replaces the whole set, so an empty folder would take every picture offline.
if (!files.length) throw new Error("images: public/originals is empty, nothing deployed");
if (files.length >= 20000) throw new Error(`images: ${files.length} screenshots, a Worker holds 20,000 files`);

await fs.rm(OUT, { recursive: true, force: true });
await fs.cp(SOURCE, path.join(OUT, "originals"), { recursive: true });
// Pages ask for ...webp?v=<hash of the file>, so a URL never changes content.
await fs.writeFile(path.join(OUT, "_headers"), "/originals/*\n  Cache-Control: public, max-age=31536000, immutable\n");

// Workers Builds pins wrangler to the site's own Worker; this deploy is for the other one.
const env = { ...process.env };
delete env.WRANGLER_CI_OVERRIDE_NAME;
delete env.WRANGLER_CI_MATCH_TAG;
execFileSync("npx", ["wrangler", "deploy", "--config", "wrangler.img.jsonc"], { cwd: ROOT, stdio: "inherit", env });
console.log(`images: ${files.length} screenshots on the image Worker`);
