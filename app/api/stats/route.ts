import { NextResponse } from "next/server";
import { getSiteStats } from "@/lib/stats";

export const runtime = "nodejs";

// GET /api/stats — { specs, copies }: public totals for the home page. No personal data.
export async function GET() {
  const stats = await getSiteStats();
  if (!stats) return NextResponse.json({ error: "Unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } });
  // Not cached by the browser: the home page polls this to stay live (see components/SiteStats.tsx).
  return NextResponse.json(stats, { headers: { "Cache-Control": "no-store" } });
}
