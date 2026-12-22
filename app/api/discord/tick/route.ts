import { NextResponse } from "next/server";
import { adminGate } from "@/lib/discord-bot/admin";
import { announceDrops } from "@/lib/discord-bot/drops";
import { runJobs } from "@/lib/discord-bot/jobs";
import { NO_STORE } from "@/lib/security";

export const runtime = "nodejs";

// POST /api/discord/tick — the twice-daily housekeeping: announce new templates, count activity points, give
// rank roles, run the weekly challenge. Called by the Worker's cron trigger (worker.ts) with the admin secret.
export async function POST(req: Request) {
  const denied = await adminGate(req);
  if (denied) return denied;
  const out: Record<string, unknown> = {};
  try {
    out.drops = await announceDrops();
  } catch (err) {
    console.error("Discord drops crashed:", err instanceof Error ? err.message : err);
    out.drops = { status: "failed" };
  }
  try {
    out.jobs = await runJobs();
  } catch (err) {
    console.error("Discord jobs crashed:", err instanceof Error ? err.message : err);
    out.jobs = { status: "failed" };
  }
  return NextResponse.json(out, { headers: NO_STORE });
}
