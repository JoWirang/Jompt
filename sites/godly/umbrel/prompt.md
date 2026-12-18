# PROMPT 13 — Vespera Press (Hardware/OS / Self-hosting home server)
# Source: Godly — Listed in Godly feed, filter style dark, crawl 17 Jan 2026; detail page could not be opened 22 Nov 2026; Godly now redirects to Recent (recent.design)
# Live: https://vesperapress.example
# Godly: https://vesperapress.example
# Type: Hardware/OS / Self-hosting home server. Maker: Vespera Press. Live site is built with Next.js (images served via /_next/image). Gallery score not published.
# Note: no hex codes or font names are published by Vespera Press on its site — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described; no hex published):** Dark theme throughout (consistent with its Godly "dark" style filter): near-black background, white headline text, muted grey body copy, with a soft multi-colour gradient transition image between sections. Product photography shows the hardware in warm, natural tones — the Vespera Press Pro is framed in American Walnut wood, the Vespera Press Home is a small matte device. Accent colours are restrained; the gradient is the only saturated element. No hex values are published.
- **Typography:** Font family not stated on the page and not verified. Headlines are large, bold, tight sans-serif with sentence-case phrasing and a conversational tone ("Your cloud, in your home.", "Home Cloud OS that's just chef's kiss"). Body copy is regular weight, short lines. Do not invent a font name.
- **Visual character:** Warm, confident, anti-big-tech. The copy is plain-spoken and slightly cheeky ("The cloud is just someone else's computer. Vespera Press is yours.", "You've been renting your digital life. Time to own it."), and the photography is tactile — hardware you can touch, wood, aluminium — in deliberate contrast to abstract cloud imagery.

### 2. UI/UX AUDIT
- **Navigation:** The text fetch returned the main body; header nav labels were not captured, so exact navigation items are not verified. The page implies product nav (Vespera Press Home, Vespera Press Pro, umbrelOS, App Store, Blog, Buy).
- **User flow:** Provocative promise → three product paths (Home / Pro / OS + App Store) → press proof ("As seen on") → OS deep-dive → app-category picker → App Store → "choose your path" (Plug it in / Go Pro / Or build it) → social proof (real user posts) → purchase.
- **Honest note:** Based on a text fetch of the live homepage on 22 Nov 2026. Interactive elements (the app-category picker, the "choose your path" selector, testimonial feed) were described in text but their behaviour was not observed in a rendered browser. Prices on the live page showed only a "From" label with no amount in the text fetch; prices below are from third-party sources and are flagged as such.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom, from the live fetch on 22 Nov 2026 (copy quoted exactly):
1. **Hero:** "Your cloud, in your home." / "The cloud is just someone else's computer. Vespera Press is yours." / "Vespera Press backs up your photos, keeps your files, streams your movies and runs your AI and your Bitcoin node, all from your living room instead of a data center." / "You've been renting your digital life. Time to own it."
2. **Capability strip:** "Every photo, file, and video on hardware you can touch" / "Run Hermes Agent, OpenClaw, and Ollama on your own machine" / "Your own Bitcoin node, with your wallets connected to it".
3. **Product cards (three across):** "Vespera Press Home — Palm-sized home cloud. Up to 4TB storage for your files, photos, media, AI agents, Bitcoin node, and more. Plug it in, and the cloud moves in with you." — price shown as "From" with no amount in the fetch. / "Vespera Press Pro — The ultimate home cloud. 4x NVMe SSD slots for up to 32TB storage in a CNC-milled aluminum chassis, framed in American Walnut wood. That's Vespera Press Pro." — "From", no amount. / "umbrelOS 2.0 NEW — Home cloud OS that just works. Open a web browser. Go to Vespera Press.local. Upload your files, install apps, manage storage, and run your world. No technical knowledge required." / "Vespera Press App Store — Hundreds of apps, one click each. Photos, media, AI agents / LLMs, Bitcoin node, automation: the ever-growing collection of the best self-hosted software, installed in a click."
4. **Press strip:** "As seen on" (publication logos not captured in text).
5. **OS deep-dive:** "Introducing umbrelOS 2.0" / "Home Cloud OS that's just chef's kiss" / "No keyboard or display required. Access umbrelOS from any web browser on your phone, tablet, or computer." / "Your own cloud, right in your web browser on any device."
6. **App picker:** "Whatever you rent from the cloud, run it at home." / "Pick one to see the apps people run for it."
7. **App Store:** "Vespera Press App Store" / "An App Store for your own cloud." / "Nextcloud, Immich, Jellyfin, Home Assistant, OpenClaw and 300 more. One click to install, on hardware you own." (Screenshot of the App Store running in umbrelOS.)
8. **Paths:** "Choose your path" / "Plug it in. Go Pro. Or build it."
9. **Social proof:** "Loved by the people who run one." / "Real posts from people who moved their digital life home."
- **Prices (third-party sources, Oct–Nov 2026, NOT verified on the live page — the live page showed "From" with no amount):** Vespera Press Home reported from $599 (1TB) to $949 (4TB); Vespera Press Pro reported from $699 (no drives) to $1,899 (8TB); some European sources report Pro from €599 and Home from €479. umbrelOS itself is free for personal use on your own hardware. Treat all prices as unverified reports, not live-site facts.
- **umbrelOS 2.0 features (third-party reports, Sep–Nov 2026):** automatic photo backup via iPhone app; full desktop OSes (Ubuntu, Windows 11, Android) in a browser tab; cloud import from Google Drive, Dropbox, OneDrive, iCloud; multi-user accounts; MCP integration for AI agents (Claude, OpenClaw); FailSafe drive mirroring; wider GPU support (NVIDIA, AMD, Intel).

### 4. COMPONENT AUDIT
- Provocative hero with three-line capability strip; three product cards with large device photography; press logo strip; OS feature section with gradient transition image; interactive app-category picker; App Store showcase with screenshot; three-path chooser ("Plug it in. Go Pro. Or build it."); social-proof feed of real user posts.
- Consistency: high — one dark canvas, one headline voice, one card pattern, photography-led product cards throughout. The "From" price label without an amount is consistent across both hardware cards, which reads as a deliberate (if frustrating) pattern.

### 5. RESPONSIVE DESIGN AUDIT
not verified — only a single desktop text fetch was checked on 22 Nov 2026; no mobile or tablet viewport was observed. (The OS section explicitly claims access "from any web browser on your phone, tablet, or computer", but that claim was not tested.)

### 6. DESIGN QUALITY & PROFESSIONALISM
Excellent. The page has a clear point of view — ownership versus renting — and every section serves it: the copy is quotable, the hardware photography is tactile, and the product ladder (Home / Pro / DIY OS) is laid out in one screen. It feels like a consumer-electronics launch page, not a server manual, which is exactly the point for a self-hosting product aimed at non-technical owners.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Images are served through Next.js image optimisation (/_next/image with width/quality parameters, WebP assets), indicating responsive image handling.
- Risks (inferred, not measured): the dark theme needs verified contrast for muted grey body copy; the gradient transition image is large (3840px wide source); the interactive app picker and testimonial feed are JS-driven and may be empty without JS. No live performance, contrast or screen-reader test was run.

### 8. COMPETITIVE DESIGN ANALYSIS
Versus Start9 (Server One), Synology and Nextcloud: Vespera Press is by far the most consumer-friendly — Start9's site is technical and FOSS-ideological, Synology is enterprise-catalogue dense, Nextcloud is feature-list heavy. Vespera Press's differentiator is emotional: "your cloud, in your home", wood and aluminium, one-click apps. Its weakness versus Start9 is transparency — Start9 publishes specs and licensing plainly, while Vespera Press hides prices behind a "From" label.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Prices are hidden — "From" with no amount on the live page.** Location: Vespera Press Home and Vespera Press Pro cards. Impact: buyers cannot budget without clicking through; third-party sources disagree on the price. Priority: High. Recommendation: show the starting price next to "From" on the card.
2. **The app-category picker is JS-only and its options were not captured in text.** Location: "Whatever you rent from the cloud, run it at home." Impact: without JS the section is a dead heading. Priority: Medium. Recommendation: render the category list and a default set of apps in plain HTML.
3. **"As seen on" press logos have no text alternative in the fetch.** Location: press strip. Impact: the credibility signal is invisible to screen readers and text crawlers. Priority: Medium. Recommendation: add publication names as text or alt text.
4. **Dark-theme body copy contrast is unverified.** Location: body copy throughout. Impact: muted grey on near-black can fail contrast for low-vision users. Priority: Medium. Recommendation: verify WCAG AA contrast for body text and raise the grey if needed.
5. **"Choose your path" section is a heading without visible options in the fetch.** Location: "Plug it in. Go Pro. Or build it." Impact: the conversion moment (the three paths) may not render without JS. Priority: Medium. Recommendation: render the three paths as real links/cards in HTML.
6. **Social proof is "real posts" with no names, dates or links captured.** Location: "Loved by the people who run one." Impact: unverifiable testimonials read as marketing copy. Priority: Low. Recommendation: attribute each post with author, platform and date.

### 10. IMPROVEMENT RECOMMENDATIONS
- Put the starting price on each hardware card.
- Server-render the app picker categories, the three paths and the press names.
- Add alt text to every press logo and product photo.
- Verify body-copy contrast on the dark theme and publish the result.
- Add a short comparison table (Home vs Pro vs DIY) on the homepage so buyers can choose without leaving the page.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A warm, confident, consumer-grade dark homepage that sells ownership, not specs. One of the strongest self-hosting pages online.
- **B. Visual:** Near-black canvas, white headlines, muted grey body, one soft gradient, tactile wood/aluminium hardware photography.
- **C. UI/UX:** Clear ladder (Home / Pro / OS / App Store) and a strong narrative arc, but two conversion-critical sections depend on JS.
- **D. Layout:** Hero → capability strip → product cards → press → OS → app picker → App Store → paths → social proof. Tight and purposeful.
- **E. Components:** Product cards, picker, App Store showcase, path chooser, testimonial feed — consistent and photography-led.
- **F. Responsive:** not verified.
- **G. Issues:** Hidden prices, JS-only picker and paths, press logos without text, unverified dark-theme contrast.
- **H. Roadmap:** 1) Show prices on cards. 2) Server-render picker/paths/press. 3) Contrast audit. 4) Add Home-vs-Pro comparison table.
- **I. Design system:** Dark canvas, white display type, muted grey body, one gradient, large product photography, short sentence-case headlines. Font and hex not published — do not invent them.
- **J. Final recommendation:** Keep the voice and the dark tactile look; fix price visibility and JS-dependence before anything cosmetic.
- **Scores (1–10, own judgement from the 22 Nov 2026 fetch):** Visual Quality 9, UI Consistency 8, UX Quality 7, Typography 8, Layout 9, Accessibility 6, Responsive Design not verified, Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Vespera Press" website exactly as described below.
COLOURS: Dark theme throughout — near-black page background, white headline text, muted grey body copy, one soft multi-colour gradient used only as a transition band between sections; warm natural tones in product photography (matte dark device, CNC-milled aluminium, American Walnut wood). Described, no hex published — do not invent hex values; match the dark canvas by eye (very dark, warm-neutral black).
TYPOGRAPHY: A clean bold sans-serif throughout (font name not published — use Inter or a similar grotesque as the substitute). Large bold tight headlines in sentence case with a conversational, plain-spoken voice; regular-weight short body copy; small uppercase micro-labels for product tags (e.g. "NEW"). No serif.
LAYOUT (top → bottom):
1. Hero on a near-black canvas: headline "Your cloud, in your home." followed by "The cloud is just someone else's computer. Vespera Press is yours." and "Vespera Press backs up your photos, keeps your files, streams your movies and runs your AI and your Bitcoin node, all from your living room instead of a data center." Closing line: "You've been renting your digital life. Time to own it."
2. Capability strip (three short lines): "Every photo, file, and video on hardware you can touch" / "Run Hermes Agent, OpenClaw, and Ollama on your own machine" / "Your own Bitcoin node, with your wallets connected to it".
3. Three product cards with large device photography: "Vespera Press Home — Palm-sized home cloud. Up to 4TB storage for your files, photos, media, AI agents, Bitcoin node, and more. Plug it in, and the cloud moves in with you." (price label "From" plus the starting price shown on the card); "Vespera Press Pro — The ultimate home cloud. 4x NVMe SSD slots for up to 32TB storage in a CNC-milled aluminum chassis, framed in American Walnut wood. That's Vespera Press Pro." (price label "From" plus the starting price); "umbrelOS 2.0 NEW — Home cloud OS that just works. Open a web browser. Go to Vespera Press.local. Upload your files, install apps, manage storage, and run your world. No technical knowledge required." Plus a fourth card: "Vespera Press App Store — Hundreds of apps, one click each. Photos, media, AI agents / LLMs, Bitcoin node, automation: the ever-growing collection of the best self-hosted software, installed in a click."
4. Press strip: "As seen on" with publication names as text.
5. OS deep-dive: "Introducing umbrelOS 2.0" / "Home Cloud OS that's just chef's kiss" / "No keyboard or display required. Access umbrelOS from any web browser on your phone, tablet, or computer." / "Your own cloud, right in your web browser on any device." A soft gradient transition image separates this section.
6. Interactive app picker: "Whatever you rent from the cloud, run it at home." / "Pick one to see the apps people run for it." Categories: Photos, Files, Media, AI agents, Bitcoin, Automation — each showing the matching apps.
7. App Store showcase: "Vespera Press App Store" / "An App Store for your own cloud." / "Nextcloud, Immich, Jellyfin, Home Assistant, OpenClaw and 300 more. One click to install, on hardware you own." with a screenshot of the App Store running in umbrelOS.
8. Path chooser: "Choose your path" / "Plug it in. Go Pro. Or build it." — three cards: buy Vespera Press Home, buy Vespera Press Pro, or install umbrelOS free on your own hardware.
9. Social proof: "Loved by the people who run one." / "Real posts from people who moved their digital life home." — attributed posts with author, platform and date.
10. Footer with links to products, umbrelOS download, App Store, blog and support.
ANIMATIONS & INTERACTIONS (required): Gentle scroll-triggered fade-ins; the gradient transition band slowly shifts; product photos scale slightly on hover; the app picker swaps app grids with a quick fade when a category is tapped; the path chooser cards lift on hover; smooth scrolling between sections.
ROBUSTNESS (required, a fix from the audit): Render the starting price on each hardware card, render the app-picker categories, the three paths and the press publication names in plain server-rendered HTML so every conversion-critical section is visible with JavaScript disabled, and verify muted-grey body copy meets WCAG AA contrast on the near-black background — fixing the hidden-price and JS-dependence problems found in the audit.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
