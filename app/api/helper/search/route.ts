import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";
import { findTemplates } from "@/lib/helper/find";
import { clientIp, overLimit, tooManyRequests } from "@/lib/rate-limit";

export const runtime = "nodejs";

const CACHE = { "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600" };

// GET /api/helper/search?q=<what the visitor typed>&offset=0&limit=5
// GET /api/helper/search?random=1&seed=1..20   (a few live templates picked at random)
// The cat helper's template search: it reads the sentence (site type, style, typos, English and
// Indonesian) and ranks templates. No AI, no cookies, nothing personal, so it can be cached.
export async function GET(req: NextRequest) {
  const ip = clientIp(req);
  if (ip && (await overLimit("RL_IP", `helper:${ip}`))) return tooManyRequests();
  const sp = req.nextUrl.searchParams;
  const limit = Math.min(Math.max(Number(sp.get("limit")) || 5, 1), 8);

  if (sp.get("random") === "1") {
    const seed = Math.min(Math.max(Math.floor(Number(sp.get("seed")) || 1), 1), 20);
    const r = await store.list({ live: true, sort: "random", seed, page: 1, perPage: limit });
    return NextResponse.json(
      {
        items: r.items.map((c) => ({
          slug: c.slug,
          title: c.title,
          siteType: c.siteType,
          style: c.style,
          gallery: c.gallery,
          built: c.built,
          img: c.orig ?? c.shot ?? null,
          host: c.host,
        })),
        total: r.total,
      },
      { headers: CACHE },
    );
  }

  const q = (sp.get("q") ?? "").slice(0, 200).trim();
  if (!q) return NextResponse.json({ error: "Type what you are looking for." }, { status: 400, headers: { "Cache-Control": "no-store" } });
  const offset = Math.min(Math.max(Math.floor(Number(sp.get("offset")) || 0), 0), 400);
  return NextResponse.json(await findTemplates(q, { limit, offset }), { headers: CACHE });
}
