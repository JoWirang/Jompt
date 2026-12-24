// The few Telegram Bot API calls the JoSe shop needs. The token is part of every address, so no error message and no
// log line may ever carry the address: an error says only which method failed and what Telegram answered.
import "server-only";

export const botToken = (): string => (process.env.TELEGRAM_BOT_TOKEN ?? "").trim();

export class TelegramError extends Error {
  constructor(
    readonly method: string,
    readonly code: number, // Telegram's error_code, 0 when there was no answer
    description: string,
  ) {
    super(`Telegram ${method} failed: ${code} ${description}`);
  }
}

// 403: the person blocked the bot, or deleted their account. Nothing sent to them arrives.
export const isBlocked = (err: unknown): boolean => err instanceof TelegramError && err.code === 403;

export async function tg<T = unknown>(method: string, params: Record<string, unknown> | FormData = {}): Promise<T> {
  const token = botToken();
  if (!token) throw new Error("TELEGRAM_BOT_TOKEN is not set");
  const form = params instanceof FormData;
  let res: Response;
  try {
    res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: "POST",
      headers: form ? undefined : { "content-type": "application/json" },
      body: form ? params : JSON.stringify(params),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new TelegramError(method, 0, "no answer");
  }
  const data = (await res.json().catch(() => null)) as { ok?: boolean; result?: T; error_code?: number; description?: string } | null;
  if (!data?.ok) throw new TelegramError(method, data?.error_code ?? res.status, String(data?.description ?? "").slice(0, 200));
  return data.result as T;
}

// Takes a message of the bot out of a private chat. Telegram allows that for 48 hours; after that only its buttons go.
export async function dropMessage(chat: number | string, id: number): Promise<void> {
  try {
    await tg("deleteMessage", { chat_id: chat, message_id: id });
  } catch {
    await tg("editMessageReplyMarkup", { chat_id: chat, message_id: id }).catch(() => undefined);
  }
}

// Text that goes into a message with parse_mode HTML.
export const esc = (text: string): string => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export interface TgUser {
  id: number;
  is_bot?: boolean;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export interface TgMessage {
  message_id: number;
  chat: { id: number; type: "private" | "group" | "supergroup" | "channel"; username?: string };
  from?: TgUser;
  sender_chat?: { id: number };
  text?: string;
  caption?: string;
  photo?: unknown[];
}

export interface TgUpdate {
  update_id?: number;
  message?: TgMessage;
  callback_query?: { id: string; from: TgUser; message?: TgMessage; data?: string };
}
