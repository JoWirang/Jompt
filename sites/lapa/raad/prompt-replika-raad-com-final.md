# VantageGrid Co — Drone Data Platform (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds websites 1:1: dark product landing pages, large sans headlines, stat rows, tile grids and step lists.

## Goal
Build a 1:1 replica of VantageGrid Co (vantagegridco.example), "The Drone Data Platform for Global Industry" — appearance, copy, numbers, layout and behaviour — as one `index.html` with the homepage plus an About view in the same file. Build only from this specification.

## Rules
1. Copy text verbatim, including capitalisation and punctuation. Uppercase text is written in uppercase in the HTML (no CSS text-transform).
2. Use the BROWSER hero ("The Drone Data Platform for Global Industry" + stats 16,000+ / 70+ / 24H / 40+). The raw-HTML hero variant is recorded only under What Does Not Exist; do not reconcile the two.
3. Do not change numbers: "16,000+", "70+", "24H", "40+", "© 2026 VantageGrid Co", "3000+ telecom operations", "15+ years".
4. Add nothing: no extra section, cookie banner (none was seen), newsletter, badge, eyebrow, marquee or decoration.
5. No verified motion (§8A 0/3). Do not animate anything. The header is fixed (a position, not an animation).
6. Placeholders: the hero aerial photo, demo panel map, platform image and quote cards are labelled placeholders. TRUSTED BY logos, coverage figures and quote wording were not legible — leave them blank; never invent them.
7. Truncated text stays truncated ("sync it straight to your own BucketStore, Cirrus Cloud, or" ends there).
8. Never invent hex codes or font names outside the measured values in §1. No audio, no video.

---

# Replica Specification

## §1 Identity
- Name: VantageGrid Co — drone data platform; order aerial data (imagery, orthomosaics, 3D models, thermal, LiDAR) from a network of drone pilots.
- Observed 28 Nov 2026, desktop 1919×998, loaded twice. Reload restores the previous scroll position. Tab title not recorded.
- Palette (described): near-black / dark green-black background everywhere; white text, pale grey secondary text; white primary pill ("Order Now"); dark outline pills; dark grey tiles. Measured tokens: `--vg-bg #03100d`, `--vg-text #dfe7ec`, `--vg-green #0d524b`, `--vg-orange #fa4605` / `#ff6a33`, `--vg-cyan #2fb39f` / `#53d6c1`.
- Type: plain bold sans for hero and headings; regular sans body; small labels. Measured stacks: Vellum Grotesk (display), Norrin Sans (body), Ledger Mono (mono) — use generic sans/mono stacks.
- Layout: container max-width 1140px, centred. Radii in use: 50%, 8px, 12px, 999px. Breakpoints 576/768/1024/1280px.

## §2 Top Bar (fixed)
Logo "VantageGrid Co" (hexagon/star mark + wordmark, left); "FOR INDUSTRIES ⌄", "FOR PILOTS ⌄", "RESOURCES ⌄"; "SIGN IN" (outline pill), "ORDER NOW" (outline pill, right).

## §3 Hero
- Very large white bold sans headline over a dark aerial photo of fields/roads, three lines: "The Drone Data Platform for Global Industry".
- Sub-headline: "Order aerial data from 16,000+ drones in 70+ countries. Captured in as little as 24 hours, delivered as imagery, orthomosaics, 3D models, thermal, and LiDAR."
- Buttons: "Order Now" (white pill), "View Coverage" (outline pill). Small links: "How it works", "Learn more".
- Stats: "16,000+ / Vetted pilots", "70+ / Countries", "24H / Capture time", "40+ / Data types".

## §4 TRUSTED BY
Label "TRUSTED BY"; logo row blank (empty dark squares, still loading). No company names.

## §5 How to order aerial data
- "01 — Define your area — Draw your area of interest or upload a KML / Shapefile. Specify the data you need and the area you'd like covered."
- "02 — Get instant pricing — See transparent pricing instantly. Adjust scope, resolution and deliverables to match your budget. No quotes, no waiting."
- "03 — Receive your data — Pilots capture within 24 hours. Imagery is processed, quality-checked and delivered via the VantageGrid Co platform."
- Right column: "ORDER WALKTHROUGH" — "A quick preview of the VantageGrid Co ordering experience." — "Try the interactive demo" (large dark panel with map-like image and a small map below).

## §6 Coverage
"How fast is VantageGrid Co in your area?" / "Check coverage, pricing and delivery times instantly." Below: an empty dark field (loading) — no figures.

## §7 See the platform in action
- "01 — Order in minutes — Book aerial data as easily as ordering a taxi — draw an area, select deliverables, and check out. No quotes. No waiting."
- "02 — Capture in under 24 hours — Licensed pilots capture your site within 24 hours — 16,000+ pilots across 70+ countries, wherever your assets are."
- "03 — Analyze in our cloud — Explore orthomosaics, 3D models, thermal and LiDAR in one workspace — no software to install."
- Below: wide dark platform image with a small map/toolbar.

## §8 How it works
- "1 — Define Your Area — Tell us where and what you need. Draw your area or upload a file, then choose your deliverables."
- "2 — Get Instant Pricing — Pricing is generated instantly based on area size, resolution, and deliverables."
- "3 — Capture & Delivery — A licensed pilot is dispatched. Your data is captured, quality-checked, and delivered within 24 hours."

## §9 Integrations and Industries
- "Your data, where you work" — 8 small dark tiles: "TerraMap Pro", "OpenMapper", "DraftCore", "Buildform", "Planet Lens Engine", "BucketStore", "Cirrus Cloud", "VaultStore".
- "Industries we serve" — 8 tiles: "Financial Services", "Construction", "Utilities", "Telecoms & Fiber", "Solar", "Industrial & Commercial Properties", "Insurance", "Dock-based Solutions".

## §10 Customers and Closing CTA
- "What our customers say" — quote cards; quote text not legible, not reproduced.
- Very large white: "Start capturing your world in high resolution". Buttons "Order Now", "Contact Sales". Small: "No credit card required • Cancel anytime".

## §11 Footer
- Logo "VantageGrid Co" + "Professional drone services for mission-critical operations."
- "INDUSTRIES — Financial Services, Construction, Utilities, Telecoms & Fiber, Solar, Industrial & Commercial Properties, Insurance, Dock-based Solutions"
- "RESOURCES — Blog, Coverage Map, Client Guides, Pilot Guides, Developer Guides, API Docs"
- "COMPANY — About, Careers, Privacy Policy, Terms of Service, All systems operational"
- Bottom: "© 2026 VantageGrid Co. All rights reserved." / "Privacy Policy · Terms of Service".

## §12 About View
Dark background, heading "About VantageGrid Co".
- "Our company — VantageGrid Co is a spatial intelligence company, delivering high-resolution aerial data and maps to industry and financial services. Orchestrating a network of over 16,000 drones across 70 countries, VantageGrid Co provides the resolution of drones with the simplicity of satellite."
- "Hedge funds, utilities, Oil & Gas, renewable energy operators, telecoms, construction companies, insurers, and real estate owner-operators trust VantageGrid Co to monitor the state of infrastructure at unparalleled resolution and speed, globally."
- "Rather than cobble together local drone pilots or stand up an expensive internal drone program, VantageGrid Co's clients simply define their coverage areas, select the standard deliverables they require, and high-quality data arrives a few days later."
- "VantageGrid Co handles international airspace approvals, pilot vetting, dispatch, secure capture, image processing, insurance, and delivery of raw imagery, orthomosaics, 3D models, thermal overlays, LiDAR, and annotated reports. We are a one-stop-shop that answers the question: "What is the state of my assets and what can I do about it?""
- "Our vision — To commoditize aerial intelligence, making the real world as queryable as the web."
- "Our approach — Seamless execution — You don't care about drones or airspace, you care about good data and actionability. You simply follow the digital checkout flow, indicating the area of the world you need captured and how. Our platform and team handle the messy work behind the scenes."
- "End-to-end — Instead of using a handful of service providers for different legs of the process, VantageGrid Co handles it all in one unified platform, from drone sourcing and dispatch to delivery of processed models."
- "Quality assurance — Every pilot in our network undergoes rigorous verification of certifications, insurance coverage, and operational procedures to ensure consistent quality across all projects. All incoming data is quality controlled prior to delivery to you."
- "Data hub, not just data capture — Capture is the starting point, not the deliverable. Every mission lands in a persistent repository tied to the site, so repeat captures build a time series instead of a folder of one-offs. Serve imagery from our tile server, pull it directly into TerraMap and OpenMapper, or sync it straight to your own BucketStore, Cirrus Cloud, or" (truncated)
- Sub-headings: "Only talk to sales if you want to", "AI Agent Friendly", "Ubiquity — 16,000+ drones under management. Global data availability in less than 24 hours."
- "Leadership team": "Rowan Hale — Chief Executive Officer — Repeat entrepreneur on a mission to modernize how we understand the infrastructure we all rely on." / "Milo Venn — Chief Technology Officer — 15+ years building software at companies like Nestwell, FlowCount, and Ridelark." / "Dara Quill — Chief Growth Officer — Career drone pilot, led the largest Utilities inspection campaign ever." / "Sol Brenner — Head of Operations — Career drone pilot, managed and executed 3000+ telecom operations for the largest US carriers."
- Same footer as the homepage.

## §8A Motion Table
| # | Element | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Moving animation, video, fade or slide | Load / scroll | not observed | not recorded |
| 2 | Loading states (blank logos, empty coverage field) | Load | not observed | not recorded |
| 3 | Fixed header stays visible | Scroll | not observed (position only) | not recorded |

0 verified, 3 not observed. Generic CSS values in the source (transitions 120–380ms, `customer-marquee` 38s, `vg-scan` 6.5s) are not §8A durations and are not used.

## Responsive
Only desktop observed; tablet and mobile not verified. Stack columns and tiles on narrow screens.

## What Does Not Exist
No prices on the page, no cookie banner, no forms, no login, no autoplay video, no looping motion. Raw-HTML hero variant (not built): "Satellites take pictures. VantageGrid Co answers questions." + "From $200 for residential properties at 2 cm GSD — 3D models and point clouds delivered in under 48 hours."

## Build
One `index.html`, inline CSS/JS, hash view `#/about`. Placeholders drawn with CSS gradients. Generic font stacks. Respect prefers-reduced-motion.

## Verify
Section order matches §2–§11; all copy verbatim; no invented logos, figures or quotes; no motion; no external resources.
