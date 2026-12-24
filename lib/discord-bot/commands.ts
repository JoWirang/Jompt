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
import { joseCommand, joseComponent, joseModal } from "./jose";
import { connectCommand } from "./jose-connect";
import { menuCommand, menuScreenOf } from "./jose-menu";
import { MENU_COMMANDS } from "./jose-menu-ui";
import { canonicalCommand, COMMAND_ALIASES } from "./names";
import { WEEKLY_BONUS_TOKENS } from "./jobs";
import { card } from "./look";
import { loadConfig } from "./store";
import { linkRow, promptReply, reply, STYLES, userIdOf } from "./search";
import { GUIDE_TOPICS, langOf, strings, type GuideTopic, type Lang } from "./text";
import type { Interaction } from "./types";

export { STYLES, promptReply };
export type { Interaction };

// ---- registration payload for PUT /applications/:id/guilds/:id/commands ----

// /sambung (and its English name /connect): the buyer types the short code that JoSe shows and gets the role Pembeli.
function connectDefinition(name: string, option: string, optionNames: Record<string, string>) {
  return {
    name,
    type: 1,
    description: "Connect your JoSe account and get the buyer role",
    description_localizations: { id: "Sambungkan akun JoSe dan dapatkan role Pembeli" },
    contexts: [0],
    options: [
      {
        type: 3,
        name: option,
        name_localizations: optionNames,
        description: "The code JoSe shows (Settings, Buyer role, Connect)",
        description_localizations: { id: "Kode dari JoSe (Pengaturan, Role Pembeli, Sambungkan)" },
        required: true,
        max_length: 40,
      },
    ],
  };
}

export function commandDefinitions() {
  const typeChoices = TYPE_WORDS.map(([name]) => ({ name, value: name }));
  const styleChoices = STYLES.map((name) => ({ name, value: name }));
  const defs = [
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
    {
      name: "rilis",
      type: 1,
      description: "Owner: announce a new JoSe version",
      description_localizations: { id: "Owner: umumkan versi baru JoSe" },
      default_member_permissions: "32", // Manage Server; the bot also checks that the sender is the owner
      contexts: [0],
    },
    {
      name: "tanya",
      type: 1,
      description: "Ask a question about JoSe",
      description_localizations: { id: "Tanya soal JoSe" },
      contexts: [0],
      options: [
        {
          type: 3,
          name: "question",
          name_localizations: { id: "pertanyaan" },
          description: "Your question, e.g. how many laptops can I use?",
          description_localizations: { id: "Pertanyaanmu, mis. bisa dipakai di berapa laptop?" },
          required: true,
          max_length: 300,
        },
      ],
    },
    // The shop menu, the same six as in Telegram.
    ...MENU_COMMANDS.map((c) => ({ name: c.name, type: 1, description: c.en, description_localizations: { id: c.id }, contexts: [0] })),
    connectDefinition("sambung", "kode", { "en-US": "code", "en-GB": "code" }),
    connectDefinition("connect", "code", { id: "kode" }),
  ];
  // /ask and /release are English copies of /tanya and /rilis (see COMMAND_ALIASES); /connect is written out above.
  const aliases = Object.entries(COMMAND_ALIASES).flatMap(([alias, original]) => {
    const def = defs.find((d) => d.name === original);
    return def && !defs.some((d) => d.name === alias) ? [{ ...def, name: alias }] : [];
  });
  return [...defs, ...aliases];
}

// ---- /jompt and the guide buttons ----

function guideCard(topic: GuideTopic, lang: Lang) {
  const g = strings(lang).guide[topic];
  return card(g.title, g.body);
}

export function infoReply(lang: Lang) {
  const s = strings(lang);
  return reply({ embeds: [card(s.infoTitle, s.infoBody, { url: SITE.url })], components: linkRow(s.infoSite, SITE.url) }, true);
}

// Panels posted once by the setup in the matching channels (public, English like the rest of the server).
const button = (label: string, custom_id: string, style = 2) => ({ type: 2, style, label, custom_id });
function panel(title: string, description: string, rows: unknown[][]): MessageBody {
  return { embeds: [card(title, description)], components: rows.map((components) => ({ type: 1, components })) };
}
export const PANELS = {
  hub: () =>
    panel(
      "🔎 Hunt for a website template",
      "I sniff through the whole Jompt catalog for you. No commands to remember.\n\n" +
        "🔎 **Find a template**: tell me what you want\n" +
        "🎲 **Surprise me**: three random picks\n" +
        "🎟️ **My tokens**: how many you have left\n" +
        "🎁 **Get free tokens**: how to earn more\n" +
        "🏅 **Leaderboard**: the top cats here\n\n" +
        "Answers are only visible to you.",
      [
        [button("🔎 Find a template", "jompt:search", 1), button("🎲 Surprise me", "jompt:random")],
        [button("🎟️ My tokens", "jompt:tokens"), button("🎁 Get free tokens", "jompt:guide:token"), button("🏅 Leaderboard", "jompt:rank")],
      ],
    ),
  request: () =>
    panel(
      "📝 Missing a template?",
      "Tell me what you're looking for and I'll carry it to the team. 🐾\n\n" +
        "1. Press **Request a template**\n" +
        "2. Write your idea\n" +
        "3. Watch your card: 🕐 Open → 🛠️ In progress → ✅ Done",
      [[button("📝 Request a template", "jompt:request", 1)]],
    ),
  showcase: () =>
    panel(
      "🎨 Show what you built",
      "Cats love showing off. Your turn.\n\n" +
        "- Press **Submit my build** and add a title and a link\n" +
        "- Members vote with 🔥\n" +
        `- The weekly top build wins the **Arlene** role and **${WEEKLY_BONUS_TOKENS} Spec tokens**\n` +
        "- Every post earns **10 points** on the leaderboard",
      [[button("🎨 Submit my build", "jompt:submit", 1), button("🏅 Leaderboard", "jompt:rank")]],
    ),
  bug: () =>
    panel(
      "🐞 Found a bug?",
      "Catching bugs is kind of my thing. 🐾\n\n" +
        "Press **Report a bug** and tell me:\n" +
        "- what happened\n" +
        "- which page or link\n\n" +
        "A moderator can turn it into a GitHub issue.",
      [[button("🐞 Report a bug", "jompt:bug", 1)]],
    ),
};

// The message the setup action posts in the welcome channel: its buttons are each answered privately.
export function panelMessage(lang: Lang): MessageBody {
  const s = strings(lang);
  return panel(s.panelTitle, s.panelBody, [
    [button(s.btnToken, "jompt:guide:token", 1), button(s.btnPrompt, "jompt:guide:prompt"), button(s.btnRules, "jompt:guide:rules"), button(s.btnDm, "jompt:dm"), button(s.btnInvited, "jompt:ref", 3)],
  ]);
}

async function componentReply(i: Interaction, lang: Lang) {
  const s = strings(lang);
  const id = i.data?.custom_id ?? "";
  const m = /^jompt:guide:(\w+)$/.exec(id);
  if (m && (GUIDE_TOPICS as readonly string[]).includes(m[1])) {
    return reply({ embeds: [guideCard(m[1] as GuideTopic, lang)] }, true);
  }
  if (id === "jompt:dm") {
    const embeds = GUIDE_TOPICS.map((t) => guideCard(t, lang));
    const uid = userIdOf(i);
    const token = botToken();
    if (uid && token) {
      try {
        await sendDm(token, uid, { embeds });
        return reply({ content: s.dmSent }, true);
      } catch {
        /* DMs closed, or Discord refused: show it here instead */
      }
    }
    return reply({ content: s.dmClosed, embeds }, true);
  }
  return reply({ content: s.unknown }, true);
}

// ---- /stats and /reel ----

async function staffCommand(i: Interaction, lang: Lang) {
  const t = (id: string, en: string) => (lang === "id" ? id : en);
  if (!isStaff(i, null)) return reply({ content: t("😼 Cuma admin yang bisa pakai ini.", "😼 Only admins can use this.") }, true);
  const opt = (n: string) => String(i.data?.options?.find((o) => o.name === n)?.value ?? "");
  if (i.data?.name === "stats") {
    const cfg = botConfig();
    if (!cfg) return reply({ content: t("🙀 Bot belum disetel.", "🙀 The bot is not set up yet.") }, true);
    return reply({ content: await statsText(cfg.guildId, await loadConfig()) }, true);
  }
  const r = await announceReel(userIdOf(i)!, opt("url"), opt("caption"));
  if (r === "bad-link") return reply({ content: t("😿 Itu bukan link reel/post Instagram.", "😿 That is not an Instagram reel or post link.") }, true);
  if (r === "not-set-up") return reply({ content: t("🙀 Channel announcements belum ditemukan.", "🙀 The announcements channel was not found.") }, true);
  return reply({ content: t("😺 Sudah diposting di announcements.", "😺 Posted in announcements.") }, true);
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
      const name = canonicalCommand(i.data?.name);
      if (name === "prompt") return await promptReply(i, lang);
      if (name === "jompt") return infoReply(lang);
      if (name === "token") return await tokensReply(i, lang);
      if (name === "rank") return await rankReply(i, lang);
      if (name === "event") return await eventCommand(i, lang);
      if (name === "stats" || name === "reel") return await staffCommand(i, lang);
      if (name === "rilis" || name === "tanya") return (await joseCommand(i, lang)) ?? reply({ content: s.unknown }, true);
      if (name === "sambung") return await connectCommand(i, lang);
      if (menuScreenOf(name)) return (await menuCommand(i, lang)) ?? reply({ content: s.unknown }, true);
      return reply({ content: s.unknown }, true);
    }
    if (i.type === 3) return (await joseComponent(i, lang)) ?? (await hubComponent(i, lang)) ?? (await componentReply(i, lang));
    if (i.type === 5) return (await joseModal(i, lang)) ?? (await modalSubmit(i, lang)) ?? reply({ content: s.unknown }, true);
    return reply({ content: s.unknown }, true);
  } catch (err) {
    console.error("Discord interaction failed", err instanceof Error ? err.message : err);
    return reply({ content: s.failed }, true);
  }
}
