// Writing paid sales in their threads. Run every minute by the cron trigger (/api/discord/sales), and when a buyer
// presses "Saya sudah bayar" or the owner "Uang masuk, kirim". The JoSe account server says what is paid and what to
// send; the bot writes it and reports back. A sale that could not be written comes again in the next run.
import "server-only";
import { discord, DiscordApiError, type BotConfig } from "./api";
import { joseDoor, type BotDiscord, type PaidSale } from "./jose-akun";
import { guildChannels, ownerOf, textChannel } from "./jose-guild";
import { codeMessage, DONE, renewedMark, renewedMessage, type Kind } from "./jose-ui";
import { ORDERS_CHANNEL, VERIFY_CHANNEL } from "./names";
import type { Lang } from "./text";

// Sales per run: one takes 3 of the Worker's 50 calls per request, or 8 when its thread has to be made. The rest
// comes a minute later.
const PER_RUN = 5;

export const PAY_BUTTON = /^jose:pay:done:(n|r):(id|en):([\w-]{1,64})$/;
export const ORDER_BUTTON = /^jose:ord:(ok|new):(id|en):([\w-]{1,64})$/;

export interface Stored {
  id: string;
  content?: string;
  author?: { id?: string; bot?: boolean };
  attachments?: { url?: string; filename?: string; content_type?: string }[];
  embeds?: { color?: number }[];
  components?: unknown[];
}

export const customIds = (m: { components?: unknown[] }): string[] => ((m.components ?? []) as { components?: { custom_id?: string }[] }[]).flatMap((r) => r.components ?? []).map((c) => c.custom_id ?? "");

// The order number on a message of the bot: its QR in a thread, or the owner's card in #pesanan-jose.
export const orderOn = (m: Stored, button: RegExp): string | null => {
  if (!m.author?.bot) return null;
  for (const id of customIds(m)) {
    const found = button.exec(id);
    if (found) return found[3];
  }
  return null;
};

// The code or the new end date is already there.
export const isDelivery = (m: Stored) => Boolean(m.author?.bot && m.embeds?.some((e) => e.color === DONE));

// The messages of a thread, newest first, or null when the thread no longer exists.
export async function historyOf(cfg: BotConfig, thread: string): Promise<Stored[] | null> {
  try {
    return await discord<Stored[]>("GET", `/channels/${thread}/messages?limit=100`, cfg.token);
  } catch (err) {
    if (err instanceof DiscordApiError && err.code === 10003) return null;
    throw err;
  }
}

export async function addMember(cfg: BotConfig, thread: string, user: string): Promise<boolean> {
  try {
    await discord("PUT", `/channels/${thread}/thread-members/${user}`, cfg.token);
    return true;
  } catch (err) {
    // An archived thread takes no one in; its buyer was put in when it was made.
    if (err instanceof DiscordApiError && err.code === 50083) return true;
    console.error("JoSe member could not be put in a thread", err instanceof Error ? err.message : err);
    return false;
  }
}

// A private thread under #verifikasi for one sale, with the buyer and the owner. The account server is told at once,
// so that a run that stops half way does not make a second thread.
export async function newThread(cfg: BotConfig, door: BotDiscord, o: { order: string; buyer: string; kind: Kind; name: string }): Promise<{ id: string; joined: boolean }> {
  const lobby = textChannel(await guildChannels(cfg), VERIFY_CHANNEL);
  if (!lobby) throw new Error("there is no channel #verifikasi");
  // Opened as "invitable" so that the bot can put the two people in, then closed to further invites.
  const thread = await discord<{ id: string }>("POST", `/channels/${lobby.id}/threads`, cfg.token, { name: `JoSe ${o.kind === "renew" ? "perpanjang" : "beli"} · ${o.name}`.slice(0, 100), type: 12, invitable: true, auto_archive_duration: 10080 });
  await door.placeSale({ order: o.order, place: thread.id });
  const joined = await addMember(cfg, thread.id, o.buyer);
  // The owner sees every thread anyway; being in it is what brings the notifications.
  const owner = await ownerOf(cfg);
  if (owner) await addMember(cfg, thread.id, owner);
  await discord("PATCH", `/channels/${thread.id}`, cfg.token, { invitable: false }).catch(() => undefined);
  return { id: thread.id, joined };
}

// Writes one paid sale in its thread, once: not again when it is already there.
async function tell(cfg: BotConfig, door: BotDiscord, sale: PaidSale): Promise<void> {
  const answer = sale.answer;
  let thread = sale.place;
  let history = thread ? await historyOf(cfg, thread) : null;
  if (!thread || !history) {
    // No thread yet, or it was deleted.
    thread = (await newThread(cfg, door, { order: sale.order, buyer: sale.user, kind: answer.result === "renewed" ? "renew" : "new", name: sale.user.slice(-4) })).id;
    history = [];
  }
  // The buyer's language is on the buttons under the QR.
  const qr = history.find((m) => orderOn(m, PAY_BUTTON) === sale.order);
  const lang = ((qr && customIds(qr).map((id) => PAY_BUTTON.exec(id)?.[2]).find(Boolean)) || "id") as Lang;
  const message = answer.result === "code" ? codeMessage(lang, sale.user, answer.code, answer.download) : renewedMessage(lang, sale.user, answer.paidUntil);
  const mark = answer.result === "code" ? answer.code : renewedMark(answer.paidUntil);
  if (!history.some((m) => m.author?.bot && JSON.stringify([m.content, m.embeds]).includes(mark))) {
    // The nonce makes Discord drop a second copy when two runs are side by side.
    await discord("POST", `/channels/${thread}/messages`, cfg.token, { ...message, nonce: `o${sale.order}`.slice(0, 25), enforce_nonce: true });
  }
  // The QR has served: its buttons go.
  if (qr) await discord("PATCH", `/channels/${thread}/messages/${qr.id}`, cfg.token, { components: [] }).catch(() => undefined);
}

// The owner's cards of sales that have now been delivered lose their button.
async function closeCards(cfg: BotConfig, orders: string[]): Promise<void> {
  if (orders.length === 0) return;
  const channel = textChannel(await guildChannels(cfg), ORDERS_CHANNEL);
  if (!channel) return;
  const messages = await discord<Stored[]>("GET", `/channels/${channel.id}/messages?limit=100`, cfg.token);
  for (const m of messages) {
    const order = orderOn(m, ORDER_BUTTON);
    if (!order || !orders.includes(order)) continue;
    const content = `${m.content ?? ""}\n✅ Terkirim otomatis <t:${Math.floor(Date.now() / 1000)}:f>`.slice(-2000);
    await discord("PATCH", `/channels/${channel.id}/messages/${m.id}`, cfg.token, { content, components: [], allowed_mentions: { parse: [] } });
  }
}

export interface Delivery {
  pending: number; // what the server had to send
  sent: string[];
  failed: string[];
}

// Everything that is paid and not yet written. `first` goes before the others; `keepCard` is an order whose card the
// caller updates itself. Codes are never written to the log.
export async function deliverSales(cfg: BotConfig, opts: { first?: string; keepCard?: string } = {}): Promise<Delivery> {
  const door = joseDoor();
  if (!door) return { pending: 0, sent: [], failed: [] };
  const { sales } = await door.salesToTell();
  // With more than fit in one run, each minute starts elsewhere, so that ones that keep failing do not block the rest.
  const turn = sales.length > PER_RUN ? Math.floor(Date.now() / 60_000) % sales.length : 0;
  const queue = [...sales.slice(turn), ...sales.slice(0, turn)].sort((a, b) => Number(b.order === opts.first) - Number(a.order === opts.first)).slice(0, PER_RUN);
  const sent: string[] = [];
  const failed: string[] = [];
  for (const sale of queue) {
    try {
      await tell(cfg, door, sale);
      sent.push(sale.order);
    } catch (err) {
      failed.push(sale.order);
      console.error("JoSe sale could not be written in its thread", err instanceof Error ? err.message : err);
    }
  }
  if (sent.length > 0) {
    // Not reported: it is written again in the next run, which sees it is there and reports it then.
    await door.salesTold(sent).catch((err) => console.error("JoSe sales could not be reported as written", err instanceof Error ? err.name : "error"));
    await closeCards(cfg, sent.filter((order) => order !== opts.keepCard)).catch((err) => console.error("JoSe order cards could not be updated", err instanceof Error ? err.message : err));
  }
  return { pending: sales.length, sent, failed };
}
