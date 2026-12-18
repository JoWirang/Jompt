// Script and style snippets injected into generated preview pages
// (sites/<gallery>/<slug>/index.html) when they are served by
// /api/site-preview. Kept server-side so the HTML never travels inside
// the page's React payload.

// Detail-page embed: keep link clicks and form submits inside the frame.
export const IFRAME_GUARD_SCRIPT = `<script>(function(){document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(!a)return;var href=a.getAttribute("href");if(!href)return;e.preventDefault();if(href.charAt(0)==="#"){if(href==="#"||href==="#top"){window.scrollTo({top:0,behavior:"smooth"});return;}var el=document.getElementById(href.slice(1));if(el){el.scrollIntoView({behavior:"smooth"});}try{var prev=location.hash;location.hash=href;if(prev===href)window.dispatchEvent(new HashChangeEvent("hashchange"));}catch(_){try{window.dispatchEvent(new HashChangeEvent("hashchange"));}catch(__){}}}},true);document.addEventListener("submit",function(e){e.preventDefault();},true);})();</script>`;

// Card thumbnails: hide scrollbars and loaders.
export const THUMB_STYLE = `<style>html,body{overflow:hidden!important;scrollbar-width:none!important}.loader,.preloader,#loader,#preloader,[class*="preloader"],[id*="preloader"]{display:none!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important}</style>`;

// Card thumbnails are still pictures. Once a site has had time to finish
// its intro, stop what keeps repainting it: CSS animations and transitions,
// requestAnimationFrame loops and media. A grid of 24+ live sites otherwise
// keeps the CPU busy for as long as the page is open. Timers are left alone
// so intros that run on them still reach their final state.
export const THUMB_FREEZE_SCRIPT = `<script>(function(){function freeze(){try{var st=document.createElement("style");st.textContent="*,*::before,*::after{animation-play-state:paused!important;transition:none!important}";(document.head||document.documentElement).appendChild(st);window.requestAnimationFrame=function(){return 0};document.querySelectorAll("video,audio").forEach(function(m){try{m.pause()}catch(_){}})}catch(_){}}function later(){setTimeout(freeze,8000)}if(document.readyState==="complete")later();else window.addEventListener("load",later)})();</script>`;

export function injectIntoHead(html: string, snippet: string): string {
  if (/<head[^>]*>/i.test(html)) return html.replace(/<head[^>]*>/i, (m) => `${m}\n${snippet}`);
  return `${snippet}\n${html}`;
}

export function injectBeforeHeadEnd(html: string, snippet: string): string {
  if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `${snippet}\n</head>`);
  return `${snippet}\n${html}`;
}
