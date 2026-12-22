// The slash commands (/prompt, /jompt) and the buttons of the "Start here" panel, as plain functions from an
// interaction (what Discord sends) to a response (what we send back in the same HTTP request). Discord wants
// the answer within 3 seconds; both commands are one catalog lookup, which takes a few milliseconds once warm.
import "server-only";
import { findTemplates } from "@/lib/helper/find";
import { TYPE_WORDS } from "@/lib/spec-guess";
import { store } from "@/lib/store";
import { SITE } from "@/lib/site";
import { overLimit } from "@/lib/rate-limit";
import { botToken, MESSAGE_FLAGS, sendDm, type Embed, type MessageBody } from "./api";
import { GUIDE_TOPICS, langOf, plain, strings, type GuideTopic, type Lang } from "./text";

export const STYLES = ["Modern", "Bold", "Light", "Minimal", "Retro", "Dark"] as const;
const COLOR = 0xffffff;
const SHOWN = 5;

// ---- what Discord sends (only the parts we read) ----

interface DiscordUser {
  id?: string;
}
export interface Interaction {
  type?: number;
  locale?: string;
  guild_locale?: string;
  member?: { user?: DiscordUser };
  user?: DiscordUser;
  data?: {
    name?: string;
    custom_id?: string;
    options?: { name?: string; value?: unknown }[];
  };
}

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
  ];
}

// ---- helpers ----

interface View {
  slug: string;
  title: string;
  siteType: string | null;
  style: string;
  built: boolean;
  img: string | null;
  host: string | null;
}

function absolute(url: string | null | undefined): string | null {
  if (!url) return null;
  if (/^https:\/\//i.test(url)) return url;
  if (url.startsWith("/")) return `${SITE.url}${url}`;
  return null;
}

function embedFor(c: View, lang: Lang, big: boolean): Embed {
  const s = strings(lang);
  const bits = [c.siteType, c.style, c.built ? s.live : null, c.host].filter(Boolean) as string[];
  const img = absolute(c.img);
  return {
    title: c.title.length > 250 ? c.title.slice(0, 249) + "…" : c.title,
    url: `${SITE.url}/templates/${encodeURIComponent(c.slug)}`,
    description: bits.join(" · "),
    color: COLOR,
    ...(img ? (big ? { image: { url: img } } : { thumbnail: { url: img } }) : {}),
  };
}

function linkRow(label: string, url: string) {
  return [{ type: 1, components: [{ type: 2, style: 5, label: label.slice(0, 80), url }] }];
}

function reply(body: MessageBody, ephemeral: boolean) {
  return { type: 4, data: { ...body, allowed_mentions: { parse: [] }, ...(ephemeral ? { flags: MESSAGE_FLAGS.EPHEMERAL } : {}) } };
}

function optionValue(i: Interaction, name: string): unknown {
  return i.data?.options?.find((o) => o.name === name)?.value;
}

function userIdOf(i: Interaction): string | null {
  return i.member?.user?.id ?? i.user?.id ?? null;
}

// ---- /prompt ----

export async function promptReply(i: Interaction, lang: Lang) {
  const s = strings(lang);
  const q = typeof optionValue(i, "query") === "string" ? (optionValue(i, "query") as string).slice(0, 100).trim() : "";
  const type = TYPE_WORDS.find(([name]) => name === optionValue(i, "type"))?.[0] ?? "";
  const style = STYLES.find((name) => name === optionValue(i, "style")) ?? "";
  const priv = optionValue(i, "private") === true;

  // Nothing typed at all: a few live templates picked at random.
  if (!q && !type && !style) {
    const seed = 1 + Math.floor(Math.random() * 20);
    const r = await store.list({ live: true, sort: "random", seed, page: 1, perPage: SHOWN });
    const items: View[] = r.items.map((c) => ({ slug: c.slug, title: c.title, siteType: c.siteType ?? null, style: c.style, built: c.built ?? false, img: c.orig ?? c.shot ?? null, host: c.host ?? null }));
    return reply(
      {
        content: s.random(items.length),
        embeds: items.map((c, n) => embedFor(c, lang, n === 0)),
        components: linkRow(s.openCatalog, `${SITE.url}/templates`),
      },
      priv,
    );
  }

  const text = [style, type, q].filter(Boolean).join(" ");
  const found = await findTemplates(text, { limit: SHOWN, offset: 0 });
  const shownQuery = plain(q || [style, type].filter(Boolean).join(" "));
  if (found.items.length === 0) {
    return reply({ content: s.nothing(shownQuery), components: linkRow(s.openCatalog, `${SITE.url}/templates`) }, priv);
  }

  const fixed = found.understood.fixed.slice(0, 3).map((f) => `“${plain(f.from, 30)}” → “${plain(f.to, 30)}”`).join(", ");
  const head = q || type || style ? s.found(found.total, shownQuery, found.items.length) : s.foundNoQuery(found.total, found.items.length);
  const open = found.href ? `${SITE.url}${found.href}` : `${SITE.url}/templates?q=${encodeURIComponent(plain(q, 100))}`;
  return reply(
    {
      content: fixed ? `${head}\n${s.fixed(fixed)}` : head,
      embeds: found.items.map((c, n) => embedFor(c, lang, n === 0)),
      components: linkRow(s.moreResults(found.hrefTotal ?? found.total), open),
    },
    priv,
  );
}

// ---- /jompt and the guide buttons ----

function guideText(topic: GuideTopic, lang: Lang): string {
  return strings(lang).guide[topic];
}

export function infoReply(lang: Lang) {
  const s = strings(lang);
  return reply({ embeds: [{ title: s.infoTitle, description: s.infoBody, url: SITE.url, color: COLOR }], components: linkRow(s.infoSite, SITE.url) }, true);
}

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
      return reply({ content: s.unknown }, true);
    }
    if (i.type === 3) return await componentReply(i, lang);
    return reply({ content: s.unknown }, true);
  } catch (err) {
    console.error("Discord interaction failed", err instanceof Error ? err.message : err);
    return reply({ content: s.failed }, true);
  }
}
