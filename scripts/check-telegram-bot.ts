// Offline check of the JoSe Telegram bot (lib/telegram-bot/): the webhook gate, buying, QR codes, delivery, reminders,
// the owner's button and the group rules, with a stand-in for the account server's door, a fake Telegram, a fake
// Discord and a table in memory. No network, no database, no real token.
//   npm run telegram:check
import { POST } from "../app/api/telegram/route";
import { announcementBody } from "../lib/discord-bot/jose";
import type { Wallet, WalletPay } from "../lib/discord-bot/jose-wallet";
import { shopComponent, shopDeferral } from "../lib/discord-bot/jose-shop";
import type { Interaction } from "../lib/discord-bot/types";
import { telegramAkunHooks, type BotTelegram, type TelegramPaidSale } from "../lib/telegram-bot/akun";
import { tg, type TgUpdate } from "../lib/telegram-bot/api";
import { announceTelegram } from "../lib/telegram-bot/announce";
import { closeTelegramQrs, deliverTelegram, remindTelegram } from "../lib/telegram-bot/deliver";
import { handleUpdate } from "../lib/telegram-bot/handle";
import { setupTelegram, webhookSecret, webhookUrl } from "../lib/telegram-bot/setup";
import { telegramStoreHooks, type TelegramStore, type TgOrder } from "../lib/telegram-bot/store";

let failed = 0;
const printed: string[] = [];
function check(name: string, ok: boolean, extra?: unknown) {
  process.stdout.write(`${ok ? "ok  " : "FAIL"} ${name}${ok || extra === undefined ? "" : "  " + JSON.stringify(extra)}\n`);
  if (!ok) failed++;
}
// Everything the bot logs is kept, to show at the end that no line holds the token.
for (const name of ["log", "error", "warn", "info"] as const) console[name] = (...args: unknown[]) => void printed.push(args.map((a) => (a instanceof Error ? `${a.message} ${a.stack}` : String(a))).join(" "));

const env = process.env as Record<string, string | undefined>;
const TOKEN = "123456789:AAH-secret-token-for-the-check";
const GUILD = "111222333444555777";
const OWNER = "100000000000000001";
const STRANGER = "200000000000000002";
const ORDERS = "700000000000000001";
env.DISCORD_BOT_TOKEN = "d.i.s";
env.DISCORD_CLIENT_ID = "111222333444555666";
env.DISCORD_GUILD_ID = GUILD;
env.TELEGRAM_BOT_TOKEN = TOKEN;
env.TELEGRAM_GROUP = "https://t.me/josebyjompt";
delete env.TELEGRAM_JUAL;

// ---- fake Telegram and Discord (global fetch) ----
interface TgCall {
  method: string;
  p: Record<string, unknown>;
  file?: { field: string; bytes: number[] };
}
let tgCalls: TgCall[] = [];
let tgFail: (method: string, p: Record<string, unknown>) => { code: number; description: string } | "throw" | null = () => null;
let messageId = 100;
const members: Record<string, string> = {};
let webhook: Record<string, unknown> = { url: "" };
// The bot's "/" menu and about texts, as Telegram would keep them ("" scope language is the default).
const commandsSet: Record<string, unknown> = {};
const about: Record<string, string> = {};
interface Card {
  id: string;
  author: { bot: boolean };
  content?: string;
  embeds?: { title?: string; fields?: { name: string; value: string }[] }[];
  components?: { components: { custom_id: string; label: string }[] }[];
}
let cards: Card[] = [];
let discordCalls: string[] = [];

const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json" } });
globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
  const url = new URL(String(input));
  if (url.hostname === "api.telegram.org") {
    const [, bot, method] = url.pathname.split("/");
    if (bot !== `bot${TOKEN}`) return json({ ok: false, error_code: 401, description: "Unauthorized" }, 401);
    const p: Record<string, unknown> = {};
    let file: TgCall["file"];
    if (init.body instanceof FormData) {
      for (const [k, v] of init.body.entries()) {
        if (typeof v === "string") p[k] = k === "reply_markup" || k === "media" ? JSON.parse(v) : v;
        else file = { field: k, bytes: [...new Uint8Array(await v.arrayBuffer())] };
      }
    } else Object.assign(p, JSON.parse(String(init.body ?? "{}")));
    tgCalls.push({ method, p, file });
    const fail = tgFail(method, p);
    if (fail === "throw") throw new TypeError(`fetch failed: ${url}`);
    if (fail) return json({ ok: false, error_code: fail.code, description: fail.description }, fail.code);
    const ok = (result: unknown) => json({ ok: true, result });
    if (method === "getMe") return ok({ id: 1, username: "JoSeTestBot" });
    if (method === "getChatMember") return ok({ status: members[String(p.user_id)] ?? "member" });
    if (method === "getWebhookInfo") return ok(webhook);
    if (method === "setWebhook") {
      webhook = { url: p.url, allowed_updates: p.allowed_updates };
      return ok(true);
    }
    if (method === "sendPhoto" || method === "sendMessage" || method === "copyMessage") return ok({ message_id: ++messageId });
    const scope = `${(p.scope as { type?: string } | undefined)?.type ?? ""}:${String(p.language_code ?? "")}`;
    if (method === "setMyCommands") commandsSet[scope] = p.commands;
    if (method === "getMyCommands") return ok(commandsSet[scope] ?? []);
    if (method === "setMyDescription") about[String(p.language_code ?? "")] = String(p.description);
    if (method === "getMyDescription") return ok({ description: about[""] ?? "" });
    return ok(true);
  }
  const path = url.pathname.replace("/api/v10", "");
  const method = init.method ?? "GET";
  discordCalls.push(`${method} ${path}`);
  const body = init.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : undefined;
  if (path === `/guilds/${GUILD}/channels`) return json([{ id: ORDERS, name: "pesanan-jose", type: 0 }]);
  if (path === `/guilds/${GUILD}`) return json({ id: GUILD, owner_id: OWNER });
  if (path === `/channels/${ORDERS}/messages` && method === "GET") return json([...cards].reverse());
  if (path === `/channels/${ORDERS}/messages` && method === "POST") {
    const card = { ...(body as object), id: String(900000 + cards.length), author: { bot: true } } as Card;
    cards.push(card);
    return json({ id: card.id });
  }
  const patched = cards.find((c) => path === `/channels/${ORDERS}/messages/${c.id}`);
  if (patched && method === "PATCH") {
    Object.assign(patched, body);
    return json({ id: patched.id });
  }
  return json({ message: "Unknown", code: 10000 }, 404);
}) as typeof fetch;

// ---- the table in memory ----
const rows = new Map<string, TgOrder & { sending: boolean; blocked: boolean }>();
const updates = new Set<number>();
let born = Date.now();
const blank = (order: string, user: string) => ({ order, user, lang: "id" as const, name: "", kind: "n" as const, amount: null, qrMessage: null, reminderMessage: null, delivered: false, codeMessage: null, download: null, created: born++, sending: false, blocked: false });
const memory: TelegramStore = {
  async firstSight(id) {
    if (updates.has(id)) return false;
    updates.add(id);
    return true;
  },
  async get(orders) {
    return new Map(orders.filter((o) => rows.has(o)).map((o) => [o, { ...rows.get(o)! }]));
  },
  async save(o) {
    rows.set(o.order, { ...(rows.get(o.order) ?? blank(o.order, o.user)), ...o, reminderMessage: null });
  },
  async reminded(order, message) {
    const row = rows.get(order);
    if (row) row.reminderMessage = message;
  },
  async forgetQr(orders) {
    for (const order of orders) Object.assign(rows.get(order) ?? {}, { qrMessage: null, reminderMessage: null });
  },
  async list(user, limit) {
    return [...rows.values()].filter((r) => r.user === user).sort((a, b) => b.created - a.created).slice(0, limit).map((r) => ({ ...r }));
  },
  async openQrs(limit) {
    return [...rows.values()].filter((r) => !r.delivered && r.qrMessage).sort((a, b) => b.created - a.created).slice(0, limit).map((r) => ({ ...r }));
  },
  async closedQr(order) {
    const row = rows.get(order);
    if (row) Object.assign(row, { reminderMessage: row.qrMessage, qrMessage: null });
  },
  async claim(order, user) {
    const row = rows.get(order) ?? blank(order, user);
    rows.set(order, row);
    if (row.delivered || row.sending) return false;
    row.sending = true;
    return true;
  },
  async release(order) {
    const row = rows.get(order);
    if (row) row.sending = false;
  },
  async delivered(order, sent) {
    const row = rows.get(order);
    if (row) Object.assign(row, { ...sent, delivered: true, sending: false });
  },
  async firstBlock(order) {
    const row = rows.get(order);
    if (!row || row.blocked) return false;
    row.blocked = true;
    return true;
  },
  async cleanUp() {},
};
telegramStoreHooks.store = memory;

// ---- the stand-in for the account server ----
const PNG = [0x89, 0x50, 0x4e, 0x47, 1, 2, 3, 4];
let doorLog: { method: string; arg: unknown }[] = [];
let toTell: TelegramPaidSale[] = [];
let ending: { order: string; user: string; until: number; topup?: boolean }[] = [];
// The wallet as the account server keeps it: what it says, and what paying from it answers.
let balance = 0;
let walletLines: Wallet["history"] = [];
let walletDown = false;
let payAnswer: WalletPay | null = null; // null: paid, unless the balance is short
let canRenew = true;
let openError: string | null = null;
let confirmAnswer: "done" | "held" | "unknown" = "done";
// What the server says about JoSe Admin: heard just now, not for an hour, or nothing (a server that does not report it).
let admin: "on" | "off" | "unsaid" = "on";
const said = (): { adminSeen?: number } => (admin === "unsaid" ? {} : { adminSeen: admin === "on" ? Date.now() : Date.now() - 3_600_000 });
const UNTIL = Date.UTC(2026, 11, 24, 3, 15); // 10.15 WIB
const orderId = (user: string, renew: boolean) => `ord${user}${renew ? "r" : "n"}abcdef`.slice(0, 16);
const topOrder = (user: string) => `top${user}abcdefgh`.slice(0, 16);
const door: BotTelegram = {
  async customer(who) {
    doorLog.push({ method: "customer", arg: who });
    return { canRenew, paidUntil: null };
  },
  async openSale(wish) {
    doorLog.push({ method: "openSale", arg: wish });
    if (openError) throw new Error(openError);
    if (wish.renew && !canRenew) return { result: "cannot_renew" };
    return { result: "open", order: orderId(wish.user, wish.renew), amount: 20000, qris: "000201", picture: new Uint8Array(PNG), until: UNTIL, ...said() };
  },
  async salesToTell() {
    doorLog.push({ method: "salesToTell", arg: null });
    return { sales: toTell.slice(0, 20), ...said() };
  },
  async salesTold(orders) {
    doorLog.push({ method: "salesTold", arg: orders });
    toTell = toTell.filter((s) => !orders.includes(s.order));
    return { ok: true };
  },
  async salesEnding() {
    doorLog.push({ method: "salesEnding", arg: null });
    return { sales: ending, ...said() };
  },
  async salesReminded(orders) {
    doorLog.push({ method: "salesReminded", arg: orders });
    ending = ending.filter((s) => !orders.includes(s.order));
    return { ok: true };
  },
  async confirmSale(sale) {
    doorLog.push({ method: "confirmSale", arg: sale });
    if (confirmAnswer === "done") toTell.push({ order: sale.order, user: "55", answer: { result: "code", code: "JOSE-OWNR-CODE-1234", months: 1, download: null } });
    return { result: confirmAnswer };
  },
  async wallet(who) {
    doorLog.push({ method: "wallet", arg: who });
    if (walletDown) throw new Error("unreachable");
    return { balance, history: walletLines };
  },
  async openTopUp(wish) {
    doorLog.push({ method: "openTopUp", arg: wish });
    if (openError) throw new Error(openError);
    return { result: "open", order: topOrder(wish.user), amount: wish.amount + 37, qris: "000201", picture: new Uint8Array(PNG), until: UNTIL, ...said() };
  },
  async payFromWallet(wish) {
    doorLog.push({ method: "payFromWallet", arg: wish });
    if (payAnswer) return payAnswer;
    if (balance < 20_000) return { result: "not_enough", balance, price: 20_000 };
    const order = `w${wish.request}`;
    if (!toTell.some((t) => t.order === order)) toTell.push({ order, user: wish.user, answer: { result: "code", code: "JOSE-WALL-ETPA-YMNT", months: 1, download: null } });
    return { result: "done", order };
  },
};
telegramAkunHooks.door = door;

// ---- helpers ----
let updateId = 1000;
const person = (id: number, lang = "id", name = "Budi") => ({ id, first_name: name, language_code: lang });
const privateText = (id: number, text: string, lang = "id"): TgUpdate => ({ update_id: ++updateId, message: { message_id: ++messageId, chat: { id, type: "private" }, from: person(id, lang), text } });
const press = (id: number, data: string, message: { message_id?: number; photo?: boolean; type?: "private" | "supergroup"; lang?: string; name?: string } = {}): TgUpdate => ({
  update_id: ++updateId,
  callback_query: {
    id: `cb${updateId}`,
    from: person(id, message.lang, message.name),
    data,
    message: { message_id: message.message_id ?? 1, chat: { id: message.type === "supergroup" ? -100 : id, type: message.type ?? "private" }, ...(message.photo === false ? {} : { photo: [{}] }) },
  },
});
const groupText = (text: string, from = 77, extra: Record<string, unknown> = {}): TgUpdate => ({ update_id: ++updateId, message: { message_id: ++messageId, chat: { id: -100, type: "supergroup", username: "josebyjompt" }, from: person(from), text, ...extra } });
const reset = () => {
  tgCalls = [];
  doorLog = [];
  discordCalls = [];
};
const did = (method: string) => tgCalls.filter((c) => c.method === method);
const asked = (method: string) => doorLog.filter((l) => l.method === method).map((l) => l.arg);
type Button = { text: string; callback_data?: string; url?: string; style?: string; copy_text?: { text: string } };
const buttons = (c: TgCall | undefined): Button[] => ((c?.p.reply_markup as { inline_keyboard?: Button[][] } | undefined)?.inline_keyboard ?? []).flat();
const sentText = () => tgCalls.filter((c) => c.method === "sendMessage" || c.method === "sendPhoto").map((c) => String(c.p.text ?? c.p.caption ?? ""));

async function main() {
  // ---- the webhook ----
  const hook = (secret: string | null, body: unknown = privateText(1, "/start")) =>
    POST(new Request("https://jompt.my.id/api/telegram", { method: "POST", headers: secret === null ? {} : { "x-telegram-bot-api-secret-token": secret }, body: JSON.stringify(body) }));
  reset();
  const without = await hook(null);
  const wrong = await hook("0".repeat(64));
  check("webhook without the secret or with a wrong one is refused and nothing is called", without.status === 403 && wrong.status === 403 && tgCalls.length === 0 && doorLog.length === 0, { without: without.status, wrong: wrong.status });
  // With the right secret the request passes the gate; the work is put after the answer, which only a real server can do.
  const right = await hook(await webhookSecret()).then((r) => r.status, (e: Error) => (/after/.test(e.message) ? 200 : 500));
  check("webhook with the right secret passes the gate", right === 200, right);
  delete env.TELEGRAM_BOT_TOKEN;
  check("webhook without a bot token answers 503", (await hook("x")).status === 503);
  env.TELEGRAM_BOT_TOKEN = TOKEN;
  check("the webhook secret is made from the token and fits Telegram's rules", /^[0-9a-f]{64}$/.test(await webhookSecret()) && !(await webhookSecret()).includes("secret-token"));

  // ---- the start screen ----
  reset();
  await handleUpdate(privateText(11, "/start beli"));
  const start = did("sendPhoto")[0];
  const labels = (c: TgCall | undefined) => buttons(c).map((b) => b.text).join("|");
  check(
    "private /start shows the banner, the price and the menu, and opens no sale",
    start?.p.photo === "https://jompt.my.id/jose/menu/home-id.jpg?v=3" && String(start.p.caption).includes("<b>Rp 20.000</b> per bulan") && String(start.p.caption).includes("Hai <b>Budi</b>") && labels(start) === "🛒 Beli 1 bulan|🔁 Perpanjang 1 bulan|🛍 Produk|👛 Dompet|👤 Profil|🧾 Riwayat|📨 Kirim ulang|👥 Grup Jompt|🌐 English" && buttons(start)[7].url === "https://t.me/josebyjompt" && asked("openSale").length === 0,
    start,
  );
  check("buy is green, renew is blue", buttons(start)[0].style === "success" && buttons(start)[1].style === "primary" && buttons(start).every((b) => Buffer.byteLength(b.callback_data ?? "") <= 64));
  reset();
  await handleUpdate(privateText(12, "halo", "en-US"));
  check("a client that is not Indonesian gets English", String(did("sendPhoto")[0]?.p.caption).includes("All your Muse agents") && labels(did("sendPhoto")[0]).endsWith("🌐 Indonesia"));
  type Media = { media?: string; caption?: string } | undefined;
  reset();
  await handleUpdate(press(11, "go:en:home", { message_id: 40 }));
  let media = did("editMessageMedia")[0]?.p.media as Media;
  check("the English button turns the same message into English", media?.media === "https://jompt.my.id/jose/menu/home-en.jpg?v=3" && Boolean(media.caption?.includes("per month")) && did("sendPhoto").length === 0);
  reset();
  await handleUpdate(press(11, "lang:id", { message_id: 40 }));
  check("the language button of an older start message still works", (did("editMessageMedia")[0]?.p.media as Media)?.media === "https://jompt.my.id/jose/menu/home-id.jpg?v=3");

  // ---- the menu ----
  const screens: [string, string, RegExp][] = [
    ["/products", "products", /Minimal dua akun Muse/],
    ["/wallet", "wallet", /Saldo: <b>Rp 0<\/b>/],
    ["/profile", "profile", /ID Telegram: <code>13<\/code>/],
    ["/history", "history", /Belum ada pesanan/],
    ["/recover", "recover", /Belum ada kode terkirim/],
    ["/wallet@JoSeTestBot", "wallet", /Dompet/],
    ["/apaini", "home", /selamat datang/],
  ];
  for (const [command, screen, says] of screens) {
    reset();
    await handleUpdate(privateText(13, command));
    const got = did("sendPhoto")[0];
    check(`${command} opens ${screen}`, got?.p.photo === `https://jompt.my.id/jose/menu/${screen}-id.jpg?v=3` && says.test(String(got.p.caption)) && String(got.p.caption).length <= 1024 && asked("openSale").length === 0, got?.p);
    if (screen !== "home") check(`${screen} has a way back to the menu`, buttons(got).some((b) => b.callback_data === "go:id:home"), buttons(got));
  }
  reset();
  await handleUpdate(press(13, "go:en:products", { message_id: 41 }));
  media = did("editMessageMedia")[0]?.p.media as Media;
  check("a menu button changes the message in place", media?.media === "https://jompt.my.id/jose/menu/products-en.jpg?v=3" && Boolean(media.caption?.includes("At least two Muse accounts")) && did("sendPhoto").length === 0 && did("editMessageMedia")[0].p.message_id === 41);
  reset();
  tgFail = (m) => (m === "editMessageMedia" ? { code: 400, description: "Bad Request: message is not modified" } : null);
  await handleUpdate(press(13, "go:en:products", { message_id: 41 }));
  check("pressing the screen that is shown sends nothing new", did("sendPhoto").length === 0);
  tgFail = () => null;
  reset();
  await handleUpdate(press(13, "go:id:secret", { message_id: 41 }));
  check("a made-up screen does nothing", did("editMessageMedia").length === 0 && did("sendPhoto").length === 0);
  reset();
  await handleUpdate(privateText(14, "/profile"));
  check("the profile asks the account server about this person only", JSON.stringify(asked("customer")) === JSON.stringify([{ user: "14" }]) && String(did("sendPhoto")[0].p.caption).includes("✅ aktif"), asked("customer"));
  canRenew = false;
  reset();
  await handleUpdate(privateText(14, "/profile"));
  check("without a connected account the profile says so and offers to buy", String(did("sendPhoto")[0].p.caption).includes("belum ada akun tersambung") && buttons(did("sendPhoto")[0])[0].callback_data === "buy:id:n");
  canRenew = true;

  // ---- buying ----
  reset();
  const buy = press(11, "buy:id:n");
  await handleUpdate(buy);
  const qr = did("sendPhoto")[0];
  const caption = [
    "😺 <b>Meong! Bayar JoSe 1 bulan</b>",
    "<i>🐾 Pilih  ›  😺 Bayar  ›  ○ Dicek  ›  ○ Selesai</i>",
    "",
    "Scan QR ini. Jumlahnya sudah terisi: <b>Rp 20.000</b>.",
    "Buka Telegram di HP yang sama? Simpan gambarnya, lalu pilih dari galeri di aplikasi bank atau e-wallet kamu.",
    "Nama yang muncul harus <b>Jompt</b>. Jangan ubah jumlahnya, karena dari situ kami mengenali pembayaranmu.",
    "Kodenya dikirim di sini, otomatis. Berlaku sampai 10.15 WIB.",
    "",
    "😽 <i>Kucingnya nungguin di sini, ya.</i>",
  ].join("\n");
  check("Beli answers the press first, opens the sale for this person and sends the server's own picture", tgCalls[0]?.method === "answerCallbackQuery" && JSON.stringify(asked("openSale")) === JSON.stringify([{ user: "11", renew: false }]) && qr?.file?.field === "photo" && JSON.stringify(qr.file.bytes) === JSON.stringify(PNG) && qr.p.chat_id === "11", { calls: tgCalls.map((c) => c.method) });
  check("the QR text is the agreed one", qr?.p.caption === caption && qr.p.parse_mode === "HTML", qr?.p.caption);
  check("under the QR: I have paid and New QR, each within 64 bytes", buttons(qr).map((b) => b.text).join("|") === "✅ Saya sudah bayar|🔄 QR baru" && buttons(qr).every((b) => Buffer.byteLength(b.callback_data ?? "") <= 64), buttons(qr));
  const order = orderId("11", false);
  check("the order is kept with its buyer, language and QR message", rows.get(order)?.user === "11" && rows.get(order)?.amount === 20000 && rows.get(order)?.name === "Budi" && rows.get(order)?.qrMessage === messageId);
  await handleUpdate(buy);
  check("the same update twice makes one QR", did("sendPhoto").length === 1 && asked("openSale").length === 1);
  updates.add(5);
  await handleUpdate({ ...press(11, "buy:id:n"), update_id: 5 });
  check("an update already taken by another instance does nothing", did("sendPhoto").length === 1 && asked("openSale").length === 1);

  const gone = () => did("deleteMessage").map((c) => Number(c.p.message_id));
  const qrId = rows.get(order)!.qrMessage!;
  reset();
  await handleUpdate(press(11, `qr:id:n:${order}`, { message_id: qrId }));
  check("New QR sends a new picture at the end of the chat and takes the old one out", did("sendPhoto").length === 1 && did("editMessageMedia").length === 0 && gone().join() === String(qrId) && rows.get(order)?.qrMessage === messageId, { calls: tgCalls.map((c) => c.method), gone: gone() });
  const older = rows.get(order)!.qrMessage!;
  reset();
  await handleUpdate(press(11, "buy:id:n"));
  check("Beli again while a QR is open: only the newest stays in the chat", did("sendPhoto").length === 1 && gone().join() === String(older), gone());
  const stale = rows.get(order)!.qrMessage!;
  reset();
  tgFail = (m) => (m === "deleteMessage" ? { code: 400, description: "Bad Request: message can't be deleted" } : null);
  await handleUpdate(press(11, `qr:id:n:${order}`, { message_id: stale }));
  check("a QR Telegram will not delete loses its buttons instead, and the new one still comes", did("sendPhoto").length === 1 && did("editMessageReplyMarkup").length === 1 && rows.get(order)?.qrMessage === messageId && sentText().every((t) => !t.startsWith("😿")), tgCalls.map((c) => c.method));
  tgFail = () => null;
  reset();
  await handleUpdate(press(99, `qr:id:n:${order}`));
  await handleUpdate(press(99, `paid:id:n:${order}`));
  check("somebody else's order: New QR and I have paid do nothing", asked("openSale").length === 0 && asked("salesToTell").length === 0 && sentText().length === 0 && cards.length === 0);

  reset();
  canRenew = false;
  await handleUpdate(press(21, "buy:id:r"));
  check("Perpanjang without a connected account: the agreed text and the Beli button", sentText().length === 1 && sentText()[0].startsWith("🙀 <b>Meong, akunmu belum ketemu.</b>\nJoSe kamu belum tersambung ke Telegram ini.") && buttons(did("sendMessage")[0]).map((b) => b.callback_data).join() === "buy:id:n" && did("sendPhoto").length === 0);
  canRenew = true;
  reset();
  openError = "no_qris";
  await handleUpdate(press(22, "buy:id:n"));
  check("when the shop cannot open the buyer is told, and no_qris is not asked twice", sentText()[0] === "😿 Meong, tokonya sedang tidak bisa dibuka. Coba lagi sebentar lagi." && asked("openSale").length === 1);
  openError = null;

  // ---- not paid yet ----
  reset();
  await handleUpdate(press(11, `paid:id:n:${order}`, { name: "Budi **@everyone** [x](http://y)" }));
  const card = cards[0];
  check("I have paid, nothing seen: the buyer is told, with that we know", sentText()[0] === "🙀 Pembayaranmu belum terlihat. Kodenya dikirim di sini otomatis begitu masuk. Kami juga sudah diberi tahu. 🐾" && asked("salesToTell").length === 1, sentText());
  check(
    "and one card in #pesanan-jose: Telegram, name, amount, Uang masuk kirim",
    cards.length === 1 && /Telegram/.test(card.embeds?.[0]?.title ?? "") && card.embeds![0].fields!.some((f) => f.value === "Budi (Telegram)") && card.embeds![0].fields!.some((f) => f.value === "Rp 20.000") && card.components?.[0]?.components?.[0]?.custom_id === `jose:tg:ok:id:${order}` && card.content === `<@${OWNER}>`,
    card,
  );
  await handleUpdate(press(11, `paid:id:n:${order}`));
  check("pressing it again makes no second card", cards.length === 1);

  // ---- the owner's button ----
  const ownerPress = (who: string, id: string) => shopComponent({ type: 3, guild_id: GUILD, member: { user: { id: who } }, data: { custom_id: id }, message: { content: `<@${OWNER}>` } } as Interaction, "id") as Promise<{ type: number; data?: { content?: string; components?: unknown[]; flags?: number } }>;
  reset();
  const stranger = await ownerPress(STRANGER, `jose:tg:ok:id:${order}`);
  check("a button press from anybody but the owner does not confirm the sale", asked("confirmSale").length === 0 && /Cuma pemilik/.test(stranger.data?.content ?? "") && stranger.data?.flags === 64);
  check("the owner's button is answered without a new message first", shopDeferral.component(`jose:tg:ok:id:${order}`)?.type === 6 && shopDeferral.component(`jose:tg:new:en:${order}`)?.type === 6);
  reset();
  const owned = await ownerPress(OWNER, `jose:tg:ok:id:${order}`);
  check("the owner's press confirms, sends the code to the buyer and closes the card", JSON.stringify(asked("confirmSale")) === JSON.stringify([{ order }]) && sentText().some((t) => t.includes("<code>JOSE-OWNR-CODE-1234</code>")) && asked("salesTold").length === 1 && owned.type === 7 && /✅ Terkirim/.test(owned.data?.content ?? "") && owned.data?.components?.length === 0, { owned, calls: tgCalls.map((c) => c.method) });
  check("a paid QR leaves the chat once the code is sent", did("deleteMessage").length === 1 && Number(did("deleteMessage")[0].p.message_id) === rows.get(order)?.qrMessage && rows.get(order)?.delivered === true, tgCalls.map((c) => c.method));
  reset();
  await handleUpdate(press(11, `paid:id:n:${order}`));
  await handleUpdate(press(11, `qr:id:n:${order}`));
  check("after delivery the old buttons only say it is paid, and open no sale", asked("openSale").length === 0 && sentText().every((t) => t.startsWith("😸 Meong, pembayaranmu sudah masuk.")) && sentText().length === 2);
  confirmAnswer = "held";
  const held = await ownerPress(OWNER, `jose:tg:ok:en:${order}`);
  check("a held sale offers to send a new code", JSON.stringify(held.data?.components).includes(`jose:tg:new:en:${order}`));
  confirmAnswer = "done";
  cards = [];
  rows.clear();
  toTell = [];

  // ---- delivery ----
  const paid = (o: string, user: string, code: string, download: string | null = "https://example.com/JoSe-Setup.exe"): TelegramPaidSale => ({ order: o, user, answer: { result: "code", code, months: 1, download } });
  rows.set("sale-a", { ...blank("sale-a", "31"), lang: "id", name: "Ani" });
  rows.set("sale-b", { ...blank("sale-b", "32"), lang: "en", name: "Ben" });
  toTell = [paid("sale-a", "31", "JOSE-AAAA-BBBB-CCCC"), paid("sale-b", "32", "JOSE-DDDD-EEEE-FFFF")];
  reset();
  tgFail = (m, p) => (m === "sendMessage" && p.chat_id === "31" ? { code: 500, description: "Internal Server Error" } : null);
  const first = await deliverTelegram();
  check("a code that could not be sent is not reported as sent", first.sent.join() === "sale-b" && first.failed.join() === "sale-a" && JSON.stringify(asked("salesTold")) === JSON.stringify([["sale-b"]]), first);
  tgFail = () => null;
  reset();
  const second = await deliverTelegram();
  const codeMsg = did("sendMessage")[0];
  check("the code comes with the party effect and a copy button", codeMsg?.p.message_effect_id === "5046509860389126442" && buttons(codeMsg)[1]?.copy_text?.text === "JOSE-AAAA-BBBB-CCCC", codeMsg?.p);
  check("which message holds the code is remembered, the code itself is not", rows.get("sale-a")?.codeMessage === messageId && rows.get("sale-a")?.download === "https://example.com/JoSe-Setup.exe" && !JSON.stringify([...rows.values()]).includes("AAAA-BBBB"));
  check(
    "the next round sends it: the code in <code>, the steps and the download button",
    second.sent.join() === "sale-a" && String(codeMsg?.p.text).startsWith("😻 <b>Purr... makasih ya!</b>\nPembayaran diterima. Ini kode pembelianmu: <code>JOSE-AAAA-BBBB-CCCC</code> (ketuk untuk menyalin).\n1. Unduh dan pasang JoSe.\n") && buttons(codeMsg)[0].text === "⬇️ Unduh JoSe" && buttons(codeMsg)[0].url === "https://example.com/JoSe-Setup.exe",
    codeMsg,
  );
  check("nothing to send: one call to the door, nothing else", (await deliverTelegram()).pending === 0 && tgCalls.length === 1);

  toTell = [{ order: "sale-c", user: "33", answer: { result: "renewed", paidUntil: Date.UTC(2027, 0, 24, 5) } }];
  reset();
  await deliverTelegram();
  check("a renewal says until when", sentText()[0] === "😻 <b>Purr... makasih ya!</b>\nPembayaran diterima. JoSe kamu aktif sampai <b>24 Januari 2027</b>. Kalau JoSe-nya terkunci, tekan <b>Cek lagi</b> di sana.\n\n<i>🐾 Jompt Cat</i>", sentText());

  rows.set("sale-d", { ...blank("sale-d", "34"), name: "Dodi" });
  toTell = [paid("sale-d", "34", "JOSE-GGGG-HHHH-IIII", null)];
  cards = [];
  reset();
  tgFail = (m, p) => (m === "sendMessage" && p.chat_id === "34" ? { code: 403, description: "Forbidden: bot was blocked by the user" } : null);
  const blocked1 = await deliverTelegram();
  const blocked2 = await deliverTelegram();
  check("a buyer who blocked the bot: not reported as sent, and the owner gets one card", blocked1.blocked.join() === "sale-d" && blocked2.blocked.join() === "sale-d" && asked("salesTold").length === 0 && cards.length === 1 && /belum sampai/.test(cards[0].embeds?.[0]?.title ?? ""), { blocked1, cards });
  check("the card holds no code", !JSON.stringify(cards).includes("GGGG"));
  tgFail = () => null;
  reset();
  await deliverTelegram();
  check("a blocked buyer is not tried again every minute", tgCalls.length === 0 && toTell.length === 1, tgCalls);
  await deliverTelegram({ first: "sale-d" });
  check("once unblocked the code goes out, without a download link the group is named", sentText()[0].includes("Link unduhannya diumumkan di grup Jompt: https://t.me/josebyjompt") && buttons(did("sendMessage")[0]).map((b) => b.text).join() === "📋 Salin kode" && toTell.length === 0);

  rows.set("sale-e", { ...blank("sale-e", "35") });
  toTell = [paid("sale-e", "35", "JOSE-JJJJ-KKKK-LLLL")];
  reset();
  await Promise.all([deliverTelegram(), deliverTelegram()]);
  check("two runs at once send the code once", did("sendMessage").length === 1);

  rows.set("sale-h", { ...blank("sale-h", "36") });
  toTell = [paid("sale-h", "36", "JOSE-SSSS-TTTT-UUUU")];
  reset();
  tgFail = (m, p) => (m === "sendMessage" && p.message_effect_id ? { code: 400, description: "Bad Request: EFFECT_ID_INVALID" } : null);
  const plain = await deliverTelegram();
  check("should Telegram refuse the effect, the code still goes, once without it", plain.sent.join() === "sale-h" && did("sendMessage").length === 2 && did("sendMessage")[1].p.message_effect_id === undefined && toTell.length === 0, tgCalls.map((c) => c.p));
  tgFail = () => null;

  // ---- history and sending again ----
  rows.clear();
  rows.set("old-a", { ...blank("old-a", "51"), amount: 20037, delivered: true, codeMessage: 700, download: "https://example.com/JoSe-Setup.exe" });
  rows.set("old-b", { ...blank("old-b", "51"), kind: "r", amount: 20011, delivered: true });
  rows.set("old-c", { ...blank("old-c", "51"), amount: 20012, created: Date.now() - 5 * 86_400_000 });
  rows.set("other", { ...blank("other", "52"), delivered: true, codeMessage: 701 });
  toTell = [];
  reset();
  await handleUpdate(privateText(51, "/history"));
  const past = String(did("sendPhoto")[0]?.p.caption);
  check("history: this buyer's own orders, what each cost and how it ended", past.includes("Rp 20.037") && past.includes("✅ terkirim") && past.includes("Perpanjang 1 bulan") && past.includes("✖️ tidak dibayar") && past.split("<b>JoSe 1 bulan</b>").length === 3, past);
  reset();
  await handleUpdate(privateText(51, "/recover"));
  const list = did("sendPhoto")[0];
  check("recover: a button for each delivered code, none for renewals or unpaid", buttons(list).map((b) => b.callback_data).join() === "send:id:old-a,go:id:home", buttons(list));
  reset();
  await handleUpdate(press(51, "send:id:old-a"));
  const copy = did("copyMessage")[0];
  check("sending again copies the message with the code, with the download button", copy?.p.message_id === 700 && copy.p.chat_id === 51 && copy.p.from_chat_id === 51 && buttons(copy)[0].url === "https://example.com/JoSe-Setup.exe" && did("sendMessage").length === 0, tgCalls);
  reset();
  await handleUpdate(press(51, "send:id:other"));
  await handleUpdate(press(51, "send:id:old-c"));
  check("somebody else's order, or an unpaid one, is not copied", did("copyMessage").length === 0 && sentText().every((t) => t.startsWith("😿 Meong, pesannya sudah tidak bisa diambil.")) && sentText().length === 2);
  reset();
  tgFail = (m) => (m === "copyMessage" ? { code: 400, description: "Bad Request: message to copy not found" } : null);
  await handleUpdate(press(51, "send:id:old-a"));
  check("a deleted message: the buyer is told where to look", sentText()[0].startsWith("😿 Meong, pesannya sudah tidak bisa diambil."));
  tgFail = () => null;
  rows.set("late", { ...blank("late", "53") });
  toTell = [paid("late", "53", "JOSE-VVVV-WWWW-XXXX")];
  reset();
  await handleUpdate(privateText(53, "/recover"));
  check("recover sends what was paid and not yet sent, and lists it", sentText().some((t) => t.includes("JOSE-VVVV-WWWW-XXXX")) && buttons(did("sendPhoto")[0])[0].callback_data === "send:id:late" && toTell.length === 0, tgCalls.map((c) => c.method));
  rows.clear();

  // ---- reminders ----
  rows.set("rem-a", { ...blank("rem-a", "41"), lang: "en", kind: "n" });
  rows.set("rem-b", { ...blank("rem-b", "42"), kind: "r" });
  ending = [{ order: "rem-a", user: "41", until: UNTIL }, { order: "rem-b", user: "42", until: UNTIL }];
  reset();
  await remindTelegram();
  await remindTelegram();
  check(
    "one reminder per QR, in the buyer's language, with New QR",
    did("sendMessage").length === 2 && String(did("sendMessage")[0].p.text).startsWith("😼 <b>Meow!</b> Your QR runs out in 5 minutes. Still want to buy?") && String(did("sendMessage")[1].p.text).includes("Masih mau perpanjang?") && buttons(did("sendMessage")[0])[0].callback_data === "qr:en:n:rem-a" && JSON.stringify(asked("salesReminded")) === JSON.stringify([["rem-a", "rem-b"]]),
    tgCalls,
  );
  const reminder = rows.get("rem-a")!.reminderMessage!;
  Object.assign(rows.get("rem-a")!, { qrMessage: 650 });
  reset();
  await handleUpdate(press(41, "qr:en:n:rem-a", { photo: false, message_id: reminder }));
  check("New QR under the reminder sends a new picture and takes out the old QR and the reminder", did("sendPhoto").length === 1 && [650, reminder].every((m) => did("deleteMessage").some((c) => Number(c.p.message_id) === m)) && rows.get("rem-a")?.qrMessage === null, tgCalls.map((c) => [c.method, c.p.message_id]));
  ending = [{ order: "rem-c", user: "43", until: UNTIL }];
  reset();
  tgFail = () => ({ code: 403, description: "Forbidden: bot was blocked by the user" });
  await remindTelegram();
  check("a reminder to somebody who blocked the bot counts as sent", JSON.stringify(asked("salesReminded")) === JSON.stringify([["rem-c"]]));
  tgFail = () => null;

  // ---- the group ----
  for (const text of ["/beli", "/start", "/beli@JoSeTestBot"]) {
    reset();
    await handleUpdate({ ...groupText(text), message: { ...groupText(text).message!, chat: { id: -100 - updateId, type: "supergroup" } } });
    const answer = did("sendMessage")[0];
    check(`group ${text}: one button to the private chat, never a QR`, did("sendPhoto").length === 0 && asked("openSale").length === 0 && buttons(answer).length === 1 && buttons(answer)[0].url === "https://t.me/JoSeTestBot?start=beli", tgCalls);
  }
  reset();
  await handleUpdate(groupText("/beli@OtherBot"));
  await handleUpdate(groupText("halo semua, gimana JoSe?"));
  await handleUpdate(press(55, "buy:id:n", { type: "supergroup" }));
  check("group: other bots' commands, talk and pressed buttons get nothing", sentText().length === 0 && asked("openSale").length === 0 && did("sendPhoto").length === 0 && did("answerCallbackQuery").length === 1);
  reset();
  printed.length = 0;
  await handleUpdate(groupText("kode gw JOSE-7K2M-QX9P-4HTB nih", 78));
  await handleUpdate(groupText("", 78, { text: undefined, caption: "jose-7k2m-qx9p-4htb", photo: [{}] }));
  check("group: a purchase code is deleted, in text or caption, and not logged", did("deleteMessage").length === 2 && !printed.join().toUpperCase().includes("7K2M") && sentText().length === 0, tgCalls);
  reset();
  await handleUpdate(groupText("/pasang", 79));
  check("group /pasang by a member does nothing", sentText().length === 0 && did("deleteMessage").length === 0);
  members["80"] = "creator";
  reset();
  await handleUpdate(groupText("/pasang", 80));
  const pinned = did("sendMessage")[0];
  check("group /pasang by an admin posts the message to pin, with the bot button and Discord", /Admin tidak pernah menghubungi duluan/.test(String(pinned?.p.text)) && String(pinned.p.text).includes("https://discord.gg/") && buttons(pinned)[0].url === "https://t.me/JoSeTestBot?start=beli" && did("deleteMessage").length === 1);
  reset();
  await handleUpdate(groupText("/pasang", 81, { sender_chat: { id: -100 } }));
  check("an anonymous admin may too", did("sendMessage").length === 1);

  // ---- selling turned off ----
  env.TELEGRAM_JUAL = "tidak";
  reset();
  await handleUpdate(privateText(61, "/start"));
  check("TELEGRAM_JUAL off: no buy buttons, and the closed line", buttons(did("sendPhoto")[0]).map((b) => b.text).join("|") === "🛍 Produk|👛 Dompet|👤 Profil|🧾 Riwayat|📨 Kirim ulang|👥 Grup Jompt|🌐 English" && String(did("sendPhoto")[0].p.caption).includes("lagi tutup"));
  for (const command of ["/products", "/wallet", "/profile"]) {
    reset();
    await handleUpdate(privateText(61, command));
    check(`TELEGRAM_JUAL off: ${command} has no buy button`, !buttons(did("sendPhoto")[0]).some((b) => b.callback_data?.startsWith("buy:")), buttons(did("sendPhoto")[0]));
  }
  reset();
  await handleUpdate(press(61, "buy:id:n"));
  check("TELEGRAM_JUAL off: an old buy button opens nothing", asked("openSale").length === 0 && sentText()[0].includes("lagi tutup"));
  rows.set("sale-f", { ...blank("sale-f", "62") });
  toTell = [paid("sale-f", "62", "JOSE-MMMM-NNNN-OOOO")];
  reset();
  await deliverTelegram();
  check("TELEGRAM_JUAL off: a paid order still gets its code", sentText()[0].includes("JOSE-MMMM-NNNN-OOOO") && toTell.length === 0);
  delete env.TELEGRAM_JUAL;

  // ---- setting up ----
  telegramAkunHooks.door = null;
  reset();
  check("without the door nothing is set up", (await setupTelegram()).state === "waiting" && tgCalls.length === 0);
  telegramAkunHooks.door = door;
  reset();
  const set = await setupTelegram();
  const call = did("setWebhook")[0];
  check("the webhook is set with its secret and only messages and button presses", set.state === "set" && call?.p.url === webhookUrl() && call.p.secret_token === (await webhookSecret()) && JSON.stringify(call.p.allowed_updates) === JSON.stringify(["message", "callback_query"]) && did("setMyCommands").length === 6);
  const names = (key: string) => (commandsSet[key] as { command: string }[]).map((c) => c.command).join();
  check("the menu holds the six commands, in both languages", names("all_private_chats:") === "start,products,wallet,profile,history,recover" && names("all_private_chats:id") === names("all_private_chats:"), commandsSet);
  check("a bot without an about text gets one", /Jompt/.test(about[""] ?? "") && /Jompt/.test(about.id ?? "") && about[""].length <= 512 && about.id.length <= 512);
  reset();
  check("and not again while it stands", (await setupTelegram()).state === "ok" && did("setWebhook").length === 0);
  commandsSet["all_private_chats:id"] = [{ command: "start", description: "Mulai" }];
  reset();
  check("an old command list is replaced without touching the webhook", (await setupTelegram()).state === "set" && did("setMyCommands").length === 6 && did("setWebhook").length === 0);
  about[""] = "Tulisan dari BotFather";
  reset();
  await setupTelegram();
  check("an about text written by the owner stays", did("setMyDescription").length === 0 && about[""] === "Tulisan dari BotFather");
  webhook = { ...webhook, last_error_date: Math.floor(Date.now() / 1000) - 60, last_error_message: "Wrong response from the webhook: 403 Forbidden" };
  reset();
  check("but again when Telegram is being turned away", (await setupTelegram()).state === "set");

  // ---- news to the group ----
  reset();
  const news = announcementBody("1.2.0", "- Agent bisa rapat", "- Agents can meet", "https://example.com/jose.exe");
  check("a new version is also told to the Telegram group", (await announceTelegram(news)) === "sent" && did("sendMessage")[0].p.chat_id === "@josebyjompt" && String(did("sendMessage")[0].p.text).includes("<b>😸 Meong! JoSe 1.2.0 sudah tersedia</b>") && !String(did("sendMessage")[0].p.text).includes("**"), tgCalls[0]);
  delete env.TELEGRAM_GROUP;
  check("without a group name it is skipped", (await announceTelegram(news)) === "skipped");
  env.TELEGRAM_GROUP = "josebyjompt";

  // ---- JoSe Admin ----
  const titles = () => cards.map((c) => c.embeds?.[0]?.title ?? "");
  admin = "unsaid";
  cards = [];
  rows.clear();
  reset();
  await handleUpdate(press(61, "buy:id:n"));
  await handleUpdate(press(61, "buy:id:n"));
  check(
    "a server that does not report JoSe Admin: the owner is told of a new order, once",
    cards.length === 1 && /Pesanan baru: pastikan JoSe Admin nyala/.test(titles()[0]) && cards[0].content === `<@${OWNER}>` && cards[0].embeds![0].fields!.some((f) => f.value === "Budi (Telegram)") && cards[0].embeds![0].fields!.some((f) => f.value === "Rp 20.000"),
    cards,
  );
  admin = "on";
  cards = [];
  rows.clear();
  reset();
  await handleUpdate(press(62, "buy:id:n"));
  check("JoSe Admin running: the usual QR, and no card for the owner", !String(did("sendPhoto")[0].p.caption).includes("lagi mati") && String(did("sendPhoto")[0].p.caption).includes("dikirim di sini, otomatis") && cards.length === 0, did("sendPhoto")[0]?.p.caption);
  // Off: nothing can be sold or paid. What was open before is taken back.
  rows.clear();
  cards = [];
  reset();
  await handleUpdate(press(63, "buy:id:n"));
  const open63 = rows.get(orderId("63", false))!.qrMessage!;
  admin = "off";
  balance = 45_000;
  reset();
  await handleUpdate(press(63, "buy:id:n"));
  await handleUpdate(press(63, "buy:id:r"));
  await handleUpdate(press(63, "buyq:id:n"));
  await handleUpdate(press(63, "top:id:20"));
  await handleUpdate(press(63, "pay:id:n:abc123"));
  await handleUpdate(press(63, `qr:id:n:${orderId("63", false)}`));
  check(
    "JoSe Admin off: buying, renewing, topping up, paying from the balance and a new QR are all closed, and nothing is made or paid",
    sentText().length === 6 && sentText().every((x) => x.includes("pembayaran lagi ditutup")) && did("sendPhoto").length === 0 && asked("openSale").length === 0 && asked("openTopUp").length === 0 && asked("payFromWallet").length === 0,
    sentText(),
  );
  balance = 0;
  reset();
  await handleUpdate(press(63, `paid:id:n:${orderId("63", false)}`));
  check("and I have paid says it is checked by hand, with the owner's card", sentText()[0].includes("harus dicek manual") && !sentText()[0].includes("otomatis begitu masuk") && cards.length === 1, sentText());
  ending = [{ order: orderId("63", false), user: "63", until: UNTIL }];
  reset();
  await remindTelegram();
  check("and no reminder says to pay, nor is it reported as sent", did("sendMessage").length === 0 && asked("salesReminded").length === 0, tgCalls);
  ending = [];
  reset();
  const taken = await closeTelegramQrs();
  const edit = did("editMessageMedia")[0];
  const swapped = edit?.p.media as { media?: string; caption?: string } | undefined;
  check(
    "just off: the QR picture is swapped for the cat, its two buttons stay, and no new message is sent",
    taken === 1 && edit?.p.message_id === open63 && String(swapped?.media).includes("/jose/menu/home-id.jpg") && String(swapped?.caption).includes("pembayaran lagi ditutup") && String(swapped?.caption).length <= 1024 && buttons(edit).map((x) => x.callback_data).join() === `paid:id:n:${orderId("63", false)},qr:id:n:${orderId("63", false)}` && did("sendMessage").length === 0 && did("sendPhoto").length === 0,
    tgCalls,
  );
  reset();
  check("just off: the next run has nothing left to change", (await closeTelegramQrs()) === 0 && tgCalls.length === 0, tgCalls);
  admin = "on";
  reset();
  await handleUpdate(press(63, `qr:id:n:${orderId("63", false)}`, { message_id: open63 }));
  check("back on: 'QR baru' gives a new QR and the closed one leaves", did("sendPhoto").length === 1 && did("deleteMessage").some((c) => c.p.message_id === open63), tgCalls);
  cards = [];
  rows.clear();

  // ---- the wallet ----
  rows.clear();
  toTell = [];
  balance = 45_037;
  walletLines = [
    { at: Date.UTC(2026, 11, 23, 2), amount: -20_000, what: "buy" },
    { at: Date.UTC(2026, 11, 22, 2), amount: 60_037, what: "topup" },
    { at: Date.UTC(2026, 11, 21, 2), amount: 20_000, what: "refund" },
  ];
  reset();
  await handleUpdate(privateText(91, "/wallet"));
  let screen = did("sendPhoto")[0];
  let shown = String(screen?.p.caption);
  check(
    "Dompet shows the server's balance and lines, and that Discord's balance is another one",
    shown.includes("Saldo: <b>Rp 45.037</b>") && shown.includes("<b>−Rp 20.000</b> · Beli JoSe") && shown.includes("<b>+Rp 60.037</b> · Isi saldo") && shown.includes("Saldo dikembalikan") && shown.includes("Saldo Telegram dan Discord terpisah") && !/uang kembali|ditarik/i.test(shown) && shown.length <= 1024 && JSON.stringify(asked("wallet")) === JSON.stringify([{ user: "91" }]),
    shown,
  );
  check("with four top-up buttons", buttons(screen).filter((b) => b.callback_data?.startsWith("top:")).map((b) => b.callback_data).join() === "top:id:20,top:id:60,top:id:100,top:id:200", buttons(screen));
  walletDown = true;
  reset();
  await handleUpdate(privateText(91, "/wallet"));
  check("a wallet the server cannot read says so, never Rp 0", String(did("sendPhoto")[0].p.caption).includes("tidak bisa dicek") && !String(did("sendPhoto")[0].p.caption).includes("Rp 0"));
  walletDown = false;

  balance = 0;
  cards = [];
  reset();
  await handleUpdate(press(91, "top:id:60"));
  const topQr = did("sendPhoto")[0];
  const topId = topOrder("91");
  check("a top-up button opens a QR for that amount", JSON.stringify(asked("openTopUp")) === JSON.stringify([{ user: "91", amount: 60000 }]) && String(topQr?.p.caption).includes("Isi saldo Rp 60.000") && String(topQr.p.caption).includes("<b>Rp 60.037</b>. Semuanya masuk saldo.") && buttons(topQr).map((b) => b.callback_data).join() === `paid:id:t60:${topId},qr:id:t60:${topId}` && rows.get(topId)?.kind === "t", topQr?.p);
  const topMessage = rows.get(topId)!.qrMessage!;
  ending = [{ order: topId, user: "91", until: UNTIL, topup: true }];
  reset();
  await remindTelegram();
  const topReminder = did("sendMessage")[0];
  check("its reminder speaks of the top-up and offers the same amount again", String(topReminder?.p.text).includes("Masih mau isi saldo?") && buttons(topReminder)[0].callback_data === `qr:id:t60:${topId}`, topReminder?.p);
  const topRemindMessage = rows.get(topId)!.reminderMessage!;
  reset();
  await handleUpdate(press(91, `qr:id:t60:${topId}`, { message_id: topMessage }));
  check("New QR for a top-up asks for the chosen amount, not the QR's", JSON.stringify(asked("openTopUp")) === JSON.stringify([{ user: "91", amount: 60000 }]) && did("sendPhoto").length === 1 && [topMessage, topRemindMessage].every((m) => did("deleteMessage").some((c) => Number(c.p.message_id) === m)), tgCalls.map((c) => c.method));
  const newTop = rows.get(topId)!.qrMessage!;
  toTell = [{ order: topId, user: "91", answer: { result: "topup", added: 60_037, balance: 60_037 } }];
  reset();
  await deliverTelegram();
  check("a paid top-up: Saldo masuk, told to the server, and the QR leaves the chat", sentText()[0]?.includes("saldo masuk") && sentText()[0].includes("<b>Rp 60.037</b> masuk dompetmu") && JSON.stringify(asked("salesTold")) === JSON.stringify([[topId]]) && did("deleteMessage").some((c) => Number(c.p.message_id) === newTop), { sent: sentText(), calls: tgCalls.map((c) => c.method) });
  ending = [];

  balance = 60_037;
  rows.clear();
  rows.set("open-qr", { ...blank("open-qr", "92"), qrMessage: 660, amount: 20011 });
  reset();
  await handleUpdate(press(92, "buy:id:n"));
  const ask = did("sendMessage")[0];
  const payData = buttons(ask)[0]?.callback_data ?? "";
  check("with enough balance Beli asks once before taking it, and opens no sale", asked("openSale").length === 0 && asked("payFromWallet").length === 0 && String(ask?.p.text).includes("Bayar <b>Rp 20.000</b> dari saldo untuk JoSe 1 bulan?") && /^pay:id:n:[\w-]{16}$/.test(payData) && buttons(ask)[1]?.callback_data === "buyq:id:n", ask?.p);
  reset();
  await handleUpdate(press(92, payData, { message_id: 800, photo: false }));
  const request = payData.split(":")[3];
  check("Bayar dari saldo pays with the button's own request and sends the code at once", JSON.stringify(asked("payFromWallet")) === JSON.stringify([{ user: "92", renew: false, request }]) && did("editMessageText")[0]?.p.message_id === 800 && sentText().some((t) => t.includes("JOSE-WALL-ETPA-YMNT")) && rows.get(`w${request}`)?.delivered === true && asked("salesTold").length === 1, tgCalls.map((c) => c.method));
  check("and the QR that was still open for it leaves the chat", did("deleteMessage").some((c) => c.p.message_id === 660) && rows.get("open-qr")?.qrMessage === null);
  reset();
  await handleUpdate(press(92, payData, { message_id: 800, photo: false }));
  check("pressing it again sends the same request and no second code", JSON.stringify(asked("payFromWallet")) === JSON.stringify([{ user: "92", renew: false, request }]) && !sentText().some((t) => t.includes("JOSE-WALL")), sentText());

  balance = 5_000;
  reset();
  await handleUpdate(press(92, "pay:id:r:someRequest00000", { message_id: 801, photo: false }));
  const short = did("editMessageText")[0];
  check("not enough: the balance and the price, with top up or a QR", String(short?.p.text).includes("Saldo kamu <b>Rp 5.000</b>, harganya <b>Rp 20.000</b>") && buttons(short).map((b) => b.callback_data).join() === "open:id:wallet,buyq:id:r", short?.p);
  reset();
  await handleUpdate(press(92, "buy:id:n"));
  check("with too little balance Beli shows the QR at once", did("sendPhoto").length === 1 && asked("openSale").length === 1);
  balance = 60_000;
  reset();
  await handleUpdate(press(92, "buyq:id:n", { message_id: 802, photo: false }));
  check("Bayar pakai QR goes to the QR and takes the question away", did("sendPhoto").length === 1 && asked("payFromWallet").length === 0 && did("deleteMessage").some((c) => c.p.message_id === 802));
  payAnswer = { result: "cannot_renew" };
  reset();
  await handleUpdate(press(92, "pay:id:r:someRequest00001", { photo: false }));
  check("cannot_renew from the wallet says the same as from a QR", sentText()[0]?.startsWith("🙀 <b>Meong, akunmu belum ketemu.</b>"), sentText());
  payAnswer = null;
  walletDown = true;
  reset();
  await handleUpdate(press(93, "buy:id:n"));
  check("a wallet that cannot be read does not stop a QR purchase", did("sendPhoto").length === 1);
  walletDown = false;

  env.TELEGRAM_JUAL = "tidak";
  rows.clear();
  reset();
  await handleUpdate(press(94, "top:id:20"));
  check("TELEGRAM_JUAL off closes top-up too", asked("openTopUp").length === 0 && sentText()[0].includes("lagi tutup"));
  reset();
  await handleUpdate(privateText(94, "/wallet"));
  screen = did("sendPhoto")[0];
  shown = String(screen.p.caption);
  check("but the balance can still be seen and used", shown.includes("Rp 60.000") && buttons(screen).some((b) => b.callback_data === "buy:id:n") && !buttons(screen).some((b) => b.callback_data?.startsWith("top:")), buttons(screen));
  reset();
  await handleUpdate(press(94, "buy:id:n"));
  check("and paying from it is offered without a QR", buttons(did("sendMessage")[0]).map((b) => b.callback_data?.split(":")[0]).join() === "pay" && asked("openSale").length === 0, buttons(did("sendMessage")[0]));
  delete env.TELEGRAM_JUAL;
  balance = 0;
  walletLines = [];
  toTell = [];
  rows.clear();

  // ---- the token stays out of logs and errors ----
  printed.length = 0;
  tgFail = () => "throw";
  const thrown = await tg("sendMessage", { chat_id: 1, text: "x" }).then(() => "", (e: Error) => `${e.message} ${e.stack}`);
  await handleUpdate(privateText(71, "/start"));
  toTell = [paid("sale-g", "72", "JOSE-PPPP-QQQQ-RRRR")];
  await deliverTelegram();
  openError = "busy";
  await handleUpdate(press(71, "buy:id:n"));
  openError = null;
  tgFail = () => null;
  const everything = printed.join("\n");
  check("a network error never carries the token, in the error or the log", thrown.includes("no answer") && !thrown.includes(TOKEN) && everything.length > 0 && !everything.includes(TOKEN) && !everything.includes("secret-token"), { thrown: thrown.slice(0, 80), lines: printed.length });
  check("no code is ever written to the log", !/JOSE-[A-Z]{4}-/.test(everything));

  process.stdout.write(failed ? `\n${failed} failed\n` : "\nAll passed\n");
  process.exit(failed ? 1 : 0);
}
void main();
