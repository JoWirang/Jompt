// In-app rate limits for the routes that spend tokens or start payments.
//
// On Cloudflare Workers the limits are the Workers Rate Limiting bindings declared in
// wrangler.jsonc ("ratelimits"). They count per Cloudflare location and are approximate,
// which is fine for stopping floods. Everywhere else (`next dev`, `next start`) the
// bindings do not exist and nothing is limited. A limiter that errors never blocks
// anyone: a broken counter must not stop a paying visitor.
//
// This sits behind the zone's WAF rate limiting rule (see docs/cloudflare.md), which
// is per IP over 10 seconds. These limits add what the free WAF plan cannot: a 60 second
// window and a per-user key.
import { NO_STORE } from "@/lib/security";

const CF_CONTEXT = Symbol.for("__cloudflare-context__");

export type LimiterName = "RL_IP" | "RL_SPEC" | "RL_PAY";

interface Limiter {
  limit(opts: { key: string }): Promise<{ success: boolean }>;
}

function binding(name: LimiterName): Limiter | null {
  const ctx = (globalThis as Record<symbol, { env?: Record<string, unknown> } | undefined>)[CF_CONTEXT];
  const b = ctx?.env?.[name] as Limiter | undefined;
  return b && typeof b.limit === "function" ? b : null;
}

// True when this key has used up its allowance. The key can be any string.
export async function overLimit(name: LimiterName, key: string): Promise<boolean> {
  const b = binding(name);
  if (!b) return false;
  try {
    const { success } = await b.limit({ key });
    return !success;
  } catch (err) {
    console.error("Rate limiter failed (letting the request through)", err);
    return false;
  }
}

// The visitor's address as Cloudflare saw it. Without it (local runs) every visitor
// would share one key, so callers skip the per-IP limit when this is null.
export function clientIp(req: Request): string | null {
  const ip = req.headers.get("cf-connecting-ip");
  return ip && ip.length <= 64 ? ip : null;
}

// Same JSON shape as every other error of these routes ({ error }), so the pages show it as is.
export function tooManyRequests(): Response {
  return Response.json(
    { error: "Too many requests. Please wait a minute and try again." },
    { status: 429, headers: { ...NO_STORE, "Retry-After": "30" } },
  );
}
