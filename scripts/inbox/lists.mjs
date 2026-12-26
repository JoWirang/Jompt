// Writes the two reference lists the agents read at the root of the inbox branch, from the
// catalog in data/: the fictional names already in use, and the published prompts that still
// carry working notes or Indonesian text. ci.sh runs it after every import.
//   node scripts/inbox/lists.mjs --out <folder>
import { promises as fs } from "node:fs";
import path from "node:path";
import { brandName, workingNotes } from "./lib.mjs";

const at = process.argv.indexOf("--out");
if (at < 0 || !process.argv[at + 1]) throw new Error("usage: lists.mjs --out <folder>");
const out = process.argv[at + 1];
const DATA = path.join(process.cwd(), "data", "prompts");
const readJson = async (f) => JSON.parse(await fs.readFile(f, "utf-8"));

const records = [];
for (const shard of (await readJson(path.join(DATA, "index.json"))).shards) {
  for (const r of (await readJson(path.join(DATA, shard))).items) if (!String(r.id).startsWith("fp-")) records.push(r);
}

const names = new Map(); // lower case -> { name, count }
for (const r of records) {
  const name = brandName(r.title);
  const entry = names.get(name.toLowerCase()) ?? { name, count: 0 };
  entry.count++;
  names.set(name.toLowerCase(), entry);
}
const nameLines = [...names.keys()].sort().map((k) => {
  const { name, count } = names.get(k);
  return count > 1 ? `${name}  [${count}x]` : name;
});

const flagged = records
  .map((r) => ({ r, marks: workingNotes(r.prompt) }))
  .filter(({ marks }) => marks.notes || marks.indonesian)
  .map(({ r, marks }) => `${marks.indonesian ? "[id] " : ""}${r.gallery}/${r.slug} (${r.author})`)
  // Indonesian first: the suggested order for remaking them
  .sort((a, b) => Number(b.startsWith("[id]")) - Number(a.startsWith("[id]")) || a.localeCompare(b));

await fs.writeFile(path.join(out, "SINKRON-nama-terpakai.txt"), [
  `Nama merek fiktif yang sudah terpakai di katalog (${names.size} nama). Diperbarui otomatis tiap import.`,
  "Jangan dipakai lagi untuk situs lain. Angka di belakang = sudah dipakai lebih dari satu kali.",
  "", ...nameLines, "",
].join("\n"));
await fs.writeFile(path.join(out, "SINKRON-daftar-prompt.txt"), [
  `Prompt publik yang masih berisi catatan kerja internal atau teks Indonesia (${flagged.length} file). Diperbarui otomatis tiap import.`,
  "Format: galeri/slug (penulis). [id] = berisi spesifikasi bahasa Indonesia. Yang sudah diremake bersih hilang sendiri dari daftar.",
  "", ...flagged, "",
].join("\n"));
console.log(`lists: ${names.size} names, ${flagged.length} prompts with notes`);
