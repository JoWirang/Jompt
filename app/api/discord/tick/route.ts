import { NextResponse } from "next/server";
import { adminGate } from "@/lib/discord-bot/admin";
import { announceDrops } from "@/lib/discord-bot/drops";
import { runJobs, type Part } from "@/lib/discord-bot/jobs";
import { NO_STORE } from "@/lib/security";

export const runtime = "nodejs";

// POST /api/discord/tick — the twice-daily housekeeping, called by the cron triggers (worker.ts) with the admin
// secret. { "part": "activity" } announces new templates, counts points, gives rank roles and pays referrals;
// { "part": "weekly" } runs the weekly challenge and the monthly badge.
export async function POST(req: Request) {
  const denied = await adminGate(req);
  if (denied) return denied;
  const part: Part = ((await req.json().catch(() => null)) as { part?: unknown } | null)?.part === "weekly" ? "weekly" : "activity";
  const out: Record<string, unknown> = { part };
  if (part === "activity") {
    try {
      out.drops = await announceDrops();
    } catch (err) {
      console.error("Discord drops crashed:", err instanceof Error ? err.message : err);
      out.drops = { status: "failed" };
    }
  }
  try {
    out.jobs = await runJobs(part);
  } catch (err) {
    console.error("Discord jobs crashed:", err instanceof Error ? err.message : err);
    out.jobs = { status: "failed" };
  }
  return NextResponse.json(out, { headers: NO_STORE });
}
