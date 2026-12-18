import type { NextRequest } from "next/server";
import { readDataFile } from "@/lib/files";
import { IFRAME_GUARD_SCRIPT, THUMB_FREEZE_SCRIPT, THUMB_STYLE, injectBeforeHeadEnd, injectIntoHead } from "@/lib/preview-html";

const SAFE_SEGMENT = /^[a-z0-9-]+$/i;

// GET /api/site-preview/<gallery>/<slug>
//   ?thumb=1  card thumbnail: no scrollbars/loaders, frozen after first paint
//   ?embed=1  detail-page live preview: links and forms stay inside the frame
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ gallery: string; slug: string }> }
) {
  const { gallery, slug } = await context.params;
  if (!SAFE_SEGMENT.test(gallery) || !SAFE_SEGMENT.test(slug)) {
    return new Response("Invalid template identifier", { status: 400 });
  }

  const file = await readDataFile(`sites/${gallery}/${slug}/index.html`);
  if (file === null) return new Response("Site preview not found", { status: 404 });
  let html = file;

  const sp = request.nextUrl.searchParams;
  if (sp.get("thumb") === "1") {
    html = injectBeforeHeadEnd(html, THUMB_STYLE + THUMB_FREEZE_SCRIPT);
  } else if (sp.get("embed") === "1") {
    html = injectIntoHead(html, IFRAME_GUARD_SCRIPT);
  }

  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      // The pages are only ever shown in sandboxed iframes (no allow-same-origin).
      // This header gives the same limits when someone opens the URL directly, so
      // a preview's script can never run with this site's origin or sign-in cookie.
      "Content-Security-Policy": "sandbox allow-scripts",
      "X-Content-Type-Options": "nosniff",
      // Browser keeps it an hour; the CDN keeps it a day and serves
      // stale copies for a week while it refreshes in the background.
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
