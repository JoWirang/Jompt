// Spec writer that asks an AI model for a tailored Spec. Used for paid tokens
// when PRD_GENERATOR=ai and an AI key is set. Works with any OpenAI-compatible
// API or with the Claude API (PRD_AI_PROVIDER).
//
// Two ways to write it. By default the Spec is written in parts at the same time (ai-parts.ts),
// which takes about a third of the time; PRD_AI_PARALLEL=0 asks for the whole Spec in one request.
import { aiModels, aiTimeouts } from "./config";
import { redact } from "./redact";
import { analyseBrief, suggestionsSection, type Brief } from "./brief";
import { ask, referenceText, SYSTEM } from "./ai-prompt";
import { AiTimeoutError, chat, secs, watchdog } from "./ai-transport";
import { parallelEnabled, writeAiPrdParallel } from "./ai-parts";
import type { Change } from "./architect";
import type { PrdInput, PrdResult, PrdTemplateInfo } from "./types";

export { AiTimeoutError };

// What comes back is checked before it is accepted: a model that stops early or
// forgets the build prompt should hand over to the next one, not to the customer.
export function finishSpec(raw: string, brief: Brief): string {
  let md = raw.trim();
  // Some models wrap the whole answer in a code fence or add a line before the title.
  const fenced = md.match(/^```(?:markdown|md)?\n([\s\S]*?)\n```$/);
  if (fenced) md = fenced[1].trim();
  const at = md.search(/^# .*Spec/m);
  if (at > 0) md = md.slice(at);
  const need = ["## 1.", "## 2.", "## 3.", "## 4.", "## 5.", "## 6.", "## 7.", "## 8.", "## 9.", "## 10.", "## Build prompt"];
  let pos = -1;
  for (const h of need) {
    const i = md.indexOf(h, pos + 1);
    if (i < 0) throw new Error(`The Spec is missing "${h}".`);
    pos = i;
  }
  const build = md.slice(md.indexOf("## Build prompt"));
  const block = build.match(/```[a-z]*\n([\s\S]*?)```/);
  if (!block || block[1].trim().length < 600) throw new Error("The build prompt is missing or too short.");
  // Section 11 is the extra value on top of the ten basics; add it ourselves if the model skipped it.
  if (!/^## 11\./m.test(md)) md = md.replace("## Build prompt", `${suggestionsSection(brief)}\n## Build prompt`);
  return md;
}

// The two messages sent to the model, exposed so scripts/check-spec.ts can inspect them.
export function aiPromptFor(input: PrdInput, t: PrdTemplateInfo): { system: string; user: string } {
  return { system: SYSTEM, user: `${referenceText(t)}\n\n${ask(input, analyseBrief(input, t))}` };
}

export async function writeAiPrd(input: PrdInput, t: PrdTemplateInfo, opts: { signal?: AbortSignal } = {}): Promise<PrdResult> {
  return parallelEnabled() ? writeAiPrdParallel(input, t, opts) : writeAiPrdOneCall(input, t, opts);
}

// A change to a finished Spec. It always goes through the full writer (plan, then every part): there is
// no cheaper path, and no fallback to the instant writer.
export async function reviseAiPrd(change: Change, t: PrdTemplateInfo, opts: { signal?: AbortSignal } = {}): Promise<PrdResult> {
  return writeAiPrdParallel(change.previous.input, t, { ...opts, change });
}

// The whole Spec in one request. Slower (a full Spec is a long answer), kept as a switch and as the reference.
async function writeAiPrdOneCall(input: PrdInput, t: PrdTemplateInfo, opts: { signal?: AbortSignal } = {}): Promise<PrdResult> {
  const brief = analyseBrief(input, t);
  const to = aiTimeouts();
  const started = Date.now();
  const minTry = Math.min(40_000, to.totalMs / 4); // the least time worth giving another model
  // Try each configured model in order; the first one that returns a complete Spec wins.
  // All of them together share one time budget, so a slow model cannot keep a visitor waiting.
  const errors: string[] = [];
  let slow = false;
  for (const model of aiModels()) {
    const left = to.totalMs - (Date.now() - started);
    if (opts.signal?.aborted) throw new Error("cancelled: the visitor left");
    if (left < minTry && errors.length > 0) {
      errors.push(`${model}: skipped, only ${secs(left)}s left`);
      break;
    }
    const wd = watchdog({ totalMs: left, firstMs: to.firstByteMs, idleMs: to.idleMs, outer: opts.signal });
    const t0 = Date.now();
    try {
      const raw = await chat({ model, system: SYSTEM, user: [referenceText(t), ask(input, brief)], wd });
      if (!raw) throw new Error("empty Spec");
      const md = finishSpec(raw, brief);
      console.log(`AI Spec written by ${model} in ${secs(Date.now() - t0)}s, ${md.length} chars`);
      return { title: `${input.businessName} — website Spec`, markdown: md };
    } catch (err) {
      const why = wd.explain(err);
      const msg = redact(why);
      if (why instanceof AiTimeoutError) slow = true;
      errors.push(`${model}: ${msg}`);
      // One flat line: the log keeps the text, not the error object.
      console.error(`AI model failed: ${model} after ${secs(Date.now() - t0)}s: ${msg}`);
      if (opts.signal?.aborted) throw why;
    } finally {
      wd.done();
    }
  }
  const text = `All AI models failed. ${errors.join(" | ")}`;
  throw slow ? new AiTimeoutError(text) : new Error(text);
}
