import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { SITE } from "@/lib/site";
import { freeAiDailyCap, paidEngine, prdEnabled, specLive, type PrdEngine } from "@/lib/prd/config";
import { cleanPrdInput, templateInfo } from "@/lib/prd/types";
import { generatePrd } from "@/lib/prd/generate";
import { AiTimeoutError } from "@/lib/prd/ai-writer";
import { redact } from "@/lib/prd/redact";
import { refundCharge, releaseAiSlot, saveDocument, settleCharge, startCharge, takeFreeAiSlot } from "@/lib/prd/accounts";
import { currentUser } from "@/lib/session";
import { isCrossSite, NO_STORE } from "@/lib/security";
import { clientIp, overLimit, tooManyRequests } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const maxDuration = 300; // the AI writer gives up on its own well before this (PRD_AI_TIMEOUT_SEC, 200 by default)

export async function POST(req: Request) {
  if (!prdEnabled()) return NextResponse.json({ error: "Not found" }, { status: 404 });
  // Coming soon: nothing starts and no token is touched (the check comes before sign-in and the database).
  if (!specLive()) return NextResponse.json({ error: "The Spec generator is coming soon." }, { status: 403, headers: NO_STORE });
  if (isCrossSite(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: NO_STORE });
  // Floods are stopped before anything is looked up; a limited request never touches a token.
  const ip = clientIp(req);
  if (ip && (await overLimit("RL_IP", `generate:${ip}`))) return tooManyRequests();
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Please sign in first." }, { status: 401, headers: NO_STORE });
  if (await overLimit("RL_SPEC", user.id)) return tooManyRequests();

  const input = cleanPrdInput(await req.json().catch(() => null));
  if (typeof input === "string") return NextResponse.json({ error: input }, { status: 400, headers: NO_STORE });
  const record = await store.getBySlug(input.templateSlug);
  if (!record) return NextResponse.json({ error: "Template not found." }, { status: 404, headers: NO_STORE });
  // The picture of the real site goes into the Build prompt, so a builder can look at what it is matching.
  const shot = await store.screenshotOf(record.slug);
  const screenshot = shot ? new URL(shot, SITE.url).href : null;

  // Taking the token and recording the attempt is one step. From here on, the token is
  // always settled (Spec saved) or refunded; if this request dies in between, the stale
  // attempt is refunded the next time the balance is read (see refundStaleCharges).
  const charge = await startCharge(user, input.templateSlug);
  if (!charge) return NextResponse.json({ error: "You have no Spec tokens left.", needTokens: true }, { status: 402, headers: NO_STORE });

  // Free and paid tokens both use the AI writer (falls back to the instant writer without a key).
  let engine: PrdEngine = paidEngine();
  // Past the day's number of free AI Specs, free tokens get the instant writer. Paid tokens are never limited.
  // If the counter cannot be read, the instant writer is used too: the cap is there to protect the AI bill.
  let aiSlot: string | null = null;
  if (engine === "ai" && charge.tier === "free") {
    aiSlot = await takeFreeAiSlot(freeAiDailyCap()).catch((e) => {
      console.error(`AI daily counter failed: ${redact(e)}`);
      return null;
    });
    if (!aiSlot) {
      console.log("Free AI Spec limit for today reached, using the instant writer");
      engine = "template";
    }
  }
  const t0 = Date.now();
  try {
    let result;
    try {
      result = await generatePrd(engine, input, templateInfo(record, screenshot), { signal: req.signal });
    } catch (aiErr) {
      // If the AI provider is down, still deliver the instant Spec instead of an error.
      if (engine !== "ai" || req.signal.aborted) throw aiErr;
      console.error(`AI writer failed, using the instant writer instead: ${redact(aiErr)}`);
      if (aiSlot) await releaseAiSlot(aiSlot).catch((e) => console.error(`AI daily counter failed: ${redact(e)}`));
      engine = "template";
      result = await generatePrd(engine, input, templateInfo(record, screenshot), { signal: req.signal });
    }
    const id = await saveDocument(user.id, { ...result, tier: charge.tier, engine, input });
    // The Spec exists; if marking the token as used fails, the stale refund returns it later, which only costs us.
    await settleCharge(charge.id).catch((e) => console.error("Settle failed", e));
    return NextResponse.json({ id }, { headers: NO_STORE });
  } catch (err) {
    const slow = err instanceof AiTimeoutError;
    console.error(`Spec generation failed after ${Math.round((Date.now() - t0) / 1000)}s (${slow ? "too slow" : "error"}): ${redact(err)}`);
    const refunded = await refundCharge(charge.id).then(
      () => true,
      (e) => {
        console.error("Refund failed", e);
        return false;
      },
    );
    const base = slow
      ? "The AI writer is too slow right now and took longer than we allow."
      : "Something went wrong while writing your Spec.";
    const tail = refunded
      ? "Your token was returned, please try again in a moment."
      : "We could not return your token just now; it will be returned automatically within a few minutes.";
    return NextResponse.json({ error: `${base} ${tail}`, retry: true }, { status: slow ? 504 : 500, headers: NO_STORE });
  }
}
