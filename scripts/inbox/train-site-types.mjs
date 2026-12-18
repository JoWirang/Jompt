// Builds scripts/inbox/site-type-model.json: a small keyword model that guesses a
// template's site type (Food & Drink, Finance, ...) when an inbox file does not say.
// It learns from the labels already in data/prompts/shards.
//
//   node scripts/inbox/train-site-types.mjs          # write the model, print holdout accuracy
//
// Retrain after a large import if the guesses look off. Header `siteType:` always wins.
import { promises as fs } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA = path.join(ROOT, "data", "prompts");
const tokenize = (s) => s.toLowerCase().match(/[a-z][a-z0-9]{2,}/g) ?? [];

function features(r) {
  let host = "";
  try { host = new URL(r.sourceUrl).hostname; } catch { /* no host */ }
  return new Set([...tokenize(r.title), ...tokenize(host), ...tokenize(r.prompt.slice(0, 4000))]);
}

function train(rows, { minDf = 8, perClass = 45, minWeight = 0.7 } = {}) {
  const types = [...new Set(rows.map((r) => r.type))].sort();
  const n = Object.fromEntries(types.map((t) => [t, 0]));
  const dfAll = new Map();
  const dfType = Object.fromEntries(types.map((t) => [t, new Map()]));
  for (const r of rows) {
    n[r.type]++;
    for (const f of r.feats) {
      dfAll.set(f, (dfAll.get(f) ?? 0) + 1);
      dfType[r.type].set(f, (dfType[r.type].get(f) ?? 0) + 1);
    }
  }
  const N = rows.length;
  const chosen = {};
  for (const t of types) {
    const scored = [];
    for (const [f, dfa] of dfAll) {
      if (dfa < minDf) continue;
      const inT = dfType[t].get(f) ?? 0;
      if (inT < 4) continue;
      const pIn = (inT + 0.5) / (n[t] + 1);
      const pOut = (dfa - inT + 0.5) / (N - n[t] + 1);
      const w = Math.log(pIn / pOut);
      if (w >= minWeight) scored.push([f, w, w * Math.sqrt(inT)]);
    }
    scored.sort((a, b) => b[2] - a[2]);
    for (const [f, w] of scored.slice(0, perClass)) (chosen[f] ??= {})[t] = Number(w.toFixed(2));
  }
  const prior = Object.fromEntries(types.map((t) => [t, Number((0.3 * Math.log(n[t] / N)).toFixed(2))]));
  return { types, prior, weights: chosen };
}

function predict(model, feats) {
  const score = { ...model.prior };
  for (const f of feats) for (const [t, w] of Object.entries(model.weights[f] ?? {})) score[t] += w;
  return Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];
}

const manifest = JSON.parse(await fs.readFile(path.join(DATA, "index.json"), "utf-8"));
const rows = [];
for (const shard of manifest.shards) {
  for (const r of JSON.parse(await fs.readFile(path.join(DATA, shard), "utf-8")).items) {
    // Mobbin screens are always "Mobile App" and the 24 early seeds are not real sites.
    if (!r.siteType || r.gallery === "mobbin" || r.id.startsWith("fp-")) continue;
    rows.push({ type: r.siteType, feats: features(r) });
  }
}

// Holdout check: train on every other row, test on the rest.
const trainRows = rows.filter((_, i) => i % 2 === 0);
const testRows = rows.filter((_, i) => i % 2 === 1);
const m = train(trainRows);
const hit = testRows.filter((r) => predict(m, r.feats) === r.type).length;
const baseline = Math.max(...Object.values(rows.reduce((a, r) => ((a[r.type] = (a[r.type] ?? 0) + 1), a), {}))) / rows.length;
console.log(`holdout accuracy ${(100 * hit / testRows.length).toFixed(1)}% on ${testRows.length} rows (always guessing the biggest type: ${(100 * baseline).toFixed(1)}%)`);

const model = train(rows);
model.types.push("Mobile App");
model.prior["Mobile App"] = -9;
await fs.writeFile(path.join(ROOT, "scripts", "inbox", "site-type-model.json"), JSON.stringify(model));
console.log(`model written: ${Object.keys(model.weights).length} keywords for ${model.types.length} types`);
