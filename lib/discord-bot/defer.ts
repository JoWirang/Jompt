// Discord gives 3 seconds to answer. Whatever touches the database or calls Discord is answered "thinking…"
// at once and finished in the background, so a cold database never shows "This interaction failed".
import "server-only";
import { discord, MESSAGE_FLAGS, type MessageBody } from "./api";
import { handleInteraction } from "./commands";
import { isStaff } from "./community";
import type { Interaction } from "./types";

export interface Deferral {
  type: 5 | 6; // 5: a new "thinking…" answer, 6: the pressed message is updated later
  ephemeral: boolean;
}

export function deferralOf(i: Interaction): Deferral | null {
  if (!i.application_id || !i.token) return null;
  const name = i.data?.name ?? "";
  const id = i.data?.custom_id ?? "";
  const mine = { type: 5 as const, ephemeral: true };
  if (i.type === 2) {
    if (name === "token" || name === "rank") return mine;
    // Only an admin's event is public; anyone else gets the refusal at once.
    if (name === "event" && isStaff(i, null)) return { type: 5, ephemeral: false };
    return null;
  }
  if (i.type === 3) {
    if (id === "jompt:tokens" || id === "jompt:rank" || id === "jompt:dm" || /^jompt:claim:\d+$/.test(id)) return mine;
    if (/^jompt:req:\d+:\w+$/.test(id)) return { type: 6, ephemeral: false };
    return null;
  }
  if (i.type === 5 && (id === "jompt:m:request" || id === "jompt:m:bug" || id === "jompt:m:showcase")) return mine;
  return null;
}

export function deferredAnswer(d: Deferral) {
  return d.type === 6 ? { type: 6 } : { type: 5, data: d.ephemeral ? { flags: MESSAGE_FLAGS.EPHEMERAL } : {} };
}

// Works out the real answer and puts it where the "thinking…" one is.
export async function finishInteraction(i: Interaction, d: Deferral): Promise<void> {
  try {
    const res = (await handleInteraction(i)) as { type: number; data?: MessageBody };
    const body: MessageBody = { ...res.data };
    delete body.flags;
    const base = `/webhooks/${i.application_id}/${i.token}`;
    // A button that was to update its message, but the answer is a private note (e.g. "mods only").
    if (d.type === 6 && res.type !== 7) await discord("POST", base, "", { ...body, flags: MESSAGE_FLAGS.EPHEMERAL });
    else await discord("PATCH", `${base}/messages/@original`, "", body);
  } catch (err) {
    console.error("Discord follow-up failed", err instanceof Error ? err.message : err);
  }
}
