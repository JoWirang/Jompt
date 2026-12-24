// Discord gives 3 seconds to answer. Whatever touches the database or calls Discord is answered "thinking…"
// at once and finished in the background, so a cold database never shows "This interaction failed".
import "server-only";
import { discord, MESSAGE_FLAGS, type MessageBody } from "./api";
import { handleInteraction } from "./commands";
import { isStaff } from "./community";
import { joseDeferral } from "./jose";
import { menuScreenOf } from "./jose-menu";
import { canonicalCommand } from "./names";
import type { Interaction } from "./types";

export interface Deferral {
  type: 5 | 6; // 5: a new "thinking…" answer, 6: the pressed message is updated later
  ephemeral: boolean;
}

export function deferralOf(i: Interaction): Deferral | null {
  if (!i.application_id || !i.token) return null;
  const name = canonicalCommand(i.data?.name);
  const id = i.data?.custom_id ?? "";
  const mine = { type: 5 as const, ephemeral: true };
  if (i.type === 2) {
    if (name === "token" || name === "rank") return mine;
    if (name === "tanya" || name === "rilis") return joseDeferral.command(name, i);
    if (menuScreenOf(name)) return mine; // the shop menu reads the database, Discord and the JoSe server
    if (name === "sambung") return mine; // the door to the JoSe server and the role are Discord and network calls
    // Admin commands: anyone else gets the refusal at once. An event is the only public answer.
    if ((name === "stats" || name === "reel") && isStaff(i, null)) return mine;
    if (name === "event" && isStaff(i, null)) return { type: 5, ephemeral: false };
    return null;
  }
  if (i.type === 3) {
    if (id.startsWith("jose:")) return joseDeferral.component(id);
    if (id === "jompt:tokens" || id === "jompt:rank" || id === "jompt:dm" || /^jompt:claim:\d+$/.test(id)) return mine;
    if (/^jompt:req:\d+:\w+$/.test(id) || id === "jompt:ref:pick") return { type: 6, ephemeral: false };
    return null;
  }
  if (i.type === 5 && id.startsWith("jose:")) return joseDeferral.modal(id);
  if (i.type === 5 && (id === "jompt:m:request" || id === "jompt:m:bug" || id === "jompt:m:showcase")) return mine;
  return null;
}

// Template searches are counted for the weekly numbers.
export function isSearch(i: Interaction): boolean {
  return (i.type === 2 && i.data?.name === "prompt") || (i.type === 3 && i.data?.custom_id === "jompt:random") || (i.type === 5 && i.data?.custom_id === "jompt:m:search");
}

export function deferredAnswer(d: Deferral) {
  return d.type === 6 ? { type: 6 } : { type: 5, data: d.ephemeral ? { flags: MESSAGE_FLAGS.EPHEMERAL } : {} };
}

// Works out the real answer and puts it where the "thinking…" one is.
export async function finishInteraction(i: Interaction, d: Deferral): Promise<void> {
  try {
    const res = (await handleInteraction(i)) as { type: number; data?: MessageBody };
    const body: MessageBody = { ...res.data };
    // The "only you" mark was set when deferring; a card of layout components has to say so again.
    const layout = (body.flags ?? 0) & MESSAGE_FLAGS.COMPONENTS_V2;
    delete body.flags;
    if (layout) body.flags = layout;
    const base = `/webhooks/${i.application_id}/${i.token}`;
    // A button that was to update its message, but the answer is a private note (e.g. "mods only").
    if (d.type === 6 && res.type !== 7) await discord("POST", base, "", { ...body, flags: MESSAGE_FLAGS.EPHEMERAL | layout });
    else await discord("PATCH", `${base}/messages/@original`, "", body);
  } catch (err) {
    console.error("Discord follow-up failed", err instanceof Error ? err.message : err);
  }
}
