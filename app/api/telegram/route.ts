import { after } from "next/server";
import { sameSecret } from "@/lib/discord-bot/verify";
import { botToken, type TgUpdate } from "@/lib/telegram-bot/api";
import { handleUpdate } from "@/lib/telegram-bot/handle";
import { webhookSecret } from "@/lib/telegram-bot/setup";

export const runtime = "nodejs";

// POST /api/telegram — the webhook of the JoSe Telegram bot (lib/telegram-bot). Only Telegram knows the secret header
// that setWebhook was given; everything else is turned away before anything is read. Telegram gets its answer at once
// and the work follows.
export async function POST(req: Request) {
  if (!botToken()) return new Response("Not configured", { status: 503 });
  if (!sameSecret(req.headers.get("x-telegram-bot-api-secret-token"), await webhookSecret())) return new Response("Forbidden", { status: 403 });
  const text = await req.text();
  if (text.length > 100_000) return new Response("Too large", { status: 413 });
  let update: TgUpdate;
  try {
    update = JSON.parse(text) as TgUpdate;
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  after(() => handleUpdate(update));
  return new Response("ok");
}
