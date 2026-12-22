// /sambung (English: /connect): a buyer types the short code that JoSe shows (Settings, "Role Pembeli",
// Sambungkan) and gets the role Pembeli. The JoSe account server checks the code and says whether the
// subscription is active (jose-akun.ts); this file only talks to the buyer and gives the role.
// The code is never repeated in an answer, a log or the mod-log. Every answer is private.
import "server-only";
import { botConfig, discord } from "./api";
import { buyerRoleId, isUserId, joseDoor } from "./jose-akun";
import { optionValue, reply } from "./search";
import type { Lang } from "./text";
import type { Interaction } from "./types";

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const say = (content: string) => reply({ content }, true);

export async function connectCommand(i: Interaction, lang: Lang) {
  // The member of the server that sent it: the user id comes from the signed interaction, never from an option.
  const user = i.member?.user?.id;
  const cfg = botConfig();
  if (!isUserId(user) || !cfg || (i.guild_id && i.guild_id !== cfg.guildId)) {
    return say(T(lang, "😼 Perintah ini cuma bisa dipakai di server Jompt.", "😼 This command only works in the Jompt server."));
  }
  const raw = optionValue(i, "kode") ?? optionValue(i, "code") ?? i.data?.options?.[0]?.value;
  const code = typeof raw === "string" ? raw.trim().slice(0, 40) : "";
  const wrong = say(T(lang, "😿 Kode ini salah atau sudah kedaluwarsa. Buka JoSe, Pengaturan, Role Pembeli, lalu ambil kode baru.", "😿 This code is wrong or too old. Open JoSe, Settings, Buyer role, and get a new one."));
  if (!code) return wrong;

  const door = joseDoor();
  let result: Awaited<ReturnType<NonNullable<typeof door>["connectMember"]>> | null = null;
  try {
    result = door ? await door.connectMember({ code, user }) : null;
  } catch (err) {
    // Only the kind of failure is logged: the message may hold what was typed.
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  if (!result) return say(T(lang, "😿 Server JoSe sedang tidak bisa dihubungi. Coba lagi sebentar lagi.", "😿 The JoSe server cannot be reached right now. Try again in a moment."));

  if (result.result === "wrong_code") return wrong;
  if (result.result === "slow_down") {
    const minutes = Math.max(1, Math.ceil((Number(result.waitMs) || 0) / 60000));
    return say(T(lang, `⏳ Terlalu banyak percobaan. Coba lagi ${minutes} menit lagi.`, `⏳ Too many tries. Try again in ${minutes} minutes.`));
  }
  if (!result.active) {
    return say(T(lang, "😺 Akunmu tersambung, tapi langganan JoSe-nya sudah habis. Role-nya datang sendiri setelah diperpanjang.", "😺 Your account is connected, but the JoSe subscription is over. The role comes by itself after you renew."));
  }

  // Active: give the role now. When that fails, the scheduled run (jose-roles.ts) does it within 10 minutes.
  try {
    const role = await buyerRoleId(cfg);
    if (!role) throw new Error("role Pembeli not found");
    await discord("PUT", `/guilds/${cfg.guildId}/members/${user}/roles/${role}`, cfg.token);
  } catch (err) {
    console.error("Buyer role could not be given", err instanceof Error ? err.message : err);
    return say(T(lang, "😺 Akunmu tersambung. Role Pembeli menyusul paling lama 10 menit.", "😺 Your account is connected. The buyer role follows within 10 minutes."));
  }
  try {
    await door!.rolesDone([{ user, role: true }]);
  } catch {
    /* the next scheduled run reports it; giving the role again changes nothing */
  }
  return say(T(lang, "✅ Berhasil. Role Pembeli sudah kamu dapat, ruang pembeli sekarang terbuka.", "✅ Done. You now have the buyer role and the rooms for buyers are open."));
}
