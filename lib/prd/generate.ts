import type { PrdEngine } from "./config";
import type { PrdInput, PrdResult, PrdTemplateInfo } from "./types";
import { writeTemplatePrd } from "./template-writer";
import { writeAiPrd } from "./ai-writer";

export async function generatePrd(engine: PrdEngine, input: PrdInput, t: PrdTemplateInfo, opts: { signal?: AbortSignal } = {}): Promise<PrdResult> {
  return engine === "ai" ? writeAiPrd(input, t, opts) : writeTemplatePrd(input, t);
}
