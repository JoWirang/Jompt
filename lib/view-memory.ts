import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

// Remembers what a page looked like when the visitor left it by a link (which
// cards were shown, the filters, how far they had scrolled), so the browser's
// Back button, or the "Templates" crumb on a detail page, brings the same view
// back instead of a fresh shuffle at the top.
//
// How it works: every history entry carries a short random key in
// history.state. The view is kept in sessionStorage under that key (this tab
// only, gone when the tab closes). Back to an entry brings its key back, so it
// finds its own view; a new visit to the same address has no key and starts
// fresh, which keeps the shuffle new on every normal visit.

const KEY = "jvk"; // field in history.state
const PREFIX = "jompt:view:";
const INDEX = PREFIX + "keys"; // newest-last list of saved views, so old ones can be dropped
const ORIGIN = PREFIX + "origin"; // the page the visitor last left by a link
const ASK = PREFIX + "ask"; // "the next visit to <ns> should come back as it was"
const MAX_VIEWS = 40;
const MAX_AGE_MS = 6 * 60 * 60 * 1000;
const ASK_MS = 10_000;

interface Snap {
  src?: string; // the entry this one was made from (the crumb), whose saved cards it may still use
  at: number;
  y: number; // scroll position
  parts: Record<string, unknown>; // state saved by the page's components
}

const inBrowser = () => typeof window !== "undefined";

function storage(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null; // blocked (private mode on some browsers): the view just is not remembered
  }
}

function entryKey(): string | null {
  const v = (window.history.state as Record<string, unknown> | null)?.[KEY];
  return typeof v === "string" ? v : null;
}

// The key of the current history entry, made on first use. Next.js replaces
// history.state when it syncs a URL, so callers that do that put the key back
// with stampKey.
function ensureKey(): string {
  const have = entryKey();
  if (have) return have;
  const key = Math.random().toString(36).slice(2, 10);
  stampKey(key);
  return key;
}

function stampKey(key: string) {
  try {
    window.history.replaceState({ ...(window.history.state ?? {}), [KEY]: key }, "");
  } catch {
    // history can be locked down (sandboxed frames); nothing to remember then
  }
}

function load(ns: string, key: string): Snap | null {
  try {
    const raw = storage()?.getItem(`${PREFIX}${ns}:${key}`);
    const s = raw ? (JSON.parse(raw) as Snap) : null;
    return s && Date.now() - s.at < MAX_AGE_MS ? s : null;
  } catch {
    return null;
  }
}

function write(ns: string, key: string, snap: Snap) {
  const st = storage();
  if (!st) return;
  try {
    const name = `${ns}:${key}`;
    st.setItem(PREFIX + name, JSON.stringify(snap));
    st.setItem(`${PREFIX}last:${ns}`, key);
    const index = (JSON.parse(st.getItem(INDEX) ?? "[]") as string[]).filter((n) => n !== name);
    index.push(name);
    while (index.length > MAX_VIEWS) st.removeItem(PREFIX + index.shift());
    st.setItem(INDEX, JSON.stringify(index));
  } catch {
    // storage full: skip, the page works the same without it
  }
}

function update(ns: string, change: (s: Snap) => void) {
  if (!inBrowser()) return;
  const key = ensureKey();
  let snap = load(ns, key);
  if (!snap) {
    // A new entry that is bringing a view back (the crumb): start from that view, so parts
    // that have not been saved again yet (another component's) are not lost.
    const from = findView(ns);
    snap = from ? (JSON.parse(JSON.stringify(from.snap)) as Snap) : { at: 0, y: 0, parts: {} };
    if (from) snap.src = from.key;
  }
  change(snap);
  snap.at = Date.now();
  write(ns, key, snap);
}

// True when the "Templates" or "Home" crumb on a detail page was just clicked
// and the visitor reached that page from this list.
function asked(ns: string): boolean {
  try {
    const ask = JSON.parse(storage()?.getItem(ASK) ?? "null") as { ns: string; at: number } | null;
    return Boolean(ask && ask.ns === ns && Date.now() - ask.at < ASK_MS);
  } catch {
    return false;
  }
}

// The saved view for this page (ns), if the visitor is coming back to it:
// either through the history entry (Back / Forward) or right after the crumb.
function findView(ns: string): { key: string; snap: Snap } | null {
  if (!inBrowser()) return null;
  const key = entryKey();
  const own = key ? load(ns, key) : null;
  if (key && own) return { key, snap: own };
  if (!asked(ns)) return null;
  const last = storage()?.getItem(`${PREFIX}last:${ns}`);
  const snap = last ? load(ns, last) : null;
  return last && snap ? { key: last, snap } : null;
}

export function readView(ns: string): Snap | null {
  return findView(ns)?.snap ?? null;
}

export function readPart<T>(ns: string, part: string): T | undefined {
  return readView(ns)?.parts[part] as T | undefined;
}

export function savePart(ns: string, part: string, data: unknown) {
  update(ns, (s) => {
    s.parts[part] = data;
  });
}

// Bulky state (the cards on screen) lives apart from the scroll position, which is written on every
// scroll. The last few are kept; older ones are dropped. With the cards saved, a list comes back in
// the first frame: no skeleton, no request, no fade.
const BULK = PREFIX + "bulk:";
const BULK_INDEX = PREFIX + "bulkkeys";
const BULK_KEEP = 4;

export function readBulk<T>(ns: string, name: string): T | undefined {
  const view = findView(ns);
  if (!view) return undefined;
  try {
    const st = storage();
    const raw = st?.getItem(`${BULK}${ns}:${name}:${view.key}`) ?? (view.snap.src ? st?.getItem(`${BULK}${ns}:${name}:${view.snap.src}`) : null);
    return raw ? (JSON.parse(raw) as T) : undefined;
  } catch {
    return undefined;
  }
}

export function saveBulk(ns: string, name: string, data: unknown) {
  if (!inBrowser()) return;
  const st = storage();
  if (!st) return;
  const key = ensureKey();
  if (!load(ns, key)) update(ns, () => {}); // the entry needs its view record to be found again
  const id = `${ns}:${name}:${key}`;
  const attempt = () => {
    st.setItem(BULK + id, JSON.stringify(data));
    const list = (JSON.parse(st.getItem(BULK_INDEX) ?? "[]") as string[]).filter((n) => n !== id);
    list.push(id);
    while (list.length > BULK_KEEP) st.removeItem(BULK + list.shift());
    st.setItem(BULK_INDEX, JSON.stringify(list));
  };
  try {
    attempt();
  } catch {
    try {
      // storage full: drop the older copies and try once more
      for (const n of JSON.parse(st.getItem(BULK_INDEX) ?? "[]") as string[]) st.removeItem(BULK + n);
      st.removeItem(BULK_INDEX);
      attempt();
    } catch {
      // still full: the page works the same, it just fetches again on the way back
    }
  }
}

// Replaces the address (filters) without losing the history key.
export function replaceUrl(url: string) {
  if (!inBrowser()) return;
  const key = entryKey();
  window.history.replaceState(null, "", url);
  if (key) stampKey(key);
}

// The detail page's "Templates" / "Home" crumb: when the visitor came from
// that page, ask it to come back as it was.
export function askToRestore(ns: string) {
  try {
    const st = storage();
    if (st?.getItem(ORIGIN) === ns) st.setItem(ASK, JSON.stringify({ ns, at: Date.now() }));
  } catch {
    // ignore
  }
}

function markOrigin(ns: string) {
  try {
    storage()?.setItem(ORIGIN, ns);
  } catch {
    // ignore
  }
}

function clearOrigin(ns: string) {
  try {
    const st = storage();
    if (st?.getItem(ORIGIN) === ns) st.removeItem(ORIGIN);
  } catch {
    // ignore
  }
}

// False while the page is being hydrated (so it matches the HTML from the server), true on the client
// from the first render when the page is opened by a link or Back. A component that reads the saved
// view in its first render must only be mounted once this is true.
const noop = () => () => {};
export function useIsClient(): boolean {
  return useSyncExternalStore(noop, () => true, () => false);
}

// The visitor took over: stop moving the page.
const TAKEOVER = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

// Keeps the scroll position of a page and puts it back when the visitor comes
// back. `ready` says the content is on screen (a list that loads late passes
// false until it is there): the position is applied once, as soon as it is.
//
// The page's own state goes through savePart/readPart. Scrolling is only
// recorded after the saved position is back, so the short page that shows
// while a list loads cannot overwrite it.
export function useScrollMemory(ns: string, ready: boolean) {
  const [snap] = useState(() => readView(ns));
  const target = snap?.y ?? 0;
  const live = useRef(false); // recording scroll
  const leaving = useRef(false); // a link was clicked: the next page's scroll to top is not the visitor's
  const y = useRef(target);

  // Put the position back. Next.js scrolls a new page to the top and the page
  // may still grow, so it is re-applied for a short while, until the visitor
  // scrolls themselves.
  useLayoutEffect(() => {
    if (!ready || live.current) return;
    if (target <= 0) {
      live.current = true;
      return;
    }
    const place = () => window.scrollTo({ top: target, behavior: "instant" });
    let frames = 0;
    let raf = 0;
    const done = () => {
      cancelAnimationFrame(raf);
      for (const ev of TAKEOVER) window.removeEventListener(ev, done);
      live.current = true;
    };
    const tick = () => {
      if (Math.abs(window.scrollY - target) > 2) place();
      if (++frames < 45) raf = requestAnimationFrame(tick);
      else done();
    };
    place();
    raf = requestAnimationFrame(tick);
    for (const ev of TAKEOVER) window.addEventListener(ev, done, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      for (const ev of TAKEOVER) window.removeEventListener(ev, done);
    };
  }, [ready, target]);

  useEffect(() => {
    // A fresh visit: the page just left is no longer the one to come back to.
    if (!snap) clearOrigin(ns);
    try {
      storage()?.removeItem(ASK);
    } catch {
      // ignore
    }

    let timer = 0;
    let unlock = 0;
    const save = () => {
      timer = 0;
      if (!leaving.current) update(ns, (s) => (s.y = Math.round(y.current)));
    };
    // Stop recording for a few seconds (the page is about to be replaced; if it is not, recording resumes).
    const lock = () => {
      leaving.current = true;
      window.clearTimeout(unlock);
      unlock = window.setTimeout(() => (leaving.current = false), 4000);
    };
    const onScroll = () => {
      if (!live.current || leaving.current) return;
      y.current = window.scrollY;
      if (!timer) timer = window.setTimeout(save, 150);
    };
    // A link was clicked: take the position now, before the next page scrolls to the top.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const to = new URL(a.href, window.location.href);
      if (to.origin !== window.location.origin) return;
      if (to.pathname === window.location.pathname && to.search === window.location.search) return; // same page (#hash)
      if (live.current) y.current = window.scrollY;
      update(ns, (s) => (s.y = Math.round(y.current)));
      markOrigin(ns);
      lock();
    };
    // Back / Forward away from this page: the scroll events that follow belong to the page being shown.
    const onPop = () => lock();
    const onHide = () => {
      if (live.current && !leaving.current) update(ns, (s) => (s.y = Math.round(window.scrollY)));
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    window.addEventListener("pagehide", onHide);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("pagehide", onHide);
      window.clearTimeout(timer);
      window.clearTimeout(unlock);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ns]);
}
