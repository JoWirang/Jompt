// Offline check of the Discord bot (lib/discord-bot/): request signatures, the slash command definitions,
// the answers to /prompt, /jompt and the guide buttons, the "new drop" notice, the AutoMod rules and the
// setup actions, with a fake Discord and an in-memory table. No network, no database, no token.
//   npm run discord-bot:check
import { generateKeyPairSync, sign } from "node:crypto";
import { existsSync } from "node:fs";
import { announceDrops, dropMessage, pickShown, type Candidate, type DropsDeps } from "../lib/discord-bot/drops";
import { commandDefinitions, handleInteraction, PANELS, panelMessage, type Interaction } from "../lib/discord-bot/commands";
import { accountAgeDays, isoWeek, issueDraft, issueText, isStaff, safeLink, worthAnIssue } from "../lib/discord-bot/community";
import { deferralOf, deferredAnswer, finishInteraction, isSearch } from "../lib/discord-bot/defer";
import { instagramLink } from "../lib/discord-bot/staff";
import type { Q } from "../lib/discord-bot/store";
import { welcomeText } from "../lib/discord-bot/welcome";
import { awardsFrom } from "../lib/discord-bot/jobs";
import { missingPermissions, slug as slugOf } from "../lib/discord-bot/provision";
import { ensureAutomod, ensureJoseRule, joseExempt, joseRuleBody, JOSE_BLOCK_NOTE, JOSE_RULE, ruleBody, ruleSpecs } from "../lib/discord-bot/automod";
import { announcementBody, bullets, joseHooks } from "../lib/discord-bot/jose";
import { answerFor, guessLang, JOSE_FAQ, looksLikeQuestion, matchJoseFaq } from "../lib/discord-bot/jose-faq";
import { commandsInSync, joseTick, snowflakeAt } from "../lib/discord-bot/jose-scan";
import { AUTOMOD_PATTERNS, automodPatterns, detectSecret, purchaseCodePattern } from "../lib/discord-bot/jose-secrets";
import { isJoseName } from "../lib/discord-bot/names";
import { DOWN_TITLE, justDown, resetAdminWatch, watchAdmin } from "../lib/discord-bot/jose-admin";
import { akunHooks, type BotDiscord, type PaidSale, type RoleChange } from "../lib/discord-bot/jose-akun";
import { roleSync } from "../lib/discord-bot/jose-roles";
import { ensureVerifyPanel, verifyPanel } from "../lib/discord-bot/jose-verify";
import { cannotRenewMessage, codeMessage, notEnoughMessage, offerMessage, paidCard, qrMessage, reminderMessage, renewedMessage, SHOP_TEXT, threadNote, topUpMessage, walletAsk, walletPaidMessage } from "../lib/discord-bot/jose-ui";
import type { Wallet } from "../lib/discord-bot/jose-wallet";
import { closeOpenQrs, deliverSales, PLACE_WAIT, remindSales } from "../lib/discord-bot/jose-deliver";
import { banner, menuMessage, SCREENS } from "../lib/discord-bot/jose-menu-ui";
import { orderHooks, type DcOrder } from "../lib/discord-bot/jose-orders";
import { runSetup } from "../lib/discord-bot/setup";
import { langOf, plain } from "../lib/discord-bot/text";
import { hexToBytes, sameSecret, verifyDiscordRequest } from "../lib/discord-bot/verify";

let failed = 0;
function check(name: string, ok: boolean, extra?: unknown) {
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok || extra === undefined ? "" : "  " + JSON.stringify(extra)}`);
  if (!ok) failed++;
}
const env = process.env as Record<string, string | undefined>;

// ---- fake Discord (global fetch) ----
interface Call {
  method: string;
  path: string;
  query: string;
  body: unknown;
  auth: string | null;
}
const calls: Call[] = [];
type Rule = { id: string; name: string; [k: string]: unknown };
let automodRules: Rule[] = [];
const OWNER = "100000000000000001";
// What the fake server holds: its channels, the messages in each, the commands it knows.
let guildChannels: { id: string; name: string; type: number }[] = [];
let channelMessages: Record<string, unknown[]> = {};
let knownCommands: unknown[] = [];
let guildCalls = 0;
let denyDelete = false;
let guildRoles: { id: string; name: string }[] = [];
// The shop: which channels keep their posts (threads and #pesanan-jose) and what fails.
const threads = new Set<string>(); // channels whose posts are kept and can be read back
const gone = new Set<string>(); // deleted threads
let nextThreads: string[] = [];
let posted = 0;
let writeFail: (path: string) => Response | null = () => null;
const THREAD = "600000000000000001";
// What the fake server answers to a role call (default: 204). Set per test.
let roleAnswer: (method: string, user: string) => Response = () => new Response(null, { status: 204 });
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json" } });
globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
  const url = new URL(String(input));
  const path = url.pathname.replace("/api/v10", "");
  const headers = new Headers(init.headers);
  // A message with a file comes as a form: its JSON part, plus the files' names.
  const form = init.body instanceof FormData ? init.body : null;
  const body = form ? { ...JSON.parse(String(form.get("payload_json"))), files: [...form.keys()].filter((k) => k !== "payload_json") } : init.body ? JSON.parse(String(init.body)) : undefined;
  calls.push({ method: init.method ?? "GET", path, query: url.search, body, auth: headers.get("authorization") });
  if (url.hostname === "cdn.discordapp.com") return new Response(new Uint8Array(100), { status: 200 });
  if (init.method === "POST" || init.method === "PUT") {
    const refused = writeFail(path);
    if (refused) return refused;
  }
  if (/^\/channels\/\d+\/threads$/.test(path) && init.method === "POST") {
    const id = nextThreads.shift() ?? THREAD;
    threads.add(id);
    return json({ id });
  }
  if (gone.has(path.split("/")[2]) && path.startsWith("/channels/")) return json({ message: "Unknown Channel", code: 10003 }, 404);
  if (/^\/channels\/\d+\/thread-members\/\d+$/.test(path)) return new Response(null, { status: 204 });
  if (init.method === "POST" && threads.has(path.split("/")[2]) && path.endsWith("/messages")) {
    const id = path.split("/")[2];
    const sent = body as { content?: string; embeds?: unknown[]; components?: unknown[] };
    const message = { id: String(BigInt("880000000000000000") + BigInt(++posted)), author: { bot: true }, content: sent.content, embeds: sent.embeds, components: sent.components };
    channelMessages[id] = [...(channelMessages[id] ?? []), message];
    return json({ id: message.id });
  }
  if (path.endsWith("/auto-moderation/rules") && (init.method ?? "GET") === "GET") return json(automodRules);
  if (path.endsWith("/auto-moderation/rules") && init.method === "POST") {
    const id = String(1000 + automodRules.length);
    automodRules.push({ id, ...(body as { name: string }) });
    return json({ id });
  }
  if (/\/auto-moderation\/rules\/\d+$/.test(path) && init.method === "PATCH") {
    const rule = automodRules.find((r) => path.endsWith(`/${r.id}`));
    if (rule) Object.assign(rule, body);
    return json({});
  }
  if (/\/applications\/\d+\/guilds\/\d+\/commands$/.test(path) && (init.method ?? "GET") === "GET") return json(knownCommands);
  if (path.endsWith("/commands") && init.method === "PUT") {
    knownCommands = body as unknown[];
    return json((body as { name: string }[]).map((c, i) => ({ id: String(i), name: c.name })));
  }
  if (/^\/guilds\/\d+\/roles$/.test(path) && (init.method ?? "GET") === "GET") return json(guildRoles);
  if (/^\/guilds\/\d+\/members\/\d+\/roles\/\d+$/.test(path)) return roleAnswer(init.method ?? "PUT", path.split("/")[4]);
  if (/^\/channels\/\d+\/messages\/\d+$/.test(path) && (init.method ?? "GET") === "GET") {
    const found = ((channelMessages[path.split("/")[2]] ?? []) as { id?: string }[]).find((m) => m.id === path.split("/")[4]);
    return found ? json(found) : json({ message: "Unknown Message", code: 10008 }, 404);
  }
  if (/^\/channels\/\d+\/messages\/\d+$/.test(path) && init.method === "PATCH") {
    const kept = (channelMessages[path.split("/")[2]] ?? []) as { id?: string }[];
    const target = kept.find((m) => m.id === path.split("/")[4]);
    if (target && threads.has(path.split("/")[2])) Object.assign(target, body);
    return json({ id: path.split("/")[4] });
  }
  if (/^\/channels\/\d+\/messages\/\d+$/.test(path) && init.method === "DELETE" && threads.has(path.split("/")[2]) && !denyDelete) {
    const channel = path.split("/")[2];
    channelMessages[channel] = ((channelMessages[channel] ?? []) as { id?: string }[]).filter((m) => m.id !== path.split("/")[4]);
    return new Response(null, { status: 204 });
  }
  if (path === "/users/@me/channels") return json({ id: "999000999000999000" });
  if (/^\/guilds\/\d+\/channels$/.test(path)) return json(guildChannels);
  if (/^\/channels\/\d+\/messages\/\d+$/.test(path) && init.method === "DELETE") return denyDelete ? json({ message: "Missing Permissions", code: 50013 }, 403) : new Response(null, { status: 204 });
  if (/\/channels\/\d+\/messages$/.test(path)) return (init.method ?? "GET") === "GET" ? json(channelMessages[path.split("/")[2]] ?? []) : json({ id: "42" });
  if (/^\/guilds\/\d+$/.test(path)) {
    guildCalls++;
    return json({ id: "1", owner_id: OWNER });
  }
  if (path === "/users/@me" || /^\/channels\/\d+$/.test(path)) return json({ id: "1" });
  return json({ message: "Unknown", code: 10000 }, 404);
}) as typeof fetch;

// The shop's order index, in memory.
let orderRows: DcOrder[] = [];
let born = Date.now() - 60_000;
orderHooks.index = {
  async opened(o) {
    const old = orderRows.find((r) => r.order === o.order);
    if (old) Object.assign(old, { thread: o.thread, kind: o.kind, amount: o.amount });
    else orderRows.push({ ...o, message: null, delivered: false, created: born++ });
  },
  async written(list) {
    for (const w of list) {
      const old = orderRows.find((r) => r.order === w.order);
      if (old) Object.assign(old, { thread: w.thread, kind: w.kind, message: w.message ?? old.message, delivered: true });
      else orderRows.push({ ...w, amount: null, delivered: true, created: born++ });
    }
  },
  async list(user, limit) {
    return orderRows.filter((r) => r.user === user).sort((a, b) => b.created - a.created).slice(0, limit).map((r) => ({ ...r }));
  },
  async openThreads(limit) {
    return [...new Set(orderRows.filter((r) => !r.delivered && r.thread).sort((a, b) => b.created - a.created).map((r) => r.thread!))].slice(0, limit);
  },
  async unplaced(o) {
    let row = orderRows.find((r) => r.order === o.order);
    if (!row) orderRows.push((row = { ...o, thread: null, amount: null, message: null, delivered: false, created: Date.now() }));
    return { thread: row.thread, since: row.created };
  },
};

const ID = "123456789012345678";
const member = { user: { id: ID } };
const cmd = (name: string, options: { name: string; value: unknown }[] = [], locale = "id"): Interaction => ({ type: 2, locale, member, data: { name, options } });
type Reply = { type: number; data?: { content?: string; embeds?: { title?: string; url?: string; image?: unknown; thumbnail?: unknown; description?: string }[]; components?: { components: { url?: string; label?: string; custom_id?: string }[] }[]; flags?: number; allowed_mentions?: { parse: string[] } } };

async function main() {
  // ---- signatures ----
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  const pub = publicKey.export({ format: "der", type: "spki" }).subarray(-32).toString("hex");
  const now = Date.now();
  const ts = String(Math.floor(now / 1000));
  const body = JSON.stringify({ type: 1 });
  const sig = sign(null, Buffer.from(ts + body), privateKey).toString("hex");
  check("hexToBytes rejects odd/non-hex", hexToBytes("abc") === null && hexToBytes("zz") === null && hexToBytes("0aff")?.length === 2);
  check("genuine signature accepted", await verifyDiscordRequest({ body, signature: sig, timestamp: ts }, pub, now));
  check("changed body refused", !(await verifyDiscordRequest({ body: body + " ", signature: sig, timestamp: ts }, pub, now)));
  check("changed timestamp refused", !(await verifyDiscordRequest({ body, signature: sig, timestamp: String(Number(ts) + 1) }, pub, now)));
  check("flipped signature refused", !(await verifyDiscordRequest({ body, signature: (sig[0] === "0" ? "1" : "0") + sig.slice(1), timestamp: ts }, pub, now)));
  check("missing headers refused", !(await verifyDiscordRequest({ body, signature: null, timestamp: ts }, pub, now)) && !(await verifyDiscordRequest({ body, signature: sig, timestamp: null }, pub, now)));
  check("wrong key refused", !(await verifyDiscordRequest({ body, signature: sig, timestamp: ts }, "00".repeat(32), now)));
  check("garbage key refused", !(await verifyDiscordRequest({ body, signature: sig, timestamp: ts }, "nothex", now)));
  check("short signature refused", !(await verifyDiscordRequest({ body, signature: sig.slice(2), timestamp: ts }, pub, now)));
  check("a genuine but old request is refused (replay)", !(await verifyDiscordRequest({ body, signature: sig, timestamp: ts }, pub, now + 10 * 60 * 1000)));
  check("sameSecret", sameSecret("abc", "abc") && !sameSecret("abc", "abd") && !sameSecret("abc", "abcd") && !sameSecret("", "") && !sameSecret(null, "x"));

  // ---- command definitions (Discord's limits) ----
  const defs = commandDefinitions();
  const nameOk = (n: string) => /^[-_'\p{L}\p{N}]{1,32}$/u.test(n) && n === n.toLowerCase();
  let defsOk = defs.length === 19;
  for (const c of defs as { name: string; description: string; description_localizations?: Record<string, string>; options?: { name: string; name_localizations?: Record<string, string>; description: string; choices?: unknown[] }[] }[]) {
    defsOk &&= nameOk(c.name) && c.description.length >= 1 && c.description.length <= 100;
    defsOk &&= Object.values(c.description_localizations ?? {}).every((d) => d.length >= 1 && d.length <= 100);
    for (const o of c.options ?? []) {
      defsOk &&= nameOk(o.name) && o.description.length <= 100 && (o.choices?.length ?? 0) <= 25;
      defsOk &&= Object.values(o.name_localizations ?? {}).every(nameOk);
    }
  }
  check("command definitions fit Discord's limits", defsOk);
  const prompt = defs[0] as { options: { name: string; choices?: { value: string }[] }[] };
  check("/prompt offers all 17 site types and 6 styles", prompt.options.find((o) => o.name === "type")?.choices?.length === 17 && prompt.options.find((o) => o.name === "style")?.choices?.length === 6);

  // ---- answers ----
  const pong = (await handleInteraction({ type: 1 })) as Reply;
  check("PING answers PONG", pong.type === 1);
  const r1 = (await handleInteraction(cmd("prompt", [{ name: "query", value: "dark restaurant" }], "en-US"))) as Reply;
  check("/prompt finds templates, in English for an English client", r1.type === 4 && /Found \*\*\d+\*\* templates for “dark restaurant”/.test(r1.data?.content ?? ""), r1.data?.content);
  check("/prompt gives 1-3 embeds with a link to the template page", (r1.data?.embeds?.length ?? 0) >= 1 && (r1.data?.embeds?.length ?? 0) <= 3 && r1.data!.embeds!.every((e) => /^https:\/\/jompt\.my\.id\/templates\/[\w%-]+$/.test(e.url ?? "")));
  check("/prompt shows every preview big", r1.data!.embeds!.every((e) => Boolean(e.image) && !e.thumbnail));
  check("/prompt has a link button to the full results", /^https:\/\/jompt\.my\.id\/templates\?/.test(r1.data?.components?.[0]?.components?.[0]?.url ?? ""));
  check("answers never ping anyone", r1.data?.allowed_mentions?.parse?.length === 0);
  const r2 = (await handleInteraction(cmd("prompt", [{ name: "query", value: "toko kopi minimalis" }]))) as Reply;
  check("/prompt understands Indonesian and answers in Indonesian", /Ketemu \*\*\d+\*\*/.test(r2.data?.content ?? ""), r2.data?.content);
  const r3 = (await handleInteraction(cmd("prompt", [{ name: "type", value: "Portfolio" }, { name: "style", value: "Minimal" }, { name: "private", value: true }]))) as Reply;
  check("type + style options work and private = ephemeral", r3.data?.flags === 64 && (r3.data?.embeds?.length ?? 0) > 0 && r3.data!.embeds!.every((e) => (e.description ?? "").includes("Portfolio")), r3.data?.content);
  const r4 = (await handleInteraction(cmd("prompt"))) as Reply;
  check("/prompt with nothing typed gives random live templates", (r4.data?.embeds?.length ?? 0) === 3 && r4.data?.flags === undefined, r4.data?.content);
  const r5 = (await handleInteraction(cmd("prompt", [{ name: "query", value: "zzzqqq xxyyzz" }]))) as Reply;
  check("no match: one helpful card, no templates", r5.data?.embeds?.length === 1 && !r5.data.embeds[0].url && /belum ada template yang cocok/.test(r5.data.embeds[0].description ?? ""), r5.data);
  const r6 = (await handleInteraction(cmd("prompt", [{ name: "query", value: "@everyone **bold** `x` <#123> [a](http://x)" }]))) as Reply;
  const echoed = /“([^”]*)”/.exec(`${r6.data?.content ?? ""} ${r6.data?.embeds?.[0]?.description ?? ""}`)?.[1];
  check("what the visitor typed is shown without markdown or mentions", echoed !== undefined && !/[@*`<>\[\]]/.test(echoed), echoed);
  check("plain() strips and shortens", plain("*a* _b_ @c `d`") === "a b c d" && plain("x".repeat(100)).length === 60);
  const r7 = (await handleInteraction(cmd("jompt"))) as Reply;
  check("/jompt is a private info card with the site link and the token bonus", r7.data?.flags === 64 && (r7.data?.embeds?.[0]?.description ?? "").includes("+3 token") && r7.data?.components?.[0]?.components?.[0]?.url === "https://jompt.my.id");
  for (const topic of ["token", "prompt", "rules"]) {
    const g = (await handleInteraction({ type: 3, locale: "id", member, data: { custom_id: `jompt:guide:${topic}` } })) as Reply;
    check(`guide button "${topic}" answers privately`, g.data?.flags === 64 && (g.data?.embeds?.[0]?.description?.length ?? 0) > 50);
  }
  const g2 = (await handleInteraction({ type: 3, locale: "en", member, data: { custom_id: "jompt:guide:token" } })) as Reply;
  check("guide text follows the client language", /Free Spec tokens/.test(g2.data?.embeds?.[0]?.title ?? ""));
  const guide = g2.data?.embeds?.[0]?.description ?? "";
  check("the token guide says +3 and does not promise a /claim command", /\+3/.test(guide) && !/\/claim/.test(guide));
  const bad = (await handleInteraction({ type: 3, locale: "id", member, data: { custom_id: "jompt:guide:../../x" } })) as Reply;
  check("unknown button ids are refused politely", bad.data?.flags === 64 && /belum kenal/.test(bad.data?.content ?? ""));
  const unk = (await handleInteraction(cmd("nope"))) as Reply;
  check("unknown command is refused politely", unk.data?.flags === 64);
  check("langOf", langOf("en-US") === "en" && langOf("en-GB") === "en" && langOf("id") === "id" && langOf("ja") === "id" && langOf(undefined) === "id");

  // ---- DM button needs the bot token ----
  calls.length = 0;
  env.DISCORD_BOT_TOKEN = "bot.token.value";
  const dm = (await handleInteraction({ type: 3, locale: "id", member, data: { custom_id: "jompt:dm" } })) as Reply;
  check("DM button opens a DM and writes in it", calls.map((c) => `${c.method} ${c.path}`).join(",") === "POST /users/@me/channels,POST /channels/999000999000999000/messages" && /sudah dikirim ke DM/.test(dm.data?.content ?? ""), calls);
  check("the bot token goes in the Authorization header only", calls.every((c) => c.auth === "Bot bot.token.value") && !JSON.stringify(calls.map((c) => c.body)).includes("bot.token.value"));
  delete env.DISCORD_BOT_TOKEN;
  const dm2 = (await handleInteraction({ type: 3, locale: "id", member, data: { custom_id: "jompt:dm" } })) as Reply;
  check("without a bot token the DM button shows the guide in the channel", /DM kamu tertutup/.test(dm2.data?.content ?? ""));
  const panel = panelMessage("id");
  const ids = (panel.components?.[0] as { components: { custom_id: string }[] }).components.map((c) => c.custom_id);
  check("the Start-here panel has five buttons the bot understands", ids.length === 5 && ids.every((i) => /^jompt:(guide:(token|prompt|rules)|dm|ref)$/.test(i)), ids);

  // ---- buttons and forms: nobody has to type a command ----
  const rows = (m: ReturnType<typeof PANELS.hub>) => (m.components as { components: { custom_id: string }[] }[]).flatMap((r) => r.components.map((c) => c.custom_id));
  const panelIds = [...rows(PANELS.hub()), ...rows(PANELS.request()), ...rows(PANELS.showcase()), ...rows(PANELS.bug())];
  check("every panel button has a known id", panelIds.length === 9 && panelIds.every((i) => /^jompt:(search|random|tokens|rank|request|bug|submit|guide:token)$/.test(i)), panelIds);
  for (const [button, modalId] of [["jompt:search", "jompt:m:search"], ["jompt:request", "jompt:m:request"], ["jompt:bug", "jompt:m:bug"], ["jompt:submit", "jompt:m:showcase"]]) {
    const m = (await handleInteraction({ type: 3, locale: "en", member, data: { custom_id: button } })) as { type: number; data: { custom_id: string; title: string; components: { components: { label: string }[] }[] } };
    check(`button ${button} opens a form within Discord's limits`, m.type === 9 && m.data.custom_id === modalId && m.data.title.length <= 45 && m.data.components.length <= 5 && m.data.components.every((r) => r.components[0].label.length <= 45), m);
  }
  const byForm = (await handleInteraction({ type: 5, locale: "en", member, data: { custom_id: "jompt:m:search", components: [{ components: [{ custom_id: "q", value: "dark restaurant" }] }] } })) as Reply;
  check("the search form answers privately with templates", byForm.data?.flags === 64 && (byForm.data?.embeds?.length ?? 0) > 0, byForm.data?.content);
  const surprise = (await handleInteraction({ type: 3, locale: "en", member, data: { custom_id: "jompt:random" } })) as Reply;
  check("Surprise me answers privately", surprise.data?.flags === 64 && surprise.data?.embeds?.length === 3);

  // ---- slow answers are deferred (Discord's 3 seconds) ----
  const live = { application_id: ID, token: "tok" };
  const d = (x: Interaction) => deferralOf({ ...live, member, ...x });
  check("database and Discord work is deferred", [d({ type: 2, data: { name: "token" } }), d({ type: 2, data: { name: "rank" } }), d({ type: 3, data: { custom_id: "jompt:tokens" } }), d({ type: 3, data: { custom_id: "jompt:claim:1" } }), d({ type: 5, data: { custom_id: "jompt:m:showcase" } })].every((x) => x?.type === 5 && x.ephemeral));
  check("a status button defers as an update of its message", d({ type: 3, data: { custom_id: "jompt:req:4:done" } })?.type === 6);
  check("forms and searches answer at once", [d({ type: 3, data: { custom_id: "jompt:search" } }), d({ type: 3, data: { custom_id: "jompt:random" } }), d({ type: 2, data: { name: "prompt" } }), d({ type: 5, data: { custom_id: "jompt:m:search" } }), d({ type: 1 })].every((x) => x === null));
  check("an event is public for an admin only", d({ type: 2, data: { name: "event" } }) === null && d({ type: 2, data: { name: "event" }, member: { user: { id: ID }, permissions: "32" } })?.ephemeral === false);
  check("the deferred answer is private when it should be", JSON.stringify(deferredAnswer({ type: 5, ephemeral: true })) === '{"type":5,"data":{"flags":64}}' && JSON.stringify(deferredAnswer({ type: 6, ephemeral: false })) === '{"type":6}');

  // ---- community rules ----
  check("staff: Manage Server, Moderate Members or the mod role", isStaff({ member: { permissions: "32" } }, null) && isStaff({ member: { permissions: String(BigInt(1) << BigInt(40)) } }, null) && isStaff({ member: { roles: ["5"], permissions: "0" } }, "5") && !isStaff({ member: { roles: ["6"], permissions: "1024" } }, "5"));
  check("account age comes from the Discord id", accountAgeDays("175928847299117063", Date.UTC(2016, 4, 7)) > 6 && accountAgeDays("175928847299117063", Date.UTC(2016, 4, 7)) < 8);
  check("ISO weeks", isoWeek(new Date(Date.UTC(2026, 11, 22))) === "2026-W52" && isoWeek(new Date(Date.UTC(2027, 0, 1))) === "2026-W53" && isoWeek(new Date(Date.UTC(2027, 0, 4))) === "2027-W01");
  check("showcase links must be https", safeLink("https://a.example.com/x") !== null && [safeLink("http://a.com"), safeLink("javascript:alert(1)"), safeLink("https://u:p@a.com"), safeLink("nope"), safeLink("https://localhost")].every((x) => x === null));
  const t0 = Date.UTC(2026, 11, 22, 12);
  const msg = (id: number, who: string, extra: object = {}) => ({ id: String(id), timestamp: new Date(t0 - 3600_000).toISOString(), author: { id: who }, ...extra });
  const awards = awardsFrom([...Array.from({ length: 9 }, (_, n) => msg(100 + n, "a")), msg(200, "bot", { author: { id: "bot", bot: true }, reactions: [{ count: 40, me: true }] }), msg(300, "old", { timestamp: new Date(t0 - 30 * 86_400_000).toISOString() })], new Map([["200", { id: "b", name: "B" }]]), t0);
  const sum = (who: string) => awards.filter((x) => x.discord_id === who).reduce((n, x) => n + x.points, 0);
  check("points: 5 messages a day, at most 10 reactions, none for old messages or bots", sum("a") === 5 && sum("b") === 20 && sum("old") === 0 && sum("bot") === 0 && new Set(awards.map((x) => x.ref)).size === awards.length, awards);
  check("channel names are matched without emoji", slugOf("👋・welcome") === "welcome" && slugOf("Lasagna Cat") === "lasagna-cat" && slugOf("🛋️Couch Guard") === "couch-guard");
  const role = (id: string, permissions: string) => ({ id, name: id, position: 0, permissions });
  check("setup says which permissions are missing", missingPermissions(["r"], [role("g", "1024"), role("r", "16")], "g").includes("Manage Roles") && !missingPermissions(["r"], [role("g", "1024"), role("r", "16")], "g").includes("Manage Channels") && missingPermissions(["r"], [role("g", "0"), role("r", "8")], "g").length === 0);

  check("short and repeated messages earn nothing when the text is readable", awardsFrom([msg(1, "a", { content: "ok" }), msg(2, "a", { content: "I built a coffee site" }), msg(3, "a", { content: "i built a coffee site" }), msg(4, "a", { content: "", attachments: [{}] })], new Map(), t0).reduce((n, x) => n + x.points, 0) === 2);
  check("/reel takes Instagram links only", instagramLink("https://www.instagram.com/reel/C8abcDEF12/?igsh=x") === "https://www.instagram.com/reel/C8abcDEF12/" && instagramLink("https://instagram.com/p/C8abcDEF12") !== null && [instagramLink("https://evil.com/reel/C8abcDEF12"), instagramLink("http://instagram.com/reel/C8abcDEF12"), instagramLink("https://instagram.com.evil.com/p/C8abcDEF12"), instagramLink("https://instagram.com/someone")].every((x) => x === null));
  const draft = issueDraft("@octocat broke #7 ~~~~ here", "~~~", "x");
  check("a bug report cannot mention people or break out of its block on GitHub", !draft.title.includes("@octocat") && !draft.title.includes("#7") && draft.body.split("~~~~").length === 3 && draft.title.length <= 100, draft);
  check("short or filler reports never become issues", ["test", "bug bug bug bug bug bug bug", "!!!!!!!!!!!!!!!!!!!!!!!!!", "😿😿😿😿😿😿😿😿😿😿😿😿"].every((x) => !worthAnIssue(x)) && worthAnIssue("Tombol copy tidak jalan di halaman template"));
  check("other capitals and punctuation are still the same report", issueText("Copy button BROKEN!!  on /templates") === issueText("copy button broken on templates"));
  check("welcome DM names the channels and the account page", /<#123>/.test(welcomeText(new Map([["channel:rules", "123"]]))) && /jompt\.my\.id\/account/.test(welcomeText(new Map())) && welcomeText(new Map()).length < 2000);
  check("searches are counted, other presses are not", isSearch({ type: 2, data: { name: "prompt" } }) && isSearch({ type: 3, data: { custom_id: "jompt:random" } }) && !isSearch({ type: 3, data: { custom_id: "jompt:tokens" } }));

  // ---- the new drop notice, with an in-memory table ----
  const table = new Set<string>();
  const sql = async (text: string, params: unknown[] = []) => {
    const arr = () => JSON.parse(String(params[0])) as string[];
    if (/^select count/.test(text)) return [{ n: table.size }];
    if (/^select slug/.test(text)) return [...table].map((slug) => ({ slug }));
    if (/from discord_config/.test(text)) return [];
    if (/^insert into discord_drops/.test(text)) {
      const added: { slug: string }[] = [];
      for (const s of arr()) if (!table.has(s)) (table.add(s), added.push({ slug: s }));
      return added;
    }
    if (/^delete from discord_drops/.test(text)) {
      for (const s of arr()) table.delete(s);
      return [];
    }
    throw new Error("unexpected SQL " + text);
  };
  const mk = (n: number, extra: Partial<Candidate> = {}): Candidate => ({ slug: `t-${n}`, title: `Template ${n}`, siteType: "Portfolio", style: "Dark", built: n % 2 === 0, img: n % 3 ? `/originals/t-${n}.webp` : null, host: `site${n}.com`, updatedAt: `2026-12-${String(10 + (n % 10)).padStart(2, "0")}`, ...extra });
  let catalog = Array.from({ length: 100 }, (_, i) => mk(i));
  const posts: { channel: string; body: ReturnType<typeof dropMessage> }[] = [];
  let refuse = false;
  const deps: DropsDeps = {
    q: sql as DropsDeps["q"],
    catalog: async () => catalog,
    post: async (_t, channel, body) => {
      if (refuse) throw new Error("Discord POST failed (403)");
      posts.push({ channel, body: body as ReturnType<typeof dropMessage> });
      return { id: "1" };
    },
  };
  delete env.DISCORD_BOT_TOKEN;
  delete env.DISCORD_DROPS_CHANNEL_ID;
  check("drops: nothing happens without the bot token", (await announceDrops(deps)).status === "skipped" && table.size === 0);
  env.DISCORD_BOT_TOKEN = "t.o.k";
  env.DISCORD_DROPS_LANG = "id";
  check("drops: nothing happens without the channel (not even the baseline)", (await announceDrops(deps)).status === "skipped" && table.size === 0);
  env.DISCORD_DROPS_CHANNEL_ID = "555666777888999000";
  check("drops: the first run only records what exists", (await announceDrops(deps)).status === "seeded" && table.size === 100 && posts.length === 0);
  check("drops: nothing new, nothing posted", (await announceDrops(deps)).status === "nothing-new" && posts.length === 0);
  catalog = [...catalog, mk(200), mk(201)];
  const p1 = await announceDrops(deps);
  check("drops: two new templates are announced once", p1.status === "posted" && posts.length === 1 && posts[0].channel === "555666777888999000" && /2 template baru/.test(posts[0].body.content), p1);
  check("drops: and not again", (await announceDrops(deps)).status === "nothing-new" && posts.length === 1);
  catalog = [...catalog, ...Array.from({ length: 500 }, (_, i) => mk(1000 + i))];
  refuse = true;
  const f = await announceDrops(deps);
  check("drops: when Discord refuses the batch is released, not lost", f.status === "failed" && table.size === 102, { f, size: table.size });
  refuse = false;
  const p2 = await announceDrops(deps);
  const m2 = posts[1].body;
  check("drops: the retry announces all 500 in ONE message with 8 previews", p2.status === "posted" && posts.length === 2 && m2.embeds.length === 8 && /500 template baru/.test(m2.content) && /492 lainnya/.test(m2.content), p2);
  const total = m2.embeds.reduce((n, e) => n + (e.title?.length ?? 0) + (e.description?.length ?? 0), 0);
  check("drops: the message fits Discord's limits", m2.content.length <= 2000 && m2.embeds.length <= 10 && total < 6000 && m2.embeds.every((e) => (e.title?.length ?? 0) <= 256));
  check("drops: previews with a picture come first", m2.embeds[0].image !== undefined && m2.embeds.every((e) => /^https:\/\/jompt\.my\.id\/templates\//.test(e.url ?? "")));
  check("drops: pickShown prefers pictures, then live previews, then newest", pickShown([mk(3), mk(4), mk(5)], 3)[0].slug === "t-4");
  catalog = [...catalog, mk(2000)];
  const [a, b] = await Promise.all([announceDrops(deps), announceDrops(deps)]);
  check("drops: two overlapping runs announce once", [a.status, b.status].sort().join() === "nothing-new,posted" && posts.length === 3, [a, b]);
  catalog = [];
  check("drops: an empty catalog is never treated as news", (await announceDrops(deps)).status === "skipped");

  // ---- AutoMod ----
  const specs = ruleSpecs("https://discord.gg/FdHb5FUyaN");
  check("automod: four rules, all named Jompt: …", specs.length === 4 && specs.every((s) => s.name.startsWith("Jompt: ")));
  const links = specs.find((s) => /links/.test(s.name))!.trigger_metadata as { keyword_filter: string[]; regex_patterns: string[]; allow_list: string[] };
  check("automod: Discord's limits (10 patterns of 260, 60-char keywords, allow list)", links.regex_patterns.length <= 10 && links.regex_patterns.every((r) => r.length <= 260) && links.keyword_filter.every((k) => k.length <= 60) && links.allow_list.includes("*discord.gg/FdHb5FUyaN*"));
  const re = links.regex_patterns.map((p) => new RegExp(p.replace(/^\(\?i\)/, ""), "i"));
  const hit = (t: string) => re.some((r) => r.test(t));
  check("automod: scam and shortener patterns catch the usual bait", ["Free Nitro here", "nitro  giveaway!", "claim steam gift", "https://bit.ly/3abc", "go to dlscord.gift now", "t.ly/xyz"].every(hit));
  check("automod: and leave normal talk and the real Discord alone", !["i love this template", "https://discord.com/channels/1/2", "https://jompt.my.id/templates/x", "orbit.ly is not a link", "free trial of figma"].some(hit));
  check("automod: no rule needs the Moderate Members permission (no timeout action)", specs.every((sp) => !JSON.stringify(ruleBody(sp, null, true).actions).includes("duration_seconds")));
  check("automod: a timeout can still be switched on per rule", JSON.stringify(ruleBody({ ...specs[1], timeoutSeconds: 300 }, null, true).actions).includes('"duration_seconds":300'));
  const withLog = ruleBody(specs[0], "777888999000111222", true);
  check("automod: alerts go to the mod-log channel only when one is set", withLog.actions.length === 2 && ruleBody(specs[0], null, true).actions.length === 1);
  check("automod: block message fits 150 characters", ((ruleBody(specs[0], null, true).actions[0] as { metadata: { custom_message: string } }).metadata.custom_message.length) <= 150);
  env.DISCORD_CLIENT_ID = "111222333444555666";
  env.DISCORD_GUILD_ID = "111222333444555777";
  env.DISCORD_BOT_TOKEN = "t.o.k";
  const cfg = { token: "t.o.k", applicationId: "111222333444555666", guildId: "111222333444555777" };
  calls.length = 0;
  automodRules = [{ id: "1", name: "Someone else's rule" }];
  const first = await ensureAutomod(cfg, "https://discord.gg/FdHb5FUyaN", null);
  check("automod: first run creates the four rules and leaves other rules alone", first.every((r) => r.result === "created") && calls.filter((c) => c.method === "POST").length === 4 && !calls.some((c) => c.method === "PATCH" || c.method === "DELETE"), first);
  calls.length = 0;
  const second = await ensureAutomod(cfg, "https://discord.gg/FdHb5FUyaN", null);
  check("automod: second run updates them in place (no duplicates)", second.every((r) => r.result === "updated") && calls.filter((c) => c.method === "POST").length === 0 && calls.filter((c) => c.method === "PATCH").length === 4 && !JSON.stringify(calls.map((c) => c.body)).includes("trigger_type"), second);

  // ---- setup actions ----
  calls.length = 0;
  const s1 = (await runSetup({ actions: ["commands"] })) as { commands: string[] };
  check("setup: registers the nineteen commands for the server (the shop menu, and the JoSe commands also under their English names)", JSON.stringify(s1.commands) === '["prompt","jompt","token","rank","event","stats","reel","rilis","tanya","start","products","wallet","profile","history","recover","sambung","connect","ask","release"]' && calls[0].path === "/applications/111222333444555666/guilds/111222333444555777/commands");
  calls.length = 0;
  const s2 = (await runSetup({ actions: ["panel"] })) as { panel: string };
  check("setup: the panel is never posted without a channel id", /skipped/.test(s2.panel) && calls.length === 0);
  const s3 = (await runSetup({ actions: ["panel"], channelId: "444555666777888999", dryRun: true })) as { panel: { wouldPostIn: string } };
  check("setup: dry run posts nothing", s3.panel.wouldPostIn === "444555666777888999" && calls.length === 0);
  const s4 = (await runSetup({ actions: ["panel"], channelId: "444555666777888999" })) as { panel: { posted: string } };
  check("setup: the panel is posted when a channel is named", s4.panel.posted === "42" && calls[0].path === "/channels/444555666777888999/messages");
  const s5 = (await runSetup({ actions: ["check"] })) as { check: { botToken: string; botInServer: string; settings: Record<string, unknown> } };
  check("setup: check reports yes/no only, never a value", s5.check.botToken === "ok" && s5.check.botInServer === "ok" && Object.values(s5.check.settings).every((v) => typeof v === "boolean"));
  check("setup: unknown actions are refused", "error" in (await runSetup({ actions: ["delete-everything"] })));
  delete env.DISCORD_BOT_TOKEN;
  const s6 = (await runSetup({ actions: ["automod"] })) as { automod: string };
  check("setup: without the bot token nothing is attempted", /skipped/.test(s6.automod));


  // ================= JoSe buyer area =================
  env.DISCORD_BOT_TOKEN = "t.o.k";
  type Any = { type: number; data?: { content?: string; flags?: number; custom_id?: string; title?: string; embeds?: { title?: string; description?: string; footer?: { text?: string } }[]; components?: { components: { custom_id?: string; label?: string; required?: boolean }[] }[]; allowed_mentions?: { parse: string[]; users?: string[]; replied_user?: boolean } } };

  // ---- the FAQ ----
  const faqCases: [string, string | null][] = [
    ["Berapa harganya?", "price"], ["apa itu JoSe", "what"], ["gimana kalau lupa kata sandi?", "forgot"], ["langganan saya habis gimana?", "lapse"],
    ["bisa dipakai di 2 laptop?", "laptop"], ["where can I download the new version?", "updates"], ["how much is it", "price"], ["what happens if I stop paying", "lapse"],
    ["admin minta password saya, boleh?", "warning"], ["how do I ask for help", "help"], ["telat bayar gimana?", "lapse"], ["pakai akun apa?", "account"],
    ["I forgot my password", "forgot"], ["di mana link unduh versi baru?", "updates"],
    ["halo semua", null], ["JoSe crash waktu dibuka, kenapa ya?", null], ["berapa harga dan kalau langganan habis gimana?", null], ["kapan JoSe ada versi Mac?", null], ["", null],
  ];
  const faqWrong = faqCases.filter(([q, id]) => (matchJoseFaq(q)?.entry.id ?? null) !== id).map(([q]) => q);
  check("FAQ: the right entry for each question, and none (so: ask the owner) when unsure or when it is two questions", faqWrong.length === 0, faqWrong);
  check("FAQ: every answer is the FAQ text, fits a message, and names none of the owner's agents", JOSE_FAQ.every((e) => e.id_text.length < 1000 && e.en_text.length < 1000 && !/\b(Moy|Agot|Tole|Mocca)\b/.test(e.id_text + e.en_text)) && JOSE_FAQ.length === 9);
  check("FAQ: the price answer says Rp 20.000 in Indonesian and Rp 20,000 in English", /Rp 20\.000/.test(answerFor(JOSE_FAQ[1], "id")) && /Rp 20,000/.test(answerFor(JOSE_FAQ[1], "en")));
  const upd = JOSE_FAQ.find((e) => e.id === "updates")!;
  check("FAQ: channel names become mentions when the id is known", answerFor(upd, "id", { pengumuman: "123" }).includes("<#123>") && answerFor(upd, "id").includes("#jose-pengumuman") && !/[{}]/.test(answerFor(upd, "en")));
  check("FAQ: language guess", guessLang("Berapa harganya?") === "id" && guessLang("how much is it?") === "en" && guessLang("jose", "en") === "en");
  check("FAQ: what counts as a question", looksLikeQuestion("Berapa harganya") && looksLikeQuestion("is it ok?") && looksLikeQuestion("mau tanya soal laptop") && !looksLikeQuestion("halo semua") && !looksLikeQuestion("ok") && !looksLikeQuestion("x".repeat(600) + "?"));
  check("announcement: dashes, stars and bullets all become bullets, blank lines go", bullets("- a\n* b\n\n• c\nd") === "• a\n• b\n• c\n• d");

  // ---- passwords and purchase codes ----
  const secrets = ["password: Abc12345", "pw = hunter2!", "kata sandi saya: Kucing123", "my password is Abc12345", "password saya adalah Abc123!", "pw: kucingku", "kode pembelian saya: AB12CD34", "purchase code is JOSE12345", "JOSE-AB12-CD34-EF56", "sk-abcdefghijklmnopqrstuvwxyz123", "user@mail.com:Secret123", "kode pembelian: 123456", "PASSWORD:Xyz9", "JOSE-7K2M-QX9P-4HTB", "kode gw jose-7k2m-qx9p-4htb nih", "JOSE-ABCD-EFGH-JKMN"];
  const fine = ["saya lupa password", "I forgot my password", "password: bagaimana cara reset?", "kata sandi saya hilang", "kode pembelian saya hilang 2 hari", "lupa kata sandi, gimana?", "the password is wrong?", "Meeting at 2026-12-22", "call 0812-3456-7890", "WIN-10-X64", "versi 1.2.3 sudah keluar", "pw: lupa", "kode pembelian dikirim lewat email", "Berapa harganya?", "D92Z-BSWJ", "/sambung kode:D92Z-BSWJ", "JOSE-ABCD-EFGH-IJKL"];
  check("secrets: passwords, purchase codes, keys and logins are found", secrets.every((t) => detectSecret(t, null) !== null), secrets.filter((t) => detectSecret(t, null) === null));
  check("secrets: talk about passwords is left alone", fine.every((t) => detectSecret(t, null) === null), fine.filter((t) => detectSecret(t, null) !== null));
  check("secrets: the kinds", detectSecret("password: Abc12345", null) === "password" && detectSecret("kode pembelian: 123456", null) === "purchase-code" && detectSecret("sk-abcdefghijklmnopqrstuvwxyz123", null) === "token" && detectSecret("user@mail.com:Secret123", null) === "login");
  const ownCode = purchaseCodePattern("JOSE-\\d{6}");
  check("secrets: the owner's own purchase-code pattern is used, and an unsafe or broken one is ignored", detectSecret("kode gw JOSE-123456 nih", ownCode) === "purchase-code" && detectSecret("kode gw JOSE-123456 nih", null) === null && purchaseCodePattern("(?=x)") === null && purchaseCodePattern("(") === null && purchaseCodePattern("(a+)+") === null && purchaseCodePattern("") === null && purchaseCodePattern("x".repeat(300)) === null);
  const rust = (p: string) => new RegExp(p.replace(/^\(\?i\)/, ""), p.startsWith("(?i)") ? "i" : "");
  const ruleRe = AUTOMOD_PATTERNS.map(rust);
  const blocked = (t: string) => ruleRe.some((r) => r.test(t));
  check("AutoMod patterns: within Discord's limits (10 patterns, 260 characters, no look-around or back-references)", automodPatterns(ownCode).length === 10 && AUTOMOD_PATTERNS.length === 9 && automodPatterns(ownCode).every((p) => p.length <= 260 && !/\(\?[=!<]|\\[1-9]/.test(p)));
  check("AutoMod patterns: block assignments like 'password: Abc123', and leave questions and chat alone", ["password: Abc12345", "pw = hunter2!", "my password is Abc12345", "kode pembelian: AB12CD34", "user@mail.com:Secret123", "sk-abcdefghijklmnopqrstuvwxyz123", "ghp_abcdefghijklmnopqrstuvwxyz0123456789", "JOSE-7K2M-QX9P-4HTB", "jose-7k2m-qx9p-4htb"].every(blocked) && !["lupa password", "password: bagaimana", "kode pembelian saya hilang 2 hari", "halo semua", "Berapa harganya?", "D92Z-BSWJ", "JOSE-ABCD-EFGH-IJKL"].some(blocked));

  // ---- AutoMod rule for the JoSe channels ----
  const CH = { cat: "400000000000000001", start: "400000000000000006", news: "400000000000000005", qa: "400000000000000002", ideas: "400000000000000003", chat: "400000000000000004", general: "400000000000000007", modlog: "400000000000000008", voice: "400000000000000009" };
  guildChannels = [
    { id: CH.cat, name: "JOSE - KOMUNITAS", type: 4 },
    { id: CH.start, name: "📌・jose-mulai-di-sini", type: 0 },
    { id: CH.news, name: "📣・jose-pengumuman", type: 0 },
    { id: CH.qa, name: "❓・jose-tanya-jawab", type: 0 },
    { id: CH.ideas, name: "💡・jose-saran", type: 0 },
    { id: CH.chat, name: "💬・jose-ngobrol", type: 0 },
    { id: CH.general, name: "💬・general", type: 0 },
    { id: CH.modlog, name: "🛡️・mod-log", type: 0 },
    { id: CH.voice, name: "Lounge", type: 2 },
  ];
  const exempt = joseExempt(guildChannels);
  check("JoSe rule: every channel except the JoSe ones is exempt (no categories)", JSON.stringify(exempt) === JSON.stringify([CH.general, CH.modlog, CH.voice].sort()) && isJoseName("📣・jose-pengumuman") && !isJoseName("general") && !isJoseName("Josephine"), exempt);
  check("JoSe rule: Discord allows 50 exempt channels at most", joseExempt(Array.from({ length: 80 }, (_, n) => ({ id: String(500000000000000000 + n), name: `c${n}`, type: 0 }))).length === 50);
  automodRules = [];
  calls.length = 0;
  const j1 = await ensureJoseRule(cfg, exempt);
  const jb = calls.find((c) => c.method === "POST")?.body as ReturnType<typeof joseRuleBody>;
  check("JoSe rule: created once, as a keyword rule that only blocks (an alert would copy the secret into the mod-log)", j1 === "created" && jb.name === JOSE_RULE && JOSE_RULE.startsWith("Jompt: ") && (jb as { trigger_type?: number }).trigger_type === 1 && jb.actions.length === 1 && jb.exempt_channels.length === 3 && jb.trigger_metadata.regex_patterns.length === 9 && JOSE_BLOCK_NOTE.length <= 150, jb);
  calls.length = 0;
  const j2 = await ensureJoseRule(cfg, exempt);
  check("JoSe rule: when nothing changed nothing is sent", j2 === "same" && calls.every((c) => c.method === "GET"));
  calls.length = 0;
  const j3 = await ensureJoseRule(cfg, [...exempt, "400000000000000010"]);
  const patch = calls.find((c) => c.method === "PATCH");
  check("JoSe rule: a new channel updates the rule in place", j3 === "updated" && !calls.some((c) => c.method === "POST") && JSON.stringify(patch?.body).includes("400000000000000010") && !JSON.stringify(patch?.body).includes("trigger_type"));

  // ---- /rilis and /tanya ----
  const DRAFT_TABLE = new Map<number, { owner: string; version: string; body: { embeds: unknown[] }; status: string; message: string | null }>();
  const joseLogs: { kind: string; id: string; detail: string }[] = [];
  let draftSeq = 0;
  joseHooks.q = (async (text: string, params: unknown[] = []) => {
    if (/^insert into discord_jose_drafts/.test(text)) {
      DRAFT_TABLE.set(++draftSeq, { owner: String(params[0]), version: String(params[1]), body: JSON.parse(String(params[2])), status: "draft", message: null });
      return [{ id: draftSeq }];
    }
    const d = DRAFT_TABLE.get(Number(params[0]));
    if (/set status = 'sending'/.test(text)) {
      if (d && d.owner === params[1] && d.status === "draft") return ((d.status = "sending"), [{ version: d.version, body: d.body }]);
      return [];
    }
    if (/set status = \$2, message_id/.test(text)) {
      if (d && d.status === "sending") ((d.status = String(params[1])), (d.message = (params[2] as string | null) ?? d.message));
      return [];
    }
    if (/set status = 'cancelled'/.test(text)) {
      if (d && d.owner === params[1] && d.status === "draft") return ((d.status = "cancelled"), [{ id: 1 }]);
      return [];
    }
    if (/^insert into discord_log/.test(text)) return (joseLogs.push({ kind: String(params[0]), id: String(params[1]), detail: String(params[3]) }), []);
    if (/from discord_config/.test(text)) return [];
    throw new Error("unexpected SQL " + text);
  }) as Q;
  const BUYER = "200000000000000002";
  const asUser = (who: string, extra: Partial<Interaction>): Interaction => ({ locale: "id", member: { user: { id: who } }, ...extra });
  const rilisCmd = (who: string) => handleInteraction(asUser(who, { type: 2, data: { name: "rilis" } })) as Promise<Any>;
  const rilisForm = (who: string, f: Record<string, string>) => handleInteraction(asUser(who, { type: 5, data: { custom_id: "jose:m:rilis", components: Object.entries(f).map(([k, v]) => ({ components: [{ custom_id: k, value: v }] })) } })) as Promise<Any>;
  const rilisPress = (who: string, id: string) => handleInteraction(asUser(who, { type: 3, data: { custom_id: id } })) as Promise<Any>;
  const postsTo = (channel: string) => calls.filter((c) => c.method === "POST" && c.path === `/channels/${channel}/messages`);

  const ng = await rilisCmd(BUYER);
  check("/rilis: refused for everyone but the server owner, privately", ng.data?.flags === 64 && /owner/.test(ng.data?.content ?? "") && ng.type === 4);
  const form = await rilisCmd(OWNER);
  const formRows = form.data?.components ?? [];
  check("/rilis: the owner gets a form within Discord's limits (4 fields, news in Indonesian required, English and link optional)", form.type === 9 && form.data?.custom_id === "jose:m:rilis" && (form.data?.title ?? "").length <= 45 && formRows.length === 4 && formRows.every((r) => (r.components[0].label ?? "").length <= 45) && formRows[2].components[0].required === false && formRows[3].components[0].required === false && formRows[1].components[0].required !== false, form);
  check("/rilis: the form is answered at once, the form's answer and the buttons are deferred", deferralOf({ ...live, member, type: 2, data: { name: "rilis" } }) === null && deferralOf({ ...live, member, type: 5, data: { custom_id: "jose:m:rilis" } })?.type === 5 && deferralOf({ ...live, member, type: 3, data: { custom_id: "jose:rilis:send:7" } })?.type === 6);
  const nf = await rilisForm(BUYER, { version: "1.2.0", news_id: "Tombol baru" });
  check("/rilis: somebody else cannot send the form's answer either", nf.data?.flags === 64 && DRAFT_TABLE.size === 0);

  calls.length = 0;
  const pv = await rilisForm(OWNER, { version: "v1.2.0", news_id: "- Agent bisa rapat\n- Kirim file lebih cepat", news_en: "- Agents can hold meetings\n- Faster file sending", link: "https://example.com/jose-1.2.0.exe" });
  const pvButtons = pv.data?.components?.[0]?.components.map((c) => c.custom_id);
  check("/rilis: the form becomes a private preview of the real message with Send and Cancel", pv.type === 4 && pv.data?.flags === 64 && /Pratinjau/.test(pv.data?.content ?? "") && pv.data?.embeds?.length === 2 && JSON.stringify(pvButtons) === '["jose:rilis:send:1","jose:rilis:cancel:1"]' && DRAFT_TABLE.get(1)?.status === "draft", pv);
  check("/rilis: Indonesian and English, a tidy title, bullets, the link, and the safety line", pv.data?.embeds?.[0].title === "😸 Meong! JoSe 1.2.0 sudah tersedia" && pv.data?.embeds?.[1].title === "😸 Meow! JoSe 1.2.0 is out" && pv.data?.embeds?.[0].description === "• Agent bisa rapat\n• Kirim file lebih cepat\n\n⬇️ **Unduh:** https://example.com/jose-1.2.0.exe" && /Download:\*\* https:\/\/example\.com/.test(pv.data?.embeds?.[1].description ?? "") && /kata sandi/.test(pv.data?.embeds?.[0].footer?.text ?? "") && /passwords/.test(pv.data?.embeds?.[1].footer?.text ?? ""));
  check("/rilis: nothing is posted before Send", postsTo(CH.news).length === 0);

  const badLink = await rilisForm(OWNER, { version: "1.2.1", news_id: "x", link: "http://example.com/a" });
  check("/rilis: a link that is not https is refused", badLink.data?.flags === 64 && /https/.test(badLink.data?.content ?? "") && DRAFT_TABLE.size === 1);
  const noEn = await rilisForm(OWNER, { version: "1.2.2", news_id: "Perbaikan kecil" });
  check("/rilis: without English only the Indonesian version is previewed, with a warning, and no link is promised", noEn.data?.embeds?.length === 1 && /English kosong/.test(noEn.data?.content ?? "") && !/Unduh/.test(noEn.data?.embeds?.[0].description ?? "") && /Tidak ada link unduh/.test(noEn.data?.content ?? ""));
  const noVersion = await rilisForm(OWNER, { version: "  ", news_id: "x" });
  check("/rilis: the version is required", noVersion.data?.flags === 64 && DRAFT_TABLE.size === 2);

  const sendByOther = await rilisPress(BUYER, "jose:rilis:send:1");
  check("Send: only the owner can press it", sendByOther.type === 4 && sendByOther.data?.flags === 64 && DRAFT_TABLE.get(1)?.status === "draft" && postsTo(CH.news).length === 0);
  const sent = await rilisPress(OWNER, "jose:rilis:send:1");
  const posted = postsTo(CH.news);
  check("Send: posts the announcement once in #jose-pengumuman, without pinging anyone, and replaces the preview", sent.type === 7 && /Terkirim/.test(sent.data?.content ?? "") && sent.data?.components?.length === 0 && posted.length === 1 && (posted[0].body as { embeds: unknown[]; allowed_mentions: { parse: string[] } }).embeds.length === 2 && (posted[0].body as { allowed_mentions: { parse: string[] } }).allowed_mentions.parse.length === 0 && DRAFT_TABLE.get(1)?.status === "sent" && DRAFT_TABLE.get(1)?.message === "42" && joseLogs.some((l) => l.kind === "jose-rilis" && l.id === OWNER), { sent, posted: posted.length });
  const again = await rilisPress(OWNER, "jose:rilis:send:1");
  check("Send: pressing it twice posts once", /sudah dikirim/.test(again.data?.content ?? "") && postsTo(CH.news).length === 1);
  const cancelled = await rilisPress(OWNER, "jose:rilis:cancel:2");
  const afterCancel = await rilisPress(OWNER, "jose:rilis:send:2");
  check("Cancel: the draft is dropped and cannot be sent afterwards", /Dibatalkan/.test(cancelled.data?.content ?? "") && DRAFT_TABLE.get(2)?.status === "cancelled" && /sudah dikirim, dibatalkan/.test(afterCancel.data?.content ?? "") && postsTo(CH.news).length === 1);
  const keep = guildChannels;
  guildChannels = guildChannels.filter((c) => c.id !== CH.news);
  const draft3 = await rilisForm(OWNER, { version: "1.3.0", news_id: "Baru" });
  const keepError = console.error;
  console.error = () => undefined; // the failure is logged on purpose, the check does not need to show it
  const failSend = await rilisPress(OWNER, "jose:rilis:send:3");
  console.error = keepError;
  check("Send: when the channel cannot be found the draft is kept so that Send can be pressed again", /belum ketemu/.test(draft3.data?.content ?? "") && failSend.type === 4 && failSend.data?.flags === 64 && /Gagal/.test(failSend.data?.content ?? "") && DRAFT_TABLE.get(3)?.status === "draft" && postsTo(CH.news).length === 1);
  guildChannels = keep;
  const retry = await rilisPress(OWNER, "jose:rilis:send:3");
  check("Send: and then it works", /Terkirim/.test(retry.data?.content ?? "") && postsTo(CH.news).length === 2 && DRAFT_TABLE.get(3)?.status === "sent");

  const tanya = (question: string, channel: string, locale = "id") => handleInteraction({ type: 2, locale, member: { user: { id: BUYER } }, channel: { id: "1", name: channel }, data: { name: "tanya", options: [{ name: "question", value: question }] } }) as Promise<Any>;
  const t1 = await tanya("Berapa harganya?", "general");
  const card = (r: Any) => JSON.stringify(r.data?.embeds ?? []);
  check("/tanya: a known question is answered from the FAQ, privately outside the JoSe channels, as a card titled with the question", t1.data?.flags === 64 && /Rp 20\.000/.test(card(t1)) && /Jawaban otomatis/.test(card(t1)) && (t1.data?.embeds?.[0].title ?? "").startsWith("😺 Berapa harganya") && !(t1.data?.embeds?.[0].description ?? "").includes("**Berapa"), t1.data);
  const t2 = await tanya("Berapa harganya?", "💬・jose-ngobrol");
  check("/tanya: and in a JoSe channel it is public", t2.data?.flags === undefined && /Rp 20\.000/.test(card(t2)));
  const t3 = await tanya("how much is it", "general", "en-US");
  check("/tanya: English in, English out", /Rp 20,000/.test(card(t3)) && /Automatic answer/.test(card(t3)));
  const t4 = await tanya("JoSe crash waktu dibuka, kenapa ya?", "general");
  check("/tanya: an unknown question is not guessed; outside the JoSe channels it says where to ask and pings nobody", t4.data?.flags === 64 && /tidak mau menebak/.test(t4.data?.content ?? "") && /#jose-tanya-jawab/.test(t4.data?.content ?? "") && !/<@/.test(t4.data?.content ?? ""));
  const t5 = await tanya("JoSe crash waktu dibuka, kenapa ya?", "❓・jose-tanya-jawab");
  check("/tanya: in a JoSe channel it says so in public and calls the owner, and only the owner", t5.data?.flags === undefined && (t5.data?.content ?? "").includes(`<@${OWNER}>`) && JSON.stringify(t5.data?.allowed_mentions) === JSON.stringify({ parse: [], users: [OWNER] }), t5.data);
  const dt = (name: string) => deferralOf({ ...live, member, type: 2, channel: { name }, data: { name: "tanya" } });
  check("/tanya: deferred, private outside the JoSe channels and public inside", dt("general")?.type === 5 && dt("general")?.ephemeral === true && dt("📣・jose-pengumuman")?.ephemeral === false);

  // English names: /ask is /tanya and /release is /rilis
  const askAs = (name: string, question: string, channel: string, locale = "en-US") => handleInteraction({ type: 2, locale, member: { user: { id: BUYER } }, channel: { id: "1", name: channel }, data: { name, options: [{ name: "question", value: question }] } }) as Promise<Any>;
  const a1 = await askAs("ask", "how much is it", "general");
  check("/ask: answers exactly like /tanya (private outside the JoSe channels, English in, English out)", a1.data?.flags === 64 && /Rp 20,000/.test(card(a1)) && /Automatic answer/.test(card(a1)));
  const a2 = await askAs("ask", "Berapa harganya?", "💬・jose-ngobrol", "id");
  check("/ask: public in a JoSe channel, like /tanya", a2.data?.flags === undefined && /Rp 20\.000/.test(card(a2)));
  check("/ask: deferred like /tanya", deferralOf({ ...live, member, type: 2, channel: { name: "general" }, data: { name: "ask" } })?.ephemeral === true && deferralOf({ ...live, member, type: 2, channel: { name: "jose-faq" }, data: { name: "ask" } })?.ephemeral === false);
  const releaseCmd = (who: string) => handleInteraction(asUser(who, { type: 2, data: { name: "release" } })) as Promise<Any>;
  const rel1 = await releaseCmd(OWNER);
  check("/release: the owner gets the same form as /rilis", rel1.type === 9 && rel1.data?.custom_id === "jose:m:rilis", rel1);
  const rel2 = await releaseCmd(BUYER);
  check("/release: a buyer is refused like with /rilis", rel2.type === 4 && rel2.data?.flags === 64);
  const wantedDefs = commandDefinitions() as Array<{ name: string }>;
  const sameButName = (a: string, b: string) => JSON.stringify({ ...wantedDefs.find((d) => d.name === a), name: "" }) === JSON.stringify({ ...wantedDefs.find((d) => d.name === b), name: "" });
  check("the two English names are exact copies of the Indonesian ones (options and Indonesian texts included)", sameButName("ask", "tanya") && sameButName("release", "rilis"));

  // ---- /sambung and the role Pembeli ----
  const ROLE = "400000000000000009";
  const GUILD = "111222333444555777";
  const KITTEN = "400000000000000008";
  guildRoles = [{ id: KITTEN, name: "🐱 Kitten" }, { id: ROLE, name: "💳・Pembeli" }];
  type Connected = Awaited<ReturnType<BotDiscord["connectMember"]>>;
  const doorLog: { fn: string; arg: unknown }[] = [];
  let connectAnswer: Connected | Error = { result: "connected", active: true, paidUntil: null };
  let changesAnswer: RoleChange[] | Error = [];
  let doneFails = false;
  let customerAnswer: Awaited<ReturnType<BotDiscord["customer"]>> | Error = { canRenew: false, paidUntil: null };
  // A small copy of what the account server does with sales.
  interface Sale { order: string; user: string; renew: boolean; amount: number; place: string | null; paid: boolean; told: boolean; answer: PaidSale["answer"] | null; until?: number; reminded?: number; topup?: boolean }
  let book: Sale[] = [];
  let openFails: Error[] = [];
  let unclear = false; // the account cannot be renewed
  let confirmFails = false;
  let clock = Date.UTC(2026, 11, 23, 14, 0, 0); // the server's time: a QR is good for 15 minutes of it
  const MIN = 60_000;
  // What the server says about JoSe Admin: heard just now, not for an hour, or nothing (a server that does not report it).
  let admin: "on" | "off" | "unsaid" | "never" = "on";
  const said = (): { adminSeen?: number | null } => (admin === "unsaid" ? {} : { adminSeen: admin === "never" ? null : admin === "on" ? Date.now() : Date.now() - 60 * MIN });
  // The wallet as the account server keeps it.
  let balance = 0;
  let walletLines: Wallet["history"] = [];
  let walletDown = false;
  const answerFor_ = (x: Sale, asNew: boolean): PaidSale["answer"] =>
    x.topup ? { result: "topup", added: x.amount, balance: balance + x.amount } :
    x.renew && !asNew ? { result: "renewed", paidUntil: Date.UTC(2027, 1, 5) } : { result: "code", code: `JOSE-TEST-0000-${String(book.indexOf(x) + 1).padStart(4, "0")}`, months: 1, download: "https://example.test/jose.exe" };
  const moneyIn = (order: string) => {
    const x = book.find((y) => y.order === order)!;
    x.paid = true;
    if (!(x.renew && unclear)) x.answer = answerFor_(x, false);
  };
  const stand: BotDiscord = {
    async connectMember(typed) {
      doorLog.push({ fn: "connectMember", arg: typed });
      if (connectAnswer instanceof Error) throw connectAnswer;
      return connectAnswer;
    },
    async roleChanges() {
      doorLog.push({ fn: "roleChanges", arg: null });
      if (changesAnswer instanceof Error) throw changesAnswer;
      return { changes: changesAnswer };
    },
    async rolesDone(done) {
      doorLog.push({ fn: "rolesDone", arg: done });
      if (doneFails) throw new Error("door closed");
      return { ok: true };
    },
    async customer(member) {
      doorLog.push({ fn: "customer", arg: member });
      if (customerAnswer instanceof Error) throw customerAnswer;
      return customerAnswer;
    },
    async openSale(wish) {
      doorLog.push({ fn: "openSale", arg: wish });
      const failure = openFails.shift();
      if (failure) throw failure;
      if (wish.renew && unclear) return { result: "cannot_renew" };
      let x = book.find((y) => y.user === wish.user && y.renew === wish.renew && !y.paid);
      if (!x) {
        x = { order: `sale${book.length + 1}AbC_d-e`, user: wish.user, renew: wish.renew, amount: 20037 + book.length, place: null, paid: false, told: false, answer: null };
        book.push(x);
      }
      x.until = clock + 15 * MIN;
      return { result: "open", order: x.order, amount: x.amount, qris: "0002", picture: new Uint8Array([137, 80, 78, 71]), until: x.until, place: x.place, ...said() };
    },
    async placeSale(where) {
      doorLog.push({ fn: "placeSale", arg: where });
      const x = book.find((y) => y.order === where.order);
      if (x) x.place = where.place;
      return { ok: Boolean(x) };
    },
    async salesToTell() {
      doorLog.push({ fn: "salesToTell", arg: null });
      return { sales: book.filter((x) => x.answer && !x.told).map((x) => ({ order: x.order, user: x.user, place: x.place, answer: x.answer! })), ...said() };
    },
    async salesTold(orders) {
      doorLog.push({ fn: "salesTold", arg: orders });
      for (const x of book) if (orders.includes(x.order)) x.told = true;
      return { ok: true };
    },
    async salesEnding() {
      doorLog.push({ fn: "salesEnding", arg: null });
      return { sales: book.filter((x) => x.place && !x.paid && !x.answer && x.until! > clock && x.until! <= clock + 5 * MIN && (x.reminded ?? 0) < x.until!).map((x) => ({ order: x.order, user: x.user, place: x.place!, until: x.until!, ...(x.topup ? { topup: true } : {}) })), ...said() };
    },
    async salesReminded(orders) {
      doorLog.push({ fn: "salesReminded", arg: orders });
      for (const x of book) if (orders.includes(x.order) && x.until! <= clock + 5 * MIN) x.reminded = x.until;
      return { ok: true };
    },
    async confirmSale(sale) {
      doorLog.push({ fn: "confirmSale", arg: sale });
      if (confirmFails) throw new Error("down");
      const x = book.find((y) => y.order === sale.order);
      if (!x) return { result: "unknown" };
      x.paid = true;
      if (!x.answer) {
        if (x.renew && unclear && !sale.asNew) return { result: "held" };
        x.answer = answerFor_(x, sale.asNew === true);
      }
      return { result: "done" };
    },
    async wallet(who) {
      doorLog.push({ fn: "wallet", arg: who });
      if (walletDown) throw new Error("down");
      return { balance, history: walletLines };
    },
    async openTopUp(wish) {
      doorLog.push({ fn: "openTopUp", arg: wish });
      const failure = openFails.shift();
      if (failure) throw failure;
      let x = book.find((y) => y.user === wish.user && y.topup && !y.paid && y.amount >= wish.amount && y.amount < wish.amount + 1000);
      if (!x) {
        x = { order: `top${book.length + 1}AbC_d-e`, user: wish.user, renew: false, topup: true, amount: wish.amount + 37 + book.length, place: null, paid: false, told: false, answer: null };
        book.push(x);
      }
      x.until = clock + 15 * MIN;
      return { result: "open", order: x.order, amount: x.amount, qris: "0002", picture: new Uint8Array([137, 80, 78, 71]), until: x.until, place: x.place, ...said() };
    },
    async payFromWallet(wish) {
      doorLog.push({ fn: "payFromWallet", arg: wish });
      if (walletDown) throw new Error("down");
      if (wish.renew && unclear) return { result: "cannot_renew" };
      const order = `w${wish.request}`;
      if (!book.some((y) => y.order === order)) {
        if (balance < 20_000) return { result: "not_enough", balance, price: 20_000 };
        balance -= 20_000;
        const x: Sale = { order, user: wish.user, renew: wish.renew, amount: 20000, place: null, paid: true, told: false, answer: null };
        book.push(x);
        x.answer = answerFor_(x, false);
      }
      return { result: "done", order };
    },
  };
  akunHooks.door = stand;
  const CODE_TYPED = "D92Z-BSWJ";
  const connectAs = (name: string, optionName: string, extra: Partial<Interaction> = {}, locale = "id", value: unknown = CODE_TYPED) =>
    handleInteraction({ type: 2, locale, member: { user: { id: BUYER } }, data: { name, options: [{ name: optionName, value }, { name: "user", value: "999999999999999999" }] }, ...extra }) as Promise<Any>;
  const roleCalls = () => calls.filter((c) => /\/members\/\d+\/roles\/\d+$/.test(c.path));
  const sambungDef = (commandDefinitions() as Array<{ name: string; options?: { name: string; name_localizations?: Record<string, string>; max_length?: number; required?: boolean }[]; contexts?: number[]; default_member_permissions?: string }>).filter((d) => d.name === "sambung" || d.name === "connect");
  check("/sambung and /connect: for everyone in the server (not in DMs), one required text option each, called kode or code and shown the other way for the other language", sambungDef.length === 2 && sambungDef.every((d) => d.contexts?.join() === "0" && d.default_member_permissions === undefined && d.options?.length === 1 && d.options[0].required === true && d.options[0].max_length === 40) && sambungDef[0].options![0].name === "kode" && sambungDef[0].options![0].name_localizations?.["en-US"] === "code" && sambungDef[1].options![0].name === "code" && sambungDef[1].options![0].name_localizations?.id === "kode");

  calls.length = 0;
  doorLog.length = 0;
  const c1 = await connectAs("sambung", "kode");
  check("/sambung: the code goes to the account server with the user id of the signed interaction, never one from an option", doorLog.length === 2 && JSON.stringify(doorLog[0]) === JSON.stringify({ fn: "connectMember", arg: { code: CODE_TYPED, user: BUYER } }), doorLog);
  check("/sambung: an active subscription gets Kitten (the Jompt rooms) and Pembeli at once, Pembeli is reported as given, and the answer is private and points to #jose-mulai-di-sini", roleCalls().length === 2 && roleCalls().every((c) => c.method === "PUT") && roleCalls().map((c) => c.path).join() === `/guilds/${GUILD}/members/${BUYER}/roles/${KITTEN},/guilds/${GUILD}/members/${BUYER}/roles/${ROLE}` && (c1.data?.content ?? "").includes(`<#${CH.start}>`) && JSON.stringify(doorLog[1]) === JSON.stringify({ fn: "rolesDone", arg: [{ user: BUYER, role: true }] }) && c1.data?.flags === 64 && /Berhasil/.test(c1.data?.content ?? ""), c1);
  const c1en = await connectAs("connect", "code", {}, "en-US");
  check("/connect: the same in English, with its own option name", /You now have the buyer role/.test(c1en.data?.content ?? "") && JSON.stringify(doorLog[2]) === JSON.stringify({ fn: "connectMember", arg: { code: CODE_TYPED, user: BUYER } }), c1en);
  const spaced = await connectAs("sambung", "kode", {}, "id", "  d92z bswj  ");
  check("/sambung: the code is passed on as typed (small letters, a space), only trimmed", (doorLog.filter((d) => d.fn === "connectMember").at(-1)?.arg as { code: string }).code === "d92z bswj" && spaced.data?.flags === 64);

  calls.length = 0;
  doorLog.length = 0;
  connectAnswer = { result: "connected", active: false, paidUntil: 1 };
  const c2 = await connectAs("sambung", "kode");
  const c2en = await connectAs("sambung", "kode", {}, "en-US");
  check("/sambung: connected but not active gives Kitten only (never Pembeli), says the subscription is over, and nothing is reported (both languages)", roleCalls().length === 2 && roleCalls().every((c) => c.path.endsWith(`/roles/${KITTEN}`)) && /sudah habis/.test(c2.data?.content ?? "") && /subscription is over/.test(c2en.data?.content ?? "") && /Ruang Jompt sudah terbuka/.test(c2.data?.content ?? "") && !doorLog.some((d) => d.fn === "rolesDone"));
  connectAnswer = { result: "wrong_code" };
  const c3 = await connectAs("sambung", "kode");
  const c3en = await connectAs("sambung", "kode", {}, "en-US");
  check("/sambung: a wrong or old code says so and where to get a new one (both languages), and gives no role", /salah atau sudah kedaluwarsa/.test(c3.data?.content ?? "") && /wrong or too old/.test(c3en.data?.content ?? "") && roleCalls().length === 2);
  connectAnswer = { result: "slow_down", waitMs: 150000 };
  const c4 = await connectAs("sambung", "kode");
  const c4en = await connectAs("sambung", "kode", {}, "en-US");
  connectAnswer = { result: "slow_down", waitMs: 500 };
  const c4min = await connectAs("sambung", "kode");
  check("/sambung: too many tries says how many minutes to wait (rounded up, at least one)", /3 menit/.test(c4.data?.content ?? "") && /3 minutes/.test(c4en.data?.content ?? "") && /1 menit/.test(c4min.data?.content ?? ""));
  const keepErr = console.error;
  const errors: unknown[][] = [];
  console.error = (...a: unknown[]) => void errors.push(a);
  connectAnswer = new Error(`boom ${CODE_TYPED}`);
  const c5 = await connectAs("sambung", "kode");
  akunHooks.door = null;
  const c5b = await connectAs("sambung", "kode", {}, "en-US");
  akunHooks.door = stand;
  check("/sambung: when the account server cannot be reached the buyer is told to try again, and the log never holds the code", /tidak bisa dihubungi/.test(c5.data?.content ?? "") && /cannot be reached/.test(c5b.data?.content ?? "") && c5.data?.flags === 64 && !JSON.stringify(errors).includes("D92Z"), errors);
  connectAnswer = { result: "connected", active: true, paidUntil: null };
  roleAnswer = () => json({ message: "Missing Permissions", code: 50013 }, 403);
  calls.length = 0;
  doorLog.length = 0;
  const c6 = await connectAs("sambung", "kode");
  roleAnswer = () => new Response(null, { status: 204 });
  console.error = keepErr;
  check("/sambung: when no role can be given the buyer hears it follows, and it is not reported as done", /menyusul paling lama 10 menit/.test(c6.data?.content ?? "") && !/terbuka/.test((c6.data?.content ?? "").replace("belum terbuka", "")) && !doorLog.some((d) => d.fn === "rolesDone") && roleCalls().length === 2);
  const roleless = guildRoles;
  guildRoles = [];
  console.error = () => undefined;
  const c7 = await connectAs("sambung", "kode");
  console.error = keepErr;
  guildRoles = roleless;
  check("/sambung: when the role Pembeli does not exist the answer is the same 'follows' note", /menyusul/.test(c7.data?.content ?? ""));
  doneFails = true;
  const c8 = await connectAs("sambung", "kode");
  doneFails = false;
  check("/sambung: the role was given but the report failed: the buyer still hears it worked (the next run reports it)", /Berhasil/.test(c8.data?.content ?? ""));
  const sambungInDm = (await handleInteraction({ type: 2, locale: "en-US", user: { id: BUYER }, data: { name: "sambung", options: [{ name: "kode", value: CODE_TYPED }] } })) as Reply;
  const elsewhere = (await connectAs("sambung", "kode", { guild_id: "123123123123123123" }, "en-US")) as Reply;
  check("/sambung: refused outside the Jompt server (a DM, another server), without calling the account server", /only works in the Jompt server/.test(sambungInDm.data?.content ?? "") && /only works in the Jompt server/.test(elsewhere.data?.content ?? "") && !doorLog.slice(-1).some((d) => d.fn === "connectMember" && JSON.stringify(d.arg).includes("123123123123123123")));
  check("/sambung: answered after 'thinking' (the door and the role are network calls), privately; /connect too", deferralOf({ ...live, member, type: 2, data: { name: "sambung" } })?.ephemeral === true && deferralOf({ ...live, member, type: 2, data: { name: "connect" } })?.ephemeral === true);
  const sameBut = (a: string, b: string) => JSON.stringify({ ...wantedDefs.find((d) => d.name === a), name: "", options: undefined }) === JSON.stringify({ ...wantedDefs.find((d) => d.name === b), name: "", options: undefined });
  check("/connect is /sambung with the option called code (everything else the same)", sameBut("sambung", "connect"));

  // ---- the verification channel ----
  const VERIFY = "400000000000000020";
  const withVerify = [...guildChannels, { id: VERIFY, name: "✅・verifikasi", type: 0 }];
  const cfgV = { token: "t.o.k", applicationId: "111222333444555666", guildId: GUILD };
  const pressAs = (customId: string, locale = "id", extra: Partial<Interaction> = {}) => handleInteraction({ type: 3, locale, member: { user: { id: BUYER } }, data: { custom_id: customId }, ...extra }) as Promise<Any>;
  const submitAs = (code: string, locale = "id", extra: Partial<Interaction> = {}) => handleInteraction({ type: 5, locale, member: { user: { id: BUYER } }, data: { custom_id: "jose:v:code", components: [{ components: [{ custom_id: "kode", value: code }] }] }, ...extra }) as Promise<Any>;
  const keepE = console.error;
  console.error = () => undefined;

  const pressBuyer = await pressAs("jose:v:buyer");
  const boxFields = pressBuyer.data?.components ?? [];
  check("verify: 'I bought JoSe' opens a box with one required field for the code, within Discord's limits, in both languages", pressBuyer.type === 9 && pressBuyer.data?.custom_id === "jose:v:code" && boxFields.length === 1 && boxFields[0].components[0].custom_id === "kode" && (pressBuyer.data?.title ?? "").length <= 45 && (boxFields[0].components[0].label ?? "").length <= 45 && /Kode dari JoSe/.test(boxFields[0].components[0].label ?? "") && (((await pressAs("jose:v:buyer", "en-US")).data?.components ?? [])[0].components[0].label ?? "") === "Code from JoSe", pressBuyer);
  check("verify: the button opens the box at once, the other button and the box's answer are deferred and private", deferralOf({ ...live, member, type: 3, data: { custom_id: "jose:v:buyer" } }) === null && deferralOf({ ...live, member, type: 3, data: { custom_id: "jose:v:other" } })?.type === 5 && deferralOf({ ...live, member, type: 3, data: { custom_id: "jose:v:other" } })?.ephemeral === true && deferralOf({ ...live, member, type: 5, data: { custom_id: "jose:v:code" } })?.type === 5 && deferralOf({ ...live, member, type: 5, data: { custom_id: "jose:v:code" } })?.ephemeral === true);

  calls.length = 0;
  doorLog.length = 0;
  connectAnswer = { result: "connected", active: true, paidUntil: null };
  const sub1 = await submitAs("  D92Z-BSWJ ");
  check("verify: a correct code goes through the same path as /sambung (user id from the interaction), gives Kitten and Pembeli, reports Pembeli, and links to #jose-mulai-di-sini", JSON.stringify(doorLog[0]) === JSON.stringify({ fn: "connectMember", arg: { code: CODE_TYPED, user: BUYER } }) && roleCalls().length === 2 && JSON.stringify(doorLog[1]) === JSON.stringify({ fn: "rolesDone", arg: [{ user: BUYER, role: true }] }) && /Berhasil/.test(sub1.data?.content ?? "") && (sub1.data?.content ?? "").includes(`<#${CH.start}>`) && sub1.data?.flags === 64, sub1);
  calls.length = 0;
  doorLog.length = 0;
  const sub2 = await submitAs("JOSE-7K2M-QX9P-4HTB");
  const sub2en = await submitAs("jose-7k2m-qx9p-4htb", "en-US");
  check("verify: a pasted purchase code is never passed on: no call to the account server, no role, and the answer says what to use (both languages)", doorLog.length === 0 && roleCalls().length === 0 && /itu kode pembelian/.test(sub2.data?.content ?? "") && /that is a purchase code/.test(sub2en.data?.content ?? "") && !JSON.stringify([sub2, sub2en]).includes("7K2M"));
  const sambungPaste = await connectAs("sambung", "kode", {}, "id", "JOSE-7K2M-QX9P-4HTB");
  check("verify: /sambung treats a pasted purchase code the same way", doorLog.length === 0 && /itu kode pembelian/.test(sambungPaste.data?.content ?? ""));
  connectAnswer = { result: "wrong_code" };
  const sub3 = await submitAs("ZZZZ-ZZZZ");
  connectAnswer = { result: "connected", active: false, paidUntil: 1 };
  calls.length = 0;
  const sub4 = await submitAs("D92Z-BSWJ", "en-US");
  check("verify: a wrong code is refused with the same note, and a lapsed subscription gets the Jompt rooms only", /salah atau sudah kedaluwarsa/.test(sub3.data?.content ?? "") && roleCalls().length === 1 && roleCalls()[0].path.endsWith(`/roles/${KITTEN}`) && /subscription is over/.test(sub4.data?.content ?? "") && /Jompt rooms are open/.test(sub4.data?.content ?? ""));
  connectAnswer = { result: "connected", active: true, paidUntil: null };

  // the role that opens the Jompt rooms cannot be given: say so, do not claim the rooms are open
  const noKitten = guildRoles;
  guildRoles = [{ id: ROLE, name: "Pembeli" }];
  calls.length = 0;
  const sub5 = await submitAs("D92Z-BSWJ");
  guildRoles = noKitten;
  check("verify: when the Jompt role cannot be given the buyer is told so plainly (Pembeli was given, the Jompt rooms are not open)", /belum bisa membuka ruang Jompt/.test(sub5.data?.content ?? "") && !/Berhasil/.test(sub5.data?.content ?? ""), sub5);
  roleAnswer = () => json({ message: "Missing Permissions", code: 50013 }, 403);
  const sub6 = await submitAs("D92Z-BSWJ", "en-US");
  check("verify: when neither role can be given nobody is told a room is open", !/are open|rooms for buyers are open/.test(sub6.data?.content ?? "") && /follows within 10 minutes/.test(sub6.data?.content ?? ""), sub6);
  roleAnswer = () => new Response(null, { status: 204 });

  calls.length = 0;
  doorLog.length = 0;
  const other = await pressAs("jose:v:other");
  check("verify: 'I did not buy it' gives the Jompt role only, without asking the account server", roleCalls().length === 1 && roleCalls()[0].method === "PUT" && roleCalls()[0].path === `/guilds/${GUILD}/members/${BUYER}/roles/${KITTEN}` && doorLog.length === 0 && /ruang Jompt sudah terbuka/.test(other.data?.content ?? "") && other.data?.flags === 64);
  roleAnswer = () => json({ message: "Missing Permissions", code: 50013 }, 403);
  const other403 = await pressAs("jose:v:other");
  roleAnswer = () => new Response(null, { status: 204 });
  check("verify: and when that fails it says the rooms are not open", /ruangnya belum terbuka/.test(other403.data?.content ?? "") && !/sudah terbuka/.test(other403.data?.content ?? ""));
  const notHereBtn = await pressAs("jose:v:other", "en-US", { guild_id: "123123123123123123" });
  const dmBtn = (await handleInteraction({ type: 3, locale: "en-US", user: { id: BUYER }, data: { custom_id: "jose:v:buyer" } })) as Reply;
  check("verify: from another server or a DM the buttons give nothing", /only works in the Jompt server/.test(notHereBtn.data?.content ?? "") && /only works in the Jompt server/.test(dmBtn.data?.content ?? ""));

  // the message in #verifikasi
  calls.length = 0;
  channelMessages = { [VERIFY]: [] };
  const none = await ensureVerifyPanel(cfgV, guildChannels);
  check("verify panel: no #verifikasi channel, no call at all", none === "none" && calls.length === 0);
  const made = await ensureVerifyPanel(cfgV, withVerify);
  type Card = { title?: string; description?: string; fields?: { name: string; value: string }[]; footer?: { text: string }; url?: string; image?: { url: string } };
  // Discord's limits for the cards of one message.
  const fits = (embeds: Card[] | undefined) =>
    (embeds ?? []).length <= 10 &&
    (embeds ?? []).every((e) => (e.title ?? "").length <= 256 && (e.description ?? "").length <= 4096 && (e.fields ?? []).length <= 25 && (e.fields ?? []).every((f) => f.name.length >= 1 && f.name.length <= 256 && f.value.length >= 1 && f.value.length <= 1024) && (e.footer?.text ?? "").length <= 2048) &&
    (embeds ?? []).reduce((n, e) => n + (e.title ?? "").length + (e.description ?? "").length + (e.footer?.text ?? "").length + (e.fields ?? []).reduce((m, f) => m + f.name.length + f.value.length, 0), 0) <= 6000;
  const madeBody = postsTo(VERIFY)[0]?.body as { content: string; embeds: Card[]; components: { components: { custom_id: string; label: string }[] }[]; allowed_mentions: { parse: string[] } };
  check("verify panel: made once as a card with two buttons (labels fit Discord's 80), pinging nobody", made === "created" && postsTo(VERIFY).length === 1 && madeBody.content === "" && JSON.stringify(madeBody.embeds) === JSON.stringify(verifyPanel().embeds) && fits(madeBody.embeds) && madeBody.embeds[0].fields?.length === 2 && madeBody.components[0].components.map((b) => b.custom_id).join() === "jose:v:buyer,jose:v:other" && madeBody.components[0].components.every((b) => b.label.length <= 80) && madeBody.allowed_mentions.parse.length === 0);
  const panelText = JSON.stringify(verifyPanel());
  check("verify panel: the text names the steps in Indonesian and English and none of the owner's agents", /Pengaturan, Role Pembeli/.test(panelText) && /Settings, Buyer role/.test(panelText) && !/\b(Moy|Agot|Tole|Mocca)\b/.test(panelText));
  // As Discord sends it back: the same card with properties of its own added.
  const stored = (sales: boolean) => ({ id: "7", author: { bot: true }, content: "", embeds: verifyPanel(sales).embeds.map((e) => ({ ...e, type: "rich", thumbnail: { ...e.thumbnail, proxy_url: "https://media.example/x", width: 180 } })), components: verifyPanel(sales).components });
  channelMessages = { [VERIFY]: [stored(false), { id: "8", author: { bot: false }, content: "halo" }] };
  calls.length = 0;
  const same = await ensureVerifyPanel(cfgV, withVerify);
  check("verify panel: running again changes nothing (one read, no second message)", same === "same" && calls.length === 1 && calls[0].method === "GET");
  channelMessages = { [VERIFY]: [{ id: "7", author: { bot: true }, content: "old text", components: verifyPanel().components }] };
  calls.length = 0;
  const edited = await ensureVerifyPanel(cfgV, withVerify);
  check("verify panel: an out-of-date message is edited in place, not posted again", edited === "updated" && calls.some((c) => c.method === "PATCH" && c.path === `/channels/${VERIFY}/messages/7`) && postsTo(VERIFY).length === 0);
  channelMessages = { [VERIFY]: [{ id: "9", author: { bot: true }, content: "some other bot's message", components: [] }] };
  calls.length = 0;
  const other2 = await ensureVerifyPanel(cfgV, withVerify);
  check("verify panel: another message in the channel is left alone", other2 === "created" && !calls.some((c) => c.method === "PATCH" || c.method === "DELETE"));
  channelMessages = {};
  console.error = keepE;
  check("welcome DM: with #verifikasi it points there first (buyers: the first button and the short code), without it the old text stays", welcomeText(new Map(), "555").includes("<#555>") && /Saya pembeli JoSe/.test(welcomeText(new Map(), "555")) && !/get-role/.test(welcomeText(new Map(), "555")) && /get-role/.test(welcomeText(new Map())) && welcomeText(new Map(), "555").length < 2000);

  // The scheduled run
  const U1 = "500000000000000001";
  const U2 = "500000000000000002";
  const U3 = "500000000000000003";
  const cfgRoles = { token: "t.o.k", applicationId: "111222333444555666", guildId: GUILD };
  const reported = () => doorLog.filter((d) => d.fn === "rolesDone").map((d) => d.arg);
  const resetRun = (changes: RoleChange[] | Error) => {
    calls.length = 0;
    doorLog.length = 0;
    changesAnswer = changes;
    roleAnswer = () => new Response(null, { status: 204 });
  };
  resetRun([]);
  const quietRun = await roleSync(cfgRoles);
  check("roles: a quiet run is one call through the door, no Discord call, no report", doorLog.length === 1 && doorLog[0].fn === "roleChanges" && calls.length === 0 && quietRun.changes === 0 && quietRun.errorCount === 0);
  check("roles: a quiet answer holds the two texts the cron job stays silent on", JSON.stringify(quietRun).includes('"changes":0') && JSON.stringify(quietRun).includes('"errorCount":0'));
  resetRun([{ user: U1, role: true }, { user: U2, role: false }]);
  const run1 = await roleSync(cfgRoles);
  check("roles: gives and takes as told (whoever gets Pembeli gets Kitten too; taking Pembeli leaves Kitten), and reports the ones that worked in one call", roleCalls().map((c) => `${c.method} ${c.path.split("/")[4]} ${c.path.split("/")[6]}`).join() === `PUT ${U1} ${ROLE},PUT ${U1} ${KITTEN},DELETE ${U2} ${ROLE}` && roleCalls().every((c) => c.auth === "Bot t.o.k") && JSON.stringify(reported()) === JSON.stringify([[{ user: U1, role: true }, { user: U2, role: false }]]) && run1.given === 1 && run1.taken === 1 && run1.errorCount === 0, run1);
  resetRun([{ user: U1, role: true }, { user: U2, role: true }]);
  roleAnswer = (_m, user) => (user === U1 ? json({ message: "Unknown Member", code: 10007 }, 404) : new Response(null, { status: 204 }));
  const run2 = await roleSync(cfgRoles);
  check("roles: a member who left the server (10007) is reported done with the same value, so it does not come again", JSON.stringify(reported()) === JSON.stringify([[{ user: U1, role: true }, { user: U2, role: true }]]) && run2.gone === 1 && run2.errorCount === 0, run2);
  resetRun([{ user: U1, role: true }, { user: U2, role: true }]);
  roleAnswer = () => json({ message: "Missing Permissions", code: 50013 }, 403);
  const run3 = await roleSync(cfgRoles);
  check("roles: a 403 stops the run at once, reports nothing and says so", roleCalls().length === 1 && reported().length === 0 && run3.stopped && run3.errorCount === 1 && /role order or permission/.test(run3.errors[0]), run3);
  resetRun([{ user: U1, role: true }, { user: U2, role: true }, { user: U3, role: false }]);
  roleAnswer = (_m, user) => (user === U2 ? json({ message: "rate limited", retry_after: 0.01 }, 429) : new Response(null, { status: 204 }));
  const run4 = await roleSync(cfgRoles);
  check("roles: a 429 is not reported (the next run tries again) and the rest waits", JSON.stringify(reported()) === JSON.stringify([[{ user: U1, role: true }]]) && run4.retry === 1 && run4.stopped && !roleCalls().some((c) => c.path.includes(U3)), run4);
  resetRun([{ user: U1, role: true }, { user: U2, role: false }]);
  roleAnswer = (_m, user) => (user === U1 ? json({ message: "oops" }, 500) : new Response(null, { status: 204 }));
  const run5 = await roleSync(cfgRoles);
  check("roles: a 5xx is not reported but the others go on", JSON.stringify(reported()) === JSON.stringify([[{ user: U2, role: false }]]) && run5.retry === 1 && !run5.stopped, run5);
  resetRun([{ user: U1, role: true }]);
  guildRoles = [{ id: "400000000000000001", name: "Kitten" }];
  const run6 = await roleSync(cfgRoles);
  guildRoles = roleless;
  check("roles: when the role Pembeli does not exist nothing is attempted or reported", roleCalls().length === 0 && reported().length === 0 && run6.errorCount === 1 && /Pembeli was not found/.test(run6.errors[0]), run6);
  resetRun(new Error("door down"));
  const run7 = await roleSync(cfgRoles);
  const run8 = await roleSync(cfgRoles, null);
  check("roles: a door that is down or missing is an error in the answer (so it is logged), never a crash", run7.errorCount === 1 && /roleChanges/.test(run7.errors[0]) && run8.errorCount === 1 && calls.length === 0);
  resetRun(Array.from({ length: 20 }, (_, n) => ({ user: String(500000000000000100 + n), role: n % 2 === 0 })));
  const run9 = await roleSync(cfgRoles);
  check("roles: twenty waiting changes stay within the 50 calls a request may make", calls.length + doorLog.length <= 50 && run9.given + run9.taken === 20 && reported().length === 1, { calls: calls.length, door: doorLog.length });
  resetRun([{ user: "not-an-id", role: true }, { user: U1, role: true }]);
  const run10 = await roleSync(cfgRoles);
  check("roles: an entry that is not a Discord id is skipped, not sent to Discord", roleCalls().length === 2 && roleCalls().every((c) => c.path.includes(U1)) && run10.given === 1);
  resetRun([{ user: U1, role: true }]);
  let roleN = 0;
  roleAnswer = () => (++roleN === 1 ? new Response(null, { status: 204 }) : json({ message: "oops" }, 500));
  const run11 = await roleSync(cfgRoles);
  check("roles: when Pembeli is given but Kitten fails, the change is not reported, so the next run tries again", reported().length === 0 && run11.given === 0 && run11.retry === 1, run11);
  roleAnswer = () => new Response(null, { status: 204 });
  // ---- selling JoSe (jose-shop.ts and jose-deliver.ts) ----
  const ORDERS = "400000000000000021";
  const channelsBefore = guildChannels;
  const shopChannels = [...withVerify, { id: ORDERS, name: "🧾・pesanan-jose", type: 0 }];
  const THREAD2 = "600000000000000002";
  // A clean server with no sales; the second reset keeps the sales and what is written.
  const clear = () => {
    calls.length = 0;
    doorLog.length = 0;
    writeFail = () => null;
  };
  const shopOpen = () => {
    clear();
    orderRows = [];
    guildChannels = shopChannels;
    channelMessages = {};
    threads.clear();
    threads.add(ORDERS);
    gone.clear();
    nextThreads = [];
    book = [];
    openFails = [];
    unclear = false;
    confirmFails = false;
    customerAnswer = { canRenew: false, paidUntil: null };
    balance = 0;
    walletLines = [];
    walletDown = false;
  };
  const silenced = console.error;
  const shopLog: unknown[][] = [];
  console.error = (...a: unknown[]) => void shopLog.push(a);
  type Kept = { id: string; content: string; embeds: (Card & { image?: { url: string }; color?: number; footer?: { text: string } })[]; components?: { components: { custom_id?: string; url?: string; label: string }[] }[] };
  const kept = (channel: string) => (channelMessages[channel] ?? []) as Kept[];
  const buttonsOf = (m: Kept | undefined) => (m?.components ?? []).flatMap((c) => c.components.map((b) => b.custom_id ?? "")).filter(Boolean);
  const asked = (fn: string) => doorLog.filter((x) => x.fn === fn).map((x) => x.arg);
  const flat = (r: Any) => (r.data?.components ?? []).flatMap((c) => c.components.map((b) => b.custom_id)).join();
  const openedThreads = () => calls.filter((c) => c.method === "POST" && c.path === `/channels/${VERIFY}/threads`);

  // the message in #verifikasi
  const buttonIds = (b: unknown) => (b as { components: { components: { custom_id: string }[] }[] }).components[0].components.map((c) => c.custom_id).join();
  const panelMade = async () => {
    calls.length = 0;
    await ensureVerifyPanel(cfgV, guildChannels);
    return postsTo(VERIFY)[0]?.body as { content: string; embeds: Card[]; components: { components: { custom_id: string; label: string }[] }[] };
  };
  shopOpen();
  guildChannels = withVerify;
  const noOrdersChannel = await panelMade();
  check("shop: no buy button without #pesanan-jose", buttonIds(noOrdersChannel) === "jose:v:buyer,jose:v:other" && JSON.stringify(noOrdersChannel.embeds) === JSON.stringify(verifyPanel().embeds));
  shopOpen();
  threads.delete(ORDERS);
  const withSales = await panelMade();
  check("shop: with #pesanan-jose there are four buttons (buy second, the shop menu last), and nothing has to be pinned", buttonIds(withSales) === "jose:v:buyer,jose:v:want,jose:v:other,jose:menu:open" && JSON.stringify(withSales.embeds) === JSON.stringify(verifyPanel(true).embeds) && !calls.some((c) => c.path.includes("/pins")) && fits(withSales.embeds) && withSales.components[0].components.every((b) => b.label.length <= 80), withSales);
  channelMessages = { [VERIFY]: [stored(false)] };
  calls.length = 0;
  const grew = await ensureVerifyPanel(cfgV, shopChannels);
  check("shop: the existing message is edited to add the button, no second message", grew === "updated" && calls.some((c) => c.method === "PATCH" && c.path === `/channels/${VERIFY}/messages/7`) && postsTo(VERIFY).length === 0);

  // the offer
  shopOpen();
  const offerNew = (await pressAs("jose:v:want")) as Any & { data: { embeds: { image?: { url: string } }[] } };
  check("shop: the offer is private, asks the account server about this member, has the price, three photos, and both buy and renew", offerNew.data?.flags === 64 && JSON.stringify(doorLog) === JSON.stringify([{ fn: "customer", arg: { user: BUYER } }]) && card(offerNew).includes(SHOP_TEXT.offerTitle.id) && /Rp 20\.000\*\* per bulan/.test(card(offerNew)) && card(offerNew).includes(SHOP_TEXT.madeBy.id) && offerNew.data.embeds.length === 3 && new Set(offerNew.data.embeds.map((e) => (e as Card).url)).size === 1 && fits(offerNew.data.embeds as Card[]) && flat(offerNew) === "jose:buy:new,jose:buy:renew", offerNew);
  customerAnswer = { canRenew: true, paidUntil: Date.UTC(2027, 0, 5) };
  const offerOld = (await pressAs("jose:v:want", "en-US")) as Any & { data: { embeds: { image?: { url: string } }[] } };
  check("shop: canRenew puts renew first, with the end date, then another account, in English too", flat(offerOld) === "jose:buy:renew,jose:buy:new" && card(offerOld).includes(SHOP_TEXT.offerTitle.en) && /active until <t:1799107200:D>/.test(card(offerOld)), offerOld);
  const photoFiles = [...offerNew.data.embeds, ...offerOld.data.embeds].map((e) => new URL(e.image!.url));
  check("shop: the six photo addresses are files in public/jose (Indonesian and English)", photoFiles.length === 6 && photoFiles.every((u) => u.origin === "https://jompt.my.id" && existsSync(`public${u.pathname}`)) && photoFiles.slice(0, 3).every((u) => u.pathname.endsWith("-id.webp")) && photoFiles.slice(3).every((u) => u.pathname.endsWith("-en.webp")), photoFiles.map(String));
  customerAnswer = new Error("down");
  const offerDown = await pressAs("jose:v:want");
  check("shop: with the account server down there is no offer, only 'try again'", /tidak bisa dihubungi/.test(offerDown.data?.content ?? "") && flat(offerDown) === "");
  shopOpen();
  guildChannels = withVerify;
  const shut = await pressAs("jose:v:want");
  const shutBuy = await pressAs("jose:buy:new");
  check("shop: without #pesanan-jose nothing is sold, even from an old message's button", /lagi tutup/.test(shut.data?.content ?? "") && /lagi tutup/.test(shutBuy.data?.content ?? "") && doorLog.length === 0);
  const defer = (type: number, custom_id: string) => deferralOf({ ...live, member, type, data: { custom_id } });
  check("shop: deferrals (every shop button is answered after 'thinking'; the owner's updates its card)", ["jose:v:want", "jose:buy:new", "jose:buy:renew", "jose:pay:done:n:id:abc", "jose:pay:done:n:id:20037:abc"].every((x) => defer(3, x)?.type === 5 && defer(3, x)?.ephemeral === true) && defer(3, "jose:pay:new:n:id:abc")?.type === 6 && defer(3, "jose:ord:ok:id:abc")?.type === 6 && defer(3, "jose:ord:new:en:abc")?.type === 6);

  // buying: one thread, one QR
  shopOpen();
  const bought = await pressAs("jose:buy:new");
  const sale1 = book[0];
  const thread1 = openedThreads()[0]?.body as { type: number; name: string };
  const added = calls.filter((c) => c.method === "PUT" && c.path.includes("/thread-members/")).map((c) => c.path.split("/")[4]);
  const closedInvites = calls.some((c) => c.method === "PATCH" && c.path === `/channels/${THREAD}` && (c.body as { invitable: boolean }).invitable === false);
  const order_ = calls.map((c) => `${c.method} ${c.path}`);
  check("shop: buying opens the sale for this member and makes a private thread under #verifikasi with the buyer and the owner, closed to invites", JSON.stringify(asked("openSale")) === JSON.stringify([{ user: BUYER, renew: false }]) && openedThreads().length === 1 && thread1.type === 12 && /^JoSe beli · /.test(thread1.name) && added.join() === `${BUYER},${OWNER}` && closedInvites, { doorLog, order_ });
  check("shop: the thread is told to the server before the QR is sent", JSON.stringify(asked("placeSale")) === JSON.stringify([{ order: sale1.order, place: THREAD }]) && postsTo(THREAD).length === 1);
  const qr = postsTo(THREAD)[0]?.body as Kept & { files?: string[]; attachments?: { filename: string }[]; nonce: string; enforce_nonce: boolean; allowed_mentions: { parse: string[]; users?: string[] } };
  const T1 = Math.floor((clock + 15 * MIN) / 1000);
  check("shop: the QR goes as a file, shown in the card, with the amount of the sale; only the buyer is pinged", qr.content === `<@${BUYER}>` && qr.files?.join() === "files[0]" && qr.attachments?.[0].filename === "qris.png" && qr.embeds[0].image?.url === "attachment://qris.png" && qr.embeds[0].description!.includes("Jumlahnya sudah terisi: **Rp 20.037**") && qr.embeds[0].description!.includes("harus **Jompt**") && qr.embeds[0].description!.includes("Kodenya dikirim di sini, otomatis.") && JSON.stringify(qr.allowed_mentions) === JSON.stringify({ parse: [], users: [BUYER] }) && fits(qr.embeds), qr);
  check("shop: the QR says until when it is good, as Discord time, and has two buttons, with no spare QR", qr.embeds[0].description!.includes(`Berlaku sampai <t:${T1}:t> (<t:${T1}:R>). Lewat waktu? Tekan **QR baru**.`) && buttonsOf(qr).join() === `jose:pay:done:n:id:20037:${sale1.order},jose:pay:new:n:id:${sale1.order}` && buttonsOf(qr).every((x) => x.length <= 100), qr);
  check("shop: the buyer's private answer links to the thread", bought.data?.flags === 64 && card(bought).includes(`<#${THREAD}>`) && JSON.stringify(bought.data).includes(`https://discord.com/channels/${GUILD}/${THREAD}`));
  clear();
  clock += MIN;
  const againBought = await pressAs("jose:buy:new");
  check("shop: buying again leads to the same thread, with a new QR message there and no second thread", openedThreads().length === 0 && postsTo(THREAD).length === 1 && book.length === 1 && card(againBought).includes(`<#${THREAD}>`) && /QR barunya sudah ada/.test(card(againBought)) && kept(THREAD).at(-1)!.embeds[0].description!.includes(`<t:${T1 + 60}:t>`));
  check("shop: the older QR is deleted, only the newest is left", kept(THREAD).length === 1 && buttonsOf(kept(THREAD)[0]).length === 2 && calls.filter((c) => c.method === "DELETE" && c.path.startsWith(`/channels/${THREAD}/messages/`)).length === 1, kept(THREAD));
  clear();
  gone.add(THREAD);
  nextThreads = [THREAD2];
  await pressAs("jose:buy:new");
  check("shop: a deleted thread gets a new one, told to the server, with the QR", openedThreads().length === 1 && book[0].place === THREAD2 && postsTo(THREAD2).length === 1);
  shopOpen();
  writeFail = (p) => (p === `/channels/${THREAD}/messages` ? json({ message: "oops" }, 500) : null);
  const noQr = await pressAs("jose:buy:new");
  clear();
  await pressAs("jose:buy:new");
  check("shop: when the QR could not be sent, the next press sends it in the same thread", /gagal/.test(noQr.data?.content ?? "") && openedThreads().length === 0 && kept(THREAD).length === 1 && buttonsOf(kept(THREAD)[0]).length === 2);
  shopOpen();
  writeFail = (p) => (p.includes(`/thread-members/${BUYER}`) ? json({ message: "Unknown Member", code: 10007 }, 404) : null);
  const notJoined = await pressAs("jose:buy:new");
  check("shop: when the buyer cannot be put in the thread they are not told it is ready", /gagal/.test(notJoined.data?.content ?? "") && postsTo(THREAD).length === 0);

  // the server says no
  shopOpen();
  openFails = [new Error("fetch failed")];
  await pressAs("jose:buy:new");
  check("shop: a failed call to open the sale is made once more", asked("openSale").length === 2 && postsTo(THREAD).length === 1);
  shopOpen();
  openFails = [new Error("fetch failed"), new Error("fetch failed")];
  const twice = await pressAs("jose:buy:new");
  check("shop: twice failed: 'the shop cannot be opened', and no thread", asked("openSale").length === 2 && twice.data?.content === SHOP_TEXT.cannotOpen.id && openedThreads().length === 0);
  shopOpen();
  openFails = [new Error("no_qris")];
  const noQris = await pressAs("jose:buy:new", "en-US");
  shopOpen();
  openFails = [new Error("busy")];
  const busyShop = await pressAs("jose:buy:new");
  check("shop: 'no_qris' and 'busy' are not tried again", noQris.data?.content === SHOP_TEXT.cannotOpen.en && busyShop.data?.content === SHOP_TEXT.cannotOpen.id && asked("openSale").length === 1);
  shopOpen();
  unclear = true;
  const noRenew = await pressAs("jose:buy:renew");
  check("shop: an account that is not connected is shown both ways, with a buy button and no thread", flat(noRenew) === "jose:buy:new" && card(noRenew).includes("/sambung") && card(noRenew).includes("Perpanjang 1 bulan") && card(noRenew).includes("Akunmu bertambah 1 bulan.") && openedThreads().length === 0);

  // paid: the code arrives by itself
  shopOpen();
  await pressAs("jose:buy:new");
  clear();
  const nothing = await deliverSales(cfgV);
  check("shop: a run with nothing paid is one call through the door and no Discord call", nothing.pending === 0 && calls.length === 0 && doorLog.length === 1);
  moneyIn(book[0].order);
  clear();
  const paidQr = kept(THREAD)[0].id;
  const delivery1 = await deliverSales(cfgV);
  const code1 = kept(THREAD)[0];
  check("shop: a paid sale is written in its thread with the code and the download link, the QR is deleted, and it is reported", delivery1.sent.join() === book[0].order && kept(THREAD).length === 1 && calls.some((c) => c.method === "DELETE" && c.path === `/channels/${THREAD}/messages/${paidQr}`) && code1.content === `<@${BUYER}>` && code1.embeds[0].description === "Kode pembelianmu:\n```\nJOSE-TEST-0000-0001\n```" && JSON.stringify(code1.embeds).includes("[unduh di sini](https://example.test/jose.exe)") && JSON.stringify(asked("salesTold")) === JSON.stringify([[book[0].order]]) && !calls.some((c) => c.path === `/channels/${VERIFY}/threads`), { delivery1, t: kept(THREAD) });
  const takenOut = () => calls.filter((c) => c.method === "DELETE" && c.path.includes("/thread-members/")).map((c) => `${c.path.split("/")[2]}:${c.path.split("/")[4]}`).join();
  check("shop: once the code is there the owner is taken out of the thread, and only the owner", takenOut() === `${THREAD}:${OWNER}`, takenOut());
  clear();
  const delivery2 = await deliverSales(cfgV);
  check("shop: the next run has nothing left", delivery2.pending === 0 && calls.length === 0);

  // writing fails once
  shopOpen();
  await pressAs("jose:buy:new");
  nextThreads = [THREAD2];
  await pressAs("jose:buy:new", "en-US");
  await handleInteraction({ type: 3, locale: "en-US", member: { user: { id: "300000000000000003" } }, data: { custom_id: "jose:buy:new" } });
  moneyIn(book[0].order);
  moneyIn(book[1].order);
  clear();
  writeFail = (p) => (p === `/channels/${book[0].place}/messages` ? json({ message: "oops" }, 500) : null);
  const half = await deliverSales(cfgV);
  check("shop: only what was really written is reported", half.sent.join() === book[1].order && half.failed.join() === book[0].order && JSON.stringify(asked("salesTold")) === JSON.stringify([[book[1].order]]) && book[0].told === false, half);
  check("shop: a sale that could not be written keeps the owner in its thread", takenOut() === `${book[1].place}:${OWNER}`, takenOut());
  check("shop: the buyer's language is the one under the QR, and codes never reach the log", /Your purchase code:/.test(JSON.stringify(kept(book[1].place!))) && !JSON.stringify(shopLog).includes("JOSE-TEST"));
  clear();
  const secondGo = await deliverSales(cfgV);
  check("shop: the run after sends it", secondGo.sent.join() === book[0].order && book[0].told && JSON.stringify(kept(book[0].place!)).includes("JOSE-TEST-0000-0001"));
  book[0].told = false;
  clear();
  await deliverSales(cfgV);
  check("shop: written but not reported: it is reported in the next run, not written twice", postsTo(book[0].place!).length === 0 && book[0].told);

  // a paid sale without a thread, or whose thread is gone
  shopOpen();
  book = [{ order: "lonelyOrder1", user: BUYER, renew: true, amount: 20050, place: null, paid: true, told: false, answer: { result: "renewed", paidUntil: Date.UTC(2027, 1, 5) } }];
  const waiting_ = await deliverSales(cfgV);
  check("shop: a paid sale without a thread is left alone for a moment, so that the button making one is not doubled", waiting_.sent.length === 0 && waiting_.failed.length === 0 && openedThreads().length === 0 && asked("salesTold").length === 0, waiting_);
  orderRows[0].created -= PLACE_WAIT + 1000;
  await deliverSales(cfgV);
  check("shop: with no thread one is made and told to the server, and a renewal writes the new date and no code", openedThreads().length === 1 && /perpanjang/.test((openedThreads()[0].body as { name: string }).name) && book[0].place === THREAD && /aktif sampai <t:1801785600:D>/.test(JSON.stringify(kept(THREAD))) && !/Kode pembelianmu/.test(JSON.stringify(kept(THREAD))) && book[0].told);
  check("shop: a thread made for a sale that is already paid never has the owner", calls.every((c) => !c.path.endsWith(`/thread-members/${OWNER}`)) && calls.some((c) => c.method === "PUT" && c.path.endsWith(`/thread-members/${BUYER}`)));
  book[0].told = false;
  clear();
  gone.add(THREAD);
  nextThreads = [THREAD2];
  await deliverSales(cfgV);
  check("shop: a deleted thread: a new one is made and written", book[0].place === THREAD2 && kept(THREAD2).length === 1 && book[0].told);
  shopOpen();
  book = [{ order: "ownBuyOrder1", user: OWNER, renew: false, amount: 20051, place: THREAD, paid: true, told: false, answer: { result: "code", code: "JOSE-TEST-2222-0000", months: 1, download: null } }];
  threads.add(THREAD);
  clear();
  await deliverSales(cfgV);
  check("shop: the owner buying for themself stays in the thread", book[0].told && takenOut() === "", takenOut());
  shopOpen();
  book = Array.from({ length: 12 }, (_, n) => ({ order: `many${n}Order`, user: BUYER, renew: false, amount: 20060 + n, place: null, paid: true, told: false, answer: { result: "code" as const, code: `JOSE-TEST-1111-${String(n).padStart(4, "0")}`, months: 1, download: null } }));
  orderRows = book.map((x) => ({ order: x.order, user: x.user, thread: null, kind: "n" as const, amount: null, message: null, delivered: false, created: 0 }));
  clear();
  const many = await deliverSales(cfgV, { first: "many11Order" });
  check("shop: many at once: a few per run (the asked one first), within the Worker's 50 calls even when each needs a thread", many.pending === 12 && many.sent.length === 4 && many.sent[0] === "many11Order" && calls.length + doorLog.length <= 50, { calls: calls.length, door: doorLog.length, many });

  // "I have paid"
  const paidPress = (locale = "id", who = BUYER, thread = THREAD) => {
    const message = kept(thread)[0];
    return handleInteraction({ type: 3, locale, channel_id: thread, member: { user: { id: who } }, message: { id: message.id, content: message.content, components: message.components }, data: { custom_id: buttonsOf(message)[0] } }) as Promise<Any>;
  };
  shopOpen();
  await pressAs("jose:buy:new");
  clear();
  const early = [await paidPress(), await paidPress(), await paidPress("id", OWNER)];
  const cards = kept(ORDERS);
  check("shop: 'I have paid' with nothing seen says the code comes by itself and that we were told", early.every((r) => r.data?.flags === 64 && r.data?.content === "🙀 Pembayaranmu belum terlihat. Kodenya dikirim di sini otomatis begitu masuk. Kami juga sudah diberi tahu. 🐾") && asked("confirmSale").length === 0, early);
  check("shop: pressed many times: one card in #pesanan-jose, with buyer, amount, thread and the owner's button, pinging only the owner", cards.length === 1 && cards[0].content === `<@${OWNER}>` && [`<@${BUYER}>`, "Rp 20.037", `<#${THREAD}>`, "Beli baru"].every((x) => JSON.stringify(cards[0].embeds).includes(x)) && buttonsOf(cards[0]).join() === `jose:ord:ok:id:${book[0].order}` && JSON.stringify((postsTo(ORDERS)[0]?.body as { allowed_mentions?: unknown } | undefined)?.allowed_mentions ?? { parse: [], users: [OWNER] }) === JSON.stringify({ parse: [], users: [OWNER] }) && fits(cards[0].embeds), cards);
  const press = (who = OWNER, action = "ok", order = book[0]?.order ?? "") => handleInteraction({ type: 3, locale: "id", member: { user: { id: who } }, message: { id: kept(ORDERS)[0]?.id ?? "700000000000000001", content: `<@${OWNER}>` }, data: { custom_id: `jose:ord:${action}:id:${order}` } }) as Promise<Any>;
  clear();
  const sneaky = [await press(BUYER), await press(BUYER, "new"), await press("300000000000000003")];
  check("shop: anybody but the owner pressing 'Uang masuk, kirim' gets nothing: confirmSale is not called and nothing is written", asked("confirmSale").length === 0 && calls.every((c) => c.method === "GET") && sneaky.every((r) => r.type === 4 && r.data?.flags === 64 && /Cuma pemilik/.test(r.data?.content ?? "")));
  confirmFails = true;
  const silent = await press();
  confirmFails = false;
  check("shop: a silent account server: press again, nothing written", silent.type === 4 && silent.data?.content === "Server JoSe tidak menjawab. Tekan lagi sebentar lagi." && kept(THREAD).length === 1);
  clear();
  const ok1 = await press();
  check("shop: the owner's press confirms the sale, writes the code in the thread and marks the card sent", JSON.stringify(asked("confirmSale")) === JSON.stringify([{ order: book[0].order }]) && kept(THREAD).length === 1 && JSON.stringify(kept(THREAD)).includes("JOSE-TEST-0000-0001") && ok1.type === 7 && ok1.data?.components?.length === 0 && /Terkirim/.test(ok1.data?.content ?? "") && !(ok1.data?.content ?? "").includes("JOSE-TEST"), ok1);
  clear();
  await press();
  check("shop: pressed twice: still one code in the thread", kept(THREAD).length === 1);
  shopOpen();
  await pressAs("jose:buy:new");
  await paidPress();
  const old = kept(THREAD)[0];
  const qrButtons = { ...old };
  moneyIn(book[0].order);
  clear();
  await deliverSales(cfgV);
  check("shop: paid while a card waits: the card loses its button by itself", buttonsOf(kept(ORDERS)[0]).length === 0 && /Terkirim otomatis/.test(kept(ORDERS)[0].content));
  channelMessages[THREAD] = [qrButtons, ...kept(THREAD)];
  clear();
  const late = await paidPress();
  check("shop: 'I have paid' after the code is there says so and makes no card", /Kodenya ada di thread ini/.test(late.data?.content ?? "") && postsTo(ORDERS).length === 0, late);
  shopOpen();
  await pressAs("jose:buy:new");
  moneyIn(book[0].order);
  clear();
  const atOnce = await paidPress("en-US");
  check("shop: 'I have paid' writes a paid sale at once, without waiting for the minute", /Your code is in this thread/.test(atOnce.data?.content ?? "") && kept(THREAD).length === 1 && postsTo(ORDERS).length === 0 && book[0].told);
  shopOpen();
  await pressAs("jose:buy:new");
  clear();
  writeFail = (p) => (p === `/channels/${ORDERS}/messages` ? json({ message: "Missing Access", code: 50001 }, 403) : null);
  const untold = await paidPress();
  check("shop: when the owner cannot be told, the answer does not claim it", /belum terlihat/.test(untold.data?.content ?? "") && !/diberi tahu/.test(untold.data?.content ?? ""));

  // renewal that cannot be added
  shopOpen();
  await pressAs("jose:buy:renew");
  await paidPress();
  unclear = true;
  clear();
  const held = await press();
  check("shop: held: the buyer gets nothing and the owner gets 'Kirim kode baru'", postsTo(THREAD).length === 0 && held.type === 7 && flat(held) === `jose:ord:new:id:${book[0].order}` && /tidak bisa ditambahkan/.test(held.data?.content ?? ""), held);
  clear();
  const fresh = await press(OWNER, "new");
  check("shop: 'Kirim kode baru' asks with asNew and writes a code", JSON.stringify(asked("confirmSale")) === JSON.stringify([{ order: book[0].order, asNew: true }]) && JSON.stringify(kept(THREAD)).includes("JOSE-TEST-0000-0001") && fresh.type === 7 && fresh.data?.components?.length === 0, fresh);
  clear();
  const unknown = await press(OWNER, "ok", "noSuchOrder99");
  check("shop: a sale older than 90 days: the card says so and loses its button", unknown.type === 7 && /90 hari/.test(unknown.data?.content ?? "") && unknown.data?.components?.length === 0);

  // "QR baru"
  const press_ = (id: string, message: Kept, who = BUYER, locale = "id") => handleInteraction({ type: 3, locale, channel_id: THREAD, member: { user: { id: who } }, message: { id: message.id, content: message.content, components: message.components }, data: { custom_id: id } }) as Promise<Any>;
  const newQr = (message: Kept, who = BUYER) => press_(buttonsOf(message).find((x) => x.startsWith("jose:pay:new:"))!, message, who);
  const patchedWithPicture = () => calls.filter((c) => (c.method === "PATCH" || c.method === "POST") && (c.body as { files?: string[] } | undefined)?.files);
  const deletedIn = (thread: string) => calls.filter((c) => c.method === "DELETE" && c.path.startsWith(`/channels/${thread}/messages/`)).map((c) => c.path.split("/")[4]);
  shopOpen();
  await pressAs("jose:buy:new");
  const firstQr = kept(THREAD)[0];
  const firstId = firstQr.id;
  clear();
  clock += 20 * MIN; // run out
  const renewedQr = await newQr(firstQr);
  const T2 = Math.floor((clock + 15 * MIN) / 1000);
  check("shop: 'QR baru' sends a fresh QR with a new time and deletes the old one, no second thread", patchedWithPicture().length === 1 && patchedWithPicture()[0].method === "POST" && deletedIn(THREAD).join() === firstId && kept(THREAD).length === 1 && kept(THREAD)[0].id !== firstId && kept(THREAD)[0].embeds[0].description!.includes(`<t:${T2}:t>`) && buttonsOf(kept(THREAD)[0]).length === 2 && openedThreads().length === 0 && book.length === 1 && renewedQr.data?.flags === 64 && (renewedQr.data?.content ?? "").includes(`<t:${T2}:t>`), { renewedQr, calls: calls.map((c) => `${c.method} ${c.path}`) });
  clear();
  await newQr(kept(THREAD)[0], OWNER);
  check("shop: a new QR is for the buyer the message names, whoever presses", JSON.stringify(asked("openSale")) === JSON.stringify([{ user: BUYER, renew: false }]) && book.length === 1);
  moneyIn(book[0].order);
  clear();
  const tooLate = await newQr(kept(THREAD)[0]);
  check("shop: 'QR baru' on something already paid sends the code and opens no second sale", asked("openSale").length === 0 && book.length === 1 && patchedWithPicture().length === 0 && /pembayaranmu sudah masuk/.test(tooLate.data?.content ?? "") && JSON.stringify(kept(THREAD)).includes("JOSE-TEST-0000-0001"), tooLate);
  shopOpen();
  await pressAs("jose:buy:renew");
  unclear = true;
  clear();
  const noMore = await newQr(kept(THREAD)[0]);
  check("shop: 'QR baru' for a renewal that no longer can be: shown both ways instead", JSON.stringify(asked("openSale")) === JSON.stringify([{ user: BUYER, renew: true }]) && card(noMore).includes("Akunmu bertambah 1 bulan.") && patchedWithPicture().length === 0);
  shopOpen();
  await pressAs("jose:buy:new");
  book[0].user = "999999999999999999"; // the old sale is gone for this member: the server makes another
  clear();
  await newQr(kept(THREAD)[0]);
  check("shop: when the server makes another sale for the new QR, it belongs to the same thread", book.length === 2 && book[1].place === THREAD && openedThreads().length === 0 && buttonsOf(kept(THREAD)[0])[0] === `jose:pay:done:n:id:${book[1].amount}:${book[1].order}`);

  // the reminder, five minutes before
  shopOpen();
  await pressAs("jose:buy:new");
  clear();
  clock += 9 * MIN;
  const tooSoon = await remindSales(cfgV);
  check("shop: no reminder with more than 5 minutes left (one call through the door, no Discord call)", tooSoon.pending === 0 && calls.length === 0 && doorLog.length === 1);
  clock += 2 * MIN;
  clear();
  writeFail = (p) => (p === `/channels/${THREAD}/messages` ? json({ message: "oops" }, 500) : null);
  const notWritten = await remindSales(cfgV);
  check("shop: a reminder that could not be written is not reported", notWritten.failed.length === 1 && asked("salesReminded").length === 0);
  clear();
  const reminded = await remindSales(cfgV);
  const nudge = kept(THREAD)[1];
  const left = Math.floor(book[0].until! / 1000);
  const nudgeSent = postsTo(THREAD)[0]?.body as { allowed_mentions: unknown; nonce: string };
  check("shop: the reminder mentions the buyer only, says when it runs out, and has 'QR baru'", reminded.sent.join() === book[0].order && nudge.content === `<@${BUYER}> 😼 Meong! QR kamu habis <t:${left}:R>. Masih mau beli? Bayar sekarang, atau tekan **QR baru**. Sudah bayar? Tunggu saja, kodenya dikirim otomatis. 🐾` && JSON.stringify(nudgeSent.allowed_mentions) === JSON.stringify({ parse: [], users: [BUYER] }) && nudgeSent.nonce.length <= 25 && buttonsOf(nudge).join() === `jose:pay:new:n:id:${book[0].order}` && JSON.stringify(asked("salesReminded")) === JSON.stringify([[book[0].order]]), { nudge, reminded });
  clear();
  await remindSales(cfgV);
  check("shop: one reminder per QR", postsTo(THREAD).length === 0);
  const beforeNudge = kept(THREAD)[0].id;
  clear();
  await newQr(nudge);
  check("shop: 'QR baru' on the reminder sends a new QR and deletes both the old QR and the reminder", patchedWithPicture().length === 1 && deletedIn(THREAD).sort().join() === [beforeNudge, nudge.id].sort().join() && kept(THREAD).length === 1 && buttonsOf(kept(THREAD)[0]).length === 2, { deleted: deletedIn(THREAD), left: kept(THREAD).map((m) => m.id) });
  clock += 11 * MIN;
  clear();
  await remindSales(cfgV);
  check("shop: a QR opened again is reminded of again", postsTo(THREAD).length === 1);
  moneyIn(book[0].order);
  clear();
  await deliverSales(cfgV);
  check("shop: after payment neither the QR nor a reminder is left in the thread", kept(THREAD).length === 1 && buttonsOf(kept(THREAD)[0]).length === 0, kept(THREAD));
  shopOpen();
  await pressAs("jose:buy:new");
  moneyIn(book[0].order);
  clock += 11 * MIN;
  clear();
  await remindSales(cfgV);
  check("shop: whoever has paid is not reminded", postsTo(THREAD).length === 0);
  shopOpen();
  await handleInteraction({ type: 3, locale: "en-US", member: { user: { id: BUYER } }, data: { custom_id: "jose:buy:renew" } });
  clock += 11 * MIN;
  clear();
  await remindSales(cfgV);
  check("shop: a renewal is reminded as one, in the buyer's language", /Your QR runs out <t:\d+:R>\. Still want to renew\?/.test(kept(THREAD)[1]?.content ?? "") && buttonsOf(kept(THREAD)[1])[0] === `jose:pay:new:r:en:${book[0].order}`, kept(THREAD)[1]);
  shopOpen();
  await pressAs("jose:buy:new");
  clock += 11 * MIN;
  gone.add(THREAD);
  clear();
  const lost = await remindSales(cfgV);
  check("shop: a deleted thread counts as reminded, and no thread is made for a reminder", lost.sent.length === 1 && openedThreads().length === 0 && postsTo(THREAD).length === 0 && asked("salesReminded").length === 1);

  // ---- the wallet ----
  const threadName_ = () => (openedThreads()[0]?.body as { name?: string } | undefined)?.name ?? "";
  shopOpen();
  clear();
  const toppedUp = await pressAs("jose:top:60");
  const topSale = book[0];
  const topQr = kept(THREAD)[0];
  check("wallet: a top-up button opens a QR for that amount in a private thread of its own", JSON.stringify(asked("openTopUp")) === JSON.stringify([{ user: BUYER, amount: 60000 }]) && /^JoSe isi saldo · /.test(threadName_()) && book[0].place === THREAD && topQr.embeds[0].title === "😺 Meong! Isi saldo Rp 60.000" && topQr.embeds[0].description!.includes("**Rp 60.037**. Semuanya masuk saldo.") && buttonsOf(topQr).join() === `jose:pay:done:t:id:60037:${topSale.order},jose:pay:new:t:id:60000:${topSale.order}` && card(toppedUp).includes(`<#${THREAD}>`) && orderRows[0]?.kind === "t", { topQr, rows: orderRows });
  check("wallet: its buttons are answered in time", defer(3, "jose:top:60")?.type === 5 && defer(3, `jose:pay:done:t:id:60037:${topSale.order}`)?.type === 5 && defer(3, "jose:buy:new:qr")?.type === 5 && defer(3, "jose:w:pay:n:abc")?.type === 6 && defer(3, "jose:wallet:open")?.type === 5 && defer(3, "jose:wallet:open")?.ephemeral === true);
  const topPaid = await paidPress();
  check("wallet: 'I have paid' for a top-up not seen yet says so, and the card says it is a top-up", /Saldonya masuk di sini/.test(topPaid.data?.content ?? "") && JSON.stringify(kept(ORDERS)[0]?.embeds).includes("👛 Isi saldo"), { topPaid, cards: kept(ORDERS) });
  clock += 11 * MIN;
  clear();
  await remindSales(cfgV);
  const topNudge = kept(THREAD).at(-1)!;
  check("wallet: the reminder of a top-up offers the same amount again", topNudge.content.includes("Masih mau isi saldo?") && buttonsOf(topNudge).join() === `jose:pay:new:t:id:60000:${topSale.order}`, topNudge);
  clear();
  await newQr(topNudge);
  check("wallet: its 'QR baru' asks for the chosen amount and leaves one QR", JSON.stringify(asked("openTopUp")) === JSON.stringify([{ user: BUYER, amount: 60000 }]) && kept(THREAD).length === 1 && book.length === 1);
  moneyIn(topSale.order);
  clear();
  const topDelivery = await deliverSales(cfgV);
  const inMsg = kept(THREAD)[0];
  check("wallet: a paid top-up: 'saldo masuk' in the thread, the QR deleted, reported, and buy/renew buttons under it", topDelivery.sent.join() === topSale.order && kept(THREAD).length === 1 && inMsg.embeds[0].title === "😻 Purr... saldo masuk!" && inMsg.embeds[0].description!.includes("**Rp 60.037** masuk dompetmu") && buttonsOf(inMsg).join() === "jose:buy:new,jose:buy:renew,jose:wallet:open" && JSON.stringify(asked("salesTold")) === JSON.stringify([[topSale.order]]), { inMsg, topDelivery });
  topSale.told = false;
  clear();
  await deliverSales(cfgV);
  check("wallet: not written twice when the report was lost", postsTo(THREAD).length === 0 && topSale.told);

  // paying from the balance
  shopOpen();
  await pressAs("jose:buy:renew"); // a QR left open
  balance = 45_037;
  clear();
  const asking = await pressAs("jose:buy:new");
  const payId_ = flat(asking).split(",")[0];
  check("wallet: with enough balance Beli asks once before taking it, and opens no sale", asked("openSale").length === 0 && asked("payFromWallet").length === 0 && card(asking).includes("Bayar **Rp 20.000** dari saldo untuk JoSe 1 bulan?") && /^jose:w:pay:n:[\w-]{16}$/.test(payId_) && flat(asking).endsWith(",jose:buy:new:qr"), asking);
  const request = payId_.split(":")[4];
  nextThreads = [THREAD2];
  const openQrThread = book[0].place!;
  clear();
  const paidOut = (await pressAs(payId_)) as Any;
  check("wallet: paying makes the thread, writes the code there at once and links to it", JSON.stringify(asked("payFromWallet")) === JSON.stringify([{ user: BUYER, renew: false, request }]) && openedThreads().length === 1 && /^JoSe beli · /.test(threadName_()) && book[1].place === THREAD2 && kept(THREAD2).length === 1 && JSON.stringify(kept(THREAD2)).includes("JOSE-TEST-0000-0002") && book[1].told && paidOut.type === 7 && card(paidOut).includes(`<#${THREAD2}>`), { paidOut, t: kept(THREAD2), calls: calls.map((c) => `${c.method} ${c.path}`) });
  check("wallet: the owner is not put in a thread that is already paid, and the QR still open is deleted", !calls.some((c) => c.path.endsWith(`/thread-members/${OWNER}`) && c.method === "PUT") && kept(openQrThread).length === 0);
  clear();
  await pressAs(payId_);
  check("wallet: pressed again: the same request, no second thread and no second code", asked("payFromWallet").length === 1 && openedThreads().length === 0 && kept(THREAD2).length === 1 && book.length === 2);
  balance = 5_000;
  const short = (await pressAs("jose:w:pay:r:someRequest00000")) as Any;
  check("wallet: not enough: the balance and the price, with top up or a QR", short.type === 7 && card(short).includes("Saldo kamu **Rp 5.000**, harganya **Rp 20.000**") && flat(short) === "jose:wallet:open,jose:buy:renew:qr", short);
  clear();
  await pressAs("jose:buy:new");
  check("wallet: with too little balance Beli shows the QR at once", asked("openSale").length === 1);
  balance = 60_000;
  clear();
  await pressAs("jose:buy:new:qr");
  check("wallet: 'Bayar pakai QR' goes to the QR without asking again", asked("wallet").length === 0 && asked("openSale").length === 1);
  unclear = true;
  const noRenewal = await pressAs("jose:w:pay:r:someRequest00001");
  check("wallet: cannot_renew from the balance says the same as from a QR", card(noRenewal).includes("Akunmu bertambah 1 bulan."), noRenewal);
  unclear = false;
  walletDown = true;
  const stuck = await pressAs("jose:w:pay:n:someRequest00002");
  check("wallet: a silent server: press again, it is never taken twice", /tidak akan terpotong dua kali/.test(stuck.data?.content ?? "") && asked("payFromWallet").slice(-2).length === 2, stuck);
  clear();
  await pressAs("jose:buy:new");
  check("wallet: a balance that cannot be read does not stop a QR purchase", asked("openSale").length === 1);

  // the wallet screen
  shopOpen();
  balance = 45_037;
  walletLines = [
    { at: Date.UTC(2026, 11, 23), amount: -20_000, what: "buy" },
    { at: Date.UTC(2026, 11, 22), amount: 60_037, what: "topup" },
  ];
  const walletCard = await handleInteraction({ type: 3, locale: "id", guild_id: GUILD, member: { user: { id: BUYER, username: "budi" } }, data: { custom_id: "jose:wallet:open" } });
  const walletJson = JSON.stringify(walletCard);
  check("wallet: the screen shows the server's balance and lines, says Discord and Telegram are apart, and has four top-up buttons", walletJson.includes("Saldo: **Rp 45.037**") && walletJson.includes("**−Rp 20.000** · Beli JoSe") && walletJson.includes("**+Rp 60.037** · Isi saldo") && walletJson.includes("Saldo Discord dan Telegram terpisah") && [20, 60, 100, 200].every((n) => walletJson.includes(`"custom_id":"jose:top:${n}"`)) && !/uang kembali|ditarik/i.test(walletJson), walletCard);
  guildChannels = withVerify;
  const closedWallet = JSON.stringify(await handleInteraction({ type: 3, locale: "id", guild_id: GUILD, member: { user: { id: BUYER, username: "budi" } }, data: { custom_id: "jose:wallet:open" } }));
  const closedTop = await pressAs("jose:top:20");
  check("wallet: with sales closed there is no top-up, the balance still shows", closedWallet.includes("Rp 45.037") && !closedWallet.includes("jose:top:") && /lagi tutup/.test(closedTop.data?.content ?? "") && asked("openTopUp").length === 0, closedWallet);
  guildChannels = shopChannels;
  shopOpen();
  admin = "never";
  await pressAs("jose:buy:new");
  check("admin: null (JoSe Admin not heard of yet) is not 'off': the usual QR, and the owner is told of the order", !JSON.stringify(kept(THREAD)).includes("lagi mati") && kept(ORDERS).length === 1, kept(ORDERS));
  admin = "on";

  const every = (["id", "en"] as const).flatMap((l) => [
    qrMessage(l, "topup", BUYER, "abc", 200999, clock, "qris.png"),
    reminderMessage(l, "topup", BUYER, "abc", clock, 200000),
    topUpMessage(l, BUYER, 200999, 999999, "x".repeat(64)),
    walletAsk(l, "new", 999999, "x".repeat(16)),
    walletAsk(l, "renew", 999999, "x".repeat(16)),
    notEnoughMessage(l, "renew", 5000, 20000),
    walletPaidMessage(l, GUILD, THREAD),
    paidCard({ owner: OWNER, buyer: BUYER, renew: false, topup: true, amount: 200999, thread: THREAD, lang: l, order: "x".repeat(64) }),
    offerMessage(l, { canRenew: true, paidUntil: 1 }),
    offerMessage(l, { canRenew: false, paidUntil: null }),
    threadNote(l, "placed", GUILD, THREAD),
    threadNote(l, "open", GUILD, THREAD),
    cannotRenewMessage(l),
    qrMessage(l, "new", BUYER, "abc", 20999, clock, "qris.png"),
    qrMessage(l, "renew", BUYER, "abc", 20999, clock, "qris.png"),
    reminderMessage(l, "new", BUYER, "abc", clock),
    reminderMessage(l, "renew", BUYER, "abc", clock),
    reminderMessage(l, null, BUYER, "abc", clock),
    codeMessage(l, BUYER, "JOSE-TEST-0000-0001", "https://example.test/" + "a".repeat(600)),
    codeMessage(l, BUYER, "JOSE-TEST-0000-0001", null),
    renewedMessage(l, BUYER, 1),
    paidCard({ owner: OWNER, buyer: BUYER, renew: true, amount: 20999, thread: THREAD, lang: l, order: "x".repeat(64) }),
    verifyPanel(true),
  ]);
  check("shop: every card fits Discord's limits, in both languages", every.every((m) => (m.embeds ? fits(m.embeds as Card[]) : (m.content?.length ?? 0) <= 2000)), every.filter((m) => m.embeds && !fits(m.embeds as Card[])).map((m) => m.embeds?.[0].title));
  const longest = [qrMessage("id", "new", BUYER, "x".repeat(64), 999999, clock, "f"), reminderMessage("id", "new", BUYER, "x".repeat(64), clock), paidCard({ owner: OWNER, buyer: BUYER, renew: false, amount: 1, thread: THREAD, lang: "id", order: "x".repeat(64) })];
  check("shop: even the longest order number fits in a button id", !/"custom_id":"[^"]{101,}"/.test(JSON.stringify(longest)));
  check("shop: nothing a buyer reads promises a refund, and no text names the owner's agents", !/refund|uang kembali|dikembalikan|\b(Moy|Agot|Tole|Mocca)\b/i.test(JSON.stringify(every)));

  // ---- the shop menu (jose-menu.ts): the same six screens as in Telegram ----
  shopOpen();
  type Node = { type: number; content?: string; custom_id?: string; url?: string; style?: number; label?: string; items?: { media: { url: string } }[]; components?: Node[]; accessory?: Node; media?: { url: string } };
  const nodes = (list: Node[] | undefined): Node[] => (list ?? []).flatMap((n) => [n, ...nodes(n.components), ...(n.accessory ? [n.accessory] : [])]);
  const partsOf = (r: unknown) => nodes((r as { data?: { components?: Node[] } }).data?.components);
  const btnIds = (r: unknown) => partsOf(r).filter((n) => n.type === 2 && n.custom_id).map((n) => n.custom_id).join();
  const words = (r: unknown) => partsOf(r).filter((n) => n.type === 10).map((n) => n.content).join("\n");
  const pics = (r: unknown) => partsOf(r).filter((n) => n.type === 12).flatMap((n) => n.items!.map((x) => x.media.url));
  const flagsOf = (r: unknown) => (r as { data?: { flags?: number } }).data?.flags;
  const run = (name: string, locale = "id", who = BUYER) => handleInteraction({ type: 2, locale, guild_id: GUILD, member: { user: { id: who, username: "budi", global_name: "Budi **@everyone**" } }, data: { name } }) as Promise<Any>;
  const tap = (id: string, locale = "id", who = BUYER) => handleInteraction({ type: 3, locale, guild_id: GUILD, member: { user: { id: who, username: "budi" } }, data: { custom_id: id } }) as Promise<Any>;

  for (const [name, screen] of [["start", "home"], ["products", "products"], ["wallet", "wallet"], ["profile", "profile"], ["history", "history"], ["recover", "recover"]] as const) {
    const r = await run(name);
    const all = partsOf(r);
    check(`menu: /${name} is a private card with its banner, within Discord's limits`, r.type === 4 && flagsOf(r) === 32768 + 64 && pics(r)[0] === banner(screen, "id") && all.length <= 40 && words(r).length <= 4000 && all.filter((n) => n.type === 1).every((n) => n.components!.length >= 1 && n.components!.length <= 5) && all.filter((n) => n.type === 2).every((n) => (n.label ?? "").length <= 80 && (n.custom_id ?? "").length <= 100) && (r.data as { content?: string; embeds?: unknown }).content === undefined, r);
    check(`menu: /${name} is answered after 'thinking', privately`, deferralOf({ ...live, member, type: 2, data: { name } })?.type === 5 && deferralOf({ ...live, member, type: 2, data: { name } })?.ephemeral === true);
  }
  const home = await run("start");
  check("menu: home has buy, renew and the five screens, and greets by mention without pinging", btnIds(home) === "jose:buy:new,jose:buy:renew,jose:menu:products,jose:menu:wallet,jose:menu:profile,jose:menu:history,jose:menu:recover" && words(home).includes(`<@${BUYER}>`) && JSON.stringify((home.data as { allowed_mentions?: unknown }).allowed_mentions) === '{"parse":[]}', home);
  const homeEn = await run("start", "en-US");
  check("menu: in English for an English client", /welcome to Jompt/.test(words(homeEn)) && pics(homeEn)[0] === banner("home", "en"));
  const productsCard = await tap("jose:menu:products");
  check("menu: a button changes the same card", productsCard.type === 7 && flagsOf(productsCard) === 32768 && /Minimal dua akun Muse/.test(words(productsCard)) && pics(productsCard).length === 4 && btnIds(productsCard).includes("jose:menu:home"), productsCard);
  check("menu: a card button updates later (type 6), the open button and 'send again' make a new private answer", deferralOf({ ...live, member, type: 3, data: { custom_id: "jose:menu:products" } })?.type === 6 && deferralOf({ ...live, member, type: 3, data: { custom_id: "jose:menu:open" } })?.type === 5 && deferralOf({ ...live, member, type: 3, data: { custom_id: "jose:send:abc" } })?.ephemeral === true);
  const opened = await tap("jose:menu:open");
  check("menu: the button in #verifikasi opens a card of one's own", opened.type === 4 && flagsOf(opened) === 32768 + 64 && pics(opened)[0] === banner("home", "id"));
  check("menu: pictures of all screens are files in public/jose/menu, in both languages", SCREENS.every((x) => (["id", "en"] as const).every((l) => existsSync(`public${new URL(banner(x, l)).pathname}`))));
  calls.length = 0;
  await finishInteraction({ type: 2, locale: "id", guild_id: GUILD, application_id: "111222333444555666", token: "tok", member: { user: { id: BUYER } }, data: { name: "wallet" } } as Interaction, { type: 5, ephemeral: true });
  const finished = calls.find((c) => c.path === "/webhooks/111222333444555666/tok/messages/@original")?.body as { flags?: number; components?: unknown[] } | undefined;
  check("menu: the finished answer keeps the layout mark, or Discord would refuse the card", finished?.flags === 32768 && Array.isArray(finished.components), finished);

  // profile, history, send again
  customerAnswer = { canRenew: true, paidUntil: Date.UTC(2027, 0, 24) };
  doorLog.length = 0;
  const me = await run("profile");
  check("menu: the profile asks the account server about this member, shows the end date, and the name cannot ping", JSON.stringify(doorLog) === JSON.stringify([{ fn: "customer", arg: { user: BUYER } }]) && /✅ aktif sampai <t:\d+:D>/.test(words(me)) && !words(me).includes("@everyone") && btnIds(me).startsWith("jose:buy:renew") && partsOf(me).some((n) => n.type === 11 && n.media!.url.startsWith("https://cdn.discordapp.com/")), me);
  const empty = await run("history");
  check("menu: history says so when there is nothing", /Belum ada pesanan/.test(words(empty)));
  await pressAs("jose:buy:new");
  const mine = orderRows[0];
  check("menu: a sale opened in the shop is noted for the history", orderRows.length === 1 && mine.user === BUYER && mine.thread === THREAD && mine.amount === 20037 && !mine.delivered, orderRows);
  const waiting = await run("history");
  check("menu: history shows the open order as waiting", /Rp 20\.037/.test(words(waiting)) && /menunggu pembayaran/.test(words(waiting)) && !btnIds(waiting).includes("jose:menu:recover"), words(waiting));
  moneyIn(book[0].order);
  clear();
  const listed = await run("recover");
  check("menu: recover first writes what is paid and not yet written, then offers it", orderRows[0].delivered && orderRows[0].message !== null && kept(THREAD).length === 1 && btnIds(listed) === `jose:send:${mine.order},jose:menu:home`, { rows: orderRows, listed: btnIds(listed) });
  clear();
  const resent = await tap(`jose:send:${mine.order}`);
  check("menu: sending again shows the code from the thread to the buyer alone, with the download button, and writes nothing new", resent.type === 4 && flagsOf(resent) === 64 && JSON.stringify(resent.data).includes("JOSE-TEST-0000-0001") && JSON.stringify(resent.data).includes("https://example.test/jose.exe") && calls.every((c) => c.method === "GET") && kept(THREAD).length === 1, resent);
  check("menu: the code is not kept by the bot and not logged", !JSON.stringify(orderRows).includes("JOSE-TEST") && !JSON.stringify(shopLog).includes("JOSE-TEST"));
  const thief = await tap(`jose:send:${mine.order}`, "id", "300000000000000003");
  check("menu: somebody else cannot have it sent", !JSON.stringify(thief).includes("JOSE-TEST") && /tidak bisa diambil/.test(thief.data?.content ?? ""), thief);
  gone.add(THREAD);
  const deletedThread = await tap(`jose:send:${mine.order}`);
  check("menu: a deleted thread: the buyer is told", /tidak bisa diambil/.test(deletedThread.data?.content ?? ""));
  gone.delete(THREAD);
  guildChannels = withVerify;
  const closedHome = await run("start");
  check("menu: with sales closed there are no buy buttons", !btnIds(closedHome).includes("jose:buy") && /lagi tutup/.test(words(closedHome)));
  guildChannels = shopChannels;
  const dmStart = (await handleInteraction({ type: 2, locale: "id", user: { id: BUYER }, data: { name: "start" } })) as Reply;
  check("menu: not outside the Jompt server", /hanya|server Jompt/i.test(dmStart.data?.content ?? ""), dmStart);
  check("menu: no text promises a refund or names the owner's agents", !/refund|uang kembali|dikembalikan|\b(Moy|Agot|Tole|Mocca)\b/i.test(JSON.stringify((["id", "en"] as const).flatMap((l) => SCREENS.map((x) => menuMessage(x, l, { user: BUYER, name: "A", avatar: "https://cdn.discordapp.com/embed/avatars/0.png", selling: true, account: null, orders: [] }))))));

  // ---- JoSe Admin (jose-admin.ts) ----
  const ownerCards = () => kept(ORDERS);
  const titled = (words: string) => ownerCards().filter((m) => m.embeds?.[0]?.title?.includes(words));
  shopOpen();
  admin = "unsaid";
  await pressAs("jose:buy:new");
  await pressAs("jose:buy:new");
  check("admin: a server that does not report JoSe Admin: one card for a new order, pinging only the owner", ownerCards().length === 1 && titled("Pesanan baru").length === 1 && ownerCards()[0].content === `<@${OWNER}>` && JSON.stringify(ownerCards()[0].embeds).includes(`<@${BUYER}>`), ownerCards());
  // Off: nothing can be sold or paid. What was open before is taken back.
  shopOpen();
  admin = "on";
  await pressAs("jose:buy:new");
  const before = kept(THREAD)[0];
  const [newButton, paidButton] = [buttonsOf(before)[1], buttonsOf(before)[0]];
  admin = "off";
  balance = 45_000;
  clear();
  const refused = [await pressAs("jose:buy:new"), await pressAs("jose:buy:renew"), await pressAs("jose:buy:new:qr"), await pressAs("jose:top:20"), await pressAs("jose:w:pay:n:abc123")];
  check(
    "admin: off: buying, renewing, topping up and paying from the balance are all closed, and nothing is made or paid",
    refused.every((r) => /pembayaran lagi ditutup/.test(r.data?.content ?? "")) && asked("openSale").length === 0 && asked("openTopUp").length === 0 && asked("payFromWallet").length === 0 && !calls.some((c) => c.method === "POST"),
    refused,
  );
  const inThread = (customId: string) => handleInteraction({ type: 3, locale: "id", channel_id: THREAD, member: { user: { id: BUYER } }, message: { id: before.id, content: before.content, components: before.components }, data: { custom_id: customId } }) as Promise<Any>;
  clear();
  const offNew = await inThread(newButton);
  check("admin: off: 'QR baru' gives no QR", /pembayaran lagi ditutup/.test(offNew.data?.content ?? "") && asked("openSale").length === 0 && postsTo(THREAD).length === 0, offNew);
  const offPaid = await inThread(paidButton);
  check("admin: off: I have paid says it is checked by hand, with the owner's card", /harus dicek manual/.test(offPaid.data?.content ?? "") && !/otomatis begitu masuk/.test(offPaid.data?.content ?? "") && ownerCards().length === 1, offPaid);
  clock += 11 * MIN;
  clear();
  await remindSales(cfgV);
  check("admin: off: no reminder that says to pay, and it is not reported as sent", postsTo(THREAD).length === 0 && asked("salesReminded").length === 0);
  admin = "on";
  await remindSales(cfgV);
  check("admin: back on: the reminder follows", kept(THREAD).length === 2 && asked("salesReminded").length === 1, kept(THREAD));
  clear();
  const taken = await closeOpenQrs(cfgV);
  const closedQr = kept(THREAD)[0];
  check(
    "admin: just off: the QR's picture is taken off, its buttons stay, the reminder is deleted and nobody is notified",
    taken === 1 && kept(THREAD).length === 1 && /pembayaran lagi ditutup/.test(closedQr.embeds[0]?.title ?? "") && !closedQr.embeds[0]?.image && buttonsOf(closedQr).join() === [paidButton, newButton].join() && !calls.some((c) => c.method === "POST"),
    kept(THREAD),
  );
  clear();
  check("admin: just off: the next run leaves it as it is", (await closeOpenQrs(cfgV)) === 0 && !calls.some((c) => c.method !== "GET"), calls.map((c) => c.method));
  clear();
  await inThread(newButton);
  check("admin: back on: 'QR baru' gives a new QR and the closed one leaves", kept(THREAD).length === 1 && kept(THREAD)[0].id !== closedQr.id && Boolean(kept(THREAD)[0].embeds[0]?.image), kept(THREAD));
  const t = Date.now();
  check("admin: off after 2.5 minutes of silence; the open QRs are taken back only just then", !justDown(t - 2 * MIN, t) && justDown(t - 3 * MIN, t) && !justDown(t - 60 * MIN, t) && !justDown(null, t));
  admin = "on";
  shopOpen();
  resetAdminWatch();
  clear();
  const noon = Date.UTC(2026, 11, 24, 5, 3); // not a 10th minute
  const dead = noon - 30 * MIN;
  const silentRuns = [await watchAdmin(cfgV, undefined, noon), await watchAdmin(cfgV, noon - MIN, noon)];
  check("admin: nothing to say costs no call to Discord", silentRuns.join() === "skipped,up" && calls.length === 0, silentRuns);
  await watchAdmin(cfgV, dead, noon);
  await watchAdmin(cfgV, dead, noon + MIN);
  resetAdminWatch(); // another copy of the Worker finds the card there
  await watchAdmin(cfgV, dead, noon + 2 * MIN);
  check("admin: silent: one card for the owner, not one a minute", ownerCards().length === 1 && titled(DOWN_TITLE).length === 1 && ownerCards()[0].content === `<@${OWNER}>`, ownerCards());
  await watchAdmin(cfgV, noon + 3 * MIN, noon + 3 * MIN);
  await watchAdmin(cfgV, noon + 10 * MIN, noon + 10 * MIN);
  check("admin: back: the owner is told once, and the old card no longer says it is off", ownerCards().length === 2 && titled("aktif lagi").length === 1 && titled(DOWN_TITLE).length === 0 && titled("sempat mati").length === 1, ownerCards());

  console.error = silenced;
  guildChannels = channelsBefore;
  channelMessages = {};
  threads.clear();
  gone.clear();
  nextThreads = [];
  writeFail = () => null;
  akunHooks.door = undefined;
  calls.length = 0;
  doorLog.length = 0;

  // ---- the channel check (cron every 10 minutes) ----
  const defsForSync = commandDefinitions() as Parameters<typeof commandsInSync>[1];
  const at = Date.UTC(2026, 11, 22, 12, 0, 0);
  const sf = (n: number) => String(BigInt("300000000000000000") + BigInt(n));
  const msgAt = (n: number, who: string, content: string, extra: Record<string, unknown> = {}) => ({ id: sf(n), content, timestamp: new Date(at - 5 * 60_000).toISOString(), type: 0, author: { id: who }, ...extra });
  channelMessages = {
    [CH.qa]: [
      msgAt(1, "201", "Berapa harganya?"),
      msgAt(2, "202", "JoSe crash waktu dibuka, kenapa ya?"),
      msgAt(3, "203", "password: Abc12345"),
      msgAt(4, "204", "berapa laptop bisa dipakai?", { type: 19, message_reference: { message_id: sf(1) } }),
      msgAt(5, OWNER, "Berapa harga?"),
      msgAt(6, "206", "Berapa harga?", { timestamp: new Date(at - 15 * 60_000).toISOString() }),
      msgAt(7, "207", "halo semua"),
      msgAt(8, "208", "Berapa harganya?", { author: { id: "208", bot: true } }),
      msgAt(9, "209", "Joined the server", { type: 7 }),
    ],
    [CH.chat]: [msgAt(11, "211", "kode pembelian saya: AB12CD34"), msgAt(12, "212", "lupa kata sandi gimana ya?")],
    [CH.ideas]: [msgAt(21, "221", "kirim ke kamu: user@mail.com:Secret123")],
  };
  knownCommands = [];
  automodRules = [];
  joseLogs.length = 0;
  calls.length = 0;
  const guildBefore = guildCalls;
  const tick = await joseTick(cfg, at, { commands: defsForSync, q: joseHooks.q });
  const paths = (m: string) => calls.filter((c) => c.method === m);
  const dmText = calls.filter((c) => c.path === "/channels/999000999000999000/messages").map((c) => String((c.body as { content?: string }).content));
  const notes = postsTo(CH.modlog).map((c) => String((c.body as { content?: string }).content));
  const replies = postsTo(CH.qa).map((c) => c.body as { content: string; message_reference: { message_id: string }; allowed_mentions: { parse: string[]; users?: string[]; replied_user?: boolean } });
  check("scan: reads the three channels, only the last 10 minutes, newest 50", ["qa", "chat", "ideas"].every((k) => calls.some((c) => c.method === "GET" && c.path === `/channels/${CH[k as keyof typeof CH]}/messages` && c.query === `?limit=50&after=${snowflakeAt(at - 10 * 60_000)}`)) && !calls.some((c) => c.path.includes(CH.news) || c.path.includes(CH.general)) && /^\d+$/.test(snowflakeAt(at)));
  check("scan: counts what it looked at (bots, system messages, old messages and empty ones do not count)", tick.scanned === 9, tick);
  check("scan: deletes the three messages that hold secrets, and only those", paths("DELETE").map((c) => c.path).join() === `/channels/${CH.qa}/messages/${sf(3)},/channels/${CH.chat}/messages/${sf(11)},/channels/${CH.ideas}/messages/${sf(21)}` && tick.deleted === 3, paths("DELETE").map((c) => c.path));
  check("scan: the writers get a bilingual reminder in a private message that does not repeat the secret", dmText.length === 3 && dmText.every((t) => /dihapus/.test(t) && /I deleted/.test(t) && !/Abc12345|AB12CD34|Secret123/.test(t)) && calls.filter((c) => c.path === "/users/@me/channels").length === 3);
  check("scan: #mod-log hears about each deletion without the content, and the log has the kind only", notes.length === 3 && notes.every((t) => /Deleted a message/.test(t) && !/Abc12345|AB12CD34|Secret123/.test(t) && !/allowed_mentions/.test(t)) && joseLogs.length === 3 && joseLogs.every((l) => l.kind === "jose-secret" && !/Abc12345|AB12CD34|Secret123/.test(l.detail)), { notes, joseLogs });
  check("scan: answers the price question as a reply, without pinging the asker", replies.length === 2 && replies[0].message_reference.message_id === sf(1) && /Rp 20\.000/.test(JSON.stringify((replies[0] as { embeds?: unknown[] }).embeds)) && replies[0].allowed_mentions.parse.length === 0 && replies[0].allowed_mentions.replied_user === false && replies[0].allowed_mentions.users === undefined, replies);
  check("scan: an unknown question is not guessed: it says so and calls the owner (only the owner)", /tidak mau menebak/.test(replies[1].content) && replies[1].content.includes(`<@${OWNER}>`) && JSON.stringify(replies[1].allowed_mentions.users) === JSON.stringify([OWNER]) && replies[1].message_reference.message_id === sf(2) && tick.answered === 1 && tick.asked === 1);
  check("scan: leaves replies, the owner's own messages, plain chat and other channels' questions alone", !replies.some((r) => [sf(4), sf(5), sf(6), sf(7), sf(8), sf(9), sf(12)].includes(r.message_reference.message_id)) && !paths("DELETE").some((c) => c.path.endsWith(sf(12))));
  check("scan: the first run also brings the commands and the AutoMod rule up to date", paths("PUT").length === 1 && (paths("PUT")[0].body as unknown[]).length === 19 && tick.synced.join() === "commands,automod created" && automodRules.some((r) => r.name === JOSE_RULE));
  check("scan: stays far below the Worker's 50 calls per request", calls.length <= 40, calls.length);
  check("scan: the owner is looked up once", guildCalls - guildBefore === 1);
  check("scan: the answer to the cron is short and says when something happened", tick.acted === 3 + 1 + 1 + 2 && tick.errorCount === 0);

  // a quiet window: no messages, nothing changed
  channelMessages = {};
  calls.length = 0;
  const quiet = await joseTick(cfg, at + 10 * 60_000, { commands: defsForSync, q: (async () => { throw new Error("the database must not be touched"); }) as Q });
  check("scan: a quiet window only reads (no database, no owner lookup, no writes)", quiet.acted === 0 && quiet.scanned === 0 && quiet.errorCount === 0 && calls.every((c) => c.method === "GET") && !calls.some((c) => /^\/guilds\/\d+$/.test(c.path)), { quiet, calls: calls.map((c) => `${c.method} ${c.path}`) });
  const hourOnly = calls.filter((c) => c.path.endsWith("/auto-moderation/rules"));
  check("scan: the AutoMod rule is looked at once an hour, not every 10 minutes", hourOnly.length === 0);

  // the bot may not delete
  channelMessages = { [CH.chat]: [msgAt(31, "231", "pw: Hunter2024", { timestamp: new Date(at + 15 * 60_000).toISOString() })] };
  denyDelete = true;
  calls.length = 0;
  const denied = await joseTick(cfg, at + 20 * 60_000, { commands: defsForSync, q: joseHooks.q });
  denyDelete = false;
  const note403 = postsTo(CH.modlog).map((c) => String((c.body as { content?: string }).content));
  check("scan: when Discord refuses the deletion nobody is told it worked, and the mod-log says what to fix", denied.deleted === 0 && denied.errorCount === 1 && !calls.some((c) => c.path === "/users/@me/channels") && note403.length === 1 && /Manage Messages/.test(note403[0]) && !/Hunter2024/.test(note403[0]), { denied, note403 });

  const live2 = { type: 2 };
  void live2;
  check("commands: in step when names, descriptions, permissions and options match, out of step otherwise", commandsInSync(defsForSync, defsForSync) && !commandsInSync(defsForSync.slice(1), defsForSync) && !commandsInSync([{ ...defsForSync[0], description: "old" }, ...defsForSync.slice(1)], defsForSync) && !commandsInSync([{ ...defsForSync[0], options: [] }, ...defsForSync.slice(1)], defsForSync));
  check("welcome DM: points JoSe buyers to #jose-mulai-di-sini in both languages", /#jose-mulai-di-sini/.test(welcomeText(new Map())) && /Pembeli/.test(welcomeText(new Map())) && /Bought JoSe/.test(welcomeText(new Map())));
  joseHooks.q = undefined;
  delete env.DISCORD_BOT_TOKEN;

  console.log(failed ? `\n${failed} check(s) FAILED` : "\ndiscord-bot:check ok");
  if (failed) process.exit(1);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
