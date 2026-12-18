import { store } from "@/lib/store";

const SAFE_SLUG = /^[a-z0-9-]+$/i;

// GET /api/prompts/<slug>/prompt — the full prompt text, for the card's
// "Copy Prompt" button. Fetched only when someone clicks it.
export async function GET(_req: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  if (!SAFE_SLUG.test(slug)) return new Response("Invalid slug", { status: 400 });
  const record = await store.getBySlug(slug);
  if (!record) return new Response("Not found", { status: 404 });
  return new Response(record.prompt, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
