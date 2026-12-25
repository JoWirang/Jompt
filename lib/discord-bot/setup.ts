// The actions behind POST /api/discord/setup. Each action reports what it did; one failing never stops the others.
import "server-only";
import { discordInvite } from "@/lib/prd/config";
import { botConfig, discord, postMessage, putGuildCommands, type BotConfig } from "./api";
import { ensureAutomod, ruleBody, ruleSpecs } from "./automod";
import { commandDefinitions, panelMessage } from "./commands";
import { releasePreview } from "./jose-release";
import { telegramReleasePreview } from "@/lib/telegram-bot/release";
import { postPanels, provision } from "./provision";
import { getConfig } from "./store";
import { langOf } from "./text";

export type SetupAction = "check" | "commands" | "automod" | "provision" | "panels" | "panel" | "release-preview" | "telegram-release-preview";
export interface SetupRequest {
  actions?: unknown;
  channelId?: unknown;
  lang?: unknown;
  dryRun?: unknown;
  force?: unknown;
  version?: unknown; // for the two release previews: a version already out, instead of the one waiting
}

const ACTIONS: SetupAction[] = ["check", "commands", "provision", "automod", "panels", "panel", "release-preview", "telegram-release-preview"];
const isId = (v: unknown): v is string => typeof v === "string" && /^\d{15,21}$/.test(v);
const msg = (e: unknown) => (e instanceof Error ? e.message : "failed");

// Which settings exist (never their values).
function settings() {
  const set = (k: string) => Boolean((process.env[k] ?? "").trim());
  return {
    DISCORD_PUBLIC_KEY: set("DISCORD_PUBLIC_KEY"),
    DISCORD_BOT_TOKEN: set("DISCORD_BOT_TOKEN"),
    DISCORD_CLIENT_ID: set("DISCORD_CLIENT_ID"),
    DISCORD_GUILD_ID: set("DISCORD_GUILD_ID"),
    DISCORD_ADMIN_SECRET: set("DISCORD_ADMIN_SECRET"),
    DISCORD_DROPS_CHANNEL_ID: set("DISCORD_DROPS_CHANNEL_ID"),
    DISCORD_MODLOG_CHANNEL_ID: set("DISCORD_MODLOG_CHANNEL_ID"),
    ownInvite: discordInvite() !== "",
  };
}

async function check(cfg: BotConfig | null) {
  const out: Record<string, unknown> = { settings: settings() };
  if (!cfg) return { ...out, bot: "DISCORD_BOT_TOKEN, DISCORD_CLIENT_ID or DISCORD_GUILD_ID is missing" };
  const probe = async (label: string, path: string) => {
    try {
      await discord("GET", path, cfg.token);
      out[label] = "ok";
    } catch (e) {
      out[label] = msg(e);
    }
  };
  await probe("botToken", "/users/@me");
  await probe("botInServer", `/guilds/${cfg.guildId}`);
  await probe("manageServerForAutoMod", `/guilds/${cfg.guildId}/auto-moderation/rules`);
  const drops = (process.env.DISCORD_DROPS_CHANNEL_ID ?? "").trim();
  if (isId(drops)) await probe("dropsChannelVisible", `/channels/${drops}`);
  return out;
}

export async function runSetup(req: SetupRequest): Promise<Record<string, unknown>> {
  const asked = Array.isArray(req.actions) ? req.actions : [];
  const actions = ACTIONS.filter((a) => asked.includes(a));
  if (actions.length === 0) return { error: `actions must include one of: ${ACTIONS.join(", ")}` };
  const dryRun = req.dryRun === true;
  const cfg = botConfig();
  const out: Record<string, unknown> = { dryRun };

  for (const action of actions) {
    try {
      if (action === "check") {
        out.check = await check(cfg);
      } else if (!cfg) {
        out[action] = "skipped: DISCORD_BOT_TOKEN, DISCORD_CLIENT_ID or DISCORD_GUILD_ID is missing";
      } else if (action === "commands") {
        const defs = commandDefinitions();
        out.commands = dryRun ? { wouldRegister: defs.map((d) => d.name) } : (await putGuildCommands(cfg, defs)).map((c) => c.name);
      } else if (action === "provision") {
        out.provision = await provision(cfg, { dryRun });
      } else if (action === "panels") {
        out.panels = await postPanels({ dryRun, force: req.force === true });
      } else if (action === "release-preview") {
        const version = typeof req.version === "string" && req.version.length <= 20 ? req.version : undefined;
        out[action] = dryRun ? { wouldSend: "a sample announcement to the owner" } : await releasePreview(cfg, version);
      } else if (action === "telegram-release-preview") {
        // Sends nothing: the answer holds the words the group would get.
        out[action] = await telegramReleasePreview(typeof req.version === "string" && req.version.length <= 20 ? req.version : undefined);
      } else if (action === "automod") {
        const envLog = (process.env.DISCORD_MODLOG_CHANNEL_ID ?? "").trim();
        const modLog = isId(envLog) ? envLog : await getConfig("channel:mod-log").catch(() => null);
        out.automod = dryRun
          ? { wouldApply: ruleSpecs(discordInvite()).map((r) => ({ name: r.name, body: ruleBody(r, modLog, true) })) }
          : await ensureAutomod(cfg, discordInvite(), modLog);
      } else if (action === "panel") {
        // Posting in the server is public, so the channel must be named in the request: no guessing, no default.
        if (!isId(req.channelId)) out.panel = "skipped: channelId (the welcome channel id) is required";
        else if (dryRun) out.panel = { wouldPostIn: req.channelId };
        else out.panel = { posted: (await postMessage(cfg.token, req.channelId, panelMessage(langOf(req.lang ?? "id")))).id };
      }
    } catch (e) {
      out[action] = { error: msg(e) };
    }
  }
  return out;
}
