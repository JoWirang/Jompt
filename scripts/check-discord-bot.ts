// Offline check of the Discord bot (lib/discord-bot/): request signatures, the slash command definitions,
// the answers to /prompt, /jompt and the guide buttons, the "new drop" notice, the AutoMod rules and the
// setup actions, with a fake Discord and an in-memory table. No network, no database, no token.
//   npm run discord-bot:check
import { generateKeyPairSync, sign } from "node:crypto";
import { announceDrops, dropMessage, pickShown, type Candidate, type DropsDeps } from "../lib/discord-bot/drops";
import { commandDefinitions, handleInteraction, PANELS, panelMessage, type Interaction } from "../lib/discord-bot/commands";
import { accountAgeDays, isoWeek, issueDraft, issueText, isStaff, safeLink, worthAnIssue } from "../lib/discord-bot/community";
import { deferralOf, deferredAnswer, isSearch } from "../lib/discord-bot/defer";
import { instagramLink } from "../lib/discord-bot/staff";
import { welcomeText } from "../lib/discord-bot/welcome";
import { awardsFrom } from "../lib/discord-bot/jobs";
import { missingPermissions, slug as slugOf } from "../lib/discord-bot/provision";
import { ensureAutomod, ruleBody, ruleSpecs } from "../lib/discord-bot/automod";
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
  body: unknown;
  auth: string | null;
}
const calls: Call[] = [];
let automodRules: { id: string; name: string }[] = [];
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { "content-type": "application/json" } });
globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
  const url = new URL(String(input));
  const path = url.pathname.replace("/api/v10", "");
  const headers = new Headers(init.headers);
  const body = init.body ? JSON.parse(String(init.body)) : undefined;
  calls.push({ method: init.method ?? "GET", path, body, auth: headers.get("authorization") });
  if (path.endsWith("/auto-moderation/rules") && (init.method ?? "GET") === "GET") return json(automodRules);
  if (path.endsWith("/auto-moderation/rules") && init.method === "POST") {
    const id = String(1000 + automodRules.length);
    automodRules.push({ id, name: (body as { name: string }).name });
    return json({ id });
  }
  if (/\/auto-moderation\/rules\/\d+$/.test(path) && init.method === "PATCH") return json({});
  if (path.endsWith("/commands") && init.method === "PUT") return json((body as { name: string }[]).map((c, i) => ({ id: String(i), name: c.name })));
  if (path === "/users/@me/channels") return json({ id: "999000999000999000" });
  if (/\/channels\/\d+\/messages$/.test(path)) return json({ id: "42" });
  if (path === "/users/@me" || /^\/guilds\/\d+$/.test(path) || /^\/channels\/\d+$/.test(path)) return json({ id: "1" });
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
  let defsOk = defs.length === 7;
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
  check("setup: registers the seven commands for the server", JSON.stringify(s1.commands) === '["prompt","jompt","token","rank","event","stats","reel"]' && calls[0].path === "/applications/111222333444555666/guilds/111222333444555777/commands");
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

  console.log(failed ? `\n${failed} check(s) FAILED` : "\ndiscord-bot:check ok");
  if (failed) process.exit(1);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
