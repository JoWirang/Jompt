// The parallel Spec writer. A whole Spec is a long answer, and a model writes about 55 tokens a
// second, so one request takes close to three minutes. Here the Spec is cut into parts that are
// written at the same moment, each by its own request:
//
//   front   sections 1 to 4   overview, goals, users, sitemap
//   pages   section 5         the pages, in one or two or three groups
//   design  sections 6 to 8   features, design direction, content checklist
//   back    sections 9 to 11  technical notes, launch plan, suggestions
//
// What keeps the parts consistent is a shared plan computed in code before any request is sent
// (pages, sections, palette, button wording, and the one page where each of the owner's facts is
// quoted). The Build prompt is not written by the model at all: it is assembled from the page copy the
// model wrote, so it always matches section 5. A part that fails falls back to the instant writer's
// text for the same sections, so one bad part never costs the whole Spec.
//
// Before the parts, a model plans the site (architect.ts). A revision runs through exactly the same
// steps with the finished Spec and the owner's change in hand, and it is stricter: it is delivered
// only when every part was written, and no part may come back thinner than it was unless asked.
import { architectEnabled, planSite, type Change } from "./architect";
import { norm, type Blueprint } from "./blueprint";
import { aiModels, aiTimeouts } from "./config";
import { redact } from "./redact";
import { AiTimeoutError, chat, secs, watchdog } from "./ai-transport";
import { ownerBrief, referenceText, RULES_COMMON, SYSTEM } from "./ai-prompt";
import { briefForAi } from "./brief";
import { pick } from "./suggest";
import { dropAiTells, isProse, NO_AI_TELLS } from "./reference";
import { prepareSpec, type BodyKey, type PagePlan, type Sec, type SpecData, type SpecKit } from "./template-writer";
import { BUILDERS, type PrdInput, type PrdResult, type PrdTemplateInfo } from "./types";

export const parallelEnabled = () => process.env.PRD_AI_PARALLEL !== "0" && process.env.PRD_AI_PARALLEL !== "false";

// ---------- the prompts ----------

const PART_SYSTEM = `You are a senior product strategist, copywriter and web designer. A "Spec" is a product requirements document for a small business website, detailed enough that a designer, a developer or an AI website builder can build it without asking questions.

The Spec is written in parts, by several writers at the same moment, and the parts are joined afterwards. You write ONE part. So:
- Write only the part named in YOUR TASK, in exactly the format given. No preamble, no closing remarks, no outer code fence, and nothing that belongs to another part.
- The SHARED PLAN fixes the pages, the sections, the palette, the button wording and the one place where each fact of the owner is quoted. Follow it exactly: the other writers follow it too, and that is what keeps the parts consistent.

You receive the owner's answers, an analysis computed from them (strong defaults: improve on them when the owner's answers justify it), the shared plan, and your task last. Where a design reference is given, use its look closely (layout, composition, type scale, picture placement, colour use, motion) and never copy its brand name, copy, people, addresses or logos.

QUALITY RULES (these matter most)
${RULES_COMMON}
7. Be concrete and compact. Acceptance criteria are testable. No filler, no lorem ipsum, no "[TBD]". The reader waits while you write, so keep to the length your task gives.
8. Before you finish, check your part against the shared plan: nothing missing, nothing from another part, copy in the right language.`;

// What each numbered section holds: one line each, taken from the one-call prompt so the two never drift apart.
const HELP: Record<number, string> = (() => {
  const block = SYSTEM.match(/What each section holds:\n([\s\S]*?)\nBuild prompt:/)?.[1] ?? "";
  const out: Record<number, string> = {};
  for (const line of block.split("\n")) {
    const m = line.match(/^(\d+)\. (.*)$/);
    if (m) out[Number(m[1])] = m[2];
  }
  return out;
})();
export const sectionHelp = (n: number): string => HELP[n] ?? "";

const HEADING: Record<BodyKey, [number, string]> = {
  overview: [1, "Overview"],
  goals: [2, "Goals and success metrics"],
  users: [3, "Users and key journeys"],
  sitemap: [4, "Sitemap"],
  features: [6, "Features and functional requirements"],
  design: [7, "Design direction"],
  content: [8, "Content checklist"],
  tech: [9, "Technical notes"],
  launch: [10, "Launch plan"],
  suggestions: [11, "Suggestions and open questions"],
};
const KEY_OF = Object.fromEntries(Object.entries(HEADING).map(([k, [n]]) => [n, k as BodyKey])) as Record<number, BodyKey>;

const L = (l: Parameters<typeof pick>[0]) => pick(l, "en");

// ---------- the facts and where they are quoted ----------

// Facts that are settings of the site (the main link, the contact details): they appear wherever the
// Spec names them, so they have no single page.
const SETTINGS = new Set(["link", "contact", "assets"]);

export interface Placement {
  key: string;
  label: string;
  value: string;
  anchor: string; // a short normalised piece of the fact, used to check it reached the page
  page?: string;
  section?: string;
  prose?: boolean; // written as sentences: to be rewritten, not quoted
}

const secText = (s: Sec) => [s.title, s.purpose, s.headline, s.copy, s.cta, s.opens, ...(s.extra ?? [])].filter(Boolean).join(" ");

export function placements(kit: SpecKit): Placement[] {
  const b = kit.brief;
  const out: Placement[] = [];
  for (const st of [...b.states, ...b.cross]) {
    if (!st.have || !st.value) continue;
    const first = (st.items[0] ?? st.value.split(/\r?\n/)[0] ?? "").trim();
    const anchor = norm(first).slice(0, 28);
    if (anchor.length < 4) continue;
    const p: Placement = { key: st.need.key, label: L(st.need.ask), value: st.value.replace(/\s*\n\s*/g, " / "), anchor };
    if (!SETTINGS.has(st.need.key) && isProse(st.value)) {
      out.push({ ...p, prose: true });
      continue;
    }
    // The instant writer often shows a fact twice: a short teaser on Home and the full list on its own page.
    // The fact belongs on the page that carries most of it; when two carry the same, the later one (the
    // dedicated page comes after Home) wins.
    const parts = (st.items.length ? st.items : [first]).map((x) => norm(x).slice(0, 28)).filter((x) => x.length >= 4);
    let top = 0;
    for (const pg of kit.plans) {
      const text = pg.sections.map((s) => ({ s, t: norm(secText(s)) }));
      const hit = text.find((x) => x.t.includes(anchor));
      if (!hit) continue;
      const covered = parts.filter((x) => text.some((y) => y.t.includes(x))).length;
      if (covered >= top) {
        top = covered;
        p.page = pg.page;
        p.section = hit.s.title;
      }
    }
    out.push(p);
  }
  return out;
}

// ---------- the shared plan ----------

export function planBlock(kit: SpecKit, input: PrdInput): string {
  const b = kit.brief;
  const tk = b.palette.tokens;
  const pages = kit.plans
    .map((p) => `### ${p.page} (\`${p.path}\`) — menu label “${p.label}”, SEO title “${p.seoTitle}”\n${p.sections.map((s, i) => `  ${i + 1}. ${s.title} — ${s.purpose}`).join("\n")}`)
    .join("\n");
  const facts = placements(kit)
    .map((f) => {
      if (f.prose) return `- ${f.label} → “${f.value.slice(0, 400)}” — the owner's rough notes: use what they say, rewritten as clean copy; never paste them.`;
      const v = `“${f.value.slice(0, 160)}${f.value.length > 160 ? "…" : ""}”`;
      if (SETTINGS.has(f.key)) return `- ${f.label} → ${v} — a setting of the site: use it exactly wherever the Spec names it (the main button, the contact page, the footer), as often as that is.`;
      return `- ${f.label} → ${v} — quote it word for word on the ${f.page ? `${f.page} page, in the section “${f.section}”` : "page where it fits best"}, and nowhere else.`;
    })
    .join("\n");
  return [
    "SHARED PLAN (the same for every writer; follow it exactly)",
    `Site: “${input.businessName}”, a ${kit.onePage ? "one-page (one scrolling page)" : `${kit.plans.length}-page`} ${L(b.archetype.label).toLowerCase()} website. Visitor-facing copy is in ${input.language}${b.bilingual ? " (bilingual: both versions of headlines, buttons and navigation)" : ""}; everything else is in English.`,
    `Main action: “${b.cta}”, the same label in the header, the hero and the closing block of a page. A button that does something else says what it does and where it leads.`,
    // The parts are written at the same time: anything two of them could decide differently is decided here.
    kit.mainTarget ? `Wherever the Spec says where “${b.cta}” leads: ${kit.mainTarget}. No part names another destination.` : "",
    "Only section 5 lists the fields of a form and the words on its submit button. Everywhere else say “the fields listed in section 5”, without listing or counting them.",
    `Made-up contact details, only where one is needed and the owner gave none, always marked “Example — replace” and always exactly these: phone and WhatsApp ${kit.samples.phone}; email ${kit.samples.email}; address ${kit.samples.address}; opening hours ${kit.samples.hours}.`,
    `The site is built with this and no other stack is named: ${(BUILDERS.find((x) => x.id === input.builder) ?? BUILDERS[0]).note}`,
    "The header holds the wordmark, the navigation and the main button; hours, addresses and contact details go in the footer or their own section.",
    kit.onePage
      ? "Header: a few short links that scroll to the main sections, and the main button. The footer repeats them."
      : `Header navigation, in order: ${kit.plans.map((p) => `“${p.label}”`).join(" · ")}. The footer repeats it.`,
    `Colour tokens (final; use exactly these values wherever a colour is named and add no others): ink ${tk.ink}; background ${tk.bg}; surface ${tk.surface}; muted text ${tk.muted}; border ${tk.border}; accent ${tk.accent} (button label ${b.palette.onAccent}); accent for links ${b.palette.accentText}; secondary accent ${tk.accent2}. Mood: ${b.palette.moodName}. Fonts: ${b.palette.heading} for headings, ${b.palette.body} for body. The layout, type scale, picture placement and motion follow the design reference.`,
    `Pages and their sections (fixed: these pages, in this order, with these sections; a section title may be sharpened but never dropped or added):\n${pages}`,
    facts ? `The owner's own facts:\n${facts}\nA fact that has a page is mentioned elsewhere only in a fresh, shorter sentence, never in the same words again.` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

// ---------- cutting the Spec into parts ----------

export interface PartPlan {
  id: string;
  keys: BodyKey[]; // numbered sections other than 5 that this part writes
  pages: string[]; // pages of section 5 that this part writes
  weight: number; // rough size in characters, so the biggest start first
  withReference: boolean; // whether it needs the design reference prompt
  art?: boolean; // also writes the art direction
  task: string;
}

const PAGE_FORMAT = `### <Page name> (\`<path>\`)

1. **<Section title>**
   - **Purpose:** one sentence on what this section does for the visitor.
   - **Headline:** “the real headline”
   - **Copy:** “the real draft text, one or two sentences”
   - **Button:** “label” (only when the section has a button; the words on the button, not where it leads)
   - **<Label>:** an optional extra line for a list the section needs (questions, plan names, steps, form fields); start it with a bold label like the others.`;

function headingsFor(keys: BodyKey[]): string {
  return keys.map((k) => `## ${HEADING[k][0]}. ${HEADING[k][1]}`).join("\n");
}

function sectionsTask(id: string, keys: BodyKey[], note: Partial<Record<BodyKey, string>>, chars: number): string {
  return `YOUR TASK — part “${id}”: write ${keys.length > 1 ? `sections ${keys.map((k) => HEADING[k][0]).join(", ")}` : `section ${HEADING[keys[0]][0]}`} of the Spec and nothing else.
Start with the first heading and use exactly these headings, in this order, with no extra text in them:
${headingsFor(keys)}

What each section holds:
${keys.map((k) => `${HEADING[k][0]}. ${sectionHelp(HEADING[k][0])}${note[k] ? ` ${note[k]}` : ""}`).join("\n")}

Length: about ${chars.toLocaleString("en-US")} characters in all.`;
}

function pagesTask(id: string, pages: PagePlan[], lang: string): string {
  const n = pages.reduce((a, p) => a + p.sections.length, 0);
  return `YOUR TASK — part “${id}”: write section 5 (“Pages and sections”) for these pages only, in this order: ${pages.map((p) => p.page).join(", ")}. Other writers are writing the other pages at the same time; do not write them. The header, the footer and the heading “## 5” are added by the system.
Start with the first page heading and use this format for every page:

${PAGE_FORMAT}

Rules for this part:
- Give every section of the shared plan for the page, in the plan's order, numbered from 1 on each page. Keep the plan's section titles (you may sharpen the wording).
- Write the real draft text, in ${lang}, between quotation marks “ ”. A section has a headline, one or two lines of copy and a button where it needs one: no paragraphs.
- The template layout is added by the system; do not write a layout line.
- Headlines are unique across the whole site, and the other pages are being written right now: make every headline specific to its own page and section.
- Facts of the owner: quote each one only where the shared plan places it. Elsewhere use fresh, shorter wording.
- “Example — replace” marks only text you made up, as a sample the visitor could read; never put it on a fact the owner gave. What follows it is the sample itself, never an instruction to the owner.

Length: about ${Math.round(n * 470).toLocaleString("en-US")} characters in all.`;
}

// How the plan composes each section, so the art direction agrees with it.
function looksOf(kit: SpecKit): string {
  const rows = kit.plans.flatMap((p) => p.sections.filter((s) => s.look).map((s) => `- ${p.page} / ${s.title}: ${s.look!.slice(0, 160)}`));
  return rows.length ? `\n\nThe plan already composes the sections like this; the art direction must agree with it:\n${rows.slice(0, 40).join("\n")}` : "";
}

export function planParts(kit: SpecKit, input: PrdInput): PartPlan[] {
  const total = kit.plans.reduce((a, p) => a + p.sections.length, 0);
  // One group up to 18 sections, two up to 56, three beyond (then the opening and closing sections share one request).
  const groups = Math.min(kit.plans.length, total > 56 ? 3 : total > 18 ? 2 : 1);
  const lang = input.language;
  // The pages are cut into consecutive groups (so the Spec keeps its page order) with the smallest
  // possible biggest group, because the Spec is only as fast as its slowest part.
  const weights = kit.plans.map((p) => p.sections.length);
  const sum = (a: number, b: number) => weights.slice(a, b).reduce((x, y) => x + y, 0);
  let cuts: number[] = [];
  let best = Infinity;
  const search = (from: number, left: number, acc: number[]) => {
    if (left === 0) {
      const edges = [0, ...acc, weights.length];
      const worst = Math.max(...edges.slice(1).map((e, k) => sum(edges[k], e)));
      if (worst < best) (best = worst), (cuts = acc);
      return;
    }
    for (let c = from + 1; c <= weights.length - left; c++) search(c, left - 1, [...acc, c]);
  };
  search(0, groups - 1, []);
  const edges = [0, ...cuts, weights.length];
  const groupPages: PagePlan[][] = edges.slice(1).map((e, k) => kit.plans.slice(edges[k], e));

  const frontKeys: BodyKey[] = ["overview", "goals", "users", "sitemap"];
  const backKeys: BodyKey[] = ["tech", "launch", "suggestions"];
  const parts: PartPlan[] = [];
  const fnote: Partial<Record<BodyKey, string>> = {
    sitemap: `List every page of the shared plan with its path; do not add or drop a page.${kit.brief.plan.adjustments.length ? " Also say in one short line, after the list, which pages were added or left out and why (the analysis block says)." : ""}`,
    tech: "Use the SEO titles of the shared plan exactly, and write a fresh description of at most 155 characters for each page.",
  };
  const mk = (id: string, keys: BodyKey[], chars: number): PartPlan => ({
    id,
    keys,
    pages: [],
    weight: chars,
    withReference: false,
    task: sectionsTask(id, keys, fnote, chars),
  });

  groupPages.forEach((g, i) => {
    const id = groupPages.length === 1 ? "pages" : `pages-${i + 1}`;
    const n = g.reduce((a, p) => a + p.sections.length, 0);
    parts.push({ id, keys: [], pages: g.map((p) => p.page), weight: n * 470, withReference: false, task: pagesTask(id, g, lang) });
  });
  const design = mk("design", ["features", "design", "content"], 7000);
  design.withReference = true;
  design.art = true;
  design.weight += 2500;
  design.task = `${sectionsTask(
    "design",
    design.keys,
    { design: "The colour tokens of the shared plan are final: list exactly those hex values (with their roles) in the token table and add no others." },
    7000,
  )}

After section 8, write one more block under the heading “## Art direction”, 1,500 to 3,000 characters. It goes into the Build prompt word for word, so write it to an AI website builder: the visual idea in two sentences, then short bullet points on header, hero composition, grid, type scale with sizes, where each colour is used, how pictures are cropped and placed, shape (corners, lines, shadows), and what to avoid. Leave animations, scroll effects and header changes on scroll out of this block altogether, and never say that nothing else moves: the Build prompt already carries the reference’s own animation list word for word. Make it specific enough that two builders would produce nearly the same site. Describe the design reference's look as faithfully as you can, carried over to this business: do not tone it down, and do not add devices it does not have. ${NO_AI_TELLS} Never ask for placeholder boxes or captions about missing pictures. Do not contradict the section plan. When the reference opens on a full-screen video or photo, the headline sits on top of that picture, with the header over it, unless the notes say the two are apart. Ask for no play button or video player unless the owner says they have a video. Every picture shows this business: never name or describe the reference, its brand, or its own products, places and people, and write no hex values (the builder has the tokens).${looksOf(kit)}`;
  parts.push(design);
  if (groupPages.length >= 3) {
    // Many pages: the three page groups take the capacity, so the opening and closing sections share one request.
    parts.push(mk("frame", [...frontKeys, ...backKeys], 10500));
  } else {
    parts.push(mk("front", frontKeys, 4500), mk("back", backKeys, 6000));
  }
  return parts.sort((a, b) => b.weight - a.weight);
}

// The words sent for one part: a block that is the same for every part (so a provider that caches
// a shared prefix can reuse it), then what is specific to the part.
export const commonBlock = (kit: SpecKit, input: PrdInput, change?: Change) =>
  `Owner's answers:\n${ownerBrief(kit.brief.input)}\n\nAnalysis (computed from the answers; strong defaults):\n${briefForAi(kit.brief, kit.brief.input)}\n\n${planBlock(kit, input)}${
    change
      ? `\n\nREVISION\nThis Spec is already finished and the owner asks for one change:\n“${change.instruction}”\nYou are updating your part, not writing it anew. Carry the change out fully and with care wherever it touches your part, as well as the best part of the current version or better. Copy everything it does not touch word for word. Never make a section thinner, shorter or more generic than it is now unless the change asks for that. A section that reads like a placeholder is new: write it properly.`
      : ""
  }`;

export function promptFor(kit: SpecKit, t: PrdTemplateInfo, part: PartPlan, common: string, change?: Change): { system: string; user: string[] } {
  const current = change ? `CURRENT VERSION OF YOUR PART\n${instantAnswer(kit, part)}\n\n` : "";
  const own = `${part.withReference ? `${referenceText(t)}\n\n` : ""}${current}${part.task}`;
  return { system: PART_SYSTEM, user: [common, own] };
}

// For scripts/check-spec.ts: every request of a Spec, as it would be sent.
export function partsPrompts(input: PrdInput, t: PrdTemplateInfo) {
  const kit = prepareSpec(input, t);
  const common = commonBlock(kit, input);
  return planParts(kit, input).map((p) => ({ part: p, ...promptFor(kit, t, p, common) }));
}

// ---------- reading the answers ----------

const unfence = (raw: string) => {
  const m = raw.trim().match(/^```(?:markdown|md)?\n([\s\S]*?)\n```$/);
  return (m ? m[1] : raw).trim();
};
// Removes one pair of quotation marks around a value, when it has both.
// “Label” (to /page, …): the label goes on the button, the rest is where it leads.
const button = (s: string): { label: string; to?: string } => {
  const m = s.trim().match(/^[“"„«]\s*([^“”"„«»]+?)\s*[”"»]\s*\(([^()]+)\)\s*\.?$/);
  return m ? { label: m[1], to: m[2].trim() } : { label: unq(s) };
};

const unq = (s: string) => {
  const v = s.trim();
  return /^[“"„‘«]/.test(v) && /[”"‘»]\.?$/.test(v) ? v.replace(/^[“"„‘«]\s*/, "").replace(/\s*[”"‘»]\.?$/, "").trim() : v;
};

// Whether the body of a section looks like what was asked for; if not, the instant text is used for it.
const LOOKS_RIGHT: Record<BodyKey, (s: string) => boolean> = {
  overview: (s) => s.length > 150,
  goals: (s) => (s.match(/^\s*\|.*\|\s*$/gm) ?? []).length >= 4,
  users: (s) => s.length > 250,
  sitemap: (s) => s.length > 120,
  features: (s) => s.length > 400,
  design: (s) => (s.match(/#[0-9a-f]{6}\b/gi) ?? []).length >= 5 && s.length > 500,
  content: (s) => s.length > 200,
  tech: (s) => s.length > 400,
  launch: (s) => s.length > 250,
  suggestions: (s) => (s.match(/suggested/gi) ?? []).length >= 2 && s.length > 400,
};

const FIELD: Record<string, "purpose" | "headline" | "copy" | "cta" | "layout"> = {
  purpose: "purpose", headline: "headline", title: "headline", copy: "copy", text: "copy", body: "copy",
  button: "cta", buttons: "cta", "button label": "cta", cta: "cta", "template layout": "layout", layout: "layout",
};

interface ParsedSec {
  title: string;
  f: Partial<Record<"purpose" | "headline" | "copy" | "cta", string>>;
  extras: string[];
}
interface ParsedPage {
  head: string;
  items: ParsedSec[];
}

export function parsePageBlocks(raw: string): ParsedPage[] {
  const out: ParsedPage[] = [];
  for (const blk of unfence(raw).split(/^###\s+/m).slice(1)) {
    const nl = blk.indexOf("\n");
    const head = (nl < 0 ? blk : blk.slice(0, nl)).trim();
    const items: ParsedSec[] = [];
    let cur: ParsedSec | null = null;
    let last: string | null = null; // a field name, or "x<index>" for an extra line
    let base: number | null = null; // how far the field lines of a section are indented
    for (const line of (nl < 0 ? "" : blk.slice(nl + 1)).split("\n")) {
      const sec = line.match(/^\s*\d+\.\s+\*\*(.+?)\*\*\s*(.*)$/);
      if (sec) {
        cur = { title: sec[1].replace(/[:：]\s*$/, "").trim(), f: {}, extras: [] };
        items.push(cur);
        last = null;
        continue;
      }
      if (!cur) continue;
      const fld = line.match(/^(\s*)[-*•]\s+\*\*(.+?)\*\*\s*:?\s*(.*)$/);
      if (fld && (base === null || fld[1].length <= base + 1)) {
        base ??= fld[1].length;
        const label = fld[2].replace(/[:：]\s*$/, "").trim();
        const val = fld[3].trim();
        const key = FIELD[label.replace(/\s*\(.*?\)\s*/g, " ").trim().toLowerCase()];
        if (key === "layout") {
          last = null;
        } else if (key) {
          cur.f[key] = val;
          last = key;
        } else {
          cur.extras.push(line.replace(/^\s*[-*•]\s+/, "").trim());
          last = `x${cur.extras.length - 1}`;
        }
        continue;
      }
      const bullet = line.match(/^(\s*)[-*•]\s+(.*)$/);
      if (bullet && (base === null || bullet[1].length <= base + 1)) {
        // A line of its own at the level of the fields, without a bold label: an extra line as it is.
        cur.extras.push(bullet[2].trim());
        last = `x${cur.extras.length - 1}`;
        continue;
      }
      const more = line.trim().replace(/^[-*•]\s+/, "");
      if (!more || !last) continue;
      const nested = Boolean(bullet);
      if (last.startsWith("x")) {
        const i = Number(last.slice(1));
        cur.extras[i] += `${/\*\*\s*$/.test(cur.extras[i]) ? " " : nested ? " / " : " "}${more}`;
      } else {
        const k = last as "purpose" | "headline" | "copy" | "cta";
        cur.f[k] = `${cur.f[k] ?? ""} ${more}`.trim();
      }
    }
    out.push({ head, items });
  }
  return out;
}

// An answer that wrote an instruction where the sample belongs ("Example — replace: Add a line...").
const BAD_SAMPLE = /Example\s*—\s*replace\s*:?\s*(?:add|confirm|supply|replace|write|insert|include|upload|provide|enter|describe|list|put|type)\b/i;

// Puts the model's page text onto the planned sections. Structure, layout and any field it left out
// come from the plan, so the page always has every planned section. With `keepWeight` (a revision that
// did not ask to cut anything) text that came back much thinner keeps what it said before.
export function mergePage(plan: PagePlan, parsed: ParsedSec[] | null, notes: string[], keepWeight = false): PagePlan {
  if (!parsed || !parsed.length) return plan;
  const planned = plan.sections;
  const used = new Set<number>();
  const taken: (ParsedSec | null)[] = planned.map((s) => {
    const i = parsed.findIndex((x, k) => !used.has(k) && norm(x.title) === norm(s.title));
    if (i < 0) return null;
    used.add(i);
    return parsed[i];
  });
  // When nothing was renamed beyond a few sections, pair what is left in order.
  const rest = parsed.filter((_, k) => !used.has(k));
  if (rest.length && rest.length <= taken.filter((x) => !x).length) {
    for (let j = 0; j < taken.length && rest.length; j++) if (!taken[j]) taken[j] = rest.shift() ?? null;
  }
  const sections = planned.map((s, j): Sec => {
    const x = taken[j];
    if (!x || !(x.f.headline || x.f.copy)) {
      if (!x) notes.push(`${plan.page}: “${s.title}” not written, instant text used`);
      return s;
    }
    let headline = x.f.headline ? unq(x.f.headline) : s.headline;
    let copy = x.f.copy ? unq(x.f.copy) : s.copy;
    if (headline && BAD_SAMPLE.test(headline)) {
      headline = s.headline;
      notes.push(`${plan.page}: “${s.title}” headline was an instruction`);
    }
    if (copy && BAD_SAMPLE.test(copy)) {
      copy = s.copy;
      notes.push(`${plan.page}: “${s.title}” copy was an instruction`);
    }
    let extra = x.extras.filter((e) => !BAD_SAMPLE.test(e));
    if (extra.length < x.extras.length) notes.push(`${plan.page}: “${s.title}” dropped an instruction-style sample`);
    if (keepWeight) {
      if (s.copy && (copy?.length ?? 0) < s.copy.length * 0.5) {
        copy = s.copy;
        notes.push(`${plan.page}: “${s.title}” copy came back thinner, kept`);
      }
      if (s.extra && extra.length < s.extra.length) {
        extra = s.extra;
        notes.push(`${plan.page}: “${s.title}” lines came back thinner, kept`);
      }
    }
    const btn = x.f.cta ? button(x.f.cta) : undefined;
    return {
      title: x.title && x.title.length <= 80 ? x.title : s.title,
      purpose: x.f.purpose || s.purpose,
      headline,
      copy,
      cta: btn?.label ?? s.cta,
      extra: extra.length ? extra : undefined,
      // Where a button leads is a setting of the site, whoever wrote the words. The build note belongs to
      // the standard words: it stays while they do, and through a revision.
      // Unless the writer said where it goes and no real address is set.
      opens: btn?.to && (!s.opens || s.opens.includes("example.com")) ? `Button “${btn.label}” goes to: ${btn.to}.` : s.opens,
      note: keepWeight || (headline === s.headline && copy === s.copy) ? s.note : undefined,
      layout: s.layout,
      look: s.look,
    };
  });
  return { ...plan, sections };
}

export interface ParsedPart {
  art?: string;
  bodies: Partial<Record<BodyKey, string>>;
  pages: Map<string, ParsedSec[]>;
  notes: string[]; // anything that fell back to the instant text
}

// Takes the art direction out of an answer, wherever the model put it.
function splitArt(text: string): { rest: string; art?: string } {
  const head = text.match(/^#{2,3}[ \t]*\*{0,2}Art direction\b.*$/im);
  if (!head) return { rest: text };
  const from = head.index ?? 0;
  const after = text.slice(from + head[0].length);
  const next = after.search(/^##[ \t]+\d+\./m);
  const art = dropAiTells((next < 0 ? after : after.slice(0, next)).replace(/```+[a-z]*/g, "")).trim();
  return { rest: `${text.slice(0, from)}${next < 0 ? "" : after.slice(next)}`.trim(), art: art.length >= 400 ? art.slice(0, 4000) : undefined };
}

// Reads one answer. Throws when it is mostly unusable, so the next model can have a go;
// otherwise returns what was usable and lists what was not. `strict` (a revision) throws on anything missing.
export function parsePart(kit: SpecKit, part: PartPlan, raw: string, strict = false): ParsedPart {
  const split = part.art ? splitArt(unfence(raw)) : { rest: unfence(raw), art: undefined };
  const text = split.rest;
  const res: ParsedPart = { bodies: {}, pages: new Map(), notes: [], ...(split.art ? { art: split.art } : {}) };
  if (part.keys.length) {
    const marks = [...text.matchAll(/^##\s+(\d+)\.[^\n]*$/gm)];
    for (const key of part.keys) {
      const n = HEADING[key][0];
      const at = marks.findIndex((m) => Number(m[1]) === n);
      if (at < 0) {
        res.notes.push(`section ${n} missing`);
        continue;
      }
      const from = (marks[at].index ?? 0) + marks[at][0].length;
      const to = marks[at + 1]?.index ?? text.length;
      const written = text.slice(from, to).trim();
      const body = key === "design" ? dropAiTells(written) : written;
      if (LOOKS_RIGHT[key](body)) res.bodies[key] = body;
      else res.notes.push(`section ${n} did not look right`);
    }
    if (Object.keys(res.bodies).length * 2 < part.keys.length || (strict && res.notes.length)) throw new Error(`part ${part.id} unusable: ${res.notes.join("; ") || "no sections"}`);
  }
  if (part.pages.length) {
    for (const blk of parsePageBlocks(text)) {
      const name = blk.head.replace(/\s*\(.*$/, "").trim();
      const plan = kit.plans.find((p) => part.pages.includes(p.page) && (norm(p.page) === norm(name) || norm(p.label) === norm(name) || blk.head.includes(`\`${p.path}\``)));
      if (!plan || res.pages.has(plan.page)) continue;
      const need = Math.ceil(plan.sections.length * 0.6);
      const good = blk.items.filter((i) => i.f.headline || i.f.copy).length;
      if (good < need || blk.items.length > plan.sections.length + 3) {
        res.notes.push(`${plan.page}: ${good} of ${plan.sections.length} sections usable, instant page used`);
        continue;
      }
      res.pages.set(plan.page, blk.items);
    }
    if (res.pages.size * 2 < part.pages.length || (strict && res.pages.size < part.pages.length)) throw new Error(`part ${part.id} unusable: ${res.pages.size} of ${part.pages.length} pages readable`);
    for (const p of part.pages) if (!res.pages.has(p)) res.notes.push(`${p}: page missing, instant page used`);
  }
  return res;
}

// The instant writer's text for one part, laid out the way the model is asked to answer. Used by the
// offline checks (a fake model that answers with it, and a round trip through the reader).
export function instantAnswer(kit: SpecKit, part: PartPlan): string {
  const out: string[] = [];
  for (const k of part.keys) out.push(`## ${HEADING[k][0]}. ${HEADING[k][1]}\n\n${kit.body[k]}`);
  if (part.art && kit.art) out.push(`## Art direction\n\n${kit.art}`);
  for (const pl of kit.plans.filter((p) => part.pages.includes(p.page))) {
    const secs = pl.sections.map((s, i) =>
      [
        `${i + 1}. **${s.title}**`,
        `   - **Purpose:** ${s.purpose}`,
        s.headline ? `   - **Headline:** “${s.headline}”` : "",
        s.copy ? `   - **Copy:** “${s.copy}”` : "",
        s.cta ? `   - **Button:** “${s.cta}”` : "",
        ...(s.extra ?? []).map((e) => `   - ${e}`),
      ]
        .filter(Boolean)
        .join("\n"),
    );
    out.push(`### ${pl.page} (\`${pl.path}\`)\n\n${secs.join("\n\n")}`);
  }
  return out.join("\n\n");
}

// ---------- putting the parts together ----------

// Writers working side by side make up different phone numbers and emails. Any that the owner never
// gave becomes the owner's, or the one sample.
function sameContacts(kit: SpecKit): (text: string) => string {
  const given = Object.values(kit.brief.input).map((v) => (typeof v === "string" ? v : JSON.stringify(v ?? ""))).join("\n");
  const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;
  const PHONE = /(?<![\d.,])(?:\+?62|0)[ -]?8(?:[ -]?\d){7,11}(?![\d])/g;
  const digits = (v: string) => v.replace(/\D/g, "").replace(/^0/, "62");
  const owned = new Set((given.match(PHONE) ?? []).map(digits));
  const email = given.match(EMAIL)?.[0] ?? kit.samples.email;
  const phone = given.match(PHONE)?.[0] ?? kit.samples.phone;
  return (text) =>
    text
      .replace(EMAIL, (m) => (given.toLowerCase().includes(m.toLowerCase()) ? m : email))
      .replace(PHONE, (m, at: number, all: string) => (owned.has(digits(m)) ? m : all.slice(0, at).endsWith("wa.me/") ? digits(phone) : phone));
}

// Words in a change request that ask for less, or for something to go.
const CUTS = /hapus|buang|hilang|kurang|persingkat|pendek|ringkas|singkat|sederhana|jangan|tanpa|remove|delete|drop|fewer|short|simpl|less\b|trim|cut\b|without|don'?t/i;

export function assembleParts(kit: SpecKit, parsed: Record<string, ParsedPart | undefined>, change?: Change): { result: PrdResult; notes: string[] } {
  const notes: string[] = [];
  const body: Partial<Record<BodyKey, string>> = {};
  const answers = new Map<string, ParsedSec[]>();
  let art: string | undefined;
  const cuts = Boolean(change && CUTS.test(change.instruction));
  const keepWeight = Boolean(change) && !cuts;
  for (const [id, p] of Object.entries(parsed)) {
    if (!p) continue;
    for (const [k, v] of Object.entries(p.bodies) as [BodyKey, string][]) {
      if (keepWeight && v.length < kit.body[k].trim().length * 0.6) {
        notes.push(`${id}: ${k} came back thinner, kept`);
        continue;
      }
      body[k] = v;
    }
    p.pages.forEach((v, k) => answers.set(k, v));
    if (p.art && !(keepWeight && kit.art && p.art.length < kit.art.length * 0.6)) art = p.art;
    notes.push(...p.notes.map((n) => `${id}: ${n}`));
  }
  let plans = kit.plans.map((pl) => mergePage(pl, answers.get(pl.page) ?? null, notes, keepWeight));

  // Headlines are unique across the site; a repeat gets the instant writer's headline back.
  const seen = new Set<string>();
  plans = plans.map((pl, pi) => ({
    ...pl,
    sections: pl.sections.map((s, si) => {
      const k = s.headline ? norm(s.headline) : "";
      if (k && seen.has(k)) {
        const alt = kit.plans[pi].sections[si]?.headline;
        if (alt && !seen.has(norm(alt))) {
          notes.push(`${pl.page}: repeated headline “${s.headline}” replaced`);
          seen.add(norm(alt));
          return { ...s, headline: alt };
        }
      }
      if (k) seen.add(k);
      return s;
    }),
  }));

  // Every fact the owner gave must be on the page the plan placed it on. If a writer lost one, that
  // section goes back to the instant writer's text, which quotes it word for word.
  const pageText = (pl: PagePlan) => norm(pl.sections.map(secText).join(" "));
  // (Not when a revision asked to take something out: it would put it back.)
  for (const f of cuts ? [] : placements(kit)) {
    if (!f.page || f.prose) continue;
    const i = plans.findIndex((p) => p.page === f.page);
    if (i < 0) continue;
    // A setting only has to be on some page; any other fact has to be on its own.
    const there = SETTINGS.has(f.key) ? norm(plans.map((p) => pageText(p)).join(" ")) : pageText(plans[i]);
    if (there.includes(f.anchor)) continue;
    const si = kit.plans[i].sections.findIndex((s) => s.title === f.section);
    if (si < 0) continue;
    notes.push(`${f.page}: “${f.section}” lost the owner's fact “${f.label}”, instant text used`);
    plans[i] = { ...plans[i], sections: plans[i].sections.map((s, k) => (k === si ? kit.plans[i].sections[si] : s)) };
  }
  const same = sameContacts(kit);
  plans = plans.map((p) => ({ ...p, sections: p.sections.map((s) => ({ ...s, headline: s.headline && same(s.headline), copy: s.copy && same(s.copy), extra: s.extra?.map(same) })) }));
  for (const k of Object.keys(body) as BodyKey[]) body[k] = same(body[k]!);
  const result = kit.render({ plans, body, art: art && same(art) });
  // A fact the owner asked to take out must not come back with the next revision.
  const data = result.data as SpecData | undefined;
  if (cuts && data?.input.facts) {
    const all = norm(data.pages.flatMap((p) => p.sections.map(secText)).join(" "));
    data.input = { ...data.input, facts: Object.fromEntries(Object.entries(data.input.facts).filter(([, v]) => all.includes(norm(v.split(/\r?\n/)[0]).slice(0, 28)))) };
  }
  return { result, notes };
}

// ---------- running it ----------

interface Outcome {
  part: PartPlan;
  parsed?: ParsedPart;
  model?: string;
  took: number;
  errors: string[];
  slow: boolean;
}

// The plan a finished Spec was built on, read back from it.
export const blueprintOf = (d: SpecData): Blueprint => ({
  kind: d.kind,
  second: d.second,
  format: d.input.format === "one-page" ? "one-page" : "multi-page",
  pages: d.pages.map((p) => ({ name: p.page, sections: p.sections.map((s) => ({ title: s.title, purpose: s.purpose, look: s.look ?? "" })) })),
  features: d.input.features,
  ref: d.ref,
  business: d.business,
  audience: d.audience,
});

export async function writeAiPrdParallel(typed: PrdInput, t: PrdTemplateInfo, opts: { signal?: AbortSignal; change?: Change } = {}): Promise<PrdResult> {
  const to = aiTimeouts();
  const started = Date.now();
  const change = opts.change;
  const input0 = change ? change.previous.input : typed;
  const previous = change?.previous;
  const draft = change ? prepareSpec(input0, t, { blueprint: blueprintOf(change.previous), previous }) : prepareSpec(input0, t);
  let plan = architectEnabled() ? await planSite(draft, input0, t, { signal: opts.signal, change }) : null;
  if (opts.signal?.aborted) throw new Error("cancelled: the visitor left");
  if (change && !plan) {
    // Without a plan a change to the structure would silently be left out, so nothing is delivered.
    if (architectEnabled()) {
      const why = "All AI models failed. The change could not be planned.";
      throw Date.now() - started > 25_000 ? new AiTimeoutError(why) : new Error(why);
    }
    plan = blueprintOf(change.previous);
  }
  const kit = plan ? prepareSpec(input0, t, { blueprint: plan, previous }) : draft;
  const input = kit.brief.input;
  const parts = planParts(kit, input);
  const common = commonBlock(kit, input, change);
  const models = aiModels();
  const minTry = Math.min(25_000, to.totalMs / 6); // the least time worth giving another model a part
  const firstMs = Math.min(to.firstByteMs, 40_000); // a part is short: its first words come within seconds
  const maxTokens = Number(process.env.PRD_AI_PART_MAX_TOKENS) || 16000;

  async function runPart(part: PartPlan): Promise<Outcome> {
    const p = promptFor(kit, t, part, common, change);
    const out: Outcome = { part, took: 0, errors: [], slow: false };
    const t0 = Date.now();
    for (const model of models) {
      const left = to.totalMs - (Date.now() - started);
      if (opts.signal?.aborted) break;
      if (left < minTry && out.errors.length > 0) {
        out.errors.push(`${model}: skipped, only ${secs(left)}s left`);
        break;
      }
      const wd = watchdog({ totalMs: left, firstMs, idleMs: to.idleMs, outer: opts.signal });
      const m0 = Date.now();
      try {
        const raw = await chat({ model, system: p.system, user: p.user, wd, maxTokens, label: part.id });
        if (!raw) throw new Error("empty answer");
        out.parsed = parsePart(kit, part, raw, Boolean(change));
        out.model = model;
        out.took = Date.now() - t0;
        console.log(`AI part: ${part.id} written by ${model} in ${secs(Date.now() - m0)}s, ${raw.length} chars${out.parsed.notes.length ? `, fell back on: ${out.parsed.notes.join("; ")}` : ""}`);
        return out;
      } catch (err) {
        const why = wd.explain(err);
        const msg = redact(why);
        if (why instanceof AiTimeoutError) out.slow = true;
        out.errors.push(`${model}: ${msg}`);
        console.error(`AI part failed: ${part.id} ${model} after ${secs(Date.now() - m0)}s: ${msg}`);
        if (opts.signal?.aborted) break;
      } finally {
        wd.done();
      }
    }
    out.took = Date.now() - t0;
    return out;
  }

  // All parts at once (a Worker keeps about six connections open, and a Spec has at most five parts).
  const limit = Math.max(1, Math.min(parts.length, Number(process.env.PRD_AI_PARALLEL_MAX) || 5));
  const queue = [...parts];
  const outcomes: Outcome[] = [];
  await Promise.all(
    Array.from({ length: limit }, async () => {
      for (let part = queue.shift(); part; part = queue.shift()) outcomes.push(await runPart(part));
    }),
  );
  if (opts.signal?.aborted) throw new Error("cancelled: the visitor left");

  const ok = outcomes.filter((o) => o.parsed);
  // A revision is free and counted, so it is all or nothing: never a half-updated Spec.
  const need = change ? parts.length : Math.max(3, Math.ceil(parts.length * 0.6));
  if (ok.length < need) {
    const errors = outcomes.filter((o) => !o.parsed).flatMap((o) => o.errors.map((e) => `${o.part.id}: ${e}`));
    const text = `All AI models failed. Only ${ok.length} of ${parts.length} parts could be written. ${errors.join(" | ")}`;
    throw outcomes.some((o) => !o.parsed && o.slow) ? new AiTimeoutError(text) : new Error(text);
  }

  const { result, notes } = assembleParts(kit, Object.fromEntries(outcomes.map((o) => [o.part.id, o.parsed])), change);
  const failed = outcomes.filter((o) => !o.parsed).map((o) => o.part.id);
  console.log(
    `AI Spec written in ${ok.length}/${parts.length} parts in ${secs(Date.now() - started)}s, ${result.markdown.length} chars${failed.length ? `; instant text for: ${failed.join(", ")}` : ""}${notes.length ? `; ${notes.length} repair(s): ${notes.slice(0, 6).join(" | ")}` : ""}`,
  );
  return result;
}
