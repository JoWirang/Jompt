// The slash commands, the panels and the routing of everything members press: plain functions from an
// interaction (what Discord sends) to a response (what we send back in the same HTTP request). Discord wants
// the answer within 3 seconds.
import "server-only";
import { TYPE_WORDS } from "@/lib/spec-guess";
import { SITE } from "@/lib/site";
import { overLimit } from "@/lib/rate-limit";
import { botConfig, botToken, sendDm, type MessageBody } from "./api";
import { eventCommand, hubComponent, isStaff, modalSubmit, rankReply, tokensReply } from "./community";
import { announceReel, statsText } from "./staff";
import { loadConfig } from "./store";
import { COLOR, linkRow, promptReply, reply, STYLES, userIdOf } from "./search";
import { GUIDE_TOPICS, langOf, strings, type GuideTopic, type Lang } from "./text";
import type { Interaction } from "./types";

export { STYLES, promptReply };
export type { Interaction };

// ---- registration payload for PUT /applications/:id/guilds/:id/commands ----

export function commandDefinitions() {
  const typeChoices = TYPE_WORDS.map(([name]) => ({ name, value: name }));
  const styleChoices = STYLES.map((name) => ({ name, value: name }));
  return [
    {
      name: "prompt",
      type: 1,
      description: "Find a Jompt template and its prompt",
      description_localizations: { id: "Cari template dan prompt dari katalog Jompt" },
      options: [
        {
          type: 3,
          name: "query",
          name_localizations: { id: "kata_kunci" },
          description: "What you need, e.g. dark restaurant, minimal portfolio (empty = random)",
          description_localizations: { id: "Yang kamu cari, mis. restoran gelap, portfolio minimal (kosong = acak)" },
          required: false,
          max_length: 100,
        },
        {
          type: 3,
          name: "type",
          name_localizations: { id: "tipe" },
          description: "Kind of website",
          description_localizations: { id: "Jenis website" },
          required: false,
          choices: typeChoices,
        },
        {
          type: 3,
          name: "style",
          name_localizations: { id: "gaya" },
          description: "Look and feel",
          description_localizations: { id: "Gaya tampilan" },
          required: false,
          choices: styleChoices,
        },
        {
          type: 5,
          name: "private",
          name_localizations: { id: "pribadi" },
          description: "Only show the answer to me",
          description_localizations: { id: "Hanya tampilkan jawabannya untukku" },
          required: false,
        },
      ],
    },
    {
      name: "jompt",
      type: 1,
      description: "What Jompt is and how to get free Spec tokens",
      description_localizations: { id: "Apa itu Jompt dan cara dapat token Spec gratis" },
    },
    { name: "token", type: 1, description: "Check your Spec tokens", description_localizations: { id: "Cek sisa token Spec kamu" } },
    { name: "rank", type: 1, description: "Community leaderboard", description_localizations: { id: "Papan peringkat komunitas" } },
    {
      name: "event",
      type: 1,
      description: "Admin: start a free token event",
      description_localizations: { id: "Admin: mulai event token gratis" },
      default_member_permissions: "32", // Manage Server
      contexts: [0],
      options: [
        { type: 4, name: "tokens", description: "Tokens per claim (1-20)", required: true, min_value: 1, max_value: 20 },
        { type: 4, name: "slots", description: "How many members can claim (1-500)", required: true, min_value: 1, max_value: 500 },
        { type: 4, name: "hours", description: "How long it stays open (1-168)", required: false, min_value: 1, max_value: 168 },
        { type: 3, name: "title", description: "Name of the event", required: false, max_length: 80 },
      ],
    },
    { name: "stats", type: 1, description: "Admin: the week's numbers", default_member_permissions: "32", contexts: [0] },
    {
      name: "reel",
      type: 1,
      description: "Admin: announce an Instagram reel or post",
      default_member_permissions: "32",
      contexts: [0],
      options: [
        { type: 3, name: "url", description: "The Instagram link (https://www.instagram.com/reel/…)", required: true, max_length: 200 },
        { type: 3, name: "caption", description: "A line to go with it", required: false, max_length: 300 },
      ],
    },
  ];
}

// ---- /jompt and the guide buttons ----

function guideText(topic: GuideTopic, lang: Lang): string {
  return strings(lang).guide[topic];
}

export function infoReply(lang: Lang) {
  const s = strings(lang);
  return reply({ embeds: [{ title: s.infoTitle, description: s.infoBody, url: SITE.url, color: COLOR }], components: linkRow(s.infoSite, SITE.url) }, true);
}

// Panels posted once by the setup in the matching channels (public, English like the rest of the server).
const button = (label: string, custom_id: string, style = 2) => ({ type: 2, style, label, custom_id });
function panel(title: string, description: string, rows: unknown[][]): MessageBody {
  return { embeds: [{ title, description, color: COLOR }], components: rows.map((components) => ({ type: 1, components })) };
}
export const PANELS = {
  hub: () =>
    panel("Jompt — find a website template", "Press a button. No commands to remember: search, get a random pick, check your tokens. Answers are only visible to you.", [
      [button("🔎 Find a template", "jompt:search", 1), button("🎲 Surprise me", "jompt:random")],
      [button("🎟 My tokens", "jompt:tokens"), button("🎁 Get free tokens", "jompt:guide:token"), button("🏅 Leaderboard", "jompt:rank")],
    ]),
  request: () => panel("Missing a template?", "Ask for it. Your request gets a number and a status you can follow here.", [[button("📝 Request a template", "jompt:request", 1)]]),
  showcase: () => panel("Show what you built", "Share your build with a link. Posts get 🔥 votes, the weekly winner gets the Arlene role and bonus tokens.", [[button("🎨 Submit my build", "jompt:submit", 1), button("🏅 Leaderboard", "jompt:rank")]]),
  bug: () => panel("Found a bug?", "Tell us what happened and where. A mod can turn it into a GitHub issue.", [[button("🐞 Report a bug", "jompt:bug", 1)]]),
};

// The message the setup action posts in the welcome channel: three buttons, each answered privately.
export function panelMessage(lang: Lang): MessageBody {
  const s = strings(lang);
  return {
    embeds: [{ title: s.panelTitle, description: s.panelBody, color: COLOR }],
    components: [
      {
        type: 1,
        components: [
          { type: 2, style: 1, label: s.btnToken, custom_id: "jompt:guide:token" },
          { type: 2, style: 2, label: s.btnPrompt, custom_id: "jompt:guide:prompt" },
          { type: 2, style: 2, label: s.btnRules, custom_id: "jompt:guide:rules" },
          { type: 2, style: 2, label: s.btnDm, custom_id: "jompt:dm" },
          { type: 2, style: 3, label: s.btnInvited, custom_id: "jompt:ref" },
        ],
      },
    ],
  };
}

async function componentReply(i: Interaction, lang: Lang) {
  const s = strings(lang);
  const id = i.data?.custom_id ?? "";
  const m = /^jompt:guide:(\w+)$/.exec(id);
  if (m && (GUIDE_TOPICS as readonly string[]).includes(m[1])) {
    return reply({ content: guideText(m[1] as GuideTopic, lang) }, true);
  }
  if (id === "jompt:dm") {
    const all = GUIDE_TOPICS.map((t) => guideText(t, lang)).join("\n\n");
    const uid = userIdOf(i);
    const token = botToken();
    if (uid && token) {
      try {
        await sendDm(token, uid, { content: all });
        return reply({ content: s.dmSent }, true);
      } catch {
        /* DMs closed, or Discord refused: show it here instead */
      }
    }
    return reply({ content: `${s.dmClosed}\n\n${all}` }, true);
  }
  return reply({ content: s.unknown }, true);
}

// ---- /stats and /reel ----

async function staffCommand(i: Interaction, lang: Lang) {
  const t = (id: string, en: string) => (lang === "id" ? id : en);
  if (!isStaff(i, null)) return reply({ content: t("Hanya admin yang bisa memakai ini.", "Only admins can use this.") }, true);
  const opt = (n: string) => String(i.data?.options?.find((o) => o.name === n)?.value ?? "");
  if (i.data?.name === "stats") {
    const cfg = botConfig();
    if (!cfg) return reply({ content: t("Bot belum disetel.", "The bot is not set up yet.") }, true);
    return reply({ content: await statsText(cfg.guildId, await loadConfig()) }, true);
  }
  const r = await announceReel(userIdOf(i)!, opt("url"), opt("caption"));
  if (r === "bad-link") return reply({ content: t("Itu bukan link reel/post Instagram.", "That is not an Instagram reel or post link.") }, true);
  if (r === "not-set-up") return reply({ content: t("Channel announcements belum ditemukan.", "The announcements channel was not found.") }, true);
  return reply({ content: t("Sudah diposting di announcements.", "Posted in announcements.") }, true);
}

// ---- entry point ----

export async function handleInteraction(i: Interaction): Promise<unknown> {
  if (i.type === 1) return { type: 1 }; // PING
  const lang = langOf(i.locale ?? i.guild_locale);
  const s = strings(lang);
  const uid = userIdOf(i);
  try {
    if (uid && (await overLimit("RL_IP", `discord:${uid}`))) return reply({ content: s.busy }, true);
    if (i.type === 2) {
      const name = i.data?.name;
      if (name === "prompt") return await promptReply(i, lang);
      if (name === "jompt") return infoReply(lang);
      if (name === "token") return await tokensReply(i, lang);
      if (name === "rank") return await rankReply(i, lang);
      if (name === "event") return await eventCommand(i, lang);
      if (name === "stats" || name === "reel") return await staffCommand(i, lang);
      return reply({ content: s.unknown }, true);
    }
    if (i.type === 3) return (await hubComponent(i, lang)) ?? (await componentReply(i, lang));
    if (i.type === 5) return (await modalSubmit(i, lang)) ?? reply({ content: s.unknown }, true);
    return reply({ content: s.unknown }, true);
  } catch (err) {
    console.error("Discord interaction failed", err instanceof Error ? err.message : err);
    return reply({ content: s.failed }, true);
  }
}
