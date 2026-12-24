// The verification channel: a newcomer sees one channel, #verifikasi, and picks what they came for. A message with
// buttons sits there (made and kept up to date by the 10-minute run, see ensureVerifyPanel):
//   "Dapatkan JoSe gratis"   shows the member their JoSe code, only to them (jose-get.ts), while the door is bound;
//   "Sambungkan JoSe"        opens a box for the short code from JoSe and then does what /sambung does (jose-connect.ts);
//   "Buka ruang Jompt"       opens the Jompt rooms only.
// All three end by giving the role that opens the Jompt rooms (Kitten, the role the rest of the bot already needs).
// Nothing happens until the channel exists: a server without #verifikasi never sees any of this.
import "server-only";
import { botConfig, discord, type BotConfig, type Embed, type MessageBody } from "./api";
import { field, modal } from "./community";
import { connectWithCode, memberOf, notHere, openJomptRooms } from "./jose-connect";
import { joseDoor } from "./jose-akun";
import { VERIFY_FREE_BUTTON } from "./jose-get";
import { OPEN_MENU } from "./jose-menu-ui";
import { COLOR } from "./look";
import { SITE } from "@/lib/site";
import { slug, VERIFY_CHANNEL } from "./names";
import { reply } from "./search";
import type { Lang } from "./text";
import type { Interaction } from "./types";

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const CONNECT_BUTTON = "jose:v:buyer"; // the id stays, so that the message in #verifikasi is edited, not posted anew
const OTHER_BUTTON = "jose:v:other";
const CODE_MODAL = "jose:v:code";

// The message: a card with one short part per button, in Indonesian and English. `free`: the code button is there.
export function verifyPanel(free = true): MessageBody & { content: string; embeds: Embed[]; components: unknown[] } {
  const nth = free ? { connect: ["kedua", "second"], join: ["ketiga", "third"] } : { connect: ["pertama", "first"], join: ["kedua", "second"] };
  return {
    content: "",
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: "🐾 Selamat datang di Jompt!",
        description: "😺 Meong! Pilih dulu, supaya ruangnya terbuka.\n*Meow! Welcome, pick one first so the rooms open.*",
        color: COLOR,
        thumbnail: { url: `${SITE.url}/apple-icon.png` },
        fields: [
          ...(free
            ? [
                {
                  name: "🎁 JoSe gratis untuk anggota Jompt · JoSe is free for members",
                  value: "Semua agent Muse kamu, dalam satu obrolan. Untuk Windows 10 dan 11. Tekan **tombol pertama**, dan kodemu muncul di sini. Cuma kamu yang bisa melihatnya.\n*All your Muse agents in one chat. For Windows 10 and 11. Press the **first button** and your code appears here. Only you can see it.*",
                },
              ]
            : []),
          {
            name: "🔗 Sambungkan JoSe · Connect JoSe",
            value: `Sudah punya kode dari Telegram atau dari pemilik? Di JoSe: Pengaturan, **Sambungkan**. Salin kode pendeknya, lalu tekan **tombol ${nth.connect[0]}**.\n*Got your code on Telegram or from the owner? In JoSe: Settings, **Connect**. Copy the short code, then press the **${nth.connect[1]} button**.*`,
          },
          { name: "👋 Tanpa JoSe · Without JoSe", value: `Tekan **tombol ${nth.join[0]}**. Ruang Jompt langsung terbuka.\n*Press the **${nth.join[1]} button**. The Jompt rooms open at once.*` },
        ],
        footer: { text: "🔒 Admin tidak pernah meminta kata sandi atau kode JoSe.\nAdmins never ask for passwords or JoSe codes." },
      },
    ],
    components: [
      {
        type: 1,
        components: [
          ...(free ? [{ type: 2, style: 3, label: "🎁 Dapatkan JoSe gratis · Get JoSe free", custom_id: VERIFY_FREE_BUTTON }] : []),
          { type: 2, style: 1, label: "🔗 Sambungkan JoSe · Connect JoSe", custom_id: CONNECT_BUTTON },
          { type: 2, style: 2, label: "👋 Buka ruang Jompt · Just join", custom_id: OTHER_BUTTON },
          // The menu: commands cannot be typed in this channel.
          ...(free ? [{ type: 2, style: 2, label: "🐾 Menu", custom_id: OPEN_MENU }] : []),
        ],
      },
    ],
  };
}

// ---- the buttons and the box ----

const say = (content: string) => reply({ content }, true);

export async function verifyComponent(i: Interaction, lang: Lang): Promise<unknown | null> {
  const id = i.data?.custom_id ?? "";
  if (id !== CONNECT_BUTTON && id !== OTHER_BUTTON) return null;
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!user || !cfg) return say(notHere(lang));
  if (id === CONNECT_BUTTON) {
    return modal(CODE_MODAL, T(lang, "Sambungkan JoSe", "Connect JoSe"), [
      { id: "kode", label: T(lang, "Kode dari JoSe", "Code from JoSe"), placeholder: T(lang, "XXXX-XXXX. Di JoSe: Pengaturan, Sambungkan", "XXXX-XXXX. In JoSe: Settings, Connect"), max: 40 },
    ]);
  }
  return say(await openJomptRooms(cfg, user, lang, i.member?.roles ?? []));
}

export async function verifyModal(i: Interaction, lang: Lang): Promise<unknown | null> {
  if (i.data?.custom_id !== CODE_MODAL) return null;
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!user || !cfg) return say(notHere(lang));
  return say(await connectWithCode(cfg, user, field(i, "kode"), lang, i.member?.roles ?? []));
}

// The deferral that fits each of these (see defer.ts): the box opens at once, the rest calls Discord and the JoSe server.
export const verifyDeferral = {
  component: (id: string) => (id === OTHER_BUTTON ? { type: 5 as const, ephemeral: true } : null),
  modal: (id: string) => (id === CODE_MODAL ? { type: 5 as const, ephemeral: true } : null),
};

// ---- the message in #verifikasi ----

interface Ch {
  id: string;
  name: string;
  type: number;
}
interface Posted {
  id: string;
  content?: string;
  author?: { bot?: boolean };
  embeds?: Embed[];
  components?: { components?: { custom_id?: string; label?: string }[] }[];
}

// What the message says and offers, without the extra properties Discord adds to what it sends back.
const shape = (m: { content?: string; embeds?: Embed[]; components?: unknown }) =>
  JSON.stringify([
    m.content ?? "",
    (m.embeds ?? []).map((e) => [e.title, e.description, e.color, e.thumbnail?.url, (e.fields ?? []).map((f) => [f.name, f.value]), e.footer?.text]),
    ((m.components ?? []) as NonNullable<Posted["components"]>).flatMap((row) => row.components ?? []).map((b) => [b.custom_id, b.label]),
  ]);

// Makes the message when #verifikasi exists and has none, edits it when its text or buttons are out of date, and
// otherwise does nothing (reads only). "none" when the channel is not there. At most 2 Discord calls. The code button
// is there while the door to the JoSe server is.
export async function ensureVerifyPanel(cfg: BotConfig, channels: Ch[]): Promise<"none" | "same" | "created" | "updated"> {
  const channel = channels.find((c) => (c.type === 0 || c.type === 5) && slug(c.name) === VERIFY_CHANNEL);
  if (!channel) return "none";
  const msgs = await discord<Posted[]>("GET", `/channels/${channel.id}/messages?limit=20`, cfg.token);
  const mine = msgs.find((m) => m.author?.bot && /jose:v:/.test(JSON.stringify(m.components ?? [])));
  const want = verifyPanel(Boolean(joseDoor()));
  if (!mine) {
    await discord("POST", `/channels/${channel.id}/messages`, cfg.token, want);
    return "created";
  }
  if (shape(mine) === shape(want)) return "same";
  await discord("PATCH", `/channels/${channel.id}/messages/${mine.id}`, cfg.token, want);
  return "updated";
}
