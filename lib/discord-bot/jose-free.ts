// JoSe is free: one code for each member, asked from the JoSe account server with freeCode (handoff from the JoSe chat,
// 24 Dec 2026, which the owner decided). Both bots use what is here: the answer of the door turned into the few things
// that can be said, and the sentences of the handoff, told in the voice of the shop's cat. Each bot checks that the
// person is a member BEFORE it asks: the server cannot see that.
import "server-only";
import type { Lang } from "./text";

export type FreeCode =
  | { result: "code"; code: string; used: boolean; download: string | null }
  | { result: "blocked" } // the owner switched the account off
  | { result: "closed" }; // JoSe is not free; does not happen now

export interface FreeDoor {
  /** One member, one code: the same code however often it is asked. Throws on a bad id or when the server fails. */
  freeCode(member: { user: string }): Promise<FreeCode>;
}

export type Outcome = { kind: "code"; code: string; used: boolean; download: string | null } | { kind: "blocked" } | { kind: "failed" };

export const downloadLink = (url: unknown): string | null => (typeof url === "string" && /^https:\/\/\S+$/.test(url) ? url : null);

// Only the kind of a failure is logged: the message of an error could hold the member's id.
export async function askCode(door: FreeDoor | null, user: string): Promise<Outcome> {
  try {
    const answer = door ? await door.freeCode({ user }) : null;
    if (answer?.result === "blocked") return { kind: "blocked" };
    if (answer?.result === "code" && typeof answer.code === "string" && answer.code) return { kind: "code", code: answer.code, used: answer.used === true, download: downloadLink(answer.download) };
    console.error("JoSe code was not given", answer ? answer.result : "no door");
  } catch (err) {
    console.error("JoSe account server did not answer", err instanceof Error ? err.name : "error");
  }
  return { kind: "failed" };
}

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);

export const PHOTOS = ["obrolan", "rapat", "pribadi"]; // public/jose/<name>-<id|en>.webp
export const DONE = 0x3ba55d;

export const getLabel = (lang: Lang) => T(lang, "🎁 Dapatkan JoSe gratis", "🎁 Get JoSe for free");
export const downloadLabel = (lang: Lang) => T(lang, "⬇️ Unduh JoSe", "⬇️ Download JoSe");

export const freeTitle = (lang: Lang) => T(lang, "JoSe gratis untuk anggota Jompt.", "JoSe is free for Jompt members.");
export const freeLead = (lang: Lang) => T(lang, "Semua agent Muse kamu, dalam satu obrolan. Untuk Windows 10 dan 11.", "All your Muse agents in one chat. For Windows 10 and 11.");
export const pressText = (lang: Lang) =>
  T(lang, "Tekan tombolnya, dan kodemu muncul di sini. Cuma kamu yang bisa melihatnya.", "Press the button and your code appears here. Only you can see it.");
export const madeBy = (lang: Lang) => T(lang, "JoSe dibuat oleh Jompt, tidak terkait dengan Meta atau Muse.", "JoSe is made by Jompt and is not affiliated with Meta or Muse.");
export const needsText = (lang: Lang) =>
  T(lang, "💻 Windows 10 atau 11, satu kode untuk satu laptop\n🤖 Minimal dua akun Muse (akun Muse tidak termasuk)", "💻 Windows 10 or 11, one code for one laptop\n🤖 At least two Muse accounts (Muse accounts are not included)");

export const blockedText = (lang: Lang) => T(lang, "😿 Akun JoSe kamu dimatikan. Tanya admin di grup.", "😿 Your JoSe account was switched off. Ask an admin in the group.");
export const failedText = (lang: Lang) => T(lang, "😿 Belum bisa sekarang. Coba lagi sebentar lagi.", "😿 Not possible right now. Try again in a moment.");

export const codeTitle = (lang: Lang, used: boolean) =>
  used ? T(lang, "😼 Meong, kodemu masih sama", "😼 Meow, your code is still the same") : T(lang, "😻 Purr... ini dia!", "😻 Purr... here you go!");

// How the words are marked up: Discord's markdown or Telegram's HTML.
export interface Markup {
  b(text: string): string;
  code(text: string): string;
}

// The code and the three steps. `noLink`: said after step 1 when the server gives no download address.
export function codeLines(lang: Lang, m: Markup, code: string, used: boolean, noLink = ""): string {
  const first = used
    ? `${T(lang, "Kode ini sudah kamu pakai. Lupa kata sandi? Pakai lagi kode yang sama, lalu buat kata sandi baru.", "You have used this code already. Forgot your password? Use the same code again and choose a new one.")}\n${m.code(code)}`
    : `${T(lang, "Ini kode JoSe kamu:", "Here is your JoSe code:")} ${m.code(code)}`;
  const steps =
    lang === "id"
      ? [`1. Unduh JoSe, lalu pasang.${noLink}`, `2. Di layar masuk, tekan ${m.b("Punya kode, atau lupa kata sandi?")}`, "3. Isi email kamu dan kode ini, lalu buat kata sandi sendiri."]
      : [`1. Download JoSe and install it.${noLink}`, `2. On the login screen, press ${m.b("Have a code, or forgot your password?")}`, "3. Fill in your email and this code, then choose a password of your own."];
  const last = T(
    lang,
    "Satu kode untuk satu orang dan satu laptop. Tidak ada masa habisnya. Jangan bagikan kodenya: temanmu bisa mendapat kodenya sendiri di sini, gratis.",
    "One code is for one person and one laptop. It does not run out. Do not share it: your friends can get their own here, for free.",
  );
  return [first, ...steps, "", last].join("\n");
}
