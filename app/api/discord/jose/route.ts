import { NextResponse } from "next/server";
import { adminGate } from "@/lib/discord-bot/admin";
import { botConfig } from "@/lib/discord-bot/api";
import { commandDefinitions } from "@/lib/discord-bot/commands";
import { joseTick } from "@/lib/discord-bot/jose-scan";
import { NO_STORE } from "@/lib/security";

export const runtime = "nodejs";

// POST /api/discord/jose — the JoSe buyer channels: delete messages that look like passwords or purchase codes,
// answer questions from the FAQ, keep the slash commands and the AutoMod rule current. Called by the cron
// trigger (worker.ts) every 10 minutes with the admin secret; { "at": <ms> } is the time the trigger was due, so
// the 10-minute windows neither overlap nor leave a gap.
export async function POST(req: Request) {
  const denied = await adminGate(req);
  if (denied) return denied;
  const cfg = botConfig();
  if (!cfg) return NextResponse.json({ status: "skipped" }, { headers: NO_STORE });
  const at = Number(((await req.json().catch(() => null)) as { at?: unknown } | null)?.at);
  const until = Number.isFinite(at) && Math.abs(Date.now() - at) < 60 * 60 * 1000 ? at : Date.now();
  try {
    return NextResponse.json(await joseTick(cfg, until, { commands: commandDefinitions() }), { headers: NO_STORE });
  } catch (err) {
    console.error("Discord JoSe check failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: err instanceof Error ? err.message : "failed" }, { status: 500, headers: NO_STORE });
  }
}
