# PROMPT 01 — Type & Grid Digital (Digital creative & brand agency)
# Source: Lapa Ninja — Published 2025-03-25 (Lapa Inspiration #13)
# Live: https://typegriddigital.example
# Lapa Ninja: https://typegriddigital.example
# Type: Agency — digital creative & brand agency. Trusted by Audible, Red Bull & other enterprise-scale organisations. Built on Next.js with Contentful CMS (per public tech-stack listings); Webflow development offered as a service. Based in Marquette, Michigan, USA. No gallery score is published on the Lapa Ninja page.
# Note: no hex codes or font names are published on the gallery page or in the live text fetch — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: Lapa Ninja gallery page (opened live, 22 Nov 2026 — description and publish date only; the gallery screenshot itself is an image and its colours could not be read from text); live site https://typegriddigital.example (opened live, text fetch, 22 Nov 2026 — homepage copy, case-study list and CTA verified); web search results for the agency's service pages and public profiles (used only for service names and company background, not for colours or type). No hex colour code and no font name is published anywhere in these sources.

### 1. VISUAL DESIGN AUDIT
- Colours: described, no hex published. The live text fetch does not expose the palette, and the gallery page publishes no colour values. The site is image-led: large full-bleed case-study photography carries the colour, against a clean, light, neutral page background with dark text. The rebuild should use a light neutral background, near-black text, one restrained accent for links/CTAs, and let the case-study images supply the colour — do not invent a brand palette.
- Typography: described, no font name published. Headlines are large, bold, confident sans-serif display type ("Creative that converts"); supporting copy is a regular-weight sans-serif. The hierarchy is deliberately simple: one huge hero headline, medium section titles, small uppercase-style service tags under each case study. No serif, no decorative display face is visible in the fetched copy.
- Visual character: confident, commercial, proof-first. The agency sells results, not decoration: the hero makes a single claim, then the page immediately shows the work, then a hard number (99% conversion increase). The mood is polished and corporate-friendly rather than experimental — this is an agency site aimed at enterprise marketing and product teams.

### 2. UI/UX AUDIT
- Navigation: the text fetch of the homepage did not expose the header navigation labels, so the nav items are not verified from the live DOM. The agency's service pages (found via search) confirm the service structure: Strategy, Branding, Creative, plus AI strategy — a rebuild may use a minimal top bar with the wordmark left, links (Work, Services, About, Contact) and a contact CTA, but this is a reconstruction, not a verified copy of the live nav.
- User flow: hero claim → browse featured case studies → proof statistic → CTA ("See the results"). One clear path, no branching, no pricing, no form on the homepage above the fold.
- Honest note: the live fetch returned the homepage's text content but no navigation labels, footer content, hero imagery description, or styling. Anything about the header, footer, or exact hero treatment beyond the headline copy is not verified and is marked as reconstruction in the generation prompt.

### 3. LAYOUT & STRUCTURE AUDIT — section per section top to bottom, with original copy verbatim
1. Hero: headline "Creative that converts" with the supporting line "A digital creative and brand agency where creative meets conversions." (The gallery description adds: "A digital creative and brand agency trusted by Audible, Redbull, & other enterprise scale organizations to deliver creative that converts.")
2. Featured case studies — heading "Featured case studies", a grid of seven project cards, each with a large image and a list of service tags:
   - "Verint" — Branding, Logo Design, UX Design
   - "Clearco" — Brand Evolution, UX Design, UI Design
   - "Lyric" — UI/UX Strategy, Web Design, Webflow Development
   - "Dig Insights" — Creative Direction, Branding, Presentation Decks
   - "Booksy" — Web Design, Webflow Development, UI/UX
   - "Audible Gifting Quiz" — Web Development, 3D Motion, Creative
   - "Lionsgate" — UI/UX Strategy, Design System, Web Design
   - Link: "View all projects"
3. Proof / results band: large figure "99%" with the line "Quest Nutrition achieved a 99% increase in overall conversions."
4. Closing CTA: "Plant your flag. Work with Type & Grid Digital for beautiful work that delivers results." with the button "See the results".
- Footer: not exposed by the live text fetch — not verified.

### 4. COMPONENT AUDIT
- Case-study card: large image + project name + 2–3 service tags. Used seven times identically — strong consistency, the core component of the page.
- Statistic band: oversized number + one supporting sentence. Used once, high impact.
- CTA block: short persuasive sentence + single button. Used once at the close.
- Text link "View all projects": the only secondary navigation element on the page.
- Consistency: very high. One card pattern, one headline style, one CTA style. Nothing on the page breaks the system.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only a single desktop-size text fetch was performed; no mobile layout, breakpoints, or touch behaviour were observed. The case-study grid is the obvious risk: seven large image cards must collapse to a single column on mobile without losing the service tags.

### 6. DESIGN QUALITY & PROFESSIONALISM
- Professional, restrained, and commercially sharp. The page does exactly one job — prove the agency with work and a number — and does it without clutter. The weakness is that it is safe: there is no distinctive visual idea beyond the work itself, so the design is only as good as the case-study imagery.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Seven large case-study images (served from Contentful CDN as WebP at 1650px wide) dominate the page weight; lazy-loading below the fold and responsive image sizes are essential.
- The "99%" figure is the key message and must remain real text, not an image, for screen readers.
- Service tags under each card are small text; they need sufficient contrast and size on mobile.
- Alt text is required on every case-study image (the fetched images carry descriptive file names, not alt text — not verified).

### 8. COMPETITIVE DESIGN ANALYSIS
- Compared with other agency sites, Type & Grid Digital is more proof-driven than most: the conversion statistic sits above the fold's second screen rather than buried in a case-study page. Peers often lead with a showreel or manifesto; this site leads with a claim and immediately backs it with work. The trade-off is memorability — without a strong brand device of its own, it reads as a very good template rather than a distinctive identity.

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. No visible differentiation beyond the work itself — the page has no signature visual device; impact: the agency brand is forgettable between visits; priority: Medium; recommendation: add one restrained, repeatable brand motif (e.g. a seagull mark used as a section divider) without changing the layout.
2. Header navigation not surfaced in the fetch and no contact route visible on the homepage — impact: a visitor who wants to talk must scroll to the final CTA; priority: Medium; recommendation: keep a persistent header with a "Start a project" CTA.
3. Seven image-heavy cards with no filtering — impact: long scroll, slow first impression on weak connections; priority: Medium; recommendation: lazy-load images and consider a filter (Branding / Web / Motion).
4. The "99%" claim has no context (timeframe, baseline, source) — impact: a sceptical enterprise buyer may discount it; priority: Low; recommendation: add a small supporting line naming the engagement.
5. Responsive behaviour not verified — impact: unknown mobile experience for the core card grid; priority: Medium; recommendation: verify and fix the single-column card layout before launch.

### 10. IMPROVEMENT RECOMMENDATIONS
- Add a persistent header with the wordmark and a single "Start a project" button.
- Add lazy-loading and responsive image sizes for the seven case-study images.
- Add a one-line context note under the 99% statistic.
- Add a subtle hover state on case-study cards (image scale + arrow) to signal clickability.
- Add client logos (Audible, Red Bull, ESPN, Forbes — named in public profiles) as a quiet trust strip between hero and work.

### 11. FINAL DESIGN AUDIT REPORT
- A. Overall: a clean, proof-first agency homepage. Strongest asset is the case-study grid; weakest is the lack of a distinctive brand device.
- B. Visual: image-led, light neutral background, dark text, large bold sans-serif headlines. Colours described, no hex published.
- C. UI/UX: single linear flow (claim → work → proof → CTA). Navigation not verified from the live fetch.
- D. Layout: hero, seven-card case-study grid, statistic band, closing CTA. Tight and disciplined.
- E. Components: one card pattern used seven times; one statistic; one CTA. Very consistent.
- F. Responsive: not verified.
- G. Issues: no brand motif, no persistent contact route, heavy images, uncontextualised statistic, unverified mobile layout.
- H. Roadmap: (1) verify mobile grid, (2) add persistent header CTA, (3) lazy-load images, (4) add statistic context, (5) add one brand motif.
- I. Design system: light neutral background, near-black text, one accent for links/CTAs, large bold sans-serif display type, small service tags, generous whitespace, image-led cards.
- J. Final recommendation: rebuild as a faithful, restrained agency page — do not decorate it. The work and the number are the design.
- Scores (1–10, own judgement): Visual Quality 7, UI Consistency 9, UX Quality 7, Typography 7, Layout 8, Accessibility 6, Responsive Design not verified, Overall Professionalism 8.

---

## GENERATION PROMPT — REBUILD THIS WEBSITE

You are a Senior UI/UX Designer and front-end developer. Rebuild the "Type & Grid Digital" website exactly as described below.

COLOURS: described, no hex published. Light, clean, neutral page background; near-black text; one restrained accent colour used only for links and the primary CTA button; the colour of the page comes from the large case-study photography, not from coloured panels. Do not invent a brand palette or add extra colours.

TYPOGRAPHY: described, no font name published. Large bold sans-serif display type for the hero headline and section titles; regular-weight sans-serif for body copy; small, quiet sans-serif service tags under each case-study card. Clear, simple hierarchy: one huge headline, medium section headings, small tags. No serif, no decorative fonts.

LAYOUT (top → bottom):
1. Minimal top bar: wordmark "Type & Grid Digital" left; navigation links (Work, Services, About, Contact) and a contact CTA on the right. (Header labels are a reconstruction — the live text fetch did not expose the live nav.)
2. Hero: the headline "Creative that converts" in very large bold type, with the supporting line "A digital creative and brand agency where creative meets conversions." Keep the hero almost empty — headline, one line of copy, generous whitespace.
3. Featured case studies: heading "Featured case studies" above a grid of seven image-led cards, each with a large image, the project name, and its service tags, exactly as follows:
   - "Verint" — Branding, Logo Design, UX Design
   - "Clearco" — Brand Evolution, UX Design, UI Design
   - "Lyric" — UI/UX Strategy, Web Design, Webflow Development
   - "Dig Insights" — Creative Direction, Branding, Presentation Decks
   - "Booksy" — Web Design, Webflow Development, UI/UX
   - "Audible Gifting Quiz" — Web Development, 3D Motion, Creative
   - "Lionsgate" — UI/UX Strategy, Design System, Web Design
   Then the link "View all projects".
4. Proof band: a very large "99%" figure with the line "Quest Nutrition achieved a 99% increase in overall conversions."
5. Closing CTA: "Plant your flag. Work with Type & Grid Digital for beautiful work that delivers results." with a single button "See the results".
6. Simple footer with the wordmark and copyright (reconstruction — footer content was not verified).

ANIMATIONS & INTERACTIONS (required): case-study images fade and rise gently into view on scroll; cards lift slightly with a subtle image scale on hover; the "99%" figure counts up from 0 when it enters the viewport; the hero headline fades in on load. Keep all motion calm and restrained — this is a corporate agency site, not a showpiece.

ROBUSTNESS (required, a fix from the audit): lazy-load every case-study image below the fold and serve responsive image sizes, so the seven-image grid does not block the first paint; keep a persistent header with a visible contact CTA so a visitor never has to scroll to the final section to reach the agency; make the card grid collapse cleanly to a single column on mobile with tags intact.

RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
