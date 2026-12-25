// A new version of JoSe, told in the announcement channel by the bot itself (handoff from the JoSe chat, 25 Dec 2026).
// The JoSe account server knows which version has not been told yet (releaseToTell). The bot posts it once, in
// Indonesian with an "English" button, pinging the role JoSe and nobody else, and only then says so (releaseTold).
// The bot keeps nothing: a version that was posted but not reported is found again among the last messages of the
// channel. Run by the cron trigger every 10 minutes (worker.ts, /api/discord/release).
//
// Off until JOSE_RELEASE_NEWS is "on" (wrangler.jsonc "vars").
import "server-only";
import { botConfig, DiscordApiError, discord, MESSAGE_FLAGS, sendDm, type BotConfig, type MessageBody } from "./api";
import { joseDoor, rolesOf, type BotDiscord } from "./jose-akun";
import { downloadLink } from "./jose-free";
import { guildChannels, ownerOf, textChannel } from "./jose-guild";
import { JOSE, VERIFY_CHANNEL } from "./names";

export interface Release {
  version: string; // "1.2.1"
  download: string; // where the download is
  notes: { id: string[]; en: string[] };
}
export interface ReleaseDoor {
  releaseToTell(): Promise<Release | null>; // the version not told yet, the same one until releaseTold
  releaseTold(told: { version: string }): Promise<void>;
  releaseNotes(asked: { version: string }): Promise<Release | null>; // any version that was out, for the English button
}

export const releaseNewsOn = (): boolean => (process.env.JOSE_RELEASE_NEWS ?? "").trim().toLowerCase() === "on";

const VERSION = /^\d{1,4}(\.\d{1,4}){1,3}$/;

// What the door answered, or null when it cannot be shown as it is.
export function readRelease(answer: unknown): Release | null {
  const a = answer as Partial<Release> | null | undefined;
  const lines = (v: unknown): string[] => (Array.isArray(v) ? v.filter((l): l is string => typeof l === "string" && l.trim() !== "").map((l) => l.trim()) : []);
  const download = downloadLink(a?.download);
  const id = lines(a?.notes?.id);
  const en = lines(a?.notes?.en);
  if (typeof a?.version !== "string" || !VERSION.test(a.version) || !download || !id.length || !en.length) return null;
  return { version: a.version, download, notes: { id, en } };
}

export const releaseHeading = (version: string): string => `**JoSe ${version} sudah ada**`;
const bulleted = (lines: string[]): string => lines.map((l) => `• ${l}`).join("\n");
const channelMention = (id: string | undefined): string => (id ? `<#${id}>` : `#${VERIFY_CHANNEL}`);
const linkButton = (label: string, url: string) => ({ type: 2, style: 5, label, url });

// The message in the channel. `mention` is what the first line says: the role, or plain words in a sample.
export function releaseMessage(r: Release, mention: string, verify?: string): MessageBody & { content: string; components: unknown[] } {
  const content = [
    mention,
    releaseHeading(r.version),
    "",
    "**Yang baru**",
    bulleted(r.notes.id),
    "",
    "**Cara memperbarui**",
    "1. Unduh file setup-nya, lalu buka.",
    "2. Ikuti sampai selesai. JoSe yang sedang terbuka ditutup sendiri.",
    "",
    'Login Muse, chat, dan pengaturan kamu tetap ada. Kalau Windows menampilkan "Windows protected your PC", klik **More info**, lalu **Run anyway**.',
    `Belum punya JoSe? Ambil kodenya gratis di ${channelMention(verify)}.`,
  ].join("\n");
  return {
    content: content.slice(0, 2000),
    components: [{ type: 1, components: [linkButton("Unduh JoSe", r.download), { type: 2, style: 2, label: "English", custom_id: `jose:rilis:en:${r.version}` }] }],
  };
}

export function releaseEnglish(r: Release, verify?: string): MessageBody {
  const content = [
    `**JoSe ${r.version} is here**`,
    "",
    "**What's new**",
    bulleted(r.notes.en),
    "",
    "**How to update**",
    "1. Download the setup file and open it.",
    "2. Follow it to the end. A JoSe that is open closes by itself.",
    "",
    'Your Muse logins, chats and settings stay. If Windows shows "Windows protected your PC", click **More info**, then **Run anyway**.',
    `No JoSe yet? Get your free code in ${channelMention(verify)}.`,
  ].join("\n");
  return { content: content.slice(0, 2000), components: [{ type: 1, components: [linkButton("Download JoSe", r.download)] }] };
}

const NOT_NOW = "Could not load this right now. Try again in a moment.";
export const RELEASE_BUTTON = /^jose:rilis:en:(\d{1,4}(?:\.\d{1,4}){1,3})$/;

// The "English" button under an announcement, of this version or an older one. Only for whoever pressed it.
export async function releaseEnglishReply(version: string): Promise<{ type: number; data: MessageBody }> {
  const say = (body: MessageBody) => ({ type: 4, data: { ...body, allowed_mentions: { parse: [] as string[] }, flags: MESSAGE_FLAGS.EPHEMERAL } });
  let release: Release | null = null;
  try {
    release = readRelease(await joseDoor()?.releaseNotes({ version }));
  } catch (err) {
    console.error("JoSe release notes could not be read", err instanceof Error ? err.name : "error");
  }
  if (!release) return say({ content: NOT_NOW });
  const cfg = botConfig();
  const verify = cfg ? await guildChannels(cfg).then((c) => textChannel(c, VERIFY_CHANNEL)?.id, () => undefined) : undefined;
  return say(releaseEnglish(release, verify));
}

// ---- the scheduled run ----

export interface ReleaseRunResult {
  status: "off" | "nothing" | "sent" | "already" | "failed";
  version?: string;
  sent: number;
  errorCount: number;
  errors: string[];
}

interface Posted {
  content?: string;
  author?: { bot?: boolean };
  embeds?: { title?: string }[];
}

// Is this version in the channel already: our own heading, or the one of /rilis.
const tells = (m: Posted, version: string): boolean =>
  Boolean(m.author?.bot) && (Boolean(m.content?.includes(releaseHeading(version))) || Boolean(m.embeds?.some((e) => e.title?.endsWith(` JoSe ${version} sudah tersedia`))));

// Something only the owner can fix (a permission, a channel or role that is gone). Told once, in a private message:
// the earlier one is looked for there, so nothing needs to be stored.
async function tellOwnerOnce(cfg: BotConfig, version: string, why: string): Promise<void> {
  const owner = await ownerOf(cfg);
  if (!owner) return;
  const dm = await discord<{ id: string }>("POST", "/users/@me/channels", cfg.token, { recipient_id: owner });
  const head = `⚠️ Pengumuman JoSe ${version} belum terkirim.`;
  const before = await discord<Posted[]>("GET", `/channels/${dm.id}/messages?limit=20`, cfg.token);
  if (before.some((m) => m.author?.bot && m.content?.startsWith(head))) return;
  await discord("POST", `/channels/${dm.id}/messages`, cfg.token, { content: `${head} ${why} Setelah itu beres, bot mengirimnya sendiri.`, allowed_mentions: { parse: [] } });
}

class Blocked extends Error {}

export async function releaseRun(cfg: BotConfig, door: BotDiscord | null = joseDoor()): Promise<ReleaseRunResult> {
  const out: ReleaseRunResult = { status: "off", sent: 0, errorCount: 0, errors: [] };
  if (!releaseNewsOn()) return out;
  const fail = (what: string, err: unknown) => {
    out.status = "failed";
    out.errorCount++;
    out.errors.push(`${what}: ${err instanceof Error ? err.message : "failed"}`.slice(0, 200));
  };

  let release: Release | null = null;
  try {
    if (!door) throw new Error("the JOSE_AKUN binding is missing");
    const answer = await door.releaseToTell();
    if (!answer) {
      out.status = "nothing";
      return out;
    }
    release = readRelease(answer);
    if (!release) throw new Error("the answer of releaseToTell is not as agreed");
  } catch (err) {
    fail("releaseToTell", err);
    return out;
  }
  out.version = release.version;

  try {
    const channels = await guildChannels(cfg);
    const channel = textChannel(channels, JOSE.announce);
    if (!channel) throw new Blocked(`Channel #${JOSE.announce} tidak ketemu atau tidak bisa dilihat bot.`);
    const role = (await rolesOf(cfg)).jose;
    if (!role) throw new Blocked("Role JoSe tidak ketemu.");
    const recent = await discord<Posted[]>("GET", `/channels/${channel.id}/messages?limit=20`, cfg.token);
    if (recent.some((m) => tells(m, release.version))) {
      out.status = "already";
    } else {
      await discord("POST", `/channels/${channel.id}/messages`, cfg.token, {
        ...releaseMessage(release, `<@&${role}>`, textChannel(channels, VERIFY_CHANNEL)?.id),
        allowed_mentions: { parse: [], roles: [role] },
        // Discord drops a second message with the same nonce for a few minutes.
        nonce: `jose-${release.version}`.slice(0, 25),
        enforce_nonce: true,
      });
      out.status = "sent";
      out.sent = 1;
    }
  } catch (err) {
    fail("announcement", err);
    const refused = err instanceof DiscordApiError && [400, 403, 404].includes(err.status);
    if (err instanceof Blocked || refused) {
      const why = err instanceof Blocked ? err.message : `Discord menolak (${(err as DiscordApiError).status}). Cek izin bot di #${JOSE.announce}: lihat channel, kirim pesan, baca riwayat.`;
      await tellOwnerOnce(cfg, release.version, why).catch((e) => fail("owner notice", e));
    }
    return out;
  }

  // Only now: the message is there. When this fails the next run finds the message and reports again.
  try {
    await door.releaseTold({ version: release.version });
  } catch (err) {
    fail("releaseTold", err);
  }
  return out;
}

// ---- the sample for the owner ----

const PERMISSION = { view: 10, send: 11, history: 16, pingRoles: 17 } as const; // bit numbers
interface Overwrite {
  id: string;
  allow?: string;
  deny?: string;
}

// What the bot may do in a channel: its roles, then the channel's exceptions (@everyone, roles, itself).
export function permissionsIn(guildId: string, me: string, mine: string[], roles: { id: string; permissions?: string }[], overwrites: Overwrite[]): Record<keyof typeof PERMISSION, boolean> {
  const n = (v: string | undefined) => BigInt(v ?? "0");
  let bits = roles.filter((r) => r.id === guildId || mine.includes(r.id)).reduce((b, r) => b | n(r.permissions), BigInt(0));
  const admin = Boolean(bits & BigInt(8));
  const apply = (list: Overwrite[]) => {
    const deny = list.reduce((b, o) => b | n(o.deny), BigInt(0));
    const allow = list.reduce((b, o) => b | n(o.allow), BigInt(0));
    bits = (bits & ~deny) | allow;
  };
  apply(overwrites.filter((o) => o.id === guildId));
  apply(overwrites.filter((o) => mine.includes(o.id)));
  apply(overwrites.filter((o) => o.id === me));
  return Object.fromEntries(Object.entries(PERMISSION).map(([name, bit]) => [name, admin || Boolean(bits & (BigInt(1) << BigInt(bit)))])) as Record<keyof typeof PERMISSION, boolean>;
}

// The next announcement as it would look, sent to the owner alone in a private message, and what would stop the real
// one. It only reads at the account server: nothing is marked as told. Its "English" button works there too.
export async function releasePreview(cfg: BotConfig, version?: string, door: BotDiscord | null = joseDoor()): Promise<Record<string, unknown>> {
  if (!door) return { error: "the JOSE_AKUN binding is missing" };
  const waiting = await door.releaseToTell();
  const release = readRelease(version ? await door.releaseNotes({ version }) : waiting);
  if (!release) return { waiting: waiting ? waiting.version : null, error: "no version to show, or the answer is not as agreed" };

  const channels = await guildChannels(cfg);
  const channel = textChannel(channels, JOSE.announce) as (ReturnType<typeof textChannel> & { permission_overwrites?: Overwrite[] }) | undefined;
  const roleId = (await rolesOf(cfg)).jose;
  const roles = await discord<{ id: string; mentionable?: boolean; permissions?: string }[]>("GET", `/guilds/${cfg.guildId}/roles`, cfg.token);
  const me = await discord<{ id: string }>("GET", "/users/@me", cfg.token);
  const member = await discord<{ roles: string[] }>("GET", `/guilds/${cfg.guildId}/members/${me.id}`, cfg.token);
  const can = channel ? permissionsIn(cfg.guildId, me.id, member.roles, roles, channel.permission_overwrites ?? []) : null;
  const mentionable = Boolean(roles.find((r) => r.id === roleId)?.mentionable);

  const owner = await ownerOf(cfg);
  if (!owner) return { error: "the owner of the server could not be found" };
  const sample = releaseMessage(release, "👀 *Contoh, belum dikirim ke channel.*\n@JoSe", textChannel(channels, VERIFY_CHANNEL)?.id);
  await sendDm(cfg.token, owner, sample);
  return {
    sample: "sent to the owner",
    waiting: waiting ? waiting.version : null,
    version: release.version,
    download: release.download,
    notes: release.notes,
    channel: Boolean(channel),
    role: Boolean(roleId),
    bot: can,
    pingWorks: Boolean(roleId && (mentionable || can?.pingRoles)),
    on: releaseNewsOn(),
  };
}
