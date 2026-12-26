// Asks a model to plan the site before anything is written: which pages, which sections on each,
// how every section is composed, and which facts the owner gave. The writers then follow that plan
// (ai-parts.ts). For a revision the model gets the current plan and the change the owner asked for.
// Without a usable answer a first Spec falls back to the standard plan; a revision is not delivered.
import { aiModels, aiTimeouts } from "./config";
import { redact } from "./redact";
import { chat, secs, watchdog } from "./ai-transport";
import { ownerBrief } from "./ai-prompt";
import { NO_AI_TELLS } from "./reference";
import { designDigest, MAX_SECTIONS, parseBlueprint, type Blueprint } from "./blueprint";
import { referenceBuild } from "./reference-build";
import { NEEDS } from "./subject";
import { ARCHETYPES, pick } from "./suggest";
import type { SpecData, SpecKit } from "./template-writer";
import { MAX_PAGES, PRD_FEATURES, PRD_PAGE_OPTIONS, type PrdInput, type PrdTemplateInfo } from "./types";

export const architectEnabled = () => process.env.PRD_AI_ARCHITECT !== "0" && process.env.PRD_AI_ARCHITECT !== "false";

export const ARCHITECT_SYSTEM = `You are a web design director who plans one small business website before anyone writes it. You decide the pages, the sections on each page and how every section is composed. The owner picked a design reference: the finished site must look like that reference, carrying this owner's business.

Reply with one JSON object only: no prose, no code fence.
{"kind":"food","second":null,"format":"multi-page","pages":[{"name":"Home","sections":[{"title":"...","purpose":"...","look":"..."}]}],"features":["..."],"facts":{"menu":"..."},"colors":"","tone":"","language":"","palette":{"background":"#FFFFFF","surface":"#F5F5F5","ink":"#111111","muted":"#555555","border":"#E5E5E5","accent":"#111111","accent2":"#3A8FBD"},"fonts":{"heading":"Inter Tight","body":"Inter"},"business":"...","audience":"..."}

Rules
- Read the owner's answers closely. Every page, section, feature and detail they ask for must appear. Their words beat every default.
- Sections: when the reference's home page is listed section by section, the home page copies it: one section per listed part, in the same order, each composed like that part and carrying this business's content (join neighbouring small parts only when there are more than ${MAX_SECTIONS}); only a closing call to action may be added after them, and nothing the owner asked for may be left out, so give it the closest part or put it on another page. Without a list, the home page has 5 to 8 sections in the order this visitor needs them. Other pages have 2 to 6. Start each page with a hero and end a page that asks for action with a section titled "Closing call to action". Give the others concrete English titles ("Today's roast board", not "Features").
- purpose: one short sentence, under 100 characters, in English.
- look: one or two sentences in English, under 220 characters, saying how the section is composed: grid, alignment, type size, how pictures are cropped or placed, colour use, motion. Compose it the way the reference composes its matching part, above all the header area and the hero (full-bleed, split or centred; where the headline sits and how large it is). When the reference opens on a full-screen video or photo, the headline sits on top of that picture, not above or below it, unless the notes say the two are apart. Pictures show this business: the reference's own products, places and people never appear. Where the reference plays a video, compose a large still picture; plan a video section or play button only when the owner says they have a video. Do not tone the reference down and do not invent devices it does not have. Never mention the reference, its brand or its subject, and give no hex values.
- ${NO_AI_TELLS}
- palette: the reference's own colours, as hex: its measured colour tokens when the notes list them, else your most faithful reading of its description. background = page, ink = main text, accent = buttons.
- fonts: Google Fonts family names: the reference's typefaces when Google Fonts has them, else the closest ones.
- business: what kind of business this is, 2 to 5 words in the site language. audience: who visits, one short phrase in English.
- Page names: use these where they fit: ${PRD_PAGE_OPTIONS.join(", ")}. Otherwise a short name in the site language.
- format: "one-page" when there is one simple offer and one action (then give only a Home page holding every section), else "multi-page".
- features: what the site must do. Use these names where they fit: ${PRD_FEATURES.join(", ")}. Add your own short name for anything else the owner asks for. Leave out what nobody needs.
- kind and second: ids from the list given; second only when the business clearly does two different things, else null.
- facts: only what the owner really wrote, copied word for word as short items (a name, a product, a price, a service; several on separate lines inside the string). Never a whole sentence of their description. Leave the rest out.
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
    ...(d.ref ? { palette: { ...d.ref.tokens, background: d.ref.tokens.bg }, fonts: { heading: d.ref.heading, body: d.ref.body } } : {}),
    business: d.business ?? "",
    audience: d.audience ?? "",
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

  const slots = referenceBuild(t.prompt, t.title).slots;
  const list = slots.length ? `\n\nTHE REFERENCE'S HOME PAGE, in order (copy this structure)\n${slots.map((s, i) => `${i + 1}. ${s}`).join("\n")}` : "";
  const out = [`THE OWNER'S ANSWERS\n${brief}`, `DESIGN REFERENCE NOTES (the look to reproduce; they are about another business)\n${notes}${list}`, `Kinds of site: ${kinds}.`];
  if (change) {
    out.push(
      `THE CURRENT PLAN\n${currentPlan(change.previous)}`,
      `THE OWNER'S CHANGE REQUEST (about the finished website plan and its text)\n“${change.instruction}”`,
      `Return the whole plan again with the request carried out fully and well. Keep every page, section, title, purpose, look and feature the request does not touch exactly as it is, character for character. When it asks for a different look or feel, rewrite the look of the sections concerned with real care. Keep the palette, fonts, business and audience unless the request changes them. Set colors, tone or language only if the request changes them.\n\nFacts to look for in the request or the answers:\n${facts}`,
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
      const raw = await chat({ model, system: ARCHITECT_SYSTEM, user, wd, maxTokens: Number(process.env.PRD_AI_PART_MAX_TOKENS) || 16000, label: "plan" });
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
