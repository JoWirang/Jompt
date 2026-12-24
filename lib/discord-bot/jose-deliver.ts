// What the bot writes in the buyers' threads on its own: the paid sales, and the reminder that a QR is about to run
// out. Both run every minute (cron trigger, /api/discord/sales); the delivery also when a buyer or the owner presses a
// button. The JoSe account server says what is paid, what to send and whom to remind; the bot writes it and reports
// back. What could not be written comes again in the next run.
import "server-only";
import { discord, DiscordApiError, type BotConfig } from "./api";
import { joseDoor, type BotDiscord, type PaidSale } from "./jose-akun";
import { adminDown } from "./jose-admin";
import { guildChannels, ownerOf, textChannel } from "./jose-guild";
import { orderIndex, type WrittenOrder } from "./jose-orders";
import { closedQrEmbed, codeMessage, DONE, reminderMessage, renewedMark, renewedMessage, topUpMessage, type Kind } from "./jose-ui";
import { chosenAmount } from "./jose-wallet";
import { ORDERS_CHANNEL, VERIFY_CHANNEL } from "./names";
import type { Lang } from "./text";

// Sales per run: one takes about 6 of the Worker's 50 calls per request, or 10 when its thread has to be made. The rest
// comes a minute later.
const PER_RUN = 4;

// A sale paid from the wallet has no thread until the button that paid it has made one. The runs leave it alone that
// long, so that there are not two threads.
export const PLACE_WAIT = 90_000;

// "I have paid" and "New QR", on the QR message and on the reminder. The order number is the last group of both.
export const PAY_BUTTON = /^jose:pay:(done|new):(n|r|t):(id|en):(?:(\d{1,9}):)?([\w-]{1,64})$/; // the number: see payId in jose-ui.ts
export const ORDER_BUTTON = /^jose:ord:(ok|new):(id|en):([\w-]{1,64})$/;

export interface Stored {
  id: string;
  content?: string;
  author?: { id?: string; bot?: boolean };
  embeds?: { color?: number; image?: unknown }[];
  attachments?: unknown[];
  components?: unknown[];
}

export const customIds = (m: { components?: unknown[] }): string[] => ((m.components ?? []) as { components?: { custom_id?: string }[] }[]).flatMap((r) => r.components ?? []).map((c) => c.custom_id ?? "");

// The order number on a message of the bot: its QR or reminder in a thread, or the owner's card in #pesanan-jose.
export const orderOn = (m: Stored, button: RegExp): string | null => {
  if (!m.author?.bot) return null;
  for (const id of customIds(m)) {
    const found = button.exec(id);
    if (found) return found[found.length - 1];
  }
  return null;
};

// What the pay buttons on a message say about the sale: what is bought, in which language and for how much.
export function payInfo(m: Stored): { kind: Kind; lang: Lang; amount: number | null } | null {
  for (const id of customIds(m)) {
    const found = PAY_BUTTON.exec(id);
    if (found) return { kind: found[2] === "r" ? "renew" : found[2] === "t" ? "topup" : "new", lang: found[3] as Lang, amount: found[4] ? Number(found[4]) : null };
  }
  return null;
}

// Takes the QR messages and reminders out of a thread (but not `keep`), so that no old QR is scanned. One that cannot
// be deleted loses its buttons.
export async function dropPayMessages(cfg: BotConfig, thread: string, history: Stored[], keep?: string): Promise<void> {
  for (const m of history) {
    if (m.id === keep || !orderOn(m, PAY_BUTTON)) continue;
    try {
      await discord("DELETE", `/channels/${thread}/messages/${m.id}`, cfg.token);
    } catch {
      await discord("PATCH", `/channels/${thread}/messages/${m.id}`, cfg.token, { components: [] }).catch(() => undefined);
    }
  }
}

// JoSe Admin has just gone silent: a QR still in a thread could be paid with nobody reading it. Its picture is taken off
// the message (an edit notifies nobody) and the two buttons stay, for who has paid already and for later. A reminder,
// which says to pay now, is deleted. Says how many QRs were taken back.
export async function closeOpenQrs(cfg: BotConfig): Promise<number> {
  let closed = 0;
  for (const thread of await orderIndex().openThreads(8)) {
    try {
      for (const m of (await historyOf(cfg, thread)) ?? []) {
        const info = payInfo(m);
        if (!info || !orderOn(m, PAY_BUTTON)) continue;
        if (!customIds(m).some((id) => PAY_BUTTON.exec(id)?.[1] === "done")) await discord("DELETE", `/channels/${thread}/messages/${m.id}`, cfg.token);
        else if (m.attachments?.length || m.embeds?.some((e) => e.image)) {
          await discord("PATCH", `/channels/${thread}/messages/${m.id}`, cfg.token, { embeds: [closedQrEmbed(info.lang)], attachments: [] });
          closed++;
        }
      }
    } catch (err) {
      console.error("JoSe open QR could not be taken back", err instanceof Error ? err.message : err);
    }
  }
  return closed;
}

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

// A private thread under #verifikasi for one sale, with the buyer and, while the sale is still open, the owner. The
// account server is told at once, so that a run that stops half way does not make a second thread.
export async function newThread(cfg: BotConfig, door: BotDiscord, o: { order: string; buyer: string; kind: Kind; name: string; paid?: boolean }): Promise<{ id: string; joined: boolean }> {
  const lobby = textChannel(await guildChannels(cfg), VERIFY_CHANNEL);
  if (!lobby) throw new Error("there is no channel #verifikasi");
  // Opened as "invitable" so that the bot can put the two people in, then closed to further invites.
  const what = o.kind === "topup" ? "isi saldo" : o.kind === "renew" ? "perpanjang" : "beli";
  const thread = await discord<{ id: string }>("POST", `/channels/${lobby.id}/threads`, cfg.token, { name: `JoSe ${what} · ${o.name}`.slice(0, 100), type: 12, invitable: true, auto_archive_duration: 10080 });
  await door.placeSale({ order: o.order, place: thread.id });
  const joined = await addMember(cfg, thread.id, o.buyer);
  // The owner sees every thread anyway; being in it is what brings the notifications while the buyer is paying.
  const owner = o.paid ? null : await ownerOf(cfg);
  if (owner) await addMember(cfg, thread.id, owner);
  await discord("PATCH", `/channels/${thread.id}`, cfg.token, { invitable: false }).catch(() => undefined);
  return { id: thread.id, joined };
}

const kindOf = (answer: PaidSale["answer"]): Kind => (answer.result === "topup" ? "topup" : answer.result === "renewed" ? "renew" : "new");
const letter = (kind: Kind): "n" | "r" | "t" => (kind === "topup" ? "t" : kind === "renew" ? "r" : "n");

// Writes one paid sale in its thread, once: not again when it is already there. Says where it now stands. `known`: the
// thread the bot made, when the server does not know it. `asked`: the language to use where no QR tells it.
async function tell(cfg: BotConfig, door: BotDiscord, sale: PaidSale, owner: string | null, known: string | null, asked?: Lang): Promise<WrittenOrder> {
  const answer = sale.answer;
  const kind = kindOf(answer);
  let thread = sale.place ?? known;
  let history = thread ? await historyOf(cfg, thread) : null;
  const made = !thread || !history;
  if (!thread || !history) {
    // No thread yet, or it was deleted.
    thread = (await newThread(cfg, door, { order: sale.order, buyer: sale.user, kind, name: sale.user.slice(-4), paid: true })).id;
    history = [];
  } else if (!sale.place) await door.placeSale({ order: sale.order, place: thread });
  // The buyer's language is on the buttons under the QR.
  const lang = history.map(payInfo).find(Boolean)?.lang ?? asked ?? "id";
  const message =
    answer.result === "code"
      ? codeMessage(lang, sale.user, answer.code, answer.download)
      : answer.result === "renewed"
        ? renewedMessage(lang, sale.user, answer.paidUntil)
        : topUpMessage(lang, sale.user, answer.added, answer.balance, sale.order);
  const mark = answer.result === "code" ? answer.code : answer.result === "renewed" ? renewedMark(answer.paidUntil) : sale.order;
  // A QR holds the order in its buttons, not in its text or embeds.
  let written: string | null = history.find((m) => m.author?.bot && JSON.stringify([m.content, m.embeds]).includes(mark))?.id ?? null;
  if (!written) {
    // The nonce makes Discord drop a second copy when two runs are side by side.
    written = (await discord<{ id?: string } | undefined>("POST", `/channels/${thread}/messages`, cfg.token, { ...message, nonce: `o${sale.order}`.slice(0, 25), enforce_nonce: true }))?.id ?? null;
  }
  // The QR has served: it goes, and its reminder with it.
  await dropPayMessages(cfg, thread, history);
  // So has the owner's place in it: only open sales stay in their channel list. A thread made just now never had them,
  // nor has one for a sale paid from the wallet.
  if (!made && owner && owner !== sale.user && history.some((m) => payInfo(m))) {
    await discord("DELETE", `/channels/${thread}/thread-members/${owner}`, cfg.token).catch((err) => console.error("JoSe owner could not be taken out of a thread", err instanceof Error ? err.message : err));
  }
  return { order: sale.order, user: sale.user, thread, kind: letter(kind), message: answer.result === "code" ? written : null };
}

// The owner's cards of sales that have now been delivered lose their button.
export async function closeCards(cfg: BotConfig, orders: string[], button: RegExp = ORDER_BUTTON): Promise<void> {
  if (orders.length === 0) return;
  const channel = textChannel(await guildChannels(cfg), ORDERS_CHANNEL);
  if (!channel) return;
  const messages = await discord<Stored[]>("GET", `/channels/${channel.id}/messages?limit=100`, cfg.token);
  for (const m of messages) {
    const order = orderOn(m, button);
    if (!order || !orders.includes(order)) continue;
    const content = `${m.content ?? ""}\n✅ Terkirim otomatis <t:${Math.floor(Date.now() / 1000)}:f>`.slice(-2000);
    await discord("PATCH", `/channels/${channel.id}/messages/${m.id}`, cfg.token, { content, components: [], allowed_mentions: { parse: [] } });
  }
}

export interface Delivery {
  pending: number; // what the server had to send
  sent: string[];
  failed: string[];
  adminSeen?: number | null; // from the account server (jose-admin.ts)
}

// Everything that is paid and not yet written. `first` goes before the others; `keepCard` is an order whose card the
// caller updates itself. Codes are never written to the log.
export async function deliverSales(cfg: BotConfig, opts: { first?: string; keepCard?: string; lang?: Lang } = {}): Promise<Delivery> {
  const door = joseDoor();
  if (!door) return { pending: 0, sent: [], failed: [] };
  const { sales, adminSeen } = await door.salesToTell();
  // With more than fit in one run, each minute starts elsewhere, so that ones that keep failing do not block the rest.
  const turn = sales.length > PER_RUN ? Math.floor(Date.now() / 60_000) % sales.length : 0;
  const queue = [...sales.slice(turn), ...sales.slice(0, turn)].sort((a, b) => Number(b.order === opts.first) - Number(a.order === opts.first)).slice(0, PER_RUN);
  const sent: string[] = [];
  const failed: string[] = [];
  const written: WrittenOrder[] = [];
  const owner = queue.length ? await ownerOf(cfg) : null;
  for (const sale of queue) {
    try {
      let known: string | null = null;
      if (!sale.place) {
        // Without the database the thread is made at once: a second one does less harm than none.
        const seen = await orderIndex()
          .unplaced({ order: sale.order, user: sale.user, kind: letter(kindOf(sale.answer)) })
          .catch(() => null);
        if (seen && !seen.thread && sale.order !== opts.first && Date.now() - seen.since < PLACE_WAIT) continue;
        known = seen?.thread ?? null;
      }
      written.push(await tell(cfg, door, sale, owner, known, sale.order === opts.first ? opts.lang : undefined));
      sent.push(sale.order);
    } catch (err) {
      failed.push(sale.order);
      console.error("JoSe sale could not be written in its thread", err instanceof Error ? err.message : err);
    }
  }
  if (sent.length > 0) {
    // One write for all of them: a run has few calls to spend.
    await orderIndex()
      .written(written)
      .catch((err) => console.error("JoSe orders could not be noted", err instanceof Error ? err.message : err));
    // Not reported: it is written again in the next run, which sees it is there and reports it then.
    await door.salesTold(sent).catch((err) => console.error("JoSe sales could not be reported as written", err instanceof Error ? err.name : "error"));
    await closeCards(cfg, sent.filter((order) => order !== opts.keepCard)).catch((err) => console.error("JoSe order cards could not be updated", err instanceof Error ? err.message : err));
  }
  return { pending: sales.length, sent, failed, adminSeen };
}

// The reminder, once per QR: the server keeps who is due and who has had it. A thread that was deleted is not made
// again for this; the sale counts as reminded. One takes 2 calls, so all 20 fit in one run.
export async function remindSales(cfg: BotConfig): Promise<Delivery> {
  const door = joseDoor();
  if (!door) return { pending: 0, sent: [], failed: [] };
  const { sales, adminSeen } = await door.salesEnding();
  // Nothing to hurry anybody with while payments are closed. Not reported, so it follows if the QR is still good then.
  if (adminDown(adminSeen)) return { pending: 0, sent: [], failed: [] };
  const sent: string[] = [];
  const failed: string[] = [];
  for (const sale of sales) {
    try {
      const history = await historyOf(cfg, sale.place);
      if (history) {
        const info = history.filter((m) => orderOn(m, PAY_BUTTON) === sale.order).map(payInfo).find(Boolean);
        const kind = sale.topup ? "topup" : (info?.kind ?? null);
        const message = reminderMessage(info?.lang ?? "id", kind, sale.user, sale.order, sale.until, info?.amount ? chosenAmount(info.amount) : undefined);
        await discord("POST", `/channels/${sale.place}/messages`, cfg.token, { ...message, nonce: `r${sale.order}${Math.floor(sale.until / 1000)}`.slice(0, 25), enforce_nonce: true });
      }
      sent.push(sale.order);
    } catch (err) {
      failed.push(sale.order);
      console.error("JoSe reminder could not be written", err instanceof Error ? err.message : err);
    }
  }
  if (sent.length > 0) await door.salesReminded(sent).catch((err) => console.error("JoSe reminders could not be reported", err instanceof Error ? err.name : "error"));
  return { pending: sales.length, sent, failed };
}
