import { promises as fs } from "fs";
import path from "path";

// Reads the app's data files (data/prompts/*, sites/*/*/index.html) on any host.
//
// On a Node server (`next start`, `next dev`) they are plain files.
// On Cloudflare Workers there is no file system: scripts/cloudflare-assets.mjs
// copies them into the Worker's static assets under /_files/, and they are
// read through the ASSETS binding instead. HTML files are stored with an
// extra .txt so the asset server serves them as-is instead of redirecting
// /index.html to the folder URL.
const CF_CONTEXT = Symbol.for("__cloudflare-context__");

interface AssetsBinding {
  fetch(input: string | URL | Request): Promise<Response>;
}

function cloudflareAssets(): AssetsBinding | null {
  const ctx = (globalThis as Record<symbol, { env?: { ASSETS?: AssetsBinding } } | undefined>)[CF_CONTEXT];
  return ctx?.env?.ASSETS ?? null;
}

export function onCloudflare(): boolean {
  return cloudflareAssets() !== null;
}

// rel is relative to the project root, e.g. "data/prompts/index.json".
// Returns null when the file does not exist.
export async function readDataFile(rel: string): Promise<string | null> {
  const assets = cloudflareAssets();
  if (assets) {
    const res = await assets.fetch(new URL(`/_files/${rel}${rel.endsWith(".html") ? ".txt" : ""}`, "https://assets.local"));
    return res.ok ? res.text() : null;
  }
  try {
    return await fs.readFile(path.join(process.cwd(), rel), "utf-8");
  } catch {
    return null;
  }
}
