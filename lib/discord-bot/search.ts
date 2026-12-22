// Template search answers, shared by /prompt and the panel's "Find" and "Surprise me" buttons.
import "server-only";
import { findTemplates } from "@/lib/helper/find";
import { TYPE_WORDS } from "@/lib/spec-guess";
import { store } from "@/lib/store";
import { SITE } from "@/lib/site";
import { MESSAGE_FLAGS, type Embed, type MessageBody } from "./api";
import { plain, strings, type Lang } from "./text";
import type { Interaction } from "./types";

export const STYLES = ["Modern", "Bold", "Light", "Minimal", "Retro", "Dark"] as const;
export const COLOR = 0xffffff;
const SHOWN = 5;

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

export function embedFor(c: View, lang: Lang, big: boolean): Embed {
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

export function linkRow(label: string, url: string) {
  return [{ type: 1, components: [{ type: 2, style: 5, label: label.slice(0, 80), url }] }];
}

// Link to the full list, plus a button for the next five.
function moreRow(s: ReturnType<typeof strings>, total: number, open: string, query: string, linkTotal: number) {
  const buttons: unknown[] = [{ type: 2, style: 5, label: s.moreResults(linkTotal).slice(0, 80), url: open }];
  const q = plain(query, 60);
  if (total > SHOWN && q) buttons.push({ type: 2, style: 2, label: s.more, custom_id: `jompt:more:${SHOWN}:${q}` });
  return [{ type: 1, components: buttons }];
}

export function reply(body: MessageBody, ephemeral: boolean) {
  return { type: 4, data: { ...body, allowed_mentions: { parse: [] }, ...(ephemeral ? { flags: MESSAGE_FLAGS.EPHEMERAL } : {}) } };
}

export function optionValue(i: Interaction, name: string): unknown {
  return i.data?.options?.find((o) => o.name === name)?.value;
}

export function userIdOf(i: Interaction): string | null {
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
      components: moreRow(s, found.total, open, text, found.hrefTotal ?? found.total),
    },
    priv,
  );
}

