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
import { welcomeNewMembers, welcomeText } from "../lib/discord-bot/welcome";
import { greetingText, joinText } from "../lib/discord-bot/greet";
import { awardsFrom } from "../lib/discord-bot/jobs";
import { missingPermissions, slug as slugOf } from "../lib/discord-bot/provision";
import { ensureAutomod, ensureJoseRule, joseExempt, joseRuleBody, JOSE_BLOCK_NOTE, JOSE_RULE, ruleBody, ruleSpecs } from "../lib/discord-bot/automod";
import { announcementBody, bullets, joseHooks } from "../lib/discord-bot/jose";
import { answerFor, guessLang, JOSE_FAQ, looksLikeQuestion, matchJoseFaq } from "../lib/discord-bot/jose-faq";
import { commandsInSync, joseTick, snowflakeAt } from "../lib/discord-bot/jose-scan";
import { AUTOMOD_PATTERNS, automodPatterns, detectSecret, purchaseCodePattern, secretReminder } from "../lib/discord-bot/jose-secrets";
import { isJoseName } from "../lib/discord-bot/names";
import { akunHooks, type BotDiscord, type RoleChange } from "../lib/discord-bot/jose-akun";
import { menuScreenOf } from "../lib/discord-bot/jose-menu";
import { roleSync } from "../lib/discord-bot/jose-roles";
import { permissionsIn, releasePreview, releaseRun, type Release } from "../lib/discord-bot/jose-release";
import { ensureVerifyPanel, verifyPanel } from "../lib/discord-bot/jose-verify";
import { banner, menuMessage, SCREENS } from "../lib/discord-bot/jose-menu-ui";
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
let guildMembers: unknown[] = [];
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
  if (/^\/guilds\/\d+\/members$/.test(path)) return json(guildMembers);
  if (/^\/guilds\/\d+\/members\/\d+$/.test(path) && (init.method ?? "GET") === "GET") return json({ roles: [] });
  if (/^\/channels\/\d+\/messages\/\d+$/.test(path) && init.method === "DELETE") return denyDelete ? json({ message: "Missing Permissions", code: 50013 }, 403) : new Response(null, { status: 204 });
  if (/\/channels\/\d+\/messages$/.test(path)) return (init.method ?? "GET") === "GET" ? json(channelMessages[path.split("/")[2]] ?? []) : json({ id: "42" });
  if (/^\/guilds\/\d+$/.test(path)) {
    guildCalls++;
    return json({ id: "1", owner_id: OWNER });
  }
  if (path === "/users/@me" || /^\/channels\/\d+$/.test(path)) return json({ id: "1" });
  return json({ message: "Unknown", code: 10000 }, 404);
}) as typeof fetch;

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
  let defsOk = defs.length === 17;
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
  check("langOf: Indonesian for id, English for everything else", langOf("id") === "id" && langOf("en-US") === "en" && langOf("en-GB") === "en" && langOf("ja") === "en" && langOf(undefined) === "en");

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
  check("setup: registers the seventeen commands for the server (the JoSe menu, and the JoSe commands also under their English names)", JSON.stringify(s1.commands) === '["prompt","jompt","token","rank","event","stats","reel","rilis","tanya","start","products","profile","recover","sambung","connect","ask","release"]' && calls[0].path === "/applications/111222333444555666/guilds/111222333444555777/commands");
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
  check("FAQ: the price answer says JoSe is free for members, in Indonesian and English, and no answer names a price", /gratis untuk anggota Jompt/.test(answerFor(JOSE_FAQ[1], "id")) && /free for Jompt members/.test(answerFor(JOSE_FAQ[1], "en")) && !JOSE_FAQ.some((e) => /Rp ?\d|\bbeli\b|\bbuy\b/i.test(e.id_text + e.en_text)));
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
    if (/^select body from discord_jose_drafts/.test(text)) return DRAFT_TABLE.has(Number(params[0])) ? [{ body: DRAFT_TABLE.get(Number(params[0]))!.body }] : [];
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
  const pvButtons = pv.data?.components?.flatMap((r) => r.components.map((c) => c.custom_id));
  check("/rilis: the form becomes a private preview of the real message with Send and Cancel", pv.type === 4 && pv.data?.flags === 64 && /Pratinjau/.test(pv.data?.content ?? "") && pv.data?.embeds?.length === 1 && JSON.stringify(pvButtons) === '["jose:news:1","jose:rilis:send:1","jose:rilis:cancel:1"]' && DRAFT_TABLE.get(1)?.status === "draft", pv);
  const enCard = ((await rilisPress(BUYER, "jose:news:1")) as Any).data;
  check("/rilis: the preview is Indonesian with a tidy title, bullets, the link and the safety line; English sits behind its button, for anyone", pv.data?.embeds?.[0].title === "😸 Meong! JoSe 1.2.0 sudah tersedia" && pv.data?.embeds?.[0].description === "• Agent bisa rapat\n• Kirim file lebih cepat\n\n⬇️ **Unduh:** https://example.com/jose-1.2.0.exe" && /kata sandi/.test(pv.data?.embeds?.[0].footer?.text ?? "") && !/Meow|Download:/.test(JSON.stringify(pv.data?.embeds)) && enCard?.flags === 64 && enCard?.embeds?.length === 1 && enCard.embeds[0].title === "😸 Meow! JoSe 1.2.0 is out" && /Download:\*\* https:\/\/example\.com/.test(enCard.embeds[0].description ?? "") && /passwords/.test(enCard.embeds[0].footer?.text ?? ""), enCard);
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
  check("Send: posts the announcement once in #jose-pengumuman, without pinging anyone, and replaces the preview", sent.type === 7 && /Terkirim/.test(sent.data?.content ?? "") && sent.data?.components?.length === 0 && posted.length === 1 && (posted[0].body as { embeds: unknown[]; allowed_mentions: { parse: string[] } }).embeds.length === 1 && /"custom_id":"jose:news:1"/.test(JSON.stringify(posted[0].body)) && (posted[0].body as { allowed_mentions: { parse: string[] } }).allowed_mentions.parse.length === 0 && DRAFT_TABLE.get(1)?.status === "sent" && DRAFT_TABLE.get(1)?.message === "42" && joseLogs.some((l) => l.kind === "jose-rilis" && l.id === OWNER), { sent, posted: posted.length });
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
  check("/tanya: a known question is answered from the FAQ, privately outside the JoSe channels, as a card titled with the question", t1.data?.flags === 64 && /gratis untuk anggota/.test(card(t1)) && /Jawaban otomatis/.test(card(t1)) && (t1.data?.embeds?.[0].title ?? "").startsWith("😺 Berapa harganya") && !(t1.data?.embeds?.[0].description ?? "").includes("**Berapa"), t1.data);
  const t2 = await tanya("Berapa harganya?", "💬・jose-ngobrol");
  check("/tanya: and in a JoSe channel it is public", t2.data?.flags === undefined && /gratis untuk anggota/.test(card(t2)));
  const t3 = await tanya("how much is it", "general", "en-US");
  check("/tanya: English in, English out", /free for Jompt members/.test(card(t3)) && /Automatic answer/.test(card(t3)));
  const t4 = await tanya("JoSe crash waktu dibuka, kenapa ya?", "general");
  check("/tanya: an unknown question is not guessed; outside the JoSe channels it says where to ask and pings nobody", t4.data?.flags === 64 && /tidak mau menebak/.test(t4.data?.content ?? "") && /#jose-tanya-jawab/.test(t4.data?.content ?? "") && !/<@/.test(t4.data?.content ?? ""));
  const t5 = await tanya("JoSe crash waktu dibuka, kenapa ya?", "❓・jose-tanya-jawab");
  check("/tanya: in a JoSe channel it says so in public and calls the owner, and only the owner", t5.data?.flags === undefined && (t5.data?.content ?? "").includes(`<@${OWNER}>`) && JSON.stringify(t5.data?.allowed_mentions) === JSON.stringify({ parse: [], users: [OWNER] }), t5.data);
  const dt = (name: string) => deferralOf({ ...live, member, type: 2, channel: { name }, data: { name: "tanya" } });
  check("/tanya: deferred, private outside the JoSe channels and public inside", dt("general")?.type === 5 && dt("general")?.ephemeral === true && dt("📣・jose-pengumuman")?.ephemeral === false);

  // English names: /ask is /tanya and /release is /rilis
  const askAs = (name: string, question: string, channel: string, locale = "en-US") => handleInteraction({ type: 2, locale, member: { user: { id: BUYER } }, channel: { id: "1", name: channel }, data: { name, options: [{ name: "question", value: question }] } }) as Promise<Any>;
  const a1 = await askAs("ask", "how much is it", "general");
  check("/ask: answers exactly like /tanya (private outside the JoSe channels, English in, English out)", a1.data?.flags === 64 && /free for Jompt members/.test(card(a1)) && /Automatic answer/.test(card(a1)));
  const a2 = await askAs("ask", "Berapa harganya?", "💬・jose-ngobrol", "id");
  check("/ask: public in a JoSe channel, like /tanya", a2.data?.flags === undefined && /gratis untuk anggota/.test(card(a2)));
  check("/ask: deferred like /tanya", deferralOf({ ...live, member, type: 2, channel: { name: "general" }, data: { name: "ask" } })?.ephemeral === true && deferralOf({ ...live, member, type: 2, channel: { name: "jose-faq" }, data: { name: "ask" } })?.ephemeral === false);
  const releaseCmd = (who: string) => handleInteraction(asUser(who, { type: 2, data: { name: "release" } })) as Promise<Any>;
  const rel1 = await releaseCmd(OWNER);
  check("/release: the owner gets the same form as /rilis", rel1.type === 9 && rel1.data?.custom_id === "jose:m:rilis", rel1);
  const rel2 = await releaseCmd(BUYER);
  check("/release: a buyer is refused like with /rilis", rel2.type === 4 && rel2.data?.flags === 64);
  const wantedDefs = commandDefinitions() as Array<{ name: string }>;
  const sameButName = (a: string, b: string) => JSON.stringify({ ...wantedDefs.find((d) => d.name === a), name: "" }) === JSON.stringify({ ...wantedDefs.find((d) => d.name === b), name: "" });
  check("the two English names are exact copies of the Indonesian ones (options and Indonesian texts included)", sameButName("ask", "tanya") && sameButName("release", "rilis"));

  // ---- /sambung and the role JoSe ----
  const ROLE = "400000000000000009";
  const GUILD = "111222333444555777";
  const KITTEN = "400000000000000008";
  guildRoles = [{ id: KITTEN, name: "🐱 Kitten" }, { id: ROLE, name: "💳・Pembeli" }];
  type Connected = Awaited<ReturnType<BotDiscord["connectMember"]>>;
  const doorLog: { fn: string; arg: unknown }[] = [];
  let connectAnswer: Connected | Error = { result: "connected", active: true, paidUntil: null };
  let changesAnswer: RoleChange[] | Error = [];
  let doneFails = false;
  // The free code as the account server keeps it: one member, one code. Never the real server: a made-up id sent to it
  // would make a real code.
  let freeAnswer: "code" | "blocked" | "closed" | "error" = "code";
  let used = false;
  let download: string | null = "https://example.test/jose";
  const codes = new Map<string, string>();
  // News of a new version, as the account server keeps it. Never the real server: releaseTold would mark it there.
  let waiting: Release | null | Error = null;
  let published: Release[] = [];
  let toldFails = false;
  const stand: BotDiscord = {
    async releaseToTell() {
      doorLog.push({ fn: "releaseToTell", arg: null });
      if (waiting instanceof Error) throw waiting;
      return waiting;
    },
    async releaseTold(told) {
      doorLog.push({ fn: "releaseTold", arg: told });
      if (toldFails) throw new Error("door closed");
      waiting = null;
    },
    async releaseNotes(asked) {
      doorLog.push({ fn: "releaseNotes", arg: asked });
      return published.find((r) => r.version === asked.version) ?? null;
    },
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
    async freeCode(who) {
      doorLog.push({ fn: "freeCode", arg: who });
      if (freeAnswer === "error") throw new Error(`broke for ${who.user}`);
      if (freeAnswer !== "code") return { result: freeAnswer };
      const code = codes.get(who.user) ?? `JOSE-TEST-CODE-${String(codes.size + 1).padStart(4, "0")}`;
      codes.set(who.user, code);
      return { result: "code", code, used, download };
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
  check("/sambung: the code goes to the account server with the user id of the signed interaction, never one from an option", doorLog.length === 2 && JSON.stringify(doorLog[0]) === JSON.stringify({ fn: "connectMember", arg: { code: CODE_TYPED, user: BUYER } }) && JSON.stringify(doorLog[1]) === JSON.stringify({ fn: "rolesDone", arg: [{ user: BUYER, role: true }] }), doorLog);
  check("/sambung: an account that is on gets Kitten (the Jompt rooms) and the JoSe role at once, and the answer is private and points to #jose-mulai-di-sini", roleCalls().length === 2 && roleCalls().every((c) => c.method === "PUT") && roleCalls().some((c) => c.path.endsWith(`/roles/${ROLE}`)) && roleCalls().some((c) => c.path.endsWith(`/roles/${KITTEN}`)) && c1.data?.flags === 64 && /Role JoSe sudah kamu dapat/.test(c1.data?.content ?? "") && (c1.data?.content ?? "").includes(`<#${CH.start}>`), c1);
  const c1en = await connectAs("connect", "code", {}, "en-US");
  check("/connect: the same in English, with its own option name", /You now have the JoSe role/.test(c1en.data?.content ?? "") && JSON.stringify(doorLog[2]) === JSON.stringify({ fn: "connectMember", arg: { code: CODE_TYPED, user: BUYER } }), c1en);
  const spaced = await connectAs("sambung", "kode", {}, "id", "  d92z bswj  ");
  check("/sambung: the code is passed on as typed (small letters, a space), only trimmed", (doorLog.filter((d) => d.fn === "connectMember").at(-1)?.arg as { code: string }).code === "d92z bswj" && spaced.data?.flags === 64);

  calls.length = 0;
  doorLog.length = 0;
  connectAnswer = { result: "connected", active: false, paidUntil: null };
  const c2 = await connectAs("sambung", "kode");
  const c2en = await connectAs("sambung", "kode", {}, "en-US");
  check("/sambung: connected but switched off gives Kitten only (never the JoSe role), says so, and nothing is reported (both languages)", roleCalls().length === 2 && roleCalls().every((c) => c.path.endsWith(`/roles/${KITTEN}`)) && /sedang dimatikan/.test(c2.data?.content ?? "") && /switched off/.test(c2en.data?.content ?? "") && !doorLog.some((d) => d.fn === "rolesDone"), c2);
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
  check("/sambung: when the account server cannot be reached the member is told to try again, and the log never holds the code", /tidak bisa dihubungi/.test(c5.data?.content ?? "") && /cannot be reached/.test(c5b.data?.content ?? "") && c5.data?.flags === 64 && !JSON.stringify(errors).includes(CODE_TYPED), errors);
  connectAnswer = { result: "connected", active: true, paidUntil: null };
  roleAnswer = () => json({ message: "Missing Permissions", code: 50013 }, 403);
  calls.length = 0;
  doorLog.length = 0;
  const c6 = await connectAs("sambung", "kode");
  roleAnswer = () => new Response(null, { status: 204 });
  console.error = keepErr;
  check("/sambung: when no role can be given the member hears it follows, and it is not reported as done", /menyusul paling lama 10 menit/.test(c6.data?.content ?? "") && !/terbuka/.test((c6.data?.content ?? "").replace("belum terbuka", "")) && !doorLog.some((d) => d.fn === "rolesDone"), c6);
  const roleless = guildRoles;
  guildRoles = [];
  console.error = () => undefined;
  const c7 = await connectAs("sambung", "kode");
  console.error = keepErr;
  guildRoles = roleless;
  check("/sambung: when the JoSe role does not exist the answer is the same 'follows' note", /menyusul/.test(c7.data?.content ?? ""));
  doneFails = true;
  const c8 = await connectAs("sambung", "kode");
  doneFails = false;
  check("/sambung: the role was given but the report failed: the member still hears it worked (the next run reports it)", /Berhasil/.test(c8.data?.content ?? ""));
  const sambungInDm = (await handleInteraction({ type: 2, locale: "en-US", user: { id: BUYER }, data: { name: "sambung", options: [{ name: "kode", value: CODE_TYPED }] } })) as Reply;
  const elsewhere = (await connectAs("sambung", "kode", { guild_id: "123123123123123123" }, "en-US")) as Reply;
  check("/sambung: refused outside the Jompt server (a DM, another server)", /only works in the Jompt server/.test(sambungInDm.data?.content ?? "") && /only works in the Jompt server/.test(elsewhere.data?.content ?? ""));
  check("/sambung: answered after 'thinking' (the door and the role are network calls), privately; /connect too", deferralOf({ ...live, member, type: 2, data: { name: "sambung" } })?.ephemeral === true && deferralOf({ ...live, member, type: 2, data: { name: "connect" } })?.ephemeral === true);
  const sameBut = (a: string, b: string) => JSON.stringify({ ...wantedDefs.find((d) => d.name === a), name: "", options: undefined }) === JSON.stringify({ ...wantedDefs.find((d) => d.name === b), name: "", options: undefined });
  check("/connect is /sambung with the option called code (everything else the same)", sameBut("sambung", "connect"));

  // ---- the free code ----
  const said: string[] = []; // every text and button a member gets, to look through at the end
  const textOf = (r: Any) => JSON.stringify(r.data ?? {});
  const asMember = (extra: Partial<Interaction> = {}, locale = "id", roles: string[] = [], pending = false): Interaction => ({ locale, guild_id: GUILD, member: { user: { id: BUYER }, roles, ...(pending ? { pending } : {}) }, ...extra });
  const pressFree = async (customId: string, locale = "id", roles: string[] = [], pending = false) => {
    const r = (await handleInteraction(asMember({ type: 3, data: { custom_id: customId } }, locale, roles, pending))) as Any;
    said.push(textOf(r));
    return r;
  };
  const freeCalls = () => doorLog.filter((d) => d.fn === "freeCode").map((d) => d.arg);
  type CodeCard = { title?: string; description?: string; image?: { url: string }; footer?: { text: string } };
  const cardOf = (r: Any) => (r.data?.embeds?.[0] ?? {}) as CodeCard;
  const buttonsOf = (r: Any) => ((r.data?.components ?? []) as unknown as { components: { custom_id?: string; url?: string; label: string }[] }[]).flatMap((x) => x.components);

  calls.length = 0;
  doorLog.length = 0;
  const g1 = await pressFree("jose:v:free");
  const code = codes.get(BUYER)!;
  check("free: the button in #verifikasi asks freeCode with the member's id and shows the code to that member only", JSON.stringify(freeCalls()) === JSON.stringify([{ user: BUYER }]) && g1.type === 4 && g1.data?.flags === 64 && (cardOf(g1).description ?? "").includes(`\`${code}\``) && g1.data?.allowed_mentions?.parse?.length === 0, g1);
  check(
    "free: the card has the three steps, one code per person and laptop, the banner and a download button",
    /Ini kode JoSe kamu:/.test(cardOf(g1).description ?? "") && /1\. Unduh JoSe, lalu pasang\./.test(cardOf(g1).description ?? "") && /\*\*Punya kode, atau lupa kata sandi\?\*\*/.test(cardOf(g1).description ?? "") && /Tidak ada masa habisnya/.test(cardOf(g1).description ?? "") && (cardOf(g1).description ?? "").length <= 4096 && /recover-id\.jpg/.test(cardOf(g1).image?.url ?? "") && buttonsOf(g1).length === 2 && buttonsOf(g1)[0].url === "https://example.test/jose" && buttonsOf(g1)[0].label === "⬇️ Unduh JoSe" && buttonsOf(g1)[1].label === "English" && buttonsOf(g1)[1].custom_id === "jose:t:en:free:1",
    g1,
  );
  check("free: getting the code opens the Jompt rooms (Kitten), and nothing else", roleCalls().length === 1 && roleCalls()[0].method === "PUT" && roleCalls()[0].path === `/guilds/${GUILD}/members/${BUYER}/roles/${KITTEN}`, roleCalls());
  calls.length = 0;
  const fg2 = await pressFree("jose:free", "id", [KITTEN]);
  check("free: asked again from a menu card: the same code, and no role call for somebody who has it", (cardOf(fg2).description ?? "").includes(`\`${code}\``) && roleCalls().length === 0 && fg2.data?.flags === 64);
  const g3 = (await handleInteraction(asMember({ type: 2, data: { name: "recover" } }))) as Any;
  said.push(textOf(g3));
  check("free: /recover shows the same code", (cardOf(g3).description ?? "").includes(`\`${code}\``) && g3.data?.flags === 64);
  for (const old of ["jose:v:want", "jose:buy:new", "jose:buy:renew:qr", "jose:send:sale1AbC_d-e"]) {
    const r = await pressFree(old);
    check(`free: an old shop button that asked for JoSe (${old}) gives the code`, (cardOf(r).description ?? "").includes(`\`${code}\``) && r.data?.flags === 64, r);
  }
  const gen = await pressFree("jose:v:free", "en-US");
  check("free: in English, with the English steps", /Here is your JoSe code:/.test(cardOf(gen).description ?? "") && /\*\*Have a code, or forgot your password\?\*\*/.test(cardOf(gen).description ?? "") && /It does not run out/.test(cardOf(gen).description ?? "") && buttonsOf(gen)[0].label === "⬇️ Download JoSe");
  check("free: the buttons and the command are answered after 'thinking', privately", ["jose:v:free", "jose:free", "jose:buy:new", "jose:send:abc"].every((id) => deferralOf({ ...live, member, type: 3, data: { custom_id: id } })?.ephemeral === true && deferralOf({ ...live, member, type: 3, data: { custom_id: id } })?.type === 5) && deferralOf({ ...live, member, type: 2, data: { name: "recover" } })?.ephemeral === true);

  // not a member: no call to the server at all
  doorLog.length = 0;
  const notYet = await pressFree("jose:v:free", "id", [], true);
  calls.length = 0;
  const fdm = (await handleInteraction({ type: 3, locale: "id", user: { id: BUYER }, data: { custom_id: "jose:v:free" } })) as Any;
  const away = (await handleInteraction(asMember({ type: 3, guild_id: "123123123123123123", data: { custom_id: "jose:free" } }))) as Any;
  const noGuild = (await handleInteraction({ type: 3, locale: "id", member: { user: { id: BUYER } }, data: { custom_id: "jose:free" } })) as Any;
  said.push(textOf(fdm), textOf(away), textOf(noGuild));
  check("free: a member who has not accepted the rules gets no code and no freeCode call", freeCalls().length === 0 && /Setujui dulu aturan server/.test(notYet.data?.content ?? "") && notYet.data?.flags === 64, notYet);
  check("free: from a DM or another server: no code, no freeCode call, and the way to the server", freeCalls().length === 0 && calls.length === 0 && [fdm, away, noGuild].every((r) => /server Jompt/.test(r.data?.content ?? "") && r.data?.flags === 64), [fdm, away, noGuild]);

  used = true;
  const u = await pressFree("jose:free");
  check("free: a used code is still shown, with the line for a forgotten password", /Kode ini sudah kamu pakai\. Lupa kata sandi\?/.test(cardOf(u).description ?? "") && (cardOf(u).description ?? "").includes(`\`${code}\``) && !/Ini kode JoSe kamu:/.test(cardOf(u).description ?? ""), u);
  used = false;
  download = null;
  const n = await pressFree("jose:free");
  check("free: no download link: only the language button, and where to look", buttonsOf(n).length === 1 && buttonsOf(n)[0].custom_id === "jose:t:en:free:0" && /diumumkan di server ini/.test(cardOf(n).description ?? ""), n);
  download = "https://example.test/jose";
  const quietError = console.error;
  const freeLog: unknown[][] = [];
  console.error = (...a: unknown[]) => void freeLog.push(a);
  freeAnswer = "blocked";
  calls.length = 0;
  const bl = await pressFree("jose:free");
  check("free: an account switched off: says so, no code, no role", bl.data?.content === "😿 Akun JoSe kamu dimatikan. Tanya admin di grup." && bl.data?.flags === 64 && roleCalls().length === 0, bl);
  for (const kind of ["error", "closed"] as const) {
    freeAnswer = kind;
    const r = await pressFree("jose:free", "en-US");
    check(`free: the server answers ${kind}: try again, and no code is made up`, r.data?.content === "😿 Not possible right now. Try again in a moment." && r.data?.flags === 64, r);
  }
  freeAnswer = "code";
  akunHooks.door = null;
  const nd = await pressFree("jose:free");
  akunHooks.door = stand;
  check("free: without the door: try again", /Belum bisa sekarang\. Coba lagi sebentar lagi\./.test(nd.data?.content ?? ""));
  console.error = quietError;
  check("free: the log holds no member id and no code", freeLog.length > 0 && !JSON.stringify(freeLog).includes(BUYER) && !JSON.stringify(freeLog).includes("JOSE-"), freeLog);
  roleAnswer = () => json({ message: "Missing Permissions", code: 50013 }, 403);
  console.error = () => undefined;
  const nr = await pressFree("jose:free");
  console.error = quietError;
  roleAnswer = () => new Response(null, { status: 204 });
  check("free: the code is shown even when the Jompt role cannot be given", (cardOf(nr).description ?? "").includes(`\`${code}\``), nr);
  doorLog.length = 0;
  for (const old of ["jose:w:pay:n:abc", "jose:top:60", "jose:pay:done:n:id:sale1", "jose:pay:new:n:id:sale1", "jose:ord:ok:id:sale1"]) {
    const r = await pressFree(old);
    check(`free: an old payment button (${old}) says JoSe is free now and offers the code, without asking the server`, /sekarang gratis/.test(r.data?.content ?? "") && r.data?.flags === 64 && buttonsOf(r)[0].custom_id === "jose:free" && doorLog.length === 0, r);
  }

  // ---- the greeting in #general ----
  const GENERAL_CH = guildChannels.find((c) => /general/.test(c.name))!.id;
  const hellos = () => postsTo(GENERAL_CH).map((c) => c.body as { content: string; allowed_mentions: { parse: string[]; users: string[] } });
  const NEWCOMER = "600000000000000001";
  const newcomer = (customId: string, roles: string[] = [], user = NEWCOMER) => handleInteraction({ type: 3, locale: "id", guild_id: GUILD, member: { user: { id: user }, roles }, data: { custom_id: customId } }) as Promise<Any>;
  calls.length = 0;
  await newcomer("jose:v:free");
  check("greeting: somebody new to the Jompt rooms is greeted once in #general, in Indonesian with an English button, pinging only them, with no code", hellos().length === 1 && hellos()[0].content.includes(`<@${NEWCOMER}>`) && /Miaw, selamat datang/.test(hellos()[0].content) && !/Welcome|Glad you are here/.test(hellos()[0].content) && /"custom_id":"jose:hi:gen"/.test(JSON.stringify(hellos()[0])) && !hellos()[0].content.includes("JOSE-") && JSON.stringify(hellos()[0].allowed_mentions) === JSON.stringify({ parse: [], users: [NEWCOMER] }), calls);
  calls.length = 0;
  await newcomer("jose:v:free");
  await newcomer("jose:v:other", [KITTEN], "600000000000000002");
  check("greeting: not twice for a double press, and not for somebody who already has the rooms", hellos().length === 0, hellos());
  calls.length = 0;
  await newcomer("jose:v:other", [], "600000000000000003");
  check("greeting: 'Just join' greets too", hellos().length === 1 && hellos()[0].content.includes("<@600000000000000003>"), calls);

  // ---- somebody joins ----
  const JOIN_CH = "400000000000000020";
  const beforeChannels = guildChannels;
  guildChannels = [...beforeChannels, { id: JOIN_CH, name: "✅・verifikasi", type: 0 }];
  const minuteEnd = Date.parse("2026-12-24T12:01:00Z");
  const joined = (id: string, secondsBefore: number, bot = false) => ({ user: { id, bot }, joined_at: new Date(minuteEnd - secondsBefore * 1000).toISOString() });
  guildMembers = [joined("700000000000000001", 30), joined("700000000000000002", 90), joined("700000000000000003", 10, true)];
  channelMessages = { [JOIN_CH]: [{ id: "900000000000000001", author: { bot: true }, content: "😻 Miaw, selamat datang <@1>!" }, { id: "900000000000000002", author: { bot: true }, content: "" }] };
  calls.length = 0;
  const run = await welcomeNewMembers({ token: "t.o.k", applicationId: "111222333444555666", guildId: GUILD }, minuteEnd, (async () => []) as never);
  const hi = postsTo(JOIN_CH).map((c) => c.body as { content: string; allowed_mentions: { users: string[] } });
  check(
    "join: whoever joined in the last minute (no bots) is greeted in #verifikasi before taking any role, pinged, and gets the DM",
    run.joined === 1 && run.sent === 1 && hi.length === 1 && hi[0].content.includes("<@700000000000000001>") && !hi[0].content.includes("700000000000000002") && JSON.stringify(hi[0].allowed_mentions.users) === '["700000000000000001"]' && roleCalls().length === 0,
    calls,
  );
  check("join: the greeting before is removed, the message with the buttons stays", calls.filter((c) => c.method === "DELETE").map((c) => c.path).join() === `/channels/${JOIN_CH}/messages/900000000000000001`, calls);
  guildMembers = [];
  calls.length = 0;
  await welcomeNewMembers({ token: "t.o.k", applicationId: "111222333444555666", guildId: GUILD }, minuteEnd, (async () => []) as never);
  check("join: nobody new, one look and nothing else", calls.length === 1, calls);
  guildChannels = beforeChannels;
  channelMessages = {};

  // ---- the menu ----
  type MenuCard = { type: number; data?: { flags?: number; components?: { type: number; components: unknown[] }[] } };
  const menu = async (i: Partial<Interaction>, locale = "id") => {
    const r = (await handleInteraction(asMember({ ...i }, locale, [KITTEN]))) as MenuCard;
    said.push(JSON.stringify(r.data ?? {}));
    return r;
  };
  const inside = (r: MenuCard) => JSON.stringify(r.data?.components ?? []);
  const cardIds = (r: MenuCard) => [...inside(r).matchAll(/"custom_id":"([^"]+)"/g)].map((m) => m[1]).join();
  const count = (list: unknown[]): number => list.reduce<number>((n, c) => n + 1 + count(((c as { components?: unknown[] }).components ?? []) as unknown[]), 0);
  const cardFits = (r: MenuCard) => count(r.data?.components ?? []) <= 40 && [...inside(r).matchAll(/"label":"([^"]+)"/g)].every((m) => m[1].length <= 80);
  const PRIVATE_CARD = 32768 | 64;
  doorLog.length = 0;
  calls.length = 0;
  const home = await menu({ type: 2, data: { name: "start" } });
  check("menu: /start is a private card with its banner, that JoSe is free for members, and the code button; nothing is asked of the server or Discord", home.type === 4 && home.data?.flags === PRIVATE_CARD && /home-id\.jpg/.test(inside(home)) && /JoSe gratis untuk anggota Jompt\./.test(inside(home)) && /tidak terkait dengan Meta atau Muse/.test(inside(home)) && cardIds(home) === "jose:free:id,jose:menu:products:id,jose:menu:profile:id,jose:menu:home:en" && cardFits(home) && doorLog.length === 0 && calls.length === 0, home);
  const products = await menu({ type: 2, data: { name: "products" } }, "en-US");
  check("menu: /products shows the app, what it needs and the code button", /products-en\.jpg/.test(inside(products)) && /obrolan-en\.webp/.test(inside(products)) && /At least two Muse accounts/.test(inside(products)) && cardIds(products) === "jose:free:en,jose:menu:home:en,jose:menu:products:id" && cardFits(products), products);
  const profile = await menu({ type: 2, data: { name: "profile" } });
  check("menu: /profile shows the name, the id and the code button", /profile-id\.jpg/.test(inside(profile)) && inside(profile).includes(BUYER) && cardIds(profile) === "jose:free:id,jose:menu:home:id,jose:menu:profile:en" && cardFits(profile), profile);
  const moved = await menu({ type: 3, data: { custom_id: "jose:menu:products" } });
  check("menu: a button on a card changes that card", moved.type === 7 && /products-id\.jpg/.test(inside(moved)) && deferralOf({ ...live, member, type: 3, data: { custom_id: "jose:menu:products" } })?.type === 6);
  for (const old of ["jose:menu:wallet", "jose:menu:history", "jose:menu:recover"]) {
    const r = await menu({ type: 3, data: { custom_id: old } });
    check(`menu: a button for a screen that is gone (${old}) shows the first screen`, r.type === 7 && /home-id\.jpg/.test(inside(r)), r);
  }
  const opened = await menu({ type: 3, data: { custom_id: "jose:menu:open" } });
  check("menu: the button in #verifikasi opens a card of one's own", opened.type === 4 && opened.data?.flags === PRIVATE_CARD && /home-id\.jpg/.test(inside(opened)));
  const menuDefs = (commandDefinitions() as Array<{ name: string; description: string }>).filter((d) => ["start", "products", "profile", "recover", "wallet", "history"].includes(d.name));
  check("menu: the commands are start, products, profile and recover; wallet and history are gone", menuDefs.map((d) => d.name).join() === "start,products,profile,recover" && menuScreenOf("recover") === "code" && menuScreenOf("wallet") === null && SCREENS.join() === "home,products,profile" && menuMessage("home", "id", { user: BUYER, name: "a", avatar: "https://x.example/a.png" }).components !== undefined && banner("recover", "id").endsWith("recover-id.jpg?v=3"), menuDefs);

  // ---- the verification channel ----
  const VERIFY = "400000000000000020";
  const withVerify = [...guildChannels, { id: VERIFY, name: "✅・verifikasi", type: 0 }];
  const cfgV = { token: "t.o.k", applicationId: "111222333444555666", guildId: GUILD };
  const pressAs = (customId: string, locale = "id", extra: Partial<Interaction> = {}) => handleInteraction({ type: 3, locale, member: { user: { id: BUYER } }, data: { custom_id: customId }, ...extra }) as Promise<Any>;
  const submitAs = (typed: string, locale = "id", extra: Partial<Interaction> = {}) => handleInteraction({ type: 5, locale, member: { user: { id: BUYER } }, data: { custom_id: "jose:v:code", components: [{ components: [{ custom_id: "kode", value: typed }] }] }, ...extra }) as Promise<Any>;
  const keepE = console.error;
  console.error = () => undefined;

  const pressConnect = await pressAs("jose:v:buyer");
  const boxFields = pressConnect.data?.components ?? [];
  check("verify: 'Connect JoSe' opens a box with one required field for the code, within Discord's limits", pressConnect.type === 9 && pressConnect.data?.custom_id === "jose:v:code" && boxFields.length === 1 && boxFields[0].components[0].custom_id === "kode" && (pressConnect.data?.title ?? "") === "Sambungkan JoSe" && (boxFields[0].components[0].label ?? "").length <= 45 && /Kode dari JoSe/.test(boxFields[0].components[0].label ?? ""), pressConnect);
  check("verify: the button opens the box at once, the other button and the box's answer are deferred and private", deferralOf({ ...live, member, type: 3, data: { custom_id: "jose:v:buyer" } }) === null && deferralOf({ ...live, member, type: 3, data: { custom_id: "jose:v:other" } })?.ephemeral === true && deferralOf({ ...live, member, type: 5, data: { custom_id: "jose:v:code" } })?.ephemeral === true);

  calls.length = 0;
  doorLog.length = 0;
  connectAnswer = { result: "connected", active: true, paidUntil: null };
  const sub1 = await submitAs("  D92Z-BSWJ ");
  check("verify: a correct code goes through the same path as /sambung, gives both roles, reports the JoSe role, and links to #jose-mulai-di-sini", JSON.stringify(doorLog[0]) === JSON.stringify({ fn: "connectMember", arg: { code: CODE_TYPED, user: BUYER } }) && roleCalls().length === 2 && JSON.stringify(doorLog[1]) === JSON.stringify({ fn: "rolesDone", arg: [{ user: BUYER, role: true }] }) && (sub1.data?.content ?? "").includes(`<#${CH.start}>`), sub1);
  calls.length = 0;
  doorLog.length = 0;
  const sub2 = await submitAs("JOSE-7K2M-QX9P-4HTB");
  const sub2en = await submitAs("jose-7k2m-qx9p-4htb", "en-US");
  check("verify: a pasted JoSe code is never passed on: no call to the account server, no role, and the answer says what to use (both languages)", doorLog.length === 0 && roleCalls().length === 0 && /itu kode JoSe untuk masuk/.test(sub2.data?.content ?? "") && /that is the JoSe code/.test(sub2en.data?.content ?? "") && !JSON.stringify([sub2, sub2en]).includes("7K2M"), sub2);
  const sambungPaste = await connectAs("sambung", "kode", {}, "id", "JOSE-7K2M-QX9P-4HTB");
  check("verify: /sambung treats a pasted JoSe code the same way", doorLog.length === 0 && /itu kode JoSe/.test(sambungPaste.data?.content ?? ""));

  // the role that opens the Jompt rooms cannot be given: say so, do not claim the rooms are open
  const noKitten = guildRoles;
  guildRoles = [{ id: ROLE, name: "Pembeli" }];
  const sub5 = await submitAs("D92Z-BSWJ");
  guildRoles = noKitten;
  check("verify: when the Jompt role cannot be given the member is told so plainly", /belum bisa membuka ruang Jompt/.test(sub5.data?.content ?? "") && !/Berhasil/.test(sub5.data?.content ?? ""), sub5);
  roleAnswer = () => json({ message: "Missing Permissions", code: 50013 }, 403);
  const sub6 = await submitAs("D92Z-BSWJ", "en-US");
  check("verify: when neither role can be given nobody is told a room is open", !/are open/.test(sub6.data?.content ?? "") && /follows within 10 minutes/.test(sub6.data?.content ?? ""), sub6);
  roleAnswer = () => new Response(null, { status: 204 });

  calls.length = 0;
  doorLog.length = 0;
  const other = await pressAs("jose:v:other");
  check("verify: 'Just join' gives the Jompt role only, without asking the account server", roleCalls().length === 1 && roleCalls()[0].method === "PUT" && roleCalls()[0].path === `/guilds/${GUILD}/members/${BUYER}/roles/${KITTEN}` && doorLog.length === 0 && /Ruang Jompt sudah terbuka/.test(other.data?.content ?? "") && (other.data?.content ?? "").startsWith("Halo! Selamat datang di Jompt.\n") && other.data?.flags === 64, other);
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
  check("verify panel: made once as a card with the code, connect, join and menu buttons (labels fit Discord's 80), pinging nobody", made === "created" && postsTo(VERIFY).length === 1 && JSON.stringify(madeBody.embeds) === JSON.stringify(verifyPanel().embeds) && fits(madeBody.embeds) && madeBody.embeds[0].fields?.length === 3 && madeBody.components[0].components.map((b) => b.custom_id).join() === "jose:v:free,jose:v:buyer,jose:v:other,jose:menu:open,jose:v:show:en" && madeBody.components[0].components.every((b) => b.label.length <= 80) && madeBody.allowed_mentions.parse.length === 0, madeBody);
  const panelText = JSON.stringify(verifyPanel());
  said.push(panelText, JSON.stringify(verifyPanel(false)));
  check("verify panel: Indonesian only, with an English button, and none of the owner's agents", /Dapatkan JoSe gratis/.test(panelText) && /Pengaturan, \*\*Sambungkan\*\*/.test(panelText) && !/Connect JoSe|Get JoSe|Welcome|Meow|Settings/.test(panelText) && /"label":"English"/.test(panelText) && !/\b(Moy|Agot|Tole|Mocca)\b/.test(panelText), panelText);
  check("verify panel: without the door there is no code button, and the others are counted again", verifyPanel(false).components.length === 1 && !JSON.stringify(verifyPanel(false)).includes("jose:v:free") && /tombol pertama/.test(JSON.stringify(verifyPanel(false))));
  // As Discord sends it back: the same card with properties of its own added.
  const stored = (free: boolean) => ({ id: "7", author: { bot: true }, content: "", embeds: verifyPanel(free).embeds.map((e) => ({ ...e, type: "rich", thumbnail: { ...e.thumbnail, proxy_url: "https://media.example/x", width: 180 } })), components: verifyPanel(free).components });
  channelMessages = { [VERIFY]: [stored(true), { id: "8", author: { bot: false }, content: "halo" }] };
  calls.length = 0;
  const same = await ensureVerifyPanel(cfgV, withVerify);
  check("verify panel: running again changes nothing (one read, no second message)", same === "same" && calls.length === 1 && calls[0].method === "GET");
  channelMessages = { [VERIFY]: [{ id: "7", author: { bot: true }, content: "", embeds: [{ title: "old" }], components: [{ type: 1, components: [{ type: 2, custom_id: "jose:v:buyer", label: "🛒 Saya pembeli JoSe" }, { type: 2, custom_id: "jose:v:want", label: "🛍️ Buy" }] }] }] };
  calls.length = 0;
  const edited = await ensureVerifyPanel(cfgV, withVerify);
  check("verify panel: the message of the shop is edited in place, not posted again", edited === "updated" && calls.some((c) => c.method === "PATCH" && c.path === `/channels/${VERIFY}/messages/7`) && postsTo(VERIFY).length === 0);
  channelMessages = { [VERIFY]: [{ id: "9", author: { bot: true }, content: "some other bot's message", components: [] }] };
  calls.length = 0;
  const other2 = await ensureVerifyPanel(cfgV, withVerify);
  check("verify panel: another message in the channel is left alone", other2 === "created" && !calls.some((c) => c.method === "PATCH" || c.method === "DELETE"));
  channelMessages = {};
  console.error = keepE;
  const welcomed = welcomeText(new Map(), "555");
  said.push(welcomed, welcomeText(new Map()));
  check("welcome DM: Indonesian only; with #verifikasi it points there first (the free button), without it the old list stays", welcomed.includes("<#555>") && /Dapatkan JoSe gratis/.test(welcomed) && !/Get JoSe|Welcome|Meow|house cat/.test(welcomed) && !/get-role/.test(welcomed) && /get-role/.test(welcomeText(new Map())) && /\/start/.test(welcomeText(new Map())) && welcomed.length < 2000 && welcomeText(new Map(), "555", "en").includes("Get JoSe free") && !/Dapatkan|Selamat/.test(welcomeText(new Map(), "555", "en")) && welcomeText(new Map(), "555", "en").length < 2000, welcomed);

  // ---- one language at a time ----
  akunHooks.door = stand;
  freeAnswer = "code";
  connectAnswer = { result: "connected", active: true, paidUntil: null };
  roleAnswer = () => new Response(null, { status: 204 });
  guildRoles = roleless;
  type Said = { type: number; data?: { flags?: number; content?: string; custom_id?: string; title?: string; embeds?: { title?: string; description?: string; fields?: { name: string; value: string }[]; footer?: { text: string } }[]; components?: unknown[]; allowed_mentions?: { parse: string[]; users?: string[] } } };
  const press = (customId: string, locale: string | undefined, member: Record<string, unknown> = {}, extra: Partial<Interaction> = {}) =>
    handleInteraction({ type: 3, locale, guild_id: GUILD, member: { user: { id: "600000000000000050" }, nick: "Rani", roles: [], ...member }, data: { custom_id: customId }, ...extra }) as Promise<Said>;
  const idsIn = (r: Said) => [...JSON.stringify(r.data?.components ?? []).matchAll(/"custom_id":"([^"]+)"/g)].map((m) => m[1]);
  // Words of both languages in one message (button names of Discord, Windows and ours aside).
  const mixed = (r: unknown) => {
    const words = JSON.stringify(r)
      .replace(/"(custom_id|url|label)":"(\\.|[^"\\])*"/g, "")
      .replace(/\*\*[^*]+\*\*|\\"[^"\\]+\\"/g, "")
      .replace(/https?:\/\/[^\s")>]+/g, "")
      .replace(/#[a-z-]+/g, "");
    return /\b(kamu|untuk|tekan|yang|selamat|kodemu|ruang|dengan)\b/i.test(words) && /\b(you|your|the|press|welcome|with|rooms)\b/i.test(words);
  };
  const spoken: unknown[] = [];
  const heard = (r: Said) => (spoken.push(r.data), r);

  const halo = heard(await press("jose:v:other", "id"));
  const hiUs = heard(await press("jose:v:other", "en-US", { user: { id: "600000000000000051" } }));
  const hiJa = heard(await press("jose:v:other", "ja", { user: { id: "600000000000000052" } }));
  const hiNone = heard(await press("jose:v:other", undefined, { user: { id: "600000000000000053" } }));
  check("language: a newcomer whose Discord is Indonesian is greeted in Indonesian", halo.data?.content === "Halo, Rani! Selamat datang di Jompt.\n😺 Meong! Ruang Jompt sudah terbuka." && halo.data?.flags === 64, halo);
  check("language: any other language, or none, gets English, and nothing is undefined", [hiUs, hiJa, hiNone].every((r) => r.data?.content === "Hi Rani! Welcome to Jompt.\n😺 Meow! The Jompt rooms are open." && !/undefined|null/.test(JSON.stringify(r))), hiNone);
  const old = heard(await press("jose:v:other", "id", { roles: [KITTEN] }));
  check("language: no greeting for somebody who already has the rooms", old.data?.content === "😺 Meong! Ruang Jompt sudah terbuka.", old);
  const odd = heard(await press("jose:v:other", "en-US", { user: { id: "600000000000000054" }, nick: "**Boss**_ <@1> @everyone" }));
  check("language: a name is shown as written and pings nobody", (odd.data?.content ?? "").startsWith("Hi \\*\\*Boss\\*\\*\\_ \\<\\@1\\> \\@everyone! Welcome to Jompt.") && odd.data?.allowed_mentions?.parse.length === 0 && !odd.data?.allowed_mentions?.users, odd);
  check("language: the answer has one button to the other language", idsIn(halo).join() === "jose:t:en:in:1" && /"label":"English"/.test(JSON.stringify(halo)) && idsIn(hiUs).join() === "jose:t:id:in:1" && /"label":"Bahasa Indonesia"/.test(JSON.stringify(hiUs)));
  const swapped = heard(await press("jose:t:en:in:1", "id"));
  const swappedBack = heard(await press("jose:t:id:in:1", "id"));
  check("language: the button changes the same message, both ways, greeting included", swapped.type === 7 && swapped.data?.content === "Hi Rani! Welcome to Jompt.\n😺 Meow! The Jompt rooms are open." && idsIn(swapped).join() === "jose:t:id:in:1" && swappedBack.type === 7 && swappedBack.data?.content === halo.data?.content && deferralOf({ ...live, type: 3, data: { custom_id: "jose:t:en:in:1" } })?.type === 6, swapped);

  // the English copy of the message in #verifikasi
  const copy = heard(await press("jose:v:show:en", "id"));
  check(
    "language: English under the channel message shows the same message in English to that member only, greeted, its buttons staying English",
    copy.type === 4 && copy.data?.flags === 64 && copy.data?.content === "Hi Rani! Welcome to Jompt." && copy.data?.embeds?.[0].title === "🐾 Welcome to Jompt!" && idsIn(copy).join() === "jose:v:free:en,jose:v:buyer:en,jose:v:other:en,jose:menu:open:en,jose:v:swap:id:1" && deferralOf({ ...live, type: 3, data: { custom_id: "jose:v:show:en" } })?.ephemeral === true,
    copy,
  );
  const copyId = heard(await press("jose:v:swap:id:1", "en-US"));
  check("language: and its own button turns that copy into Indonesian", copyId.type === 7 && copyId.data?.content === "Halo, Rani! Selamat datang di Jompt." && copyId.data?.embeds?.[0].title === "🐾 Selamat datang di Jompt!" && idsIn(copyId).join() === "jose:v:free:id,jose:v:buyer:id,jose:v:other:id,jose:menu:open:id,jose:v:swap:en:1", copyId);

  // after choosing English, the next steps are English, whatever the Discord language
  const freeEn = heard(await press("jose:v:free:en", "id", { user: { id: "600000000000000055" } }));
  check("language: a chosen language carries on: the code", /Here is your JoSe code:/.test(freeEn.data?.embeds?.[0].description ?? "") && freeEn.data?.content === "Hi Rani! Welcome to Jompt." && idsIn(freeEn).includes("jose:t:id:free:1"), freeEn);
  const freeId = heard(await press("jose:t:id:free:1", "id", { user: { id: "600000000000000055" }, roles: [KITTEN] }));
  check("language: the code card switches in place, with the same code", freeId.type === 7 && freeId.data?.content === "Halo, Rani! Selamat datang di Jompt." && /Ini kode JoSe kamu:/.test(freeId.data?.embeds?.[0].description ?? "") && (freeEn.data?.embeds?.[0].description ?? "").includes(codes.get("600000000000000055")!) && (freeId.data?.embeds?.[0].description ?? "").includes(codes.get("600000000000000055")!) && freeId.data?.flags === undefined, freeId);
  const boxEn = await press("jose:v:buyer:en", "id");
  const sentEn = heard((await handleInteraction({ type: 5, locale: "id", guild_id: GUILD, member: { user: { id: "600000000000000056" }, nick: "Rani", roles: [] }, data: { custom_id: "jose:v:code:en", components: [{ components: [{ custom_id: "kode", value: CODE_TYPED }] }] } })) as Said);
  check("language: a chosen language carries on: the box and its answer", boxEn.type === 9 && boxEn.data?.title === "Connect JoSe" && boxEn.data?.custom_id === "jose:v:code:en" && /^Hi Rani! Welcome to Jompt\.\n😻 Done!/.test(sentEn.data?.content ?? "") && idsIn(sentEn).join() === "jose:t:id:ok:1", sentEn);
  const sentId = heard(await press("jose:t:id:ok:1", "en-US", { roles: [KITTEN] }));
  check("language: the answer about a code switches too", sentId.type === 7 && /Berhasil! Role JoSe/.test(sentId.data?.content ?? ""), sentId);
  const menuEn = (await press("jose:menu:open:en", "id")) as Said;
  check("language: a chosen language carries on: the menu, which can switch back", /home-en\.jpg/.test(JSON.stringify(menuEn)) && idsIn(menuEn).join() === "jose:free:en,jose:menu:products:en,jose:menu:profile:en,jose:menu:home:id", menuEn);
  const junk = await press("jose:t:en:nonsense:1", "id");
  check("language: an unknown answer to switch is refused politely", junk.type === 4 && junk.data?.flags === 64);

  // the English button under what everybody reads
  const under = (customId: string, content: string, extra: Partial<Interaction> = {}) => handleInteraction({ type: 3, locale: "id", user: { id: "600000000000000050" }, message: { content }, data: { custom_id: customId }, ...extra }) as Promise<Said>;
  const joinId = joinText(["700000000000000001", "700000000000000009"]);
  const joinEn = heard(await under("jose:hi:join", joinId));
  check("language: the hello in #verifikasi is Indonesian; English shows it in English, for the same people, pinging nobody", !/Welcome|welcome/.test(joinId) && joinEn.data?.flags === 64 && joinEn.data?.content === joinText(["700000000000000001", "700000000000000009"], "en") && !/selamat/i.test(joinEn.data?.content ?? "") && joinEn.data?.allowed_mentions?.parse.length === 0 && !joinEn.data?.allowed_mentions?.users, joinEn);
  const genEn = heard(await under("jose:hi:gen", greetingText("700000000000000001", {})));
  check("language: the hello in #general likewise", /Meow, welcome <@700000000000000001>!/.test(genEn.data?.content ?? "") && genEn.data?.flags === 64, genEn);
  const dmEn = heard(await under("jose:hi:dm", welcomeText(new Map())));
  check("language: the welcome DM likewise", /welcome to Jompt!/.test(dmEn.data?.content ?? "") && !/Selamat|Tekan/.test(dmEn.data?.content ?? "") && (dmEn.data?.content ?? "").length <= 2000, dmEn);
  const secretEn = heard(await under("jose:hi:secret:jose-ngobrol", secretReminder("jose-ngobrol")));
  check("language: the reminder after a deleted secret likewise", /I deleted your message in \*\*#jose-ngobrol\*\*/.test(secretEn.data?.content ?? ""), secretEn);
  check("language: the English buttons are answered after 'thinking', privately", ["jose:hi:join", "jose:hi:gen", "jose:hi:dm", "jose:hi:secret:jose-ngobrol", "jose:news:3"].every((id) => deferralOf({ ...live, type: 3, data: { custom_id: id } })?.ephemeral === true));
  spoken.push(verifyPanel().embeds, verifyPanel(true, "en").embeds, joinId, greetingText("1", {}), welcomeText(new Map()), secretReminder("jose-ngobrol"));
  const twoTongues = spoken.filter(mixed);
  check("language: no message holds two languages", spoken.length >= 20 && twoTongues.length === 0, { said: spoken.length, both: twoTongues.slice(0, 2) });

  // ---- nothing of the shop is left ----
  const SALES = /\b(beli|bayar|buy|harga|price|langganan|subscription|saldo|wallet|top ?up|pembeli|buyer)\b|Rp ?\d/i;
  // Custom cardIds are not read by anybody.
  const leftovers = said.map((t) => t.replace(/"custom_id":"[^"]*"/g, "")).filter((t) => SALES.test(t));
  check("no text or button a member sees speaks of buying or paying, in either language", said.length > 30 && leftovers.length === 0, leftovers.slice(0, 2));
  check("no text says null or undefined", !said.some((t) => /\bundefined\b|[ `>(]null\b/.test(t)));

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
  check("roles: gives and takes as told (whoever gets the JoSe role gets Kitten too; taking it leaves Kitten), and reports the ones that worked in one call", roleCalls().map((c) => `${c.method} ${c.path.split("/")[4]} ${c.path.split("/")[6]}`).join() === `PUT ${U1} ${ROLE},PUT ${U1} ${KITTEN},DELETE ${U2} ${ROLE}` && roleCalls().every((c) => c.auth === "Bot t.o.k") && JSON.stringify(reported()) === JSON.stringify([[{ user: U1, role: true }, { user: U2, role: false }]]) && run1.given === 1 && run1.taken === 1, { run1, paths: roleCalls().map((c) => c.path) });
  resetRun([{ user: U1, role: true }]);
  guildRoles = [{ id: KITTEN, name: "🐱 Kitten" }, { id: ROLE, name: "✨・JoSe" }];
  await roleSync(cfgRoles);
  guildRoles = roleless;
  check("roles: the role renamed to JoSe is found", roleCalls().some((c) => c.path.endsWith(`/members/${U1}/roles/${ROLE}`)) && reported().length === 1, roleCalls().map((c) => c.path));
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
  check("roles: when the JoSe role does not exist nothing is attempted or reported", roleCalls().length === 0 && reported().length === 0 && run6.errorCount === 1 && /JoSe \(or Pembeli\) was not found/.test(run6.errors[0]), run6);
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
  check("roles: when the JoSe role is given but Kitten fails, the change is not reported, so the next run tries again", reported().length === 0 && run11.given === 0 && run11.retry === 1, run11);
  roleAnswer = () => new Response(null, { status: 204 });

  // ---- a new JoSe version, announced by itself ----
  const V = (version: string): Release => ({ version, download: "https://example.test/download/", notes: { id: ["Rapat antar agent lebih cepat.", "Kirim file bisa lebih dari satu."], en: ["Agent meetings are faster.", "You can send more than one file."] } });
  const channelsWere = guildChannels;
  const VCH = "400000000000000030";
  guildChannels = [{ id: CH.news, name: "📣・jose-pengumuman", type: 0 }, { id: VCH, name: "✅・verifikasi", type: 0 }];
  channelMessages = {};
  const DM = "999000999000999000";
  const startRun = (answer: Release | null | Error) => {
    calls.length = 0;
    doorLog.length = 0;
    waiting = answer;
  };
  const announced = () => postsTo(CH.news).map((c) => c.body as { content: string; nonce?: string; enforce_nonce?: boolean; allowed_mentions: { parse: string[]; roles?: string[]; users?: string[] }; components: { components: { style: number; label: string; url?: string; custom_id?: string }[] }[] });
  const told = () => doorLog.filter((d) => d.fn === "releaseTold").map((d) => d.arg);
  const keepLog = console.error;
  console.error = () => undefined;

  delete env.JOSE_RELEASE_NEWS;
  startRun(V("1.2.1"));
  const relOff = await releaseRun(cfgRoles);
  env.JOSE_RELEASE_NEWS = "off";
  await releaseRun(cfgRoles);
  check("release: switched off (the default): no door call, no Discord call, so nothing is sent or marked as told", relOff.status === "off" && doorLog.length === 0 && calls.length === 0 && JSON.stringify(relOff).includes('"sent":0') && JSON.stringify(relOff).includes('"errorCount":0'), relOff);
  env.JOSE_RELEASE_NEWS = "on";
  startRun(null);
  const relNone = await releaseRun(cfgRoles);
  check("release: nothing new: one door call and nothing else", relNone.status === "nothing" && doorLog.length === 1 && calls.length === 0);

  startRun(V("1.2.1"));
  const relSent = await releaseRun(cfgRoles);
  const post = announced()[0];
  check("release: a new version is posted once in #jose-pengumuman, then reported with that version", relSent.status === "sent" && relSent.sent === 1 && announced().length === 1 && JSON.stringify(told()) === '[{"version":"1.2.1"}]' && doorLog.map((d) => d.fn).join() === "releaseToTell,releaseTold", { relSent, doorLog });
  check(
    "release: the message is Indonesian only, as agreed, pointing to #verifikasi",
    post.content ===
      `<@&${ROLE}>\n**JoSe 1.2.1 sudah ada**\n\n**Yang baru**\n• Rapat antar agent lebih cepat.\n• Kirim file bisa lebih dari satu.\n\n**Cara memperbarui**\n1. Unduh file setup-nya, lalu buka.\n2. Ikuti sampai selesai. JoSe yang sedang terbuka ditutup sendiri.\n\nLogin Muse, chat, dan pengaturan kamu tetap ada. Kalau Windows menampilkan "Windows protected your PC", klik **More info**, lalu **Run anyway**.\nBelum punya JoSe? Ambil kodenya gratis di <#${VCH}>.`,
    post.content,
  );
  check("release: it pings the role JoSe and nobody else (never everyone), and carries the version as a nonce", JSON.stringify(post.allowed_mentions) === JSON.stringify({ parse: [], roles: [ROLE] }) && post.nonce === "jose-1.2.1" && post.enforce_nonce === true && !/@everyone|@here/.test(post.content));
  const relButtons = post.components[0].components;
  check("release: two buttons, the download link and English with the version in its id", relButtons.length === 2 && relButtons[0].style === 5 && relButtons[0].label === "Unduh JoSe" && relButtons[0].url === "https://example.test/download/" && relButtons[1].label === "English" && relButtons[1].custom_id === "jose:rilis:en:1.2.1", relButtons);

  channelMessages = { [CH.news]: [{ id: "1", author: { bot: true }, content: post.content }] };
  startRun(V("1.2.1"));
  const relAgain = await releaseRun(cfgRoles);
  check("release: already in the channel (the report failed before): not posted twice, only reported", relAgain.status === "already" && announced().length === 0 && told().length === 1, { relAgain });
  channelMessages = { [CH.news]: [{ id: "1", author: { bot: true }, content: "", embeds: [{ title: "😸 Meong! JoSe 1.2.1 sudah tersedia" }] }] };
  startRun(V("1.2.1"));
  await releaseRun(cfgRoles);
  check("release: a version the owner announced with /rilis is not posted again", announced().length === 0 && told().length === 1);
  channelMessages = { [CH.news]: [{ id: "1", author: { bot: true }, content: "**JoSe 1.2.10 sudah ada**" }, { id: "2", author: { bot: false }, content: "**JoSe 1.2.1 sudah ada**" }] };
  startRun(V("1.2.1"));
  await releaseRun(cfgRoles);
  check("release: another version's heading, or a member typing it, does not count", announced().length === 1);
  channelMessages = {};

  toldFails = true;
  startRun(V("1.3.0"));
  const relUntold = await releaseRun(cfgRoles);
  channelMessages = { [CH.news]: [{ id: "1", author: { bot: true }, content: announced()[0].content }] };
  toldFails = false;
  startRun(V("1.3.0"));
  const relRetold = await releaseRun(cfgRoles);
  check("release: sent but releaseTold fails: the next run does not send again, and reports", relUntold.sent === 1 && relUntold.errorCount === 1 && announced().length === 0 && relRetold.status === "already" && told().length === 1, { relUntold, relRetold });
  channelMessages = {};

  writeFail = (path) => (path === `/channels/${CH.news}/messages` ? json({ message: "oops" }, 500) : null);
  startRun(V("1.4.0"));
  const rel500 = await releaseRun(cfgRoles);
  check("release: a failed send is not reported as told (the next run tries again), and the owner is not bothered about a passing fault", rel500.status === "failed" && told().length === 0 && postsTo(DM).length === 0, rel500);
  writeFail = (path) => (path === `/channels/${CH.news}/messages` ? json({ message: "Missing Permissions", code: 50013 }, 403) : null);
  startRun(V("1.4.0"));
  const rel403 = await releaseRun(cfgRoles);
  const warned = postsTo(DM).map((c) => (c.body as { content: string }).content);
  check("release: refused by Discord (403): not told, and the owner hears it in a private message", told().length === 0 && rel403.status === "failed" && warned.length === 1 && /JoSe 1\.4\.0 belum terkirim/.test(warned[0]) && calls.some((c) => c.path === "/users/@me/channels" && (c.body as { recipient_id: string }).recipient_id === OWNER), { warned, rel403 });
  channelMessages = { [DM]: [{ id: "5", author: { bot: true }, content: warned[0] }] };
  startRun(V("1.4.0"));
  await releaseRun(cfgRoles);
  check("release: once, not every run", postsTo(DM).length === 0 && told().length === 0);
  writeFail = () => null;
  startRun(V("1.4.0"));
  const relLater = await releaseRun(cfgRoles);
  check("release: once the fault is gone the next run sends it", relLater.status === "sent" && told().length === 1);
  channelMessages = {};

  guildRoles = [{ id: KITTEN, name: "🐱 Kitten" }];
  startRun(V("1.5.0"));
  const relNoRole = await releaseRun(cfgRoles);
  guildRoles = roleless;
  guildChannels = [];
  startRun(V("1.5.0"));
  const relNoChannel = await releaseRun(cfgRoles);
  guildChannels = [{ id: CH.news, name: "📣・jose-pengumuman", type: 0 }, { id: VCH, name: "✅・verifikasi", type: 0 }];
  check("release: without the role or the channel nothing is sent or reported, and the owner is told", relNoRole.status === "failed" && relNoChannel.status === "failed" && told().length === 0 && postsTo(DM).length === 1);
  startRun({ ...V("1.6.0"), notes: { id: ["x"], en: [] } });
  const relBad = await releaseRun(cfgRoles);
  startRun(new Error("door down"));
  const relDown = await releaseRun(cfgRoles);
  check("release: an answer that is not as agreed, or a door that is down, sends nothing", relBad.status === "failed" && relDown.status === "failed" && calls.length === 0);
  delete env.JOSE_RELEASE_NEWS;

  published = [V("1.2.1"), V("1.3.0")];
  calls.length = 0;
  const en = (await handleInteraction({ type: 3, locale: "id", guild_id: GUILD, member: { user: { id: BUYER } }, data: { custom_id: "jose:rilis:en:1.2.1" } })) as Any & { data?: { components?: { components: { label: string; url?: string }[] }[] } };
  check(
    "release: English shows the same news in English to that member only, for an older version too",
    en.type === 4 && en.data?.flags === 64 && (en.data?.content ?? "").startsWith("**JoSe 1.2.1 is here**\n\n**What's new**\n• Agent meetings are faster.") && /Get your free code in <#400000000000000030>\./.test(en.data?.content ?? "") && !/sudah ada|Yang baru/.test(en.data?.content ?? "") && en.data?.components?.[0].components[0].label === "Download JoSe" && en.data?.components?.[0].components[0].url === "https://example.test/download/",
    en,
  );
  const gone121 = (await handleInteraction({ type: 3, locale: "id", user: { id: BUYER }, data: { custom_id: "jose:rilis:en:9.9.9" } })) as Any;
  check("release: notes that cannot be loaded say so", gone121.data?.content === "Could not load this right now. Try again in a moment." && gone121.data?.flags === 64);
  check("release: the English button is answered after 'thinking', privately", deferralOf({ ...live, type: 3, data: { custom_id: "jose:rilis:en:1.2.1" } })?.type === 5 && deferralOf({ ...live, type: 3, data: { custom_id: "jose:rilis:en:1.2.1" } })?.ephemeral === true);

  // the sample for the owner
  calls.length = 0;
  doorLog.length = 0;
  waiting = V("1.3.0");
  const preview = await releasePreview(cfgRoles);
  const sampleText = (postsTo(DM)[0]?.body as { content: string }).content;
  check("release preview: the waiting version goes to the owner alone; nothing in the channel, nothing marked as told", preview.sample === "sent to the owner" && preview.version === "1.3.0" && postsTo(CH.news).length === 0 && told().length === 0 && /Contoh, belum dikirim/.test(sampleText) && /JoSe 1\.3\.0 sudah ada/.test(sampleText) && !sampleText.includes("<@&"), { preview, sampleText });
  const bit = (n: number) => String(BigInt(1) << BigInt(n));
  const perms = permissionsIn("G", "me", ["r1"], [{ id: "G", permissions: String(BigInt(1) << BigInt(10)) }, { id: "r1", permissions: "0" }], [{ id: "G", deny: bit(10) }, { id: "r1", allow: String((BigInt(1) << BigInt(10)) | (BigInt(1) << BigInt(11))) }, { id: "me", allow: bit(17) }]);
  check("release preview: what the bot may do in the channel follows its roles and the channel's exceptions", perms.view && perms.send && perms.pingRoles && !perms.history, perms);
  console.error = keepLog;
  guildChannels = channelsWere;
  channelMessages = {};
  writeFail = () => null;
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
  check("scan: the writers get a reminder in Indonesian with an English button, in a private message that does not repeat the secret", dmText.length === 3 && dmText.every((t) => /dihapus/.test(t) && !/I deleted/.test(t) && !/Abc12345|AB12CD34|Secret123/.test(t)) && calls.filter((c) => c.path === "/users/@me/channels" || c.path === "/channels/999000999000999000/messages").filter((c) => /"custom_id":"jose:hi:secret:jose-/.test(JSON.stringify(c.body))).length === 3 && calls.filter((c) => c.path === "/users/@me/channels").length === 3);
  check("scan: #mod-log hears about each deletion without the content, and the log has the kind only", notes.length === 3 && notes.every((t) => /Deleted a message/.test(t) && !/Abc12345|AB12CD34|Secret123/.test(t) && !/allowed_mentions/.test(t)) && joseLogs.length === 3 && joseLogs.every((l) => l.kind === "jose-secret" && !/Abc12345|AB12CD34|Secret123/.test(l.detail)), { notes, joseLogs });
  check("scan: answers the price question as a reply, without pinging the asker", replies.length === 2 && replies[0].message_reference.message_id === sf(1) && /gratis untuk anggota/.test(JSON.stringify((replies[0] as { embeds?: unknown[] }).embeds)) && replies[0].allowed_mentions.parse.length === 0 && replies[0].allowed_mentions.replied_user === false && replies[0].allowed_mentions.users === undefined, replies);
  check("scan: an unknown question is not guessed: it says so and calls the owner (only the owner)", /tidak mau menebak/.test(replies[1].content) && replies[1].content.includes(`<@${OWNER}>`) && JSON.stringify(replies[1].allowed_mentions.users) === JSON.stringify([OWNER]) && replies[1].message_reference.message_id === sf(2) && tick.answered === 1 && tick.asked === 1);
  check("scan: leaves replies, the owner's own messages, plain chat and other channels' questions alone", !replies.some((r) => [sf(4), sf(5), sf(6), sf(7), sf(8), sf(9), sf(12)].includes(r.message_reference.message_id)) && !paths("DELETE").some((c) => c.path.endsWith(sf(12))));
  check("scan: the first run also brings the commands and the AutoMod rule up to date", paths("PUT").length === 1 && (paths("PUT")[0].body as unknown[]).length === 17 && tick.synced.join() === "commands,automod created" && automodRules.some((r) => r.name === JOSE_RULE));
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
  check("welcome DM: points to #jose-mulai-di-sini in either language", ["id", "en"].every((l) => /#jose-mulai-di-sini/.test(welcomeText(new Map(), undefined, l as "id" | "en"))) && /JoSe is free for Jompt members/.test(welcomeText(new Map(), undefined, "en")) && /JoSe gratis untuk anggota Jompt/.test(welcomeText(new Map())));
  joseHooks.q = undefined;
  delete env.DISCORD_BOT_TOKEN;

  console.log(failed ? `\n${failed} check(s) FAILED` : "\ndiscord-bot:check ok");
  if (failed) process.exit(1);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
