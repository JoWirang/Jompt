// The verification channel: a newcomer sees one channel, #verifikasi, and picks who they are. A message with buttons
// sits there (made and kept up to date by the 10-minute run, see ensureVerifyPanel):
//   "Saya pembeli JoSe"       opens a box for the short code from JoSe and then does what /sambung does (jose-connect.ts);
//   "Saya ingin beli JoSe"    the shop (jose-shop.ts), only while the owner's payment message is pinned in #pesanan-jose;
//   "Saya bukan pembeli"      opens the Jompt rooms only.
// The first and the last end by giving the role that opens the Jompt rooms (Kitten, the role the rest of the bot already needs).
// Nothing happens until the channel exists: a server without #verifikasi never sees any of this.
import "server-only";
import { botConfig, discord, type BotConfig, type MessageBody } from "./api";
import { field, modal } from "./community";
import { connectWithCode, memberOf, notHere, openJomptRooms } from "./jose-connect";
import { salesState, WANT_BUTTON } from "./jose-shop";
import { slug, VERIFY_CHANNEL } from "./names";
import { reply } from "./search";
import type { Lang } from "./text";
import type { Interaction } from "./types";

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const BUYER_BUTTON = "jose:v:buyer";
const OTHER_BUTTON = "jose:v:other";
const CODE_MODAL = "jose:v:code";

// The text of the message. With the shop open there is a button in the middle, so the order of the others is named.
export function verifyContent(sales = false): string {
  return [
    "**Selamat datang di Jompt!** Pilih dulu, supaya ruangnya terbuka.",
    "",
    "🛒 **Pembeli JoSe:** di JoSe, buka Pengaturan, Role Pembeli, tekan Sambungkan. Salin kode pendeknya, lalu tekan tombol pertama di bawah.",
    ...(sales ? ["🛍️ **Ingin beli JoSe:** tekan tombol kedua untuk lihat JoSe dan membelinya."] : []),
    `👋 **Bukan pembeli:** tekan tombol ${sales ? "ketiga" : "kedua"}. Ruang Jompt langsung terbuka.`,
    "",
    "*Welcome to Jompt! Pick one first so the rooms open.*",
    "*JoSe buyers: in JoSe, open Settings, Buyer role, press Connect. Copy the short code, then press the first button below.*",
    ...(sales ? ["*Want to buy JoSe: press the second button to see it and buy it.*"] : []),
    `*Not a buyer: press the ${sales ? "third" : "second"} button. The Jompt rooms open at once.*`,
    "-# 🔒 Admin tidak pernah meminta kata sandi atau kode pembelian. · Admins never ask for passwords or purchase codes.",
  ].join("\n");
}
export const VERIFY_CONTENT = verifyContent();

export function verifyPanel(sales = false): MessageBody & { content: string; components: unknown[] } {
  return {
    content: verifyContent(sales),
    allowed_mentions: { parse: [] },
    components: [
      {
        type: 1,
        components: [
          { type: 2, style: 1, label: "🛒 Saya pembeli JoSe · I bought JoSe", custom_id: BUYER_BUTTON },
          ...(sales ? [{ type: 2, style: 3, label: "🛍️ Saya ingin beli JoSe · Buy JoSe", custom_id: WANT_BUTTON }] : []),
          { type: 2, style: 2, label: "👋 Saya bukan pembeli · I did not buy it", custom_id: OTHER_BUTTON },
        ],
      },
    ],
  } as MessageBody & { content: string; components: unknown[] };
}

// ---- the buttons and the box ----

const say = (content: string) => reply({ content }, true);

export async function verifyComponent(i: Interaction, lang: Lang): Promise<unknown | null> {
  const id = i.data?.custom_id ?? "";
  if (id !== BUYER_BUTTON && id !== OTHER_BUTTON) return null;
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!user || !cfg) return say(notHere(lang));
  if (id === BUYER_BUTTON) {
    return modal(CODE_MODAL, T(lang, "Sambungkan JoSe", "Connect JoSe"), [
      { id: "kode", label: T(lang, "Kode dari JoSe", "Code from JoSe"), placeholder: T(lang, "XXXX-XXXX. Di JoSe: Pengaturan, Role Pembeli, Sambungkan", "XXXX-XXXX. In JoSe: Settings, Buyer role, Connect"), max: 40 },
    ]);
  }
  return say(await openJomptRooms(cfg, user, lang));
}

export async function verifyModal(i: Interaction, lang: Lang): Promise<unknown | null> {
  if (i.data?.custom_id !== CODE_MODAL) return null;
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!user || !cfg) return say(notHere(lang));
  return say(await connectWithCode(cfg, user, field(i, "kode"), lang));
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
  components?: { components?: { custom_id?: string; label?: string }[] }[];
}

const buttonsOf = (c: Posted["components"]) =>
  (c ?? [])
    .flatMap((row) => row.components ?? [])
    .map((b) => `${b.custom_id}|${b.label}`)
    .join();

// Makes the message when #verifikasi exists and has none, edits it when its text or buttons are out of date, and
// otherwise does nothing (reads only). "none" when the channel is not there. At most 4 Discord calls: two more when
// #pesanan-jose exists, to see whether the shop is open. If that cannot be told, the button stays as it is.
export async function ensureVerifyPanel(cfg: BotConfig, channels: Ch[]): Promise<"none" | "same" | "created" | "updated"> {
  const channel = channels.find((c) => (c.type === 0 || c.type === 5) && slug(c.name) === VERIFY_CHANNEL);
  if (!channel) return "none";
  const msgs = await discord<Posted[]>("GET", `/channels/${channel.id}/messages?limit=20`, cfg.token);
  const mine = msgs.find((m) => m.author?.bot && /jose:v:/.test(JSON.stringify(m.components ?? [])));
  const sales = (await salesState(cfg, channels)) ?? JSON.stringify(mine?.components ?? []).includes(WANT_BUTTON);
  const want = verifyPanel(sales);
  if (!mine) {
    await discord("POST", `/channels/${channel.id}/messages`, cfg.token, want);
    return "created";
  }
  if (mine.content === want.content && buttonsOf(mine.components) === buttonsOf(want.components as Posted["components"])) return "same";
  await discord("PATCH", `/channels/${channel.id}/messages/${mine.id}`, cfg.token, want);
  return "updated";
}
