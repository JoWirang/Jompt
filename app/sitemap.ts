import type { MetadataRoute } from "next";
import { listedCards } from "@/lib/store";

// Built once at deploy time, so it costs no CPU on Workers.
export const dynamic = "force-static";

const BASE = "https://jompt.my.id";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const statics = ["", "/templates", "/pricing", "/contact", "/terms", "/privacy", "/refund"];
  const urls: MetadataRoute.Sitemap = statics.map((p) => ({
    url: BASE + p,
    changeFrequency: p === "" || p === "/templates" ? "daily" : "monthly",
    priority: p === "" ? 1 : p === "/templates" ? 0.9 : 0.3,
  }));
  // lastModified is the day the template's text last changed (the importer sets it,
  // also when a remake replaces an old one), so crawlers know which pages to read again.
  const seen = new Set<string>();
  for (const { card, updatedAt } of await listedCards()) {
    if (seen.has(card.slug)) continue;
    seen.add(card.slug);
    urls.push({ url: `${BASE}/templates/${card.slug}`, lastModified: updatedAt, changeFrequency: "monthly", priority: 0.6 });
  }
  return urls;
}
