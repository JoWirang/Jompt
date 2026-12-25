// The menu of JoSe in Discord: the slash commands and the buttons on its cards. Every answer is for the member alone.
// Getting the code is jose-get.ts.
import "server-only";
import { botConfig, MESSAGE_FLAGS } from "./api";
import { memberOf, notHere } from "./jose-connect";
import { freeReply } from "./jose-get";
import { MENU_COMMANDS, menuMessage, SCREENS, type Screen } from "./jose-menu-ui";
import { canonicalCommand } from "./names";
import { reply } from "./search";
import { chosenLang } from "./speak";
import type { Lang } from "./text";
import type { Interaction } from "./types";

function avatarOf(i: Interaction, user: string): string {
  const hash = i.member?.user?.avatar;
  if (hash && /^\w+$/.test(hash)) return `https://cdn.discordapp.com/avatars/${user}/${hash}.png?size=128`;
  return `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(user) >> BigInt(22)) % BigInt(6))}.png`;
}

// A new card of one's own (a command, the button in #verifikasi), or with `update` the pressed card changed.
function show(i: Interaction, lang: Lang, screen: Screen, update: boolean): unknown {
  const user = memberOf(i, botConfig());
  if (!user) return reply({ content: notHere(lang) }, true);
  const who = i.member?.user;
  const message = menuMessage(screen, lang, { user, name: i.member?.nick || who?.global_name || who?.username || "", avatar: avatarOf(i, user) });
  return update ? { type: 7, data: message } : { type: 4, data: { ...message, flags: MESSAGE_FLAGS.COMPONENTS_V2 | MESSAGE_FLAGS.EPHEMERAL } };
}

// ---- routing ----

export const menuScreenOf = (command: string | undefined): Screen | "code" | null => MENU_COMMANDS.find((c) => c.name === canonicalCommand(command))?.screen ?? null;

export async function menuCommand(i: Interaction, lang: Lang): Promise<unknown | null> {
  const screen = menuScreenOf(i.data?.name);
  if (screen === "code") return freeReply(i, lang);
  return screen ? show(i, lang, screen, false) : null;
}

const SCREEN_BUTTON = /^jose:menu:([a-z]+)(?::(?:id|en))?$/;
const OPEN_BUTTON = /^jose:menu:open(:id|:en)?$/;

// Cards of the old menu may still ask for screens that are gone (wallet, history, recover): they get the first one.
export async function menuComponent(i: Interaction, lang: Lang): Promise<unknown | null> {
  const id = i.data?.custom_id ?? "";
  const spoken = chosenLang(id) ?? lang;
  if (OPEN_BUTTON.test(id) || id === "jose:wallet:open") return show(i, spoken, "home", false);
  const asked = SCREEN_BUTTON.exec(id)?.[1];
  if (!asked) return null;
  return show(i, spoken, SCREENS.find((s) => s === asked) ?? "home", true);
}

// The deferral that fits each of these (see defer.ts). The cards need no network; the command is deferred with the rest.
export const menuDeferral = (id: string): { type: 5 | 6; ephemeral: boolean } | null => {
  if (OPEN_BUTTON.test(id) || id === "jose:wallet:open") return { type: 5, ephemeral: true };
  return SCREEN_BUTTON.test(id) ? { type: 6, ephemeral: false } : null;
};
