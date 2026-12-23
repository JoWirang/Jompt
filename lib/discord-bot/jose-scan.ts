// The JoSe buyer channels, background side. The bot has no permanent connection to Discord (it lives in a Worker),
// so a cron trigger runs this every 10 minutes (see worker.ts). It looks at what was written in the last 10
// minutes in #jose-tanya-jawab, #jose-saran and #jose-ngobrol and:
//   - deletes a message that looks like a password, a purchase code or a login, sends the writer a reminder in a
//     private message and notes it (without the content) in #mod-log;
//   - in #jose-tanya-jawab only, answers a question from the FAQ text as a reply, or says it does not know and
//     calls the owner, never a made-up answer.
// It also keeps the slash commands and the AutoMod rule for these channels up to date.
// Nothing here uses the database unless the bot acted on a message, so an empty hour wakes nothing. Every window
// is exactly [at - 10 min, at), so no message is handled twice; a run that never happens skips its window.
import "server-only";
import { botToken, deleteMessage, discord, postReply, putGuildCommands, sendDm, type BotConfig } from "./api";
import { note } from "./audit";
import { ensureJoseRule, joseExempt } from "./automod";
import { guessLang, looksLikeQuestion } from "./jose-faq";
import { ensureVerifyPanel } from "./jose-verify";
import { detectSecret, purchaseCodePattern, type SecretKind } from "./jose-secrets";
import { faqReply, ownerOf, textChannel, unknownText, type GuildChannel } from "./jose";
import { JOSE, slug } from "./names";
import * as db from "./store";

export const WINDOW_MS = 10 * 60 * 1000;
const CALL_BUDGET = 40; // the Worker may make 50 calls (Discord and database) per request
const MAX_DELETES = 10;
const MAX_REPLIES = 5;
const MAX_ASKS = 3;

export interface JoseTickResult {
  scanned: number;
  acted: number;
  deleted: number;
  answered: number;
  asked: number;
  synced: string[];
  errorCount: number;
  errors: string[];
}

interface Msg {
  id: string;
  content?: string;
  timestamp: string;
  type?: number;
  author: { id: string; bot?: boolean };
  message_reference?: unknown;
}

// A Discord id for "this moment": messages after it are the messages written since.
export function snowflakeAt(ms: number): string {
  return (BigInt(Math.max(ms - 1420070400000, 0)) << BigInt(22)).toString();
}
const older = (a: string, b: string) => (BigInt(a) < BigInt(b) ? -1 : BigInt(a) > BigInt(b) ? 1 : 0);

interface CommandLite {
  name: string;
  description?: string;
  default_member_permissions?: string | null;
  options?: { name: string }[];
}

// Do the commands Discord has match the ones in the code (names, descriptions, who may see them, option names)?
export function commandsInSync(existing: CommandLite[], wanted: CommandLite[]): boolean {
  if (existing.length !== wanted.length) return false;
  const byName = new Map(existing.map((c) => [c.name, c]));
  return wanted.every((w) => {
    const e = byName.get(w.name);
    return Boolean(e) && e!.description === w.description && String(e!.default_member_permissions ?? "") === String(w.default_member_permissions ?? "") && (e!.options ?? []).map((o) => o.name).join() === (w.options ?? []).map((o) => o.name).join();
  });
}

const reminder = (where: string) =>
  `🔒 Pesanmu di **#${where}** dihapus karena kelihatannya berisi kata sandi, kode pembelian, atau data login. Jangan kirim itu ke siapa pun di Discord. Admin tidak akan pernah memintanya. Kalau itu data asli, anggap sudah bocor dan kabari admin lewat #${JOSE.qa} (jangan tulis datanya di sana).\n\n` +
  `🔒 I deleted your message in **#${where}** because it looked like it held a password, a purchase code, or login details. Never send those to anyone on Discord. Admins will never ask for them. If it was real, treat it as leaked and tell an admin in #${JOSE.qa} (without writing the data there).`;

const KIND_NAME: Record<SecretKind, string> = { password: "a password", "purchase-code": "a purchase code", token: "a key or token", login: "a login" };

export async function joseTick(cfg: BotConfig, at: number, opts: { commands: CommandLite[]; q?: db.Q }): Promise<JoseTickResult> {
  const out: JoseTickResult = { scanned: 0, acted: 0, deleted: 0, answered: 0, asked: 0, synced: [], errorCount: 0, errors: [] };
  const fail = (what: string, err: unknown) => {
    out.errorCount++;
    if (out.errors.length < 5) out.errors.push(`${what}: ${err instanceof Error ? err.message : "failed"}`.slice(0, 200));
  };
  let spent = 0;
  const finish = () => {
    out.acted = out.deleted + out.answered + out.asked + out.synced.length;
    return out;
  };

  const channels = await discord<GuildChannel[]>("GET", `/guilds/${cfg.guildId}/channels`, cfg.token);
  spent++;

  // 1. Keep the commands (every run: one cheap call) and the AutoMod rule (once an hour) in step with the code.
  try {
    const existing = await discord<CommandLite[]>("GET", `/applications/${cfg.applicationId}/guilds/${cfg.guildId}/commands`, cfg.token);
    spent++;
    if (!commandsInSync(existing, opts.commands)) {
      await putGuildCommands(cfg, opts.commands);
      spent++;
      out.synced.push("commands");
    }
  } catch (err) {
    fail("commands", err);
  }
  if (new Date(at).getUTCMinutes() < 10 && (process.env.JOSE_AUTOMOD ?? "").trim().toLowerCase() !== "off") {
    try {
      const r = await ensureJoseRule(cfg, joseExempt(channels));
      spent += 2;
      if (r !== "same") out.synced.push(`automod ${r}`);
    } catch (err) {
      fail("automod", err);
    }
  }

  // The verification message in #verifikasi (nothing at all while that channel does not exist).
  try {
    const r = await ensureVerifyPanel(cfg, channels);
    if (r !== "none") spent += 3;
    if (r === "created" || r === "updated") {
      spent++;
      out.synced.push(`verify panel ${r}`);
    }
  } catch (err) {
    fail("verify panel", err);
  }

  // 2. What was written in the last 10 minutes.
  const from = at - WINDOW_MS;
  const qa = textChannel(channels, JOSE.qa);
  const watched = [qa, textChannel(channels, JOSE.ideas), textChannel(channels, JOSE.chat)].filter((c): c is GuildChannel => Boolean(c));
  const found: { channel: GuildChannel; msg: Msg }[] = [];
  for (const channel of watched) {
    try {
      const msgs = await discord<Msg[]>("GET", `/channels/${channel.id}/messages?limit=50&after=${snowflakeAt(from)}`, cfg.token);
      spent++;
      for (const msg of msgs) {
        const t = Date.parse(msg.timestamp);
        if (t >= from && t < at && !msg.author.bot && (msg.type === 0 || msg.type === 19) && (msg.content ?? "").trim()) found.push({ channel, msg });
      }
    } catch (err) {
      fail(`read #${slug(channel.name)}`, err);
    }
  }
  out.scanned = found.length;
  if (!found.length) return finish();
  found.sort((a, b) => older(a.msg.id, b.msg.id));

  // 3. Act, within the call budget. Whatever is left over is simply not handled (a quiet channel never gets here).
  const token = botToken();
  const owner = await ownerOf(cfg);
  spent++;
  const modLogEnv = (process.env.DISCORD_MODLOG_CHANNEL_ID ?? "").trim();
  const modLog = /^\d{15,21}$/.test(modLogEnv) ? modLogEnv : (textChannel(channels, "mod-log")?.id ?? null);
  const announce = textChannel(channels, JOSE.announce);
  const code = purchaseCodePattern();
  const answeredFor = new Set<string>();
  let deleteTries = 0;
  let noted = false;

  for (const { channel, msg } of found) {
    if (spent >= CALL_BUDGET) break;
    const who = msg.author.id;
    if (who === owner) continue; // the owner is never policed
    const text = msg.content ?? "";
    const where = slug(channel.name);

    const kind = detectSecret(text, code);
    if (kind) {
      if (deleteTries >= MAX_DELETES) continue;
      deleteTries++;
      try {
        await deleteMessage(token, channel.id, msg.id);
        spent++;
        out.deleted++;
      } catch (err) {
        spent++;
        fail(`delete in #${where}`, err);
        if (modLog && !noted) {
          noted = true;
          await note(`⚠️ A message by <@${who}> in <#${channel.id}> looks like ${KIND_NAME[kind]}, but I could not delete it. Does my role have **Manage Messages** in this channel?`, modLog, opts.q);
          spent++;
        }
        continue;
      }
      try {
        await sendDm(token, who, { content: reminder(where) });
      } catch {
        /* their DMs are closed: the deletion is the message */
      }
      spent += 2;
      try {
        await db.writeLog("jose-secret", who, `${kind} in #${where}`, 0, opts.q);
        spent++;
        if (modLog) {
          await note(`🛡️ Deleted a message by <@${who}> in <#${channel.id}>: it looked like ${KIND_NAME[kind]}. The content is not copied here.`, modLog, opts.q);
          spent++;
        }
      } catch (err) {
        fail("log", err);
      }
      continue;
    }

    // Questions are answered in #jose-tanya-jawab only, as a reply, and never twice to one person in one run.
    if (channel.id !== qa?.id || msg.message_reference || answeredFor.has(who) || !looksLikeQuestion(text)) continue;
    const language = guessLang(text);
    const answer = faqReply(text, language, { tanya: qa.id, pengumuman: announce?.id });
    try {
      if (answer && out.answered < MAX_REPLIES) {
        await postReply(token, channel.id, msg.id, { content: answer });
        spent++;
        out.answered++;
        answeredFor.add(who);
      } else if (!answer && out.asked < MAX_ASKS) {
        await postReply(token, channel.id, msg.id, { content: unknownText(language, owner) }, owner ? [owner] : []);
        spent++;
        out.asked++;
        answeredFor.add(who);
      }
    } catch (err) {
      spent++;
      fail(`reply in #${where}`, err);
    }
  }
  return finish();
}
