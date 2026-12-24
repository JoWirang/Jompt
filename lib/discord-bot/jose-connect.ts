// Connecting a JoSe account to Discord: /sambung (English: /connect) and the verification buttons (jose-verify.ts)
// both end here. A JoSe user types the short code that JoSe shows (Settings, Sambungkan); the JoSe account server checks
// it and says whether the account is switched on (jose-akun.ts); this file talks to them and gives the roles: the JoSe
// role (the JoSe rooms, only with an account that is on) and the role that opens the Jompt rooms (with any correct code).
// The code is never repeated in an answer, a log or the mod-log. Every answer is private.
import "server-only";
import { botConfig, discord, type BotConfig } from "./api";
import { greetNewcomer } from "./greet";
import { giveRole, isUserId, joseDoor, rolesOf } from "./jose-akun";
import { looksLikePurchaseCode } from "./jose-secrets";
import { JOSE, slug } from "./names";
import { optionValue, reply } from "./search";
import type { Lang } from "./text";
import type { Interaction } from "./types";

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const say = (content: string) => reply({ content }, true);

export const notHere = (lang: Lang) => T(lang, "😼 Perintah ini cuma bisa dipakai di server Jompt.", "😼 This command only works in the Jompt server.");

// The member who pressed or typed, from the signed interaction (never from an option), when it came from our server.
export function memberOf(i: Interaction, cfg: BotConfig | null): string | null {
  const user = i.member?.user?.id;
  return isUserId(user) && cfg && (!i.guild_id || i.guild_id === cfg.guildId) ? user : null;
}

// Where a new JoSe user starts, as a channel mention when the channel can be found.
async function startHere(cfg: BotConfig, lang: Lang): Promise<string> {
  try {
    const channels = await discord<{ id: string; name: string; type: number }[]>("GET", `/guilds/${cfg.guildId}/channels`, cfg.token);
    const c = channels.find((x) => (x.type === 0 || x.type === 5) && slug(x.name) === JOSE.start);
    if (c) return T(lang, ` Mulai dari <#${c.id}>.`, ` Start in <#${c.id}>.`);
  } catch {
    /* the plain name is enough */
  }
  return T(lang, ` Mulai dari #${JOSE.start}.`, ` Start in #${JOSE.start}.`);
}

// The role that opens the Jompt rooms, for somebody who does not use JoSe (the last verification button).
// had: the member's roles as they were, so that only somebody new to the Jompt rooms is greeted.
export async function openJomptRooms(cfg: BotConfig, user: string, lang: Lang, had: string[] = []): Promise<string> {
  let role: string | null = null;
  try {
    role = (await rolesOf(cfg)).verified;
  } catch (err) {
    console.error("Roles could not be read", err instanceof Error ? err.message : err);
  }
  if (role && (await giveRole(cfg, user, role))) {
    if (!had.includes(role)) await greetNewcomer(cfg, user);
    return T(lang, "😺 Meong! Selamat datang, ruang Jompt sudah terbuka.", "😺 Meow! Welcome, the Jompt rooms are open.");
  }
  return T(lang, "😿 Maaf, bot belum bisa memberi perannya, jadi ruangnya belum terbuka. Coba tekan tombolnya lagi sebentar lagi, atau tanya admin.", "😿 Sorry, the bot could not give the role yet, so the rooms are not open. Try the button again in a moment, or ask an admin.");
}

// The whole answer to somebody who typed a code. The roles are given here too.
export async function connectWithCode(cfg: BotConfig, user: string, typed: string, lang: Lang, had: string[] = []): Promise<string> {
  const code = typed.trim().slice(0, 40);
  const wrong = T(lang, "😿 Kode ini salah atau sudah kedaluwarsa. Buka JoSe, Pengaturan, Sambungkan, lalu ambil kode baru.", "😿 This code is wrong or too old. Open JoSe, Settings, Connect, and get a new one.");
  if (!code) return wrong;
  // The JoSe code (the one that opens the app) is a secret and not what is asked for: it never reaches the account server.
  if (looksLikePurchaseCode(code)) {
    return T(lang, "🙀 Meong, itu kode JoSe untuk masuk ke aplikasinya. Yang dipakai di sini kode pendek dari JoSe: Pengaturan, Sambungkan.", "🙀 Meow, that is the JoSe code that opens the app. What is used here is the short code from JoSe: Settings, Connect.");
  }

  const door = joseDoor();
  let result: Awaited<ReturnType<NonNullable<typeof door>["connectMember"]>> | null = null;
  try {
    result = door ? await door.connectMember({ code, user }) : null;
  } catch (err) {
    // Only the kind of failure is logged: the message may hold what was typed.
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  if (!result) return T(lang, "😿 Server JoSe sedang tidak bisa dihubungi. Coba lagi sebentar lagi.", "😿 The JoSe server cannot be reached right now. Try again in a moment.");
  if (result.result === "wrong_code") return wrong;
  if (result.result === "slow_down") {
    const minutes = Math.max(1, Math.ceil((Number(result.waitMs) || 0) / 60000));
    return T(lang, `😾 Terlalu banyak percobaan. Coba lagi ${minutes} menit lagi.`, `😾 Too many tries. Try again in ${minutes} minutes.`);
  }

  // Connected. Give the roles; when Discord refuses, say so and never claim a room is open.
  let ids: { jose: string | null; verified: string | null } = { jose: null, verified: null };
  try {
    ids = await rolesOf(cfg);
  } catch (err) {
    console.error("Roles could not be read", err instanceof Error ? err.message : err);
  }
  const verifiedOk = ids.verified ? await giveRole(cfg, user, ids.verified) : false;
  if (!ids.verified) console.error("The role that opens the Jompt rooms was not found");
  if (verifiedOk && !had.includes(ids.verified!)) await greetNewcomer(cfg, user);

  if (!result.active) {
    return verifiedOk
      ? T(lang, "😿 Akunmu tersambung, tapi akun JoSe-mu sedang dimatikan. Tanya admin di grup. Ruang Jompt sudah terbuka.", "😿 Your account is connected, but your JoSe account is switched off. Ask an admin in the group. The Jompt rooms are open.")
      : T(lang, "😿 Akunmu tersambung, tapi akun JoSe-mu sedang dimatikan, dan bot belum bisa membuka ruang Jompt. Tanya admin di grup.", "😿 Your account is connected, but your JoSe account is switched off, and the bot could not open the Jompt rooms yet. Ask an admin in the group.");
  }

  const joseOk = ids.jose ? await giveRole(cfg, user, ids.jose) : false;
  if (!ids.jose) console.error("The role JoSe (or Pembeli) was not found");
  if (joseOk) {
    try {
      await joseDoor()!.rolesDone([{ user, role: true }]);
    } catch {
      /* the next scheduled run reports it; giving the role again changes nothing */
    }
  }
  if (joseOk && verifiedOk) return T(lang, "😻 Berhasil! Role JoSe sudah kamu dapat, ruang JoSe sekarang terbuka.", "😻 Done! You now have the JoSe role and the JoSe rooms are open.") + (await startHere(cfg, lang));
  if (joseOk) return T(lang, "😼 Kodenya benar dan role JoSe sudah kamu dapat, tapi bot belum bisa membuka ruang Jompt. Coba lagi sebentar lagi atau tanya admin.", "😼 The code is right and you have the JoSe role, but the bot could not open the Jompt rooms yet. Try again in a moment or ask an admin.") + (await startHere(cfg, lang));
  if (verifiedOk) return T(lang, "😺 Akunmu tersambung dan ruang Jompt sudah terbuka. Role JoSe menyusul paling lama 10 menit.", "😺 Your account is connected and the Jompt rooms are open. The JoSe role follows within 10 minutes.");
  return T(lang, "😺 Akunmu tersambung. Role JoSe menyusul paling lama 10 menit. Kalau ruang Jompt belum terbuka, coba lagi nanti atau tanya admin.", "😺 Your account is connected. The JoSe role follows within 10 minutes. If the Jompt rooms are not open, try again later or ask an admin.");
}

export async function connectCommand(i: Interaction, lang: Lang) {
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!user || !cfg) return say(notHere(lang));
  const raw = optionValue(i, "kode") ?? optionValue(i, "code") ?? i.data?.options?.[0]?.value;
  return say(await connectWithCode(cfg, user, typeof raw === "string" ? raw : "", lang, i.member?.roles ?? []));
}
