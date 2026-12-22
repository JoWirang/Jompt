import { after, NextResponse } from "next/server";
import { handleInteraction, type Interaction } from "@/lib/discord-bot/commands";
import { deferralOf, deferredAnswer, finishInteraction, isSearch } from "@/lib/discord-bot/defer";
import { bumpUsage } from "@/lib/discord-bot/store";
import { verifyDiscordRequest } from "@/lib/discord-bot/verify";
import { NO_STORE } from "@/lib/security";

export const runtime = "nodejs";

const MAX_BODY = 100_000;

// POST /api/discord/interactions — the "Interactions Endpoint URL" of the Jompt Discord application.
// Discord sends every slash command and button press here, signed with Ed25519 (DISCORD_PUBLIC_KEY).
// Nothing that fails the signature check is looked at, and the answer to a PING must stay a plain PONG.
export async function POST(req: Request) {
  const publicKey = (process.env.DISCORD_PUBLIC_KEY ?? "").trim();
  if (!publicKey) return NextResponse.json({ error: "Not configured" }, { status: 503, headers: NO_STORE });

  const declared = Number(req.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_BODY) return NextResponse.json({ error: "Too large" }, { status: 413, headers: NO_STORE });
  const body = await req.text();
  if (body.length > MAX_BODY) return NextResponse.json({ error: "Too large" }, { status: 413, headers: NO_STORE });

  const ok = await verifyDiscordRequest(
    { body, signature: req.headers.get("x-signature-ed25519"), timestamp: req.headers.get("x-signature-timestamp") },
    publicKey,
  );
  if (!ok) return NextResponse.json({ error: "Invalid request signature" }, { status: 401, headers: NO_STORE });

  let interaction: Interaction;
  try {
    interaction = JSON.parse(body) as Interaction;
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400, headers: NO_STORE });
  }
  if (isSearch(interaction)) after(() => bumpUsage("prompt").catch((e) => console.error("Discord usage count failed", e instanceof Error ? e.message : e)));
  const defer = deferralOf(interaction);
  if (defer) {
    after(() => finishInteraction(interaction, defer));
    return NextResponse.json(deferredAnswer(defer), { headers: NO_STORE });
  }
  return NextResponse.json(await handleInteraction(interaction), { headers: NO_STORE });
}
