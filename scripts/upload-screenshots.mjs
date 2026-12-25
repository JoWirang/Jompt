// Copies the screenshots of the real sites (public/originals) to the R2 bucket visitors load them from
// (data/screenshots.json). The files stay in git; serving them from R2 keeps them out of the 20,000
// static files one Worker deploy may hold. Runs as part of `npm run cf:build`, on Cloudflare Workers
// Builds only (its build token may write to R2); everywhere else it does nothing. A failed upload fails
// the build, so the previous version stays live instead of going out with missing pictures.
//
// R2's S3 API is used because a first run sends thousands of files; its keys come from the build token
// (access key = the token's id, secret = SHA-256 of the token), as Cloudflare documents.
// By hand: SCREENSHOTS_UPLOAD=1 CLOUDFLARE_API_TOKEN=... node scripts/upload-screenshots.mjs
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { AwsClient } from "aws4fetch";

const ROOT = process.cwd();
const DIR = path.join(ROOT, "public", "originals");
const PREFIX = "originals/";
const PARALLEL = 24;
const { host, bucket } = JSON.parse(readFileSync(path.join(ROOT, "data", "screenshots.json"), "utf-8"));

const byHand = Boolean(process.env.SCREENSHOTS_UPLOAD);
if (!host || (!process.env.WORKERS_CI && !byHand)) {
  console.log("screenshots: nothing uploaded (this is not a Cloudflare build)");
  process.exit(0);
}
// Only main may change or remove what visitors see. Other branches may add missing pictures.
const main = byHand || process.env.WORKERS_CI_BRANCH === "main";

const token = process.env.CLOUDFLARE_API_TOKEN;
if (!token) throw new Error("screenshots: CLOUDFLARE_API_TOKEN is not set in this build, so they cannot be copied to R2.");

async function api(route) {
  const res = await fetch(`https://api.cloudflare.com/client/v4${route}`, { headers: { authorization: `Bearer ${token}` } });
  const body = await res.json().catch(() => null);
  if (!body?.success) throw new Error(`screenshots: ${route} answered ${res.status} ${JSON.stringify(body?.errors ?? [])}`);
  return body.result;
}
const account = process.env.CLOUDFLARE_ACCOUNT_ID || (await api("/accounts"))[0].id;
// A token belongs to a user or to the account; each kind is verified at its own address.
const { id } = await api("/user/tokens/verify").catch(() => api(`/accounts/${account}/tokens/verify`));

const s3 = new AwsClient({ accessKeyId: id, secretAccessKey: createHash("sha256").update(token).digest("hex"), service: "s3", region: "auto", retries: 4 });
const base = `https://${account}.r2.cloudflarestorage.com/${bucket}`;

async function send(url, init) {
  const res = await s3.fetch(url, init);
  if (!res.ok) throw new Error(`screenshots: ${init?.method ?? "GET"} ${new URL(url).pathname} answered ${res.status} ${(await res.text()).slice(0, 300)}`);
  return res;
}

const unxml = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

// What the bucket holds now: key -> MD5 (R2's ETag of a file sent in one piece).
async function listRemote() {
  const found = new Map();
  let next = "";
  do {
    const url = new URL(base);
    url.searchParams.set("list-type", "2");
    url.searchParams.set("prefix", PREFIX);
    if (next) url.searchParams.set("continuation-token", next);
    const xml = await (await send(url.toString())).text();
    for (const [, item] of xml.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)) {
      const key = /<Key>([^<]*)<\/Key>/.exec(item)?.[1];
      const etag = /<ETag>([^<]*)<\/ETag>/.exec(item)?.[1] ?? "";
      if (key) found.set(unxml(key), unxml(etag).replace(/"/g, ""));
    }
    next = /<IsTruncated>true<\/IsTruncated>/.test(xml) ? unxml(/<NextContinuationToken>([^<]*)</.exec(xml)?.[1] ?? "") : "";
  } while (next);
  return found;
}

async function inParallel(items, work) {
  const queue = [...items];
  await Promise.all(Array.from({ length: PARALLEL }, async () => {
    while (queue.length) await work(queue.shift());
  }));
}

const local = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith(".webp")) : [];
const remote = await listRemote();
let sent = 0;
await inParallel(local, async (name) => {
  const key = PREFIX + name;
  const body = readFileSync(path.join(DIR, name));
  const have = remote.get(key);
  if (have === createHash("md5").update(body).digest("hex") || (have !== undefined && !main)) return;
  await send(`${base}/${PREFIX}${encodeURIComponent(name)}`, {
    method: "PUT",
    body,
    // Pages ask for ...webp?v=<hash of the file>, so a picture can be cached for good.
    headers: { "content-type": "image/webp", "cache-control": "public, max-age=31536000, immutable" },
  });
  if (++sent % 500 === 0) console.log(`screenshots: ${sent} uploaded`);
});

// A screenshot removed from the repository (a removed template, say) leaves R2 too. Never when the
// folder looks half empty: that is a broken checkout, not a clean-up.
const names = new Set(local.map((n) => PREFIX + n));
const gone = [...remote.keys()].filter((k) => !names.has(k));
const remove = main && local.length >= remote.size / 2 ? gone : [];
await inParallel(remove, (key) => send(`${base}/${PREFIX}${encodeURIComponent(key.slice(PREFIX.length))}`, { method: "DELETE" }));

console.log(`screenshots: ${local.length} in the repository, ${sent} uploaded, ${remove.length} removed from R2`);
