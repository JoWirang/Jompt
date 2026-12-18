# PROMPT 26 — Rivulet Ceramics Digital (Portfolio / Agency)
# Source: Lapa Ninja — Published 2025-01-08 (Lapa Inspiration #11)
# Live: https://rivuletceramicsdigital.example — live URL taken from the gallery page's "Visit Website" link; live fetch on 22 Nov 2026 failed (rate-limited, HTTP 429), so the live site content was NOT verified live
# Lapa Ninja: https://rivuletceramicsdigital.example
# Type: Agency/portfolio. Independent designer — brand and product websites for founders (fintech, e-commerce, Web3); trusted by Y-Combinator founders.
# Note: no hex codes or font names are published by the gallery or the live site — colours and type are described in words, never invented. (Third-party design galleries list their own measured palette and type guesses; those are not the site's published values and are not used here.)

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: Lapa Ninja gallery page for Rivulet Ceramics Digital (opened and read, crawled 22 Nov 2026), Lapa Inspiration #11 roundup (Lapa Review quoted below, read via search), the gallery page's "Visit Website" link to rivuletceramicsdigital.example, and third-party gallery write-ups (Unmatched Style, Step1) read via search for layout and behaviour detail. The live site itself could NOT be opened on 22 Nov 2026 — every fetch attempt returned HTTP 429 (rate-limited). No live DOM or live screenshot was verified. Copy quoted below comes from the gallery page and from search-indexed descriptions of the live site, and is labelled by source.

### 1. VISUAL DESIGN AUDIT
- **Colours (described, no hex published):** a sophisticated palette of vivid warm yellow and grey, on a pale warm off-white field. The yellow is the brand: a bright, sunny, high-energy yellow that fills the hero as a gradient fading into white, with near-black and mid-grey type and details. Lapa's review: "Primarily using a sophisticated palette of yellow and grey, this design is both modern and inviting. The color combination creates a warm yet professional feel."
- **Typography (described, no font name published):** bold, high-impact typography. Huge, heavy, condensed sans-serif display headlines dominate the hero; a clean, neutral sans-serif carries body copy and navigation. The contrast between massive display type and small, clear body text is the core typographic move. No font family is published by the site, so no font name is claimed.
- **Visual character:** high-energy personal-brand showcase — sunny, confident, direct. The yellow-to-white gradient hero, the oversized type and the designer's own portrait/character imagery make it feel like a poster as much as a portfolio. Warm and professional at once, which matches the pitch to founders.

### 2. UI/UX AUDIT
- **Navigation:** a sticky, pill-shaped navigation bar (reported by a third-party gallery; not verified live) with a blurred translucent background, holding the brand and section links. The pill nav is a signature component — it floats over the yellow hero and stays reachable while scrolling.
- **User flow:** hero pitch → proof (trusted by Y-Combinator founders) → selected work / services → about → contact. The first screen does the selling: what he does, who trusts him, and a clear next step.
- **What did not render / was not verified:** the live site itself — hero composition, nav behaviour, project cards, contact form and any motion. The gallery page rendered only the hero copy, a "Visit Website" link and the publish date; a gallery screenshot image exists but its internal text was not extracted.

### 3. LAYOUT & STRUCTURE AUDIT
Section-by-section (gallery copy verbatim; layout detail from third-party gallery descriptions, labelled as such):
1. **Hero** — the site's own words, verbatim from the gallery page: "Create a brand or product website you'll be finally proud of. Trusted by Y-Combinator founders in fintech, e-commerce, and Web3." Set as a massive display headline over a vivid yellow-to-white gradient, with the designer's portrait/character imagery. This is the whole pitch in two sentences: outcome ("finally proud of") + social proof (Y-Combinator founders) + niches (fintech, e-commerce, Web3).
2. **About / story** — the designer's own story, as indexed by a third-party gallery: "Growing up in Ukraine, my journey into design started… on the streets =) As a teen, art and graffiti sparked my visual storytelling passion, architecture degree gave me foundation, and digital design showed new creative depths." (Source: Unmatched Style gallery page; not verified on the live site.)
3. **Selected work / services** — brand and product website work for startups; individual project titles were not published on the gallery page and were not verified live.
4. **Contact** — expected closing call-to-action for founders to enquire; exact wording not verified live.

### 4. COMPONENT AUDIT
- **Sticky pill navigation:** floating, rounded, blurred-background bar — the site's most recognisable UI component.
- **Gradient hero:** vivid yellow fading to white, carrying the huge headline and the designer imagery.
- **Trust line:** "Trusted by Y-Combinator founders in fintech, e-commerce, and Web3" — social proof placed directly under the headline, not buried in a logos strip.
- **Project cards:** present by type; card treatment not verified live.
- **Consistency:** one yellow, one grey family, one display voice — the system is tight. The risk is over-reliance on the yellow: if it appears everywhere it stops being an accent.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only the gallery page was read, at one desktop crawl; no mobile or tablet rendering of the live site was checked. Write "not verified" — do not claim responsive behaviour. (A third-party gallery notes the site is built with Framer, which typically ships responsive layouts, but that is not verification.)

### 6. DESIGN QUALITY & PROFESSIONALISM
- High energy, high polish. Lapa's review praises the clarity: "Content is presented clearly and concisely, with a focus on visual hierarchy. Subtle animations and smooth transitions enhance the user experience." The hero is doing three jobs at once (positioning, proof, personality) without clutter. The main quality question is taste at the edges: a yellow this loud can feel cheap if the typography or spacing slips, and here — by Lapa's account and the galleries' — it does not.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- **Performance:** not measured (live site never loaded). A gradient hero and large display type are cheap; the risk is the portrait/character imagery and any video. Third-party notes say the site is built with Framer; no performance data was verified.
- **Accessibility:** not verified. Specific risks: yellow backgrounds behind white or light-grey text would fail contrast — the design must keep body text near-black on the pale/white areas; the huge display type must remain legible when scaled; the pill nav's blurred background must keep its labels readable over imagery. Motion should respect reduced-motion preferences.

### 8. COMPETITIVE DESIGN ANALYSIS
- Among independent-designer portfolios, Rivulet Ceramics Digital competes on warmth and directness rather than on avant-garde motion. Compared with the monochrome M.Rodzik or the animation-heavy Stas Bondar in the same Lapa roundup, this site is the most commercial: it reads like a landing page for a service, with a headline, proof and a next step, because the audience is founders deciding whether to hire. The yellow is a strong differentiator in a field of black-and-white portfolios — memorable, ownable, and tied to optimism and energy, which suits fintech/Web3 founders.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Live site not verifiable from the gallery alone — location: whole site; impact: Medium; priority: Medium.** Only the hero copy is published on the gallery page. Recommendation: the rebuild must include hero, story, work and contact on one page so it is complete standalone.
2. **Yellow contrast risk — location: hero and any yellow section; impact: Medium; priority: High.** Vivid yellow behind light text would be unreadable. Recommendation: keep all text near-black on yellow and pale areas; never set white or light-grey type on the yellow.
3. **Hero depends on the portrait/character image — location: hero; impact: Low–Medium; priority: Low.** Without the designer's image the gradient + headline could feel empty. Recommendation: in the rebuild, use a strong portrait/character placeholder and keep the headline large enough to carry the hero alone.
4. **Niche claim needs proof — location: hero trust line; impact: Low; priority: Low.** "Trusted by Y-Combinator founders" is a strong claim with no names or logos visible in the published material. Recommendation: keep the line verbatim but add a small row of client/project names beneath it in the rebuild only if they are part of the described layout — do not invent client names.
5. **Responsive behaviour unknown — location: whole site; impact: Medium; priority: Medium.** Recommendation: rebuild mobile-first; the pill nav must collapse cleanly and the huge headline must scale down without breaking words.

### 10. IMPROVEMENT RECOMMENDATIONS
- Keep the yellow-to-white gradient hero and the massive condensed display headline — they are the identity.
- Keep the trust line directly under the headline.
- Keep the sticky pill nav with a blurred background.
- Add a short story section using the Ukraine/graffiti/architecture bio (verbatim as quoted above, attributed to the designer's published story).
- Verify contrast on every yellow surface and test the hero at 390 px width.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** a sunny, commercial, founder-facing portfolio — a landing page that happens to be a portfolio. Clear, warm, professional.
- **B. Visual:** vivid yellow + grey on pale off-white; massive condensed display type vs clean body sans; gradient hero.
- **C. UI/UX:** sticky pill nav, clear hierarchy, subtle animations and smooth transitions (per Lapa); nav and interactions not verified live.
- **D. Layout:** hero pitch → story → work → contact (as rebuilt); project detail not verified on the original.
- **E. Components:** pill nav, gradient hero, trust line, project cards; consistent yellow-led system.
- **F. Responsive:** not verified.
- **G. Issues:** unverifiable live content, yellow contrast risk, hero's reliance on imagery, unproven trust claim.
- **H. Roadmap:** 1) lock yellow/grey/off-white system; 2) build hero + story + work + contact; 3) contrast-check yellow surfaces; 4) verify mobile pill nav and headline scaling.
- **I. Design system:** vivid warm yellow (gradient to white), pale warm off-white field, near-black and mid-grey type, heavy condensed display sans + clean body sans, pill nav with blur, generous spacing.
- **J. Final recommendation:** rebuild as a bold, yellow-led single-page portfolio/landing page for a designer selling brand and product websites to founders. Do not add colours, sections or components beyond the description.
- **Scores (1–10, own judgement from gallery + Lapa review + third-party galleries):** Visual Quality 9, UI Consistency 8, UX Quality 8, Typography 9, Layout 8, Accessibility 6 (not verified, yellow-contrast risk), Responsive Design 5 (not verified), Overall Professionalism 8.

---

## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Rivulet Ceramics Digital" website exactly as described below.

**COLOURS:** described, no hex published. A vivid, warm, sunny yellow as the brand colour, used as a gradient in the hero fading from strong yellow into white; a pale warm off-white as the main page field; near-black for headlines and body text; mid-grey for secondary text and details. The feeling must be modern, warm, inviting and professional — high-energy but not garish. Do not invent additional colours.

**TYPOGRAPHY:** described, no font name published. Huge, heavy, condensed sans-serif for display headlines (the hero headline must dominate the first screen); a clean, neutral sans-serif for body copy, navigation and captions. Hierarchy comes from the dramatic size contrast between the massive display type and the small, clear body text.

**LAYOUT (top → bottom):**
1. **Sticky pill navigation:** a floating, rounded pill-shaped bar with a blurred translucent background that stays at the top while scrolling. Left: "Rivulet Ceramics Digital" wordmark. Right: text links (Work, About, Contact) and a small contact button.
2. **Hero:** vivid yellow-to-white gradient filling the first screen. Massive display headline, verbatim: "Create a brand or product website you'll be finally proud of." Directly beneath it, the trust line, verbatim: "Trusted by Y-Combinator founders in fintech, e-commerce, and Web3." Include a portrait/character image of the designer beside or below the headline (use a neutral placeholder portrait). One clear call-to-action button (e.g. "Start a project" — keep it as a button, no invented pricing).
3. **About / story:** a short personal section with the designer's story, verbatim: "Growing up in Ukraine, my journey into design started… on the streets =) As a teen, art and graffiti sparked my visual storytelling passion, architecture degree gave me foundation, and digital design showed new creative depths."
4. **Selected Work:** a grid of project cards for brand and product websites (fintech, e-commerce, Web3), each with a large image area, a project title and a one-line description. Use clearly placeholder project titles — do not invent real client names.
5. **Services:** a short list — brand websites, product websites, design for fintech, e-commerce and Web3 — presented as simple text rows, not invented packages.
6. **Contact / footer:** a closing call-to-action inviting founders to get in touch, an email link, social links, and a small footer line. Keep it plain and warm.

**ANIMATIONS & INTERACTIONS (required):** subtle animations and smooth transitions throughout (per Lapa's review): gentle fade/slide-in on scroll, smooth hover lifts on project cards, a soft gradient shift in the hero, and the pill nav gaining its blur as the user scrolls. Nothing jarring — the motion should feel smooth and polished.

**ROBUSTNESS (required, a fix from the audit):** keep ALL text near-black on yellow and pale surfaces — never white or light-grey type on the yellow; make the pill nav collapse cleanly on mobile and scale the massive headline down without breaking words; respect reduced-motion preferences.

**RESULT:** one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
