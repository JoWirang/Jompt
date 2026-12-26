// Offline check of the AI writer: a fake OpenAI-compatible server that streams, stalls, hangs,
// fails or answers badly, and proof that
//   - a slow model can never keep a visitor waiting longer than the time budget,
//   - the parts of a parallel Spec really are written at the same time,
//   - a part that fails, or answers badly, falls back to the instant text without losing the Spec,
//   - what the owner told us still reaches the Spec when a model drops it,
//   - no secret reaches a log or an error message.
//   npm run ai:check
import { createServer, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { ARCHITECT_SYSTEM } from "../lib/prd/architect";
import { instantAnswer, planParts } from "../lib/prd/ai-parts";
import { parseBlueprint } from "../lib/prd/blueprint";
import { prepareSpec, writeTemplatePrd, type SpecData } from "../lib/prd/template-writer";
import { cleanPrdInput, type PrdInput, type PrdTemplateInfo } from "../lib/prd/types";

process.env.PRD_AI_PROVIDER = "openai";
const KEY = "sk-test-0123456789abcdefXYZ";
process.env.PRD_AI_API_KEY = KEY;
process.env.PRD_AI_TIMEOUT_SEC = "6";
process.env.PRD_AI_FIRST_BYTE_SEC = "1.5";
process.env.PRD_AI_IDLE_SEC = "1";

const tpl: PrdTemplateInfo = {
  slug: "sample", title: "Sample", category: "Portfolio", siteType: "Portfolio", style: "Bold",
  palette: { accent: "#6D28D9", accent2: "#6D28D9", bg: "#F5F2EB", ink: "#141414", muted: "#52525B", surface: "#ECE9E1", chip: "#EFEFEF" },
  sectionTypes: ["hero", "grid"], prompt: "reference prompt",
};
const HOURS = "Every day 07.00 - 21.00";
const ADDRESS = "Jl. Braga No. 12, Bandung";
const clean = cleanPrdInput({ templateSlug: "sample", businessName: "Kopi Senja", description: "A small specialty coffee shop in Bandung that roasts its own beans and sells them online.", audience: "", goal: "", colors: "", tone: "", content: "", extra: "", language: "English", pages: ["Home", "Menu", "About", "Contact"], features: ["Contact form"], facts: { hours: HOURS, address: ADDRESS } });
if (typeof clean === "string") throw new Error(clean);
const input = clean as PrdInput;
const GOOD = writeTemplatePrd(input, tpl).markdown;
const kit = prepareSpec(input, tpl);
const PARTS = planParts(kit, input);

type Behaviour = "stream" | "json" | "hang" | "stall" | "error" | "length" | "leak" | "garbage" | "slow" | "badsample" | "dupes" | "dropfacts" | "notes" | "thinks";
const plan: Record<string, Behaviour> = {};
const delta = (c: string) => `data: ${JSON.stringify({ choices: [{ delta: { content: c } }] })}\n\n`;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// The kit the fake model writes from (a planned Spec has its own), what it says when asked to plan,
// and how it changes its answer in a revision.
let answering = { kit, parts: PARTS };
let planAnswer = "";
let change: (a: string, partId: string) => string = (a) => a;
const asked: string[] = []; // the user message of every part request
const efforts: string[] = []; // "model:reasoning_effort" of every part request
const ART = "Artline: " + "warm paper, oversized serif headlines, one photo per band. ".repeat(12);

// What a model that wrote its part would send: the instant text, marked so a test can tell it from a fallback.
function answerFor(partId: string, how: Behaviour): string {
  const part = answering.parts.find((p) => p.id === partId);
  if (!part) return "";
  let a = instantAnswer(answering.kit, part);
  if (part.keys.length) return `${a.replace(/\n\n(?=## \d+\. )/g, "\n\nAIBODY\n\n")}\n\nAIBODY${part.art && !answering.kit.art ? `\n\n## Art direction\n\n${ART}` : ""}`;
  a = a.replace(/\*\*Headline:\*\* “/g, "**Headline:** “AI ");
  if (how === "badsample") a = a.replace(/\*\*Copy:\*\* “[^”]*”/, "**Copy:** “Example — replace: Add a one-line description of how funds are used.”");
  if (how === "notes") {
    a = a.replace(/\*\*Copy:\*\* “([^”]*)”/, "**Copy:** “$1 **Suggested:** Add a dietary tag to every card.”");
    a = a.replace(/(\*\*Copy:\*\* “[^\n]*\n)/, "$1   - **Reviews:** “**Suggested:** Keep this hidden until three real quotes exist.”\n");
  }
  if (how === "dupes") a = a.replace(/\*\*Headline:\*\* “[^”]*”/g, "**Headline:** “Same headline everywhere”");
  if (how === "dropfacts") a = a.split(HOURS).join("[removed]").split(ADDRESS).join("[removed]");
  return a;
}

const pageParts = PARTS.filter((p) => p.pages.length).map((p) => p.id);
const onPages = (how: Behaviour, model = "a") => Object.fromEntries(pageParts.map((id) => [`${model}/${id}`, how]));
const seenParts: string[] = [];
const server = createServer((req, res: ServerResponse) => {
  let body = "";
  req.on("data", (c) => (body += c));
  req.on("end", async () => {
    const { model, stream, messages, reasoning_effort: effort = "" } = JSON.parse(body) as { model: string; stream?: boolean; reasoning_effort?: string; messages: { role: string; content: string }[] };
    const partId = messages[1]?.content.match(/YOUR TASK — part “([\w-]+)”/)?.[1] ?? "";
    const planning = messages[0]?.content === ARCHITECT_SYSTEM;
    if (partId) {
      seenParts.push(`${model}/${partId}`);
      efforts.push(`${model}:${effort}`);
      asked.push(messages[1].content);
    }
    const how = plan[`${model}/${planning ? "plan" : partId}`] ?? plan[model];
    const text = planning ? planAnswer || "No plan from me." : partId ? change(answerFor(partId, how), partId) : GOOD;
    if (how === "hang") return; // never answers
    if (how === "leak") { // a careless provider that echoes what it was sent, and a tunnel address
      res.writeHead(401, { "content-type": "application/json" });
      return res.end(JSON.stringify({ error: { message: `Invalid key ${req.headers.authorization} (Bearer ${KEY}) for https://abc-def-123.trycloudflare.com/v1/chat/completions via ${process.env.PRD_AI_BASE_URL}` } }));
    }
    if (how === "error") { res.writeHead(502, { "content-type": "application/json" }); return res.end(JSON.stringify({ error: { message: "bad gateway" } })); }
    // A model that spends the whole limit on thinking unless it is told not to think.
    if (how === "thinks" && effort !== "none") {
      res.writeHead(200, { "content-type": "text/event-stream" });
      res.write(`data: ${JSON.stringify({ choices: [{ delta: { reasoning_content: "hmm ".repeat(200) }, finish_reason: "length" }] })}\n\n`);
      return res.end("data: [DONE]\n\n");
    }
    const out = how === "garbage" ? "Sorry, I am not able to write that." : text;
    if (how === "json" || !stream) { res.writeHead(200, { "content-type": "application/json" }); return res.end(JSON.stringify({ choices: [{ message: { content: out }, finish_reason: "stop" }] })); }
    res.writeHead(200, { "content-type": "text/event-stream" });
    if (how === "slow") await sleep(900);
    const cut = how === "stall" ? Math.floor(out.length / 2) : out.length;
    for (let i = 0; i < cut; i += 600) { res.write(delta(out.slice(i, Math.min(cut, i + 600)))); await sleep(5); }
    if (how === "stall") return; // goes quiet half way
    res.write(`data: ${JSON.stringify({ choices: [{ delta: {}, finish_reason: how === "length" ? "length" : "stop" }], usage: { prompt_tokens: 111, completion_tokens: 222 } })}\n\n`);
    res.end("data: [DONE]\n\n");
  });
});

async function main() {
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  process.env.PRD_AI_BASE_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const { writeAiPrd, AiTimeoutError } = await import("../lib/prd/ai-writer");
  const { SYSTEM } = await import("../lib/prd/ai-prompt");
  const { sectionHelp } = await import("../lib/prd/ai-parts");

  let failed = 0;
  const fail = (name: string, msg: string) => { failed += 1; console.error(`FAIL [${name}] ${msg}`); };
  const quiet = <T,>(fn: () => Promise<T>) => async () => {
    const lines: string[] = [];
    const [ol, oe] = [console.log, console.error];
    console.log = (...a: unknown[]) => { lines.push(a.map(String).join(" ")); };
    console.error = (...a: unknown[]) => { lines.push(a.map(String).join(" ")); };
    try { return { value: await fn(), lines }; } finally { console.log = ol; console.error = oe; }
  };
  interface Expect { ok?: boolean; timeout?: boolean; maxSec: number; minSec?: number; check?: (md: string, lines: string[]) => string | null }
  async function run(name: string, models: Record<string, Behaviour>, expect: Expect, o: { parallel?: boolean; signal?: AbortSignal } = {}) {
    Object.keys(plan).forEach((k) => delete plan[k]);
    Object.assign(plan, models);
    process.env.PRD_AI_MODEL = [...new Set(Object.keys(models).map((k) => k.split("/")[0]))].join(",");
    process.env.PRD_AI_PARALLEL = o.parallel ? "1" : "0";
    seenParts.length = 0;
    const t0 = Date.now();
    let out = "ok" as "ok" | "timeout" | "error";
    let md = "";
    const { lines } = await quiet(async () => {
      try { md = (await writeAiPrd(input, tpl, { signal: o.signal })).markdown; } catch (e) { out = e instanceof AiTimeoutError ? "timeout" : "error"; }
    })();
    const sec = (Date.now() - t0) / 1000;
    console.log(`${name}: ${out} in ${sec.toFixed(1)}s`);
    if (sec > expect.maxSec) fail(name, `took ${sec.toFixed(1)}s, limit ${expect.maxSec}s`);
    if (expect.minSec && sec < expect.minSec) fail(name, `took ${sec.toFixed(1)}s, expected at least ${expect.minSec}s`);
    if (expect.ok && out !== "ok") fail(name, `expected a Spec, got ${out}`);
    if (expect.ok && out === "ok" && md.length < 20000) fail(name, "Spec is short");
    if (expect.timeout && out !== "timeout") fail(name, `expected a timeout, got ${out}`);
    if (!expect.ok && !expect.timeout && out !== "error") fail(name, `expected a plain error, got ${out}`);
    if (out === "ok") {
      let at = -1;
      for (const h of ["## 1.", "## 2.", "## 3.", "## 4.", "## 5.", "## 6.", "## 7.", "## 8.", "## 9.", "## 10.", "## 11.", "## Build prompt"]) {
        const i = md.indexOf(h, at + 1);
        if (i < 0) { fail(name, `missing or out of order: ${h}`); break; }
        at = i;
      }
    }
    const why = expect.check?.(md, lines);
    if (why) fail(name, why);
  }
  const aiBodies = (md: string) => (md.match(/AIBODY/g) ?? []).length;
  const aiHeads = (md: string) => (md.match(/\*\*Headline:\*\* “AI /g) ?? []).length;
  const heads = (md: string) => [...md.matchAll(/\*\*Headline:\*\* “([^”]+)”/g)].map((m) => m[1]);

  // ---- the prompts themselves ----
  for (let n = 1; n <= 11; n++) if (!sectionHelp(n)) fail("prompt", `no help text for section ${n}; the one-call prompt changed its layout`);
  if (!/Build prompt: one fenced code block/.test(SYSTEM)) fail("prompt", "the one-call prompt lost its Build prompt rule");
  if (PARTS.length < 4 || PARTS.length > 5) fail("parts", `expected 4 or 5 parts, got ${PARTS.length}`);

  // ---- one request for the whole Spec (PRD_AI_PARALLEL=0) ----
  await run("one call: streams", { a: "stream" }, { ok: true, maxSec: 3 });
  await run("one call: json fallback", { a: "json" }, { ok: true, maxSec: 3 });
  await run("one call: first model hangs, second answers", { a: "hang", b: "stream" }, { ok: true, maxSec: 4 });
  await run("one call: first model stalls mid-answer, second answers", { a: "stall", b: "stream" }, { ok: true, maxSec: 4 });
  await run("one call: first model cut off, second answers", { a: "length", b: "stream" }, { ok: true, maxSec: 3 });
  await run("one call: first errors, second answers", { a: "error", b: "stream" }, { ok: true, maxSec: 3 });
  // Three hanging models must stop at the shared budget (6s), not 3 x 6s or 3 x 280s.
  await run("one call: all models hang", { a: "hang", b: "hang", c: "hang" }, { timeout: true, maxSec: 7 });
  await run("one call: all models error", { a: "error", b: "error" }, { maxSec: 3 });

  // ---- the Spec written in parts ----
  const P = { parallel: true };
  await run("parts: all answer well", { a: "stream" }, {
    ok: true, maxSec: 3,
    check: (md) => {
      if (aiBodies(md) !== 10) return `expected the 10 numbered sections written by the model, found ${aiBodies(md)}`;
      if (aiHeads(md) < 10) return `the page headlines are not the model's (${aiHeads(md)})`;
      if (!md.includes("```text\nBuild a polished")) return "the Build prompt is not assembled in code";
      if (!md.slice(md.indexOf("## Build prompt")).includes("Headline: “AI ")) return "the Build prompt does not carry the model's page copy";
      if (md.includes("**Template layout:**") === false) return "the template layout lines are missing";
      return null;
    },
  }, P);
  if (seenParts.length !== PARTS.length) fail("parts: all answer well", `${seenParts.length} requests for ${PARTS.length} parts`);
  // Written at the same time: each part waits 0.9 s before its first word, so one after another would be 3.6 s or more.
  await run("parts: written at the same time", { a: "slow" }, { ok: true, maxSec: 2.4, minSec: 0.8 }, P);
  await run("parts: json answers", { a: "json" }, { ok: true, maxSec: 3 }, P);
  await run("parts: first model hangs, second answers every part", { a: "hang", b: "stream" }, {
    ok: true, maxSec: 6,
    check: (md) => (aiBodies(md) === 10 ? null : `expected every part from the second model, found ${aiBodies(md)} sections`),
  }, P);
  await run("parts: one part fails on every model, the rest stay", { "a/design": "error", a: "stream" }, {
    ok: true, maxSec: 3,
    check: (md, lines) => {
      if (aiBodies(md) !== 7) return `expected the other 7 sections from the model, found ${aiBodies(md)}`;
      if (!md.includes("## 7. Design direction") || !md.includes("**Design translation.**")) return "section 7 did not fall back to the instant text";
      if (!lines.some((l) => /AI part failed: design/.test(l))) return "the failed part was not logged";
      return null;
    },
  }, P);
  efforts.length = 0;
  await run("parts: a model that only thinks is asked again without thinking", { "deepseek-x": "thinks" }, {
    ok: true, maxSec: 3,
    check: (md) => (aiBodies(md) === 10 ? null : `expected every part from the model, found ${aiBodies(md)} sections`),
  }, P);
  if (efforts.filter((e) => e === "deepseek-x:low").length !== PARTS.length || efforts.filter((e) => e === "deepseek-x:none").length !== PARTS.length)
    fail("thinking", `expected one "low" and one "none" request per part, got ${efforts.join(" ")}`);
  efforts.length = 0;
  await run("parts: other models are sent no reasoning setting", { a: "stream" }, { ok: true, maxSec: 3 }, P);
  if (efforts.some((e) => e !== "a:")) fail("thinking", `a reasoning setting was sent: ${efforts.join(" ")}`);
  // A Spec needs at least three parts (and 60 %) written by the model; one more failure than that is not delivered.
  const need = Math.max(3, Math.ceil(PARTS.length * 0.6));
  const dead = Object.fromEntries(PARTS.slice(0, PARTS.length - need + 1).map((p) => [`a/${p.id}`, "error" as Behaviour]));
  await run(`parts: ${PARTS.length - need + 1} of ${PARTS.length} parts fail, the Spec is not delivered`, { ...dead, a: "stream" }, { maxSec: 3 }, P);
  const alive = Object.fromEntries(PARTS.slice(0, PARTS.length - need).map((p) => [`a/${p.id}`, "error" as Behaviour]));
  await run(`parts: ${PARTS.length - need} of ${PARTS.length} parts fail, the Spec is still delivered`, { ...alive, a: "stream" }, { ok: true, maxSec: 3 }, P);
  await run("parts: the pages come back as nonsense on the first model, the second fixes it", { ...onPages("garbage"), a: "stream", b: "stream" }, {
    ok: true, maxSec: 3,
    check: (md) => (aiHeads(md) >= 10 ? null : `the second model's pages are missing (${aiHeads(md)} headlines)`),
  }, P);
  await run("parts: the pages are nonsense on every model, instant pages are used", { ...onPages("garbage"), a: "stream" }, {
    ok: true, maxSec: 3,
    check: (md) => (aiHeads(md) === 0 && aiBodies(md) === 10 ? null : `expected instant pages and 10 model sections, found ${aiHeads(md)} model headlines and ${aiBodies(md)} sections`),
  }, P);
  await run("parts: an instruction written as a sample is replaced", { a: "badsample" }, {
    ok: true, maxSec: 3,
    check: (md) => (/Add a one-line description of how funds are used/.test(md) ? "the instruction reached the Spec" : /AI /.test(md) ? null : "the page text is gone"),
  }, P);
  await run("parts: notes to the owner stay out of the Build prompt", { a: "notes" }, {
    ok: true, maxSec: 3,
    check: (md) => {
      const build = md.slice(md.indexOf("## Build prompt"));
      if (/Suggested:/.test(build)) return "a Suggested: note reached the Build prompt";
      return md.slice(0, md.indexOf("## Build prompt")).includes("Add a dietary tag to every card") ? null : "the note should stay in the Spec for the owner";
    },
  }, P);
  await run("parts: the same headline on every page is made unique", { a: "dupes" }, {
    ok: true, maxSec: 3,
    check: (md) => {
      const h = heads(md);
      const same = h.filter((x) => x === "Same headline everywhere").length;
      return same <= 1 && new Set(h).size >= h.length - 1 ? null : `${same} sections kept the same headline`;
    },
  }, P);
  await run("parts: a model that drops the owner's facts does not lose them", { a: "dropfacts" }, {
    ok: true, maxSec: 3,
    check: (md, lines) => {
      const pages = md.slice(md.indexOf("## 5."), md.indexOf("## 6."));
      const build = md.slice(md.indexOf("## Build prompt"));
      if (!pages.includes(HOURS) || !pages.includes(ADDRESS)) return `section 5 lost: ${pages.includes(HOURS) ? "" : "hours "}${pages.includes(ADDRESS) ? "" : "address"}`;
      if (!build.includes(HOURS) || !build.includes(ADDRESS)) return "the Build prompt lost an owner fact";
      return lines.some((l) => /lost the owner's fact/.test(l)) ? null : "the repair was not logged";
    },
  }, P);
  // Every model hanging: the budget (6 s) ends it once, not once per part.
  await run("parts: all models hang", { a: "hang", b: "hang", c: "hang" }, { timeout: true, maxSec: 7 }, P);
  await run("parts: all models error", { a: "error", b: "error" }, { maxSec: 3 }, P);

  // ---- nothing an error quotes may carry the key or the tunnel address into a log or an error message ----
  for (const parallel of [false, true]) {
    const lines: string[] = [];
    const orig = console.error;
    console.error = (...a: unknown[]) => { lines.push(a.map(String).join(" ")); };
    let thrown = "";
    Object.keys(plan).forEach((k) => delete plan[k]);
    Object.assign(plan, { a: "leak" });
    process.env.PRD_AI_MODEL = "a";
    process.env.PRD_AI_PARALLEL = parallel ? "1" : "0";
    try { await writeAiPrd(input, tpl); } catch (e) { thrown = e instanceof Error ? e.message : String(e); }
    console.error = orig;
    const all = `${thrown}\n${lines.join("\n")}`;
    const bad = [KEY, "abc-def-123", "trycloudflare", process.env.PRD_AI_BASE_URL as string, "127.0.0.1"].filter((x) => all.includes(x));
    console.log(`secrets in logs and errors (${parallel ? "parts" : "one call"}): ${bad.length ? "FOUND" : "none"}`);
    if (!thrown) fail("redaction", "the leaky provider should have made it fail");
    if (bad.length) fail("redaction", `leaked: ${bad.join(", ")}`);
    if (!/hidden|\[url\]/.test(all)) fail("redaction", "expected the hidden markers in the log text");
  }
  const ctl = new AbortController();
  setTimeout(() => ctl.abort(), 700);
  await run("visitor leaves (one call)", { a: "hang", b: "hang" }, { maxSec: 2 }, { signal: ctl.signal });
  const ctl2 = new AbortController();
  setTimeout(() => ctl2.abort(), 700);
  await run("visitor leaves (parts)", { a: "hang", b: "hang" }, { maxSec: 2 }, { parallel: true, signal: ctl2.signal });

  // ---- a model plans the site first, and a finished Spec can be revised ----
  const { reviseAiPrd } = await import("../lib/prd/ai-writer");
  const sec = (title: string, look: string) => ({ title, purpose: `What ${title.toLowerCase()} is for.`, look });
  const planned = {
    kind: "food", second: null, format: "multi-page",
    pages: [
      { name: "Home", sections: [sec("Hero", "Full-bleed photo with a huge headline."), sec("Roast board", "A ruled list, two columns."), sec("Visit us", "Map beside large hours."), sec("Closing call to action", "One wide band.")] },
      { name: "Menu", sections: [sec("Hero", "Type only, left aligned."), sec("Seasonal picks", "Staggered cards."), sec("Closing call to action", "One wide band.")] },
      { name: "Our roastery", sections: [sec("Hero", "Split screen."), sec("The roaster", "Large portrait with a caption."), sec("Closing call to action", "One wide band.")] },
    ],
    features: ["Contact form", "Bean subscription"],
    facts: { hours: HOURS, menu: "A dish nobody mentioned - Rp 99.000" },
  };
  planAnswer = JSON.stringify(planned);
  const parsed = parseBlueprint(planAnswer, { input, chosenPages: null, format: "auto" }, "food");
  if (parsed.facts?.menu) fail("plan", "a fact the owner never wrote was accepted");
  if (parsed.facts?.hours !== HOURS) fail("plan", "the owner's own fact was lost");
  // The form sent these pages as suggestions, so the plan may choose others.
  const free = { ...input, ownPages: false };
  const planKit = prepareSpec(free, tpl, { blueprint: parsed });
  answering = { kit: planKit, parts: planParts(planKit, planKit.brief.input) };

  let first: SpecData | undefined;
  let firstMd = "";
  const spec = async (models: Record<string, Behaviour>, fn: () => Promise<{ markdown: string; data?: object }>) => {
    Object.keys(plan).forEach((k) => delete plan[k]);
    Object.assign(plan, models);
    process.env.PRD_AI_MODEL = [...new Set(Object.keys(models).map((k) => k.split("/")[0]))].join(",");
    process.env.PRD_AI_PARALLEL = "1";
    asked.length = 0;
    let md = "", data: SpecData | undefined, error = "";
    await quiet(async () => {
      try {
        const r = await fn();
        md = r.markdown;
        data = r.data as SpecData | undefined;
      } catch (e) {
        error = e instanceof Error ? e.message : String(e);
      }
    })();
    return { md, data, error };
  };

  {
    const r = await spec({ a: "stream" }, () => writeAiPrd(free, tpl));
    const name = "plan: the model's pages, sections, features and art are used";
    console.log(`${name}: ${r.error ? "error" : "ok"}`);
    first = r.data;
    firstMd = r.md;
    const build = r.md.slice(r.md.indexOf("## Build prompt"));
    if (r.error || !r.data) fail(name, r.error || "no data to revise later");
    for (const want of ["PAGE Our roastery (/our-roastery)", "Roast board", "Layout: A ruled list, two columns.", "ART DIRECTION\nArtline:", "Headline: “AI "])
      if (!build.includes(want)) fail(name, `the Build prompt is missing ${JSON.stringify(want)}`);
    if (!r.md.includes("**Bean subscription**")) fail(name, "the planned feature is missing");
    if (!build.includes(HOURS) || !build.includes(ADDRESS)) fail(name, "an owner fact is missing");
    if (r.md.includes("Rp 99.000")) fail(name, "an invented fact reached the Spec");
  }

  if (first) {
    const previous = first;
    const instruction = "Make the Home hero much more dramatic.";
    const restyled = structuredClone(planned);
    restyled.pages[0].sections[0].look = "Near-black stage, one giant headline, slow zoom.";
    planAnswer = JSON.stringify(restyled);
    const revKit = prepareSpec(previous.input, tpl, {
      blueprint: parseBlueprint(planAnswer, { input: previous.input, chosenPages: null, format: "auto" }, "food", instruction),
      previous,
    });
    answering = { kit: revKit, parts: planParts(revKit, revKit.brief.input) };
    // The model rewrites one headline, and (wrongly) cuts one paragraph to a single word.
    const thin = previous.pages[1].sections.find((x) => x.copy)!.copy!;
    change = (a) => a.replace("**Headline:** “AI ", "**Headline:** “NEW ").split(`“${thin}”`).join("“Ok.”");

    const r = await spec({ a: "stream" }, () => reviseAiPrd({ instruction, previous }, tpl));
    const name = "revision: the change is applied, the rest is kept, nothing gets thinner";
    console.log(`${name}: ${r.error ? "error" : "ok"}`);
    const build = r.md.slice(r.md.indexOf("## Build prompt"));
    if (r.error) fail(name, r.error);
    if (!build.includes("Near-black stage")) fail(name, "the new look is missing");
    if (!build.includes("Headline: “NEW ")) fail(name, "the rewritten headline is missing");
    if (!build.includes(thin)) fail(name, "a paragraph came back thinner and was not kept");
    if (build.includes("Text: “Ok.”")) fail(name, "the thin paragraph reached the Build prompt");
    if (!build.includes("ART DIRECTION\nArtline:")) fail(name, "the art direction was lost");
    if (r.md.length < firstMd.length * 0.95) fail(name, `the revised Spec is shorter: ${r.md.length} against ${firstMd.length}`);
    if (!asked.length || !asked.every((u) => u.includes("REVISION") && u.includes("CURRENT VERSION OF YOUR PART") && u.includes(instruction)))
      fail(name, "a part was not given the change and its current text");

    // Free and counted, so all or nothing: a failed part or a failed plan delivers no Spec.
    const half = await spec({ "a/design": "error", a: "stream" }, () => reviseAiPrd({ instruction, previous }, tpl));
    console.log(`revision: one part fails: ${half.error ? "not delivered" : "delivered"}`);
    if (!half.error) fail("revision: one part fails", "a half-updated Spec was delivered");
    const nonsense = await spec({ "a/plan": "garbage", a: "stream" }, () => reviseAiPrd({ instruction, previous }, tpl));
    planAnswer = "";
    const unplanned = await spec({ a: "stream" }, () => reviseAiPrd({ instruction, previous }, tpl));
    console.log(`revision: the plan fails: ${unplanned.error ? "not delivered" : "delivered"}`);
    if (!unplanned.error || nonsense.md === undefined) fail("revision: the plan fails", "a Spec was delivered without a plan");
  }
  change = (a) => a;
  answering = { kit, parts: PARTS };

  server.close();
  if (failed) { console.error(`${failed} check(s) failed`); process.exit(1); }
  console.log("all AI writer checks passed");
  process.exit(0);
}
main().catch((e) => { console.error(e); process.exit(1); });
