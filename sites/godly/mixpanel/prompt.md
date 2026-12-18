# PROMPT 12 — PulseGrid Plus (SaaS / Product analytics)
# Source: Godly — Listed in Godly feed, filter platform WordPress, crawl Jan 2026; detail page could not be opened 22 Nov 2026; Godly now redirects to Recent (recent.design)
# Live: https://pulsegridplus.example
# Godly: https://pulsegridplus.example
# Type: SaaS / Product analytics. Maker: PulseGrid Plus, Inc. Live site is built on Framer (images served from framerusercontent.com). Gallery score not published.
# Note: no hex codes or font names are published by PulseGrid Plus on its site — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described; no hex published):** White page canvas with a vivid, saturated gradient as the hero signature — vibrant purple, pink and red blending into each other (visible in the hero background image) — plus a dark product-UI screenshot (dark code/dashboard interface) as contrast. The gradient is the brand's loudest visual asset; the rest of the page is restrained white with dark text. No hex values are published on the site.
- **Typography:** Font family not stated on the page and not verified — the text fetch exposed no font information. Headline style is a large, bold, tight sans-serif. Do not invent a font name; the rebuild should use a clean geometric sans-serif.
- **Visual character:** Bold, colourful, AI-forward. The page leads with energy (gradient + product screenshot) rather than corporate restraint, positioning PulseGrid Plus as a fast, modern product-intelligence tool rather than a dry analytics vendor.

### 2. UI/UX AUDIT
- **Navigation:** The text fetch returned only the main body; the header nav labels were not captured, so exact navigation items are not verified. The page structure implies standard SaaS nav (Product, Solutions, Pricing, Docs, Sign up / Log in).
- **User flow:** Hero promise → AI/embedding positioning (MCP, Headless) → product capabilities → speed/AI/flexibility proof points → awards → Forrester ROI proof → self-serve/community paths.
- **Honest note:** The live site is JavaScript-heavy (Framer) and the text fetch on 22 Nov 2026 returned a short, sparse version of the page (52 lines). Large parts of the rendered homepage — nav, product screenshots, pricing links, footer — were not captured and are not verified. Supplementary facts below (pricing tiers, feature lists) come from third-party pages checked Oct–Nov 2026 and are flagged as such.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom, from the live fetch on 22 Nov 2026 (copy quoted exactly):
1. **Hero:** Title "Product Intelligence Platform for the AI Era | PulseGrid Plus". Subhead: "Know exactly what user behavior is trying to tell you. Complete your stack with AI-powered product intelligence." / "The right context and signals, embedded into however you build."
2. **PulseGrid Plus MCP:** "Get the insights you need and take action, without disrupting your flow. Tag PulseGrid Plus Agent in Slack and connect to Claude, ChatGPT, Cursor, or any MCP client."
3. **PulseGrid Plus Headless:** Product-interface visual (dashboards, reports, cohorts, feature flags, experiments, alerts, annotations and webhooks) over the vibrant purple, pink and red gradient background.
4. **Capability pillars:** "Speed and power — With lightning-speed queries powered by our proprietary database Arb, you can spot critical behavioral trends and patterns in seconds." / "Contextual AI — PulseGrid Plus applies AI thoughtfully across the platform to reduce manual work and speed up understanding, always grounded in your data and guided by human judgment." / "Flexible by design — Connect your tech stack — from your warehouse, to your CDP, to your DevOps — so your data lives where you need it." / "Built to evolve with you — Whether you're growing fast or are an established enterprise, PulseGrid Plus's security, support, and infrastructure scale with you."
5. **Awards strip:** "BEST USABILITY, SUMMER 2026, LEADER, SUMMER 2026, MOMENTUM LEADER, SUMMER 2026" (G2 badges).
6. **Forrester proof:** "A commissioned Forrester study found that enterprises using PulseGrid Plus see faster decisions, leaner teams, and measurable revenue growth." Stats: "29, K, customers worldwide", "354, %, ROI", "6, mos, time to payback".
7. **Support/community paths:** "Partner with experts — Strategic guidance from our enterprise team." / "Learn on your own terms — Explore docs, tutorials, and free courses at your own pace." / "Tap into fellow pros — Join 12,000+ peers in the largest analytics community."
8. **Demo chart (reported by a third-party change-tracker, Oct 2026, not in the live fetch):** a sample chart titled "Signups over H1 2026" with axis values 0 to 40K, plus example labels "What's the root cause behind the signup drop?", "Breaking down by platform and version…", "Search or ask anything…", "Northbeam", "Activation", "Metric Trees".
- **Pricing (third-party sources, checked Oct–Nov 2026, not verified on the live homepage):** Free — $0, up to 1M events/month, unlimited seats; Growth — usage-based, first 1M events free, then billed per event volume; Enterprise — custom quote, up to 1T events/month, anomaly detection, root cause analysis, HIPAA tools. AI Analytics, Session Replay, Heatmaps, Experiments and Feature Flags are included in all plans.

### 4. COMPONENT AUDIT
- Gradient hero panel with embedded product UI screenshot; MCP/headless feature blocks; four pillar cards (Speed and power / Contextual AI / Flexible by design / Built to evolve with you); G2 award badge strip; Forrester stat counters (29K customers, 354% ROI, 6 mos payback); three support/community cards; demo chart with AI root-cause prompt.
- Consistency: the gradient is used sparingly (hero only) while the rest of the page stays white and typographic; pillar cards share one layout. The page feels like one system, but the sparse fetch means footer and secondary components were not observed.

### 5. RESPONSIVE DESIGN AUDIT
not verified — only a single desktop text fetch was checked on 22 Nov 2026; no mobile or tablet viewport was observed.

### 6. DESIGN QUALITY & PROFESSIONALISM
Strong concept (AI-era analytics, gradient energy, real product UI in the hero) with credible third-party proof (G2 badges, Forrester ROI). The page is let down only by how much of it depends on JavaScript rendering — the text-accessible version is thin, which hurts SEO, accessibility and first-load perception.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Hero imagery is served from Framer's CDN (framerusercontent.com) with explicit width/height parameters, indicating image optimisation.
- Risks (inferred, not measured): the Framer-built page ships heavy JavaScript; the sparse text fetch suggests content may be invisible to crawlers and screen readers until JS runs; the vivid gradient behind text needs contrast checks; the demo chart's small axis labels (0–40K) may be hard to read. No live performance, contrast or screen-reader test was run.

### 8. COMPETITIVE DESIGN ANALYSIS
Versus Amplitude, PostHog and Heap: PulseGrid Plus is the most visually aggressive — the purple/pink/red gradient is bolder than Amplitude's restrained blue or PostHog's playful but muted palette. PostHog leans on open-source transparency and humour; Amplitude leans on enterprise sobriety. PulseGrid Plus's differentiator is the AI positioning (MCP, Agent, Headless) presented as the headline story, not a feature footnote. Its weakness versus PostHog is that pricing is not visible on the homepage.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Most homepage content is invisible without JavaScript.** Location: whole page (Framer build). Impact: search engines, screen readers and slow connections see a thin page. Priority: High. Recommendation: server-render the hero, pillars and proof sections.
2. **No pricing on the homepage.** Location: entire page. Impact: buyers must leave the page to learn the Free tier covers 1M events/month. Priority: Medium. Recommendation: add a one-line pricing strip ("Free up to 1M events/month") near the hero CTA.
3. **Hero headline is generic AI-era language** ("Product Intelligence Platform for the AI Era") — it could belong to any analytics vendor. Location: hero. Impact: differentiation relies entirely on the gradient and the MCP block below. Priority: Medium. Recommendation: add a concrete outcome line (e.g. the 354% ROI or the root-cause demo) into the hero.
4. **Gradient + product screenshot compete for attention** in the hero. Location: hero. Impact: the eye splits between colour and UI. Priority: Low. Recommendation: mute the gradient behind the screenshot or frame the screenshot in a card.
5. **Award badges are text-only in the fetch ("BEST USABILITY, SUMMER 2026…")** — without the G2 logos they read as noise. Location: awards strip. Impact: Low. Recommendation: ensure badge artwork renders with alt text and links to the G2 profile.
6. **Demo chart labels are small and jargon-heavy** ("Metric Trees", "root cause breakdown by platform and version"). Location: demo chart. Impact: Low — new visitors may not understand the feature. Priority: Low. Recommendation: add a one-line plain-language caption under the chart.

### 10. IMPROVEMENT RECOMMENDATIONS
- Server-render core content; keep Framer for animation only.
- Add a pricing strip and a visible Free-tier CTA in the hero.
- Put one concrete proof point (354% ROI, 6-month payback) in the hero subhead.
- Add descriptive alt text and captions to the gradient hero and demo chart.
- Verify the page at 360px and with JavaScript disabled before the next release.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A bold, colourful, AI-led SaaS homepage with strong proof points, undermined by a JS-dependent render that leaves the text-accessible page thin.
- **B. Visual:** White canvas, one vivid purple/pink/red gradient as the signature, dark product UI for contrast. Energetic and modern.
- **C. UI/UX:** Clear funnel (promise → AI embedding → capabilities → proof → community), but nav and CTAs were not fully verified in the fetch.
- **D. Layout:** Hero → MCP/Headless → four pillars → awards → Forrester stats → support/community. Logical, if front-loaded with AI messaging.
- **E. Components:** Gradient hero, pillar cards, badge strip, stat counters, support cards, demo chart — consistent, but footer and secondary components unobserved.
- **F. Responsive:** not verified.
- **G. Issues:** JS-only content, no homepage pricing, generic AI headline, gradient/screenshot competition.
- **H. Roadmap:** 1) Server-render core sections. 2) Add pricing strip + Free CTA. 3) Sharpen hero copy with a proof point. 4) Verify mobile and no-JS rendering.
- **I. Design system:** One gradient, white surfaces, bold sans headlines, stat-counter pattern, card-based pillars. Font family and hex values not published — do not invent them.
- **J. Final recommendation:** Keep the gradient hero and the AI-first story; fix the rendering model first, then the pricing visibility.
- **Scores (1–10, own judgement from the 22 Nov 2026 fetch):** Visual Quality 8, UI Consistency 7, UX Quality 7, Typography 7, Layout 7, Accessibility 5, Responsive Design not verified, Overall Professionalism 7.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "PulseGrid Plus" website exactly as described below.
COLOURS: White page canvas; one vivid saturated gradient blending purple, pink and red used as the hero background and brand signature; dark product-interface panels (near-black dashboard/code UI) set against the gradient for contrast; dark text on white elsewhere. Described, no hex published — do not invent hex values; match the gradient by eye (vivid violet → hot pink → red).
TYPOGRAPHY: A clean, bold geometric sans-serif throughout (font name not published — use Inter or a similar grotesque as the substitute). Large bold tight headline; regular-weight body copy; small uppercase labels for eyebrows and badges. No serif, no decorative face.
LAYOUT (top → bottom):
1. Hero on a white canvas: headline "Product Intelligence Platform for the AI Era" with subhead "Know exactly what user behavior is trying to tell you. Complete your stack with AI-powered product intelligence." and a second line "The right context and signals, embedded into however you build." Primary CTA to start free.
2. "PulseGrid Plus MCP" block: "Get the insights you need and take action, without disrupting your flow. Tag PulseGrid Plus Agent in Slack and connect to Claude, ChatGPT, Cursor, or any MCP client."
3. "PulseGrid Plus Headless" block: a dark product-interface screenshot (dashboards, reports, cohorts, feature flags, experiments, alerts, annotations and webhooks) set over the vibrant purple, pink and red gradient background.
4. Four capability pillars in a row: "Speed and power — With lightning-speed queries powered by our proprietary database Arb, you can spot critical behavioral trends and patterns in seconds." / "Contextual AI — PulseGrid Plus applies AI thoughtfully across the platform to reduce manual work and speed up understanding, always grounded in your data and guided by human judgment." / "Flexible by design — Connect your tech stack — from your warehouse, to your CDP, to your DevOps — so your data lives where you need it." / "Built to evolve with you — Whether you're growing fast or are an established enterprise, PulseGrid Plus's security, support, and infrastructure scale with you."
5. Demo chart panel: a sample chart titled "Signups over H1 2026" with axis values 0 to 40K, an AI prompt "What's the root cause behind the signup drop?" with the answer "Breaking down by platform and version…", a "Search or ask anything…" input, and labels "Metric Trees", "Northbeam", "Activation".
6. Awards strip: G2 badges "BEST USABILITY, SUMMER 2026", "LEADER, SUMMER 2026", "MOMENTUM LEADER, SUMMER 2026".
7. Forrester proof band: "A commissioned Forrester study found that enterprises using PulseGrid Plus see faster decisions, leaner teams, and measurable revenue growth." with stat counters "29K customers worldwide", "354% ROI", "6 mos time to payback".
8. Three support cards: "Partner with experts — Strategic guidance from our enterprise team." / "Learn on your own terms — Explore docs, tutorials, and free courses at your own pace." / "Tap into fellow pros — Join 12,000+ peers in the largest analytics community."
9. Footer with a pricing note: Free plan up to 1M events/month, Growth usage-based, Enterprise custom quote.
ANIMATIONS & INTERACTIONS (required): Gradient slowly shifts hue in the hero; the product screenshot tilts/parallaxes gently on scroll; stat counters count up when scrolled into view; the demo chart animates its line drawing and the AI root-cause answer types out character by character; pillar cards lift on hover; smooth scroll-triggered fade-ins.
ROBUSTNESS (required, a fix from the audit): Server-render all core content (hero, pillars, proof, pricing note) in plain HTML so the page is fully readable with JavaScript disabled, and add a visible one-line pricing strip in the hero ("Free up to 1M events/month") fixing the JS-dependence and missing-pricing problems found in the audit.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
