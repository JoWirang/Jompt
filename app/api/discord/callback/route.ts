import { NextResponse } from "next/server";
import { DISCORD_BONUS, MIN_ACCOUNT_DAYS, prdEnabled, specLive } from "@/lib/prd/config";
import { claimDiscordBonus } from "@/lib/prd/accounts";
import { accountAgeDays, discordReady, exchangeCode, fetchUser, guildId, hasRole, inGuild, redirectUri, revokeToken, sameState, STATE_COOKIE } from "@/lib/discord";
import { botToken } from "@/lib/discord-bot/api";
import { getConfig } from "@/lib/discord-bot/store";
import { currentUser } from "@/lib/session";
import { NO_STORE } from "@/lib/security";
import { clientIp, overLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export type DiscordOutcome = "ok" | "notmember" | "too-new" | "no-kitten" | "account-used" | "discord-used" | "denied" | "busy" | "error";

// GET /api/discord/callback — where Discord sends the visitor back (?code=…&state=…).
// Always answers with a redirect to /account?discord=<outcome>, which the account page explains.
// The code and the access token are never logged and never stored.
export async function GET(req: Request) {
  const url = new URL(req.url);
  if (!prdEnabled() || !specLive() || !discordReady()) return NextResponse.json({ error: "Not found" }, { status: 404, headers: NO_STORE });

  const back = (outcome: DiscordOutcome, to = `/account?discord=${outcome}`) => {
    const res = NextResponse.redirect(new URL(to, url.origin), 303);
    res.cookies.set(STATE_COOKIE, "", { path: "/api/discord", maxAge: 0 });
    res.headers.set("Cache-Control", "no-store");
    return res;
  };

  const ip = clientIp(req);
  if (ip && (await overLimit("RL_IP", `discord:${ip}`))) return back("busy");

  // The state must match the cookie set when this visitor left for Discord.
  const cookie = req.headers.get("cookie")?.split(/;\s*/).find((c) => c.startsWith(`${STATE_COOKIE}=`))?.slice(STATE_COOKIE.length + 1);
  if (!sameState(url.searchParams.get("state"), cookie)) return back("error");
  if (url.searchParams.get("error")) return back("denied"); // they pressed Cancel on Discord
  const code = url.searchParams.get("code") ?? "";
  if (!code || code.length > 256) return back("error");

  const user = await currentUser();
  if (!user) return back("error", "/login?next=%2Faccount");

  let token = "";
  try {
    token = await exchangeCode(code, redirectUri(url.origin));
    const [who, member] = await Promise.all([fetchUser(token), inGuild(token, guildId())]);
    if (!member) return back("notmember");
    if (accountAgeDays(who.id) < MIN_ACCOUNT_DAYS) return back("too-new");
    // The role id is saved by the bot's server setup; without the bot there is no role to check.
    const bot = botToken();
    const kitten = bot ? await getConfig("role:kitten") : null;
    if (kitten && !(await hasRole(bot, guildId(), who.id, kitten))) return back("no-kitten");
    const result = await claimDiscordBonus(user, who.id, who.name, DISCORD_BONUS);
    return back(result === "granted" ? "ok" : result);
  } catch (err) {
    // Only the message (a status code), never the code or the token.
    console.error("Discord connect failed:", err instanceof Error ? err.message : "unknown");
    return back("error");
  } finally {
    if (token) await revokeToken(token);
  }
}
