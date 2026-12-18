# PROMPT 15 — Folio System Co (Agency / Product design studio)
# Source: the gallery — Listed in the gallery feed, filter type portfolio, crawl 15 Jan 2026; detail page could not be opened 22 Nov 2026; the gallery now redirects to Recent (recent.design)
# Live: https://foliosystemco.example
# the gallery: https://foliosystemco.example
# Type: Agency / Product design studio. Maker: Folio System Co (Folio System Co, Ltd.), founded 2006, Harbour City, Westmark, Northmere; part of Smallco. Gallery score not published.
# Note: no hex codes or font names are published by Folio System Co on its site — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

### 1. VISUAL DESIGN AUDIT
- **Colours (described; no hex published):** A near-empty black canvas for the opening view, with a small centred wordmark and white type — confirmed by an independent review of a 1 Nov 2026 desktop capture, which describes "a black opening, a small centred wordmark and a large statement at the left" and "large serif type … against a near-empty black canvas". Client names appear as compact pills. The rest of the page (work grid, case studies) was not captured in text and its colours are not verified. No hex values are published.
- **Typography:** An oversized serif headline is the defining voice — "The oversized serif statement and compact client names make a confident introduction", with "thin strokes and generous line spacing" contrasting against "small utilitarian labels" (per the 1 Nov 2026 independent review). The serif family name is not published; do not invent one. The contrast between the expressive serif statement and tiny utilitarian labels is the whole typographic system.
- **Visual character:** Extreme restraint. The studio's philosophy is "let the work do the talking", and the homepage performs that philosophy: almost nothing on the first screen except the statement and the client names. Wonder and confidence are carried by type alone, not by imagery. The redesign concept behind the site (per Folio System Co's own a design gallery case study) was built around three ideas — "Frames" (doorways into the Folio System Co universe), "Constellations" (each project a square star/pixel on a map) and "Editorial layers" — with the aim of making the site feel "more like a native product than a website".

### 2. UI/UX AUDIT
- **Navigation:** Not captured in the live text fetch — the fetch returned only the title and the hero lines, so nav labels, work filters and contact routes are not verified. Third-party sources report a work page filterable by stage and industry, and service pages including an AI page.
- **User flow (inferred from the studio's own case study and third-party reviews):** Statement → client proof → work grid (constellation of projects) → service/capability pages → contact/enquiry. The flow is deliberately exploratory rather than funnelled: "The unorthodox UX pattern allows for exploration as you interact, inviting you to navigate and discover our breadth of work."
- **Honest note:** The live site is heavily JavaScript-driven and the text fetch on 22 Nov 2026 returned only 4 lines. Almost everything below the hero — work grid, case studies, services, footer — is NOT verified from the live site. The detail below the hero comes from Folio System Co's own a design gallery case study, a Nov 2026 independent review, and a 2026 agency review, all flagged as such. This audit is therefore thinner than the others in this batch and says so plainly.

### 3. LAYOUT & STRUCTURE AUDIT
Section by section, from the live fetch plus flagged third-party sources (copy quoted exactly):
1. **Hero (verified live, 22 Nov 2026):** "We make interfaces" / "Since 2006, we've helped the most innovative startups and reputable brands design, build, and ship products worth talking about."
2. **Client proof (per the 1 Nov 2026 independent review):** a compact column of client names presented as pills directly beneath the headline. Named clients across sources: Chatterly, Rydr, Dreamfield, Coinhaus, Searchly, Rivermart, TALKS, Calmspace. The studio's own case study name-drops "Chatterly, Rydr, Dreamfield".
3. **Work / constellation (per Folio System Co's own case study, not verified live):** the homepage presents projects as a vast universe of moving parts, "each project becomes its own square star (or pixel) on the map — a world to be unveiled within a limitless constellation." The work page is filterable by stage and industry.
4. **Services (per a 2026 agency review of foliosystemco.example):** six kinds of work — product strategy and vision (e.g. future-state concepting with Weaveo, Expensify); product design (Dreamfield's original interface, a new advisory product for Hoodvest); brand and websites (full rebrand and website for Tidewind, redesign of webflow.com); engineering (frontend for Rydr, engineering on Suno and Waking Up); UX research (The Athletic, Calvin Klein); motion and interaction design (Fanatics Live). Product design is the biggest share at 40% (per a review directory).
5. **Track record (per Folio System Co's own claims, reported 2026):** 475+ products shipped, 24 unicorns. Minimum project $100,000+ (per a review directory). Team of 50–249 people across 18+ countries. AI is a major focus, with its own page on the site; recent work includes the Kestrel rebrand/website and the Cognivo AI → Tidewind rebrand (2025).
6. **Positioning (per a 2026 agency directory listing):** "We make interfaces. We're the team behind interfaces that billions of people click, tap, pinch, and zoom every day. You may not have known it at the time, but you've probably used something that we designed."
7. **Footer/contact:** not verified — no footer content was captured in the live fetch.

### 4. COMPONENT AUDIT
- Verified live: small centred wordmark, oversized serif statement, compact client-name pills.
- Reported by third parties (not verified live): constellation work grid with hover/drag interaction, frames/motion language, editorial layered case-study layouts, work filters (stage, industry), service pages, AI page, contact/enquiry route.
- Consistency: the system is consistent in its restraint — one serif voice, one black canvas, tiny labels, client pills. But the audit cannot confirm component consistency below the hero because those components were not observed.

### 5. RESPONSIVE DESIGN AUDIT
not verified — only a single desktop text fetch was checked on 22 Nov 2026; no mobile or tablet viewport was observed. (The independent 1 Nov 2026 review also scoped only the desktop homepage capture and explicitly noted mobile interactions were not tested.)

### 6. DESIGN QUALITY & PROFESSIONALISM
The opening is genuinely confident — a studio that can say almost nothing and still be believed, because the client list does the work. The risk is the same as the strength: "The sparse opening depends heavily on the visitor recognising those clients and choosing to investigate further" (independent review, 1 Nov 2026). For a visitor who does not know Chatterly's or Dreamfield's provenance, the page offers no project preview, no service summary and no enquiry route on the first screen.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- The page is extremely light in text terms (4 lines fetched), which suggests a small initial payload — but the rendered experience is JS-driven (constellation interactions, hover/drag cues), so the real payload is unknown.
- Risks (inferred, not measured): white serif type on a black canvas needs a contrast check at large sizes; the thin serif strokes may be hard to read at small sizes or on low-density screens; the constellation's hover/drag exploration pattern is likely mouse-only and may exclude keyboard and touch users; the sparse text means screen readers get almost nothing from the homepage. No live performance, contrast or screen-reader test was run.

### 8. COMPETITIVE DESIGN ANALYSIS
Versus other elite product studios (e.g. Pentagram, Base Design, Fantasy, Clay, Work & Co): Folio System Co is the most minimal — Pentagram and Base lead with imagery and editorial grids, Fantasy and Clay lead with motion showreels. Folio System Co's differentiator is the "work speaks" posture and the client list as the entire proof. Its weakness versus Work & Co or Clay is that a first-time visitor sees no work at all on the first screen, while competitors put a flagship case study above the fold.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **The homepage is almost empty for visitors who don't recognise the clients.** Location: hero/first screen. Impact: no project preview, no service summary, no enquiry route above the fold. Priority: High. Recommendation: keep the statement, but add one project preview and a clearly labelled route into the work or an enquiry (as the independent review also recommends).
2. **Almost no content is available without JavaScript.** Location: whole page. Impact: the text fetch returned 4 lines; search engines, screen readers and no-JS users get almost nothing. Priority: High. Recommendation: server-render the statement, client list, at least three featured projects and the services list.
3. **The statement says what the studio makes, not who it helps or what changes for a client.** Location: hero subhead. Impact: the value proposition is craft-led, not outcome-led. Priority: Medium. Recommendation: add one outcome line (e.g. "475+ products shipped, 24 unicorns") beneath the statement.
4. **The constellation exploration pattern is likely mouse-only.** Location: work grid. Impact: keyboard and touch users may not be able to explore the work. Priority: Medium (unverified — the interaction was not observed). Recommendation: provide a list/grid alternative with full keyboard support and verify touch behaviour.
5. **Thin serif strokes may fail legibility at small sizes.** Location: oversized serif headline. Impact: low-vision users and low-density screens. Priority: Low. Recommendation: verify contrast and set a minimum stroke weight/size for the serif at small viewports.
6. **No pricing signal anywhere** (minimum project $100,000+ is only on a review directory, not on the site). Location: entire site. Impact: unqualified enquiries waste both sides' time. Priority: Low. Recommendation: add a discreet "Engagements typically start at $100k+" line on the contact page (not the homepage, to preserve the restraint).

### 10. IMPROVEMENT RECOMMENDATIONS
- Server-render hero, clients, three featured projects and services.
- Add one project preview and a visible "See the work" / "Start a project" route to the first screen.
- Add the outcome line (475+ products, 24 unicorns) under the statement.
- Provide a keyboard/touch-accessible list alternative to the constellation grid.
- Keep the black canvas and serif voice — the restraint is the brand; fix discoverability, not the aesthetic.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** A strikingly confident, radically minimal portfolio homepage whose strength (restraint) is also its weakness (nothing to explore on the first screen for strangers).
- **B. Visual:** Near-empty black canvas, small centred wordmark, oversized thin serif statement, compact client-name pills. Nothing else.
- **C. UI/UX:** Exploratory, constellation-based navigation (per the studio's own case study); nav and footer not verified live.
- **D. Layout:** Statement → client pills → constellation work grid → services → contact, as reported by third-party sources; only the first two blocks were verified live.
- **E. Components:** Wordmark, serif statement, client pills verified; constellation grid, filters, case-study layouts reported but not observed.
- **F. Responsive:** not verified.
- **G. Issues:** Empty first screen for strangers, JS-only content, no outcome line, possibly mouse-only exploration, no pricing signal.
- **H. Roadmap:** 1) Server-render core content. 2) Add one project preview + work route to the first screen. 3) Add outcome line. 4) Keyboard/touch alternative to the constellation.
- **I. Design system:** Black canvas, white oversized serif, tiny utilitarian labels, client pills, constellation grid. Serif family and hex not published — do not invent them.
- **J. Final recommendation:** Preserve the black-and-serif identity exactly; the rebuild should add the missing discoverability (one project preview, one work route, one outcome line) rather than redesign the look.
- **Scores (1–10, own judgement from the very thin 22 Nov 2026 fetch plus flagged third-party sources):** Visual Quality 8, UI Consistency 7, UX Quality 5, Typography 9, Layout 6, Accessibility 4, Responsive Design not verified, Overall Professionalism 8.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Folio System Co" website exactly as described below.
COLOURS: A near-empty black canvas for the opening view, white type, small white client-name pills, and restrained light surfaces for case-study content below. Described, no hex published — do not invent hex values; use a true near-black, not a dark grey, for the opening canvas.
TYPOGRAPHY: One oversized serif for the statement — thin strokes, generous line spacing, sentence case, very large (roughly 20–30% of viewport width per line) — contrasted against small utilitarian sans-serif labels and client names. Serif family name not published — use a high-contrast Didone-style serif (e.g. Playfair Display or Editorial New if available) as the substitute; never invent a font name as the real one.
LAYOUT (top → bottom):
1. Opening view on a black canvas: a small centred wordmark at the top; at the left, the oversized serif statement "We make interfaces" with the subhead "Since 2006, we've helped the most innovative startups and reputable brands design, build, and ship products worth talking about." Directly beneath the headline, a compact row of client-name pills: Chatterly, Rydr, Dreamfield, Coinhaus, Searchly, Rivermart, TALKS, Calmspace. Beneath the statement, one outcome line: "475+ products shipped, 24 unicorns." and two clearly labelled routes: "See the work" and "Start a project".
2. One featured project preview directly under the opening view (large image, client name, one-line outcome) so first-time visitors see work without scrolling through an empty page.
3. Work constellation: a vast dark field in which each project is its own square star (pixel) on a map; hovering or tapping a star reveals the project name and client; a list/grid alternative with the same projects is available for keyboard and touch users. Work is filterable by stage and industry.
4. Selected case studies in editorial layers: Dreamfield (original interface), Tidewind (full rebrand and website, formerly Cognivo AI), Hoodvest (new advisory product), Weaveo (future-state product concepting), webflow.com (redesign), Rydr (frontend engineering), Suno (engineering), Kestrel (rebrand, website and UX/UI). Each case study shows the client, the kind of work, and one outcome line.
5. Services section — six kinds of work: Product strategy and vision; Product design; Brand and websites; Engineering; UX research; Motion and interaction design. With the line: "We're the team behind interfaces that billions of people click, tap, pinch, and zoom every day. You may not have known it at the time, but you've probably used something that we designed."
6. Studio note: founded 2006 in Harbour City, Westmark, Northmere; a team of 50–249 people across 18+ countries; part of Smallco.
7. Footer with work, services, AI, about and contact links, and an enquiry route.
ANIMATIONS & INTERACTIONS (required): The constellation stars drift slowly and brighten on hover; frames (thin rectangular outlines) reveal openings into project detail views; editorial case-study layers slide and stack as you scroll; the serif statement fades in line by line on load; hover and drag cues invite exploration; all motion respects reduced-motion preferences.
ROBUSTNESS (required, a fix from the audit): Server-render the statement, client list, outcome line, at least three featured projects and the services list in plain HTML so the page is fully readable with JavaScript disabled, and provide a keyboard- and touch-accessible list alternative to the constellation grid — fixing the JS-only-content and empty-first-screen problems found in the audit.
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
