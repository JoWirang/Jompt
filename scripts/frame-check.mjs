// Whether a real site shows inside the frame on a Jompt template page. The site is loaded in a real
// browser, in the same sandboxed iframe components/OriginalSitePreview.tsx uses, from a page on
// jompt.my.id (answered locally, jompt.my.id itself is not requested). So the browser applies the
// site's X-Frame-Options and CSP rules exactly as it does for a visitor.
//
//   "ok"      the site showed
//   "refused" the browser blocked it, the page hid itself, or it is not https
//   "unknown" could not tell (too slow, bot check, error page)

const SANDBOX = "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox";
const CHECK_PAGE = /just a moment|access denied|attention required|are you a robot|security check|checking your browser/i;

const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export async function frameVerdict(browser, url, { origin = "https://jompt.my.id", userAgent, timeout = 25000, settle = 2500 } = {}) {
  // An https page cannot frame an http one (mixed content).
  if (origin.startsWith("https:") && !/^https:\/\//i.test(url)) return "refused";
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: "en-US", userAgent });
  try {
    const page = await context.newPage();
    const parent = `${origin}/__frame-check`;
    await page.route(parent, (route) =>
      route.fulfill({
        contentType: "text/html",
        body: `<!doctype html><iframe sandbox="${SANDBOX}" referrerpolicy="no-referrer" style="width:1200px;height:700px" src="${attr(url)}"></iframe>`,
      }),
    );
    let status = 0;
    page.on("response", (res) => {
      if (res.request().isNavigationRequest() && res.frame().parentFrame() === page.mainFrame()) status = res.status();
    });
    // The page's load event waits for the frame; a site that never finishes is still looked at.
    await page.goto(parent, { waitUntil: "load", timeout }).catch(() => {});
    await page.waitForTimeout(settle);
    const frame = page.frames().find((f) => f.parentFrame() === page.mainFrame());
    if (!frame) return "unknown";
    // Chrome shows its error page in a frame it blocked (and for a site it cannot reach).
    if (frame.url().startsWith("chrome-error:")) return "refused";
    if (status >= 400) return "unknown";
    const seen = await frame
      .evaluate(() => {
        const hidden = (el) => !el || getComputedStyle(el).display === "none" || getComputedStyle(el).visibility === "hidden";
        return {
          title: document.title,
          hidden: hidden(document.documentElement) || hidden(document.body),
          text: (document.body?.innerText ?? "").trim().length,
          media: document.querySelectorAll("img,canvas,video,svg").length,
        };
      })
      .catch(() => null);
    if (!seen || CHECK_PAGE.test(seen.title)) return "unknown";
    // Some sites hide their own page when they find themselves in a frame.
    if (seen.hidden) return "refused";
    return seen.text < 20 && seen.media === 0 ? "unknown" : "ok";
  } catch {
    return "unknown";
  } finally {
    await context.close().catch(() => {});
  }
}
