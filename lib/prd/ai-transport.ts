// How the Spec writers talk to the AI: a watchdog that bounds every request in time, and one
// function that sends a system prompt and a user message to an OpenAI-compatible API (streamed)
// or to the Claude API and returns the answer text. It knows nothing about Specs.
import Anthropic from "@anthropic-ai/sdk";
import { aiBaseUrl, aiKey, aiProvider } from "./config";

// Thrown when the AI writer was too slow, so the route can say so plainly.
export class AiTimeoutError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AiTimeoutError";
  }
}

export const secs = (ms: number) => Math.round((ms / 1000) * 10) / 10;

// Cuts a request off when it takes too long in total, when the model sends nothing for
// a while, or when the visitor leaves. `alive()` is called whenever data arrives.
export function watchdog(opts: { totalMs: number; firstMs: number; idleMs: number; outer?: AbortSignal }) {
  const ctl = new AbortController();
  const state: { why: Error | null; idle?: ReturnType<typeof setTimeout> } = { why: null };
  const stop = (e: Error) => {
    if (state.why) return;
    state.why = e;
    ctl.abort();
  };
  const arm = (ms: number, text: string) => {
    clearTimeout(state.idle);
    state.idle = setTimeout(() => stop(new AiTimeoutError(text)), ms);
  };
  const total = setTimeout(() => stop(new AiTimeoutError(`not finished after ${secs(opts.totalMs)}s`)), opts.totalMs);
  arm(opts.firstMs, `no answer for ${secs(opts.firstMs)}s`);
  const onOuter = () => stop(new Error("cancelled: the visitor left"));
  if (opts.outer?.aborted) onOuter();
  else opts.outer?.addEventListener("abort", onOuter, { once: true });
  return {
    signal: ctl.signal,
    alive: () => arm(opts.idleMs, `stalled for ${secs(opts.idleMs)}s`),
    // The reason we cut it off, if we did, else the error as it came.
    explain: (e: unknown) => state.why ?? e,
    done: () => {
      clearTimeout(total);
      clearTimeout(state.idle);
      opts.outer?.removeEventListener("abort", onOuter);
    },
  };
}

export type Watch = ReturnType<typeof watchdog>;

export interface ChatArgs {
  model: string;
  system: string;
  // One string, or several blocks that are joined (the Claude API caches the first block).
  user: string | string[];
  wd: Watch;
  maxTokens?: number;
  // Shown in the timing and usage log lines, e.g. a part of a Spec written in parallel.
  label?: string;
}

const userText = (a: ChatArgs) => (Array.isArray(a.user) ? a.user.join("\n\n") : a.user);

// Sends one request and returns the answer text. Throws on any failure; the caller decides what next.
export function chat(a: ChatArgs): Promise<string> {
  return aiProvider() === "anthropic" ? viaClaude(a) : viaOpenAiCompatible(a);
}



// Any provider that speaks the OpenAI chat-completions format. The answer is streamed:
// a long Spec can take more than a minute, and a proxy or tunnel in front of the
// provider drops a request that stays silent that long, so data must keep flowing.
async function viaOpenAiCompatible(a: ChatArgs): Promise<string> {
  // A model that thinks first can spend the whole answer limit on thinking and never write the
  // answer. DeepSeek thinks hard unless told otherwise, and a cut-off answer is asked for once
  // more without thinking.
  const set = process.env.PRD_AI_REASONING;
  let effort = set || (/deepseek/i.test(a.model) ? "low" : "");
  let answer = await send(a, effort);
  if (answer.refused && !set && effort) answer = await send(a, (effort = ""));
  if (answer.cut && effort !== "none") {
    console.log(`AI retry: ${a.label ? `${a.label} ` : ""}${a.model} ran past the answer limit; asking again without thinking`);
    answer = await send(a, "none");
  }
  if (answer.refused) throw new Error(answer.refused);
  if (answer.cut) throw new Error("The answer was cut off. Raise PRD_AI_MAX_TOKENS.");
  return answer.text;
}

// One request. "refused" is a provider that would not take the reasoning setting.
async function send(a: ChatArgs, effort: string): Promise<{ text: string; cut: boolean; refused?: string }> {
  const { model, system, wd } = a;
  const user = userText(a);
  const tag = a.label ? `${a.label} ` : "";
  // PRD_AI_STREAM=0 asks for the whole answer at once, for a path that cannot carry a stream.
  const stream = process.env.PRD_AI_STREAM !== "0";
  const t0 = Date.now();
  const res = await fetch(`${aiBaseUrl()}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${aiKey()}`, "Content-Type": "application/json", Accept: "text/event-stream, application/json" },
    body: JSON.stringify({
      model,
      max_tokens: a.maxTokens ?? (Number(process.env.PRD_AI_MAX_TOKENS) || 16000),
      stream,
      ...(effort ? { reasoning_effort: effort } : {}),
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
    signal: wd.signal,
  });
  type Chunk = {
    choices?: { message?: { content?: string | null }; delta?: { content?: string | null; reasoning_content?: string | null; reasoning?: string | null }; finish_reason?: string | null }[];
    usage?: { prompt_tokens?: number; completion_tokens?: number };
    error?: { message?: string } | string;
  };
  const errText = (e: Chunk["error"]) => (typeof e === "string" ? e : e?.message) ?? "unknown";
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as Chunk;
    const why = `AI provider error ${res.status}: ${errText(data.error)}`;
    if (res.status === 400 && /reason|thinking|effort/i.test(errText(data.error))) return { text: "", cut: false, refused: why };
    throw new Error(why);
  }

  let text = "";
  let finish = "";
  let usage: Chunk["usage"];
  // Where the time goes, so a slow Spec can be explained from the logs: how long until the first
  // data, until the first answer text, how much "thinking" came before it, and how many reads the
  // answer arrived in (a few reads for a long answer means something in between buffered the stream).
  const timing = { headers: Date.now() - t0, firstRead: 0, firstWord: 0, reads: 0, thinking: 0 };
  const take = (c: Chunk) => {
    if (c.error) throw new Error(`AI provider error: ${errText(c.error)}`);
    const ch = c.choices?.[0];
    const piece = ch?.delta?.content ?? ch?.message?.content ?? "";
    if (piece && !timing.firstWord) timing.firstWord = Date.now() - t0;
    text += piece;
    timing.thinking += (ch?.delta?.reasoning_content ?? ch?.delta?.reasoning ?? "").length;
    if (ch?.finish_reason) finish = ch.finish_reason;
    if (c.usage) usage = c.usage;
  };

  if (!(res.headers.get("content-type") ?? "").includes("text/event-stream") || !res.body) {
    // The provider ignored "stream" and sent one JSON answer.
    wd.alive();
    take((await res.json().catch(() => ({}))) as Chunk);
  } else {
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    const line = (raw: string) => {
      const l = raw.trim();
      if (!l.startsWith("data:")) return;
      const data = l.slice(5).trim();
      if (!data || data === "[DONE]") return;
      let c: Chunk;
      try {
        c = JSON.parse(data) as Chunk;
      } catch {
        return;
      }
      take(c);
    };
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        wd.alive();
        timing.reads += 1;
        timing.firstRead ||= Date.now() - t0;
        buf += dec.decode(value, { stream: true });
        let nl: number;
        while ((nl = buf.indexOf("\n")) >= 0) {
          line(buf.slice(0, nl));
          buf = buf.slice(nl + 1);
        }
      }
      line(buf);
    } catch (e) {
      await reader.cancel().catch(() => undefined);
      throw e;
    }
  }

  // The provider usually reports what the request used; log it so the real cost can be read from the logs.
  const sec = (ms: number) => (ms ? `${secs(ms)}s` : "-");
  console.log(
    `AI timing: ${tag}${model} stream=${stream} headers=${sec(timing.headers)} firstRead=${sec(timing.firstRead)} firstWord=${sec(timing.firstWord)} total=${sec(Date.now() - t0)} reads=${timing.reads} thinkingChars=${timing.thinking} answerChars=${text.length}`,
  );
  console.log(`AI usage: ${tag}${model} in=${usage?.prompt_tokens ?? `~${Math.round((system.length + user.length) / 3.7)}`} out=${usage?.completion_tokens ?? `~${Math.round(text.length / 3.5)}`}`);
  return { text: text.trim(), cut: finish === "length" };
}

async function viaClaude(a: ChatArgs): Promise<string> {
  const { model, system, wd } = a;
  const client = new Anthropic({ apiKey: aiKey(), maxRetries: 0, ...(aiBaseUrl() ? { baseURL: aiBaseUrl() } : {}) });
  const texts = Array.isArray(a.user) ? a.user : [a.user];
  const params = {
    model,
    max_tokens: a.maxTokens ?? 32000,
    output_config: { effort: "medium" as const },
    system,
    messages: [
      {
        role: "user" as const,
        // The first block (the design reference) is the same for everyone who picks this template.
        content: texts.map((text, i) => ({
          type: "text" as const,
          text,
          ...(i === 0 && texts.length > 1 ? { cache_control: { type: "ephemeral" as const } } : {}),
        })),
      },
    ],
  };
  // On Anthropic's own API, let a declined request continue on a fallback model.
  const message = aiBaseUrl()
    ? await client.messages.stream(params, { signal: wd.signal }).on("text", () => wd.alive()).finalMessage()
    : await client.beta.messages
        .stream({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" }, { signal: wd.signal })
        .on("text", () => wd.alive())
        .finalMessage();
  if (message.stop_reason === "refusal") throw new Error("The AI writer declined this request.");
  if (message.stop_reason === "max_tokens") throw new Error("The answer was cut off. Please try again.");
  const blocks: { type: string; text?: string }[] = message.content;
  return blocks
    .map((b) => (b.type === "text" ? (b.text ?? "") : ""))
    .join("")
    .trim();
}
