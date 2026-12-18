# PROMPT 24 — Studio Vesper Group (Personal / Portfolio)
# Source: One Page Love — Published 20 Oct 2026
# Live: https://studiovespergroup.example
# One Page Love: https://studiovespergroup.example
# Type: Personal / Portfolio (product engineer). Tech published by One Page Love: Next.js, Tailwind CSS, Three.js. Typeface published by One Page Love: Neo Sans. Style: Flat Design, Grid Layout, Minimal, Narrow Layout. Colour: Colorful, Monochrome.
# Note: no hex codes are published for this site — colours are described, never invented. Typeface and tech names above are published by One Page Love and are used exactly as published.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: live site https://studiovespergroup.example fetched 22 Nov 2026 (full text/DOM fetch, 33 lines; the playful alternate view — interactive photographic collage with scattered images connected by thin pink lines across a subtle grid, each with its own sound — could not be observed from a text fetch, so visual claims about it are taken from the One Page Love gallery description), plus the One Page Love gallery page (description, tech, typeface, categories, styles, colours, Published 20 Oct 2026). The live site rendered and was verified live on 22 Nov 2026.

### 1. VISUAL DESIGN AUDIT
- Colours (described, no hex published): monochrome base with colourful accents — the gallery lists "Colorful" and "Monochrome" together, and the alternate collage view uses thin pink lines across a subtle grid. No hex code is published, so no hex is claimed.
- Typography: typeface published by One Page Love: Neo Sans. A narrow, minimal layout with plain, readable type; the bio reads like a short story, not a résumé. Headings are role titles ("Founder", "Senior Software Engineer", "Senior Frontend Engineer", "Founding Frontend Engineer").
- Visual character: playful, personal, dry-witted — "Desi boy at heart" opens the bio, and the alternate view turns the page into a photographic collage where every image has its own sound. The default view is a narrow, flat, minimal résumé; the alternate view is the personality.
- Imagery: photography in the alternate collage view (scattered images connected by thin pink lines); the default view is text-led with no images visible in the fetched text.

### 2. UI/UX AUDIT
- Navigation: the text fetch does not expose nav labels or the toggle for the alternate view; the gallery describes "its playful alternate view" as the key interaction, so a view switcher exists on the live site but its exact label was not verified in the fetch. No nav labels were invented.
- User flow: read the bio → scan roles in reverse-chronological order (Founder → Senior Software Engineer → Senior Frontend Engineer → Founding Frontend Engineer). The flow is a story, not a funnel; there is no call to action visible in the fetched text.
- What did not render / was not verified: the alternate collage view, its pink connecting lines, its sounds, hover states, and any contact links were not observed from a text fetch. The Biography and Portfolio sections listed on the gallery page were not separately fetched.

### 3. LAYOUT & STRUCTURE AUDIT (top to bottom, home page)
1. Hero / name: "Studio Vesper Group".
2. Bio: "Desi boy at heart. My first brush with scale was growing sugarcane; then somehow I ended up building software for millions of businesses at Payrail. Turns out scale transfers. These days, I lead Bastionbank's frontend team in India, building AI-native banking systems for the world. I also build Resello on the side, where fake tickets can't be listed."
3. Principle line: "I care about how a thing feels more than how it's supposed to be built. *Whatever feels right to the eye* is what ships."
4. Founder — Resello: "Resello started after I saw how difficult it was to trust someone selling a ticket online. We're building a safer way to resell tickets. Sellers prove ownership using a ZK proof, buyers pay through the platform, and payouts are released after the event. It's live on web, iOS, and Android, with 5K+ signups, a 2K-member chat-app community, and $20K+ worth of tickets sold."
5. Senior Software Engineer — Bastionbank: "I lead the frontend payments team at an AI-native banking platform, building account and payment experiences for banks across global markets. My work spans shared systems, web, and mobile products."
6. Senior Frontend Engineer — Payrail: "Joined straight out of college as the youngest full-time engineer and stayed four years, across Capital, Payments and Platform. Built most of Capital's product surface and redesigned onboarding; signup and login conversion rose 33% and 81%. Led frontend for the Merchant Dashboard, including bringing Tapwise's offline payments into a product that had only ever been built for online. In my final role there, I was part of the Dashboard Platform team, improving CI, developer experience, and the shared foundations behind a better merchant experience."
7. Founding Frontend Engineer — healthcare platform: "As the founding frontend engineer, I built the first product surfaces for a healthcare platform serving Australian hospitals: onboarding, authentication, scheduling, and claims. Working from zero meant shaping the frontend foundations as closely as the features themselves."

### 4. COMPONENT AUDIT
- Name heading, bio paragraph, italic principle line, and four role blocks (role title + company context + paragraph). The alternate collage view is the second major component (scattered photos, thin pink lines, subtle grid, per-image sounds). Consistency: strong — one narrow column, one typeface (Neo Sans, published), one voice throughout. The fetched text ends mid-page, so a footer was not verified.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only one desktop-size text/DOM fetch was performed on 22 Nov 2026; no mobile or tablet viewport was checked. The gallery page does show a mobile hero preview image, which indicates a mobile layout exists, but its rendering was not verified.

### 6. DESIGN QUALITY & PROFESSIONALISM
- High. The bio is memorable ("My first brush with scale was growing sugarcane"), the metrics are specific (33% and 81% conversion lifts, 5K+ signups, $20K+ tickets sold), and the dual-view concept (minimal résumé / playful collage) is genuinely original. The page trusts the reader to enjoy the writing.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Performance: a narrow text-led page with a Three.js collage view should be light in default view; actual load time was not measured, so no performance number is claimed.
- Accessibility: risks, not verified as failures — the collage view's per-image sounds must not autoplay and need visible controls; thin pink lines on a subtle grid may be low contrast; the view switcher must be keyboard-reachable and labelled, which was not verified.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against standard engineer portfolios (project grid + skills list), Studio Vesper Group wins on voice and on the dual-view idea — the résumé reads like a person, not a LinkedIn export. Against playful portfolios it is more restrained: the default view is deliberately plain, and the play is opt-in. Weakest relative area: no visible contact route or links in the fetched text, so a recruiter who likes the bio has no next step on the page as fetched.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Location: Contact / next step. Impact: no email, social link, or call to action is visible in the fetched home-page text. Priority: High. Recommendation: add one contact line in the footer (email or social links) — only real links; do not invent an address.
2. Location: Alternate view switcher. Impact: the site's signature interaction (the collage view) was not visible as a labelled control in the fetched text, so a visitor may never find it. Priority: High. Recommendation: make the view toggle a clear, labelled button near the top of the page.
3. Location: Collage sounds. Impact: each collage image "has its own sound" — if sounds autoplay or lack mute controls, the experience becomes hostile. Priority: Medium. Recommendation: sounds play only on user interaction, with a visible mute toggle.
4. Location: Footer. Impact: the fetched text ends after the last role block; no footer was verified, so the page may end abruptly. Priority: Low. Recommendation: add a short footer with name, contact, and the view toggle repeated.
5. Location: Responsive. Impact: unverified at mobile/tablet sizes; the collage view with scattered images and pink lines is the riskiest element on a small screen. Priority: Medium. Recommendation: verify the collage collapses to a scrollable stack at 390 px.
6. Location: Role headings. Impact: company names appear inside paragraphs, not as headings, so scanning roles by employer is harder than it should be. Priority: Low. Recommendation: add the company name to each role heading (Resello, Bastionbank, Payrail).

### 10. IMPROVEMENT RECOMMENDATIONS
- Add one real contact route in the footer.
- Make the alternate-view toggle a clear labelled button at the top.
- Gate all collage sounds behind user interaction with a mute toggle; never autoplay.
- Verify the collage view at 390 px and add a reduced-motion path.
- Add company names to role headings for scannability.

### 11. FINAL DESIGN AUDIT REPORT
- A. Overall: a witty, well-written engineer portfolio with a genuinely original dual view; the writing carries the page, and contact is the gap.
- B. Visual: monochrome base with colourful accents and thin pink lines in the collage view (described, no hex published), narrow minimal layout, Neo Sans typeface (published).
- C. UI/UX: story-first scroll (bio → four roles); the alternate collage view is the signature interaction; no contact route visible in the fetch.
- D. Layout: name → bio → principle line → Founder (Resello) → Senior Software Engineer (Bastionbank) → Senior Frontend Engineer (Payrail) → Founding Frontend Engineer (healthcare platform).
- E. Components: consistent role blocks and one italic principle line; the collage view is the second, playful component.
- F. Responsive: not verified (see §5).
- G. Issues: no contact route (High), hidden view toggle (High), sound autoplay risk (Medium), unverified mobile collage (Medium), missing footer (Low), company names not in headings (Low).
- H. Roadmap: (1) contact footer, (2) labelled view toggle, (3) sound gating + mute, (4) verify mobile, (5) role heading cleanup.
- I. Design system: monochrome with pink accents (no hex published); Neo Sans (published); narrow single column; flat, minimal, grid-based.
- J. Final recommendation: rebuild as a faithful single-page portfolio with both views — the minimal résumé view and the playful collage view — and do not add projects or sections beyond the copy given.
- Scores (auditor's own, 1–10): Visual Quality 8, UI Consistency 8, UX Quality 7, Typography 8, Layout 8, Accessibility 6, Responsive Design 5 (unverified — scored low because it was not checked, not because it is known to fail), Overall Professionalism 8.

---

## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Studio Vesper Group" website exactly as described below.

COLOURS: Monochrome base — black text on a white/light background — with colourful accents in the alternate view, including thin pink lines connecting collage images across a subtle grid. No hex code is published for this site — use black, white, and a soft pink for the lines; do not invent or claim a published hex. No other colours.

TYPOGRAPHY: Typeface published by One Page Love for this site: Neo Sans — use it exactly as published. Plain, readable, minimal type in a narrow column; role titles as headings; one italic line for the principle statement.

LAYOUT (top → bottom) — default résumé view:
1. Name heading: "Studio Vesper Group". Include a clearly labelled toggle button near the top that switches to the alternate collage view.
2. Bio: "Desi boy at heart. My first brush with scale was growing sugarcane; then somehow I ended up building software for millions of businesses at Payrail. Turns out scale transfers. These days, I lead Bastionbank's frontend team in India, building AI-native banking systems for the world. I also build Resello on the side, where fake tickets can't be listed."
3. Principle line (italic): "I care about how a thing feels more than how it's supposed to be built. *Whatever feels right to the eye* is what ships."
4. Role block — Founder, Resello: "Resello started after I saw how difficult it was to trust someone selling a ticket online. We're building a safer way to resell tickets. Sellers prove ownership using a ZK proof, buyers pay through the platform, and payouts are released after the event. It's live on web, iOS, and Android, with 5K+ signups, a 2K-member chat-app community, and $20K+ worth of tickets sold."
5. Role block — Senior Software Engineer, Bastionbank: "I lead the frontend payments team at an AI-native banking platform, building account and payment experiences for banks across global markets. My work spans shared systems, web, and mobile products."
6. Role block — Senior Frontend Engineer, Payrail: "Joined straight out of college as the youngest full-time engineer and stayed four years, across Capital, Payments and Platform. Built most of Capital's product surface and redesigned onboarding; signup and login conversion rose 33% and 81%. Led frontend for the Merchant Dashboard, including bringing Tapwise's offline payments into a product that had only ever been built for online. In my final role there, I was part of the Dashboard Platform team, improving CI, developer experience, and the shared foundations behind a better merchant experience."
7. Role block — Founding Frontend Engineer, healthcare platform: "As the founding frontend engineer, I built the first product surfaces for a healthcare platform serving Australian hospitals: onboarding, authentication, scheduling, and claims. Working from zero meant shaping the frontend foundations as closely as the features themselves."
8. Alternate view (toggled): the same page transforms into an interactive photographic collage — scattered photos connected by thin pink lines across a subtle grid, each photo playing its own short sound when clicked.

ANIMATIONS & INTERACTIONS (required): the view toggle morphs the page between the minimal résumé and the photographic collage with a smooth transition; in collage view, photos drift slightly on hover and pink lines draw themselves in; sections fade in on scroll in résumé view; the toggle button has a clear active state.

ROBUSTNESS (required, a fix from the audit): the résumé view MUST be fully readable with JavaScript disabled — the collage is enhancement only. No sound may autoplay; every collage sound plays only on click, with a visible mute toggle. Add a `prefers-reduced-motion` path that disables drifting and line-drawing animation. Ensure the collage collapses to a clean vertical stack at 390 px width.

RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
