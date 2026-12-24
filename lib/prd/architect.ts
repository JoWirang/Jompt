// Asks a model to plan the site before anything is written: which pages, which sections on each,
// how every section is composed, and which facts the owner gave. The writers then follow that plan
// (ai-parts.ts). For a revision the model gets the current plan and the change the owner asked for.
// Without a usable answer a first Spec falls back to the standard plan; a revision is not delivered.
import { aiModels, aiTimeouts } from "./config";
import { redact } from "./redact";
import { chat, secs, watchdog } from "./ai-transport";
import { ownerBrief } from "./ai-prompt";
import { designDigest, MAX_SECTIONS, parseBlueprint, type Blueprint } from "./blueprint";
import { NEEDS } from "./subject";
import { ARCHETYPES, pick } from "./suggest";
import type { SpecData, SpecKit } from "./template-writer";
import { MAX_PAGES, PRD_FEATURES, PRD_PAGE_OPTIONS, type PrdInput, type PrdTemplateInfo } from "./types";

export const architectEnabled = () => process.env.PRD_AI_ARCHITECT !== "0" && process.env.PRD_AI_ARCHITECT !== "false";

export const ARCHITECT_SYSTEM = `You are a web design director who plans one small business website before anyone writes it. You decide the pages, the sections on each page and how every section is composed, so that the site fits THIS business and looks as considered as the design reference.

Reply with one JSON object only: no prose, no code fence.
{"kind":"food","second":null,"format":"multi-page","pages":[{"name":"Home","sections":[{"title":"...","purpose":"...","look":"..."}]}],"features":["..."],"facts":{"menu":"..."},"colors":"","tone":"","language":""}

Rules
- Read the owner's answers closely. Every page, section, feature and detail they ask for must appear. Their words beat every default.
- Sections: what this visitor needs, in the order they need it. The home page has 5 to 8, other pages 2 to 6. Start each page with a hero and end a page that asks for action with a section titled "Closing call to action". Give the others concrete English titles ("Today's roast board", not "Features").
- purpose: one short sentence, under 100 characters.
- look: one or two sentences, under 220 characters, saying how the section is composed: grid, alignment, type size, how pictures are cropped or placed, colour use, motion. Take the visual language from the design reference notes. Never mention the reference, its brand or its subject, and give no hex values. No two neighbouring sections are composed the same way.
- Page names: use these where they fit: ${PRD_PAGE_OPTIONS.join(", ")}. Otherwise a short name in the site language.
- format: "one-page" when there is one simple offer and one action (then give only a Home page holding every section), else "multi-page".
- features: what the site must do. Use these names where they fit: ${PRD_FEATURES.join(", ")}. Add your own short name for anything else the owner asks for. Leave out what nobody needs.
- kind and second: ids from the list given; second only when the business clearly does two different things, else null.
- facts: only what the owner really wrote, copied word for word (several items on separate lines inside the string). Leave the rest out.
- colors, tone, language: only when the owner's text asks for them, else "".`;

export interface Change {
  instruction: string;
  previous: SpecData;
}

const currentPlan = (d: SpecData) =>
  JSON.stringify({
    kind: d.kind,
    second: d.second,
    format: d.input.format === "one-page" ? "one-page" : "multi-page",
    pages: d.pages.map((p) => ({ name: p.page, sections: p.sections.map((s) => ({ title: s.title, purpose: s.purpose, look: s.look ?? "" })) })),
    features: d.input.features,
  });

export function architectPrompt(kit: SpecKit, input: PrdInput, t: PrdTemplateInfo, change?: Change): string {
  const b = kit.brief;
  const notes = designDigest(t.prompt, t.title) || `${t.style} style; sections seen: ${t.sectionTypes.join(", ") || "n/a"}.`;
  const words = change ? change.previous.input : input;
  // ownerBrief lists pages and features; when nobody chose them they are not the owner's words.
  const brief = ownerBrief(words)
    .split("\n")
    .filter((l) => !(l.startsWith("Pages:") || l.startsWith("Features:")))
    .join("\n");
  const kinds = ARCHETYPES.map((a) => `${a.id} = ${pick(a.label, "en")}`).join("; ");
  const facts = (NEEDS[b.archetype.id] ?? NEEDS.general).map((n) => `- ${n.key}: ${pick(n.ask, "en")}`).join("\n");

  const out = [`THE OWNER'S ANSWERS\n${brief}`, `DESIGN REFERENCE NOTES (how it should look; they are about another business)\n${notes}`, `Kinds of site: ${kinds}.`];
  if (change) {
    out.push(
      `THE CURRENT PLAN\n${currentPlan(change.previous)}`,
      `THE OWNER'S CHANGE REQUEST (about the finished website plan and its text)\n“${change.instruction}”`,
      `Return the whole plan again with the request carried out fully and well. Keep every page, section, title, purpose, look and feature the request does not touch exactly as it is, character for character. When it asks for a different look or feel, rewrite the look of the sections concerned with real care. Set colors, tone or language only if the request changes them.\n\nFacts to look for in the request or the answers:\n${facts}`,
    );
  } else {
    const chosen = input.ownPages ? input.pages : null;
    const decided = [
      chosen ? `Pages: the owner chose them. Plan exactly these, in this order: ${chosen.join(", ")}.` : `Pages: you decide (1 to ${MAX_PAGES}, "Home" first). Add a page only when it has enough real content.`,
      input.format && input.format !== "auto" ? `Format: ${input.format}.` : "Format: you decide.",
      input.ownFeatures ? `Features: the owner chose them: ${input.features.join(", ") || "none"}. Do not change the list.` : "Features: you decide.",
    ];
    const start = kit.plans.map((p) => `${p.page}: ${p.sections.map((s) => s.title).join(", ")}`).join("\n");
    out.push(
      `DECIDED\n${decided.join("\n")}`,
      `A STANDARD PLAN (computed without any thought about this business; do clearly better than this)\nKind of site: ${b.archetype.id}\n${start}`,
      `FACTS TO LOOK FOR (use these keys)\n${facts}`,
    );
  }
  out.push(`At most ${MAX_SECTIONS} sections per page. Answer with the JSON object now.`);
  return out.join("\n\n");
}

// Returns null when no model produced a usable plan in time.
export async function planSite(kit: SpecKit, input: PrdInput, t: PrdTemplateInfo, opts: { signal?: AbortSignal; change?: Change } = {}): Promise<Blueprint | null> {
  const to = aiTimeouts();
  const started = Date.now();
  // A revision rewrites a plan that already exists, and it must not be lost for want of a few seconds.
  const budget = opts.change ? Math.min(90_000, to.totalMs * 0.45) : Math.min(60_000, to.totalMs * 0.3);
  const user = architectPrompt(kit, input, t, opts.change);
  const rules = {
    input: opts.change ? opts.change.previous.input : input,
    chosenPages: !opts.change && input.ownPages ? input.pages : null,
    format: (opts.change ? "auto" : (input.format ?? "auto")) as "auto" | "one-page" | "multi-page",
    fallbackFormat: (opts.change?.previous.input.format === "one-page" ? "one-page" : "multi-page") as "one-page" | "multi-page",
  };
  let tried = 0;
  for (const model of aiModels().slice(0, 2)) {
    const left = budget - (Date.now() - started);
    if (opts.signal?.aborted || (tried > 0 && left < budget / 4)) break;
    tried += 1;
    const wd = watchdog({ totalMs: left, firstMs: Math.min(to.firstByteMs, 30_000, left), idleMs: Math.min(to.idleMs, 30_000), outer: opts.signal });
    const t0 = Date.now();
    try {
      const raw = await chat({ model, system: ARCHITECT_SYSTEM, user, wd, maxTokens: Number(process.env.PRD_AI_PART_MAX_TOKENS) || 8000, label: "plan" });
      const plan = parseBlueprint(raw, rules, kit.brief.archetype.id, opts.change?.instruction ?? "");
      console.log(`AI plan by ${model} in ${secs(Date.now() - t0)}s: ${plan.pages.length} page(s), ${plan.pages.reduce((a, p) => a + p.sections.length, 0)} sections`);
      return plan;
    } catch (err) {
      console.error(`AI plan failed: ${model} after ${secs(Date.now() - t0)}s: ${redact(wd.explain(err))}`);
    } finally {
      wd.done();
    }
  }
  return null;
}
