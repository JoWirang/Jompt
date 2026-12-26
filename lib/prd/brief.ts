// Reads the owner's form answers once and works out what the Spec should
// assume: what kind of site it is, how much we actually know, the main button
// label, the colour plan, ideas worth suggesting and the questions worth asking.
// Both Spec writers start from this, so the free and the AI Spec agree.
import { ALSO_NEED, FAQS, KIND_GOAL, TECH } from "./depth";
import { planPalette, round1, type PalettePlan, type Tokens } from "./palette";
import type { ReferenceLook } from "./reference";
import { lookFromPrompt } from "./prompt-look";
import { ARCHETYPES, ctaLabel, defaultsFor, detectArchetype, detectSecondary, isBilingual, pick, siteLang, textOf, type Archetype, type ArchetypeId, type SpecLang } from "./suggest";
import { isProse } from "./reference";
import { exampleOf, EXAMPLE_TAG, crossNeeds, needStates, readiness, reconcile, type NeedState, type Plan, type Readiness } from "./subject";
import type { PrdInput, PrdTemplateInfo } from "./types";

export interface Brief {
  lang: SpecLang;
  bilingual: boolean;
  archetype: Archetype;
  secondary: Archetype | null; // a second kind the description also names (a mixed site)
  cross: NeedState[]; // the best facts that second kind needs
  thin: boolean;
  firstSentence: string;
  cta: string; // main button label in the site language
  ctaKey: string; // the same label in English (used as a lookup key)
  audience: string;
  palette: PalettePlan;
  ideas: string[]; // concrete things worth adding, in English
  questions: { q: string; assumed: string }[];
  input: PrdInput; // the owner's answers with pages and features fitted to this kind of site
  plan: Plan; // what was dropped or swapped, and why
  states: NeedState[]; // the facts this kind of site needs, and which ones the owner gave
  ready: Readiness; // how well the brief covers them (0-100)
}

// Ideas that make a site of this kind better. Shown as "Suggested" in the Spec
// so the owner can accept or drop them; never presented as facts.
const IDEAS: Record<string, string[]> = {
  creator: [
    "A latest-video embed on the home page that always shows the newest upload",
    "Series or episode categories so a new visitor knows where to start",
    "One card per character or host with a short intro and a favourite video",
    "A subscribe and follow strip with the social links",
    "A short sponsorship and collaboration enquiry block for brands",
  ],
  food: [
    "A menu with photos, prices and a clear best-seller badge",
    "Opening hours, address and a map with a directions button above the fold",
    "A WhatsApp order button with a pre-filled message",
    "A small gallery of the place and the food, ideally from the owner's own photos",
    "Customer quotes from real reviews, added only with permission",
  ],
  shop: [
    "A featured collection on the home page with the best sellers first",
    "Product pages with several photos, size or variant choices and delivery information",
    "A clear shipping, returns and payment explanation that shoppers can find in one tap",
    "A WhatsApp or chat shortcut for pre-purchase questions",
    "A 'new arrivals' signup so repeat buyers hear about drops",
  ],
  portfolio: [
    "Three to six case studies with the problem, the work and the result",
    "A short 'how I work' section that explains the process and timeline",
    "A visible availability note, such as booking from next month",
    "Client quotes or logos, only with permission",
    "A short intro call or enquiry form that asks for budget and deadline",
  ],
  pro: [
    "Services described by the problem they solve, not only by name",
    "Two or three short case studies or client stories, with permission",
    "A transparent 'how we work' process with realistic timelines",
    "Team photos and short bios to build trust",
    "A booking link for a first consultation",
  ],
  local: [
    "A price list or 'from' prices for the most asked services",
    "Before and after photos or a gallery of finished work",
    "Online booking or a WhatsApp booking button on every page",
    "Opening hours, address and a map in the header area",
    "A few real reviews with first names",
  ],
  health: [
    "A clear list of services with who each one is for",
    "Practitioner profiles with qualifications (only ones the owner can document)",
    "Opening hours, address, map and an easy booking button",
    "A FAQ that answers first-visit questions: what to bring, how long, how to pay",
    "A calm welcome message instead of promises about outcomes",
  ],
  saas: [
    "A product screenshot or short demo near the top",
    "Three benefit blocks written as outcomes, each with one concrete example",
    "A simple three-step 'how it works' strip",
    "Pricing with the recommended plan highlighted, or a waitlist form while pricing is not set",
    "A security and privacy note that says plainly what data is stored",
  ],
  education: [
    "Programme cards with level, duration, schedule and price",
    "Teacher or mentor profiles",
    "A free trial class or open-day booking",
    "Student results or testimonials, only with permission",
    "A FAQ for parents or new students",
  ],
  travel: [
    "Packages or room types with photos, what is included and a 'from' price",
    "A map and a short 'getting here' section",
    "A gallery that shows the place in different seasons or times of day",
    "A WhatsApp enquiry button with dates pre-filled",
    "Guest reviews, added only with permission",
  ],
  property: [
    "A project gallery with location, size and year for each project",
    "A short description of the process from survey to handover",
    "A site-visit request form that asks for location and budget range",
    "Team or founder introduction",
    "Client testimonials, only with permission",
  ],
  community: [
    "An upcoming events list with date, place and a register button",
    "A short 'why join' section in the group's own voice",
    "A photo gallery from past events",
    "A newsletter or group-chat invite",
    "A simple way to volunteer, sponsor or donate if the group wants that",
  ],
  game: [
    "A 'How to play' page with three to five short steps and a small picture or clip for each",
    "A heroes page where every character card shows its signature move and who it suits",
    "A one-minute trailer or gameplay clip near the top of the home page, loaded on click",
    "A community strip with a Discord or WhatsApp group link and a place to share favourite matches",
    "An 'Updates' page with short news posts so returning players can see the game is alive",
  ],
  nonprofit: [
    "A donate page with two or three suggested amounts, what each amount does, and the ways to give (bank transfer, QRIS, card)",
    "An 'impact' strip with three real numbers (people helped, years active, programmes) and the year they are from",
    "Each programme as a short story with a photo, a goal and how far along it is",
    "A transparency note: legal registration, a yearly report and who is on the board",
    "A volunteer sign-up that asks for city, availability and a phone number",
  ],
  events: [
    "The date, city and venue in the hero, with a countdown to the start",
    "A day-by-day schedule with times, rooms and speakers, filterable by day",
    "Ticket types in a simple table with price, what is included and a clear 'sold out' state",
    "A speakers or performers grid with photo, name and one line each",
    "Practical information: how to get there, parking, what to bring and the refund rule",
  ],
  realestate: [
    "Listing cards with photo, price, area, bedrooms and a status tag (available, reserved, sold)",
    "Filters for area, type and price range that work on a phone",
    "A WhatsApp button on every listing that opens a message naming the property",
    "A short 'how buying or renting works' guide, from viewing to handover",
    "Agent profiles with a photo, the areas they cover and a direct contact",
  ],
  general: [
    "A one-line value proposition under the headline that says who it is for",
    "Three benefit blocks with one concrete example each",
    "Real photos of the owner, the team or the work",
    "A short 'how it works' strip",
    "A visible contact route (WhatsApp, email or form) on every page",
  ],
};

const firstSentenceOf = (s: string): string => {
  const flat = s.replace(/\s+/g, " ").trim();
  const m = flat.match(/^(.{15,160}?[.!?])(\s|$)/);
  const out = (m ? m[1] : flat.slice(0, 160)).trim();
  return out.replace(/[.!?]+$/, "");
};


function templateTokens(t: PrdTemplateInfo): Tokens | null {
  const p = t.palette;
  if (!p) return null;
  const ink = p.ink;
  return { ink, bg: p.bg, surface: p.surface, muted: p.muted, border: p.chip || "#E6E6E0", accent: p.accent, accent2: p.accent2 };
}

// A plan of the site (see blueprint.ts) may know the kind of site better than the word lists do.
export interface KindHint {
  kind?: ArchetypeId;
  second?: ArchetypeId | null;
  ref?: ReferenceLook; // the template's colours and typefaces
  audience?: string; // who visits, when the owner did not say
}

export function analyseBrief(raw: PrdInput, t: PrdTemplateInfo, hint: KindHint = {}): Brief {
  const lang = siteLang(raw.language);
  const text = textOf([raw.businessName, raw.description, raw.goal]);
  const archetype = ARCHETYPES.find((a) => a.id === (hint.kind ?? detectArchetype(text))) ?? ARCHETYPES[ARCHETYPES.length - 1];
  const detected = hint.second === undefined ? detectSecondary(text, archetype.id) : hint.second;
  const secId = detected === archetype.id ? null : detected;
  const secondary = secId ? (ARCHETYPES.find((a) => a.id === secId) ?? null) : null;

  // Nothing picked means "you decide": start from what a site of this kind usually has.
  const starts = defaultsFor(archetype, secondary);
  const pages = raw.pages.length ? raw.pages : starts.pages;
  const features = raw.features.length || raw.ownFeatures ? raw.features : starts.features;

  // Drop pages and features that do not belong to this kind of site and swap in ones that do.
  // What the owner chose themselves is never dropped or swapped.
  const fitted = reconcile({ ...raw, pages, features }, archetype.id, secId);
  const plan = {
    pages: raw.ownPages ? pages : fitted.pages,
    features: raw.ownFeatures ? features : fitted.features,
    adjustments: fitted.adjustments.filter((a) => (a.kind === "feature" ? !raw.ownFeatures : !raw.ownPages)),
  };
  const input: PrdInput = { ...raw, pages: plan.pages, features: plan.features };
  const states = needStates(input, archetype.id);
  const ready = readiness(input, archetype.id);
  const cross = crossNeeds(input, archetype.id, secId);
  const thin = ready.grade === "thin";

  // What the plan read wins; else the preview palette, else what the template's prompt states.
  const stated = lookFromPrompt(t.prompt);
  const template = templateTokens(t) ?? stated.tokens ?? null;
  const palette = planPalette({ colors: input.colors, tone: input.tone, archetype, template, reference: hint.ref, fonts: stated, lang: "en", text, seed: input.businessName });
  const cta = ctaLabel(input.goal, archetype, lang);
  const audience = input.audience || hint.audience || pick(archetype.audiences[0], "en");

  // Open questions: the facts that would improve the Spec most, each with what was used instead.
  const questions: Brief["questions"] = [];
  if (!input.goal) questions.push({ q: "What is the one thing a visitor should do first?", assumed: `"${ctaLabel("", archetype, "en")}" is used as the main action.` });
  if (!input.audience) questions.push({ q: "Who is the main visitor, and how do they usually find you?", assumed: pick(archetype.audiences[0], "en") + "." });
  for (const m of ready.missing.slice(0, 3)) {
    const sample = exampleOf(m.need, "en").split("\n");
    questions.push({ q: pick(m.need.ask, "en"), assumed: `A sample marked “${EXAMPLE_TAG}” is used until you answer: ${sample.slice(0, 2).join(" / ")}${sample.length > 2 ? " …" : ""}` });
  }
  for (const c of cross.filter((x) => !x.have).slice(0, 1)) {
    const sample = exampleOf(c.need, "en").split("\n");
    questions.push({ q: `You also mentioned ${pick(secondary!.label, "en").toLowerCase()}. ${pick(c.need.ask, "en")}`, assumed: `A sample marked “${EXAMPLE_TAG}” is used until you answer: ${sample.slice(0, 2).join(" / ")}${sample.length > 2 ? " …" : ""}` });
  }
  if (!input.colors) {
    const chosen = palette.mode === "template" ? "The template's own colours are used" : `${palette.moodName} palette chosen to suit the subject`;
    questions.push({ q: "Do you have brand colours or a logo?", assumed: `${chosen}; ${palette.alternatives.length ? `${palette.alternatives.map((a) => a.name).join(" and ")} are listed as alternatives` : "see section 7"}.` });
  }
  for (const a of plan.adjustments.filter((x) => x.kind !== "add").slice(0, 2))
    questions.push({ q: `Do you really need ${a.kind === "page" ? `a ${a.item} page` : `${a.item}`}?`, assumed: `Left out because ${a.why}${a.swappedFor ? `; “${a.swappedFor}” takes its place` : ""}.` });

  return {
    lang,
    bilingual: isBilingual(input.language),
    archetype,
    secondary,
    cross,
    thin,
    firstSentence: firstSentenceOf(input.description),
    cta,
    ctaKey: ctaLabel(input.goal, archetype, "en"),
    audience,
    palette,
    ideas: [...(IDEAS[archetype.id] ?? IDEAS.general), ...(secondary ? (IDEAS[secondary.id] ?? []).slice(0, 2) : [])],
    questions: questions.slice(0, 6),
    input,
    plan,
    states,
    ready,
  };
}

const hexLine = (t: Brief["palette"]) =>
  `ink ${t.tokens.ink}, background ${t.tokens.bg}, surface ${t.tokens.surface}, muted ${t.tokens.muted}, border ${t.tokens.border}, accent ${t.tokens.accent} (button label ${t.onAccent}), link accent ${t.accentText}, secondary accent ${t.tokens.accent2}`;

// What the owner told us (to use word for word) and what is missing (with the example to use instead).
function factsBlock(b: Brief): string {
  const given = b.states
    .filter((s) => s.have && s.value)
    .map((s) => `  - ${pick(s.need.ask, "en")} → ${s.value.replace(/\n/g, " / ")}${isProse(s.value) ? " (rough notes: rewrite them as clean copy, never paste them)" : ""}`);
  const missing = b.states.filter((s) => !s.have).map((s) => `  - ${pick(s.need.ask, "en")} → show a sample like this, marked "${EXAMPLE_TAG}": ${pick(s.need.example, "en").replace(/\n/g, " / ")}`);
  return [
    `Facts the owner gave (use them word for word: names, links, prices, rules, never reword or invent around them):\n${given.length ? given.join("\n") : "  (none)"}`,
    `Facts still missing. Never answer a missing fact with "hide until the owner supplies it" and never leave a section empty. Write a concrete, believable example in its place that fits what the owner described (reuse their own words about the subject, never a generic stand-in), and mark it "${EXAMPLE_TAG}" so the page works today and the owner knows what to swap. The example given below DESCRIBES what to show: write the actual visitor-facing sample from it (a real-looking email, amount, line of text), never paste the description or tell the owner what to add:\n${missing.length ? missing.join("\n") : "  (none)"}`,
  ].join("\n");
}

// The analysis block for the AI writer: what we worked out from the form, as
// strong defaults the model can improve on.
export function briefForAi(b: Brief, input: PrdInput): string {
  const modeText =
    b.palette.mode === "owner"
      ? "built from the owner's colours"
      : b.palette.mode === "template"
        ? "the design reference's own palette, so the site looks like the template the owner picked"
        : b.palette.picked
          ? "picked by the owner from the suggested palettes"
          : "suggested to fit the subject (the owner gave no colours)";
  const alts = b.palette.alternatives.length
    ? `\nAlternative palettes that also suit the subject (offer them as options; do not mix them with the main one): ${b.palette.alternatives.map((a) => `${a.name} — ${a.why} ink ${a.tokens.ink}, background ${a.tokens.bg}, surface ${a.tokens.surface}, accent ${a.tokens.accent} (button label ${a.onAccent}), secondary ${a.tokens.accent2}; fonts ${a.heading} and ${a.body}`).join(" | ")}.`
    : "";
  return [
    `Kind of site: ${pick(b.archetype.label, "en")}.${b.secondary ? ` The description also clearly describes a second kind: ${pick(b.secondary.label, "en")}. Keep the pages and features that second side needs, and give it its own section where the pages allow; do not drop them as out of place.` : ""}`,
    `How much the owner told us: ${b.thin ? "very little. Do the thinking for them: propose structure, section ideas and example copy, mark proposals as **Suggested:**, and end with good questions." : "a fair amount. Use it faithfully and add only what clearly helps."}`,
    `Copy language: ${input.language}${b.bilingual ? " (bilingual: give both versions of headlines, buttons and navigation)" : ""}. Everything outside the visitor-facing copy stays in English.`,
    `Main button label in the site language: "${b.cta}". The same label everywhere the main action appears.`,
    `Mood and palette (${modeText}): ${b.palette.moodName}. ${b.palette.why} Tokens: ${hexLine(b.palette)}. Fonts: ${b.palette.heading} for headings, ${b.palette.body} for body (free Google Fonts). Contrast already checked: ${b.palette.checks.map((c) => `${c.label} ${round1(c.ratio)}:1`).join("; ")}.${alts}`,
    `Brief strength: ${b.ready.score}/100 (${b.ready.grade === "thin" ? "thin" : b.ready.grade === "fair" ? "fair" : "strong"}).`,
    `Pages to build, already fitted to this kind of site (build exactly these, in this order): ${b.input.pages.join(", ")}.${b.plan.adjustments.length ? `\nAdjusted from the owner's selection: ${b.plan.adjustments.map((a) => (a.kind === "add" ? `${a.item} page added (${a.why})` : `${a.item} left out (${a.why})${a.swappedFor ? `, replaced by ${a.swappedFor}` : ""}`)).join("; ")}. Say this in one short line in section 4 and ask about it in section 11.` : ""}`,
    factsBlock(b),
    b.cross.length ? `Facts the second side of the site needs (same rule: owner words word for word, otherwise an example marked "${EXAMPLE_TAG}"):\n${b.cross.map((c) => `  - ${pick(c.need.ask, "en")} → ${c.have && c.value ? c.value.replace(/\n/g, " / ") : `show a sample like this, marked "${EXAMPLE_TAG}": ${pick(c.need.example, "en").replace(/\n/g, " / ")}`}`).join("\n")}` : "",
    `What is specific to this kind of site (use it; do not fall back on generic advice):\n  - Questions visitors of this kind really ask (draft the FAQ from these): ${FAQS[b.archetype.id].map((q) => pick(q, "en")).join(" | ")}\n${KIND_GOAL[b.archetype.id] ? `  - A goal row only this kind has (include it in section 2, keep the reasoning): ${KIND_GOAL[b.archetype.id]!.goal} — ${KIND_GOAL[b.archetype.id]!.target}. ${KIND_GOAL[b.archetype.id]!.why}\n` : ""}${(TECH[b.archetype.id] ?? []).length ? `  - Technical care (section 9): ${(TECH[b.archetype.id] ?? []).join(" ")}\n` : ""}${(ALSO_NEED[b.archetype.id] ?? []).length ? `  - Also to prepare (section 8): ${(ALSO_NEED[b.archetype.id] ?? []).join(" ")}` : ""}`,
    `Ideas worth proposing (mark as **Suggested:** where they go beyond the owner's answers):\n${b.ideas.map((i) => `  - ${i}`).join("\n")}`,
    `Questions worth asking at the end (with what you assumed):\n${b.questions.map((q) => `  - ${q.q} (assumed: ${q.assumed})`).join("\n")}`,
  ].filter(Boolean).join("\n");
}

// The same ideas and questions as a finished section, used when the model leaves it out.
export function suggestionsSection(b: Brief): string {
  return `## 11. Suggestions and open questions

**Suggested additions** (accept or drop each one):

${b.ideas.map((i) => `- **Suggested:** ${i}.`).join("\n")}

**Open questions.** Where this Spec had to assume something, it says what:

${b.questions.map((q, i) => `${i + 1}. ${q.q}\n   - *Assumed here:* ${q.assumed}`).join("\n")}
`;
}
