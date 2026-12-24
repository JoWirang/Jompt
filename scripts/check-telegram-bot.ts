// Offline check of the JoSe Telegram bot (lib/telegram-bot/): the webhook gate, the menu, the free code and the check
// that comes before it, the group rules and the setup, with a stand-in for the account server's door and a fake
// Telegram. No network, no database, no real token, and never the real server: a made-up id sent to it would make a
// real code.
//   npm run telegram:check
import { POST } from "../app/api/telegram/route";
import { announcementBody } from "../lib/discord-bot/jose";
import type { FreeCode } from "../lib/discord-bot/jose-free";
import { telegramAkunHooks, type BotTelegram } from "../lib/telegram-bot/akun";
import { tg, type TgUpdate } from "../lib/telegram-bot/api";
import { announceTelegram } from "../lib/telegram-bot/announce";
import { handleUpdate } from "../lib/telegram-bot/handle";
import { setupTelegram, webhookSecret, webhookUrl } from "../lib/telegram-bot/setup";
import { telegramStoreHooks, type TelegramStore } from "../lib/telegram-bot/store";

let failed = 0;
const printed: string[] = [];
function check(name: string, ok: boolean, extra?: unknown) {
  process.stdout.write(`${ok ? "ok  " : "FAIL"} ${name}${ok || extra === undefined ? "" : "  " + JSON.stringify(extra)}\n`);
  if (!ok) failed++;
}
// Everything the bot logs is kept, to show at the end that no line holds the token, a code or a member's id.
for (const name of ["log", "error", "warn", "info"] as const) console[name] = (...args: unknown[]) => void printed.push(args.map((a) => (a instanceof Error ? `${a.message} ${a.stack}` : String(a))).join(" "));

const env = process.env as Record<string, string | undefined>;
const TOKEN = "123456789:AAH-secret-token-for-the-check";
env.TELEGRAM_BOT_TOKEN = TOKEN;
env.TELEGRAM_GROUP = "https://t.me/josebyjompt";

// ---- fake Telegram (global fetch) ----
interface TgCall {
  method: string;
  p: Record<string, unknown>;
}
let tgCalls: TgCall[] = [];
let tgFail: (method: string, p: Record<string, unknown>) => { code: number; description: string } | "throw" | null = () => null;
let messageId = 100;
const members: Record<string, { status: string; is_member?: boolean }> = {};
let webhook: Record<string, unknown> = { url: "" };
// The bot's "/" menu and about texts, as Telegram would keep them ("" language is the default).
const commandsSet: Record<string, unknown> = {};
const about: Record<string, string> = {};
const shortAbout: Record<string, string> = {};

const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json" } });
globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
  const url = new URL(String(input));
  if (url.hostname !== "api.telegram.org") return json({ message: "Unknown" }, 404);
  const [, bot, method] = url.pathname.split("/");
  if (bot !== `bot${TOKEN}`) return json({ ok: false, error_code: 401, description: "Unauthorized" }, 401);
  const p = JSON.parse(String(init.body ?? "{}")) as Record<string, unknown>;
  tgCalls.push({ method, p });
  const fail = tgFail(method, p);
  if (fail === "throw") throw new TypeError(`fetch failed: ${url}`);
  if (fail) return json({ ok: false, error_code: fail.code, description: fail.description }, fail.code);
  const ok = (result: unknown) => json({ ok: true, result });
  if (method === "getMe") return ok({ id: 1, username: "JoSeTestBot" });
  if (method === "getChatMember") return ok(members[String(p.user_id)] ?? { status: "member" });
  if (method === "getWebhookInfo") return ok(webhook);
  if (method === "setWebhook") {
    webhook = { url: p.url, allowed_updates: p.allowed_updates };
    return ok(true);
  }
  if (method === "sendPhoto" || method === "sendMessage") return ok({ message_id: ++messageId });
  const lang = String(p.language_code ?? "");
  const scope = `${(p.scope as { type?: string } | undefined)?.type ?? ""}:${lang}`;
  if (method === "setMyCommands") commandsSet[scope] = p.commands;
  if (method === "getMyCommands") return ok(commandsSet[scope] ?? []);
  if (method === "setMyDescription") about[lang] = String(p.description);
  if (method === "getMyDescription") return ok({ description: about[lang] ?? "" });
  if (method === "setMyShortDescription") shortAbout[lang] = String(p.short_description);
  if (method === "getMyShortDescription") return ok({ short_description: shortAbout[lang] ?? "" });
  return ok(true);
}) as typeof fetch;

// ---- the list of updates in memory ----
const updates = new Set<number>();
const memory: TelegramStore = {
  async firstSight(id) {
    if (updates.has(id)) return false;
    updates.add(id);
    return true;
  },
  async cleanUp() {},
};
telegramStoreHooks.store = memory;

// ---- the stand-in for the account server: one member, one code ----
let doorLog: { user: string }[] = [];
let used = false;
let download: string | null = "https://example.test/jose";
let answer: "code" | "blocked" | "closed" | "error" = "code";
const codes = new Map<string, string>();
const door: BotTelegram = {
  async freeCode(member): Promise<FreeCode> {
    doorLog.push(member);
    if (answer === "error") throw new Error(`server broke for ${member.user}`);
    if (answer !== "code") return { result: answer };
    const code = codes.get(member.user) ?? `JOSE-TEST-CODE-${String(codes.size + 1).padStart(4, "0")}`;
    codes.set(member.user, code);
    return { result: "code", code, used, download };
  },
};
telegramAkunHooks.door = door;

// ---- helpers ----
let updateId = 1000;
const person = (id: number, lang = "id", name = "Budi") => ({ id, first_name: name, language_code: lang });
const privateText = (id: number, text: string, lang = "id"): TgUpdate => ({ update_id: ++updateId, message: { message_id: ++messageId, chat: { id, type: "private" }, from: person(id, lang), text } });
const press = (id: number, data: string, message: { photo?: boolean; type?: "private" | "supergroup"; lang?: string } = {}): TgUpdate => ({
  update_id: ++updateId,
  callback_query: {
    id: `cb${updateId}`,
    from: person(id, message.lang),
    data,
    message: { message_id: 1, chat: { id: message.type === "supergroup" ? -100 : id, type: message.type ?? "private" }, ...(message.photo === false ? {} : { photo: [{}] }) },
  },
});
const inGroup = (text: string, from = 77, extra: Record<string, unknown> = {}, chat = -100): TgUpdate => ({
  update_id: ++updateId,
  message: { message_id: ++messageId, chat: { id: chat, type: "supergroup", username: "josebyjompt" }, from: person(from), text, ...extra },
});
const reset = () => {
  tgCalls = [];
  doorLog = [];
};
const did = (method: string) => tgCalls.filter((c) => c.method === method);
type Button = { text: string; callback_data?: string; url?: string; style?: string; copy_text?: { text: string } };
const buttons = (c: TgCall | undefined): Button[] => ((c?.p.reply_markup as { inline_keyboard?: Button[][] } | undefined)?.inline_keyboard ?? []).flat();
const labels = (c: TgCall | undefined) => buttons(c).map((b) => b.text).join("|");
const sent = () => tgCalls.filter((c) => c.method === "sendMessage" || c.method === "sendPhoto");
const said = (c: TgCall | undefined) => String(c?.p.text ?? c?.p.caption ?? "");
// Words of the shop that was. None may be left anywhere a person can read.
const SALES = /\b(beli|bayar|buy|pay|paid|harga|price|langganan|subscription|saldo|wallet|QR|top ?up)\b|Rp ?\d/i;
const everythingSaid: string[] = [];
const keep = () => everythingSaid.push(...sent().flatMap((c) => [said(c), labels(c)]), ...did("editMessageMedia").map((c) => JSON.stringify(c.p)));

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
  await handleUpdate(privateText(11, "/start"));
  const start = did("sendPhoto")[0];
  check(
    "private /start shows the banner, that JoSe is free for members, and the button for the code; no code is asked for yet",
    start?.p.photo === "https://jompt.my.id/jose/menu/home-id.jpg?v=3" &&
      said(start).includes("JoSe gratis untuk anggota Jompt.") &&
      said(start).includes("Cuma kamu yang bisa melihatnya.") &&
      said(start).includes("tidak terkait dengan Meta atau Muse") &&
      labels(start) === "🎁 Dapatkan JoSe gratis|🛍 Tentang JoSe|👤 Profil|👥 Grup Jompt|🌐 English" &&
      buttons(start)[0].callback_data === "code:id" &&
      doorLog.length === 0 &&
      did("getChatMember").length === 0,
    start,
  );
  keep();
  reset();
  await handleUpdate(press(11, "go:en:home"));
  const english = did("editMessageMedia")[0];
  check("the language button changes the same message to English", JSON.stringify(english?.p.media).includes("JoSe is free for Jompt members.") && JSON.stringify(english?.p.media).includes("home-en.jpg") && sent().length === 0, english);
  keep();
  for (const [lang, command] of [["id", "/products"], ["en", "/products"], ["id", "/profile"], ["en", "/profile"]]) {
    reset();
    await handleUpdate(privateText(11, command, lang));
    const page = did("sendPhoto")[0];
    check(
      `${command} (${lang}): its own banner, the code button and the way back`,
      String(page?.p.photo).includes(`${command.slice(1)}-${lang}.jpg`) && buttons(page).some((b) => b.callback_data === `code:${lang}`) && buttons(page).some((b) => b.callback_data === `go:${lang}:home`) && doorLog.length === 0 && said(page).length <= 1024,
      page,
    );
    keep();
  }
  for (const old of ["go:id:wallet", "go:id:history", "open:id:wallet"]) {
    reset();
    await handleUpdate(press(11, old));
    check(`an old button for a screen that is gone (${old}) shows the first screen`, JSON.stringify(tgCalls).includes("home-id.jpg") && doorLog.length === 0, tgCalls);
  }

  // ---- the code ----
  const gotCode = (c: TgCall | undefined, code: string) => c?.method === "sendPhoto" && said(c).includes(`<code>${code}</code>`);
  reset();
  await handleUpdate(privateText(21, "/start jose"));
  const first = did("sendPhoto")[0];
  const code = codes.get("21")!;
  check(
    "the group's link (/start jose): membership of the group is checked, then freeCode with the person's id, and the code arrives in the private chat",
    did("getChatMember")[0]?.p.chat_id === "@josebyjompt" && did("getChatMember")[0].p.user_id === 21 && tgCalls.findIndex((c) => c.method === "getChatMember") === 0 && JSON.stringify(doorLog) === '[{"user":"21"}]' && gotCode(first, code) && first.p.chat_id === 21,
    tgCalls,
  );
  check(
    "the code message: the three steps, one code per person and laptop, the banner, download and copy buttons",
    said(first).includes("Ini kode JoSe kamu:") &&
      said(first).includes("1. Unduh JoSe, lalu pasang.") &&
      said(first).includes("<b>Punya kode, atau lupa kata sandi?</b>") &&
      said(first).includes("Tidak ada masa habisnya.") &&
      String(first.p.photo).includes("recover-id.jpg") &&
      said(first).length <= 1024 &&
      buttons(first)[0].url === "https://example.test/jose" &&
      buttons(first)[1].copy_text?.text === code &&
      buttons(first)[2].callback_data === "open:id:home",
    first,
  );
  keep();
  for (const again of [privateText(21, "/recover"), press(21, "code:id"), privateText(21, "/jose"), press(21, "buy:id:n"), press(21, "go:id:recover"), press(21, "send:id:ordABC"), privateText(21, "/start beli")]) {
    reset();
    await handleUpdate(again);
    const how = again.message?.text ?? again.callback_query?.data;
    check(`asked again (${how}): the same code`, gotCode(did("sendPhoto")[0], code) && doorLog.length === 1, tgCalls);
  }
  reset();
  await handleUpdate(press(22, "code:en", { lang: "en" }));
  check("in English: the English steps and buttons, and another person gets another code", said(did("sendPhoto")[0]).includes("Here is your JoSe code:") && said(did("sendPhoto")[0]).includes("<b>Have a code, or forgot your password?</b>") && codes.get("22") !== code && buttons(did("sendPhoto")[0])[0].text === "⬇️ Download JoSe", tgCalls);
  keep();

  for (const [status, extra, may] of [["creator", {}, true], ["administrator", {}, true], ["member", {}, true], ["restricted", { is_member: true }, true], ["restricted", { is_member: false }, false], ["left", {}, false], ["kicked", {}, false]] as const) {
    members["23"] = { status, ...extra };
    reset();
    await handleUpdate(press(23, "code:id"));
    const out = sent()[0];
    check(
      `${status}${"is_member" in extra ? ` (is_member ${extra.is_member})` : ""}: ${may ? "gets the code" : "no freeCode call, asked to join"}`,
      may ? gotCode(out, codes.get("23")!) : doorLog.length === 0 && said(out).includes("Gabung dulu, lalu tekan") && buttons(out)[0].url === "https://t.me/josebyjompt" && buttons(out)[1].callback_data === "code:id" && !said(out).includes("JOSE-"),
      tgCalls,
    );
    keep();
  }
  members["24"] = { status: "left" };
  reset();
  await handleUpdate(press(24, "code:en"));
  check("not a member, in English: join, then press I joined", said(sent()[0]).includes("The code is for members of the Jompt group.") && labels(sent()[0]) === "👥 Join the group|✅ I joined", sent()[0]);
  keep();
  delete members["24"];
  reset();
  await handleUpdate(press(24, "code:en"));
  check("after joining, I joined gives the code", gotCode(did("sendPhoto")[0], codes.get("24")!), tgCalls);

  tgFail = (method) => (method === "getChatMember" ? { code: 400, description: "Bad Request: chat not found" } : null);
  reset();
  await handleUpdate(press(25, "code:id"));
  check("the membership check fails: no code, try again", doorLog.length === 0 && said(sent()[0]).includes("Belum bisa sekarang. Coba lagi sebentar lagi.") && buttons(sent()[0])[0].callback_data === "code:id", tgCalls);
  keep();
  tgFail = (method) => (method === "getChatMember" ? { code: 400, description: "Bad Request: user not found" } : null);
  reset();
  await handleUpdate(press(25, "code:id"));
  check("somebody the group never saw is asked to join", doorLog.length === 0 && said(sent()[0]).includes("Gabung dulu"), tgCalls);
  tgFail = () => null;
  delete env.TELEGRAM_GROUP;
  reset();
  await handleUpdate(press(25, "code:id"));
  check("without a group to check against, no code", doorLog.length === 0 && said(sent()[0]).includes("Belum bisa sekarang"), tgCalls);
  env.TELEGRAM_GROUP = "josebyjompt";

  used = true;
  reset();
  await handleUpdate(press(21, "code:id"));
  check("a used code is still shown, with the line for a forgotten password", said(sent()[0]).includes("Kode ini sudah kamu pakai. Lupa kata sandi?") && said(sent()[0]).includes(`<code>${code}</code>`) && !said(sent()[0]).includes("Ini kode JoSe kamu:"), sent()[0]);
  keep();
  used = false;
  download = null;
  reset();
  await handleUpdate(press(21, "code:id"));
  check("no download link: no download button, and where to look", labels(sent()[0]) === "📋 Salin kode|🐾 Menu" && said(sent()[0]).includes("diumumkan di grup Jompt"), sent()[0]);
  keep();
  download = "http://unsafe.test";
  reset();
  await handleUpdate(press(21, "code:id"));
  check("a link that is not https is not put on a button", !buttons(sent()[0]).some((b) => b.url), sent()[0]);
  download = "https://example.test/jose";
  answer = "blocked";
  reset();
  await handleUpdate(press(21, "code:id"));
  check("an account switched off: says so, no code", said(sent()[0]) === "😿 Akun JoSe kamu dimatikan. Tanya admin di grup.", sent()[0]);
  keep();
  for (const kind of ["error", "closed"] as const) {
    answer = kind;
    reset();
    await handleUpdate(press(21, "code:en", { lang: "en" }));
    check(`the server answers ${kind}: try again, and no code is made up`, said(sent()[0]) === "😿 Not possible right now. Try again in a moment." && buttons(sent()[0])[0].callback_data === "code:en", sent()[0]);
    keep();
  }
  answer = "code";
  telegramAkunHooks.door = null;
  reset();
  await handleUpdate(press(21, "code:id"));
  check("without the door: try again", said(sent()[0]).includes("Belum bisa sekarang"), sent()[0]);
  telegramAkunHooks.door = door;
  tgFail = (method) => (method === "sendPhoto" ? { code: 400, description: "Bad Request: wrong file" } : null);
  reset();
  await handleUpdate(press(21, "code:id"));
  check("the picture cannot be sent: the code goes as text", did("sendMessage")[0] !== undefined && said(did("sendMessage")[0]).includes(`<code>${code}</code>`), tgCalls);
  tgFail = () => null;

  // ---- buttons of the shop that was ----
  for (const old of ["pay:id:n:abc", "top:id:60", "qr:id:n:ordABC", "paid:id:n:ordABC", "lang:en"]) {
    reset();
    await handleUpdate(press(31, old));
    check(`an old shop button (${old}) shows the first screen, and asks the server nothing`, did("sendPhoto").length === 1 && String(did("sendPhoto")[0].p.photo).includes("home-") && doorLog.length === 0 && did("answerCallbackQuery").length === 1, tgCalls);
    keep();
  }

  // ---- the group ----
  let group = 0;
  for (const text of ["/jose", "/beli", "/start", "/jose@JoSeTestBot"]) {
    reset();
    await handleUpdate(inGroup(text, 77, {}, -100 - ++group));
    const out = sent()[0];
    check(`group ${text}: one button to the private chat, never a code`, sent().length === 1 && buttons(out).length === 1 && buttons(out)[0].url === "https://t.me/JoSeTestBot?start=jose" && doorLog.length === 0 && !said(out).includes("JOSE-"), tgCalls);
    keep();
  }
  reset();
  await handleUpdate(inGroup("/jose@OtherBot"));
  await handleUpdate(inGroup("halo semua, gimana JoSe?"));
  await handleUpdate(press(55, "code:id", { type: "supergroup" }));
  check("group: other bots' commands, talk and pressed buttons get nothing", sent().length === 0 && doorLog.length === 0 && did("answerCallbackQuery").length === 1);
  reset();
  printed.length = 0;
  await handleUpdate(inGroup("kode gw JOSE-7K2M-QX9P-4HTB nih", 78));
  await handleUpdate(inGroup("", 78, { text: undefined, caption: "jose-7k2m-qx9p-4htb", photo: [{}] }));
  check("group: a JoSe code is deleted, in text or caption, and not logged", did("deleteMessage").length === 2 && !printed.join().toUpperCase().includes("7K2M") && sent().length === 0, tgCalls);
  reset();
  await handleUpdate(inGroup("/pasang", 79));
  check("group /pasang by a member does nothing", sent().length === 0 && did("deleteMessage").length === 0);
  members["80"] = { status: "creator" };
  reset();
  await handleUpdate(inGroup("/pasang", 80));
  const pinned = sent()[0];
  check("group /pasang by an admin posts the message to pin, with the bot button and Discord", /Admin tidak pernah menghubungi duluan/.test(said(pinned)) && said(pinned).includes("https://discord.gg/") && buttons(pinned)[0].url === "https://t.me/JoSeTestBot?start=jose" && said(pinned).includes("JoSe is free for Jompt members."), pinned);
  keep();
  reset();
  await handleUpdate(inGroup("/pasang", 81, { sender_chat: { id: -100 } }));
  check("an anonymous admin may too", did("sendMessage").length === 1);

  // ---- setting up ----
  telegramAkunHooks.door = null;
  reset();
  check("without the door nothing is set up", (await setupTelegram()).state === "waiting" && tgCalls.length === 0);
  telegramAkunHooks.door = door;
  // What the bot holds since the shop: the price in its about texts, and the shop's commands.
  about[""] = "The official Jompt shop 🐾\nRp 20,000 per month. Pay by QR, the code arrives by itself.";
  about.id = "Toko resmi Jompt 🐾\nRp 20.000 per bulan. Bayar lewat QR, kodenya dikirim otomatis.";
  shortAbout.id = "Toko resmi Jompt: beli JoSe, bayar lewat QR, kode dikirim otomatis.";
  shortAbout[""] = "Ditulis pemilik lewat BotFather";
  commandsSet["all_private_chats:id"] = [{ command: "start", description: "Mulai" }, { command: "wallet", description: "Saldo" }];
  reset();
  const set = await setupTelegram();
  const call = did("setWebhook")[0];
  check("the webhook is set with its secret and only messages and button presses", set.state === "set" && call?.p.url === webhookUrl() && call.p.secret_token === (await webhookSecret()) && JSON.stringify(call.p.allowed_updates) === JSON.stringify(["message", "callback_query"]) && did("setMyCommands").length === 6);
  const names = (key: string) => (commandsSet[key] as { command: string }[]).map((c) => c.command).join();
  check("the menu holds four commands, no wallet or history, in both languages", names("all_private_chats:") === "start,products,profile,recover" && names("all_private_chats:id") === names("all_private_chats:") && names("all_group_chats:") === "jose", commandsSet);
  check("an about text that names the price is replaced, the default (English) and the Indonesian one", /Free for members/.test(about[""] ?? "") && /Gratis untuk anggota/.test(about.id) && about[""].length <= 512 && about.id.length <= 512, about);
  check("short texts: the price one is replaced, the owner's own stays", /gratis untuk anggota/.test(shortAbout.id) && shortAbout.id.length <= 120 && shortAbout[""] === "Ditulis pemilik lewat BotFather", shortAbout);
  everythingSaid.push(...Object.values(about), shortAbout.id, JSON.stringify(commandsSet));
  reset();
  check("and not again while it stands", (await setupTelegram()).state === "ok" && did("setWebhook").length === 0 && did("setMyCommands").length === 0 && did("setMyDescription").length === 0);
  webhook = { ...webhook, last_error_date: Math.floor(Date.now() / 1000) - 60, last_error_message: "Wrong response from the webhook: 403 Forbidden" };
  reset();
  check("but again when Telegram is being turned away", (await setupTelegram()).state === "set");

  // ---- a greeting for whoever joins ----
  const joins = (members: unknown[], username = "josebyjompt") => inGroup("", 90, { text: undefined, new_chat_members: members, chat: { id: -100, type: "supergroup", username } });
  reset();
  await handleUpdate(joins([{ id: 91, first_name: "Kai <b>", language_code: "en" }, { id: 92, first_name: "Nova" }, { id: 93, is_bot: true, first_name: "Robo" }]));
  const hello = sent()[0];
  check(
    "a join is greeted once, by name (escaped), in both languages, with the button to the private chat and no code; bots are not greeted",
    sent().length === 1 && said(hello).includes('<a href="tg://user?id=91">Kai &lt;b&gt;</a>') && said(hello).includes("Nova") && !said(hello).includes("Robo") && /selamat datang/.test(said(hello)) && /Welcome!/.test(said(hello)) && buttons(hello)[0].url === "https://t.me/JoSeTestBot?start=jose" && !said(hello).includes("JOSE-") && doorLog.length === 0,
    hello,
  );
  reset();
  await handleUpdate(joins([{ id: 94, is_bot: true, first_name: "Robo" }]));
  await handleUpdate(joins([{ id: 95, first_name: "Remi" }], "grouplain"));
  check("no greeting for a bot alone, or in another group", sent().length === 0, tgCalls);

  // ---- news to the group ----
  reset();
  const news = announcementBody("1.2.0", "- Agent bisa rapat", "- Agents can meet", "https://example.com/jose.exe");
  check("a new version is also told to the Telegram group", (await announceTelegram(news)) === "sent" && did("sendMessage")[0].p.chat_id === "@josebyjompt" && said(did("sendMessage")[0]).includes("<b>😸 Meong! JoSe 1.2.0 sudah tersedia</b>"), tgCalls);
  delete env.TELEGRAM_GROUP;
  check("without a group name it is skipped", (await announceTelegram(news)) === "skipped");
  env.TELEGRAM_GROUP = "josebyjompt";

  // ---- nothing of the shop is left ----
  const left = everythingSaid.filter((t) => SALES.test(t));
  check("no text, button or command speaks of buying or paying, in either language", everythingSaid.length > 40 && left.length === 0, left.slice(0, 3));
  check("no text says null or undefined", !everythingSaid.some((t) => /\bnull\b|undefined/.test(t)));

  // ---- the token stays out of logs and errors ----
  printed.length = 0;
  tgFail = () => "throw";
  const thrown = await tg("sendMessage", { chat_id: 1, text: "x" }).then(() => "", (e: Error) => `${e.message} ${e.stack}`);
  await handleUpdate(privateText(71, "/start"));
  await handleUpdate(press(71, "code:id"));
  tgFail = () => null;
  answer = "error";
  await handleUpdate(press(918273645, "code:id"));
  answer = "code";
  const everything = printed.join("\n");
  check("a network error never carries the token, in the error or the log", thrown.includes("no answer") && !thrown.includes(TOKEN) && everything.length > 0 && !everything.includes(TOKEN) && !everything.includes("secret-token"), { thrown, everything });
  check("no code and no member's id is written to the log", !/JOSE-[A-Z0-9]{4}-/.test(everything) && !everything.includes("918273645"), everything);

  process.stdout.write(failed ? `\n${failed} failed\n` : "\nAll passed\n");
  process.exit(failed ? 1 : 0);
}
void main();
