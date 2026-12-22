import "server-only";
import { DISCORD_BONUS, prdEnabled } from "@/lib/prd/config";

// "Connect Discord": a visitor signs in with Discord (OAuth2, scopes identify + guilds), we read who they
// are and which servers they are in, and if our server is one of them we pay the bonus tokens once.
// The Discord account must be old enough and, when the bot is set up, the member must have the Kitten role
// (read with the bot token). Nothing is stored except the Discord id and display name (prd_discord); the
// access token is used for three requests and revoked.
//
// Worker secrets: DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET, DISCORD_GUILD_ID.
// Optional: DISCORD_REDIRECT_URI (otherwise <this site>/api/discord/callback; it must match the
// Redirects list of the Discord application exactly).

const API = "https://discord.com/api/v10";
const UA = "Jompt (https://jompt.my.id, 1.0)";
const TIMEOUT_MS = 8000;

export const STATE_COOKIE = "jompt_discord_state";

function cfg() {
  return {
    clientId: (process.env.DISCORD_CLIENT_ID ?? "").trim(),
    clientSecret: (process.env.DISCORD_CLIENT_SECRET ?? "").trim(),
    guildId: (process.env.DISCORD_GUILD_ID ?? "").trim(),
  };
}

// Discord ids are numeric snowflakes (17-20 digits); anything else is a mistake in the settings.
export function isSnowflake(v: string): boolean {
  return /^\d{15,21}$/.test(v);
}

// The bonus is on when the feature is on, the bonus is above zero and all three settings are present.
export function discordReady(): boolean {
  const c = cfg();
  return prdEnabled() && DISCORD_BONUS > 0 && isSnowflake(c.clientId) && Boolean(c.clientSecret) && isSnowflake(c.guildId);
}

export function redirectUri(origin: string): string {
  return (process.env.DISCORD_REDIRECT_URI ?? "").trim() || `${origin}/api/discord/callback`;
}

// A fresh random value for the state parameter; the same value goes into a short-lived cookie.
export function newState(): string {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  return [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
}

// Constant-time comparison of the state in the URL with the one in the cookie.
export function sameState(a: string | null | undefined, b: string | null | undefined): boolean {
  if (!a || !b || a.length !== b.length || a.length < 16) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function authorizeUrl(state: string, redirect: string): string {
  const u = new URL("https://discord.com/oauth2/authorize");
  u.searchParams.set("client_id", cfg().clientId);
  u.searchParams.set("response_type", "code");
  u.searchParams.set("redirect_uri", redirect);
  u.searchParams.set("scope", "identify guilds");
  u.searchParams.set("state", state);
  u.searchParams.set("prompt", "consent");
  return u.toString();
}

export class DiscordError extends Error {}

async function call(url: string, init: RequestInit): Promise<Response> {
  const res = await fetch(url, {
    ...init,
    headers: { "User-Agent": UA, ...(init.headers as Record<string, string> | undefined) },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  return res;
}

// Trade the one-time code for an access token.
export async function exchangeCode(code: string, redirect: string): Promise<string> {
  const c = cfg();
  const res = await call(`${API}/oauth2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: c.clientId,
      client_secret: c.clientSecret,
      grant_type: "authorization_code",
      code,
      redirect_uri: redirect,
    }),
  });
  if (!res.ok) throw new DiscordError(`token exchange failed (${res.status})`);
  const j = (await res.json().catch(() => null)) as { access_token?: unknown } | null;
  if (!j || typeof j.access_token !== "string" || !j.access_token) throw new DiscordError("token exchange returned no token");
  return j.access_token;
}

export interface DiscordUser {
  id: string;
  name: string | null;
}

export async function fetchUser(token: string): Promise<DiscordUser> {
  const res = await call(`${API}/users/@me`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new DiscordError(`user lookup failed (${res.status})`);
  const j = (await res.json().catch(() => null)) as { id?: unknown; username?: unknown; global_name?: unknown } | null;
  if (!j || typeof j.id !== "string" || !isSnowflake(j.id)) throw new DiscordError("user lookup returned no id");
  const name = typeof j.global_name === "string" && j.global_name ? j.global_name : typeof j.username === "string" ? j.username : null;
  return { id: j.id, name };
}

// Is the user a member of this server? /users/@me/guilds returns up to 200 servers per page, so go on
// to the next page (after=<last id>) until the server is found or the list ends (at most 10 pages).
export async function inGuild(token: string, guildId: string): Promise<boolean> {
  let after = "";
  for (let page = 0; page < 10; page++) {
    const res = await call(`${API}/users/@me/guilds?limit=200${after ? `&after=${after}` : ""}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) throw new DiscordError(`server list failed (${res.status})`);
    const list = (await res.json().catch(() => null)) as { id?: unknown }[] | null;
    if (!Array.isArray(list)) throw new DiscordError("server list was not a list");
    if (list.some((g) => g && g.id === guildId)) return true;
    const last = list[list.length - 1]?.id;
    if (list.length < 200 || typeof last !== "string") return false;
    after = last;
  }
  return false;
}

// A Discord id carries the moment the account was made.
export function accountAgeDays(discordId: string, now = Date.now()): number {
  const created = Number((BigInt(discordId) >> BigInt(22)) + BigInt("1420070400000"));
  return (now - created) / 86_400_000;
}

// Does this member have the role? Asked with the bot token. Errors throw, so an unchecked member is not paid.
export async function hasRole(botToken: string, guild: string, userId: string, roleId: string): Promise<boolean> {
  const res = await call(`${API}/guilds/${guild}/members/${userId}`, { headers: { Authorization: `Bot ${botToken}` } });
  if (!res.ok) throw new DiscordError(`member lookup failed (${res.status})`);
  const j = (await res.json().catch(() => null)) as { roles?: unknown } | null;
  if (!j || !Array.isArray(j.roles)) throw new DiscordError("member lookup returned no roles");
  return j.roles.includes(roleId);
}

// Best effort: the token has done its job, so ask Discord to forget it.
export async function revokeToken(token: string): Promise<void> {
  const c = cfg();
  await call(`${API}/oauth2/token/revoke`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: c.clientId, client_secret: c.clientSecret, token, token_type_hint: "access_token" }),
  }).catch(() => undefined);
}

export function guildId(): string {
  return cfg().guildId;
}
