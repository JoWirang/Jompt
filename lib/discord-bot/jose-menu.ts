// The menu of the Discord shop: the slash commands and the buttons on its cards. Every answer is for the member alone.
// Buying from a card is the shop's own "Beli" (jose-shop.ts).
import "server-only";
import { botConfig, discord, MESSAGE_FLAGS, type BotConfig, type Embed, type MessageBody } from "./api";
import { memberOf, notHere } from "./jose-connect";
import { deliverSales, isDelivery, type Stored } from "./jose-deliver";
import { joseDoor } from "./jose-akun";
import { guildChannels } from "./jose-guild";
import { MENU_COMMANDS, menuMessage, OPEN_MENU, SCREENS, type MenuData, type Screen } from "./jose-menu-ui";
import { orderIndex, type DcOrder } from "./jose-orders";
import { salesState, walletOf } from "./jose-shop";
import { WALLET_BUTTON } from "./jose-ui";
import { canonicalCommand } from "./names";
import { reply } from "./search";
import type { Lang } from "./text";
import type { Interaction } from "./types";

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);
const why = (err: unknown) => (err instanceof Error ? err.message.slice(0, 200) : "error");

async function ordersOf(user: string): Promise<DcOrder[]> {
  return orderIndex()
    .list(user, 20)
    .catch((err) => {
      console.error("JoSe orders could not be listed", why(err));
      return [];
    });
}

function avatarOf(i: Interaction, user: string): string {
  const hash = i.member?.user?.avatar;
  if (hash && /^\w+$/.test(hash)) return `https://cdn.discordapp.com/avatars/${user}/${hash}.png?size=128`;
  return `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(user) >> BigInt(22)) % BigInt(6))}.png`;
}

async function dataFor(screen: Screen, i: Interaction, cfg: BotConfig, user: string): Promise<MenuData> {
  const who = i.member?.user;
  const d: MenuData = {
    user,
    name: i.member?.nick || who?.global_name || who?.username || "",
    avatar: avatarOf(i, user),
    selling: salesState(await guildChannels(cfg)),
  };
  if (screen === "profile") {
    d.account = await Promise.resolve(joseDoor()?.customer({ user }))
      .then((a) => a ?? null)
      .catch((err) => {
        console.error("JoSe account server did not answer", why(err));
        return null;
      });
    d.orders = await ordersOf(user);
  }
  if (screen === "history") d.orders = await ordersOf(user);
  if (screen === "wallet") d.wallet = await walletOf(user);
  if (screen === "recover") {
    d.orders = await ordersOf(user);
    // Paid and not yet written in the thread: write it now, which is what somebody here is looking for.
    if (d.orders.some((o) => !o.delivered)) {
      const out = await deliverSales(cfg).catch((err) => {
        console.error("JoSe sales could not be checked", why(err));
        return null;
      });
      if (out?.sent.length) d.orders = await ordersOf(user);
    }
  }
  return d;
}

const failed = (lang: Lang) => T(lang, "😿 Ada yang gagal di sisi bot. Coba lagi sebentar lagi, atau tanya admin.", "😿 Something failed on the bot's side. Try again in a moment, or ask an admin.");

// A new card of one's own (a command, the button in #verifikasi), or with `update` the pressed card changed.
async function show(i: Interaction, lang: Lang, screen: Screen, update: boolean): Promise<unknown> {
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!cfg || !user) return reply({ content: notHere(lang) }, true);
  try {
    const message = menuMessage(screen, lang, await dataFor(screen, i, cfg, user));
    return update ? { type: 7, data: message } : { type: 4, data: { ...message, flags: MESSAGE_FLAGS.COMPONENTS_V2 | MESSAGE_FLAGS.EPHEMERAL } };
  } catch (err) {
    console.error("JoSe menu failed", why(err));
    return reply({ content: failed(lang) }, true);
  }
}

const gone = (lang: Lang) =>
  T(lang, "😿 Meong, pesannya sudah tidak bisa diambil. Cek thread pembelianmu, atau tanyakan admin.", "😿 Meow, that message cannot be fetched any more. Look in your purchase thread, or ask an admin.");

// "Kirim ulang": the message with the code is read from the buyer's thread and shown again, to the buyer alone, so the
// code itself is never kept by the bot.
async function sendAgain(i: Interaction, lang: Lang, order: string): Promise<unknown> {
  const cfg = botConfig();
  const user = memberOf(i, cfg);
  if (!cfg || !user) return reply({ content: notHere(lang) }, true);
  // Only the member's own orders are looked at.
  const info = (await ordersOf(user)).find((o) => o.order === order);
  if (!info || !info.delivered || !info.message || !info.thread) return reply({ content: gone(lang) }, true);
  try {
    type Found = Omit<Stored, "embeds" | "components"> & { embeds?: Embed[]; components?: { components?: { style?: number; label?: string; url?: string }[] }[] };
    const found = await discord<Found>("GET", `/channels/${info.thread}/messages/${info.message}`, cfg.token);
    if (!isDelivery(found) || !found.content?.includes(user)) return reply({ content: gone(lang) }, true);
    const embeds = (found.embeds ?? []).map(({ title, description, color, fields, footer }) => ({ title, description, color, fields, footer }));
    const links = (found.components ?? []).flatMap((r) => r.components ?? []).filter((c) => c.style === 5 && c.url);
    const body: MessageBody = { embeds, ...(links.length ? { components: [{ type: 1, components: links.map((c) => ({ type: 2, style: 5, label: c.label, url: c.url })) }] } : {}) };
    return reply(body, true);
  } catch (err) {
    console.error("JoSe code message could not be read", why(err));
    return reply({ content: gone(lang) }, true);
  }
}

// ---- routing ----

export const menuScreenOf = (command: string | undefined): Screen | null => MENU_COMMANDS.find((c) => c.name === canonicalCommand(command))?.screen ?? null;

export async function menuCommand(i: Interaction, lang: Lang): Promise<unknown | null> {
  const screen = menuScreenOf(i.data?.name);
  return screen ? show(i, lang, screen, false) : null;
}

const SCREEN_BUTTON = /^jose:menu:([a-z]+)$/;
const SEND_BUTTON = /^jose:send:([\w-]{1,64})$/;

export async function menuComponent(i: Interaction, lang: Lang): Promise<unknown | null> {
  const id = i.data?.custom_id ?? "";
  if (id === OPEN_MENU) return show(i, lang, "home", false);
  if (id === WALLET_BUTTON) return show(i, lang, "wallet", false);
  const screen = SCREEN_BUTTON.exec(id)?.[1] as Screen | undefined;
  if (screen) return SCREENS.includes(screen) ? show(i, lang, screen, true) : null;
  const order = SEND_BUTTON.exec(id)?.[1];
  return order ? sendAgain(i, lang, order) : null;
}

// The deferral that fits each of these (see defer.ts): all of them ask Discord. A button on a card changes that card.
export const menuDeferral = (id: string): { type: 5 | 6; ephemeral: boolean } | null => {
  if (id === OPEN_MENU || id === WALLET_BUTTON || SEND_BUTTON.test(id)) return { type: 5, ephemeral: true };
  return SCREEN_BUTTON.test(id) ? { type: 6, ephemeral: false } : null;
};
