import type { MetadataRoute } from "next";
import { store } from "@/lib/store";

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
  const seen = new Set<string>();
  for (let page = 1; page < 500; page++) {
    const res = await store.list({ page, perPage: 100, sort: "az" });
    if (!res.items.length) break;
    for (const r of res.items) {
      if (seen.has(r.slug)) continue;
      seen.add(r.slug);
      urls.push({ url: `${BASE}/templates/${r.slug}`, changeFrequency: "monthly", priority: 0.6 });
    }
    if (res.items.length < 100) break;
  }
  return urls;
}
