import { NextResponse } from "next/server";
import { adminGate } from "@/lib/discord-bot/admin";
import { NO_STORE } from "@/lib/security";
import { telegramReleaseRun } from "@/lib/telegram-bot/release";

export const runtime = "nodejs";

// POST /api/telegram/release — announces a new JoSe version in the Telegram group once, when the JoSe account server
// has one to tell (see lib/telegram-bot/release.ts). Called by the cron trigger (worker.ts) every 10 minutes with the
// admin secret.
export async function POST(req: Request) {
  const denied = await adminGate(req);
  if (denied) return denied;
  try {
    return NextResponse.json(await telegramReleaseRun(), { headers: NO_STORE });
  } catch (err) {
    const message = err instanceof Error ? err.message.slice(0, 200) : "failed";
    console.error("JoSe Telegram release run failed:", message);
    return NextResponse.json({ error: message }, { status: 500, headers: NO_STORE });
  }
}
