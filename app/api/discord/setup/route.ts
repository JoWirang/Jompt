import { NextResponse } from "next/server";
import { adminGate } from "@/lib/discord-bot/admin";
import { runSetup, type SetupRequest } from "@/lib/discord-bot/setup";
import { NO_STORE } from "@/lib/security";

export const runtime = "nodejs";

// POST /api/discord/setup — one-time and repeatable server setup done through the bot: register the slash
// commands, create or update the AutoMod rules, post the "Start here" panel, check the settings.
// Body: { "actions": ["check" | "commands" | "automod" | "panel" | "release-preview" | "telegram-release-preview"], "channelId"?: "<welcome channel id>",
// "lang"?: "id" | "en", "dryRun"?: true }. Protected by the admin secret. See docs/discord-bot.md.
export async function POST(req: Request) {
  const denied = await adminGate(req);
  if (denied) return denied;
  let body: SetupRequest;
  try {
    body = (await req.json()) as SetupRequest;
  } catch {
    return NextResponse.json({ error: "Send JSON like {\"actions\":[\"check\"]}" }, { status: 400, headers: NO_STORE });
  }
  try {
    return NextResponse.json(await runSetup(body), { headers: NO_STORE });
  } catch (err) {
    console.error("Discord setup crashed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "internal error" }, { status: 500, headers: NO_STORE });
  }
}
