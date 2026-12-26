// Settings for the custom PRD feature. Everything is read from environment
// variables so it can be changed in the Cloudflare dashboard without touching code.
//
//   PRD_ENABLED=0            hide the feature (it is on by default)
//   NEXT_PUBLIC_SPEC_LIVE=1  open the Spec generator to everyone: new Specs and buying tokens.
//                            Without it the feature shows as "Coming soon" (a sample Spec, no form,
//                            no checkout) while saved Specs and tokens stay visible. It is a BUILD
//                            variable: set it in Workers Builds and redeploy, nothing else.
//   PRD_GENERATOR=ai         paid tokens use the AI writer ("template" = no AI)
//   PRD_AI_PROVIDER=openai   "openai" = any OpenAI-compatible API (OpenRouter,
//                            DeepSeek, Groq, Together, Gemini's OpenAI endpoint…),
//                            "anthropic" = Claude API
//   PRD_AI_BASE_URL=...      API base URL, e.g. https://openrouter.ai/api/v1
//   PRD_AI_MODEL=...         model name at that provider; comma list = fallbacks in order
//   PRD_AI_API_KEY=...       key for the AI writer (never commit it)
//   PRD_AI_TIMEOUT_SEC=200   most seconds one Spec may take in total, all models together
//   PRD_AI_FIRST_BYTE_SEC=90 give up on a model that sends nothing at all for this long
//   PRD_AI_IDLE_SEC=45       give up on a model whose answer stalls for this long
//   PRD_AI_PARALLEL=0        ask for the whole Spec in one request instead of writing it in parts at the same time
//   PRD_AI_PARALLEL_MAX=5    most requests at once when writing in parts
//   PRD_AI_PART_MAX_TOKENS=16000  answer limit of one part, thinking included
//   PRD_AI_STREAM=0          ask for the whole answer at once instead of streaming it
//   PRD_AI_REASONING=low     reasoning_effort sent to every model. Unset: "low" for DeepSeek models, nothing for
//                            others. An answer that is still cut off is asked for once more with "none".
//   NEXT_PUBLIC_SPEC_BUY=1   sell token packs (needs NEXT_PUBLIC_SPEC_LIVE=1 and the payment keys). Without it
//                            Spec is free: every account gets PRD_FREE_TOKENS, plus a Discord bonus, and nothing
//                            can be bought. Build variable, like NEXT_PUBLIC_SPEC_LIVE.
//   PRD_PACK_TOKENS=5        tokens in one pack
//   PRD_PACK_PRICE_IDR=10000 pack price in rupiah
//   PRD_PACK_PRICE_USD=1     pack price in dollars
//   PRD_FREE_TOKENS=3        tokens every new account starts with
//   PRD_AI_FREE_DAILY_CAP=30 most AI Specs that free tokens get per day (Jakarta time), all accounts together. After
//                            that free tokens get the instant writer. Paid tokens are not limited. 0 = no free AI.
//   PRD_MAX_REVISIONS=2      free revisions of one Spec (no token). 0 turns revising off.
//   PRD_AI_REVISION_DAILY_CAP=60  most free revisions per day, all accounts together (counted apart from new
//                            Specs, so revisions never use up the free AI Specs). Specs paid with bought
//                            tokens are not limited.
//   PRD_AI_ARCHITECT=0       skip the planning request before a Spec is written (the standard page plan is used)
//   PRD_DISCORD_BONUS=3      extra tokens, once per account and once per Discord account, for joining the Discord
//                            server (lib/discord.ts). Needs DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET and
//                            DISCORD_GUILD_ID as Worker secrets; NEXT_PUBLIC_DISCORD_INVITE is the public invite link.

export type PrdEngine = "ai" | "template";

function num(v: string | undefined, fallback: number): number {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

// On by default. Set PRD_ENABLED=0 (at build time and at runtime) to hide the feature.
export function prdEnabled(): boolean {
  const v = process.env.PRD_ENABLED;
  return v !== "0" && v !== "false";
}

// Is the Spec generator open to everyone? Off by default ("Coming soon" preview): nobody can start a
// Spec or buy tokens, but accounts, saved Specs and balances stay visible to those who have them.
// Read through NEXT_PUBLIC_ so Next bakes the same answer into the static pages (header, template
// pages, home) and into the API routes at build time: one variable, no way to get out of step.
export function specLive(): boolean {
  const v = process.env.NEXT_PUBLIC_SPEC_LIVE;
  return v === "1" || v === "true";
}

// Are token packs on sale? Only when the generator is open AND NEXT_PUBLIC_SPEC_BUY=1. While it is not,
// Spec is free (see PRD_FREE_TOKENS and the Discord bonus) and every way to pay is closed: the buy panel,
// the checkout API and the "buy" links. The payment code and the webhooks stay in place; the webhooks keep
// working so an order paid earlier is still credited. NEXT_PUBLIC_ for the same reason as specLive().
export function buyOpen(): boolean {
  const v = process.env.NEXT_PUBLIC_SPEC_BUY;
  return specLive() && (v === "1" || v === "true");
}

// The feature exists but is shown as a preview only.
export function specSoon(): boolean {
  return prdEnabled() && !specLive();
}

// Engine used for every token (free and paid).
export function paidEngine(): PrdEngine {
  if (process.env.PRD_GENERATOR === "template") return "template";
  // Without a key the AI writer cannot run; fall back instead of failing.
  return aiKey() && aiModel() ? "ai" : "template";
}

export type AiProvider = "openai" | "anthropic";

export function aiProvider(): AiProvider {
  return process.env.PRD_AI_PROVIDER === "anthropic" ? "anthropic" : "openai";
}

export function aiKey(): string {
  return process.env.PRD_AI_API_KEY || (aiProvider() === "anthropic" ? process.env.ANTHROPIC_API_KEY ?? "" : "");
}

export function aiBaseUrl(): string {
  const v = process.env.PRD_AI_BASE_URL;
  if (v) return v.replace(/\/+$/, "");
  return aiProvider() === "anthropic" ? "" : "https://api.openai.com/v1";
}

// PRD_AI_MODEL may list several models separated by commas: the first is
// tried first, and the others are used in order if it fails.
export function aiModels(): string[] {
  const list = (process.env.PRD_AI_MODEL ?? "").split(",").map((m) => m.trim()).filter(Boolean);
  if (list.length) return list;
  return aiProvider() === "anthropic" ? ["claude-sonnet-5-5"] : [];
}

function seconds(v: string | undefined, fallback: number): number {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

// How long the AI writer may take. A slow model is abandoned and a token is never kept
// for a Spec that was not delivered (see the refund in app/api/prd/generate/route.ts).
export const aiTimeouts = () => ({
  totalMs: seconds(process.env.PRD_AI_TIMEOUT_SEC, 200) * 1000,
  firstByteMs: seconds(process.env.PRD_AI_FIRST_BYTE_SEC, 90) * 1000,
  idleMs: seconds(process.env.PRD_AI_IDLE_SEC, 45) * 1000,
});

export function aiModel(): string {
  return aiModels()[0] ?? "";
}

export const PRD_PACK = {
  tokens: num(process.env.PRD_PACK_TOKENS, 5),
  priceIDR: num(process.env.PRD_PACK_PRICE_IDR, 10000),
  priceUSD: num(process.env.PRD_PACK_PRICE_USD, 1),
};

export const PRD_FREE_TOKENS = num(process.env.PRD_FREE_TOKENS, 3);

// Daily ceiling for AI Specs paid with free tokens (see takeFreeAiSlot in accounts.ts). An empty variable means the default.
export function freeAiDailyCap(): number {
  return Math.floor(num(process.env.PRD_AI_FREE_DAILY_CAP?.trim() || undefined, 30));
}

// Free revisions of one Spec, and the daily ceiling for them (see the note at the top).
export function maxRevisions(): number {
  return Math.floor(num(process.env.PRD_MAX_REVISIONS?.trim() || undefined, 2));
}
export function revisionDailyCap(): number {
  return Math.floor(num(process.env.PRD_AI_REVISION_DAILY_CAP?.trim() || undefined, 60));
}

// Extra free tokens for joining the Discord server. 0 turns the bonus off.
export const DISCORD_BONUS = Math.floor(num(process.env.PRD_DISCORD_BONUS, 3));
// How old a Discord account must be before it earns anything (the join bonus and everything the bot gives).
export const MIN_ACCOUNT_DAYS = 7;

// The public invite link. A build variable (NEXT_PUBLIC_) so static pages can show it; empty = no Discord
// mention on static pages. Only https://discord.gg/... and https://discord.com/invite/... links are accepted.
export function discordInvite(): string {
  const v = (process.env.NEXT_PUBLIC_DISCORD_INVITE ?? "").trim();
  return /^https:\/\/(discord\.gg|discord\.com\/invite)\/[\w-]+\/?$/i.test(v) ? v : "";
}

// Show "join our Discord for N more tokens" on static pages and in the cat: needs a bonus and an invite link.
export function discordPromo(): number {
  return discordInvite() ? DISCORD_BONUS : 0;
}
