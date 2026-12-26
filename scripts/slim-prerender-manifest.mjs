// Runs right after `next build`, before OpenNext bundles the Worker (buildCommand in open-next.config.ts).
// Next writes one entry per prebuilt page into prerender-manifest.json, and the whole list is bundled into the
// Worker (three times), to be read when an instance starts. Two fields of every entry are only for Vercel's own
// servers (Next's production server and OpenNext never read them) and are most of its size: with thousands of
// template pages that is megabytes to parse. They are taken out here.
import { existsSync, promises as fs } from "fs";
import path from "path";

const UNUSED = ["experimentalBypassFor", "allowHeader"];
const COPIES = [".next/prerender-manifest.json", ".next/standalone/.next/prerender-manifest.json"];

let trimmed = 0;
for (const rel of COPIES) {
  const file = path.join(process.cwd(), rel);
  if (!existsSync(file)) continue;
  const manifest = JSON.parse(await fs.readFile(file, "utf-8"));
  for (const entry of Object.values(manifest.routes)) for (const field of UNUSED) delete entry[field];
  await fs.writeFile(file, JSON.stringify(manifest));
  trimmed++;
  console.log(`${rel}: ${Object.keys(manifest.routes).length} prebuilt routes, ${Math.round((await fs.stat(file)).size / 1024)} KB`);
}
if (!trimmed) console.warn("slim-prerender-manifest: no prerender-manifest.json found, nothing trimmed.");
