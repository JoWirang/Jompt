// The button-and-form side of the bot: search without typing a command, token balance, template requests,
// bug reports, showcase posts, the leaderboard and token events. Members only ever press buttons and fill
// small forms; the slash commands are shortcuts for people who like them.
import "server-only";
import { findTemplates } from "@/lib/helper/find";
import { accountAgeDays } from "@/lib/discord";
import { DISCORD_BONUS, MIN_ACCOUNT_DAYS } from "@/lib/prd/config";
import { SITE } from "@/lib/site";
import { botToken, discord, MESSAGE_FLAGS, postMessage, sendDm, type Embed, type MessageBody } from "./api";
import { note, record } from "./audit";
import { card, DANGER } from "./look";
import { embedFor, promptReply, SHOWN } from "./search";
import { accountUrl, plain, type Lang } from "./text";
import type { Interaction } from "./types";
import * as db from "./store";

const MANAGE_GUILD = BigInt(0x20);
const MODERATE_MEMBERS = BigInt(1) << BigInt(40);
export { MIN_ACCOUNT_DAYS };
export const MAX_REQUESTS_PER_DAY = 3;
export const MAX_SHOWCASE_PER_DAY = 3;
// Automatic GitHub issues. Every report still reaches #bug-report; these only decide what goes on to GitHub.
export const MAX_ISSUES_PER_MEMBER = 2; // per day
export const MAX_ISSUES_PER_DAY = 10; // all members together
export const MAX_OPEN_ISSUES = 20; // no new ones while this many from Discord are still open
export const REFERRAL_WINDOW_DAYS = 14;

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);

function reply(body: MessageBody, ephemeral = true) {
  return { type: 4, data: { ...body, allowed_mentions: { parse: [] }, ...(ephemeral ? { flags: MESSAGE_FLAGS.EPHEMERAL } : {}) } };
}

export function uid(i: Interaction): string | null {
  return i.member?.user?.id ?? i.user?.id ?? null;
}
const linkTo = (label: string, url: string) => [{ type: 1, components: [{ type: 2, style: 5, label, url }] }];
function displayName(i: Interaction): string {
  const u = i.member?.user ?? i.user;
  return plain(i.member?.nick || u?.global_name || u?.username || "member", 40);
}

export function isStaff(i: Interaction, staffRole: string | null): boolean {
  const p = i.member?.permissions;
  if (p && /^\d+$/.test(p) && (BigInt(p) & (MANAGE_GUILD | MODERATE_MEMBERS)) !== BigInt(0)) return true;
  return Boolean(staffRole && i.member?.roles?.includes(staffRole));
}

export { accountAgeDays };

// ISO week, e.g. 2026-W52. Used for the weekly challenge.
export function isoWeek(date = new Date()): string {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const y = d.getUTCFullYear();
  const week = Math.ceil(((d.getTime() - Date.UTC(y, 0, 1)) / 86_400_000 + 1) / 7);
  return `${y}-W${String(week).padStart(2, "0")}`;
}

// ---- forms (modals) ----

export interface Field {
  id: string;
  label: string;
  placeholder?: string;
  long?: boolean;
  max: number;
  required?: boolean;
}
export function modal(customId: string, title: string, fields: Field[]) {
  return {
    type: 9,
    data: {
      custom_id: customId,
      title: title.slice(0, 45),
      components: fields.map((f) => ({
        type: 1,
        components: [{ type: 4, custom_id: f.id, style: f.long ? 2 : 1, label: f.label.slice(0, 45), placeholder: f.placeholder, max_length: f.max, required: f.required ?? true }],
      })),
    },
  };
}
export function field(i: Interaction, id: string): string {
  for (const row of i.data?.components ?? []) for (const c of row.components ?? []) if (c.custom_id === id) return (c.value ?? "").trim();
  return "";
}

export function searchModal(lang: Lang) {
  return modal("jompt:m:search", T(lang, "Cari template", "Find a template"), [
    { id: "q", label: T(lang, "Website apa yang kamu mau?", "What website do you want?"), placeholder: T(lang, "mis. restoran gelap, portfolio minimal", "e.g. dark restaurant, minimal portfolio"), max: 60 },
  ]);
}
function requestModal(lang: Lang) {
  return modal("jompt:m:request", T(lang, "Request template", "Request a template"), [
    { id: "idea", label: T(lang, "Template apa yang kamu cari?", "What template are you looking for?"), placeholder: T(lang, "mis. landing page toko bunga", "e.g. flower shop landing page"), max: 100 },
    { id: "details", label: T(lang, "Detail / contoh link (opsional)", "Details or example links (optional)"), long: true, max: 500, required: false },
  ]);
}
// With a GitHub token the report becomes a public issue, and the form says so.
const githubToken = () => (process.env.GITHUB_ISSUES_TOKEN ?? "").trim();
const REPO = SITE.github.replace("https://github.com/", "").replace(/\/issues$/, "");

function bugModal(lang: Lang) {
  return modal("jompt:m:bug", githubToken() ? T(lang, "Lapor bug (tampil publik di GitHub)", "Report a bug (public on GitHub)") : T(lang, "Lapor bug", "Report a bug"), [
    { id: "what", label: T(lang, "Apa yang terjadi?", "What happened?"), long: true, max: 700 },
    { id: "where", label: T(lang, "Di halaman / link mana?", "Which page or link?"), placeholder: "https://jompt.my.id/…", max: 200, required: false },
  ]);
}
function showcaseModal(lang: Lang) {
  return modal("jompt:m:showcase", T(lang, "Pamerkan karyamu", "Show your build"), [
    { id: "title", label: T(lang, "Judul karya", "Title of your build"), max: 80 },
    { id: "link", label: T(lang, "Link (https://…)", "Link (https://…)"), placeholder: "https://", max: 200 },
  ]);
}

// ---- answers ----

export async function tokensReply(i: Interaction, lang: Lang) {
  const id = uid(i);
  const bal = id ? await db.tokenBalance(id) : null;
  if (!bal) {
    return reply({
      embeds: [
        card(
          T(lang, "🎟️ Akunmu belum terhubung", "🎟️ Your account is not connected"),
          T(
            lang,
            `1. Buka [akun Jompt](${accountUrl()}) dan masuk\n2. Tekan **Connect Discord** (+${DISCORD_BONUS} token)\n3. Balik ke sini buat cek lagi 🐾`,
            `1. Open your [Jompt account](${accountUrl()}) and sign in\n2. Press **Connect Discord** (+${DISCORD_BONUS} tokens)\n3. Come back here to check again 🐾`,
          ),
        ),
      ],
      components: linkTo(T(lang, "Hubungkan akun", "Connect my account"), accountUrl()),
    });
  }
  const total = bal.free + bal.paid;
  return reply({
    embeds: [card(T(lang, "🎟️ Kantong token kamu", "🎟️ Your token pouch"), T(lang, `Kamu punya **${total}** token Spec.\nPakai di halaman template mana pun. 🐾`, `You have **${total}** Spec tokens.\nUse them on any template page. 🐾`))],
    components: linkTo(T(lang, "Buka Jompt", "Open Jompt"), `${SITE.url}/templates`),
  });
}

export async function rankReply(i: Interaction, lang: Lang) {
  const id = uid(i);
  const [top, mine] = await Promise.all([db.topScores(10), id ? db.scoreOf(id) : null]);
  const list = top.length
    ? top.map((s, n) => `${["🥇", "🥈", "🥉"][n] ?? `**${n + 1}.**`} ${plain(s.name ?? "member", 30)} · **${s.points}** ${T(lang, "poin", "pts")}`).join("\n")
    : T(lang, "Mangkuk peringkatnya masih kosong. Pamerkan karya atau ngobrol di channel, siapa cepat dia jadi top cat. 🐾", "The bowl is still empty. Show a build or chat in the channels and be the first top cat. 🐾");
  const me = mine ? T(lang, `\n\n🐱 Kamu: peringkat **${mine.rank}** dengan **${mine.points}** poin`, `\n\n🐱 You: rank **${mine.rank}** with **${mine.points}** points`) : "";
  const goal = T(lang, "50 poin = Lasagna Cat · 150 poin = Nermal", "50 pts = Lasagna Cat · 150 pts = Nermal");
  return reply({ embeds: [card(T(lang, "🏅 Papan peringkat kucing", "🏅 Top cats"), `${list}${me}`, { footer: { text: `🐾 ${goal}` } })] });
}

export function requestCard(rid: number, by: string, idea: string, details: string): Embed {
  return card(`📝 Request #${rid} · ${idea}`, details ? `> ${plain(details, 400)}` : "", {
    fields: [{ name: "Status", value: "🕐 Open", inline: true }, { name: "By", value: `<@${by}>`, inline: true }],
  });
}

async function requestSubmit(i: Interaction, lang: Lang) {
  const id = uid(i)!;
  const idea = plain(field(i, "idea"), 100);
  const details = field(i, "details").slice(0, 500);
  if (!idea) return reply({ content: T(lang, "😿 Tulis dulu template yang dicari.", "😿 Write what you are looking for first.") });
  if ((await db.openRequests(id)) >= MAX_REQUESTS_PER_DAY) return reply({ content: T(lang, "😴 Sudah 3 request hari ini. Kucingnya istirahat, coba lagi besok.", "😴 That is 3 requests today. The cat needs a nap, try again tomorrow.") });
  const similar = await findTemplates(idea, { limit: 3, offset: 0 });
  const channel = (await db.getConfig("channel:prompt-requests")) ?? i.channel_id;
  const token = botToken();
  if (!channel || !token) return reply({ content: T(lang, "🙀 Bot belum disetel. Coba lagi nanti.", "🙀 The bot is not set up yet. Try again later.") });
  const rid = await db.addRequest(id, displayName(i), idea, details);
  const embed = requestCard(rid, id, idea, details);
  await postMessage(token, channel, {
    embeds: [embed],
    components: [
      {
        type: 1,
        components: [
          { type: 2, style: 2, label: "🛠️ In progress", custom_id: `jompt:req:${rid}:progress` },
          { type: 2, style: 3, label: "✅ Done", custom_id: `jompt:req:${rid}:done` },
          { type: 2, style: 4, label: "✖️ Decline", custom_id: `jompt:req:${rid}:declined` },
        ],
      },
    ],
  });
  const hint = similar.items.length
    ? "\n\n" + T(lang, "👀 Mungkin sudah ada yang mirip:", "👀 There may already be something close:") + "\n" + similar.items.slice(0, 3).map((c) => `- [${plain(c.title, 60)}](<${SITE.url}/templates/${encodeURIComponent(c.slug)}>)`).join("\n")
    : "";
  return reply({ content: T(lang, `😺 Request **#${rid}** sudah aku antar ke <#${channel}>. Statusnya diupdate di sana.`, `😺 I carried request **#${rid}** to <#${channel}>. Watch its status there.`) + hint });
}

async function requestStatus(i: Interaction, lang: Lang, rid: number, status: "progress" | "done" | "declined") {
  if (!isStaff(i, await db.getConfig("role:mod"))) return reply({ content: T(lang, "😼 Cuma mod yang bisa ubah status.", "😼 Only mods can change the status.") });
  const r = await db.setRequestStatus(rid, status);
  if (!r) return reply({ content: T(lang, "😿 Request tidak ditemukan atau statusnya sudah itu.", "😿 Request not found, or it already has that status.") });
  if (status === "done") await announceFulfilled(rid, r);
  const by = uid(i)!;
  await record("request-status", by, `#${rid} ${status}`, `📝 Request #${rid} → ${status} by <@${by}>.`);
  const label = status === "progress" ? "🛠️ In progress" : status === "done" ? "✅ Done" : "✖️ Declined";
  const embed = i.message?.embeds?.[0];
  if (!embed) return reply({ content: label });
  const fields = (embed.fields ?? []).map((f) => (f.name === "Status" ? { ...f, value: label } : f));
  const done = status !== "progress";
  // Type 7 edits the message the button is on.
  return {
    type: 7,
    data: { embeds: [{ ...embed, fields }], components: done ? [] : i.message?.components, allowed_mentions: { parse: [] } },
  };
}

export function fulfilledMessage(idea: string, by: string): MessageBody {
  return { embeds: [card("✅ Request delivered", `**${idea}**\nasked by <@${by}>\n\nIt's in the catalog. Go pounce. 🐾`)], components: linkTo("Open the catalog", `${SITE.url}/templates`) };
}

// A fulfilled request is announced, and the member who asked gets a DM. Neither may undo the status change.
async function announceFulfilled(rid: number, r: { discord_id: string; idea: string }) {
  const token = botToken();
  if (!token) return;
  const idea = plain(r.idea, 100);
  try {
    const channel = await db.getConfig("channel:announcements");
    if (channel) await postMessage(token, channel, fulfilledMessage(idea, r.discord_id));
  } catch (e) {
    console.error("Discord announcement failed", e instanceof Error ? e.message : e);
  }
  await sendDm(token, r.discord_id, { content: `😺 **Meow!** Your request #${rid} (“${idea}”) is done.\nGo find it: ${SITE.url}/templates` }).catch(() => undefined);
}

function githubIssueUrl(what: string, where: string): string {
  const u = new URL(`${SITE.github}/new`);
  u.searchParams.set("title", what.slice(0, 60));
  u.searchParams.set("body", `${what.slice(0, 200)}\n\nPage: ${where.slice(0, 100)}`);
  return u.toString().slice(0, 512);
}

// What a member typed goes inside a code block, so it cannot mention anyone or add markup on GitHub.
export function issueDraft(what: string, where: string, by: string): { title: string; body: string } {
  const clean = (s: string) => s.replace(/~{3,}/g, "~~");
  return {
    title: `[Discord] ${what.replace(/\s+/g, " ").replace(/@/g, "@\u200b").replace(/#(?=\d)/g, "#\u200b").slice(0, 80)}`,
    body: `Reported from the Jompt Discord.\n\n~~~~text\n${clean(what)}\n\nPage: ${clean(where) || "-"}\nReporter: ${clean(by)}\n~~~~\n`,
  };
}

// Too little to act on: under 20 characters or under 4 different words.
export const worthAnIssue = (what: string) => issueText(what).length >= 20 && new Set(issueText(what).split(" ")).size >= 4;
// The same report in other capitals or punctuation is the same report.
export const issueText = (what: string) => what.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

const github = (path: string, init: RequestInit = {}) =>
  fetch(`https://api.github.com/repos/${REPO}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${githubToken()}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "jompt-discord-bot",
    },
    signal: AbortSignal.timeout(8000),
  });

// Open issues the bot made, or null when GitHub did not say (then nothing new is made).
async function openDiscordIssues(): Promise<number | null> {
  try {
    const res = await github("/issues?state=open&per_page=100");
    if (!res.ok) {
      console.error(`GitHub issue list failed (${res.status})`);
      return null;
    }
    return ((await res.json()) as { title?: string; pull_request?: unknown }[]).filter((x) => !x.pull_request && x.title?.startsWith("[Discord]")).length;
  } catch (e) {
    console.error("GitHub issue list failed", e instanceof Error ? e.message : e);
    return null;
  }
}

// The URL of the issue for this report: a new one, the one already there for the same text, or null.
async function fileIssue(id: string, what: string, where: string, by: string): Promise<{ url: string | null; same?: boolean }> {
  const none = { url: null };
  if (!githubToken() || accountAgeDays(id) < MIN_ACCOUNT_DAYS || !worthAnIssue(what)) return none;
  const place = await db.reserveIssue(id, issueText(what), MAX_ISSUES_PER_MEMBER, MAX_ISSUES_PER_DAY);
  if (!place) return none;
  if ("same" in place) return { url: place.same, same: true };
  const open = await openDiscordIssues();
  if (open === null || open >= MAX_OPEN_ISSUES) {
    await db.releaseIssue(place.id);
    return none;
  }
  try {
    const res = await github("/issues", { method: "POST", body: JSON.stringify({ ...issueDraft(what, where, by), labels: ["discord"] }) });
    if (!res.ok) {
      console.error(`GitHub issue failed (${res.status})`);
      await db.releaseIssue(place.id); // GitHub said no, so nothing was made
      return none;
    }
    const url = ((await res.json()) as { html_url?: string }).html_url ?? null;
    if (url) {
      await db.setIssueUrl(place.id, url);
      await db.writeLog("bug-issue", id, url);
    }
    return { url };
  } catch (e) {
    // No answer: it may have been made, so the place stays taken.
    console.error("GitHub issue failed", e instanceof Error ? e.message : e);
    return none;
  }
}

export function bugCard(by: string, what: string, where: string): Embed {
  return card("🐞 Bug report", `> ${plain(what, 700)}`, {
    color: DANGER,
    fields: [
      { name: "📍 Page", value: where ? plain(where, 200) : "-" },
      { name: "👤 By", value: `<@${by}>` },
    ],
  });
}

async function bugSubmit(i: Interaction, lang: Lang) {
  const id = uid(i)!;
  const what = field(i, "what").slice(0, 700);
  const where = field(i, "where").slice(0, 200);
  if (!what) return reply({ content: T(lang, "😿 Ceritakan dulu bugnya.", "😿 Describe the bug first.") });
  const channel = (await db.getConfig("channel:bug-report")) ?? i.channel_id;
  const token = botToken();
  if (!channel || !token) return reply({ content: T(lang, "🙀 Bot belum disetel.", "🙀 The bot is not set up yet.") });
  const { url: issue, same } = await fileIssue(id, what, where, displayName(i));
  await postMessage(token, channel, {
    embeds: [bugCard(id, what, where)],
    components: linkTo(issue ? "View GitHub issue" : "Open as GitHub issue", issue ?? githubIssueUrl(plain(what, 200), plain(where, 100))),
  });
  return reply({
    content: issue && same
      ? T(lang, `😺 Makasih! Laporanmu ada di <#${channel}>. Bug yang sama sudah tercatat di <${issue}>`, `😺 Thanks! Your report is in <#${channel}>. The same bug is already filed at <${issue}>`)
      : issue
      ? T(lang, `😺 Makasih! Laporanmu ada di <#${channel}> dan sudah jadi issue GitHub: <${issue}>`, `😺 Thanks! Your report is in <#${channel}> and is now a GitHub issue: <${issue}>`)
      : T(lang, `😺 Makasih! Laporanmu sudah masuk ke <#${channel}>.`, `😺 Thanks! Your report is in <#${channel}>.`),
  });
}

// ---- referrals: "a friend invited me" ----

export function referralMenu(lang: Lang) {
  return reply({
    content: T(lang, "🤝 Siapa yang ngajak kamu ke sini?", "🤝 Who invited you here?"),
    components: [{ type: 1, components: [{ type: 5, custom_id: "jompt:ref:pick", placeholder: T(lang, "Pilih temanmu", "Pick your friend"), min_values: 1, max_values: 1 }] }],
  });
}

async function referralPick(i: Interaction, lang: Lang) {
  const me = uid(i)!;
  const inviter = i.data?.values?.[0] ?? "";
  // Type 7 replaces the menu with the answer.
  const done = (content: string) => ({ type: 7, data: { content, components: [], allowed_mentions: { parse: [] } } });
  if (!/^\d{15,21}$/.test(inviter) || inviter === me || i.data?.resolved?.users?.[inviter]?.bot) return done(T(lang, "😼 Pilih orang lain, bukan dirimu sendiri atau bot.", "😼 Pick another person, not yourself or a bot."));
  const joined = Date.parse(i.member?.joined_at ?? "");
  if (!joined || Date.now() - joined > REFERRAL_WINDOW_DAYS * 86_400_000) return done(T(lang, `😿 Cuma untuk anggota yang baru gabung dalam ${REFERRAL_WINDOW_DAYS} hari.`, `😿 Only for members who joined in the last ${REFERRAL_WINDOW_DAYS} days.`));
  if (accountAgeDays(me) < MIN_ACCOUNT_DAYS) return done(T(lang, `🐣 Akun Discord harus berumur minimal ${MIN_ACCOUNT_DAYS} hari.`, `🐣 Your Discord account must be at least ${MIN_ACCOUNT_DAYS} days old.`));
  const before = Date.parse(i.data?.resolved?.members?.[inviter]?.joined_at ?? "");
  if (!before || before >= joined) return done(T(lang, "😼 Pilih anggota yang sudah ada sebelum kamu gabung.", "😼 Pick a member who was here before you joined."));
  if (!(await db.addReferral(me, inviter))) return done(T(lang, "😺 Undanganmu sudah tercatat.", "😺 Your invite is already recorded."));
  const paid = await db.payReferral(me);
  await record("referral", me, `invited by ${inviter}`, `🤝 <@${me}> says <@${inviter}> invited them.${paid ? ` +${db.REFERRAL_TOKENS} token to <@${inviter}>.` : ""}`);
  return done(
    paid
      ? T(lang, `😸 Tercatat! Temanmu dapat **+${db.REFERRAL_TOKENS} token**.`, `😸 Done! Your friend got **+${db.REFERRAL_TOKENS} token**.`)
      : T(lang, `😺 Tercatat! Temanmu dapat **+${db.REFERRAL_TOKENS} token** setelah kalian berdua Connect Discord di [akun Jompt](<${accountUrl()}>).\n-# Maksimal ${db.REFERRALS_PER_MONTH} undangan per bulan.`, `😺 Recorded! Your friend gets **+${db.REFERRAL_TOKENS} token** once you both Connect Discord on your [Jompt account](<${accountUrl()}>).\n-# At most ${db.REFERRALS_PER_MONTH} invites a month.`),
  );
}

export function safeLink(raw: string): string | null {
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" || !u.hostname.includes(".") || u.username || u.password) return null;
    return u.toString().slice(0, 300);
  } catch {
    return null;
  }
}

// Plain text, not a card, so Discord still shows a preview of the linked site.
export function showcasePost(title: string, by: string, link: string): MessageBody {
  return { content: `### 🎨 ${title}\nby <@${by}>\n${link}\n-# 🔥 to vote for this week's challenge` };
}

async function showcaseSubmit(i: Interaction, lang: Lang) {
  const id = uid(i)!;
  const title = plain(field(i, "title"), 80);
  const link = safeLink(field(i, "link"));
  if (!title || !link) return reply({ content: T(lang, "😿 Butuh judul dan link https yang valid.", "😿 A title and a valid https link are needed.") });
  if ((await db.showcaseCountToday(id)) >= MAX_SHOWCASE_PER_DAY) return reply({ content: T(lang, "😴 Sudah 3 karya hari ini. Lanjut besok ya.", "😴 That is 3 builds today. Continue tomorrow.") });
  const channel = (await db.getConfig("channel:showcase")) ?? i.channel_id;
  const token = botToken();
  if (!channel || !token) return reply({ content: T(lang, "🙀 Bot belum disetel.", "🙀 The bot is not set up yet.") });
  const sid = await db.addShowcase({ discordId: id, name: displayName(i), title, link, week: isoWeek() });
  const msg = await postMessage(token, channel, showcasePost(title, id, link));
  await db.setShowcaseMessage(sid, channel, msg.id);
  await discord("PUT", `/channels/${channel}/messages/${msg.id}/reactions/${encodeURIComponent("🔥")}/@me`, token).catch(() => undefined);
  await db.addPoints(`showcase:${sid}`, id, displayName(i), 10);
  return reply({ content: T(lang, `😻 Keren! Karyamu sudah tayang di <#${channel}>. **+10 poin**.`, `😻 Lovely! Your build is up in <#${channel}>. **+10 points**.`) });
}

// ---- token events ----

export function eventMessage(e: { id: number; title: string; tokens: number; slots: number; endsAt: string }): MessageBody {
  const until = Math.floor(new Date(e.endsAt).getTime() / 1000);
  return {
    embeds: [
      card(
        `🎁 ${e.title}`,
        `Grab **+${e.tokens} Spec tokens** before the bowl is empty. 🐟\n\n` +
          `**Spots:** ${e.slots}\n**Ends:** <t:${until}:R>\n\n` +
          `**You need**\n- your [Jompt account](${accountUrl()}) connected to Discord\n- the Kitten role\n- a Discord account older than ${MIN_ACCOUNT_DAYS} days`,
      ),
    ],
    components: [{ type: 1, components: [{ type: 2, style: 3, label: "🎁 Claim tokens", custom_id: `jompt:claim:${e.id}` }] }],
  };
}

export async function eventCommand(i: Interaction, lang: Lang) {
  if (!isStaff(i, null)) return reply({ content: T(lang, "😼 Cuma admin yang bisa bikin event.", "😼 Only admins can create events.") });
  const opt = (n: string) => i.data?.options?.find((o) => o.name === n)?.value;
  const tokens = Math.min(Math.max(Math.floor(Number(opt("tokens")) || 1), 1), 20);
  const slots = Math.min(Math.max(Math.floor(Number(opt("slots")) || 20), 1), 500);
  const hours = Math.min(Math.max(Math.floor(Number(opt("hours")) || 24), 1), 168);
  const title = plain(String(opt("title") ?? "Token event"), 80) || "Token event";
  const e = await db.createEvent({ title, tokens, slots, hours, by: uid(i)! });
  await record("event", uid(i)!, `#${e.id} +${tokens} x${slots} ${hours}h`, `🎁 <@${uid(i)}> started event #${e.id} “${title}”: +${tokens} tokens, ${slots} spots, ${hours} h.`);
  return reply(eventMessage({ ...e, title, tokens, slots }), false);
}

async function claimReply(i: Interaction, lang: Lang, eventId: number) {
  const id = uid(i)!;
  const kitten = await db.getConfig("role:kitten");
  if (kitten && !i.member?.roles?.includes(kitten)) return reply({ content: T(lang, "🐱 Ambil role Kitten dulu (lihat channel get-role).", "🐱 Get the Kitten role first (see the get-role channel).") });
  if (accountAgeDays(id) < MIN_ACCOUNT_DAYS) return reply({ content: T(lang, `🐣 Akun Discord harus berumur minimal ${MIN_ACCOUNT_DAYS} hari.`, `🐣 Your Discord account must be at least ${MIN_ACCOUNT_DAYS} days old.`) });
  const r = await db.claimEvent(eventId, id);
  if (r.status === "claimed") await note(`🎟️ <@${id}> claimed **+${r.tokens}** tokens · event #${eventId}`);
  if (r.status === "claimed") return reply({ content: T(lang, `😸 **+${r.tokens} token** masuk ke akun Jompt kamu. Nyam!`, `😸 **+${r.tokens} tokens** landed in your Jompt account. Yum!`) });
  if (r.status === "no-account")
    return reply({ content: T(lang, `😿 Hubungkan dulu [akun Jompt](<${accountUrl()}>) kamu (tombol **Connect Discord**), lalu klaim lagi.`, `😿 Connect your [Jompt account](<${accountUrl()}>) first (**Connect Discord** button), then claim again.`) });
  if (r.status === "already") return reply({ content: T(lang, "😼 Kamu sudah klaim event ini.", "😼 You already claimed this event.") });
  return reply({ content: T(lang, "😿 Mangkuknya sudah kosong. Event habis atau berakhir.", "😿 The bowl is empty. This event is full or over.") });
}

// ---- routing ----

export async function hubComponent(i: Interaction, lang: Lang): Promise<unknown | null> {
  const id = i.data?.custom_id ?? "";
  if (id === "jompt:search") return searchModal(lang);
  if (id === "jompt:random") return promptReply({ ...i, data: { name: "prompt", options: [{ name: "private", value: true }] } }, lang);
  if (id === "jompt:tokens") return tokensReply(i, lang);
  if (id === "jompt:rank") return rankReply(i, lang);
  if (id === "jompt:request") return requestModal(lang);
  if (id === "jompt:bug") return bugModal(lang);
  if (id === "jompt:submit") return showcaseModal(lang);
  if (id === "jompt:ref") return referralMenu(lang);
  if (id === "jompt:ref:pick") return referralPick(i, lang);
  const more = /^jompt:more:(\d{1,3}):(.{1,60})$/.exec(id);
  if (more) {
    const offset = Number(more[1]);
    const found = await findTemplates(more[2], { limit: SHOWN, offset });
    if (!found.items.length) return reply({ content: T(lang, "😿 Sudah habis.", "😿 No more results.") });
    return reply({
      content: T(lang, `### 🐾 Hasil ${offset + 1}–${offset + found.items.length} dari ${found.total}`, `### 🐾 Results ${offset + 1}–${offset + found.items.length} of ${found.total}`),
      embeds: found.items.map((c) => embedFor(c, lang)),
      components: found.total > offset + SHOWN ? [{ type: 1, components: [{ type: 2, style: 2, label: T(lang, "Lagi dong", "More, please"), custom_id: `jompt:more:${offset + SHOWN}:${more[2]}` }] }] : [],
    });
  }
  const req = /^jompt:req:(\d{1,9}):(progress|done|declined)$/.exec(id);
  if (req) return requestStatus(i, lang, Number(req[1]), req[2] as "progress" | "done" | "declined");
  const claim = /^jompt:claim:(\d{1,9})$/.exec(id);
  if (claim) return claimReply(i, lang, Number(claim[1]));
  return null;
}

export async function modalSubmit(i: Interaction, lang: Lang): Promise<unknown | null> {
  const id = i.data?.custom_id ?? "";
  if (!uid(i)) return null;
  if (id === "jompt:m:search") return promptReply({ ...i, data: { name: "prompt", options: [{ name: "query", value: field(i, "q") }, { name: "private", value: true }] } }, lang);
  if (id === "jompt:m:request") return requestSubmit(i, lang);
  if (id === "jompt:m:bug") return bugSubmit(i, lang);
  if (id === "jompt:m:showcase") return showcaseSubmit(i, lang);
  return null;
}
