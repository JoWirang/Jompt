import { NextResponse } from "next/server";
import { adminGate } from "@/lib/discord-bot/admin";
import { NO_STORE } from "@/lib/security";
import { setupTelegram } from "@/lib/telegram-bot/setup";

export const runtime = "nodejs";

// POST /api/telegram/cron — called by the cron trigger (worker.ts) with the admin secret: tells Telegram where the
// webhook is and what the "/" menu holds. Does nothing until the bot token and the door to the account server are there.
export async function POST(req: Request) {
  const denied = await adminGate(req);
  if (denied) return denied;
  try {
    const { state } = await setupTelegram();
    return NextResponse.json({ state, changed: state === "set" }, { headers: NO_STORE });
  } catch (err) {
    const message = err instanceof Error ? err.message.slice(0, 200) : "failed";
    console.error("JoSe Telegram run failed:", message);
    return NextResponse.json({ error: message }, { status: 500, headers: NO_STORE });
  }
}
