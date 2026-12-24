import { NextResponse } from "next/server";
import { adminGate } from "@/lib/discord-bot/admin";
import { NO_STORE } from "@/lib/security";
import { deliverTelegram, remindTelegram } from "@/lib/telegram-bot/deliver";
import { setupTelegram } from "@/lib/telegram-bot/setup";

export const runtime = "nodejs";

// POST /api/telegram/cron — called by the cron trigger (worker.ts) with the admin secret. {"part":"sales"} sends the
// codes of paid Telegram sales, {"part":"remind"} the reminder for QRs about to run out, {"part":"setup"} tells
// Telegram where the webhook is. All three do nothing until the bot token and the door to the account server are there.
export async function POST(req: Request) {
  const denied = await adminGate(req);
  if (denied) return denied;
  const { part } = (await req.json().catch(() => ({}))) as { part?: unknown };
  try {
    if (part === "setup") {
      const { state } = await setupTelegram();
      return NextResponse.json({ state, changed: state === "set" }, { headers: NO_STORE });
    }
    return NextResponse.json(part === "remind" ? await remindTelegram() : await deliverTelegram(), { headers: NO_STORE });
  } catch (err) {
    const message = err instanceof Error ? err.message.slice(0, 200) : "failed";
    console.error("JoSe Telegram run failed:", message);
    return NextResponse.json({ error: message }, { status: 500, headers: NO_STORE });
  }
}
