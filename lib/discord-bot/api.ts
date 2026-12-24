// Calls to Discord's REST API made with the bot token (DISCORD_BOT_TOKEN, a Worker secret that the owner
// pastes into Cloudflare by hand). Only the few calls the bot needs: post a message, open a DM,
// register the slash commands and manage the AutoMod rules.
const API = "https://discord.com/api/v10";
const UA = "DiscordBot (https://jompt.my.id, 1.0)";
const TIMEOUT_MS = 8000;

export class DiscordApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: number | null,
  ) {
    super(message);
  }
}

export interface BotConfig {
  token: string;
  applicationId: string;
  guildId: string;
}

export function botToken(): string {
  return (process.env.DISCORD_BOT_TOKEN ?? "").trim();
}

export function botConfig(): BotConfig | null {
  const token = botToken();
  const applicationId = (process.env.DISCORD_CLIENT_ID ?? "").trim();
  const guildId = (process.env.DISCORD_GUILD_ID ?? "").trim();
  if (!token || !/^\d{15,21}$/.test(applicationId) || !/^\d{15,21}$/.test(guildId)) return null;
  return { token, applicationId, guildId };
}

// One request. A 429 is retried once after the wait Discord asks for (at most 3 s), anything else that is not
// 2xx throws a DiscordApiError. The text of the error never contains the token.
export async function discord<T = unknown>(method: string, path: string, token: string, body?: unknown, retried = false): Promise<T> {
  // A FormData body (a message with a file) is sent as it is; fetch writes the multipart header itself.
  const form = body instanceof FormData;
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      // Interaction follow-ups authenticate with the token in their path, so they pass no bot token.
      ...(token ? { Authorization: `Bot ${token}` } : {}),
      "User-Agent": UA,
      ...(body !== undefined && !form ? { "Content-Type": "application/json" } : {}),
    },
    body: form ? body : body !== undefined ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (res.status === 429 && !retried) {
    const j = (await res.json().catch(() => null)) as { retry_after?: number } | null;
    const wait = Math.min(Math.max(Number(j?.retry_after) || 1, 0.2), 3);
    await new Promise((r) => setTimeout(r, wait * 1000));
    return discord<T>(method, path, token, body, true);
  }
  if (res.status === 204) return undefined as T;
  const text = await res.text();
  let json: unknown = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    /* not JSON */
  }
  if (!res.ok) {
    const j = json as { message?: unknown; code?: unknown } | null;
    const code = typeof j?.code === "number" ? j.code : null;
    throw new DiscordApiError(`Discord ${method} ${path.replace(/\/webhooks\/[^/]+\/[^/?]+/, "/webhooks/:app/:token").replace(/\d{15,21}/g, ":id")} failed (${res.status}${code ? `, code ${code}` : ""}${typeof j?.message === "string" ? `: ${j.message}` : ""})`, res.status, code);
  }
  return json as T;
}

// COMPONENTS_V2: the message is made of layout components only (containers, text, galleries), no content or embeds.
export const MESSAGE_FLAGS = { EPHEMERAL: 64, COMPONENTS_V2: 32768 } as const;

export interface Embed {
  title?: string;
  description?: string;
  url?: string;
  color?: number;
  thumbnail?: { url: string };
  image?: { url: string };
  footer?: { text: string };
  fields?: { name: string; value: string; inline?: boolean }[];
}

export interface MessageBody {
  content?: string;
  embeds?: Embed[];
  components?: unknown[];
  flags?: number;
  allowed_mentions?: { parse: string[]; users?: string[]; replied_user?: boolean };
}

export function postMessage(token: string, channelId: string, body: MessageBody): Promise<{ id: string }> {
  return discord("POST", `/channels/${channelId}/messages`, token, { ...body, allowed_mentions: { parse: [] } });
}

// A direct message to a user: open the DM channel, then write in it. A user who closed their DMs gets a 403 (code 50007).
export async function sendDm(token: string, userId: string, body: MessageBody): Promise<void> {
  const ch = await discord<{ id: string }>("POST", "/users/@me/channels", token, { recipient_id: userId });
  await postMessage(token, ch.id, body);
}

export function putGuildCommands(cfg: BotConfig, commands: unknown[]): Promise<{ id: string; name: string }[]> {
  return discord("PUT", `/applications/${cfg.applicationId}/guilds/${cfg.guildId}/commands`, cfg.token, commands);
}

// A reply under somebody's message. Nobody is pinged except the users named in `ping` (the member who is answered is not).
export function postReply(token: string, channelId: string, messageId: string, body: MessageBody, ping: string[] = []): Promise<{ id: string }> {
  return discord("POST", `/channels/${channelId}/messages`, token, {
    ...body,
    message_reference: { message_id: messageId, fail_if_not_exists: false },
    allowed_mentions: { parse: [], ...(ping.length ? { users: ping } : {}), replied_user: false },
  });
}

export function deleteMessage(token: string, channelId: string, messageId: string): Promise<void> {
  return discord("DELETE", `/channels/${channelId}/messages/${messageId}`, token);
}
