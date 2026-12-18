import { NextRequest, NextResponse } from "next/server";
import { store } from "@/lib/store";

// GET /api/prompts?q=&gallery=&category=&type=&style=&live=1&sort=&seed=&page=&perPage=
// sort=random needs a seed; the same seed always gives the same order.
// Server-side search only — the client never loads all records, and each
// item is card data only (no prompt text; see /api/prompts/<slug>/prompt).
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const sort = sp.get("sort");
  const result = await store.list({
    q: sp.get("q")?.slice(0, 100) || undefined, // a long query would only cost CPU
    gallery: sp.get("gallery") || undefined,
    category: sp.get("category") || undefined,
    siteType: sp.get("type") || undefined,
    style: sp.get("style") || undefined,
    live: sp.get("live") === "1" || undefined,
    sort: sort === "az" || sort === "newest" || sort === "random" ? sort : "newest",
    seed: Number(sp.get("seed") || "1") || 1,
    page: Number(sp.get("page") || "1"),
    perPage: Number(sp.get("perPage") || "24"),
  });
  return NextResponse.json(result, {
    headers: { "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=86400" },
  });
}
