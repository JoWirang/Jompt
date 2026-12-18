// A visitor can be holding a page from an older deployment: every push to main replaces the
// hashed files under /_next/static, so a tab opened before the deploy asks for chunks that no
// longer exist and the browser gets a 404. React then shows "Application error: a client-side
// exception has occurred". These helpers recognise that case and reload once, which fetches
// the current page and its current files. Used by app/error.tsx, app/global-error.tsx and
// components/StaleDeployGuard.tsx.

const KEY = "jompt-stale-reload";
const PAUSE_MS = 60_000;
let reloadedHere = false;

// True for the errors browsers raise when a script or style file of the app cannot be fetched.
export function isStaleDeployError(err: unknown): boolean {
  if (!err) return false;
  const e = err as { name?: unknown; message?: unknown };
  const name = typeof e.name === "string" ? e.name : "";
  const msg = typeof e.message === "string" ? e.message : typeof err === "string" ? err : "";
  if (name === "ChunkLoadError") return true;
  return /Loading (CSS )?chunk [^\s]+ failed|ChunkLoadError|Failed to load chunk|Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed/i.test(
    msg,
  );
}

// Reloads the page, at most once a minute (so a real outage cannot cause a reload loop).
// Returns false when it did not reload: already tried a moment ago, or the device is offline
// (a reload would only show the browser's own error page).
export function reloadOnce(): boolean {
  if (typeof window === "undefined") return false;
  if (navigator.onLine === false) return false;
  if (reloadedHere) return false;
  try {
    const last = Number(sessionStorage.getItem(KEY) || 0);
    if (Date.now() - last < PAUSE_MS) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    return false; // storage blocked: without the timestamp a persistent fault could loop, so show the message instead
  }
  reloadedHere = true;
  window.location.reload();
  return true;
}

// Runs in <head> before any of the app's own scripts (see app/layout.tsx), so it also sees a
// script or style file of /_next/static that fails while the page is still loading, before React
// has started and before any component could listen. Same rules as reloadOnce() above.
export const STALE_BOOT_SCRIPT =
  '(function(){var K="' +
  KEY +
  '";addEventListener("error",function(e){var t=e.target;if(!t||!t.tagName)return;' +
  'var u=t.tagName==="SCRIPT"?t.src:t.tagName==="LINK"&&t.rel==="stylesheet"?t.href:"";' +
  'if(!u||u.indexOf("/_next/static/")<0||navigator.onLine===false)return;' +
  'try{var l=+sessionStorage.getItem(K)||0;if(Date.now()-l<' +
  PAUSE_MS +
  ')return;sessionStorage.setItem(K,String(Date.now()))}catch(x){return}' +
  'location.reload()},true)})()';
