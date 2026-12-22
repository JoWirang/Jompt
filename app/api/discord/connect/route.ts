import { NextResponse } from "next/server";
import { prdEnabled, specLive } from "@/lib/prd/config";
import { authorizeUrl, discordReady, newState, redirectUri, STATE_COOKIE } from "@/lib/discord";
import { currentUser } from "@/lib/session";
import { NO_STORE } from "@/lib/security";
import { clientIp, overLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

// GET /api/discord/connect — the "Connect Discord" button. Sends a signed-in visitor to Discord's
// consent screen, with a random `state` that is also kept in a short-lived cookie so the callback
// can tell that the person who comes back is the one who left.
export async function GET(req: Request) {
  const url = new URL(req.url);
  if (!prdEnabled() || !specLive() || !discordReady()) return NextResponse.json({ error: "Not found" }, { status: 404, headers: NO_STORE });
  const ip = clientIp(req);
  if (ip && (await overLimit("RL_IP", `discord:${ip}`))) return NextResponse.redirect(new URL("/account?discord=busy", url.origin), 303);
  const user = await currentUser();
  if (!user) return NextResponse.redirect(new URL("/login?next=%2Faccount", url.origin), 303);

  const state = newState();
  const res = NextResponse.redirect(authorizeUrl(state, redirectUri(url.origin)), 303);
  res.cookies.set(STATE_COOKIE, state, {
    httpOnly: true,
    secure: url.protocol === "https:",
    sameSite: "lax", // the way back from Discord is a top-level GET, which Lax allows
    path: "/api/discord",
    maxAge: 600,
  });
  res.headers.set("Cache-Control", "no-store");
  return res;
}
