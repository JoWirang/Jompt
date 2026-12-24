import { NextResponse } from "next/server";
import { adminGate } from "@/lib/discord-bot/admin";
import { botConfig } from "@/lib/discord-bot/api";
import { welcomeNewMembers } from "@/lib/discord-bot/welcome";
import { NO_STORE } from "@/lib/security";

export const runtime = "nodejs";

// POST /api/discord/welcome — greet and DM whoever joined in the last minute. Called by the cron trigger (worker.ts)
// with the admin secret; { "at": <ms> } is the time the trigger was due, so windows neither overlap nor gap.
export async function POST(req: Request) {
  const denied = await adminGate(req);
  if (denied) return denied;
  const cfg = botConfig();
  if (!cfg) return NextResponse.json({ status: "skipped" }, { headers: NO_STORE });
  const at = Number(((await req.json().catch(() => null)) as { at?: unknown } | null)?.at);
  const until = Number.isFinite(at) && Math.abs(Date.now() - at) < 60 * 60 * 1000 ? at : Date.now();
  try {
    return NextResponse.json(await welcomeNewMembers(cfg, until), { headers: NO_STORE });
  } catch (err) {
    console.error("Discord welcome failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: err instanceof Error ? err.message : "failed" }, { status: 500, headers: NO_STORE });
  }
}
