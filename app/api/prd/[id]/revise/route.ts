import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { SITE } from "@/lib/site";
import { maxRevisions, paidEngine, prdEnabled, revisionDailyCap, specLive } from "@/lib/prd/config";
import { templateInfo } from "@/lib/prd/types";
import { AiTimeoutError, reviseAiPrd } from "@/lib/prd/ai-writer";
import { redact } from "@/lib/prd/redact";
import { getRevisable, refundCharge, releaseAiSlot, saveDocument, settleCharge, startRevisionCharge, takeFreeAiSlot } from "@/lib/prd/accounts";
import { currentUser } from "@/lib/session";
import { isCrossSite, NO_STORE } from "@/lib/security";
import { clientIp, overLimit, tooManyRequests } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const maxDuration = 300;

const INSTRUCTION_MIN = 5;
const INSTRUCTION_MAX = 600;

// `code` tells the page which message to show in the visitor's language.
const fail = (status: number, code: string, error: string) => NextResponse.json({ error, code }, { status, headers: NO_STORE });

// A free revision of a finished Spec: the owner says what to change and gets a new version next to
// the old one. It costs no token and is written exactly like a new Spec (plan, then every part). It is
// never written by the instant writer: if the AI cannot do it well, nothing is saved and the revision
// is not used up.
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!prdEnabled()) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!specLive()) return fail(403, "soon", "The Spec generator is coming soon.");
  if (isCrossSite(req)) return fail(403, "failed", "Forbidden");
  const ip = clientIp(req);
  if (ip && (await overLimit("RL_IP", `revise:${ip}`))) return tooManyRequests();
  const user = await currentUser();
  if (!user) return fail(401, "signin", "Please sign in first.");
  if (await overLimit("RL_SPEC", user.id)) return tooManyRequests();

  const body = (await req.json().catch(() => null)) as { instruction?: unknown } | null;
  const instruction = typeof body?.instruction === "string" ? body.instruction.replace(/[\u0000-\u001f\u007f<>`]+/g, " ").replace(/\s+/g, " ").trim().slice(0, INSTRUCTION_MAX) : "";
  if (instruction.length < INSTRUCTION_MIN) return fail(400, "short", "Say what you want changed.");

  const max = maxRevisions();
  if (paidEngine() !== "ai" || max <= 0) return fail(503, "off", "Revisions are not available right now.");
  const { id } = await params;
  const doc = await getRevisable(user.id, id);
  if (!doc) return fail(404, "gone", "This Spec cannot be revised.");
  const record = await store.getBySlug(doc.data.input.templateSlug);
  if (!record) return fail(404, "gone", "The template of this Spec is no longer available.");

  const charge = await startRevisionCharge(user, doc.rootId, max);
  if (!charge) return fail(409, "limit", "This Spec has no revisions left.");

  let slot: string | null = null;
  const giveBack = async () => {
    if (slot) await releaseAiSlot(slot).catch((e) => console.error(`AI daily counter failed: ${redact(e)}`));
    await refundCharge(charge).catch((e) => console.error("Revision refund failed", e));
  };
  if (doc.tier === "free") {
    slot = await takeFreeAiSlot(revisionDailyCap(), "ai_rev").catch((e) => {
      console.error(`AI daily counter failed: ${redact(e)}`);
      return null;
    });
    if (!slot) {
      await giveBack();
      return fail(429, "full", "Free revisions are full for today. Your revision was not used; please try again tomorrow.");
    }
  }

  const t0 = Date.now();
  try {
    const shot = await store.screenshotOf(record.slug);
    const template = templateInfo(record, shot ? new URL(shot, SITE.url).href : null);
    const result = await reviseAiPrd({ instruction, previous: doc.data }, template, { signal: req.signal });
    const newId = await saveDocument(user.id, { ...result, tier: doc.tier, engine: "ai", input: doc.data.input, rootId: doc.rootId });
    await settleCharge(charge).catch((e) => console.error("Settle failed", e));
    return NextResponse.json({ id: newId }, { headers: NO_STORE });
  } catch (err) {
    const slow = err instanceof AiTimeoutError;
    console.error(`Spec revision failed after ${Math.round((Date.now() - t0) / 1000)}s (${slow ? "too slow" : "error"}): ${redact(err)}`);
    await giveBack();
    return slow
      ? fail(504, "slow", "The AI writer is too slow right now. Your revision was not used; please try again in a moment.")
      : fail(500, "failed", "The revision could not be written. Your revision was not used; please try again in a moment.");
  }
}
