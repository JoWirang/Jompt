// Offline check of lib/rate-limit.ts with a fake Workers Rate Limiting binding.
// npm run ratelimit:check
import { clientIp, overLimit, tooManyRequests } from "../lib/rate-limit";

const CF_CONTEXT = Symbol.for("__cloudflare-context__");
const g = globalThis as Record<symbol, unknown>;
let failed = 0;
function check(name: string, ok: boolean) {
  console.log(`${ok ? "ok  " : "FAIL"} ${name}`);
  if (!ok) failed++;
}

// A counter like the real one: `limit` calls per key, then success: false.
function fake(limit: number) {
  const seen = new Map<string, number>();
  return {
    async limit({ key }: { key: string }) {
      const n = (seen.get(key) ?? 0) + 1;
      seen.set(key, n);
      return { success: n <= limit };
    },
  };
}

async function main() {
  // Local runs: no Cloudflare context, nothing is limited.
  delete g[CF_CONTEXT];
  check("no Cloudflare context: never limited", !(await overLimit("RL_SPEC", "u1")));

  // Context without the binding (an older deploy): never limited.
  g[CF_CONTEXT] = { env: {} };
  check("binding missing: never limited", !(await overLimit("RL_SPEC", "u1")));

  g[CF_CONTEXT] = { env: { RL_SPEC: fake(3), RL_IP: fake(2) } };
  const r1: boolean[] = [];
  for (let i = 0; i < 5; i++) r1.push(await overLimit("RL_SPEC", "google:1"));
  check("3 allowed, then limited", r1.join() === "false,false,false,true,true");
  check("another user is not affected", !(await overLimit("RL_SPEC", "google:2")));
  check("keys are separate per route", !(await overLimit("RL_IP", "checkout:1.2.3.4")) && !(await overLimit("RL_IP", "generate:1.2.3.4")));
  check("limiters are separate", !(await overLimit("RL_IP", "google:1")));

  // A broken counter lets the request through.
  const origErr = console.error;
  console.error = () => {};
  g[CF_CONTEXT] = { env: { RL_PAY: { limit: async () => { throw new Error("boom"); } } } };
  check("binding throws: let it through", !(await overLimit("RL_PAY", "u1")));
  console.error = origErr;

  check("clientIp reads cf-connecting-ip", clientIp(new Request("https://x.test/", { headers: { "cf-connecting-ip": "203.0.113.9" } })) === "203.0.113.9");
  check("clientIp is null without it", clientIp(new Request("https://x.test/")) === null);
  check("clientIp ignores a spoofed x-forwarded-for", clientIp(new Request("https://x.test/", { headers: { "x-forwarded-for": "1.1.1.1" } })) === null);

  const res = tooManyRequests();
  const body = (await res.json()) as { error?: string };
  check("429 with a JSON error the pages can show", res.status === 429 && typeof body.error === "string" && res.headers.get("retry-after") === "30" && res.headers.get("cache-control") === "no-store");

  if (failed) {
    console.error(`${failed} check(s) failed`);
    process.exit(1);
  }
  console.log("rate limit checks passed");
}
void main();
