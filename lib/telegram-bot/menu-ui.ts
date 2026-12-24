// The menu screens of the Telegram bot: /start, /products, /profile (/recover shows the code itself, code.ts). Each is
// one picture with a caption and buttons, and moving between them changes the same message. Pure functions, no I/O.
import "server-only";
import { freeLead, freeTitle, madeBy, needsText, pressText } from "@/lib/discord-bot/jose-free";
import { FOOTER } from "@/lib/discord-bot/look";
import type { Lang } from "@/lib/discord-bot/text";
import { SITE } from "@/lib/site";
import { esc } from "./api";
import { getButton, groupLink, keyboard, type Button } from "./ui";

export const SCREENS = ["home", "products", "profile"] as const;
export type Screen = (typeof SCREENS)[number];

// The commands in Telegram's "/" menu. "home" is /start, "code" shows the member their code.
export const COMMANDS: { command: string; screen: Screen | "code"; id: string; en: string }[] = [
  { command: "start", screen: "home", id: "😺 Mulai dan buka menu", en: "😺 Start and open the menu" },
  { command: "products", screen: "products", id: "😸 Lihat JoSe", en: "😸 See JoSe" },
  { command: "profile", screen: "profile", id: "🐱 Lihat profil kamu", en: "🐱 View your profile" },
  { command: "recover", screen: "code", id: "😽 Lihat lagi kode JoSe kamu", en: "😽 Show your JoSe code again" },
];

export interface ScreenData {
  name: string;
  user: string;
}

export interface Page {
  photo: string;
  caption: string;
  reply_markup: ReturnType<typeof keyboard>;
}

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);

// Telegram and Discord keep a picture by its address: raise v when the files change.
export const banner = (screen: Screen | "recover", lang: Lang) => `${SITE.url}/jose/menu/${screen}-${lang}.jpg?v=3`;

const go = (lang: Lang, screen: Screen, text: string): Button => ({ text, callback_data: `go:${lang}:${screen}` });
const back = (lang: Lang) => go(lang, "home", "🐾 Menu");

function home(lang: Lang, d: ScreenData): { text: string; rows: Button[][] } {
  const hello = d.name ? T(lang, `😺 Meong! Hai <b>${esc(d.name)}</b>, selamat datang di <b>Jompt</b>!`, `😺 Meow! Hi <b>${esc(d.name)}</b>, welcome to <b>Jompt</b>!`) : T(lang, "😺 Meong! Selamat datang di <b>Jompt</b>!", "😺 Meow! Welcome to <b>Jompt</b>!");
  const lines = [hello, "", `<b>${freeTitle(lang)}</b>`, freeLead(lang), "", `<blockquote>${pressText(lang)}</blockquote>`, `<i>${madeBy(lang)}</i>`, "", `<i>${FOOTER}</i>`];
  const link = groupLink();
  return {
    text: lines.join("\n"),
    rows: [
      [getButton(lang)],
      [go(lang, "products", T(lang, "🛍 Tentang JoSe", "🛍 About JoSe")), go(lang, "profile", T(lang, "👤 Profil", "👤 Profile"))],
      [...(link ? [{ text: T(lang, "👥 Grup Jompt", "👥 Jompt group"), url: link }] : []), go(lang === "id" ? "en" : "id", "home", T(lang, "🌐 English", "🌐 Indonesia"))],
    ],
  };
}

function products(lang: Lang): { text: string; rows: Button[][] } {
  const lines = ["😸 <b>JoSe by Jompt</b> 🐾", "", `<b>${freeTitle(lang)}</b>`, freeLead(lang), "", `<blockquote>${needsText(lang)}</blockquote>`, `<i>${madeBy(lang)}</i>`];
  return { text: lines.join("\n"), rows: [[getButton(lang)], [{ text: "🌐 jompt.my.id", url: SITE.url }, back(lang)]] };
}

function profile(lang: Lang, d: ScreenData): { text: string; rows: Button[][] } {
  const lines = [
    T(lang, "🐱 <b>Profil</b> 🐾", "🐱 <b>Profile</b> 🐾"),
    "",
    T(lang, `Nama: <b>${esc(d.name || "-")}</b>`, `Name: <b>${esc(d.name || "-")}</b>`),
    `ID Telegram: <code>${esc(d.user)}</code>`,
    "",
    T(lang, "<blockquote>Kode JoSe kamu selalu sama. Lupa? Tekan tombolnya, lalu pakai lagi.</blockquote>", "<blockquote>Your JoSe code is always the same. Forgot it? Press the button and use it again.</blockquote>"),
  ];
  return { text: lines.join("\n"), rows: [[getButton(lang)], [back(lang)]] };
}

export function page(screen: Screen, lang: Lang, d: ScreenData): Page {
  const made = screen === "products" ? products(lang) : screen === "profile" ? profile(lang, d) : home(lang, d);
  return { photo: banner(screen, lang), caption: made.text, reply_markup: keyboard(...made.rows) };
}
