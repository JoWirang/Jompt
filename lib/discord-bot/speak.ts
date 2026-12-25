// One language at a time (handoff from the JoSe chat, 25 Dec 2026). A message everyone sees in a channel is
// Indonesian and has an "English" button. An answer one person sees follows their Discord language (Indonesian for
// "id", English for everything else) and has a button to switch. A language chosen with a button travels on in the
// ids of the next buttons (":id" or ":en"), so nothing is stored.
import type { Lang } from "./text";
import type { Interaction } from "./types";

export const otherLang = (lang: Lang): Lang => (lang === "id" ? "en" : "id");

// The language a button id asks for, if it asks for one.
export const chosenLang = (customId: string): Lang | null => (/:(id|en)$/.exec(customId)?.[1] as Lang | undefined) ?? null;

export const switchLabel = (to: Lang): string => (to === "en" ? "English" : "Bahasa Indonesia");

// The button under a private answer: the same answer in the other language, in the same message. `what` says which
// answer it was (see jose-switch.ts), `greeted` whether it opened with the greeting.
export const switchButton = (lang: Lang, what: string, greeted: boolean) => ({
  type: 2,
  style: 2,
  label: switchLabel(otherLang(lang)),
  custom_id: `jose:t:${otherLang(lang)}:${what}:${greeted ? 1 : 0}`,
});

// A name shown inside a message as it is written: no markdown, no mention.
const asWritten = (name: string): string => name.replace(/\s+/g, " ").trim().replace(/[\\*_~`|>[\]<@#]/g, "\\$&");

// The one line a newcomer's first answer opens with, with the name they have in this server.
export function helloLine(i: Interaction, lang: Lang): string {
  const name = asWritten(i.member?.nick || i.member?.user?.global_name || i.member?.user?.username || "");
  if (lang === "id") return name ? `Halo, ${name}! Selamat datang di Jompt.` : "Halo! Selamat datang di Jompt.";
  return name ? `Hi ${name}! Welcome to Jompt.` : "Hi! Welcome to Jompt.";
}
