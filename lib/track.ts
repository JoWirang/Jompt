// Browser side of the "prompts copied" total. Call trackCopy after a prompt was really
// copied. A prompt counts once per browser tab session, so pressing Copy twice (or copying
// it from the card and then from its page) adds 1, not 2. Nothing but the add-one request
// is sent: no template name, no id, no cookie.
export const COPY_COUNTED_EVENT = "jompt:copy-counted";

const SEEN_KEY = "jompt-copied";
let seen: Set<string> | null = null;

function loadSeen(): Set<string> {
  try {
    const raw = JSON.parse(sessionStorage.getItem(SEEN_KEY) ?? "[]");
    return new Set(Array.isArray(raw) ? raw.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set(); // storage blocked: still counts once per page load
  }
}

// `id` only decides what counts as "the same prompt" ("tpl:<slug>", "spec:<id>").
export function trackCopy(id: string): void {
  if (typeof window === "undefined") return;
  seen ??= loadSeen();
  if (seen.has(id)) return;
  seen.add(id);
  try {
    sessionStorage.setItem(SEEN_KEY, JSON.stringify([...seen].slice(-300)));
  } catch {
    // see above
  }
  window.dispatchEvent(new Event(COPY_COUNTED_EVENT)); // the home counter moves at once
  void fetch("/api/stats/copy", { method: "POST", keepalive: true }).catch(() => {});
}
