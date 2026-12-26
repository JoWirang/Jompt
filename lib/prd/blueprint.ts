// The plan of a Spec: which pages, which sections on each, how each section is laid out, and which of the
// owner's facts were found in the brief. The AI writer asks a model for it before writing (ai-parts.ts),
// so the structure fits what the owner asked for instead of a fixed outline. Everything a model returns
// is checked here: names are cleaned, sizes are capped, the owner's own page choice is kept, and a fact
// is only accepted when the owner really wrote it. Pure functions, no network.
import { dropAiTells, parseLook, type ReferenceLook } from "./reference";
import { NEEDS } from "./subject";
import { ARCHETYPES, type ArchetypeId } from "./suggest";
import { cleanName, FEATURE_NAME_MAX, MAX_CUSTOM_FEATURES, MAX_PAGES, PAGE_NAME_MAX, PRD_FEATURES, type PrdInput, type SiteFormat } from "./types";

export interface BlueSection {
  title: string;
  purpose: string;
  look: string; // how it is laid out, taken from the design reference
}
export interface BluePage {
  name: string;
  sections: BlueSection[]; // empty = use the standard sections for this page
}
export interface Blueprint {
  kind?: ArchetypeId;
  second?: ArchetypeId | null;
  format?: Exclude<SiteFormat, "auto">;
  pages: BluePage[];
  features?: string[];
  facts?: Record<string, string>;
  colors?: string;
  tone?: string;
  language?: string;
  ref?: ReferenceLook; // the reference's colours and typefaces
  business?: string; // what kind of business this is, for titles
  audience?: string; // who visits, used when the owner did not say
}

export const MAX_SECTIONS = 10;

export const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

const line = (v: unknown, max: number): string =>
  typeof v === "string"
    ? v
        .replace(/[\u0000-\u001f\u007f<>`]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, max)
        .trim()
    : "";

// ---------- what the design reference says about looks ----------

// Template prompts describe a whole site, copy included. These headings are about how it looks and moves.
const LOOK_HEADINGS: [RegExp, number][] = [
  [/palette|colou?rs?\b|warna|measured css/i, 1],
  [/typograph|\bfonts?\b|\btype\b|tipografi/i, 1],
  [/layout|structure|spacing|grid|tata letak|section order|sitemap|site map|page structure|homepage structure/i, 2],
  [/\b(hero|loader|preloader)\b|homepage|global design/i, 2],
  [/\b(role|goal|mood|vibe|identity|look|style|general style|design)\b|gaya|identitas/i, 3],
  [/motion|animation|animasi|gerakan|interaction|interaksi/i, 4],
  [/responsive/i, 5],
];
const NOT_LOOK = /content|copy|verbatim|text|footer|header|navigation|site ?map|uncertain|yang belum|not exist|does not|verify|contradiction|limitation|data|flow|build instruction|rules?\b/i;
// Sentences that tell a builder to copy the template, or only report how it was inspected.
const NOT_ADVICE = /^(?:you are\b|your task\b|replicate\b|recreate\b|rebuild\b|build\b|reproduce\b|one `?index)|\bverbatim\b|not tested|unverified|only desktop|was (?:only )?(?:checked|observed|opened)|were not|could not/i;
// Lines about things a new site must not copy: cookie banners, and motion nobody saw.
const NOISE_SENTENCE = /cookie|consent (?:banner|dialog)|not yet (?:verified|observed)/i;
const NOISE_LINE = /^(?:§8A\b|summary of\b|status key\b)|^[-*]\s*reload\b|^[-*]\s*(?:annotation:.*)?(?:cookie|consent)\b|^\|.*\b(?:not present|does not exist|reload|pending\b.{0,60}\bdecoded|scroll (?:position|restoration))\b|^(?:[-*]\s*)?(?:site name|(?:homepage )?tab title|url|language)\s*:/i;
// The prompts were written from an inspection of the site, and carry its notes: what was not clicked,
// recorded or measured, how sure the writer was, what the raw HTML held. A builder needs none of it.
const UNSEEN = /\bnot (?:yet )?(?:verified|observed|tested)\b|\bnot yet\b|does not exist|not present|terminal blocked|\braw (?:\S+ )?count\b|\braw html\b|iframe count/i;
const AUDIT = /\bverified:\s*\d|\bobserved live\b|taken only from screenshots|\brows? \(\d+V\b|\bnot (?:been )?(?:recorded|verified|measured|observed|clicked|played|tested|committed)\b|\bno motion is verified\b|visual estimates?|evidence priority|rendered capture|rendered timings|stylesheet values|\braw (?:html|css)\b|check folder|\bpage list\b|\bin the report\b|viewport size|images? (?:\w+ )*(?:pending|already decoded)|pending images|no prompt (?:box|form)/i;
// "(not clicked)", "(visual estimates)" and the like, on their own.
const ASIDE = /\s*\([^()]*(?:not (?:yet )?(?:recorded|verified|measured|observed|clicked)|not be confirmed|visual estimates?|raw html|stylesheet values|verified by)[^()]*\)/gi;
// The site's own kind of business, which is not part of its look. ("Type:" also heads typography notes.)
const ABOUT_THEM = /^(?:[-*]\s*)?(?:site type|industry|type(?![^:]*:.*\b(?:serif|sans|font|head|body|weight|mono)))\s*:/i;

const cellsOf = (row: string) => row.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

// A table without the columns that only record the inspection, and without the rows that saw nothing.
function tidyTable(rows: string[]): string[] {
  const cells = rows.map(cellsOf);
  const isRule = (row: string[]) => row.every((c) => /^:?-+:?$/.test(c));
  const headed = cells.length > 1 && isRule(cells[1]);
  const drop = headed ? cells[0].map((c) => /^(?:status|verified.*|.*\bsource)$/i.test(c)) : [];
  const out: string[] = [];
  for (const [i, row] of cells.entries()) {
    if (!(headed && i < 2)) {
      if (row.some((c, at) => !drop[at] && UNSEEN.test(c))) continue;
      // The status column is dropped, but first it says which rows are no movement at all.
      const status = row.filter((_, at) => drop[at]).join(" ");
      if (/does not exist|not present/i.test(status)) continue;
      if (/not yet/i.test(status) && !row.some((c, at) => !drop[at] && /\d\s?m?s\b|seconds?\b|\bease\b|cubic-bezier/i.test(c))) continue;
    }
    const kept = row.filter((_, at) => !drop[at]).map((c) => (/^(?:not (?:recorded|verified|measured)|not timed)\.?$/i.test(c) ? "-" : c));
    out.push(`| ${kept.join(" | ")} |`);
  }
  // Nothing under the header: no table.
  return out.length > (headed ? 2 : 0) ? out : [];
}

// Takes the inspection notes out of a block: audit sentences, and what only records them in tables.
function withoutAudit(text: string): string {
  const out: string[] = [];
  let table: string[] = [];
  const closeTable = () => {
    if (table.length) out.push(...tidyTable(table));
    table = [];
  };
  // A blank line inside a table does not end it.
  for (const raw of text.replace(/\|[ \t]*\n(?:[ \t]*\n)+(?=[ \t]*\|(?![^\n]*\n[ \t]*\|[ \t:|-]+\|[ \t]*$))/gm, "|\n").split("\n")) {
    const line = raw.replace(ASIDE, "");
    if (line.trim().startsWith("|")) {
      table.push(line);
      continue;
    }
    closeTable();
    if (ABOUT_THEM.test(line.trim())) continue;
    const kept = line
      .split(/(?<=[.!?;])\s+/)
      .filter((clause) => !AUDIT.test(clause))
      .join(" ")
      .replace(/;\s*$/, ".");
    // Nothing left but a bullet: drop the line.
    if (kept !== line && /^\s*(?:[-*]|\d+\.)?\s*$/.test(kept)) continue;
    out.push(kept.replace(/Prompt box \/ main elements:\s*/i, ""));
  }
  closeTable();
  return out.join("\n");
}

// Where a list of sections moves on to the other pages ("/about (redirects to …)"): the home page shows the look.
export const OTHER_PAGES = /\n\/[a-z0-9][a-z0-9/_-]*(?=[ :(])[\s\S]*$/i;
// "§6. ", "2) " or "B. " in front of a heading. (Only real numbering: a heading in capitals keeps its letters.)
const NUMBERING = /^(?:§\s*\d+[A-Z]?[.):]?|\d+(?:\.\d+)*[.):]|[A-Z][.)])\s*/;

// Takes a template's brand, long copy and inspection notes out of a piece of its prompt.
export function cleanerFor(prompt: string, title: string): (s: string) => string {
  // The template's own name must not travel into the owner's site: the full title, and its first word
  // when the text never uses that word as an ordinary word ("Lirenne" from "Lirenne Interiors").
  const first = title.trim().split(/\s+/)[0] ?? "";
  const properNoun = first.length >= 4 && /^\p{Lu}/u.test(first) && !new RegExp(`(?<![\\p{L}])${first.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")}(?![\\p{L}])`, "u").test(prompt);
  const names = [title.trim(), properNoun ? first : ""].filter((n) => n.length >= 3);
  const clean = (s: string) => {
    let out = withoutAudit(s)
      // The reference's own headings are its copy, however short.
      .replace(/["“][^"”\n]{1,40}["”](?=\s*\(H[1-6]\))/g, "A titled section")
      .replace(/\b(H[1-6]) ["“][^"”\n]{1,40}["”]/g, "$1")
      .replace(/```[\s\S]*?```/g, "")
      .replace(/`{3,}/g, "")
      .replace(/^.*(?:https?:\/\/|Observation date).*$/gim, "")
      .replace(/;?\s*woff2? files?\b[^\n]*/gi, "")
      // A row of the reference's own menu or partner names.
      .replace(/(?:"[^"\n]{0,28}"(?:,| and)?\s*){3,}/g, "several short names ")
      // The catalog's prompts draw labelled boxes where the real site has pictures.
      .replace(/(?:→|->)\s*(?:a )?labell?ed (?:image )?(?:panel|placeholder)s?/gi, "(a picture)")
      .replace(/labell?ed (?:image )?(?:panel|placeholder)s?/gi, "picture")
      // Longer quoted text is the template's own copy, not its look.
      .replace(/"([^"\n]*)"|“([^”\n]*)”/g, (m, a?: string, b?: string) => {
        const inner = a ?? b ?? "";
        return inner.length >= 16 && /\s/.test(inner) ? "“…”" : m;
      });
    out = out
      .replace(/(?:“…”[,;.]?\s*){2,}/g, "several short lines. ")
      .split("\n")
      // A table row goes as a whole; a paragraph only loses the sentence concerned.
      .filter((l) => !NOISE_LINE.test(l.trim()) && !(l.trim().startsWith("|") && NOISE_SENTENCE.test(l)))
      .map((l) => {
        if (l.trim().startsWith("|") || !l.trim()) return l;
        const kept = l.split(/(?<=[.!?;])\s+/).filter((x) => !NOISE_SENTENCE.test(x) && !NOT_ADVICE.test(x.trim().replace(/^[-*]\s+/, ""))).join(" ");
        return /^\s*(?:[-*]|\d+[.)])?\s*$/.test(kept) ? null : kept;
      })
      .filter((l): l is string => l !== null)
      .join("\n");
    for (const n of names) out = out.split(n).join("[brand]").split(n.toUpperCase()).join("[BRAND]");
    out = out.replace(/(several short (?:names|lines)) +(?=[.,;])/g, "$1");
    return dropAiTells(out).replace(/\n{3,}/g, "\n\n");
  };
  return clean;
}

// The parts of a template prompt that describe its look, with its brand name and long copy removed.
export function designDigest(prompt: string, title: string, max = 7000): string {
  const blocks: { rank: number; at: number; head: string; body: string }[] = [];
  const marks = [...prompt.matchAll(/^(#{1,4})\s+(.*)$/gm)];
  marks.forEach((m, i) => {
    const head = m[2].replace(NUMBERING, "").trim();
    if (NOT_LOOK.test(head)) return;
    const hit = LOOK_HEADINGS.find(([re]) => re.test(head));
    if (!hit) return;
    const from = (m.index ?? 0) + m[0].length;
    const body = prompt.slice(from, marks[i + 1]?.index ?? prompt.length).replace(/^\s*-{3,}\s*$/gm, "").trim();
    if (body.length < 20) return;
    blocks.push({ rank: hit[1], at: i, head, body });
  });
  blocks.sort((a, b) => a.rank - b.rank || a.at - b.at);

  const clean = cleanerFor(prompt, title);
  const picked: { at: number; text: string }[] = [];
  const seen = new Set<string>();
  let used = 0;
  for (const b of blocks) {
    const cap = b.rank === 2 ? 2200 : b.rank >= 4 ? 700 : 1400;
    const room = Math.min(max - used, cap);
    if (room < 200) continue;
    const homeOnly = b.body.replace(OTHER_PAGES, "");
    const body = clean(homeOnly.length >= 60 ? homeOnly : b.body).trim();
    // Some prompts carry the same table twice (measured, then translated).
    const key = norm(b.head).slice(0, 12);
    if (body.length < 20 || /^\[[^\]]*\]$/.test(body) || (b.rank >= 4 && seen.has(key))) continue;
    seen.add(key);
    const cut = body.length > room ? `${body.slice(0, body.lastIndexOf("\n", room) > room * 0.5 ? body.lastIndexOf("\n", room) : room).trim()} …` : body;
    picked.push({ at: b.at, text: `[${clean(b.head)}]\n${cut}` });
    used += cut.length + b.head.length + 4;
  }
  return picked.sort((a, b) => a.at - b.at).map((p) => p.text).join("\n\n");
}

// ---------- reading the architect's answer ----------

export interface BlueprintRules {
  input: PrdInput;
  // The owner chose these pages: exactly these, in this order.
  chosenPages: string[] | null;
  format: SiteFormat;
  // Used when neither the owner nor the model says (a revision keeps what the site was).
  fallbackFormat?: "one-page" | "multi-page";
}

function jsonObject(raw: string): Record<string, unknown> {
  const from = raw.indexOf("{");
  const to = raw.lastIndexOf("}");
  if (from < 0 || to <= from) throw new Error("the plan is not JSON");
  const text = raw.slice(from, to + 1);
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    value = JSON.parse(text.replace(/,\s*([}\]])/g, "$1")); // trailing commas are the usual slip
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("the plan is not an object");
  return value as Record<string, unknown>;
}

const kindId = (v: unknown): ArchetypeId | undefined => ARCHETYPES.find((a) => a.id === v)?.id;

// Everything the owner typed, flattened for "did they really say this?".
export const ownerWords = (input: PrdInput): string =>
  norm([input.businessName, input.description, input.audience, input.goal, input.content, input.extra, ...Object.values(input.facts ?? {})].filter(Boolean).join(" "));

// A fact is kept only line by line, and only the lines the owner really wrote: a model must not
// be able to put a price, an address or an opening hour into the Spec that nobody gave it.
export function verifiedFacts(raw: unknown, kind: ArchetypeId, input: PrdInput, extraText = ""): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const keys = new Set((NEEDS[kind] ?? NEEDS.general).map((n) => n.key));
  const said = ownerWords(input) + norm(extraText);
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!keys.has(k)) continue;
    const text = Array.isArray(v) ? v.filter((x) => typeof x === "string").join("\n") : typeof v === "string" ? v : "";
    const lines = text
      .split(/\r?\n|;/)
      .map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").trim())
      .filter((l) => norm(l).length >= 3 && said.includes(norm(l)));
    const joined = lines.join("\n").slice(0, 400);
    if (joined.length >= 3) out[k] = joined;
  }
  return out;
}

export function parseBlueprint(raw: string, rules: BlueprintRules, fallbackKind: ArchetypeId, extraText = ""): Blueprint {
  const o = jsonObject(raw);
  const kind = kindId(o.kind);
  const second = o.second === null ? null : kindId(o.second);
  let format: "one-page" | "multi-page" =
    rules.format === "one-page" || rules.format === "multi-page"
      ? rules.format
      : o.format === "one-page" || o.format === "multi-page"
        ? o.format
        : (rules.fallbackFormat ?? "multi-page");

  const pages: BluePage[] = [];
  for (const p of (Array.isArray(o.pages) ? o.pages : []).slice(0, 24)) {
    const page = (p ?? {}) as Record<string, unknown>;
    const name = cleanName(page.name, PAGE_NAME_MAX);
    if (name.length < 2 || pages.some((x) => norm(x.name) === norm(name))) continue;
    const sections: BlueSection[] = [];
    for (const s of (Array.isArray(page.sections) ? page.sections : []).slice(0, 20)) {
      const sec = (s ?? {}) as Record<string, unknown>;
      const title = cleanName(sec.title, 80);
      if (!title || sections.some((x) => norm(x.title) === norm(title))) continue;
      sections.push({ title, purpose: line(sec.purpose, 200), look: dropAiTells(line(sec.look ?? sec.layout, 320)).trim() });
      if (sections.length >= MAX_SECTIONS) break;
    }
    pages.push({ name, sections });
  }
  if (!pages.some((p) => p.sections.length >= 2)) throw new Error("the plan has no usable pages");

  let out = pages;
  if (format === "one-page") {
    // One page: everything becomes sections of the home page, in order, the closing block last.
    const all = pages.flatMap((p) => p.sections);
    const closing = all.filter((s) => /closing|call to action/i.test(s.title));
    const body = all.filter((s) => !closing.includes(s)).filter((s, i, a) => a.findIndex((x) => norm(x.title) === norm(s.title)) === i);
    out = [{ name: "Home", sections: [...body.slice(0, MAX_SECTIONS - 1), ...closing.slice(-1)] }];
  } else if (rules.chosenPages) {
    out = rules.chosenPages.map((want) => ({ name: want, sections: pages.find((p) => norm(p.name) === norm(want))?.sections ?? [] }));
  } else {
    const home = out.find((p) => norm(p.name) === "home");
    out = [home ?? { name: "Home", sections: [] }, ...out.filter((p) => p !== home)].slice(0, MAX_PAGES);
    if (out.length < 2) format = "one-page";
  }

  const useKind = kind ?? fallbackKind;
  const facts = verifiedFacts(o.facts, useKind, rules.input, extraText);
  const features: string[] = [];
  let own = 0;
  for (const f of Array.isArray(o.features) ? o.features.slice(0, 30) : []) {
    const name = cleanName(f, FEATURE_NAME_MAX);
    const match = PRD_FEATURES.find((k) => norm(k) === norm(name));
    if (name.length < 2 || features.some((x) => norm(x) === norm(match ?? name))) continue;
    if (!match && (own += 1) > MAX_CUSTOM_FEATURES) continue;
    features.push(match ?? name);
  }
  const colors = line(o.colors, 200);
  const tone = line(o.tone, 120);
  const language = line(o.language, 60);
  const ref = parseLook(o.palette, o.fonts);
  const business = cleanName(o.business, 60);
  const audience = line(o.audience, 160);
  return {
    kind,
    second,
    format,
    pages: out,
    ...(features.length ? { features } : {}),
    ...(Object.keys(facts).length ? { facts } : {}),
    ...(colors ? { colors } : {}),
    ...(tone ? { tone } : {}),
    ...(language ? { language } : {}),
    ...(ref ? { ref } : {}),
    ...(business ? { business } : {}),
    ...(audience ? { audience } : {}),
  };
}
