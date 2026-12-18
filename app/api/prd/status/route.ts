import { NextResponse } from "next/server";
import { store } from "@/lib/store";
import { prdEnabled } from "@/lib/prd/config";
import { refundStaleCharges, specStatus } from "@/lib/prd/accounts";
import { currentUser } from "@/lib/session";
import { NO_STORE } from "@/lib/security";
import { clientIp, overLimit, tooManyRequests } from "@/lib/rate-limit";

export const runtime = "nodejs";

// GET /api/prd/status — what the cat helper shows about the signed-in visitor's Specs:
//   { signedIn: false }                       when nobody is signed in (no database is touched)
//   { signedIn: true, tokens, generating[], recent[], failed[] }
// `?poll=1` is used while a Spec is being written: it skips the token give-back sweep.
// Nothing here is public: it is per user and never cached.
export async function GET(req: Request) {
  if (!prdEnabled()) return NextResponse.json({ error: "Not found" }, { status: 404, headers: NO_STORE });
  const ip = clientIp(req);
  if (ip && (await overLimit("RL_IP", `status:${ip}`))) return tooManyRequests();
  const user = await currentUser();
  if (!user) return NextResponse.json({ signedIn: false }, { headers: NO_STORE });

  if (new URL(req.url).searchParams.get("poll") !== "1") {
    await refundStaleCharges(user.id).catch((e) => console.error("Stale refund failed", e));
  }
  const st = await specStatus(user.id);

  // Template names for the attempts that have no Spec yet.
  const slugs = [...new Set([...st.generating, ...st.failed, ...st.recent].map((x) => x.template_slug).filter((s): s is string => Boolean(s)))];
  const titles = new Map<string, string>();
  await Promise.all(
    slugs.map(async (slug) => {
      const rec = await store.getBySlug(slug).catch(() => null);
      if (rec) titles.set(slug, rec.title);
    }),
  );
  const nameOf = (slug: string | null) => (slug ? titles.get(slug) ?? null : null);

  return NextResponse.json(
    {
      signedIn: true,
      tokens: st.tokens,
      generating: st.generating.map((g) => ({ id: g.id, slug: g.template_slug, template: nameOf(g.template_slug), age: g.age })),
      recent: st.recent.map((d) => ({ id: d.id, title: d.title, slug: d.template_slug, template: nameOf(d.template_slug), age: d.age })),
      failed: st.failed.map((f) => ({ id: f.id, slug: f.template_slug, template: nameOf(f.template_slug), age: f.age })),
    },
    { headers: NO_STORE },
  );
}
