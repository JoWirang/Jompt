# PROMPT 28 — Cinder Press 15 (Portfolio)
# Source: Lapa Ninja — Published 2025-01-03 (Lapa Inspiration #11)
# Live: https://cinderpress15.example — live URL taken from the gallery page's "Visit Website" link; live fetch on 22 Nov 2026 failed (rate-limited, HTTP 429), so the live site content was NOT verified live
# Lapa Ninja: https://cinderpress15.example
# Type: Portfolio. Award-winning multidisciplinary freelancer / creative developer — design concepts to advanced animation. Fifth personal portfolio, built with Astro + GSAP + Three.js; design direction by Den Potapov.
# Note: no hex codes or font names are published by the gallery or the live site — colours and type are described in words, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: Lapa Ninja gallery page for Cinder Press 15 (opened and read, crawled 22 Nov 2026), Lapa Inspiration #11 roundup (Lapa Review quoted below, read via search), the gallery page's "Visit Website" link to cinderpress15.example, and the Awwwards case study "Cinder Press 15 '25" (read via search) plus supporting coverage (Astro blog, Muzli colour-trend piece, htmlburger Webflow animation roundup) read via search. The live site itself could NOT be opened on 22 Nov 2026 — every fetch attempt returned HTTP 429 (rate-limited). No live DOM or live screenshot was verified. Behaviour and copy quoted below come from the case study and the gallery page, and are labelled by source.

### 1. VISUAL DESIGN AUDIT
- **Colours (described, no hex published):** the current ('25) version is described in its case study as a dark, immersive field with a subtle fluid simulation running beneath the whole site; the earlier version of the portfolio used a black background with vivid yellow-green details and two modes — "casual" (black background with green details) and "fancy" (green background with black interface elements) — as reported by a Muzli colour-trend piece. For the '25 rebuild, describe the palette in words: a dark, near-black canvas, vivid green as the accent, and light type. No hex value is published by the site, so none is claimed.
- **Typography (described, no font name published):** bold, oversized display typography. Lapa's review: "A visual feast with stunning imagery and bold typography. It's like stepping into an art gallery!" The home page's standout feature is physics-driven text (see §2/§3). No font family is published by the site, so no font name is claimed.
- **Visual character:** a gallery and a playground at once. Every section demonstrates a different animation or interaction technique, so the site is both the portfolio and the proof of skill: visitors experience the creative-developer craft while browsing it. Stunning imagery, bold type, dark field, green accent, constant motion.

### 2. UI/UX AUDIT
- **Navigation:** not verified live. The case study describes a home page and a separate Cases page; menu labels were not confirmed on the live site.
- **User flow:** home (experience the craft) → Cases (browse the work in an interactive showcase) → about/awards → contact. The flow is deliberately non-standard: instead of a grid, the Cases page uses independently scrolling columns, turning browsing itself into a playful interaction.
- **Interactions (from the Awwwards case study, not verified live):** a subtle fluid simulation runs beneath the surface of the entire site; the home page's physics-driven text breaks apart as the user scrolls (built with Matter.js for physics and GSAP for animation); an interactive 3D cube highlights the awards, reacting to scroll and mouse movement (CSS 3D transforms + GSAP); the Cases page features independently scrolling columns. Earlier versions included a pixel-distortion hover effect on the animated portrait photos in the hero and falling letters.
- **What did not render / was not verified:** the live site itself — none of the above was seen running; all interaction detail comes from the case study text.

### 3. LAYOUT & STRUCTURE AUDIT
Section-by-section (gallery copy verbatim; structure from the case study, labelled as such):
1. **Hero / home** — the site's own words, verbatim from the gallery page: "An award-winning multidisciplinary freelancer that is competent in solving tasks of any level: from designing a unique design concept to creating advanced animation." The home page's standout feature is the interactive physics-driven text: "The text appears normal but breaks apart as users scroll" (case study). A fluid simulation runs beneath the whole page.
2. **Cases page** — "What began as a standard grid evolved into a playful, interactive showcase featuring independently scrolling columns" (case study). Case titles were not published on the gallery page and were not verified live.
3. **Awards — interactive 3D cube** — "Visitors encounter a complex feature: a 3D cube highlighting awards. The cube uses CSS 3D transforms and GSAP for animations, reacting to scroll and mouse movements" (case study). Awards history (from public records, not the live site): Awwwards Site of the Day for the Cinder Press 15 portfolio (Apr 2022), CSS Design Awards Site of the Day (Jun 2023, Portfolio 2.0), GSAP Site of the Week / Site of the Month for the '25 version.
4. **About / process** — the case study frames the concept as: "how can I share not just my work, but also my thought process?" and "a portfolio that does more than display my work — it demonstrates my approach to web development through every interaction." The author notes: "This is the fifth portfolio I've created for myself… each new folio takes longer to complete than the last" and the '25 version took "more than a year of late nights, iterative design". Design direction by Den Potapov.
5. **Contact** — expected closing; exact wording not verified live.

### 4. COMPONENT AUDIT
- **Fluid simulation background:** a subtle, site-wide canvas effect beneath all content.
- **Physics-driven falling text:** hero text that breaks apart on scroll (Matter.js + GSAP).
- **Interactive 3D awards cube:** CSS 3D + GSAP, reacting to scroll and mouse.
- **Independently scrolling Cases columns:** the Cases page's signature layout.
- **Pixel-distortion hover portraits:** hero photos that distort on hover (earlier version; reported by htmlburger).
- **Consistency:** the system is consistent in its excess — dark field, green accent, bold type and motion everywhere. The risk is the opposite of inconsistency: every section shouting at once.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only the gallery page was read, at one desktop crawl; no mobile or tablet rendering of the live site was checked. Write "not verified" — do not claim responsive behaviour. (The case study is desktop-focused; physics text, a 3D cube and multi-column scrolling are all desktop-first interactions that need deliberate mobile fallbacks.)

### 6. DESIGN QUALITY & PROFESSIONALISM
- Very high ambition, and the awards record backs it: Awwwards SOTD, CSSDA SOTD, GSAP Site of the Week/Month, and an Awwwards case study. The concept is strong — the portfolio IS the demonstration — and the craft details (fluid simulation, physics text, 3D cube) are each best-in-class ideas. The professional risk is the one the author names himself: a fifth portfolio that took over a year. Spectacle this dense can also exhaust a visitor who just wants to see the work and hire the person; the Cases page's playful columns are a deliberate answer to that, keeping browsing itself enjoyable.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- **Performance:** not measured (live site never loaded). The described stack — Astro + GSAP + Three.js + Matter.js physics + a fluid simulation + a 3D cube — is heavy by nature. The case study presents these as achievements; the cost is load time, GPU work and battery, especially on weaker devices. Any rebuild must lazy-load the heavy effects and keep the core content readable if WebGL/physics fail.
- **Accessibility:** not verified. Specific risks: physics text that "breaks apart as users scroll" can be unreadable during motion and hostile to vestibular-sensitive users; a fluid simulation and a 3D cube add motion that must respect reduced-motion preferences; dark-field/green-accent text must hold contrast; the multi-column Cases layout must remain keyboard-navigable and must not trap scroll.

### 8. COMPETITIVE DESIGN ANALYSIS
- Among creative-developer portfolios, Cinder Press 15 competes at the top end of spectacle: the site is a demo reel you walk through. Compared with the other portfolios in Lapa Inspiration #11, it is the most technically ambitious — M.Rodzik is restrained, Daniel Sun is commercial, Mickey Friedman is narrative, and Cinder Press 15 is a physics playground. That positions him for clients who want advanced animation and interaction (agencies, studios, Web3/product teams) and against portfolios that only show static screenshots. The trade-off is focus: a visitor can spend the whole visit playing with the effects and leave without remembering a single case.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Live site not verifiable — location: whole site; impact: Medium; priority: Medium.** All interaction detail comes from the case study text, not from a live check. Recommendation: the rebuild must include every described effect as a working (if simplified) feature, and label the case-study sourcing.
2. **Motion overload — location: home page; impact: Medium; priority: High.** Fluid simulation + falling physics text + 3D cube + scrolling columns, all at once, risks sensory overload and motion sickness. Recommendation: make each effect subtle by default, stagger them so only one dominates per viewport, and honour reduced-motion by rendering the text and cube statically.
3. **Physics text readability — location: hero; impact: Medium; priority: High.** Text that breaks apart on scroll is unreadable mid-animation. Recommendation: keep the headline fully legible at rest and at the end of the scroll; the breaking-apart must be a transient effect, never the resting state.
4. **Performance weight — location: whole site; impact: Medium; priority: Medium.** Astro + GSAP + Three.js + Matter.js is a heavy stack. Recommendation: lazy-load the simulation and cube, keep the page usable with JS effects disabled, and optimise imagery.
5. **Mobile fallbacks missing (unverified) — location: 3D cube, physics text, multi-column Cases; impact: Medium; priority: Medium.** Recommendation: on touch/small screens, replace the cube with a simple awards list, the physics text with a static headline, and the multi-column Cases with a single-column list.
6. **Work can be overshadowed by effects — location: Cases page; impact: Low–Medium; priority: Low.** Recommendation: keep case titles, roles and outcomes legible and first; effects second.

### 10. IMPROVEMENT RECOMMENDATIONS
- Keep the dark field + vivid green accent + bold type; keep the concept that the site demonstrates the craft.
- Keep one signature effect per section (fluid background, falling text, 3D cube, scrolling columns) and make each degradable.
- Add a plain, always-visible navigation and a contact block so the spectacle never traps the visitor.
- Add a reduced-motion mode and a performance budget for the effects.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** the most technically spectacular portfolio in the roundup — a playable demonstration of creative development, with awards to match and real performance/accessibility trade-offs.
- **B. Visual:** dark near-black field, vivid green accent, bold oversized type, stunning imagery; gallery-like.
- **C. UI/UX:** non-standard but joyful — physics text, 3D awards cube, independently scrolling Cases columns; nav not verified live.
- **D. Layout:** hero with falling text → Cases (scrolling columns) → awards cube → about/process → contact (as rebuilt); live order not verified.
- **E. Components:** fluid simulation, physics text, 3D cube, scrolling columns, distortion hover; consistently spectacular.
- **F. Responsive:** not verified.
- **G. Issues:** unverifiable live behaviour, motion overload, physics-text readability, heavy stack, mobile fallbacks unknown.
- **H. Roadmap:** 1) build the dark/green system; 2) implement one effect per section with fallbacks; 3) add reduced-motion and lazy loading; 4) verify mobile layouts; 5) keep nav and contact always reachable.
- **I. Design system:** dark near-black canvas, vivid green accent, light type, bold oversized display sans, Astro + GSAP + Three.js + Matter.js (original stack), one motion idea per section.
- **J. Final recommendation:** rebuild as a dark, spectacular single-page creative-developer portfolio that demonstrates its craft through motion — with every effect degradable and the work always legible. Do not add colours, sections or components beyond the description.
- **Scores (1–10, own judgement from gallery + case study):** Visual Quality 9, UI Consistency 8, UX Quality 8, Typography 9, Layout 8, Accessibility 5 (not verified, motion-heavy), Responsive Design 5 (not verified), Overall Professionalism 9.

---

## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Cinder Press 15" website exactly as described below.

**COLOURS:** described, no hex published. A dark, near-black canvas as the main field; a vivid yellow-green as the single accent colour (used for details, highlights, the "fancy" moments and interactive elements); light, near-white type. The feeling must be gallery-like and electric — dark, bold, alive. Do not invent additional colours.

**TYPOGRAPHY:** described, no font name published. Bold, oversized, heavy sans-serif display type for headlines and the hero — type big enough to be a visual object, not just text; a clean, smaller sans-serif for body copy, captions and navigation. Hierarchy comes from extreme scale contrast.

**LAYOUT (top → bottom):**
1. **Header / navigation:** minimal dark top bar — "Cinder Press 15" wordmark on the left, quiet text links (Work/Cases, Awards, About, Contact) on the right. Keep it visible over the dark field.
2. **Hero:** dark field with a subtle animated fluid simulation running beneath the content (a slow, dark, barely-visible flowing canvas effect). The headline, verbatim: "An award-winning multidisciplinary freelancer that is competent in solving tasks of any level: from designing a unique design concept to creating advanced animation." The headline must be physics-driven: it appears normal at rest, then breaks apart into falling letter fragments as the user scrolls, and settles again. Include a portrait area with a pixel-distortion hover effect (the image distorts subtly under the cursor).
3. **Cases:** a playful showcase — instead of a standard grid, use independently scrolling columns of case cards (two or three columns scrolling at different rates). Each card has a large image area, a case title and a one-line description. Use clearly placeholder case titles — do not invent real client names.
4. **Awards — interactive 3D cube:** a 3D cube (CSS 3D transforms) that highlights awards and reacts to scroll and mouse movement. Faces carry short award labels (e.g. "Awwwards — Site of the Day", "CSS Design Awards — Site of the Day", "GSAP — Site of the Week") — these are the documented awards from the case-study record. On small screens, replace the cube with a simple awards list.
5. **About / approach:** a short section stating the approach, in the site's own framing: a portfolio that does more than display work — it demonstrates the approach to web development through every interaction; each section reflects a different animation and interaction technique. Mention that this is the fifth personal portfolio, built with care over a long period. No invented biography.
6. **Contact / footer:** a simple contact block inviting collaboration, an email link, social links, and a small footer line. Keep it dark and minimal.

**ANIMATIONS & INTERACTIONS (required):** this site IS motion — implement all of these: (a) subtle fluid simulation beneath the whole page; (b) physics-driven hero text that breaks apart on scroll and settles (use a physics/animation library); (c) the interactive 3D awards cube reacting to scroll and mouse; (d) independently scrolling columns on the Cases section; (e) pixel-distortion hover on the hero portrait; (f) smooth transitions throughout. Every effect must be subtle by default and must degrade gracefully.

**ROBUSTNESS (required, a fix from the audit):** honour reduced-motion preferences — with reduced motion on, the hero text stays whole and static, the cube becomes a static list, and the fluid simulation stops; keep the headline fully legible at rest; lazy-load the heavy effects so the page content is readable even if the effects fail; keep the navigation and contact always reachable; make the Cases columns collapse to a single column on mobile.

**RESULT:** one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
