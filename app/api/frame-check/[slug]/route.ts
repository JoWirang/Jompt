import type { NextRequest } from "next/server";
import { store } from "@/lib/store";

export const runtime = "nodejs";

// GET /api/frame-check/<slug>
// Tells the detail page whether a template's original site allows being shown
// in an iframe. It only ever requests the sourceUrl stored on the record
// itself, never a URL given by the caller.
function frameBlocked(headers: Headers): boolean {
  const xfo = (headers.get("x-frame-options") || "").toLowerCase();
  if (xfo.includes("deny") || xfo.includes("sameorigin") || xfo.includes("allow-from")) return true;
  const csp = headers.get("content-security-policy") || "";
  const match = /frame-ancestors([^;]*)/i.exec(csp);
  if (match) {
    // Only a bare "*", "https:" or "http:" source lets every site frame the page;
    // a host such as https://*.example.com does not.
    const tokens = match[1].trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length || tokens.includes("'none'")) return true;
    if (!tokens.some((t) => t === "*" || t === "https:" || t === "http:")) return true;
  }
  return false;
}

export async function GET(_request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const record = await store.getBySlug(slug);
  const cache = { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800" };
  if (!record || !/^https?:\/\//i.test(record.sourceUrl)) {
    return Response.json({ embeddable: false, reason: "no-url" }, { headers: cache });
  }
  // An http:// page cannot be framed inside our https page (mixed content).
  if (!record.sourceUrl.startsWith("https://")) {
    return Response.json({ embeddable: false, reason: "not-https" }, { headers: cache });
  }
  try {
    const res = await fetch(record.sourceUrl, {
      redirect: "follow",
      signal: AbortSignal.timeout(6000),
      headers: { "User-Agent": "Mozilla/5.0 (compatible; JomptFrameCheck/1.0)", Accept: "text/html" },
    });
    if (res.headers.get("cf-mitigated")) return Response.json({ embeddable: false, reason: "bot-challenge" }, { headers: cache });
    if (res.status >= 400) return Response.json({ embeddable: false, reason: `status-${res.status}` }, { headers: cache });
    if (frameBlocked(res.headers)) return Response.json({ embeddable: false, reason: "frame-blocked" }, { headers: cache });
    return Response.json({ embeddable: true }, { headers: cache });
  } catch {
    return Response.json({ embeddable: false, reason: "unreachable" }, { headers: { "Cache-Control": "public, s-maxage=3600" } });
  }
}
