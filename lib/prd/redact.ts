import { aiBaseUrl, aiKey } from "./config";

// Error text from a provider, a proxy or the network can quote what we sent:
// the API key, the tunnel address, a Bearer header. Run anything that is going
// to a log or into an error message through here first.
export function redact(input: unknown): string {
  let s = input instanceof Error ? input.message : String(input ?? "");
  const secrets: string[] = [];
  const key = aiKey();
  if (key && key.length >= 6) secrets.push(key);
  const base = aiBaseUrl();
  if (base) {
    secrets.push(base);
    try {
      secrets.push(new URL(base).host);
    } catch {
      /* not a URL: the plain string above is already covered */
    }
  }
  for (const v of secrets) if (v) s = s.split(v).join("[hidden]");
  return s
    .replace(/Bearer\s+[A-Za-z0-9._~+/=-]{6,}/gi, "Bearer [hidden]")
    .replace(/\b(sk|rk|pk|key|tok|xai|gsk)[-_][A-Za-z0-9_-]{12,}/gi, "[hidden]")
    .replace(/\bhttps?:\/\/[^\s"'<>)]+/gi, "[url]")
    .replace(/\b[A-Za-z0-9-]+\.(trycloudflare|ngrok-free|ngrok|loca\.lt|lhr\.life)\.(com|app|io|dev|run)?\b/gi, "[host]");
}
