import { NextResponse } from "next/server";
import { adminGate } from "@/lib/discord-bot/admin";
import { botConfig } from "@/lib/discord-bot/api";
import { roleSync } from "@/lib/discord-bot/jose-roles";
import { NO_STORE } from "@/lib/security";

export const runtime = "nodejs";

// POST /api/discord/roles — gives and takes the role Pembeli as the JoSe account server says (see
// lib/discord-bot/jose-roles.ts). Called by the cron trigger (worker.ts) every 10 minutes with the admin secret.
// A quiet run is one call through the inner door and nothing else.
export async function POST(req: Request) {
  const denied = await adminGate(req);
  if (denied) return denied;
  const cfg = botConfig();
  if (!cfg) return NextResponse.json({ status: "skipped" }, { headers: NO_STORE });
  try {
    return NextResponse.json(await roleSync(cfg), { headers: NO_STORE });
  } catch (err) {
    console.error("Discord role run failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: err instanceof Error ? err.message : "failed" }, { status: 500, headers: NO_STORE });
  }
}
