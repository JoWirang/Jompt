// Fits the server to the bot: finds the channels and roles that already exist, creates only what is missing
// (prompt-lab, weekly-challenge, a private mod-log, the Best Showcase badge role), remembers their ids, and
// posts the button panels. It never renames, deletes or re-orders anything, and never edits an existing channel.
//
// Needs the bot permissions Manage Channels and Manage Roles (see docs/discord-bot.md for the invite link).
import "server-only";
import { botToken, discord, DiscordApiError, postMessage, type BotConfig } from "./api";
import { panelMessage, PANELS } from "./commands";
import { loadConfig, setConfig, setMany, type Q } from "./store";

interface Channel {
  id: string;
  name: string;
  type: number; // 0 text, 4 category, 5 announcement
  parent_id?: string | null;
}
interface Role {
  id: string;
  name: string;
  position: number;
  permissions?: string;
}

// Permission bits the bot needs on this server.
const NEEDED: [string, number][] = [
  ["Manage Server", 5],
  ["Manage Channels", 4],
  ["Manage Roles", 28],
  ["View Channel", 10],
  ["Send Messages", 11],
  ["Embed Links", 14],
  ["Add Reactions", 6],
  ["Read Message History", 16],
];

export function missingPermissions(roleIds: string[], roles: Role[], guildId: string): string[] {
  let bits = BigInt(0);
  for (const r of roles) if (r.id === guildId || roleIds.includes(r.id)) bits |= BigInt(r.permissions ?? "0");
  if (bits & BigInt(8)) return []; // Administrator
  return NEEDED.filter(([, bit]) => !(bits & (BigInt(1) << BigInt(bit)))).map(([name]) => name);
}

// "👋・welcome" -> "welcome", "Lasagna Cat" -> "lasagna-cat"
export function slug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

const CHANNELS = ["welcome", "rules", "announcements", "get-role", "general", "introductions", "showcase", "prompt-requests", "feedback", "help", "bug-report", "prompt-lab", "weekly-challenge", "mod-log"];
const ROLES: Record<string, string> = { kitten: "role:kitten", "lasagna-cat": "role:lasagna", nermal: "role:nermal", arlene: "role:arlene", "couch-guard": "role:mod" };

const NEW_CHANNELS = [
  { key: "prompt-lab", name: "🤖・prompt-lab", topic: "Find a website template with one button. Type /prompt if you like commands.", private: false },
  { key: "weekly-challenge", name: "🏆・weekly-challenge", topic: "A new build theme every Monday. Submit in showcase, vote with 🔥.", private: false },
  { key: "mod-log", name: "🛡️・mod-log", topic: "AutoMod alerts and bot actions. Mods only.", private: true },
];

const VIEW = 1024;
const SEND = 2048;
const EMBED = 16384;
const HISTORY = 65536;

// Roles the bot adds itself (it assigns them; nobody else needs to).
const NEW_ROLES = [{ slug: "best-showcase", key: "role:best", name: "🏆 Best Showcase", color: 0xf1c40f }];

export async function provision(cfg: BotConfig, opts: { dryRun?: boolean; q?: Q } = {}): Promise<Record<string, unknown>> {
  const q = opts.q;
  const gid = cfg.guildId;
  const roles = await discord<Role[]>("GET", `/guilds/${gid}/roles`, cfg.token);
  const me = await discord<{ id: string }>("GET", "/users/@me", cfg.token);
  const botMember = await discord<{ roles: string[] }>("GET", `/guilds/${gid}/members/${me.id}`, cfg.token);
  const roleBySlug = new Map(roles.map((r) => [slug(r.name), r]));
  const top = Math.max(0, ...roles.filter((r) => botMember.roles.includes(r.id)).map((r) => r.position));
  const out: Record<string, unknown> = {
    missingRoles: Object.keys(ROLES).filter((r) => !roleBySlug.has(r)),
    missingPermissions: missingPermissions(botMember.roles, roles, gid),
    botRoleAboveRanks: ["kitten", "lasagna-cat", "nermal", "arlene"].every((r) => !roleBySlug.has(r) || roleBySlug.get(r)!.position < top),
  };

  // Discord leaves channels the bot cannot see out of the list, and member-only channels are hidden from a
  // role-less account. So the bot takes the Kitten role BEFORE looking, or it would miss channels and create
  // ones that already exist.
  const kitten = roleBySlug.get("kitten");
  if (kitten && !botMember.roles.includes(kitten.id)) {
    if (opts.dryRun) out.note = "the bot has no Kitten role yet, so member-only channels are not visible to this dry run";
    else {
      await discord("PUT", `/guilds/${gid}/members/${me.id}/roles/${kitten.id}`, cfg.token);
      out.botGotKitten = true;
    }
  }

  const channels = await discord<Channel[]>("GET", `/guilds/${gid}/channels`, cfg.token);
  const bySlug = new Map(channels.filter((c) => c.type === 0 || c.type === 5).map((c) => [slug(c.name), c]));
  const category = channels.find((c) => c.type === 4 && slug(c.name).includes("community"));
  const saved = await loadConfig(q);
  out.found = CHANNELS.filter((k) => bySlug.has(k));

  const created: string[] = [];
  for (const spec of NEW_CHANNELS) {
    if (bySlug.has(spec.key)) continue;
    const before = saved.get(`channel:${spec.key}`);
    // Made before but not in the list (renamed or hidden): keep using it.
    if (before && (await discord("GET", `/channels/${before}`, cfg.token).then(() => true).catch(() => false))) {
      bySlug.set(spec.key, { id: before, name: spec.name, type: 0 });
      continue;
    }
    if (opts.dryRun) {
      created.push(spec.key);
      continue;
    }
    const mod = roleBySlug.get("couch-guard");
    const overwrites = spec.private
      ? [
          { id: gid, type: 0, deny: String(VIEW) }, // @everyone
          { id: me.id, type: 1, allow: String(VIEW + SEND + EMBED) },
          ...(mod ? [{ id: mod.id, type: 0, allow: String(VIEW + SEND + HISTORY) }] : []),
        ]
      : undefined; // inherits the category's permissions, like the other community channels
    const ch = await discord<Channel>("POST", `/guilds/${gid}/channels`, cfg.token, {
      name: spec.name,
      type: 0,
      topic: spec.topic,
      parent_id: spec.private ? undefined : category?.id,
      ...(overwrites ? { permission_overwrites: overwrites } : {}),
    });
    bySlug.set(spec.key, ch);
    created.push(spec.key);
  }
  out.created = created;

  const newRoles: string[] = [];
  for (const spec of NEW_ROLES) {
    if (roleBySlug.has(spec.slug)) continue;
    newRoles.push(spec.name);
    if (opts.dryRun) continue;
    const role = await discord<Role>("POST", `/guilds/${gid}/roles`, cfg.token, { name: spec.name, color: spec.color, permissions: "0", mentionable: false });
    roleBySlug.set(spec.slug, role);
  }
  out.createdRoles = newRoles;

  if (!opts.dryRun) {
    const entries: [string, string][] = [];
    for (const key of CHANNELS) {
      const c = bySlug.get(key);
      if (c) entries.push([`channel:${key}`, c.id]);
    }
    for (const [name, key] of Object.entries(ROLES)) {
      const r = roleBySlug.get(name);
      if (r) entries.push([key, r.id]);
    }
    for (const spec of NEW_ROLES) {
      const r = roleBySlug.get(spec.slug);
      if (r) entries.push([spec.key, r.id]);
    }
    await setMany(entries, q);
  }
  return out;
}

const PANEL_PLAN: [string, string, () => ReturnType<typeof panelMessage>][] = [
  ["guide", "welcome", () => panelMessage("en")],
  ["hub", "prompt-lab", PANELS.hub],
  ["request", "prompt-requests", PANELS.request],
  ["showcase", "showcase", PANELS.showcase],
  ["bug", "bug-report", PANELS.bug],
];

// Post each panel once and keep it up to date: a panel that exists is edited in place, one that was deleted
// is posted again. { "force": true } posts new copies.
export async function postPanels(opts: { dryRun?: boolean; force?: boolean; q?: Q } = {}): Promise<Record<string, string>> {
  const token = botToken();
  const config = await loadConfig(opts.q);
  const out: Record<string, string> = {};
  for (const [name, channelKey, build] of PANEL_PLAN) {
    const channel = config.get(`channel:${channelKey}`);
    if (!channel) {
      out[name] = `skipped: no #${channelKey} channel (run provision first)`;
      continue;
    }
    const posted = opts.force ? undefined : config.get(`panel:${name}`);
    if (opts.dryRun) {
      out[name] = posted ? `would update in #${channelKey}` : `would post in #${channelKey}`;
      continue;
    }
    try {
      if (posted) {
        const updated = await discord("PATCH", `/channels/${channel}/messages/${posted}`, token, { ...build(), allowed_mentions: { parse: [] } })
          .then(() => true)
          .catch((e) => {
            if (e instanceof DiscordApiError && e.status === 404) return false;
            throw e;
          });
        if (updated) {
          out[name] = `updated in #${channelKey}`;
          continue;
        }
      }
      const m = await postMessage(token, channel, build());
      await setConfig(`panel:${name}`, m.id, opts.q);
      out[name] = `posted in #${channelKey}`;
    } catch (e) {
      out[name] = e instanceof Error ? e.message : "failed";
    }
  }
  return out;
}
