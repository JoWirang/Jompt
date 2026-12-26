// Offline check of the instant Spec writer: builds Specs for several kinds of
// site and fails when the structure, the language or the variety is off.
//   npx tsx scripts/check-spec.ts            (prints a summary)
//   npx tsx scripts/check-spec.ts --write    (also writes the Specs to /tmp/specs)
import { mkdirSync, writeFileSync } from "node:fs";
import { assembleParts, partsPrompts } from "../lib/prd/ai-parts";
import { aiPromptFor, finishSpec } from "../lib/prd/ai-writer";
import { designDigest, parseBlueprint } from "../lib/prd/blueprint";
import { motionText, placeSections, referenceBuild } from "../lib/prd/reference-build";
import { analyseBrief } from "../lib/prd/brief";
import { planPalette } from "../lib/prd/palette";
import { dropAiTells } from "../lib/prd/reference";
import { ARCHETYPES, MORE_MOODS, detectArchetype, moodPool, PALETTE_PREFIX } from "../lib/prd/suggest";
import { readiness, reconcile } from "../lib/prd/subject";
import { prepareSpec, writeTemplatePrd } from "../lib/prd/template-writer";
import { cleanPrdInput, type PrdInput, type PrdTemplateInfo } from "../lib/prd/types";

const tpl: PrdTemplateInfo = {
  slug: "sample",
  title: "Sample Reference",
  category: "Portfolio",
  siteType: "Portfolio",
  style: "Bold",
  palette: { accent: "#6D28D9", accent2: "#6D28D9", bg: "#F5F2EB", ink: "#141414", muted: "#52525B", surface: "#ECE9E1", chip: "#EFEFEF" },
  sectionTypes: ["hero", "stats", "features", "grid", "steps", "cta"],
  prompt: "reference prompt",
};

const base = { templateSlug: "sample", audience: "", goal: "", colors: "", tone: "", content: "", extra: "", language: "English" };
const cases: Record<string, Partial<PrdInput> & { businessName: string; description: string }> = {
  faljo: {
    businessName: "Faljo and Momoy",
    description: "Faljo and Momoy are two characters on the Faljo Momoy YouTube channel, which makes funny videos about healthy living.",
    pages: ["Home", "About", "Contact"], features: ["Contact form"],
  },
  kopi: {
    businessName: "Kopi Senja",
    description: "A small specialty coffee shop in Bandung that roasts its own beans and sells them online. We want people to see the menu, find the shop and order beans.",
    audience: "Students and young professionals nearby", goal: "Order beans online or visit the shop", tone: "Warm",
    pages: ["Home", "Menu", "About", "Contact"], features: ["Online shop", "Maps / locations", "Contact form"],
  },
  rani: {
    businessName: "Studio Rani",
    description: "Desainer brand dan web freelance yang membantu bisnis kecil tampil profesional secara online.",
    audience: "Pemilik usaha kecil", goal: "Menyewa saya untuk sebuah proyek", tone: "Minimal", language: "Indonesian (Bahasa Indonesia)",
    pages: ["Home", "Portfolio", "About", "Contact"], features: ["Portfolio / gallery", "Contact form", "Testimonials / reviews"],
  },
  catatku: {
    businessName: "Catatku",
    description: "A simple expense tracking app for freelancers that scans receipts and builds a monthly summary.",
    goal: "Join the waitlist", colors: "dark navy and bright yellow, dark background", tone: "Professional",
    pages: ["Home", "Pricing", "FAQ", "Contact"], features: ["Pricing table", "Newsletter signup", "App download links"],
  },
  klinik: {
    businessName: "Klinik Sehat Bersama",
    description: "Klinik keluarga di lingkungan dengan dua dokter dan satu ruang gigi. Pasien bisa melihat layanan dan jam buka lalu membuat janji.",
    colors: "Keep the template's colours", language: "Indonesian (Bahasa Indonesia)",
    pages: ["Home", "Services", "FAQ", "Contact"], features: ["Booking / appointments", "Maps / locations", "WhatsApp chat button"],
  },
  vague: { businessName: "Acme", description: "We do stuff for people.", pages: [], features: [] },
  // The paid Spec that read as generic: a game, with food-menu and booking choices inherited from the template.
  mcgogo: {
    businessName: "MC Gogo",
    description: "An online game that like a chess game but using hero with different gameplay",
    audience: "person who likes game", goal: "play the game", colors: "brown",
    pages: ["Home", "About", "Menu", "Videos", "Products"], features: ["Contact form", "Testimonials / reviews", "Booking / appointments", "Video / YouTube embed"],
  },
  mcgogoFacts: {
    businessName: "MC Gogo",
    description: "An online game that like a chess game but using hero with different gameplay",
    audience: "person who likes game", goal: "play the game", colors: "brown",
    pages: ["Home", "How to play", "Characters", "Community", "Videos"], features: ["Video / YouTube embed", "Social media links"],
    facts: {
      link: "https://mcgogo.example/play",
      rules: "Each player picks three heroes\nHeroes take turns on a 6x6 board\nA hero moves by its own pattern\nCapture the rival king to win",
      heroes: "Blaze — fast, attacks in a straight line\nTerra — slow, protects its neighbours\nWisp — jumps over other heroes",
      platform: "Web browser and Android, free to play",
      community: "https://discord.gg/mcgogo",
      contact: "hello@mcgogo.example",
    },
  },
};

let failed = 0;
const fail = (id: string, msg: string) => { failed += 1; console.error(`FAIL [${id}] ${msg}`); };
if (process.argv.includes("--write")) mkdirSync("/tmp/specs", { recursive: true });

for (const [id, c] of Object.entries(cases)) {
  const clean = cleanPrdInput({ ...base, ...c });
  if (typeof clean === "string") { fail(id, `input rejected: ${clean}`); continue; }
  const { markdown: md } = writeTemplatePrd(clean as PrdInput, tpl);
  if (process.argv.includes("--write")) writeFileSync(`/tmp/specs/${id}.md`, md);

  let at = -1;
  for (const h of ["# Website Spec", "## 1.", "## 2.", "## 3.", "## 4.", "## 5.", "## 6.", "## 7.", "## 8.", "## 9.", "## 10.", "## 11.", "## Build prompt"]) {
    const i = md.indexOf(h, at + 1);
    if (i < 0) { fail(id, `missing or out of order: ${h}`); break; }
    at = i;
  }
  const block = md.slice(md.indexOf("## Build prompt")).match(/```[a-z]*\n([\s\S]*?)```/);
  if (!block || block[1].length < 1500) fail(id, "build prompt missing or too short");
  if (/\{[a-zA-Z]+\}/.test(md)) fail(id, `unfilled placeholder: ${md.match(/\{[a-zA-Z]+\}/)?.[0]}`);
  if (/undefined|NaN|\[object/.test(md)) fail(id, "undefined/NaN in output");

  const heads = [...md.matchAll(/\*\*Headline:\*\* “([^”]+)”/g)].map((m) => m[1]);
  const dup = heads.find((h, i) => heads.indexOf(h) !== i);
  if (dup) fail(id, `headline repeated: ${dup}`);

  const sec5 = md.slice(md.indexOf("## 5."), md.indexOf("## 6."));
  const nameHits = sec5.split(clean.businessName).length - 1;
  const secCount = (sec5.match(/^\d+\. \*\*/gm) ?? []).length;
  if (nameHits > secCount * 0.9) fail(id, `business name too frequent in section 5: ${nameHits} in ${secCount} sections`);

  if (/\| ✓|\(below target/.test(md) && /below target/.test(md)) fail(id, "a contrast check is below target");
  if (/Indonesian/i.test(clean.language) && !/Hubungi|Kirim pesan|Beranda/.test(md)) fail(id, "Indonesian copy missing");
  // The AI writer's completeness check: accepts a good Spec, repairs a missing section 11, rejects a cut-off one.
  const brief = analyseBrief(clean as PrdInput, tpl);
  try {
    const ok = finishSpec("```markdown\n" + md + "\n```", brief);
    if (!ok.includes("## 11.")) fail(id, "finishSpec lost section 11");
    const no11 = finishSpec(md.replace(/## 11\.[\s\S]*?(?=## Build prompt)/, ""), brief);
    if (!no11.includes("## 11. Suggestions")) fail(id, "finishSpec did not add section 11");
  } catch (e) { fail(id, `finishSpec rejected a good Spec: ${e instanceof Error ? e.message : e}`); }
  let rejected = false;
  try { finishSpec(md.slice(0, md.indexOf("## 7.")), brief); } catch { rejected = true; }
  if (!rejected) fail(id, "finishSpec accepted a cut-off Spec");
  const prompt = aiPromptFor(clean as PrdInput, tpl);
  if (id === "faljo" && process.argv.includes("--write")) writeFileSync("/tmp/specs/faljo-ai-prompt.txt", `${prompt.system}\n\n=====\n\n${prompt.user}`);
  console.log(`${id}: ${md.length} chars, ${secCount} sections, name x${nameHits}, headlines ${heads.length} (${new Set(heads).size} unique)`);
}

// ---- palette variety: every palette is readable, and different subjects get different palettes ----
let palettes = 0;
for (const a of ARCHETYPES) {
  for (const mood of moodPool(a)) {
    const plan = planPalette({ colors: "", tone: "", archetype: a, template: null, lang: "en", mood });
    palettes += 1;
    for (const c of plan.checks) if (!c.pass) fail(`palette ${a.id}/${mood.name[0]}`, `${c.label} is ${c.ratio.toFixed(2)}:1`);
  }
  if (moodPool(a).length < 2 && a.id !== "general") fail(`palette ${a.id}`, "only one palette for this kind of site");
}
for (const [kind, moods] of Object.entries(MORE_MOODS)) if (moods.length < 2 && kind !== "general") fail(`palette ${kind}`, "fewer than two extra palettes");
const arch = (id: string) => ARCHETYPES.find((x) => x.id === id) ?? ARCHETYPES[0];
const lead = (id: string, tone: string, text: string, name: string, colors = "") =>
  planPalette({ colors, tone, archetype: arch(id), template: null, lang: "en", text, seed: name });
// Same kind of site, different subject or tone: not always the same palette.
const food = [lead("food", "", "A burger and noodle street food stall", "Warung Pedas"), lead("food", "", "Fresh vegan salad and juice bar", "Hijau"), lead("food", "Premium", "Cocktail bar and steak house", "Ember")];
if (new Set(food.map((x) => x.moodName)).size < 3) fail("palette variety", `food shops all look alike: ${food.map((x) => x.moodName).join(", ")}`);
// With no cue at all the kind of site's own default leads; when a tone fits several palettes equally, the name breaks the tie.
const names = ["Alpha", "Bravo", "Cakra", "Dika", "Elmo", "Fajar", "Gita", "Hana", "Indra", "Joko", "Kala", "Lintang"].map((n) => lead("shop", "Warm", "A small online shop", n).moodName);
if (new Set(names).size < 2) fail("palette variety", "the business name never breaks a tie between equally fitting palettes");
const bare = ["Alpha", "Bravo", "Cakra", "Dika"].map((n) => lead("education", "", "A generic business", n).moodName);
if (new Set(bare).size !== 1 || /kids/i.test(bare[0])) fail("palette variety", `no cue should give the default palette, got ${[...new Set(bare)].join(", ")}`);
if (lead("creator", "Energetic", "A gaming channel", "X").moodName === lead("creator", "Calm", "A cooking channel for kids", "X").moodName) fail("palette variety", "tone and topic do not change the palette");
// Every plan offers alternatives when the owner gave no colours, and none when they did.
const free = lead("shop", "", "A handmade ceramic shop", "Tanah");
if (free.alternatives.length !== 2) fail("palette alternatives", `expected 2, got ${free.alternatives.length}`);
if (free.alternatives.some((x) => x.name === free.moodName)) fail("palette alternatives", "an alternative repeats the main palette");
for (const x of free.alternatives) for (const c of x.checks) if (!c.pass) fail("palette alternatives", `${x.name}: ${c.label} is ${c.ratio.toFixed(2)}:1`);
if (lead("shop", "", "A ceramic shop", "Tanah", "navy and gold").alternatives.length !== 0) fail("palette alternatives", "alternatives shown although the owner gave colours");
// Tapping an alternative in the form writes "Palette: <name>"; it must lead the plan.
const alt = free.alternatives[0];
const picked = lead("shop", "", "A handmade ceramic shop", "Tanah", `${PALETTE_PREFIX}${alt.name}`);
if (picked.moodName !== alt.name || !picked.picked) fail("palette pick", `picked ${alt.name} but got ${picked.moodName}`);
if (picked.alternatives.some((x) => x.name === picked.moodName)) fail("palette pick", "picked palette is listed as its own alternative");
// The Spec itself shows the alternatives, and the AI brief carries them.
{
  const clean = cleanPrdInput({ ...base, businessName: "Tanah Kita", description: "A handmade ceramic shop selling mugs and bowls made by two potters, with a small online shop.", pages: ["Home", "Shop", "Contact"], features: ["Online shop"] });
  if (typeof clean !== "string") {
    const spec = writeTemplatePrd(clean as PrdInput, tpl).markdown;
    if (!spec.includes("Alternative palettes")) fail("palette spec", "Spec does not list alternative palettes");
    if (!aiPromptFor(clean as PrdInput, tpl).user.includes("Alternative palettes")) fail("palette spec", "AI brief does not list alternative palettes");
  }
}
console.log(`palettes: ${palettes} checked for contrast`);

// ---- kind of site: an online game is a product, a game store is a shop, a gaming channel is a channel ----
for (const [text, want] of [
  ["MC Gogo . An online game that like a chess game but using hero with different gameplay", "game"],
  ["Pixel Quest . A mobile puzzle game for kids", "game"],
  ["Tokoku . A game store that sells video games and consoles", "shop"],
  ["Faljo . YouTube channel with funny videos about gaming", "creator"],
  ["Zed . Kami membantu orang lain mewujudkan idenya", "general"],
] as const) {
  const got = detectArchetype(text);
  if (got !== want) fail("kind of site", `"${text.slice(0, 40)}…" was ${got}, expected ${want}`);
}
// ---- subject logic: the Spec must fit what is being built, and ask for what is missing ----
{
  const mk = (id: string) => {
    const c = cleanPrdInput({ ...base, ...cases[id] });
    if (typeof c === "string") throw new Error(c);
    return c as PrdInput;
  };
  const thinIn = mk("mcgogo");
  const richIn = mk("mcgogoFacts");
  const thin = writeTemplatePrd(thinIn, tpl).markdown;
  const rich = writeTemplatePrd(richIn, tpl).markdown;
  const sec = (md: string, a: string, b: string) => md.slice(md.indexOf(a), md.indexOf(b));

  // 1. A game does not inherit the food menu, the product grid or booking from the template.
  for (const bad of ["### Menu", "### Products"]) if (thin.includes(bad)) fail("game fit", `thin Spec still has ${bad}`);
  for (const good of ["### How to play", "### Characters"]) if (!thin.includes(good)) fail("game fit", `thin Spec lacks ${good}`);
  if (/Booking \/ appointments/.test(sec(thin, "## 6.", "## 7."))) fail("game fit", "booking feature kept for a game");
  if (/dietary|Hungry yet|allergen|Menu list/i.test(thin)) fail("game fit", "food wording leaked into a game Spec");
  if (!/Fitted to a game/.test(thin)) fail("game fit", "the Spec does not say what it changed");
  if (!/Example — replace/.test(thin)) fail("game fit", "no marked example content for missing facts");
  if (/hide until|hidden until the owner/i.test(thin.replace(/Hide the block until at least three real quotes[^.]*\./, ""))) fail("game fit", "still tells the owner to hide sections");

  // 2. What the owner gives is used word for word, everywhere it belongs.
  for (const v of ["Each player picks three heroes", "Capture the rival king to win", "Blaze — fast, attacks in a straight line", "https://mcgogo.example/play", "https://discord.gg/mcgogo", "hello@mcgogo.example", "Web browser and Android, free to play"])
    if (!rich.includes(v)) fail("facts", `owner fact missing from the Spec: ${v}`);
  if (!sec(rich, "PAGE How to play", "PAGE Characters").includes("Capture the rival king to win")) fail("facts", "rules are not in the How to play page of the build prompt");
  if (!rich.slice(rich.indexOf("## Build prompt")).includes("https://mcgogo.example/play")) fail("facts", "the play link is not in the build prompt");
  if (/Example — replace/.test(sec(rich, "2. **The rules**", "3. **Watch a match**"))) fail("facts", "an example is shown where the owner gave real rules");

  // 3. The brief strength goes up as facts are added, and says what is missing.
  const rThin = readiness(thinIn, "game");
  const rRich = readiness(richIn, "game");
  if (!(rRich.score > rThin.score + 30)) fail("readiness", `facts barely move the score: ${rThin.score} -> ${rRich.score}`);
  if (rThin.grade !== "thin" || rRich.grade !== "strong") fail("readiness", `grades are ${rThin.grade} and ${rRich.grade}`);
  if (rThin.missing[0]?.need.key !== "link") fail("readiness", `the first thing asked should be the link, not ${rThin.missing[0]?.need.key}`);
  const urlInText = readiness({ ...thinIn, description: thinIn.description + " Play at https://mcgogo.example" }, "game");
  if (urlInText.score <= rThin.score) fail("readiness", "a link typed in the description is not recognised");

  // 4. Pages and features follow the owner's own words.
  const merch = reconcile({ ...thinIn, description: "A hero chess game with a small merch store and a menu of game modes", features: ["Online shop"] }, "game");
  if (!merch.pages.includes("Products") || !merch.pages.includes("Menu") || !merch.features.includes("Online shop")) fail("reconcile", "pages the owner asked for were dropped");
  const kopiIn = mk("kopi");
  if (reconcile(kopiIn, "food").adjustments.length) fail("reconcile", "a cafe lost pages it needs");

  // 5. The AI gets the fitted pages, the facts, and the no-empty-sections policy.
  const ai = aiPromptFor(thinIn, tpl);
  if (!/Pages: Home, How to play, Characters, Videos, About, Contact/.test(ai.user)) fail("ai brief", "the AI brief does not carry the fitted pages");
  if (/Features:[^\n]*Booking/.test(ai.user)) fail("ai brief", "booking still listed as a feature for a game");
  if (!/Never answer a missing fact with "hide until/.test(ai.user) || !/Example — replace/.test(ai.user)) fail("ai brief", "the thin-input policy is missing");
  if (!/Never hide behind placeholders/.test(ai.system)) fail("ai brief", "the system prompt lacks the placeholder policy");
  if (!aiPromptFor(richIn, tpl).user.includes("https://discord.gg/mcgogo")) fail("ai brief", "owner facts are not in the AI brief");

  // 6. Facts are cleaned on the way in.
  const dirty = cleanPrdInput({ ...base, businessName: "X", description: "A game with heroes", facts: { link: " https://a.b ", __proto__: "x", "Bad Key": "y", rules: "a\nb", empty: "  " } });
  if (typeof dirty === "string" || dirty.facts?.link !== "https://a.b" || dirty.facts?.["Bad Key"] || dirty.facts?.empty) fail("facts input", `facts not cleaned: ${JSON.stringify(typeof dirty === "string" ? dirty : dirty.facts)}`);
}

// The finished site looks like the template the owner picked, without the machine-made decorations.
{
  const prompt = "## §3. COLOUR PALETTE\n- Predominantly white background; dark text.\n\n## §4. TYPOGRAPHY\n- Very large sans-serif headlines.\n\n## §6. SECTION ORDER PER PAGE\nHomepage (top to bottom):\n1. Hero — full-bleed photo → labelled panel.\n2. Eyebrow \"Company\".\n\n/about (redirects to /company):\nTeam headshots and milestones.\n";
  const look = designDigest(prompt, "Sample Reference");
  for (const v of ["COLOUR PALETTE", "TYPOGRAPHY", "SECTION ORDER", "full-bleed photo"]) if (!look.includes(v)) fail("reference look", `the digest lost: ${v}`);
  if (/labell?ed panel|eyebrow|milestones/i.test(look)) fail("reference look", "placeholder, eyebrow or subpage wording is still in the digest");

  const cut = dropAiTells("- **Signature details:** 1px hairlines; uppercase eyebrow labels above each section title; a thin accent rule under the wordmark; a 2px accent underline on the active link.");
  if (/eyebrow|under the wordmark/i.test(cut) || !/hairlines/.test(cut) || !/active link/.test(cut)) fail("ai tells", `not cleaned as expected: ${cut}`);

  const description = "Flying motorbikes for the city of tomorrow. we pick people up fast and they never sit in traffic again. we also deliver light goods, heavy goods and full truck loads";
  const gojo = cleanPrdInput({ ...base, businessName: "GoJo", description }) as PrdInput;
  const shown = { ...tpl, screenshot: "https://jompt.my.id/originals/sample.webp" };
  const own = prepareSpec(gojo, shown);
  if (own.brief.palette.mode !== "template" || own.brief.palette.tokens.bg !== "#F5F2EB") fail("reference look", "with no colour wish the template's colours are not used");
  if (prepareSpec({ ...gojo, colors: "Match my topic" }, shown).brief.palette.mode !== "mood") fail("reference look", "“Match my topic” does not pick a topic palette");
  // Custom colours still win, including casual Indonesian where "sama" means "and".
  for (const colors of ["merah sama hitam", "hitam sama emas", "merah dan hitam", "#ff0000 sama #000000"]) {
    if (prepareSpec({ ...gojo, colors }, shown).brief.palette.mode !== "owner") fail("custom colours", `“${colors}” is ignored`);
  }
  for (const colors of ["sama seperti template", "samain aja", "keep the same"]) {
    if (prepareSpec({ ...gojo, colors }, shown).brief.palette.mode !== "template") fail("custom colours", `“${colors}” does not keep the template's colours`);
  }

  // A template without a preview palette keeps the colours and typefaces its prompt states.
  const stated = [
    "## §1 Palette and type",
    "- Page navy `#0e151d`: the dominant page background.",
    "- White `#fff`: primary text.",
    "- Signal yellow `#ffff1f`: the single accent.",
    "- Signal red `#f10f0b`: a tiny mark only, never for body text, buttons or backgrounds.",
    "Type: headlines in Space Grotesk, body copy in Helvetica.",
  ].join("\n");
  const read = prepareSpec(gojo, { ...tpl, palette: null, prompt: stated }).brief.palette;
  const got = `${read.mode} ${read.tokens.bg} ${read.tokens.ink} ${read.tokens.accent} ${read.heading} ${read.body}`;
  if (got !== "template #0E151D #FFFFFF #FFFF1F Space Grotesk Inter") fail("prompt look", `read as: ${got}`);
  if (/template/i.test(prepareSpec(gojo, { ...tpl, palette: null }).brief.palette.moodName)) fail("prompt look", "a prompt that states no colours must not invent the template's");

  const plan = parseBlueprint(
    JSON.stringify({
      pages: [{ name: "Home", sections: [{ title: "Hero", look: "Full-bleed photo. Uppercase eyebrow label above the title." }, { title: "Closing call to action", look: "Centred." }] }],
      facts: { services: description },
      palette: { background: "#000000", ink: "#ffffff", accent: "#ffd400" }, fonts: { heading: "Space Grotesk", body: "sans-serif" }, business: "Flying motorbike transport",
    }),
    { input: gojo, chosenPages: null, format: "auto" }, own.brief.archetype.id,
  );
  if (plan.pages[0].sections[0].look !== "Full-bleed photo.") fail("ai tells", `the plan still orders one: ${plan.pages[0].sections[0].look}`);
  const planned = prepareSpec(gojo, shown, { blueprint: plan });
  if (planned.brief.palette.tokens.bg !== "#000000" || planned.brief.palette.heading !== "Space Grotesk") fail("reference look", "the plan's colours and fonts are not used");
  if (!planned.plans[0].seoTitle.includes("Flying motorbike transport")) fail("reference look", "the plan's kind of business is not in the title");
  const md = planned.render().markdown;
  const build = md.slice(md.indexOf("## Build prompt"));
  for (const v of ["REFERENCE BUILD", "ANIMATIONS", shown.screenshot, "PICTURES", "DO NOT", "@layer base"]) if (!build.includes(v)) fail("build prompt", `missing: ${v}`);
  if (/eyebrow labels above|labelled panel/i.test(build)) fail("build prompt", "still orders eyebrows or placeholder panels");
  const booked = prepareSpec({ ...gojo, features: ["Booking / appointments"] }, shown).render().markdown;
  if (!/Main button “[^”]+”, wherever it appears: it goes to the form in “Contact form” on the Contact page \(\/contact\)/.test(booked)) fail("build prompt", "the main button has no stated target");
  if (!/“Tanggal”, “Jam”/.test(booked) && !/“Date”, “Time”/.test(booked)) fail("booking form", "bookings were chosen but the form asks no date and time");

  // Parts written side by side cannot disagree on the button, the forms or the made-up contacts.
  const asked = partsPrompts({ ...gojo, features: ["Booking / appointments"], extra: "Email asli kami tim@gojo.co" }, shown)[0].user[0];
  for (const v of ["No part names another destination", "Only section 5 lists the fields", "no other stack is named"]) if (!asked.includes(v)) fail("shared plan", `missing: ${v}`);
  const invented = "Recipient: halo@gojo.co.id and tim@gojo.co, WhatsApp +62 812-3456-7890, wa.me/6281234567890, 4% of 1,000 visits.";
  const fixed = assembleParts(prepareSpec({ ...gojo, extra: "Email asli kami tim@gojo.co" }, shown), { back: { bodies: { tech: invented }, pages: new Map(), notes: [] } }).result.markdown;
  if (!fixed.includes("Recipient: tim@gojo.co and tim@gojo.co, WhatsApp +62 812-0000-0000, wa.me/6281200000000, 4% of 1,000 visits.")) fail("shared plan", `contacts not unified: ${fixed.match(/Recipient:[^\n]*/)?.[0]}`);
}

// The reference's own sections and animations reach the Build prompt whole.
{
  const prompt = [
    "# Note: no font names are published.",
    "## §1 Palette and type\n- Deep green ink on cream, plain grotesque type.",
    "## §2 Header\nA cream header with the wordmark at the left and four links.",
    "## §3 Seasonal hero\nA full-bleed photo with the headline at the lower left and one underlined link.",
    "## §4 Trending plants\nFour product cards in a row, each with a square picture, a name and a price.",
    "## §5 Newsletter band\nA wide band with one email field and a button.",
    "## §6 Footer\nA deep green footer in four columns.",
    "## §8A Motion Table\n| # | Movement | Trigger | Behaviour | Duration | Status |\n|---|---|---|---|---|---|\n| 1 | Card cross-fade | Hover | The picture fades to a second view | 0.3s ease | Verified |\n\n| 2 | Parallax | Scroll | None | - | DOES NOT exist |",
    "## Build\nWrite three files and nothing else.",
  ].join("\n\n");
  const ref = referenceBuild(prompt, "Sample Garden");
  if (ref.slots.join("|") !== "Seasonal hero|Trending plants|Newsletter band") fail("reference build", `slots: ${ref.slots.join("|")}`);
  for (const v of ["Four product cards in a row", "lower left", "Newsletter band"]) if (!ref.sections.includes(v)) fail("reference build", `section lost: ${v}`);
  if (!ref.motion.includes("0.3s ease") || /Parallax|Status|three files/.test(ref.motion + ref.sections + ref.frame)) fail("reference build", `motion: ${ref.motion}`);
  if (!/records no animation/.test(motionText(referenceBuild("## §3 Hero\nA still photo with a large headline on top of it.", "Plain")))) fail("reference build", "a prompt without movement is not said to have none");
  const placed = placeSections(ref.slots, [{ title: "Hero" }, { title: "Services" }, { title: "Why us" }, { title: "Story" }, { title: "Closing call to action", layout: "cta" }]);
  if (placed.map((x) => `${x.slot ?? "+"}:${x.title}`).join(" ") !== "0:Hero 1:Services 2:Why us +:Story +:Closing call to action") fail("reference build", `placed: ${JSON.stringify(placed)}`);
  const short = placeSections(ref.slots, [{ title: "Hero" }, { title: "Closing call to action", layout: "cta" }]);
  if (short.map((x) => `${x.slot}:${x.title ?? "-"}`).join(" ") !== "0:Hero 1:- 2:Closing call to action") fail("reference build", `placed: ${JSON.stringify(short)}`);
}

if (failed) { console.error(`${failed} check(s) failed`); process.exit(1); }
console.log("all checks passed");
