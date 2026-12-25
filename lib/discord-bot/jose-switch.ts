// The language button under a private answer (speak.ts): the same answer in the other language, in the same
// message. The id says which answer it was: "jose:t:<language>:<what>:<greeted>". Nothing is stored: the code is
// asked for again (the server gives the same one), the other answers are only words.
import "server-only";
import { botConfig, type MessageBody } from "./api";
import { memberOf, notHere, OUTCOME, outcomeReply } from "./jose-connect";
import { freeReply } from "./jose-get";
import { reply } from "./search";
import { helloLine } from "./speak";
import type { Lang } from "./text";
import type { Interaction } from "./types";

export const SWITCH = /^jose:t:(id|en):([a-z0-9]+):([01])$/;

export async function switchComponent(i: Interaction): Promise<unknown | null> {
  const m = SWITCH.exec(i.data?.custom_id ?? "");
  if (!m) return null;
  const lang = m[1] as Lang;
  const what = m[2];
  const greeting = m[3] === "1" ? helloLine(i, lang) : "";
  const cfg = botConfig();
  let answer: { data: MessageBody };
  if (what === "free") answer = await freeReply(i, lang, { greeting });
  else if (!OUTCOME.test(what)) return null;
  else if (!cfg || !memberOf(i, cfg)) return reply({ content: notHere(lang) }, true);
  else answer = await outcomeReply(cfg, what, lang, greeting);
  const data = { ...answer.data };
  delete data.flags; // the message is already private
  return { type: 7, data };
}
