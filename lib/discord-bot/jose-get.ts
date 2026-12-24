// "Dapatkan JoSe gratis" in Discord: the button in #verifikasi and on the menu cards, /recover, and whatever button of
// the old shop is still lying around. Only in the Jompt server and only for a member who has accepted its rules; the
// answer, with the code, is for that member alone. Getting the code also opens the Jompt rooms (Kitten).
import "server-only";
import { botConfig, type BotConfig, type MessageBody } from "./api";
import { giveRole, isUserId, joseDoor, rolesOf } from "./jose-akun";
import { askCode, blockedText, codeLines, codeTitle, DONE, downloadLabel, failedText, getLabel } from "./jose-free";
import { greetNewcomer } from "./greet";
import { FOOTER } from "./look";
import { reply } from "./search";
import type { Lang } from "./text";
import type { Interaction } from "./types";
import { SITE } from "@/lib/site";

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const say = (content: string) => reply({ content }, true);

export const FREE_BUTTON = "jose:free"; // on the menu cards
export const VERIFY_FREE_BUTTON = "jose:v:free"; // on the message in #verifikasi

export const serverOnly = (lang: Lang) =>
  T(lang, "😼 Kodenya diambil di server Jompt: tekan **Dapatkan JoSe gratis** di #verifikasi.", "😼 Get your code in the Jompt server: press **Get JoSe for free** in #verifikasi.");
const rulesFirst = (lang: Lang) =>
  T(lang, "😼 Setujui dulu aturan server ini, lalu tekan tombolnya lagi.", "😼 Accept the rules of this server first, then press the button again.");

export function codeMessage(lang: Lang, code: string, used: boolean, download: string | null): MessageBody {
  const noLink = download ? "" : T(lang, " Link unduhannya diumumkan di server ini.", " The download link is announced in this server.");
  return {
    embeds: [
      {
        title: codeTitle(lang, used),
        description: codeLines(lang, { b: (t) => `**${t}**`, code: (t) => `\`${t}\`` }, code, used, noLink),
        color: DONE,
        image: { url: `${SITE.url}/jose/menu/recover-${lang}.jpg?v=3` },
        footer: { text: FOOTER },
      },
    ],
    ...(download ? { components: [{ type: 1, components: [{ type: 2, style: 5, label: downloadLabel(lang), url: download }] }] } : {}),
  };
}

async function openRooms(cfg: BotConfig, user: string, has: string[]): Promise<void> {
  try {
    const { verified } = await rolesOf(cfg);
    if (verified && !has.includes(verified) && (await giveRole(cfg, user, verified))) await greetNewcomer(cfg, user);
  } catch (err) {
    console.error("Roles could not be read", err instanceof Error ? err.message : err);
  }
}

export async function freeReply(i: Interaction, lang: Lang): Promise<unknown> {
  const cfg = botConfig();
  const user = i.member?.user?.id;
  // Membership is what the code is for, and only the bot can see it.
  if (!cfg || !i.member || !isUserId(user) || i.guild_id !== cfg.guildId) return say(serverOnly(lang));
  if (i.member.pending) return say(rulesFirst(lang));
  const answer = await askCode(joseDoor(), user);
  if (answer.kind === "blocked") return say(blockedText(lang));
  if (answer.kind === "failed") return say(failedText(lang));
  await openRooms(cfg, user, i.member.roles ?? []);
  return reply(codeMessage(lang, answer.code, answer.used, answer.download), true);
}

// Buttons of the shop that was, on messages that are still there.
const OLD_GET = /^jose:(v:want|buy:(new|renew)(:qr)?|send:[\w-]{1,64})$/;
const OLD_SHOP = /^jose:(w:|top:|pay:|ord:)/;

const nothingToPay = (lang: Lang) =>
  reply(
    {
      content: T(lang, "😻 JoSe sekarang gratis untuk anggota Jompt. Tidak ada lagi yang perlu dibayar.", "😻 JoSe is now free for Jompt members. There is nothing to pay any more."),
      components: [{ type: 1, components: [{ type: 2, style: 3, label: getLabel(lang), custom_id: FREE_BUTTON }] }],
    },
    true,
  );

export async function freeComponent(i: Interaction, lang: Lang): Promise<unknown | null> {
  const id = i.data?.custom_id ?? "";
  if (id === FREE_BUTTON || id === VERIFY_FREE_BUTTON || OLD_GET.test(id)) return freeReply(i, lang);
  return OLD_SHOP.test(id) ? nothingToPay(lang) : null;
}

// Asking the server and giving a role are network calls, so these are answered after "thinking" (defer.ts).
export const freeDeferral = (id: string): { type: 5; ephemeral: boolean } | null => (id === FREE_BUTTON || id === VERIFY_FREE_BUTTON || OLD_GET.test(id) ? { type: 5, ephemeral: true } : null);
