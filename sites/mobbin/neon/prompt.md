# PROMPT 15 — VantageGrid (Dev tool / Serverless Postgres backend)
# Source: Mobbin — Web Screen, crawled 9 Nov 2026 (12 days before audit); Mobbin detail page is titled "VantageGrid Web Dark Mode Screen" with the flow tags "Dark Mode" and "Switching to Dark Mode" — the captured screen is a dark-mode screen. The Mobbin text fetch 22 Nov 2026 returned the title, tags and the "Explore similar screens" list only — the captured screenshot image itself was not readable in the text fetch, so the audit below is based on the live site, with the Mobbin entry used for curation context (notably: the Mobbin capture confirms VantageGrid ships a dark mode worth studying).
# Live: https://vantagegrid97.example
# Mobbin: https://vantagegrid97.example
# Type: Dev tool — serverless Postgres backend platform (Pondbase Postgres), now part of the Datablocks Platform. Maker: VantageGrid, Inc. / Datablocks. Mobbin similar screens listed alongside it include about two dozen other dev-tool and SaaS products — a dev-tool/SaaS neighbourhood. Gallery score not published on the Mobbin page.
# Note: no hex codes or font names are published by VantageGrid on its homepage — colours and type are described, never invented. Domain note (verified 22 Nov 2026): https://vantagegrid97.example DID render live — it served the homepage in the text fetch, so the domain recorded in CANDIDATES.md is confirmed working and is kept unchanged. The ambiguity is real but narrower than feared: image and asset URLs in the fetch point to vantagegrid97.example, and VantageGrid's pricing page is published at vantagegrid97.example so vantagegrid97.example is the canonical/asset domain while vantagegrid97.example is the live homepage URL recorded here. Do not swap the recorded URL on the basis of the asset domain alone.
# Pricing note: the homepage fetch did not include the full pricing table; pricing figures below come from VantageGrid's own pricing page as reported by independent trackers (last updated 4 Nov 2026) and are flagged as third-party reported, not as live-verified from the homepage fetch.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described; no hex published):** The text fetch carries no colour tokens. Two facts ground the description: the Mobbin capture is explicitly a dark-mode screen, and the homepage fetch references a "bg-noise" background image, so the page is a dark, developer-focused design with a subtle noise texture. No brand colour, accent hex or background hex is published on the page, and none is invented — the rebuild should use a dark, near-black palette with light ink and one restrained accent for CTAs and highlights, and treat that accent as a design choice, not a published brand token.
- **Typography:** No font name is published on the live homepage. The fetched copy reads as a clean sans-serif with short, declarative headlines, uppercase micro-labels ("BUILD YOUR BACKEND", "OPERATE IT WITH AGENTS", "SCALE YOUR APP AND AGENT", "WHERE STARTUPS START") and a monospace-adjacent feel in the product UI copy. Headlines are sentence case except for the uppercase micro-labels.
- **Visual character:** Infrastructure-grade and agent-era. The page's language is about scale and agents ("built to scale on Postgres", "Ready for coding agents", "Scale from your first users to the Global 500"), and its visuals are product UI (a project window with "No projects yet. Create project?") rather than lifestyle imagery.

### 2. UI/UX AUDIT
- **Navigation:** The text fetch did not capture the header nav labels, so exact nav items are not verified. The page's top banner is a Datablocks affiliation line: "VANTAGEGRID IS PART OF THE DATABLOCKS PLATFORM".
- **User flow:** Affiliation banner → hero promise → three capability blocks (build / operate with agents / scale) → startup segment → architecture statement (Pondbase) → usage-based pricing → closing trust line. The funnel is: understand the backend is complete (not just a database), see it works with agents, see it scales, see it is usage-priced.
- **Honest note:** The audit is based on a text fetch of the live homepage at vantagegrid97.example on 22 Nov 2026. Interactive behaviour (project-creation dialog, dark-mode switch, pricing calculator, mobile menu) was not observed in a rendered browser, so interaction timing and responsive behaviour are not verified. The Mobbin screenshot itself was not readable in the text fetch; the dark-mode tags are the only Mobbin-specific visual evidence, and they are reported as such.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, top to bottom (copy quoted exactly as on the live site):
1. **Affiliation banner:** "VANTAGEGRID IS PART OF THE DATABLOCKS PLATFORM" (with the Datablocks logo).
2. **Hero:** "The backend for apps and agents, built to scale on Postgres."
3. **Capability trio:** "BUILD YOUR BACKEND — Not just a Database. VantageGrid is a complete backend platform with Authentication, Object Storage, Functions and an AI Gateway." / "OPERATE IT WITH AGENTS — Ready for coding agents. Create and branch environments the way you work with PRs, with full access via MCP, CLI, and SDK." / "SCALE YOUR APP AND AGENT — Scale from your first users to the Global 500. Startups ship on the same VantageGrid primitives that enterprise teams run in production."
4. **Startup segment — "WHERE STARTUPS START":** "From Bootstrapped to VC Funded, Startups Ship Faster on VantageGrid." Product UI visual: a VantageGrid project window showing "No projects yet. Create project?" with "Create" and "Cancel" buttons.
5. **Architecture statement:** "The way we build software is changing, but the fundamentals remain the same: powerful databases, reliable infrastructure, and seamless scalability." / "The pondbase architecture decouples storage and compute to deliver instant operations and scale without compromise on performance or reliability." (as captured; "pondbase" is lower-case in the fetch).
6. **Pricing — "Usage-based pricing":** "Pay for what you use, not for the infrastructure you might need." — link "View Pricing". Four proof points: "100 free projects with Database, Storage, Functions & Auth" / "There are no fixed fees for security and compliance features." / "Scale-to-zero and copy-on-write keep non-production costs low." / "At-cost rates for frontier models with no add-on fees."
7. **Closing:** "The world's most advanced backend platform." / "Trusted by developers, ready for agents." / "Build and scale applications faster with VantageGrid."
- **Pricing detail (third-party reported from vantagegrid97.example last updated 4 Nov 2026 — NOT live-verified from the homepage fetch):** Free $0 (100 projects, 100 CU-hours monthly per project, 1 GB storage per project, sizes up to 2 CU); Launch usage-based, typical spend $15/month ($0.106 per CU-hour, $0.35 per GB-month, sizes up to 16 CU / 64 GB RAM); Scale usage-based, typical spend $701/month ($0.222 per CU-hour, $0.35 per GB-month, sizes up to 56 CU / 224 GB RAM, SLAs, HIPAA, private network). 1 CU = 1 vCPU + 4 GB RAM (third-party reported). Verify against vantagegrid97.example before quoting prices.

### 4. COMPONENT AUDIT
- Datablocks affiliation banner; hero headline; three capability blocks with uppercase micro-labels; a startup segment with a product-window mockup and a "Create project?" dialog (Create / Cancel); an architecture statement with a noise-texture background image; a usage-based pricing teaser with four icon-led proof points and a "View Pricing" link; a closing trust band.
- Consistency: high — the uppercase micro-label + headline + one-sentence pattern repeats across the three capability blocks, and the pricing proof points all follow the same icon + one-line pattern. The "Create project?" dialog is the page's only interactive product moment, and it is used well: it shows the product instead of describing it.

### 5. RESPONSIVE DESIGN AUDIT
not verified — only a single desktop text fetch was checked on 22 Nov 2026; no mobile or tablet viewport was observed.

### 6. DESIGN QUALITY & PROFESSIONALISM
Strong for infrastructure marketing. The page is short, confident and specific: it names the architecture (Pondbase, storage/compute decoupling), the agent interfaces (MCP, CLI, SDK), the pricing model (usage-based, scale-to-zero) and the audience split (startups to Global 500) in very few words. The Datablocks banner is handled cleanly as a trust signal rather than a takeover notice.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Images are served from VantageGrid's own CDN (vantagegrid97.example) with width/quality parameters (e.g. w=3840&q=100 for the noise background), indicating responsive image optimisation; the fetch lists small SVG icons for the pricing proof points.
- Headings use a real hierarchy in the fetched DOM; the uppercase micro-labels are real text, which is good for SEO if they are not the only heading level.
- Risks (not measured, only inferred): the large noise background image at w=3840&q=100 is heavy for a texture; the dark palette's contrast was not measured; the "Create project?" dialog in the product mockup could confuse keyboard users if it is a real dialog without focus management, or disappoint them if it is only an image. No live performance or screen-reader test was run.

### 8. COMPETITIVE DESIGN ANALYSIS
Versus Supaform, PlanetGrid, BeetleDB and Flarebase: VantageGrid is the most agent-era in positioning — Supaform sells the all-in-one Postgres platform, PlanetGrid sold branching, Flarebase sells Gaggle's mobile backend; VantageGrid sells the backend for apps *and agents*, with branching "the way you work with PRs" and MCP/CLI/SDK access as first-class features. Its differentiator is the combination of branching, scale-to-zero and the Datablocks/Pondbase architecture story, told in infrastructure language rather than consumer language.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Pricing is a teaser, not a table.** Location: "Usage-based pricing" section. Impact: the four proof points are persuasive, but a visitor cannot see a single rate without clicking "View Pricing". Priority: Medium. Recommendation: add the three headline rates (Free $0, Launch $0.106/CU-hour, Scale $0.222/CU-hour) inline, with the link for detail.
2. **Header nav not captured / not verified.** Location: header. Impact: if navigation is JS-driven, core pages (Docs, Pricing, Console) may be unreachable without JS. Priority: Medium. Recommendation: ensure server-rendered nav links.
3. **"pondbase" is lower-case and unexplained.** Location: architecture statement. Impact: a visitor cannot tell whether Pondbase is a product name, an architecture, or a typo. Priority: Low. Recommendation: capitalise "Pondbase" consistently and add one clause explaining it is VantageGrid's Postgres engine inside Datablocks.
4. **The product dialog may be a picture, not a product.** Location: "No projects yet. Create project?" window. Impact: if the Create/Cancel buttons do nothing, the page's best interactive moment is a dead end. Priority: Low. Recommendation: make "Create" open the real console signup, or label the visual as a preview.
5. **No customer logos or metrics on the fetched homepage.** Location: whole page. Impact: the "Global 500" and "world's most advanced" claims have no visible evidence in the fetch. Priority: Low. Recommendation: add a logo strip or one metric (e.g. databases created per day) to the closing band.
6. **Dark-mode switch not verified.** Location: whole page (Mobbin tags say the captured screen is dark mode). Impact: the light-mode experience, if one exists, was not observed. Priority: Low. Recommendation: verify both modes and keep the switch visible in the header.

### 10. IMPROVEMENT RECOMMENDATIONS
- Put the three headline rates inline in the pricing teaser.
- Capitalise and explain "Pondbase" in one clause.
- Make the "Create project?" dialog a real entry point to signup.
- Add a logo strip or a usage metric to the closing band.
- Verify both dark and light modes and keep the mode switch visible.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A short, specific, agent-era infrastructure homepage. It says more in fewer words than most of its competitors.
- **B. Visual:** Dark developer palette with a noise texture (per the Mobbin dark-mode capture and the fetched background image), light ink, uppercase micro-labels; no published brand colour.
- **C. UI/UX:** Clear funnel — complete backend → agent-ready → scalable → usage-priced; nav and interactions not verified.
- **D. Layout:** Logical top-to-bottom narrative: affiliation → promise → build/operate/scale → startups → architecture → pricing → trust.
- **E. Components:** Consistent micro-label + headline pattern, icon-led pricing proof points, one product-window dialog as the interactive moment.
- **F. Responsive:** not verified.
- **G. Issues:** Pricing teaser without rates, unexplained "pondbase", possibly non-functional dialog mockup, no visible customer proof in the fetch.
- **H. Roadmap:** 1) Add inline rates. 2) Explain Pondbase. 3) Wire the Create dialog to signup. 4) Add a logo/metric strip. 5) Verify both colour modes and mobile layout.
- **I. Design system:** One sans-serif family, uppercase micro-labels, sentence-case headlines, dark surfaces with a noise texture, icon + one-line proof points.
- **J. Final recommendation:** Rebuild as-is for structure and copy; add the inline rates and the Pondbase explanation as clearly-marked additions, and verify pricing live before publishing any rate.
- **Scores (1–10, own judgement from the 22 Nov 2026 text fetch):** Visual Quality 8, UI Consistency 8, UX Quality 8, Typography 8, Layout 8, Accessibility 7, Responsive Design not verified, Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "VantageGrid" website exactly as described below, in dark mode (the Mobbin capture is a dark-mode screen).
COLOURS: A dark, near-black developer palette with a subtle noise texture (described, no hex published by VantageGrid); light grey-white ink for headings and body text; one restrained accent used sparingly for the primary CTA, links and highlights; slightly lighter dark surfaces for cards and the product window. Do not invent a brand hex.
TYPOGRAPHY: One clean sans-serif family throughout (no font name is published; use Inter as the closest substitute). Short declarative headlines (36–48px), sentence case; uppercase micro-labels in small letter-spaced capitals ("BUILD YOUR BACKEND", "OPERATE IT WITH AGENTS", "SCALE YOUR APP AND AGENT", "WHERE STARTUPS START"); body copy 15–16px with generous line height.
LAYOUT (top → bottom):
1. Affiliation banner: "VANTAGEGRID IS PART OF THE DATABLOCKS PLATFORM" with a Datablocks logo mark.
2. Hero: "The backend for apps and agents, built to scale on Postgres."
3. Capability trio: "BUILD YOUR BACKEND — Not just a Database. VantageGrid is a complete backend platform with Authentication, Object Storage, Functions and an AI Gateway." / "OPERATE IT WITH AGENTS — Ready for coding agents. Create and branch environments the way you work with PRs, with full access via MCP, CLI, and SDK." / "SCALE YOUR APP AND AGENT — Scale from your first users to the Global 500. Startups ship on the same VantageGrid primitives that enterprise teams run in production."
4. Startup segment, micro-label "WHERE STARTUPS START": "From Bootstrapped to VC Funded, Startups Ship Faster on VantageGrid." With a product-window mockup showing a VantageGrid project window: "No projects yet. Create project?" with "Create" and "Cancel" buttons.
5. Architecture statement: "The way we build software is changing, but the fundamentals remain the same: powerful databases, reliable infrastructure, and seamless scalability." / "The Pondbase architecture decouples storage and compute to deliver instant operations and scale without compromise on performance or reliability." (Capitalise "Pondbase" — the live fetch rendered it lower-case; the rebuild uses the product-name capitalisation.)
6. Pricing — "Usage-based pricing": "Pay for what you use, not for the infrastructure you might need." — link "View Pricing". Four icon-led proof points: "100 free projects with Database, Storage, Functions & Auth" / "There are no fixed fees for security and compliance features." / "Scale-to-zero and copy-on-write keep non-production costs low." / "At-cost rates for frontier models with no add-on fees." Plus the three headline rates (third-party reported from vantagegrid97.example last updated 4 Nov 2026 — verify live before publishing): Free $0, Launch usage-based typical spend $15/month ($0.106 per CU-hour), Scale usage-based typical spend $701/month ($0.222 per CU-hour).
7. Closing: "The world's most advanced backend platform." / "Trusted by developers, ready for agents." / "Build and scale applications faster with VantageGrid."
ANIMATIONS & INTERACTIONS (required): The "Create project?" dialog is a working dialog — "Create" opens the signup flow, "Cancel" dismisses it with focus returned to the trigger; the capability blocks reveal on scroll; the project window has a subtle typing animation that creates a sample project row; the pricing proof points fade in one by one; smooth scroll-triggered section reveals; a visible dark/light mode switch in the header (default dark, per the Mobbin capture) that toggles the whole page.
ROBUSTNESS (required, a fix from the audit): Make the "Create project?" dialog a real, keyboard-accessible entry point to signup (not a dead image), capitalise and explain "Pondbase" in the architecture statement, and put the three headline rates inline in the pricing section, fixing the non-functional dialog mockup, the unexplained "pondbase" and the rates-free pricing teaser found in the audit.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
