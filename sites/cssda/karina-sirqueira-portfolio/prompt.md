# PROMPT 16 — Freja Lind North (Portfolio, designer, minimal)
# Source: CSS Design Awards — Public Awards UI 8.25 / UX 8.06 / INN 8.14, Vote Closed
# Live: https://frejalindnorth.example
# CSS Design Awards: https://frejalindnorth.example
# Type: Portfolio, designer, minimal. Maker: Freja Lind North, product designer at Airbnb (ex Globo.com, Work & Co). Gallery scores: UI 8.25, UX 8.06, INN 8.14 (20/20 votes each). Top judge score: Lorenzo Mengolini 9.67.
# Note: no hex codes or font names are published for this site — colours and type are described, never invented.

## AUDIT RESULTS — 11 SECTIONS (performed on this website, 22 Nov 2026)

Data sources: CSS Design Awards gallery page fetched 22 Nov 2026 (about text, public scores, judge scores, three gallery screenshots) and the live site https://frejalindnorth.example observed in a LIVE BROWSER 22 Nov 2026 21:15–21:19 WIB, viewport 1919×998. The live-browser observation supersedes the earlier text fetch and the published third-party analysis (step1.dev) wherever they differ. The gallery's own about text, in full: "Minimal and objective. Just a simple way to learn about me as a designer and experience some of my most recent projects."

### 1. VISUAL DESIGN AUDIT
- Colours (described, no hex published): a stark white background dominates the whole page. Text and large shapes are black. The artwork is carried by six saturated flat colours — bright leaf green, bright primary yellow, hot pink / coral red, pale light grey, deep navy blue, and pale sky blue — plus black. No gradient, no shadow, no photography anywhere on the page.
- Typography: no font name published. The ONLY text element on the page is the name "Freja Lind North", set in a tall, narrow, condensed sans-serif, all capitals, black, underlined, small (about 14–16 px), medium-to-bold weight, tight spacing. No serif or mono type is visible, and there is no other type to compare it with.
- Visual character: radically minimal and objective — the gallery's own words. The home page is a single abstract artwork on a huge white field; there is no hero, no headline, no body copy, no grid of cards. The mood is gallery-like: the work speaks, the chrome disappears.
- Imagery: no photographs and no visible logos. Seven flat colour shapes make up the artwork, one per project link; each shape wraps an SVG (e.g. Freshdirect.svg, Mailchimp.svg) in the page structure. A visitor cannot tell from the screen alone which colour shape belongs to which project — the project names are NOT visible as text.

### 2. UI/UX AUDIT
- Navigation: there is NO navigation of any kind — no top nav, no menu, no header bar, no footer, no search, no buttons. The seven colour shapes of the artwork are themselves the links: each is an `<a>` tag wrapping an SVG, leading to a project page. The name "Freja Lind North" is itself a link to the home page (/). The whole interface is one artwork plus one name link.
- User flow: land → watch the artwork morph → pick a colour shape (without knowing which project it is from the screen alone) → project page. One decision, no scrolling — the page does not scroll at all.
- What did not render / was not verified: no project-page content was opened (no project link was clicked during observation); no "About"/contact route exists on the home page; hover states were tested and produced no visible change (see §4 and §8). The exact mapping of colour shape to project can only be read from the page structure (link order), not from the rendered screen.
- Conflicts with the earlier text audit, corrected here: the earlier audit described a "bento grid of rounded geometric cards" with client logos visible in the cards. The live browser shows NO grid and NO cards — the artwork is a single continuously morphing SVG composition of interlocking shapes, and no client logo or project name is visible as text. The third-party "bento-grid" reading (step1.dev) is wrong. §9 items 2 and 4 (role line, footer/contact) and the ROBUSTNESS grid-reflow requirement now contradict the observed site; they are NOT edited here — the contradiction is recorded in §11 G pending Jo's decision on ROBUSTNESS.

### 3. LAYOUT & STRUCTURE AUDIT (top to bottom, home page)
The home page is a SINGLE non-scrolling viewport. There is no section order — scrolling down two pages and pressing End moved nothing, and there is no content below the fold. The page contains exactly two things:
1. Central artwork: one abstract composition, roughly centred on screen (about x 480–1440, y 200–800 in the opening composition), surrounded by very large white margins. It is made of seven interlocking flat colour shapes (one per project link), overlapping in places. The composition morphs slowly and continuously through at least four states (see §8): (a) an interlocking mosaic of quarter-circles, a full yellow circle, and D-shapes forming a roughly square block; (b) separated flat rectangles in a grid; (c) tiered rounded vertical pills/bars of different heights; (d) stacked circles of very different sizes (small green and grey circles, large yellow, pink, and black circles, a blue circle with a small light-blue circle). It then returns to the mosaic/circle state and keeps cycling.
2. Name link: "Freja Lind North" — underlined, black, small — sitting alone at the bottom-right, just below the artwork. It is the ONLY text visible on the entire page. It links to the home page itself (/).
- Project links (link/alt text in the page structure ONLY — not visible as text on screen), in order, each linking to its project page: Freshdirect (/freshdirect), Mailchimp (/mailchimp), MTA (/mta), Airbnb (/airbnb), WWC (/wwc), Gainbridge (/gainbridge), Vista (/vista).
- What is NOT on the page: no nav bar, no hero headline, no subheading, no body copy, no section cards or grids, no about block, no contact info, no footer, no form, no cookie banner. This absence is the design as rendered, not a load error that could be verified — no error page, 404, or clearly failed load appeared, and all seven colour shapes were present in the settled compositions.
- Project pages (not observed): each shape links to a project case study. Known work from the designer's own interviews, consistent with the client list: the MTA Live Subway Map (with Felipe Memoria at Work & Co), a real-time digital map for New York transit, and product design at Airbnb. These project details were not captured from the live site and are not presented as on-page copy.

### 4. COMPONENT AUDIT
- Morphing SVG artwork (the signature component and the entire interface): seven interlocking flat colour shapes, each a whole link wrapping an SVG. No cards, no rounded-corner grid, no visible logos, no visible labels. Consistency is total — one artwork, one type style, one interaction — but it is also the site's whole vocabulary, so any inconsistency would be immediately visible.
- Name link: the sole typographic element — condensed uppercase sans-serif, underlined, bottom-right. No other text component exists.
- Hover behaviour (observed): hovering the yellow circle and hovering the "Freja Lind North" link produced NO label, tooltip, colour change, or visible cursor change; hovering project shapes via the page elements was reported "covered", consistent with stacked SVG layers. No link was clicked.
- Cautions recorded, not treated as defects: (i) during morph transitions a shape can shrink to a thin sliver or disappear briefly (the green shape is absent in some transition views, then returns) — this appears to be part of the animation, not a missing file; (ii) the browser image check sometimes flagged one image as "loading or decoding failed" in some views (position/size varied), while the shapes were visible on screen — no image could be confirmed as actually missing from the rendered page.

### 5. RESPONSIVE DESIGN AUDIT
- Not verified. Only one desktop viewport was observed on 22 Nov 2026 (1919×998); no mobile or tablet viewport was checked. The single morphing artwork is the component most at risk on narrow screens (scale, crop, tap-target size), and that behaviour was not observed.

### 6. DESIGN QUALITY & PROFESSIONALISM
- Very high for its stated goal. Public scores UI 8.25 / UX 8.06 / INN 8.14 with full 20/20 votes, and the top judge scored 9.67. The restraint is the achievement: a portfolio that trusts seven client names — hidden inside an abstract morphing artwork — to do all the talking, executed with precise geometry. It is a designer's portfolio about design confidence, and the jury rewarded exactly that. The browser observation makes the concept even more extreme than the earlier audit described: there is not even a visible project list, only colour shapes and a name.

### 7. PERFORMANCE & ACCESSIBILITY CONSIDERATIONS
- Performance: a near-textless page of SVG shapes should be extremely light; no load time or Lighthouse score was measured, so no performance number is claimed. The page loaded after a brief blank white screen on reload.
- Accessibility: risks, not verified as failures — the project links are image/SVG-led with NO visible text label, so a visitor (and a screen reader) depends entirely on link text/alt text that was only confirmed in the page structure, not on screen; colour-only distinction between the seven shapes would fail for colour-blind users if no label exists; keyboard focus order across a non-standard morphing artwork was not verified. No "skip to content" link was observed. The name link is small (about 14–16 px) and underlined.

### 8. COMPETITIVE DESIGN ANALYSIS
- Against typical designer portfolios (hero portrait + project list + about + contact), this site wins on memorability and speed: one screen, seven names, zero scrolling. Against the same pattern it loses on storytelling — a recruiter learns nothing about process, role, or results without clicking every shape, and cannot even tell which shape is which project without clicking. Its closest peers are other bento/abstract portfolios; this one is distinguished by the extreme textlessness (one name link, nothing else) and the calibre of the client list (Airbnb, MTA, Mailchimp).

### 9. IDENTIFY ALL DESIGN PROBLEMS
1. Bento cards (SVG logos only). Impact: a visitor using a screen reader, or with images/SVG disabled, gets no project information at all. Priority: High. Recommendation: give every card an accessible name and a visible text label on focus/hover, without changing the clean look.
2. Home page (no intro copy). Impact: first-time visitors get no role, location, or availability — only a name and logos. Priority: Medium. Recommendation: add one short line under the name (role + current employer), keeping the minimal character.
3. Bento grid on mobile. Impact: unverified reflow; varied card sizes can collapse into a confusing order on narrow screens. Priority: Medium. Recommendation: verify at 390 px and lock a deliberate 1–2 column stacking order.
4. Footer / contact. Impact: no contact route was verified on the home page, so an interested recruiter must hunt for it. Priority: Medium. Recommendation: add one discreet contact link (email or LinkedIn) in a corner, only if the real link exists — do not invent an address.
5. Project pages. Impact: content, depth, and consistency of the case studies could not be verified from the live text fetch. Priority: Low. Recommendation: audit one project page before treating the rebuild as complete.

### 10. IMPROVEMENT RECOMMENDATIONS
- Add accessible names and hover/focus labels to all seven cards. Add one line of role copy under the name. Verify the mobile stacking order of the bento grid at 390 px. Add a single discreet contact link. Keep everything else exactly as is — the restraint is the design.

### 11. FINAL DESIGN AUDIT REPORT
- A. Overall: a strikingly minimal single-viewport portfolio — one morphing abstract artwork plus one name link; the concept is fully realised on one screen, but textlessness costs it context and accessibility. Live-browser verified 22 Nov 2026.
- B. Visual: white field, seven interlocking flat colour shapes (leaf green, primary yellow, hot pink/coral, pale grey, deep navy, pale sky blue, black), one small underlined condensed uppercase name — described, no hex published.
- C. UI/UX: the artwork itself is the navigation; one decision, no scroll; hover produces no visible change (observed); project pages not opened.
- D. Layout: single non-scrolling viewport — central morphing artwork → name link bottom-right. No nav, no hero, no footer.
- E. Components: one morphing SVG artwork (seven linked shapes), one name link; total consistency.
- F. Responsive: not verified (see §5).
- G. Issues: imageless project links with no visible labels (High), no role copy (Medium), unverified mobile behaviour (Medium), no verified contact route (Medium), unverified project pages (Low). STALE/CONFLICTING after browser observation (not edited, pending Jo's ROBUSTNESS decision): §9 item 1, §9 item 3, and the ROBUSTNESS grid-reflow requirement describe "cards" and a "bento grid" — the live site has no cards and no grid, only a morphing SVG artwork; §9 item 2 (add a role line) and §9 item 4 (add a footer/contact link) propose adding elements the observed site deliberately does not have.
- H. Roadmap: (1) accessible names for the seven shape links, (2) decide on the role line and contact route per Jo's ROBUSTNESS decision, (3) verify mobile behaviour at 390 px, (4) audit a project page.
- I. Design system: white background, black underlined condensed uppercase name type (small, bottom-right), seven interlocking flat colour shapes in a morphing SVG — no published hex or font names.
- J. Final recommendation: rebuild as a faithful single-screen morphing-artwork portfolio; do not add sections, copy blocks, nav, hero, or footer beyond the description.
- Scores (auditor's own, 1–10): Visual Quality 9, UI Consistency 9, UX Quality 7, Typography 8, Layout 8, Accessibility 5 (unverified labels — scored low because the accessible names were not confirmed on screen, not because failure is proven), Responsive Design 5 (unverified), Overall Professionalism 9.

---

## GENERATION PROMPT — REBUILD THIS WEBSITE
You are a Senior UI/UX Designer and front-end developer. Rebuild the "Freja Lind North" website exactly as described below.

COLOURS: Stark white background; black text and black shapes; colour appears only inside the central artwork as seven interlocking flat colour shapes — bright leaf green, bright primary yellow, hot pink / coral red, pale light grey, deep navy blue, pale sky blue — described, no hex published for the original, so choose a tasteful flat palette and keep it consistent. No other colours, no gradients, no shadows, no photography.

TYPOGRAPHY: No font name is published for this site — do not invent one. Use a tall, narrow, condensed uppercase sans-serif for the single text element, the name "Freja Lind North", set SMALL (about 14–16 px), underlined, black, bottom-right. There is no other text on the page.

LAYOUT (top → bottom):
The home page is a SINGLE non-scrolling viewport. There is no section order, no nav, no hero, no footer.
1. Central artwork: one abstract composition, roughly centred on screen, surrounded by very large white margins, made of seven interlocking flat colour shapes (one per project link), overlapping in places. Each shape is a whole link wrapping an SVG, in this order: Freshdirect (/freshdirect), Mailchimp (/mailchimp), MTA (/mta), Airbnb (/airbnb), WWC (/wwc), Gainbridge (/gainbridge), Vista (/vista). The project names are link/alt text ONLY — they must NOT appear as visible text on the page, and no client logo may be shown as visible text or a labelled card.
2. Name link: "Freja Lind North", underlined, black, small, sitting alone at the bottom-right, just below the artwork, linking to the home page itself (/). It is the ONLY visible text on the page.
3. Nothing else: no nav bar, no hero headline, no subheading, no body copy, no cards or grids, no about block, no contact info, no footer, no form, no cookie banner.

ANIMATIONS & INTERACTIONS (required): the central artwork is a slow, continuous morphing SVG animation cycling through at least four states, each lasting about 10–15 seconds: (a) an interlocking mosaic of quarter-circles, a full yellow circle, and D-shapes forming a roughly square block; (b) separated flat rectangles in a grid; (c) tiered rounded vertical pills/bars of different heights; (d) stacked circles of very different sizes (small green and grey circles, large yellow, pink, and black circles, a blue circle with a small light-blue circle) — then back to the mosaic/circle state, looping forever. During transitions a shape may shrink to a thin sliver or briefly disappear and return; that is part of the animation. Hovering a shape or the name link produces NO visible label, tooltip, colour change, or cursor change. No video, no audio. All motion must respect `prefers-reduced-motion`.

ROBUSTNESS (required, a fix from the audit): every card MUST carry a real accessible name and a visible text label on hover/focus (client name + "View project") so the page is fully usable with images disabled and by screen readers. The grid MUST reflow to a deliberate single-column stack at 390 px width with tap targets at least 48 px tall, and the page must read completely with JavaScript disabled.

RESULT: one single-page site (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
