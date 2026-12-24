import { NextResponse } from "next/server";
import { adminGate } from "@/lib/discord-bot/admin";
import { botConfig } from "@/lib/discord-bot/api";
import { justDown, watchAdmin } from "@/lib/discord-bot/jose-admin";
import { closeOpenQrs, deliverSales, remindSales } from "@/lib/discord-bot/jose-deliver";
import { NO_STORE } from "@/lib/security";

export const runtime = "nodejs";

// POST /api/discord/sales — writes the paid JoSe sales in the buyers' threads, or with { "part": "remind" } the
// reminder that a QR is about to run out (lib/discord-bot/jose-deliver.ts). The first also watches JoSe Admin
// (jose-admin.ts) and, when it has just gone off, takes the open QRs back. The cron trigger (worker.ts) calls both
// every minute with the admin secret, the delivery first. A quiet run is one call through the inner door and nothing
// else.
export async function POST(req: Request) {
  const denied = await adminGate(req);
  if (denied) return denied;
  const cfg = botConfig();
  if (!cfg) return NextResponse.json({ status: "skipped" }, { headers: NO_STORE });
  const part = ((await req.json().catch(() => null)) as { part?: unknown } | null)?.part;
  try {
    const { pending, sent, failed, adminSeen } = await (part === "remind" ? remindSales(cfg) : deliverSales(cfg));
    // Tells the owner when JoSe Admin goes silent and when it is back. Never fails the run.
    if (part !== "remind") await watchAdmin(cfg, adminSeen).catch((err) => console.error("JoSe Admin could not be watched:", err instanceof Error ? err.message : err));
    if (part !== "remind" && justDown(adminSeen)) await closeOpenQrs(cfg).catch((err) => console.error("JoSe open QRs could not be taken back:", err instanceof Error ? err.message : err));
    return NextResponse.json({ pending, sent: sent.length, errorCount: failed.length }, { headers: NO_STORE });
  } catch (err) {
    console.error("Discord sales run failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "failed" }, { status: 500, headers: NO_STORE });
  }
}
