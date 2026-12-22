// Every claim and every bot action is written down (table discord_log) and mirrored to #mod-log, so the owner
// can check what the bot did.
import "server-only";
import { botToken, postMessage } from "./api";
import { getConfig, writeLog, type Q } from "./store";

// Mirror a line to #mod-log. Never fails the action it reports.
export async function note(text: string, channel?: string | null, q?: Q): Promise<void> {
  try {
    const token = botToken();
    const to = channel ?? (await getConfig("channel:mod-log", q));
    if (token && to) await postMessage(token, to, { content: text.slice(0, 1900) });
  } catch (e) {
    console.error("Discord mod-log failed", e instanceof Error ? e.message : e);
  }
}

// Write it down and mirror it. Use for actions whose log row is not already written by a token statement.
export async function record(kind: string, discordId: string, detail: string, text: string, q?: Q): Promise<void> {
  await writeLog(kind, discordId, detail, 0, q);
  await note(text, null, q);
}
