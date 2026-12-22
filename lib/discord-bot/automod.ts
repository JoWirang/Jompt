// Discord's own AutoMod, set up by the bot instead of a custom filter: Discord runs the rules itself
// (nothing of ours sits in the message path, nothing can go down), and moderators see and change them in
// Server Settings > AutoMod like any other rule. The bot only creates or updates four rules whose names
// start with "Jompt: ", and never touches a rule with another name.
//
// Rules (all block the message; the ones that are certainly abuse also alert the mod-log channel):
//   Jompt: spam             Discord's spam detector (SPAM trigger)
//   Jompt: mass mentions    6 or more distinct people/roles in one message (block only: a timeout would need the
//                           Moderate Members permission, add it and set timeoutSeconds below if you want one)
//   Jompt: suspicious links free-nitro style scams, look-alike discord domains, link shorteners, invites to
//                           OTHER servers (this server's own invite is allowed)
//   Jompt: slurs and adult  Discord's keyword presets for slurs and sexual content (not profanity: casual swearing is not abuse)
// Members with Manage Server / Administrator are never filtered by AutoMod. Kicks, bans and roles stay with humans.
//
// Needs the bot to have the Manage Server permission while this runs (it can be taken away afterwards;
// the rules keep working without the bot). Optional: DISCORD_MODLOG_CHANNEL_ID for the alert messages.
import { discord, type BotConfig } from "./api";
import { automodPatterns } from "./jose-secrets";
import { isJoseName } from "./names";

export const RULE_PREFIX = "Jompt: ";
const BLOCK_NOTE = "🐾 Mrrp! Pesan diblokir AutoMod / Blocked by AutoMod. Salah blokir? Panggil mod / Wrong? Ask a mod.";

const TRIGGER = { KEYWORD: 1, SPAM: 3, KEYWORD_PRESET: 4, MENTION_SPAM: 5 } as const;
const ACTION = { BLOCK: 1, ALERT: 2, TIMEOUT: 3 } as const;

interface RuleSpec {
  name: string;
  trigger_type: number;
  trigger_metadata: Record<string, unknown>;
  timeoutSeconds?: number;
}

// The invite code of this server's public link, so that it is the one invite that stays allowed.
function ownInviteCode(invite: string): string | null {
  const m = /^https:\/\/(?:discord\.gg|discord\.com\/invite)\/([\w-]{2,32})$/i.exec(invite.trim());
  return m ? m[1] : null;
}

export function ruleSpecs(ownInvite: string): RuleSpec[] {
  const code = ownInviteCode(ownInvite);
  const allow = code ? [`*discord.gg/${code}*`, `*discord.com/invite/${code}*`, `*discordapp.com/invite/${code}*`] : [];
  return [
    { name: `${RULE_PREFIX}spam`, trigger_type: TRIGGER.SPAM, trigger_metadata: {} },
    {
      name: `${RULE_PREFIX}mass mentions`,
      trigger_type: TRIGGER.MENTION_SPAM,
      trigger_metadata: { mention_total_limit: 6, mention_raid_protection_enabled: true },
    },
    {
      name: `${RULE_PREFIX}suspicious links`,
      trigger_type: TRIGGER.KEYWORD,
      trigger_metadata: {
        // Invites to other servers. The allow list below keeps this server's own invite working.
        keyword_filter: ["*discord.gg/*", "*discord.com/invite/*", "*discordapp.com/invite/*"],
        // Rust-flavoured regular expressions (no look-around), at most 260 characters each.
        regex_patterns: [
          "(?i)free\\s+nitro",
          "(?i)nitro\\s+(gift|giveaway)",
          "(?i)steam\\s+(gift|giveaway)",
          "(?i)\\b(bit\\.ly|tinyurl\\.com|cutt\\.ly|is\\.gd|rb\\.gy|t\\.ly|shorturl\\.at|ow\\.ly)/",
          "(?i)(dlscord|discorcl|disocrd|discorrd|dicsord|discrod|dlscordapp)[\\w.-]*\\.(com|gift|gg|app|net|xyz)",
        ],
        allow_list: allow,
      },
    },
    {
      name: `${RULE_PREFIX}slurs and adult`,
      trigger_type: TRIGGER.KEYWORD_PRESET,
      trigger_metadata: { presets: [2, 3] }, // 2 = sexual content, 3 = slurs (1 = profanity is left out on purpose)
    },
  ];
}

export function ruleBody(spec: RuleSpec, modLog: string | null, withType: boolean) {
  const actions: unknown[] = [{ type: ACTION.BLOCK, metadata: { custom_message: BLOCK_NOTE } }];
  if (modLog) actions.push({ type: ACTION.ALERT, metadata: { channel_id: modLog } });
  if (spec.timeoutSeconds) actions.push({ type: ACTION.TIMEOUT, metadata: { duration_seconds: spec.timeoutSeconds } });
  return {
    name: spec.name,
    event_type: 1, // MESSAGE_SEND
    ...(withType ? { trigger_type: spec.trigger_type } : {}),
    trigger_metadata: spec.trigger_metadata,
    actions,
    enabled: true,
  };
}

export interface RuleResult {
  name: string;
  result: "created" | "updated" | "error";
  error?: string;
}

export async function ensureAutomod(cfg: BotConfig, ownInvite: string, modLog: string | null): Promise<RuleResult[]> {
  const existing = await discord<{ id: string; name: string }[]>("GET", `/guilds/${cfg.guildId}/auto-moderation/rules`, cfg.token);
  const byName = new Map(existing.map((r) => [r.name, r.id]));
  const out: RuleResult[] = [];
  for (const spec of ruleSpecs(ownInvite)) {
    const id = byName.get(spec.name);
    try {
      if (id) {
        await discord("PATCH", `/guilds/${cfg.guildId}/auto-moderation/rules/${id}`, cfg.token, ruleBody(spec, modLog, false));
        out.push({ name: spec.name, result: "updated" });
      } else {
        await discord("POST", `/guilds/${cfg.guildId}/auto-moderation/rules`, cfg.token, ruleBody(spec, modLog, true));
        out.push({ name: spec.name, result: "created" });
      }
    } catch (err) {
      out.push({ name: spec.name, result: "error", error: err instanceof Error ? err.message : "failed" });
    }
  }
  return out;
}

// ---- the JoSe rule ----
// A fifth rule, kept apart from the four above because it only applies to the JoSe buyer channels: every other
// channel is "exempt", so a member asking "password: how do I reset it" in #help is left alone. It blocks messages
// that look like a password, a purchase code or a login, and shows the sender a short bilingual note. It does NOT
// send an alert to the mod-log, because the alert would copy the secret there. It is made and kept in step by the
// scan job (jose-scan.ts), because new channels change the exempt list.
export const JOSE_RULE = `${RULE_PREFIX}JoSe secrets`;
export const JOSE_BLOCK_NOTE = "🔒 Jangan kirim kata sandi / kode pembelian. Admin tak pernah minta. Never send passwords or purchase codes. Admins never ask.";
const MAX_EXEMPT = 50;

interface GuildChannelLite {
  id: string;
  name: string;
  type: number;
}

// Every channel that is not a JoSe channel (text channels first, categories never), at most 50 as Discord allows.
export function joseExempt(channels: GuildChannelLite[]): string[] {
  const rank = (t: number) => (t === 0 || t === 5 ? 0 : 1);
  return channels
    .filter((c) => c.type !== 4 && !isJoseName(c.name))
    .sort((a, b) => rank(a.type) - rank(b.type) || a.id.localeCompare(b.id))
    .slice(0, MAX_EXEMPT)
    .map((c) => c.id)
    .sort();
}

const sameList = (a: unknown, b: string[]) => Array.isArray(a) && a.length === b.length && [...(a as string[])].sort().every((x, i) => x === [...b].sort()[i]);

export function joseRuleBody(exempt: string[], patterns: string[], withType: boolean) {
  return {
    name: JOSE_RULE,
    event_type: 1,
    ...(withType ? { trigger_type: TRIGGER.KEYWORD } : {}),
    trigger_metadata: { regex_patterns: patterns },
    actions: [{ type: ACTION.BLOCK, metadata: { custom_message: JOSE_BLOCK_NOTE } }],
    enabled: true,
    exempt_channels: exempt,
  };
}

// Makes the rule when it is missing and keeps its patterns and exempt channels current. A rule that a moderator
// switched off stays off. Returns what it did.
export async function ensureJoseRule(cfg: BotConfig, exempt: string[], patterns: string[] = automodPatterns()): Promise<"created" | "updated" | "same"> {
  const rules = await discord<{ id: string; name: string; trigger_metadata?: { regex_patterns?: string[] }; exempt_channels?: string[] }[]>("GET", `/guilds/${cfg.guildId}/auto-moderation/rules`, cfg.token);
  const rule = rules.find((r) => r.name === JOSE_RULE);
  if (!rule) {
    await discord("POST", `/guilds/${cfg.guildId}/auto-moderation/rules`, cfg.token, joseRuleBody(exempt, patterns, true));
    return "created";
  }
  if (sameList(rule.exempt_channels ?? [], exempt) && sameList(rule.trigger_metadata?.regex_patterns ?? [], patterns)) return "same";
  const { trigger_metadata, exempt_channels } = joseRuleBody(exempt, patterns, false);
  await discord("PATCH", `/guilds/${cfg.guildId}/auto-moderation/rules/${rule.id}`, cfg.token, { trigger_metadata, exempt_channels });
  return "updated";
}
