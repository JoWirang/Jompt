import { NextResponse } from "next/server";
import { recordCopy } from "@/lib/stats";
import { isCrossSite, NO_STORE } from "@/lib/security";
import { clientIp, overLimit, tooManyRequests } from "@/lib/rate-limit";

export const runtime = "nodejs";

// POST /api/stats/copy — one prompt was copied. Adds 1 to a public total. The request carries
// nothing and the answer is empty, so no personal data is read or kept. Abuse is limited per
// visitor address (RL_IP) and by the page itself, which counts a prompt once per browser tab.
export async function POST(req: Request) {
  if (isCrossSite(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: NO_STORE });
  const ip = clientIp(req);
  if (ip && (await overLimit("RL_IP", `copy:${ip}`))) return tooManyRequests();
  try {
    await recordCopy();
  } catch (err) {
    console.error("Copy count failed", err);
    return NextResponse.json({ error: "Unavailable" }, { status: 503, headers: NO_STORE });
  }
  return new Response(null, { status: 204, headers: NO_STORE });
}
