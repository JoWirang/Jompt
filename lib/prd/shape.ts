// Fits the instant writer's page sections onto the plan of a Spec (blueprint.ts), so that a planned
// section starts with the closest standard text, the owner's facts are never lost on the way, a site
// can be folded into one page, and a revision starts from the text the owner already has.
import { isProse } from "./reference";
import { norm, type BlueSection } from "./blueprint";
import { EXAMPLE_TAG, type NeedState } from "./subject";
import type { PagePlan, Sec } from "./template-writer";

const STOP = new Set(["section", "with", "your", "page", "what", "that", "from", "this", "they", "them", "their", "into", "list", "about", "more", "each", "have", "call", "action"]);
const words = (s: string) => new Set(s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 4 && !STOP.has(w)).map((w) => w.replace(/s$/, "")));
const overlap = (a: Set<string>, b: Set<string>) => [...a].filter((w) => b.has(w)).length;

const isHero = (title: string, index: number) => index === 0 && /hero|opening|masthead|cover|welcome|intro/i.test(title);
const isClosing = (title: string) => /closing|call to action|final (call|cta)|cta band|last call/i.test(title);

export function guessLayout(title: string, look: string, index: number): string {
  if (isHero(title, index)) return "hero";
  if (isClosing(title)) return "cta";
  const s = `${title} ${look}`.toLowerCase();
  if (/faq|question/.test(s)) return "faq";
  if (/pric|package|plan cards|ticket/.test(s)) return "pricing";
  if (/\bform\b|contact|book|reserv|sign ?up/.test(s)) return "form";
  if (/step|process|how it|how to|timeline/.test(s)) return "steps";
  if (/testimonial|review|quote/.test(s)) return "proof";
  if (/gallery|grid|work|product|menu|mosaic|catalog/.test(s)) return "grid";
  if (/card|feature|reason|service/.test(s)) return "cards";
  if (/list|table|schedule|hours|location/.test(s)) return "list";
  return "text";
}

export interface ShapeContext {
  name: string;
  cta: string;
  ctaClose: string;
}

// The planned sections of one page, each carrying the text of the standard section that is closest to it.
export function shapeSections(std: Sec[], planned: BlueSection[], ctx: ShapeContext): Sec[] {
  if (!planned.length) return std;
  const info = std.map((s, i) => ({ t: words(s.title), p: words(s.purpose), hero: i === 0 && s.layout === "hero", closing: i === std.length - 1 && s.layout === "cta" }));
  const pairs: { b: number; s: number; score: number }[] = [];
  planned.forEach((b, bi) => {
    const t = words(b.title);
    const p = words(b.purpose);
    std.forEach((s, si) => {
      let score = 0;
      if (isHero(b.title, bi) && info[si].hero) score += 10;
      if (isClosing(b.title) && info[si].closing) score += 10;
      if (norm(b.title) === norm(s.title)) score += 8;
      score += overlap(t, info[si].t) * 3 + overlap(t, info[si].p) + overlap(p, info[si].p) * 0.5;
      if (score >= 2.5) pairs.push({ b: bi, s: si, score });
    });
  });
  pairs.sort((a, b) => b.score - a.score || a.b - b.b);
  const match = new Map<number, number>();
  const used = new Set<number>();
  for (const x of pairs) {
    if (match.has(x.b) || used.has(x.s)) continue;
    match.set(x.b, x.s);
    used.add(x.s);
  }
  return planned.map((b, i): Sec => {
    const layout = guessLayout(b.title, b.look, i);
    const from = match.has(i) ? std[match.get(i)!] : undefined;
    if (from) return { ...from, title: b.title, purpose: b.purpose || from.purpose, look: b.look || undefined };
    // No standard text comes close: a short, honest sample the writer (or the owner) replaces.
    return {
      title: b.title,
      purpose: b.purpose || `Show ${b.title.toLowerCase()}.`,
      headline: b.title,
      copy: `${b.title} — ${ctx.name}. *(${EXAMPLE_TAG})*`,
      cta: layout === "hero" ? ctx.cta : layout === "cta" ? ctx.ctaClose : undefined,
      layout,
      look: b.look || undefined,
    };
  });
}

// Where a fact of the owner usually sits, by the words of a section.
const HOMES: Record<string, RegExp> = {
  menu: /menu|dish|drink|food|bake|coffee/i,
  hours: /hour|visit|find|location|contact/i,
  address: /find|location|visit|map|contact/i,
  visit: /find|location|visit|map|contact/i,
  where: /find|location|visit|venue|contact/i,
  contact: /contact|reach|message|talk|closing|call to action/i,
  link: /hero|play|buy|closing|call to action/i,
  products: /product|catalog|collection|shop/i,
  services: /service|offer|what we do/i,
  offer: /offer|service|what/i,
  offers: /package|room|offer|trip/i,
  price: /pric|package|plan|ticket/i,
  rules: /rule|play|step|how/i,
  heroes: /hero(es)?\b|character|cast|roster/i,
  work: /work|project|portfolio|case/i,
  projects: /work|project|portfolio/i,
  programmes: /program|class|course/i,
  programs: /program|impact|work/i,
  schedule: /schedule|agenda|timetable|programme/i,
  listings: /listing|propert|home/i,
  delivery: /deliver|return|shipping|order/i,
  features: /feature|product|what it does/i,
};

const textOfSec = (s: Sec) => norm([s.title, s.purpose, s.headline, s.copy, s.cta, s.opens, ...(s.extra ?? [])].filter(Boolean).join(" "));
const anchorOf = (v: string) => norm(v).slice(0, 28);

// Every line of every fact the owner gave must be somewhere on the site. Lines that fell off while the
// pages were being shaped are added to the section that fits them best.
export function keepFacts(plans: PagePlan[], states: NeedState[]): PagePlan[] {
  const out = plans.map((p) => ({ ...p, sections: p.sections.map((s) => ({ ...s })) }));
  if (!out.length) return out;
  let all = out.flatMap((p) => p.sections).map(textOfSec).join(" ");
  for (const st of states) {
    // Sentences are notes to write from, not a line to add to a page.
    if (!st.have || !st.value || st.need.key === "assets" || isProse(st.value)) continue;
    const items = st.items.length ? st.items : st.value.split(/\s*\n\s*/).filter(Boolean);
    const lost = items.filter((x) => anchorOf(x).length >= 4 && !all.includes(anchorOf(x)));
    if (!lost.length) continue;
    const re = HOMES[st.need.key] ?? new RegExp(st.need.key, "i");
    let best: { sec: Sec; score: number } | null = null;
    out.forEach((p) => {
      p.sections.forEach((s, i) => {
        const hero = i === 0;
        let score = 0;
        if (re.test(s.title)) score += 6;
        if (re.test(p.page)) score += 4;
        if (re.test(s.purpose)) score += 2;
        if (!hero) score += 1;
        if (hero && st.need.key !== "link") score -= 3;
        if (!best || score > best.score) best = { sec: s, score };
      });
    });
    const target = (best as { sec: Sec; score: number } | null)?.sec;
    if (!target) continue;
    const label = st.need.key.charAt(0).toUpperCase() + st.need.key.slice(1);
    target.extra = [...(target.extra ?? []), ...lost.map((x) => `${label}: “${x}”`)];
    all += ` ${lost.map(norm).join(" ")}`;
  }
  return out;
}

// Several pages folded into the home page: the main block of each other page becomes a section of it.
export function foldIntoOnePage(plans: PagePlan[]): PagePlan[] {
  const home = plans.find((p) => p.page === "Home") ?? plans[0];
  if (!home || plans.length < 2) return plans;
  const last = home.sections[home.sections.length - 1];
  const closing = last && last.layout === "cta" ? last : undefined;
  const body = closing ? home.sections.slice(0, -1) : [...home.sections];
  for (const p of plans) {
    if (p === home) continue;
    const main = p.sections.find((s) => s.layout !== "hero" && s.layout !== "cta") ?? p.sections[0];
    if (!main) continue;
    // A home block that already points to this page makes way for the block itself.
    const teaser = body.findIndex((s) => s.extra?.some((e) => e.includes(`to the ${p.page} page`)));
    const sec: Sec = { ...main, title: p.page, purpose: main.purpose, headline: main.headline ?? p.label };
    if (teaser >= 0) body[teaser] = sec;
    else body.push(sec);
  }
  // "See all" links have nowhere to go on a single page.
  const sections = [...body, ...(closing ? [closing] : [])].map((s) => {
    const extra = s.extra?.filter((e) => !/to the [A-Za-z ]+ page\.?$/.test(e));
    return { ...s, extra: extra?.length ? extra : undefined };
  });
  return [{ ...home, sections }];
}

// A revision starts from the finished text: a planned section that already exists keeps what it says.
export function carryPrevious(plans: PagePlan[], previous: PagePlan[]): PagePlan[] {
  return plans.map((p) => {
    const old = previous.find((x) => norm(x.page) === norm(p.page));
    if (!old) return p;
    return {
      ...p,
      seoTitle: old.seoTitle,
      seoDesc: old.seoDesc,
      sections: p.sections.map((s) => {
        const was = old.sections.find((x) => norm(x.title) === norm(s.title));
        if (!was) return s;
        return { ...s, headline: was.headline, copy: was.copy, cta: was.cta, extra: was.extra, opens: was.opens, note: was.note, layout: was.layout, look: s.look ?? was.look, purpose: s.purpose || was.purpose };
      }),
    };
  });
}
