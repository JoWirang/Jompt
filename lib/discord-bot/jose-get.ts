// "Dapatkan JoSe gratis" in Discord: the button in #verifikasi and on the menu cards, /recover, and whatever button of
// the old shop is still lying around. Only in the Jompt server and only for a member who has accepted its rules; the
// answer, with the code, is for that member alone. Getting the code also opens the Jompt rooms (Kitten).
import "server-only";
import { botConfig, type BotConfig, type MessageBody } from "./api";
import { giveRole, isUserId, joseDoor, rolesOf } from "./jose-akun";
import { askCode, blockedText, codeLines, codeTitle, DONE, downloadLabel, failedText, getLabel } from "./jose-free";
import { greetNewcomer } from "./greet";
import { greetingFor } from "./jose-connect";
import { FOOTER } from "./look";
import { reply } from "./search";
import { chosenLang, switchButton } from "./speak";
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

// The private answer, with the button to read it in the other language.
function answer(lang: Lang, greeting: string, body: MessageBody) {
  const buttons = (body.components?.[0] as { components: unknown[] } | undefined)?.components ?? [];
  const content = [greeting, body.content].filter(Boolean).join("\n");
  return reply({ content, embeds: body.embeds ?? [], components: [{ type: 1, components: [...buttons, switchButton(lang, "free", Boolean(greeting))] }] }, true);
}

// `greet`: this is a button in #verifikasi, so somebody new is greeted. `greeting`: the line is already decided
// (the answer is being asked again in the other language).
export async function freeReply(i: Interaction, lang: Lang, opts: { greet?: boolean; greeting?: string } = {}): Promise<{ type: number; data: MessageBody }> {
  const cfg = botConfig();
  const user = i.member?.user?.id;
  // Membership is what the code is for, and only the bot can see it.
  if (!cfg || !i.member || !isUserId(user) || i.guild_id !== cfg.guildId) return say(serverOnly(lang));
  const greeting = opts.greeting ?? (opts.greet ? await greetingFor(cfg, i, lang) : "");
  if (i.member.pending) return answer(lang, greeting, { content: rulesFirst(lang) });
  const code = await askCode(joseDoor(), user);
  if (code.kind === "blocked") return answer(lang, greeting, { content: blockedText(lang) });
  if (code.kind === "failed") return answer(lang, greeting, { content: failedText(lang) });
  await openRooms(cfg, user, i.member.roles ?? []);
  return answer(lang, greeting, codeMessage(lang, code.code, code.used, code.download));
}

// Buttons of the shop that was, on messages that are still there.
const OLD_GET = /^jose:(v:want|buy:(new|renew)(:qr)?|send:[\w-]{1,64})$/;
const OLD_SHOP = /^jose:(w:|top:|pay:|ord:)/;
const GET = /^jose:free(:id|:en)?$/; // on the menu cards
const VERIFY_GET = /^jose:v:free(:id|:en)?$/; // in #verifikasi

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
  const spoken = chosenLang(id) ?? lang;
  if (GET.test(id) || OLD_GET.test(id)) return freeReply(i, spoken);
  if (VERIFY_GET.test(id)) return freeReply(i, spoken, { greet: true });
  return OLD_SHOP.test(id) ? nothingToPay(lang) : null;
}

// Asking the server and giving a role are network calls, so these are answered after "thinking" (defer.ts).
export const freeDeferral = (id: string): { type: 5; ephemeral: boolean } | null => (GET.test(id) || VERIFY_GET.test(id) || OLD_GET.test(id) ? { type: 5, ephemeral: true } : null);
