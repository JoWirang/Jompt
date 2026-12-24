// One update from Telegram, after the webhook has checked that it is Telegram. Each update is taken once: Telegram
// sends one again when it did not hear the answer. Private chats go to the shop, groups to the group rules.
import "server-only";
import { tg, type TgUpdate } from "./api";
import { groupMessage } from "./group";
import { privateMessage, privatePress } from "./shop";
import { tgStore } from "./store";

const why = (err: unknown) => (err instanceof Error ? err.message.slice(0, 200) : "error");

// Updates taken by this instance, in case the database cannot be asked.
const taken = new Set<number>();

async function first(id: number): Promise<boolean> {
  if (taken.has(id)) return false;
  taken.add(id);
  if (taken.size > 500) taken.delete(taken.values().next().value as number);
  try {
    const store = tgStore();
    const fresh = await store.firstSight(id);
    // Now and then, so that the list of updates does not grow for ever.
    if (id % 200 === 0) await store.cleanUp();
    return fresh;
  } catch (err) {
    console.error("JoSe Telegram update could not be noted", why(err));
    return true;
  }
}

export async function handleUpdate(update: TgUpdate): Promise<void> {
  try {
    if (typeof update?.update_id !== "number" || !(await first(update.update_id))) return;
    const press = update.callback_query;
    if (press) {
      const message = press.message;
      // QR codes and purchase codes only ever go to a private chat.
      if (!message || message.chat.type !== "private" || !press.data) return void (await tg("answerCallbackQuery", { callback_query_id: press.id }));
      return await privatePress({ id: press.id, from: press.from, message, data: press.data });
    }
    const message = update.message;
    if (!message) return;
    if (message.chat.type === "private") return await privateMessage(message);
    if (message.chat.type === "group" || message.chat.type === "supergroup") return await groupMessage(message);
  } catch (err) {
    console.error("JoSe Telegram update failed", why(err));
  }
}
