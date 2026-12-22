// Authorisation for the two admin routes (/api/discord/setup and /api/discord/drops): a long random value
// in the Worker secret DISCORD_ADMIN_SECRET, sent as "Authorization: Bearer <value>". The Worker's own cron
// trigger sends it too (worker.ts). Without the secret, or with a short one, the routes answer 503.
import { NextResponse } from "next/server";
import { clientIp, overLimit, tooManyRequests } from "@/lib/rate-limit";
import { NO_STORE } from "@/lib/security";
import { sameSecret } from "./verify";

export const MIN_SECRET = 24;

// null = allowed, otherwise the response to send.
export async function adminGate(req: Request): Promise<NextResponse | Response | null> {
  const secret = (process.env.DISCORD_ADMIN_SECRET ?? "").trim();
  if (secret.length < MIN_SECRET) return NextResponse.json({ error: "Not configured" }, { status: 503, headers: NO_STORE });
  const ip = clientIp(req);
  if (ip && (await overLimit("RL_IP", `discord-admin:${ip}`))) return tooManyRequests();
  const given = /^Bearer (.+)$/.exec(req.headers.get("authorization") ?? "")?.[1]?.trim();
  if (!sameSecret(given, secret)) return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE });
  return null;
}
