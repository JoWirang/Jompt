# PROMPT 15 — Cinder Press Systems (Portfolio personal)
# Source: CSS Design Awards — Public Awards UI 7.17 / UX 7.08 / INN 7.24, Vote Closed
# Live: https://cinderpresssystems.example
# CSS Design Awards: https://cinderpresssystems.example
# Type: Portfolio personal. "A portfolio that is all me, this is the first portfolio website I have done that I can say truly feels like my own!"
# Note: no hex codes or font names are published on the gallery page or in the live site — colours and type are described, never invented.
# OBSERVATION: live browser observation 22 Nov 2026 20:41–20:42 WIB, desktop 1920px, scroll top to bottom. This file was rewritten from that observation; the old text-fetch audit was wrong about the hero and the page structure (see §2).

Data sources: CSS Design Awards gallery page (about text, public-award scores, jury scores — fetched 22 Nov 2026)
and the live site https://cinderpresssystems.example observed in a real browser 22 Nov 2026 20:41–20:42 WIB
(browser title: "Cinder Press Systems | Cinder Press Systems"; viewport 1920px; nothing failed to load, nothing broken).
Note: the designer, Cinder Press Systems Brouwer, has since moved his portfolio to dylanbrouwer.design (Codrops spotlight, Jan 2026),
but cinderpresssystems.example still serves this portfolio as observed on 22 Nov 2026; the audit below describes what the live site shows today.
No hex codes or font names were published in either source, so all colour and type descriptions below are descriptive only.
MENU was not opened during observation, so the menu contents and any pages behind it are not verified.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)
### 1. VISUAL DESIGN AUDIT
- Almost entirely monochrome: very light grey / off-white backgrounds in the hero and footer, pure black background for the intro/manifesto section, black text and circles, white text on black. The only colour comes from the portfolio mockup images themselves (Acemend red/white, Kingdom Gym warm brown/sepia, Storyfire red-orange on dark). No other accent colour on the page chrome.
- Minimalist, full-viewport, single-column layout with generous empty space; no card grid, no multi-column content, no visible form.
- Mixed serif/sans contrast is a deliberate feature: hero "BRANDS &" is a high-contrast Didone-style serif in grey, "EXPERIENCES" is a heavy condensed sans-serif in grey.
- No hex published (described, no hex published); no font name published — type is described by character only.
### 2. UI/UX AUDIT
- The page does its job in seconds: giant two-line hero, black manifesto with the memorable voice, then three full-screen project panels, then a giant-ampersand footer. One clear CTA link: "LET'S GET TO WORK".
- CORRECTION vs the old text-fetch audit: the old audit claimed the hero was "Let's make all / Your Dreams / Come True" with a rotating headline. That is wrong. The hero is "BRANDS &" / "EXPERIENCES" with the subline "*I take your business to the next level". "LET'S MAKE ALL / YOUR DREAMS / COME TRUE" followed by "CRAZY IDEAS" / "BECOME" / "NOT SO CRAZY" is the black manifesto section below the hero, and it is static stacked text, not a rotating headline. The only rotating element is the small service line in the manifesto ("GYM's sites, Membership Sites, eCommerce Stores" — appears to be a rotating/ticker-style phrase; rotation not frame-verified).
- §9 item 1 is now stale: the below-hero content IS verified live — the three portfolio panels are real, named projects with visible mockups. There is no about section and no contact form on the homepage; the only contact path is the "LET'S GET TO WORK" link and the social icons in the footer. §9 itself is left unchanged pending Jo's decision on the review.
- The "rotating headline" mentioned in ROBUSTNESS refers to the rotating service line, not a rotating headline — the old audit misread the manifesto as rotating (see §11 G).
- Weakness: MENU was not opened, so the menu contents and any pages behind it are unverified; the "LET'S GET TO WORK" link target was not clicked and is unverified.
### 3. LAYOUT & STRUCTURE AUDIT (top to bottom, real copy verbatim)
- Page title: "Cinder Press Systems | Cinder Press Systems"
- Sticky header (present throughout): top left "Cinder Press Systems new site on it's way" — Cinder Press Systems in bold italic, the rest in small light italic (original typo "on it's way" with apostrophe, preserved verbatim, not fixed); top right "MENU" in bold italic capitals. MENU was not opened.
- Hero (light grey background): giant two-line headline "BRANDS &" / "EXPERIENCES"; subline "*I take your business to the next level". Bottom right: a large thin black down-arrow (link "Scroll Down Arrow"). Bottom right corner also shows an "Awwwards logo Honors" badge. A small black vertical tab sticks out from the left edge reading "W." at top and "Honors" vertically below it (the Awwwards Honors badge).
- Intro / manifesto (black background): huge white headline "LET'S MAKE ALL" / "YOUR DREAMS" / "COME TRUE", followed by "CRAZY IDEAS" / "BECOME" / "NOT SO CRAZY". Below it, smaller white text: "Let's get you online or revamp your online presence. GYM's sites, Membership Sites, eCommerce Stores" (this line appears to be a rotating/ticker-style phrase). Note: the earlier text fetch gave this line with the ending "Product Sites, etc..." — that ending was NOT seen in the browser observation, so it is not confirmed here. Bottom right: link "LET'S GET TO WORK".
- Portfolio — three full-screen panels, each a link with a numbered label and a down-arrow:
  1. "1 / 3 ACEMEND PAINTING & DECORATING" — giant headline "ACEMEND" with subhead "PAINTING & DECORATING"; tilted browser mockups of the Acemend website (white/red design, "We Paint Your Ideas Into Reality", service tiles for Exterior/Interior/Commercial Painting) and a white circle with a black circular cursor/button in the centre.
  2. "2 / 3 KINGDOM GYM" — headline "KINGDOM" / "GYM"; tilted mockups of the Kingdom Gym site in a dark, warm brown/sepia palette with "KINGDOM" branding, pricing/plan cards and a photo of a gym interior.
  3. "3 / 3 STORYFIRE APP" — headline "STORYFIRE" / "APP"; tilted dark phone/app mockups with red-orange accents, a video/story UI, a "Watch" screen and a "Create Challenge" screen.
- Footer (light grey, same as hero): giant text "WEBSITE" / "&" (the "&" is oversized, filling most of the footer height) / "BRAND DESIGN". Bottom left: three small black social icons (X, Instagram, LinkedIn). Bottom right: "©2024 cinderpresssystems.example, all rights reserved" plus links "terms & conditions" and "privacy policy". Scrolling past the footer does nothing — it is the bottom of the page.
- Dated detail, not a defect: the footer copyright reads "©2024" although the visit date is November 2026.
### 4. COMPONENT AUDIT
- Sticky header with tagline "Cinder Press Systems new site on it's way" (typo verbatim) and "MENU" button (contents unverified — not opened).
- Hero with two-line giant headline, subline, large thin black down-arrow link, Awwwards Honors badge (bottom right) plus vertical black "W." / "Honors" tab on the left edge.
- Black manifesto block with stacked giant headlines, rotating-style service line, "LET'S GET TO WORK" link.
- Three full-screen portfolio panels, each a link: numbered label ("n / 3"), giant project name, tilted device/browser mockups, central white circle with black circular cursor/button, down-arrow.
- Footer with giant oversized "&", social icons (X, Instagram, LinkedIn), copyright "©2024 cinderpresssystems.example, all rights reserved", links "terms & conditions" and "privacy policy".
- Custom circular cursor dot that follows the mouse (visible over the hero and over portfolio panels, where it becomes a larger circle).
- No form, no card grid, no multi-column content anywhere on the homepage.
### 5. RESPONSIVE DESIGN AUDIT
- Responsive behaviour was checked at one desktop size only (1920px) — not verified at tablet or mobile widths.
- The stacked giant headline should reflow well, but the full-screen portfolio panels, the rising-circle scroll animation, and the giant footer "&" on small screens were not verified.
- Giant display type needs sensible line breaks and scaling on narrow screens.
### 6. DESIGN QUALITY & PROFESSIONALISM
- Solid, personable, mid-range scores. Public Awards: UI 7.17, UX 7.08, Innovation 7.24 (20/20 votes, Vote Closed).
- Jury scores cluster at 7–8 (Francesco Provenzano 8; Michael V. Bloom 8; Flávio Silva 7.63; Hely Lopes, Bivish Balan 7.5).
- The voice is the strength — confident, direct, and clearly the designer's own ("CRAZY IDEAS BECOME NOT SO CRAZY").
- The monochrome discipline plus the scroll-circle inversion is more distinctive than the scores suggest; the page is minimal but complete.
### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- The page loaded on the first attempt; all images eventually decoded (a couple were still loading in the very first screenshot and completed immediately after). No missing images, no error messages, no overlapping or clipped text, no horizontal overflow.
- The rising-circle scroll animation inverts headline text (text turns grey where the circle overlaps it) — contrast must stay readable during the overlap; the animation should pause under reduced-motion.
- The rotating-style service line needs care — screen readers should get the static line, and the rotation must pause under reduced-motion.
- No alt text or focus states were verified in the browser observation.
### 8. COMPETITIVE DESIGN ANALYSIS
- Versus other freelance designer portfolios, Cinder Press Systems wins on voice: "CRAZY IDEAS BECOME NOT SO CRAZY" is more memorable than the usual "I design beautiful websites".
- Versus top-tier portfolios it is simpler — one hero idea, one manifesto, three projects, no case-study depth on the homepage — but the monochrome discipline and the scroll-circle inversion give it a distinct signature.
- Its niche list (GYM's sites, Membership Sites, eCommerce Stores) targets small-business clients clearly.
### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Below-hero content not verifiable in text fetch (location: work grid, about, contact) — impact: portfolio proof and contact path unverified; priority High; recommendation: ensure work and contact sections render as real HTML text, not images or canvas.
2. Rotating headline may confuse assistive tech (location: hero) — impact: screen readers may read rotating fragments; priority Medium; recommendation: expose one static headline to screen readers and pause rotation on reduced-motion.
3. Service list buried in hero body copy (location: hero) — impact: the offer reads as an afterthought; priority Low; recommendation: give services their own scannable section with four cards.
4. Mobile behaviour unverified (location: whole page) — impact: giant stacked type may overflow or dominate; priority Medium; recommendation: verify headline scaling and CTA position on phones.
### 10. IMPROVEMENT RECOMMENDATIONS
- Keep the rotating headline and single CTA.
- Add a scannable four-card services section (GYM's sites, Membership Sites, eCommerce Stores, Product Sites).
- Make the work grid and contact real HTML.
- Fix the headline for screen readers and reduced-motion.
- Verify mobile type scale.
### 11. FINAL DESIGN AUDIT REPORT
A. Overall: a confident personal portfolio with a memorable voice; the full homepage is now verified live in the browser (hero corrected, three real projects, footer verified).
B. Visual: monochrome discipline — very light grey hero/footer, pure black manifesto, colour only inside the project mockups.
C. UI/UX: hero converts in seconds; manifesto voice is the signature; three full-screen projects give real proof; menu contents and the "LET'S GET TO WORK" target remain unverified.
D. Layout: sticky header (tagline + MENU) → hero "BRANDS & / EXPERIENCES" → black manifesto → three full-screen portfolio panels (ACEMEND / KINGDOM GYM / STORYFIRE APP) → footer with giant "&".
E. Components: sticky header, hero with down-arrow and Honors badge, black manifesto, three portfolio panels with tilted mockups and central circle, giant-"&" footer, custom circular cursor.
F. Responsive: not verified beyond one desktop size (1920px).
G. Issues: §9 item 1 now stale (below-hero content verified live — three real projects; no about section or contact form exists on the homepage); the "rotating headline" in §9 item 2 and ROBUSTNESS is a misreading — the rotating element is the small service line in the manifesto, the manifesto headline itself is static; "Product Sites, etc..." from the old text fetch was not seen in the browser; MENU contents unverified (not opened); footer copyright "©2024" is dated (visit Nov 2026); mobile unverified.
H. Roadmap: open and verify the MENU contents and the "LET'S GET TO WORK" target → services section → headline/service-line accessibility → mobile check.
I. Design system: giant display type (Didone-style serif + heavy condensed sans in the hero, huge heavy uppercase sans in the manifesto), monochrome light-grey/black base, colour only from project imagery, single CTA link, minimal chrome, custom circular cursor.
J. Final recommendation: rebuild the observed page faithfully — correct hero, black manifesto, three real projects, giant-"&" footer — and keep the scroll-circle inversion as the signature interaction.
Scores 1-10: Visual Quality 8, UI Consistency 7, UX Quality 7, Typography 8, Layout 8, Accessibility 6, Responsive Design 6 (not verified), Overall Professionalism 7.

---
## GENERATION PROMPT — REBUILD THIS WEBSITE
Rebuild the Cinder Press Systems as a single-page personal portfolio (HTML + CSS + JS).
COLOURS: almost entirely monochrome — very light grey / off-white backgrounds for the hero and footer, pure black background for the manifesto section, black text and circles, white text on black; the only colour comes from the portfolio mockup images themselves (Acemend red/white, Kingdom Gym warm brown/sepia, Storyfire red-orange on dark); described, no hex published — use near-black, white, and very light grey, no invented accent colour.
TYPOGRAPHY: enormous bold display type dominates — high-contrast Didone-style serif for "BRANDS &", heavy condensed sans-serif for "EXPERIENCES", huge tight heavy uppercase sans-serif in white for the manifesto headlines, small light plain sans-serif for body and the subline; small bold italic capitals for "MENU" and the footer links; no font name published, describe the character only, never invent a font name.
LAYOUT (top to bottom, real copy verbatim): sticky header with "Cinder Press Systems new site on it's way" (original typo "on it's way" preserved verbatim) top left and "MENU" top right; hero on a light grey background with the giant two-line headline "BRANDS &" / "EXPERIENCES" and the subline "*I take your business to the next level", a large thin black down-arrow link bottom right, an Awwwards Honors badge bottom right and a small black vertical tab on the left edge reading "W." with "Honors" vertically below it; black manifesto section with the huge white headlines "LET'S MAKE ALL" / "YOUR DREAMS" / "COME TRUE" followed by "CRAZY IDEAS" / "BECOME" / "NOT SO CRAZY", the smaller white line "Let's get you online or revamp your online presence. GYM's sites, Membership Sites, eCommerce Stores", and the link "LET'S GET TO WORK" bottom right; three full-screen portfolio panels, each a link with a numbered label and a down-arrow — "1 / 3 ACEMEND PAINTING & DECORATING" with the giant headline "ACEMEND" and subhead "PAINTING & DECORATING", tilted browser mockups of the Acemend website (white/red design, "We Paint Your Ideas Into Reality", service tiles for Exterior/Interior/Commercial Painting) and a white circle with a black circular cursor/button in the centre; "2 / 3 KINGDOM GYM" with the headline "KINGDOM" / "GYM", tilted mockups of the Kingdom Gym site in a dark warm brown/sepia palette with "KINGDOM" branding, pricing/plan cards and a photo of a gym interior; "3 / 3 STORYFIRE APP" with the headline "STORYFIRE" / "APP", tilted dark phone/app mockups with red-orange accents, a video/story UI, a "Watch" screen and a "Create Challenge" screen; footer on a light grey background with the giant text "WEBSITE" / "&" (the "&" oversized, filling most of the footer height) / "BRAND DESIGN", three small black social icons bottom left (X, Instagram, LinkedIn), and bottom right "©2024 cinderpresssystems.example, all rights reserved" plus the links "terms & conditions" and "privacy policy".
ANIMATIONS & INTERACTIONS (required): no video and no autoplay media; a large black circle rises and grows through the hero into the black section as you scroll, inverting the headline (text turns grey where the circle overlaps it, with two thin white horizontal rules crossing the headline lines), and a matching light-grey circle rises through the black section; portfolio panels transition/slide in as they enter view, with the tilted mockups parallaxing slightly; a small custom circular cursor dot follows the mouse and grows larger over the hero and portfolio panels; the service line in the manifesto appears to rotate/cycle as a ticker-style phrase; the MENU button, "LET'S GET TO WORK" link, portfolio panels, down-arrows, social icons and legal links are all links; smooth scrolling.
ROBUSTNESS (required, a fix from the audit): the rotating headline exposes one static headline to screen readers, pauses under reduced-motion, and all work, services, and contact content is real HTML text (never images or canvas-only).
RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
