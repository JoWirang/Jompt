# PROMPT 25 — Henrik Solberg Systems (Portfolio)
# Source: the gallery — Published 2025-01-11 (Gallery Inspiration #11)
# Live: https://henriksolbergsystems.example — live URL taken from the gallery page's "Visit Website" link; live fetch on 22 Nov 2026 failed (rate-limited, HTTP 429), so the live site content was NOT verified live
# the gallery: https://henriksolbergsystems.example
# Type: Portfolio. Designer & art director — Henrik (Henrik Solberg Systems), based in Lindau-am-See, Northmere, 10+ years of experience with in-house design teams of brands, studios, startups and cultural institutions.
# Note: no hex codes or font names are published by the gallery or the live site — colours and type are described in words, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: the gallery gallery page for Henrik Solberg Systems (opened and read, crawled 22 Nov 2026), Gallery Inspiration #11 roundup (Gallery Review quoted below, read via search), the gallery page's "Visit Website" link to henriksolbergsystems.example. The live site itself could NOT be opened on 22 Nov 2026 — every fetch attempt returned HTTP 429 (rate-limited). No live DOM, live copy beyond the gallery text, live screenshots, or live navigation were verified. Everything below about the live site's layout is therefore drawn from the gallery page and the gallery's published review, and is labelled as such.

### 1. VISUAL DESIGN AUDIT
- **Colours (described, no hex published):** a restrained, primarily grayscale palette — black, white and greys dominate — with subtle, sparing pops of colour used as accents. The restraint is the point: the monochrome field makes the work itself supply the colour. the gallery's review states it directly: "Clean and modern design primarily using a grayscale palette with subtle pops of color. This restrained color scheme creates a sophisticated and professional feel."
- **Typography (described, no font name published):** clean, modern, professional sans-serif typography. The type is understated and does not compete with the imagery; hierarchy is carried by size and weight rather than by decorative letterforms. No font family is named anywhere in the gallery or in the gallery's review, so no font name is claimed here.
- **Visual character:** Swiss-inflected minimalism that fits the owner — a Lindau-am-See-based designer and art director. Quiet, confident, editorial. The site reads as a curated gallery of work rather than a sales page: generous white (or light-grey) space, large project imagery, short factual captions. The "subtle pops of colour" keep the grayscale from feeling cold or unfinished.

### 2. UI/UX AUDIT
- **Navigation:** not verified live — the live site could not be opened, so the nav structure (menu labels, project index, about/contact routes) is not confirmed. A portfolio of this type normally offers Work / About / Contact; do not assume labels beyond that.
- **User flow (as inferred from the gallery):** land on the portfolio, read the short self-introduction, browse selected work, then contact. The flow is linear and shallow, which suits a hiring/commissioning visitor.
- **What did not render / was not verified:** the entire live site — hero, project grid, case-study pages, footer, contact details, and any motion or hover behaviour. The gallery page itself rendered only the intro copy, a "Visit Website" link, and the publish date.

### 3. LAYOUT & STRUCTURE AUDIT
Section-by-section, from the gallery page and the gallery's review only (live layout not verified):
1. **Intro / hero statement** — the site's own words, quoted verbatim from the gallery page: "My name is Henrik, I live and work in Lindau-am-See, Northmere. I'm a designer and art director with 10+ years of experience working with in-house design teams of brands from various sectors, studios, startups and cultural institutions." This is the site's core positioning: seniority (10+ years), breadth (brands, studios, startups, cultural institutions), and place (Lindau-am-See, Northmere).
2. **Selected work** — a project gallery is the expected core of the page (per the gallery's listing and the portfolio type), but individual project titles, clients and years were not published on the gallery page and were not verified live.
3. **About / contact** — expected but not verified; no email, social links or address were published on the gallery page.

### 4. COMPONENT AUDIT
- **Intro statement block:** the single most important component — a short, first-person bio that does all the positioning work in three sentences.
- **Project cards / gallery grid:** present by type (portfolio), but card layout, image ratios, hover states and caption style were not verified live.
- **Navigation and footer:** not verified live.
- **Consistency:** the grayscale system is consistent by design — one palette, one typographic voice, colour reserved for accents and for the work itself. No inconsistency is visible in the published material; inconsistency cannot be assessed on the unverified live pages.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only the gallery page was read, at one desktop crawl; no mobile or tablet rendering of the live site was checked. Write "not verified" — do not claim responsive behaviour.

### 6. DESIGN QUALITY & PROFESSIONALISM
- High. The restraint is deliberate and well judged: grayscale + small colour accents is a classic senior-designer signal, and the gallery's review ("sophisticated and professional feel") agrees. The copy is confident without boasting — "10+ years", named sectors, no superlatives. The main quality risk is the flip side of restraint: a grayscale portfolio can read as anonymous if the project imagery is weak, so the work itself has to carry the personality.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- **Performance:** not measured (live site never loaded). A grayscale, image-led portfolio is typically light on scripts; the risk is unoptimised large project images. Lazy-loading and responsive image sizes should be assumed necessary, not confirmed present.
- **Accessibility:** not verified. Grey-on-grey text is the specific risk in a grayscale system — body copy and captions must hold enough contrast against their backgrounds, and the "subtle pops of colour" must not be the only way information is conveyed. Alt text for project images and keyboard navigation were not verified.

### 8. COMPETITIVE DESIGN ANALYSIS
- Among senior designer portfolios, the common poles are (a) loud, maximalist, motion-heavy portfolios and (b) quiet, monochrome, editorial ones. Henrik Solberg Systems sits firmly at pole (b), alongside the classic Swiss/Lindau-am-See editorial tradition. That positions him for in-house teams, studios and cultural institutions — clients who read restraint as taste — rather than for clients shopping for spectacle. Compared with the other portfolios in Gallery Inspiration #11 (e.g. the yellow, high-energy Daniel Sun site or the animation-heavy Stas Bondar site), Henrik Solberg Systems is the calmest entry, which is a differentiator in itself.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. **Live site not verifiable from the gallery alone — location: whole site; impact: Medium; priority: Medium.** The gallery page publishes only the intro copy; project titles, clients, years and contact routes are invisible until the live site loads. Recommendation: the rebuild must make the intro, a selected-work grid and a contact route all present on the single page, so the portfolio is complete even without sub-pages.
2. **Grayscale system risks low contrast — location: body copy and captions on grey backgrounds; impact: Medium; priority: Medium.** Recommendation: keep body text near-black on white/light grey and reserve mid-greys for large display type only; check contrast on every caption.
3. **Restraint risks anonymity — location: hero and overall identity; impact: Low–Medium; priority: Low.** The site's personality lives almost entirely in the project images. Recommendation: let one deliberate colour accent recur (e.g. a single accent used for links, the active nav item and one detail per project) so the system has a signature without breaking its calm.
4. **No verified contact path — location: footer/contact; impact: Medium; priority: Medium.** No email or social link was published on the gallery page. Recommendation: include a visible contact block with a real email link and social links in the rebuild, clearly marked as the portfolio's contact route.
5. **Responsive behaviour unknown — location: whole site; impact: Medium; priority: Medium.** Recommendation: rebuild mobile-first with a single-column project stack and a legible intro at small widths; do not assume the original's desktop grid collapses gracefully.

### 10. IMPROVEMENT RECOMMENDATIONS
- Keep the grayscale discipline; add exactly one recurring colour accent and use it only for interaction and emphasis.
- Put the full intro sentence on the page verbatim, followed immediately by a selected-work grid (6–8 projects, large images, title + sector + year captions).
- Add a short "selected clients / sectors" line (brands, studios, startups, cultural institutions) to make the breadth claim concrete.
- Add a contact footer with email and social links.
- Optimise project images (responsive sizes, lazy loading) and verify caption contrast.

### 11. FINAL DESIGN AUDIT REPORT
- **A. Overall:** a quiet, senior, Swiss-editorial portfolio. Its strength is discipline; its weakness is how little of it is verifiable without the live site.
- **B. Visual:** grayscale with subtle colour pops; clean modern sans type; sophisticated, professional feel.
- **C. UI/UX:** simple linear flow (intro → work → contact) is appropriate; nav and interactions not verified live.
- **D. Layout:** intro-led, work-led single page (as rebuilt); project detail not verified on the original.
- **E. Components:** intro statement, project grid, contact block; consistent monochrome system.
- **F. Responsive:** not verified.
- **G. Issues:** unverifiable live content, contrast risk in greys, no published contact path, anonymity risk.
- **H. Roadmap:** 1) lock the grayscale + one-accent system; 2) build the intro + work grid + contact page; 3) verify contrast and mobile layout; 4) optimise images.
- **I. Design system:** grayscale foundation (white, light grey, mid-grey, near-black), one small colour accent, one clean sans family in two weights, generous spacing, large project imagery.
- **J. Final recommendation:** rebuild as a calm, editorial single-page portfolio that lets the intro copy and the work do the talking. Do not add colour, sections or motion beyond the description.
- **Scores (1–10, own judgement from gallery + Gallery review only):** Visual Quality 8, UI Consistency 8, UX Quality 7, Typography 8, Layout 7, Accessibility 6 (not verified, grey-contrast risk), Responsive Design 5 (not verified), Overall Professionalism 8.

---

## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Henrik Solberg Systems" website exactly as described below.

**COLOURS:** described, no hex published. A primarily grayscale palette: white and light grey page background, mid-grey secondary surfaces, near-black text, with subtle, sparing pops of colour used only as small accents (links, active states, one detail per project). The overall feeling must be clean, modern, sophisticated and professional — restrained, not stark. Do not invent additional colours.

**TYPOGRAPHY:** described, no font name published. A clean, modern, neutral sans-serif throughout. Large, confident display type for the name and section headings; regular-weight body copy for the intro and captions; small, muted captions for project metadata. Hierarchy comes from size and weight, not from decorative letterforms.

**LAYOUT (top → bottom):**
1. **Header / navigation:** minimal top bar — "Henrik Solberg Systems" wordmark on the left, quiet text links (Work, About, Contact) on the right. No logo mark, no colour.
2. **Hero / intro:** the site's own words, verbatim, as the opening statement: "My name is Henrik, I live and work in Lindau-am-See, Northmere. I'm a designer and art director with 10+ years of experience working with in-house design teams of brands from various sectors, studios, startups and cultural institutions." Set large, left-aligned, with generous white space around it.
3. **Selected Work:** a clean grid of large project images (use neutral placeholder artwork in grayscale tones), each captioned with a project title, sector and year in small muted type. Six projects.
4. **Sectors line:** a single quiet line noting the breadth of experience: brands, studios, startups and cultural institutions.
5. **About (short):** a brief restatement of the intro — Lindau-am-See-based designer and art director, 10+ years, in-house design teams — no invented biography.
6. **Contact / footer:** a simple contact block ("Let's work together" style heading is NOT on the original — keep it plain: "Contact"), an email link, social links, and a small line "Lindau-am-See, Northmere". Keep it minimal.

**ANIMATIONS & INTERACTIONS (required):** subtle and restrained only — gentle fade/slide-in of project images as they enter the viewport, a soft image scale or opacity shift on hover, smooth scrolling. No parallax, no physics, no loud motion. The calm IS the design.

**ROBUSTNESS (required, a fix from the audit):** guarantee caption and body-text contrast on grey backgrounds (near-black text on light surfaces, never mid-grey body text); make the layout fully responsive with a single-column project stack on mobile; include the contact block on the page so the portfolio is complete without sub-pages.

**RESULT:** one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
