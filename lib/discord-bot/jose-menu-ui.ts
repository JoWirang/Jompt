// The menu screens of JoSe in Discord: /start, /products, /profile, as in Telegram (/recover shows the code itself,
// jose-get.ts). Each is one card (Components V2: a container with a banner, text and buttons), shown only to the
// member, and moving between them changes the same card. Pure functions, no I/O; jose-menu.ts fills them.
import { MESSAGE_FLAGS, type MessageBody } from "./api";
import { freeLead, freeTitle, getLabel, madeBy, needsText, PHOTOS, pressText } from "./jose-free";
import { COLOR } from "./look";
import { otherLang, switchLabel } from "./speak";
import type { Lang } from "./text";
import { plain } from "./text";
import { SITE } from "@/lib/site";

export const SCREENS = ["home", "products", "profile"] as const;
export type Screen = (typeof SCREENS)[number];

// "code" is not a screen: it shows the member their code.
export const MENU_COMMANDS: { name: string; screen: Screen | "code"; id: string; en: string }[] = [
  { name: "start", screen: "home", id: "Mulai dan buka menu", en: "Start and open the menu" },
  { name: "products", screen: "products", id: "Lihat JoSe", en: "See JoSe" },
  { name: "profile", screen: "profile", id: "Lihat profil kamu", en: "View your profile" },
  { name: "recover", screen: "code", id: "Lihat lagi kode JoSe kamu", en: "Show your JoSe code again" },
];

// The button on the message in #verifikasi (members cannot type commands there): a menu of one's own.
export const OPEN_MENU = "jose:menu:open";
const FREE = "jose:free"; // the same as FREE_BUTTON in jose-get.ts

export interface MenuData {
  user: string;
  name: string;
  avatar: string;
}

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);

// Telegram and Discord keep a picture by its address: raise v when the files change.
export const banner = (screen: Screen | "recover", lang: Lang) => `${SITE.url}/jose/menu/${screen}-${lang}.jpg?v=3`;

const text = (content: string) => ({ type: 10, content });
const line = () => ({ type: 14, divider: true, spacing: 1 });
const gallery = (...urls: string[]) => ({ type: 12, items: urls.map((url) => ({ media: { url } })) });
const row = (...buttons: unknown[]) => ({ type: 1, components: buttons });
const button = (style: number, label: string, custom_id: string) => ({ type: 2, style, label, custom_id });
const link = (label: string, url: string) => ({ type: 2, style: 5, label, url });

// The buttons keep the language of the card; the last one on each card shows the same card in the other one.
const go = (screen: Screen, lang: Lang, label: string) => button(2, label, `jose:menu:${screen}:${lang}`);
const back = (lang: Lang) => go("home", lang, "🐾 Menu");
const get = (lang: Lang) => button(3, getLabel(lang), `${FREE}:${lang}`);
const swap = (screen: Screen, lang: Lang) => go(screen, otherLang(lang), switchLabel(otherLang(lang)));

function home(lang: Lang, d: MenuData): unknown[] {
  return [
    text(
      `## ${T(lang, `😺 Meong! Hai <@${d.user}>, selamat datang di Jompt!`, `😺 Meow! Hi <@${d.user}>, welcome to Jompt!`)}\n**${freeTitle(lang)}**\n${freeLead(lang)}\n> ${pressText(lang)}\n-# ${madeBy(lang)}`,
    ),
    line(),
    row(get(lang)),
    row(go("products", lang, T(lang, "🛍 Tentang JoSe", "🛍 About JoSe")), go("profile", lang, T(lang, "👤 Profil", "👤 Profile")), swap("home", lang)),
  ];
}

function products(lang: Lang): unknown[] {
  return [
    text(`## ${T(lang, "😸 JoSe by Jompt 🐾", "😸 JoSe by Jompt 🐾")}\n### ${freeTitle(lang)}\n${freeLead(lang)}`),
    gallery(...PHOTOS.map((name) => `${SITE.url}/jose/${name}-${lang}.webp`)),
    text(`> ${needsText(lang).replace(/\n/g, "\n> ")}\n-# ${madeBy(lang)}`),
    line(),
    row(get(lang)),
    row(link("🌐 jompt.my.id", SITE.url), back(lang), swap("products", lang)),
  ];
}

function profile(lang: Lang, d: MenuData): unknown[] {
  return [
    {
      type: 9,
      components: [text(T(lang, `## 🐱 Profil 🐾\nNama: **${plain(d.name) || "-"}**\nID Discord: \`${d.user}\``, `## 🐱 Profile 🐾\nName: **${plain(d.name) || "-"}**\nDiscord ID: \`${d.user}\``))],
      accessory: { type: 11, media: { url: d.avatar } },
    },
    text(
      T(
        lang,
        "> Kode JoSe kamu selalu sama. Lupa? Tekan tombolnya, lalu pakai lagi.",
        "> Your JoSe code is always the same. Forgot it? Press the button and use it again.",
      ),
    ),
    line(),
    row(get(lang), back(lang), swap("profile", lang)),
  ];
}

export function menuMessage(screen: Screen, lang: Lang, d: MenuData): MessageBody {
  const body = screen === "products" ? products(lang) : screen === "profile" ? profile(lang, d) : home(lang, d);
  return { flags: MESSAGE_FLAGS.COMPONENTS_V2, allowed_mentions: { parse: [] }, components: [{ type: 17, accent_color: COLOR, components: [gallery(banner(screen, lang)), ...body] }] };
}
