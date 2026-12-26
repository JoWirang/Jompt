// The reference's own layout and animation, kept whole, so the Build prompt can ask for exactly that.
// designDigest is a short sketch of the look; this is what gets built.
import { cleanerFor, OTHER_PAGES } from "./blueprint";

export interface ReferenceBuild {
  frame: string; // palette, type, header, footer, responsive
  sections: string; // the home page, section by section
  motion: string; // every animation the reference records ("" when it records none)
  slots: string[]; // names of the home page sections, in order
}

interface Block {
  head: string;
  path: string[]; // the headings above it
  body: string;
}

const NUMBERING = /^(?:§\s*\d+[A-Z]?[.):]?|\d+(?:\.\d+)*[.):]?(?=\s)|[A-Z][.)](?=\s))\s*/;

// Nothing under these says how the site looks or moves: instructions to the builder, the other pages, doubts.
const SKIP_ALL = /\baudit\b(?! results)(?<!structure audit)|^(?:competitive|performance|design quality|identify all|improvement|technical|robustness|result\b|rules|ground rules|most important|build\b|verify|verification|sub-?pages?|second page|other pages|flows?\b|alur|what (?:does not|is (?:not|still|ambiguous))|not (?:replicated|observed)|honest|notes?\b|contradictions?|yang (?:belum|tidak)|aturan|stand-?ins?)/i;
// The block itself is skipped, what hangs under it is still read.
const SKIP = /^(?:audit results|role|goal|identity|identitas|site ?map|sitemap|peta situs|url|observation|status|summary|site type|prices?\b.*statistics|statistics|harga|final|generation|replica|specification|spesifikasi|uncertain|not yet|content\b|copy\b|text\b|\/)|\b(?:uncertain|not yet certain|limitations?)\b|^(?:about|careers|contact|blog|pricing)\b.{0,12}\b(?:page|view)\b|\bview$/i;
const MOTION = /^(?:[a-z][.)]\s*)?(?:motion|movements?|animat|animasi|gerakan|interactions?\b|interaksi|duration|easing|media and animation|terminal inspection|components?(?: & | and )interactions?|komponen)|\b(?:motion|animation|gerakan) (?:table|list)\b|per-?animation|measured css/i;
const FRAME = /^(?:palette|colou?rs?\b|type\b|typograph|fonts?\b|tipografi|header|navigation|nav\b|announcement|top bar|footer|responsive|general layout|layout\b|spacing|grid\b|general style|style\b|look\b|global design|tata letak)/i;
const LIST_HEAD = /section|homepage|home page|^home\b|urutan|struktur|structure|order/i;
// A heading for the list of sections itself, not for one section.
const LIST_ITSELF = /^(?:sections?\b|homepage|home page|home\b|urutan|struktur|structure)|section order/i;
const HERO = /\bhero\b/i;
// Parts of the page that are not sections of its body.
const NOT_SLOT = /^(?:header|footer|nav\b|top bar|announcement|cookie|loader|preloader)|\b(?:navigation|nav ?bar)\b|\b(?:cookie|consent) (?:banner|dialog)\b/i;
// A movement is something a builder can make: a timing, or a named effect.
const MOVES = /\d\s?m?s\b|seconds?\b|\bease\b|cubic-bezier|fade|slide|parallax|marquee|rotat|reveal|transition|scroll|hover|animat/i;

// "LAYOUT (top → bottom):" and the like, the headings of a build prompt written as plain text.
const LABEL = /(?:^|(?<=[.!?)"”][ \t]))(?:\*\*)?(COLOU?RS?(?: PALETTE)?|TYPOGRAPHY|FONTS?|LAYOUT|GENERAL STYLE|HEADER|FOOTER|HERO|HOMEPAGE|SECTIONS?(?: ORDER)?|ANIMATIONS?(?: & INTERACTIONS)?|MOTION|INTERACTIONS|COMPONENTS|RESPONSIVE|SUB-?PAGES|TECHNICAL|ROBUSTNESS|RESULT|RULES|DO NOT ADD)(?:\*\*)?[ \t]*(?:\([^)\n]*\))?[ \t]*:/gm;

// A block written as labelled paragraphs becomes one block per label.
function byLabel(b: Block): Block[] {
  const marks = [...b.body.matchAll(LABEL)];
  if (marks.length < 2) return [b];
  const path = [...b.path, b.head];
  return marks.map((m, i) => ({
    head: m[1].charAt(0) + m[1].slice(1).toLowerCase(),
    path,
    body: b.body.slice((m.index ?? 0) + m[0].length, marks[i + 1]?.index ?? b.body.length).trim(),
  }));
}

function headedBlocks(prompt: string): Block[] {
  const marks = [...prompt.matchAll(/^(#{1,6})\s+(.*)$/gm)];
  const stack: { level: number; head: string }[] = [];
  return marks.map((m, i) => {
    const level = m[1].length;
    const head = m[2].replace(NUMBERING, "").replace(/[*_]/g, "").trim();
    while (stack.length && stack[stack.length - 1].level >= level) stack.pop();
    const path = stack.map((x) => x.head);
    // "# Note: …" and the like are the file's own header lines, not parents of what follows.
    if (level > 1) stack.push({ level, head });
    const body = prompt.slice((m.index ?? 0) + m[0].length, marks[i + 1]?.index ?? prompt.length).replace(/^\s*-{3,}\s*$/gm, "").trim();
    return { head, path, body };
  });
}

const blocksOf = (prompt: string): Block[] => headedBlocks(prompt).flatMap(byLabel);

// The numbered parts of the home page: "1. Hero — …". A build prompt's own layout list comes first.
function listedSlots(blocks: Block[]): string[] {
  const usable = blocks.filter((b) => ![b.head, ...b.path].some((h) => SKIP_ALL.test(h)) && !/footer|header|verbatim|site ?map/i.test(b.head));
  const built = (b: Block) => /^(?:layout|homepage|sections?)/i.test(b.head) && b.path.some((h) => /prompt|rebuild/i.test(h));
  const homely = (b: Block) => LIST_HEAD.test(b.head) || LIST_HEAD.test((b.path[b.path.length - 1] ?? "").replace(/^audit results.*$/i, ""));
  for (const b of [...usable.filter(built), ...usable.filter(homely)]) {
    const items: string[] = [];
    for (const l of b.body.split("\n")) {
      const m = l.match(/^\s{0,3}(?:\*\*)?(\d{1,2})[.)]\s+(.*)/);
      if (!m) continue;
      const n = Number(m[1]);
      if (items.length && n === 1) break;
      if (items.length || n <= 1) items.push(m[2]);
    }
    if (items.length >= 3) return items;
  }
  return [];
}

// "**Hero** — H1 …" names the section "Hero".
const nameOf = (s: string) =>
  s
    .replace(/[*_`]/g, "")
    .split(/\s+[—–-]\s+|:\s|\.\s|\s*\(|;/)[0]
    .trim()
    .slice(0, 60)
    .trim();

// A short label for a section: its own words about what it holds, cut at a word.
const labelOf = (s: string) => {
  const flat = s.replace(/[*_`]/g, "").replace(/\s+/g, " ").trim();
  if (flat.length <= 90) return flat.replace(/[.;,:]$/, "");
  const at = flat.lastIndexOf(" ", 90);
  return `${flat.slice(0, at > 40 ? at : 90).replace(/[.;,:—-]+$/, "").trim()}…`;
};

// Keeps every piece, shortening the long ones evenly when together they pass the limit.
function fit(pieces: { head: string; body: string }[], max: number): string {
  const whole = pieces.map((p) => `[${p.head}]\n${p.body}`);
  const total = whole.reduce((a, t) => a + t.length + 2, 0);
  if (total <= max) return whole.join("\n\n");
  return whole
    .map((t) => {
      const room = Math.max(300, Math.floor((t.length * max) / total));
      if (t.length <= room) return t;
      const at = Math.max(t.lastIndexOf("\n", room), t.lastIndexOf(". ", room) + 1);
      return `${t.slice(0, at > room * 0.5 ? at : room).trim()} …`;
    })
    .join("\n\n");
}

let last: { prompt: string; title: string; build: ReferenceBuild } | null = null;

export function referenceBuild(prompt: string, title: string): ReferenceBuild {
  if (last && last.prompt === prompt && last.title === title) return last.build;
  const clean = cleanerFor(prompt, title);
  let blocks = blocksOf(prompt);
  // A build prompt that lays the page out itself replaces the audit's shorter account of the same page.
  if (blocks.some((b) => /^layout\b/i.test(b.head) && HERO.test(b.body) && b.path.some((h) => /prompt|rebuild/i.test(h)))) {
    blocks = blocks.filter((b) => !/structure audit/i.test(b.head));
  }
  const frame: { head: string; body: string }[] = [];
  const sections: { head: string; body: string }[] = [];
  const motion: { head: string; body: string }[] = [];
  const seen: Set<string>[] = [];
  for (const b of blocks) {
    if ([b.head, ...b.path].some((h) => SKIP_ALL.test(h)) || SKIP.test(b.head) || b.body.length < 20) continue;
    // The hero, and a "Layout" that walks down the page, are the page itself, not its frame.
    const walks = /^layout\b/i.test(b.head) && (HERO.test(b.body) || (b.body.match(/^\s{0,3}(?:\*\*)?\d{1,2}[.)]\s/gm)?.length ?? 0) >= 3);
    const to = MOTION.test(b.head) ? motion : FRAME.test(b.head) && !walks && !HERO.test(b.head) ? frame : sections;
    // A list that runs on into the other pages ("/about …") is cut where the home page ends.
    const home = b.body.replace(OTHER_PAGES, "");
    const body = clean(home.length >= 60 ? home : b.body).trim();
    // Some prompts carry the same table twice (measured, then reworded): nearly all its words are known.
    const words = new Set(body.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? []);
    const said = seen.some((old) => [...words].filter((w) => old.has(w)).length >= words.size * 0.85);
    if (body.length < 20 || /^\[[^\]]*\]$/.test(body) || (words.size > 5 && said)) continue;
    seen.push(words);
    if (to === motion && !MOVES.test(body)) continue;
    to.push({ head: clean(b.head).trim() || "Section", body });
  }
  const listed = listedSlots(blocks);
  // Without a numbered list: each section's own heading, or the bullets of a block called "Sections".
  const headed = () =>
    blocks
      .filter((b) => sections.some((s) => s.head === clean(b.head).trim()))
      .flatMap((b) => {
        if (!LIST_ITSELF.test(b.head)) return /^layout\b/i.test(b.head) ? [] : [b.head];
        const bullets = [...b.body.matchAll(/^[-*]\s+(.*)$/gm)].map((m) => m[1]);
        return bullets.length >= 2 ? bullets : [];
      });
  const named = listed.length ? listed : headed();
  const slots = named
    .filter((s) => HERO.test(s) || !NOT_SLOT.test(nameOf(s)))
    .map((s) => labelOf(clean(s)))
    .filter((s) => s.length >= 2)
    .slice(0, 14);
  const build = { frame: fit(frame, 12_000), sections: fit(sections, 18_000), motion: fit(motion, 14_000), slots };
  last = { prompt, title, build };
  return build;
}

const NO_MOTION = "The reference records no animation. Add none: no scroll effects, entrance animations or parallax, only quick hover and focus feedback (150–200 ms).";

// What to say about animation: the recorded list, or plainly that there is nothing to copy.
export const motionText = (b: ReferenceBuild): string =>
  b.motion || (MOVES.test(b.sections) ? "Only the movements described in the sections above. Add no others." : NO_MOTION);

const CLOSING = /newsletter|sign ?up|subscribe|contact|call to action|closing|\bcta\b|join\b/i;

// Which of the owner's sections goes into which section of the reference's home page: in order, hero to
// hero, a closing call to action into the reference's own closing block when it has one. The layout is the
// reference's; content without a slot follows the section before it.
export function placeSections(slots: string[], sections: { title: string; layout?: string }[]): { slot?: number; title?: string }[] {
  const last = sections[sections.length - 1];
  const closing = sections.length > 1 && last && (last.layout === "cta" || /closing call to action/i.test(last.title)) ? last : undefined;
  const body = closing ? sections.slice(0, -1) : sections;
  const out: { slot?: number; title?: string }[] = slots.map((_, i) => ({ slot: i, title: body[i]?.title }));
  for (const s of body.slice(slots.length)) out.push({ title: s.title });
  if (closing) {
    const free = out.find((x) => x.slot !== undefined && !x.title && CLOSING.test(slots[x.slot]));
    if (free) free.title = closing.title;
    else out.push({ title: closing.title });
  }
  return out;
}
