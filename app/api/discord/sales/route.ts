import { NextResponse } from "next/server";
import { adminGate } from "@/lib/discord-bot/admin";
import { botConfig } from "@/lib/discord-bot/api";
import { deliverSales } from "@/lib/discord-bot/jose-deliver";
import { NO_STORE } from "@/lib/security";

export const runtime = "nodejs";

// POST /api/discord/sales — writes the paid JoSe sales in the buyers' threads (lib/discord-bot/jose-deliver.ts).
// Called by the cron trigger (worker.ts) every minute with the admin secret. A quiet run is one call through the
// inner door and nothing else.
export async function POST(req: Request) {
  const denied = await adminGate(req);
  if (denied) return denied;
  const cfg = botConfig();
  if (!cfg) return NextResponse.json({ status: "skipped" }, { headers: NO_STORE });
  try {
    const { pending, sent, failed } = await deliverSales(cfg);
    return NextResponse.json({ pending, sent: sent.length, errorCount: failed.length }, { headers: NO_STORE });
  } catch (err) {
    console.error("Discord sales run failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "failed" }, { status: 500, headers: NO_STORE });
  }
}
