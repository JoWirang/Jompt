// Small request checks shared by the API routes that spend tokens or start payments.

// True when a browser sent this request from another site. Both routes that use
// it need a signed-in session cookie, which Auth.js already sets SameSite=Lax;
// this is a second wall, and it never blocks non-browser clients (no Origin header).
export function isCrossSite(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      const host = req.headers.get("host") ?? new URL(req.url).host;
      if (new URL(origin).host !== host) return true;
    } catch {
      return true;
    }
  }
  return req.headers.get("sec-fetch-site") === "cross-site";
}

// Responses that depend on who is signed in must never sit in a shared cache.
export const NO_STORE = { "Cache-Control": "no-store" } as const;
