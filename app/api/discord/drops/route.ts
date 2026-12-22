import { NextResponse } from "next/server";
import { adminGate } from "@/lib/discord-bot/admin";
import { announceDrops } from "@/lib/discord-bot/drops";
import { NO_STORE } from "@/lib/security";

export const runtime = "nodejs";

// POST /api/discord/drops — announce templates that are new in the catalog (see lib/discord-bot/drops.ts).
// Called by the Worker's cron trigger (worker.ts) and by hand with the admin secret. Safe to call as often
// as you like: a template is announced once, and the first call only records what already exists.
export async function POST(req: Request) {
  const denied = await adminGate(req);
  if (denied) return denied;
  try {
    const result = await announceDrops();
    if (result.status === "failed") console.error("Discord drops failed:", result.error);
    return NextResponse.json(result, { status: result.status === "failed" ? 502 : 200, headers: NO_STORE });
  } catch (err) {
    console.error("Discord drops crashed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ status: "failed", error: "internal error" }, { status: 500, headers: NO_STORE });
  }
}
