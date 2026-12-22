// The button-and-form side of the bot: search without typing a command, token balance, template requests,
// bug reports, showcase posts, the leaderboard and token events. Members only ever press buttons and fill
// small forms; the slash commands are shortcuts for people who like them.
import "server-only";
import { findTemplates } from "@/lib/helper/find";
import { DISCORD_BONUS } from "@/lib/prd/config";
import { SITE } from "@/lib/site";
import { botToken, discord, MESSAGE_FLAGS, postMessage, sendDm, type Embed, type MessageBody } from "./api";
import { note, record } from "./audit";
import { embedFor, promptReply } from "./search";
import { accountUrl, plain, type Lang } from "./text";
import type { Interaction } from "./types";
import * as db from "./store";

const COLOR = 0xffffff;
const MANAGE_GUILD = BigInt(0x20);
const MODERATE_MEMBERS = BigInt(1) << BigInt(40);
export const MIN_ACCOUNT_DAYS = 7;
export const MAX_REQUESTS_PER_DAY = 3;
export const MAX_SHOWCASE_PER_DAY = 3;
export const MAX_ISSUES_PER_MEMBER = 3;
export const MAX_ISSUES_PER_DAY = 15;
export const REFERRAL_WINDOW_DAYS = 14;

const T = (lang: Lang, id: string, en: string) => (lang === "id" ? id : en);

function reply(body: MessageBody, ephemeral = true) {
  return { type: 4, data: { ...body, allowed_mentions: { parse: [] }, ...(ephemeral ? { flags: MESSAGE_FLAGS.EPHEMERAL } : {}) } };
}

export function uid(i: Interaction): string | null {
  return i.member?.user?.id ?? i.user?.id ?? null;
}
function displayName(i: Interaction): string {
  const u = i.member?.user ?? i.user;
  return plain(i.member?.nick || u?.global_name || u?.username || "member", 40);
}

export function isStaff(i: Interaction, staffRole: string | null): boolean {
  const p = i.member?.permissions;
  if (p && /^\d+$/.test(p) && (BigInt(p) & (MANAGE_GUILD | MODERATE_MEMBERS)) !== BigInt(0)) return true;
  return Boolean(staffRole && i.member?.roles?.includes(staffRole));
}

export function accountAgeDays(discordId: string, now = Date.now()): number {
  const created = Number((BigInt(discordId) >> BigInt(22)) + BigInt("1420070400000"));
  return (now - created) / 86_400_000;
}

// ISO week, e.g. 2026-W52. Used for the weekly challenge.
export function isoWeek(date = new Date()): string {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const y = d.getUTCFullYear();
  const week = Math.ceil(((d.getTime() - Date.UTC(y, 0, 1)) / 86_400_000 + 1) / 7);
  return `${y}-W${String(week).padStart(2, "0")}`;
}

// ---- forms (modals) ----

interface Field {
  id: string;
  label: string;
  placeholder?: string;
  long?: boolean;
  max: number;
  required?: boolean;
}
function modal(customId: string, title: string, fields: Field[]) {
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
      content: T(
        lang,
        `Akun Jompt kamu belum terhubung ke Discord. Buka ${accountUrl()}, masuk, lalu tekan **Connect Discord** (+${DISCORD_BONUS} token). Setelah itu cek di sini lagi.`,
        `Your Jompt account is not connected to Discord yet. Open ${accountUrl()}, sign in and press **Connect Discord** (+${DISCORD_BONUS} tokens). Then check here again.`,
      ),
    });
  }
  return reply({ content: T(lang, `Kamu punya **${bal.free + bal.paid}** token Spec.`, `You have **${bal.free + bal.paid}** Spec tokens.`), components: [{ type: 1, components: [{ type: 2, style: 5, label: T(lang, "Buka Jompt", "Open Jompt"), url: `${SITE.url}/templates` }] }] });
}

export async function rankReply(i: Interaction, lang: Lang) {
  const id = uid(i);
  const [top, mine] = await Promise.all([db.topScores(10), id ? db.scoreOf(id) : null]);
  const list = top.length
    ? top.map((s, n) => `${n + 1}. ${plain(s.name ?? "member", 30)} — ${s.points}`).join("\n")
    : T(lang, "Belum ada poin. Kirim karya dan ngobrol di channel untuk mulai.", "No points yet. Show a build or chat in the channels to start.");
  const me = mine ? T(lang, `\nKamu: peringkat ${mine.rank}, ${mine.points} poin.`, `\nYou: rank ${mine.rank}, ${mine.points} points.`) : "";
  return reply({ embeds: [{ title: T(lang, "Papan peringkat", "Leaderboard"), description: `${list}${me}`, color: COLOR }] });
}

async function requestSubmit(i: Interaction, lang: Lang) {
  const id = uid(i)!;
  const idea = plain(field(i, "idea"), 100);
  const details = field(i, "details").slice(0, 500);
  if (!idea) return reply({ content: T(lang, "Tulis dulu template yang dicari.", "Write what you are looking for first.") });
  if ((await db.openRequests(id)) >= MAX_REQUESTS_PER_DAY) return reply({ content: T(lang, "Sudah 3 request hari ini. Coba lagi besok.", "That is 3 requests today. Try again tomorrow.") });
  const similar = await findTemplates(idea, { limit: 3, offset: 0 });
  const channel = (await db.getConfig("channel:prompt-requests")) ?? i.channel_id;
  const token = botToken();
  if (!channel || !token) return reply({ content: T(lang, "Bot belum disetel. Coba lagi nanti.", "The bot is not set up yet. Try again later.") });
  const rid = await db.addRequest(id, displayName(i), idea, details);
  const embed: Embed = {
    title: `Request #${rid}: ${idea}`,
    description: details ? plain(details, 400) : undefined,
    color: COLOR,
    fields: [{ name: "Status", value: "🕐 Open", inline: true }, { name: "By", value: `<@${id}>`, inline: true }],
  };
  await postMessage(token, channel, {
    embeds: [embed],
    components: [
      {
        type: 1,
        components: [
          { type: 2, style: 2, label: "In progress", custom_id: `jompt:req:${rid}:progress` },
          { type: 2, style: 3, label: "Done", custom_id: `jompt:req:${rid}:done` },
          { type: 2, style: 4, label: "Decline", custom_id: `jompt:req:${rid}:declined` },
        ],
      },
    ],
  });
  const hint = similar.items.length
    ? "\n" + T(lang, "Mungkin sudah ada yang cocok:", "There may already be something close:") + "\n" + similar.items.slice(0, 3).map((c) => `• [${plain(c.title, 60)}](<${SITE.url}/templates/${encodeURIComponent(c.slug)}>)`).join("\n")
    : "";
  return reply({ content: T(lang, `Request #${rid} terkirim ke <#${channel}>. Status akan diupdate di sana.`, `Request #${rid} sent to <#${channel}>. Its status is updated there.`) + hint });
}

async function requestStatus(i: Interaction, lang: Lang, rid: number, status: "progress" | "done" | "declined") {
  if (!isStaff(i, await db.getConfig("role:mod"))) return reply({ content: T(lang, "Hanya mod yang bisa mengubah status.", "Only mods can change the status.") });
  const r = await db.setRequestStatus(rid, status);
  if (!r) return reply({ content: T(lang, "Request tidak ditemukan atau statusnya sudah itu.", "Request not found, or it already has that status.") });
  if (status === "done") await announceFulfilled(rid, r);
  const by = uid(i)!;
  await record("request-status", by, `#${rid} ${status}`, `📝 Request #${rid} → ${status} by <@${by}>.`);
  const label = status === "progress" ? "🛠 In progress" : status === "done" ? "✅ Done" : "✖ Declined";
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

// A fulfilled request is announced, and the member who asked gets a DM. Neither may undo the status change.
async function announceFulfilled(rid: number, r: { discord_id: string; idea: string }) {
  const token = botToken();
  if (!token) return;
  const idea = plain(r.idea, 100);
  try {
    const channel = await db.getConfig("channel:announcements");
    if (channel) await postMessage(token, channel, { content: `✅ Requested and delivered: **${idea}**, asked by <@${r.discord_id}>. Find it at <${SITE.url}/templates>` });
  } catch (e) {
    console.error("Discord announcement failed", e instanceof Error ? e.message : e);
  }
  await sendDm(token, r.discord_id, { content: `Your request #${rid} (“${idea}”) is done. Find it at ${SITE.url}/templates` }).catch(() => undefined);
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

async function createIssue(draft: { title: string; body: string }): Promise<string | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/issues`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${githubToken()}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "jompt-discord-bot",
      },
      body: JSON.stringify({ ...draft, labels: ["discord"] }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`GitHub issue failed (${res.status})`);
      return null;
    }
    return ((await res.json()) as { html_url?: string }).html_url ?? null;
  } catch (e) {
    console.error("GitHub issue failed", e instanceof Error ? e.message : e);
    return null;
  }
}

async function bugSubmit(i: Interaction, lang: Lang) {
  const id = uid(i)!;
  const what = field(i, "what").slice(0, 700);
  const where = field(i, "where").slice(0, 200);
  if (!what) return reply({ content: T(lang, "Ceritakan dulu bugnya.", "Describe the bug first.") });
  const channel = (await db.getConfig("channel:bug-report")) ?? i.channel_id;
  const token = botToken();
  if (!channel || !token) return reply({ content: T(lang, "Bot belum disetel.", "The bot is not set up yet.") });
  let issue: string | null = null;
  if (githubToken() && (await db.countLog("bug-issue", id)) < MAX_ISSUES_PER_MEMBER && (await db.countLog("bug-issue", null)) < MAX_ISSUES_PER_DAY) {
    issue = await createIssue(issueDraft(what, where, displayName(i)));
    if (issue) await db.writeLog("bug-issue", id, issue);
  }
  await postMessage(token, channel, {
    embeds: [
      {
        title: "Bug report",
        description: plain(what, 700),
        color: 0xff6b6b,
        fields: [
          { name: "Page", value: where ? plain(where, 200) : "-" },
          { name: "By", value: `<@${id}>` },
        ],
      },
    ],
    components: [{ type: 1, components: [{ type: 2, style: 5, label: issue ? "View GitHub issue" : "Open as GitHub issue", url: issue ?? githubIssueUrl(plain(what, 200), plain(where, 100)) }] }],
  });
  return reply({
    content: issue
      ? T(lang, `Terima kasih. Laporan masuk ke <#${channel}> dan jadi issue GitHub: <${issue}>`, `Thanks. Your report is in <#${channel}> and is now a GitHub issue: <${issue}>`)
      : T(lang, `Terima kasih, laporan masuk ke <#${channel}>.`, `Thanks, your report is in <#${channel}>.`),
  });
}

// ---- referrals: "a friend invited me" ----

export function referralMenu(lang: Lang) {
  return reply({
    content: T(lang, "Siapa yang mengundangmu?", "Who invited you?"),
    components: [{ type: 1, components: [{ type: 5, custom_id: "jompt:ref:pick", placeholder: T(lang, "Pilih temanmu", "Pick your friend"), min_values: 1, max_values: 1 }] }],
  });
}

async function referralPick(i: Interaction, lang: Lang) {
  const me = uid(i)!;
  const inviter = i.data?.values?.[0] ?? "";
  // Type 7 replaces the menu with the answer.
  const done = (content: string) => ({ type: 7, data: { content, components: [], allowed_mentions: { parse: [] } } });
  if (!/^\d{15,21}$/.test(inviter) || inviter === me || i.data?.resolved?.users?.[inviter]?.bot) return done(T(lang, "Pilih orang lain, bukan dirimu sendiri atau bot.", "Pick another person, not yourself or a bot."));
  const joined = Date.parse(i.member?.joined_at ?? "");
  if (!joined || Date.now() - joined > REFERRAL_WINDOW_DAYS * 86_400_000) return done(T(lang, `Hanya untuk anggota yang baru bergabung dalam ${REFERRAL_WINDOW_DAYS} hari.`, `Only for members who joined in the last ${REFERRAL_WINDOW_DAYS} days.`));
  if (accountAgeDays(me) < MIN_ACCOUNT_DAYS) return done(T(lang, `Akun Discord harus berumur minimal ${MIN_ACCOUNT_DAYS} hari.`, `Your Discord account must be at least ${MIN_ACCOUNT_DAYS} days old.`));
  const before = Date.parse(i.data?.resolved?.members?.[inviter]?.joined_at ?? "");
  if (!before || before >= joined) return done(T(lang, "Pilih anggota yang sudah ada sebelum kamu bergabung.", "Pick a member who was here before you joined."));
  if (!(await db.addReferral(me, inviter))) return done(T(lang, "Undanganmu sudah tercatat.", "Your invite is already recorded."));
  const paid = await db.payReferral(me);
  await record("referral", me, `invited by ${inviter}`, `🤝 <@${me}> says <@${inviter}> invited them.${paid ? ` +${db.REFERRAL_TOKENS} token to <@${inviter}>.` : ""}`);
  return done(
    paid
      ? T(lang, `Tercatat. Temanmu dapat +${db.REFERRAL_TOKENS} token.`, `Recorded. Your friend got +${db.REFERRAL_TOKENS} token.`)
      : T(lang, `Tercatat. Temanmu dapat +${db.REFERRAL_TOKENS} token setelah kalian berdua menekan Connect Discord di ${accountUrl()} (maks ${db.REFERRALS_PER_MONTH} undangan per bulan).`, `Recorded. Your friend gets +${db.REFERRAL_TOKENS} token once you both press Connect Discord at ${accountUrl()} (at most ${db.REFERRALS_PER_MONTH} invites a month).`),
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

async function showcaseSubmit(i: Interaction, lang: Lang) {
  const id = uid(i)!;
  const title = plain(field(i, "title"), 80);
  const link = safeLink(field(i, "link"));
  if (!title || !link) return reply({ content: T(lang, "Butuh judul dan link https yang valid.", "A title and a valid https link are needed.") });
  if ((await db.showcaseCountToday(id)) >= MAX_SHOWCASE_PER_DAY) return reply({ content: T(lang, "Sudah 3 karya hari ini. Lanjut besok.", "That is 3 builds today. Continue tomorrow.") });
  const channel = (await db.getConfig("channel:showcase")) ?? i.channel_id;
  const token = botToken();
  if (!channel || !token) return reply({ content: T(lang, "Bot belum disetel.", "The bot is not set up yet.") });
  const sid = await db.addShowcase({ discordId: id, name: displayName(i), title, link, week: isoWeek() });
  const msg = await postMessage(token, channel, {
    content: `🎨 **${title}** by <@${id}> · ${link}\nReact 🔥 to vote for this week's challenge.`,
  });
  await db.setShowcaseMessage(sid, channel, msg.id);
  await discord("PUT", `/channels/${channel}/messages/${msg.id}/reactions/${encodeURIComponent("🔥")}/@me`, token).catch(() => undefined);
  await db.addPoints(`showcase:${sid}`, id, displayName(i), 10);
  return reply({ content: T(lang, `Terkirim ke <#${channel}>. +10 poin.`, `Posted in <#${channel}>. +10 points.`) });
}

// ---- token events ----

export function eventMessage(e: { id: number; title: string; tokens: number; slots: number; endsAt: string }): MessageBody {
  const until = Math.floor(new Date(e.endsAt).getTime() / 1000);
  return {
    embeds: [
      {
        title: `🎁 ${e.title}`,
        description: `Claim **+${e.tokens} Spec tokens**. ${e.slots} spots, ends <t:${until}:R>.\nYou need: your Jompt account connected to Discord (${accountUrl()}), the Kitten role and a Discord account older than ${MIN_ACCOUNT_DAYS} days.`,
        color: COLOR,
      },
    ],
    components: [{ type: 1, components: [{ type: 2, style: 3, label: "Claim tokens", custom_id: `jompt:claim:${e.id}` }] }],
  };
}

export async function eventCommand(i: Interaction, lang: Lang) {
  if (!isStaff(i, null)) return reply({ content: T(lang, "Hanya admin yang bisa membuat event.", "Only admins can create events.") });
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
  if (kitten && !i.member?.roles?.includes(kitten)) return reply({ content: T(lang, "Ambil role Kitten dulu (lihat #get-role).", "Get the Kitten role first (see #get-role).") });
  if (accountAgeDays(id) < MIN_ACCOUNT_DAYS) return reply({ content: T(lang, `Akun Discord harus berumur minimal ${MIN_ACCOUNT_DAYS} hari.`, `Your Discord account must be at least ${MIN_ACCOUNT_DAYS} days old.`) });
  const r = await db.claimEvent(eventId, id);
  if (r.status === "claimed") await note(`🎟 <@${id}> claimed +${r.tokens} tokens (event #${eventId}).`);
  if (r.status === "claimed") return reply({ content: T(lang, `+${r.tokens} token masuk ke akun Jompt kamu. 🎉`, `+${r.tokens} tokens added to your Jompt account. 🎉`) });
  if (r.status === "no-account")
    return reply({ content: T(lang, `Hubungkan dulu akunmu di ${accountUrl()} (tombol **Connect Discord**), lalu klaim lagi.`, `Connect your account at ${accountUrl()} (**Connect Discord** button) first, then claim again.`) });
  if (r.status === "already") return reply({ content: T(lang, "Kamu sudah klaim event ini.", "You already claimed this event.") });
  return reply({ content: T(lang, "Event sudah habis atau berakhir.", "This event is full or over.") });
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
    const found = await findTemplates(more[2], { limit: 5, offset });
    if (!found.items.length) return reply({ content: T(lang, "Sudah habis.", "No more results.") });
    return reply({
      content: T(lang, `Hasil ${offset + 1}–${offset + found.items.length} dari ${found.total}:`, `Results ${offset + 1}–${offset + found.items.length} of ${found.total}:`),
      embeds: found.items.map((c, n) => embedFor(c, lang, n === 0)),
      components: found.total > offset + 5 ? [{ type: 1, components: [{ type: 2, style: 2, label: T(lang, "Lagi", "More"), custom_id: `jompt:more:${offset + 5}:${more[2]}` }] }] : [],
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
