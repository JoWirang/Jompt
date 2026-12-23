---
title: Harborlink Connectivity
sourceUrl: https://www.eseye.com/
siteType: SaaS & Dashboard
author: tole
tags: connectivity, enterprise, platform, landing, technology
---

# Harborlink Connectivity

## Role

You are a senior front-end engineer building a faithful, self-contained replica of a single enterprise connectivity homepage. The fictional company is Harborlink, a provider that helps large organisations keep fleets of connected devices online across many countries and carrier networks, with embedded subscriber profiles that can be provisioned, switched and managed remotely. Build one long marketing page, not a working product: no real accounts, no live device data, no carrier integrations, and no checkout. Every name, person, company, statistic, quotation and price-like figure in your build must be the fictional copy supplied in this specification or clearly equivalent invented copy in the same register. Do not copy real brand names, product names, customer names or body text from anywhere else.

## Goal

The page must persuade a technical decision-maker, within one scroll, that one supplier can provide resilient global device connectivity, local profile choice, centralised fleet management and expert deployment help. The narrative order is fixed: a dark photographic hero with a two-line promise and proof chips; two large product entry cards; a scrolling strip of customer wordmarks on deep navy; a split proof section with a logo grid; a four-stat band; a four-card insights row; a six-card solutions grid on navy; a full-width video panel; testimonials; a free device-assessment call to action; and a pale multi-column footer. The visual impression is corporate but warm: deep indigo-navy fields, white content areas, magenta-pink calls to action, small lime and cyan accents, generous 80px section rhythm, tight negative letter-spacing on large headings, and almost no decorative chrome beyond 8px-radius cards and pill-shaped arrow buttons.

## Rules

- Build a single homepage. Navigation items may open the described mega-menu panels and mobile menu, but they must not navigate to invented sub-pages; use in-page anchors or inert links pointing at `https://harborlink.example/` style placeholder destinations, and `hello@harborlink.example` for any email shown.
- All media are labelled placeholder boxes: a dark gradient panel labelled "Hero photograph placeholder", grey-blue rectangles labelled with the intended subject (for example "Placeholder: engineer holding a connected sensor"), and simple text wordmarks in place of customer logos. Never hotlink or reproduce real photography, logos or icons from the reference.
- Do not build a cookie banner, consent dialog, chat widget, pop-up offer, login form, search overlay with real results, or analytics of any kind.
- Motion must follow the measured values in §8A exactly. Where §8A says "not recorded", either omit the animation or use an instant state change; never invent a duration or easing.
- Keep the measured palette to the seven hex values listed in §1. Tints needed for borders and muted text should be produced with opacity of those colours rather than new hex values.
- Type is described by character only. Use a humanist grotesque sans with open apertures, a slightly condensed feel at display sizes, tabular-feeling numerals for statistics, and no serif anywhere in the visible design.
- Interactive elements need visible keyboard focus states that do not rely on colour alone, alt-equivalent labels on placeholder media, and a logical heading order with exactly one H1.
- The layout must work without horizontal scrolling from a 360px-wide phone to a wide desktop, following the Responsive section.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Deep indigo-navy `#181544` — primary text colour on light ground, the background of the logo strip, statistics band and solutions section, and the hero overlay colour at roughly 80% opacity over the hero image.
- White `#fff` — page background, text on navy, and card surfaces.
- Magenta-pink `#ce1c59` — primary call-to-action fill, link hover colour, category labels on light ground, and small accent rules.
- Deep magenta `#aa1a55` — the circular arrow disc inside pill buttons and the pressed/hover companion to the primary pink.
- Acid lime `#c7ff11` — sparing accent: one of the two hero product cards' accent details, small "new" tags, and highlight marks. Never body text on white.
- Cyan `#00ccde` — sparing accent for the second hero product card and tiny diagrammatic details.
- Pale blue-grey `#f2f3f4` — footer background and quiet panel fills.

Neutrals between white and navy (hairlines, muted captions, disabled states) are navy or white at reduced opacity. There are no gradients in the interface except the hero's navy overlay and subtle darkening inside placeholder media panels.

Typography by character: a single humanist sans family throughout, weights 400 and 500 doing nearly all the work, with 600 reserved for small labels if needed. Base text is 16px. The H1 is 80px on desktop with 72px line-height, weight 400, letter-spacing about −0.03em, white on the hero. Section titles are 40px/52px, weight 500, letter-spacing −0.03em, navy on light ground and white on navy. Card titles sit around 24px/32px weight 500. Body copy in cards is 16–18px with comfortable line-height near 1.5. Buttons and text links are 14px/20px weight 500. Eyebrow/category labels are 13px, weight 500, uppercase, letter-spacing about 0.05em, often at 70% opacity. Statistic numerals are large, roughly 56–60px, weight 500, tight tracking. Footer links are 14px. On smaller screens the H1 and section titles step down (section titles to about 32px/40px); exact intermediate steps beyond that are not recorded, so choose proportional steps that preserve the hierarchy without overflow.

Container and rhythm: content is capped at 1440px, centred, with 40px side padding on desktop and 32px below the 991px breakpoint, reducing further on phones. Major sections use about 80px vertical padding on desktop. Cards use an 8px border radius; pill buttons and tag chips use fully rounded ends; circular icon discs use 50% radius. Hairline dividers are 1px navy at low opacity, and on navy they are white at low opacity.

## Header and mega-menu

The header is absolutely positioned over the hero, full width, transparent at rest, with about 10px vertical padding (6px below 991px). Left: the Harborlink wordmark in white, a simple geometric mark plus lowercase wordmark, roughly 110px wide. Centre/right on desktop: four primary items — Solutions, Services, Resources, Company — each with a small downward chevron. Far right: a utility row with Pricing, Contact, Documentation, Login and a search icon, plus a magenta pill button labelled "Book a meeting" with a white arrow disc. Utility links are 14px white; on hover they shift colour over the measured 300ms ease transition described in §8A.

Hovering or focusing a primary item opens a wide white mega-menu panel beneath the header. The panel contains three link columns and a highlighted assessment card on the right. Each column has a small uppercase navy heading (for example "By challenge", "By product", "By use case") and a list of items; each item is a 15–16px navy title with a one-line muted description beneath, and the whole item is a link whose title turns magenta on hover. A small lime "new" tag appears beside two items. The right-hand card is pale grey with an 8px radius, a placeholder image area, a short heading such as "Free device assessment", two lines of copy and a text link with arrow. Only one panel is open at a time; moving the pointer away or pressing Escape closes it. The opening animation timing for the panel itself was not isolated in measurement, so the panel may simply appear, with only the link colour transitions animated at the measured values.

Below 991px the primary nav and utility row collapse behind a hamburger toggle at the top right; the wordmark switches to navy on a white header bar once the menu is open or the page is scrolled past the hero. The mobile menu is a full-width white sheet listing the four primary items as expandable rows with chevrons, then Pricing, Contact, Documentation and Login, then the magenta meeting button. Expanding a row reveals its link list; the expand/collapse uses the measured max-height 300ms ease-out behaviour from §8A. The toggle itself changes state instantly; no icon morph timing is recorded.

## Hero

The hero is a full-viewport-width dark section, roughly 90vh tall on desktop, built from a placeholder photographic panel (labelled "Hero photograph placeholder: city infrastructure at dusk") covered by the navy overlay at about 80% opacity, so the overall field reads as deep indigo with faint photographic texture. Content sits in the standard container, left-aligned, starting below the header.

At the top of the hero content is a row of four proof chips in white 13–14px text separated by thin vertical rules or generous spacing: "700+ partner networks", "180+ countries", "No. 1 profile champion", "Remote profile orchestration". Below, the H1 reads, over two lines: "Intelligent connectivity. / Built to evolve." A paragraph of about three lines at 18px, white at roughly 85% opacity, follows: "From resilient global coverage to wide local profile choice and advanced remote orchestration, Harborlink gives enterprises and operators the freedom to connect, localise and manage device fleets at scale." Then a magenta pill button "Book a meeting" with the deep-magenta arrow disc, and beside or beneath it a quieter white text link "Explore the platform" with an arrow.

Under the hero copy, two large entry cards sit side by side, each 50% of the container width on desktop, white or very pale, 8px radius, with an accent-coloured top edge or icon disc — lime for the first, cyan for the second. Card one: eyebrow "Profile orchestration", title "Harborlink Orbit for the new profile standard", copy "Wide profile choice, intelligent orchestration and resilient global coverage, with flexibility in how it is managed.", and a "Learn more" arrow link. Card two: eyebrow "Local profile choice", title "Harborlink Select", copy "Choose from a wide range of local and regional profiles, then manage them through one access point, one interface and one private network.", and a "Discover Select" arrow link. Each card contains a small placeholder diagram area (labelled "Placeholder: profile switching diagram"). On hover, card links and arrow discs transition colour over 300ms ease; no lift or shadow animation is recorded, so do not add one.

## Logo marquee strip

Directly after the hero cards, a navy band contains a short centred or left-aligned line — "Keeping the world's largest companies connected" — and a horizontally scrolling marquee of customer wordmarks. The wordmarks are fictional company names set in white or white-at-60% text at varied weights and styles to suggest logos: for example "Northgrid", "Velmar", "Atlas Freight", "Kite Health", "Orbital Pay", "Fenwick Energy", "Marlin Retail", "Copperline", "Sable Motors", "Iona Water". The marquee track is a flex row, width fit-content, starting translated −33.3333% on X and animating to −67% over 30000ms, linear, infinite, exactly as measured; duplicate the list enough times that the loop has no visible gap or jump. Wordmarks do not pause on hover in any recorded behaviour, and they are not links. Vertical padding is about 80px on desktop. Respect `prefers-reduced-motion` by stopping the marquee in a static wrapped row.

## Proof split and logo grid

A white section with two columns. Left column: eyebrow "Customer proof", section title "Keeping the world's largest companies connected.", a paragraph explaining that large organisations trust Harborlink for reliable results first time, every time, and a magenta text link "Explore case studies" with arrow. Right column: a grid of six placeholder logo cells (two columns by three rows, or three by two where width allows), each a pale panel with a centred fictional wordmark in navy at reduced opacity. Above or below this split sits a slim announcement bar: a small lime "New" tag, the text "Harborlink launches Select to unlock greater profile choice for global deployments", and an arrow link. The bar is pale grey with 8px radius and 14–15px text.

## Statistics band

A navy section, 80px vertical padding, headed "Why choose Harborlink?" in white section-title style, followed by four statistic items in a row on desktop. Each item has a top hairline in white at low opacity, a large numeral, and a two-line label beneath in white at about 75% opacity. Fictional figures in the same spirit: "100% — global connectivity coverage"; "No. 1 — profile connectivity champion, four years running"; "700+ — networks in 180+ countries"; "25+ — operator interconnects providing localised access". Numerals are static text; no count-up animation was recorded, so do not animate them. On tablet the four items become two by two; on phones they stack or remain two by two with smaller numerals, keeping the top hairlines.

## Insights row

A white section headed by an eyebrow "Insights" and the title "Get the latest connectivity insights", with a "View all" arrow link aligned to the right of the heading on desktop. Four article cards in a row (each about 25% minus gutters; two by two on tablet, stacked on phones). Each card: a placeholder image panel with 8px radius labelled with a subject such as "Placeholder: network operations centre", a small uppercase category label in magenta ("News", "Blogs", "Blogs", "News"), and a 20–24px navy title of two or three lines. Fictional headlines: "Harborlink named a major player in managed connectivity services"; "The hidden cost of global connectivity"; "Intelligent orchestration set to reshape device fleets"; "What local profiles mean for regulated industries". The whole card is a link; on hover the title colour transitions to magenta over 300ms ease, which is the single most repeated measured interaction on the page. No image zoom is recorded.

## Solutions grid

A navy section with eyebrow "What we do" and title "Accelerate without compromise", plus an introductory paragraph: "Put our experts alongside your experts. Harborlink is the only partner you need to realise your connectivity goals, from first idea to successful deployment and everything beyond." Beneath, a grid of six solution cards, three per row on desktop (each about 33.33% minus 20px with 10px side margins and 20px bottom margin), two per row below 991px, one per row on small phones. Cards are white or pale with 8px radius and hidden overflow. Five cards have a placeholder image area at the top; the sixth is text-only with a magenta call-to-action treatment. Each card contains a small logo-like label or icon disc, a 24px title over two lines, a paragraph of body copy, and a "Learn more" arrow link pinned toward the bottom.

The six fictional cards: "One profile. Every network. Total control." — access to hundreds of networks with dynamic switching and regulatory localisation. "Unified fleet platform for enterprises." — cloud-native management with rules, diagnostics, reporting and interfaces in a single pane of glass. "Scalable profile orchestration for global fleets." — flexible deployments with broader profile choice and resilient coverage. "Plug-and-play device routers." — secure high-speed connectivity with embedded profiles, edge processing and remote management. "Expert-led services and support." — design, testing and optimisation help from specialists who stay with the project. The sixth card: "Ready to connect?" with copy offering help building a business case, and a magenta pill button "Book a meeting". Hover behaviour is limited to the measured 300ms ease colour transitions on links, arrow discs and button backgrounds.

## Video panel

A full-width section containing a large 16:9 placeholder panel with 8px radius, dark navy field, a centred circular magenta play button with a white triangle, and a caption line: eyebrow "Your gateway to fleet success", title "Gold-standard global connectivity", and a short paragraph about expertise and reliability, with a "Play video" text link. The panel is a labelled placeholder ("Placeholder: customer film still"); clicking play may swap the label to "Video placeholder — playback not included" but must not load external media. Any embedded-player chrome fade timing observed during measurement belongs to a third-party player and is not part of this replica; do not imitate vendor controls.

## Testimonials

A white section with eyebrow "Trusted worldwide" and title "What leading brands say about Harborlink", plus a short intro paragraph. The first testimonial is a wide feature card: placeholder portrait panel on one side, and on the other a large quote mark in magenta, a 24px quotation, a "Learn how Northgrid mastered global connectivity" arrow link, and attribution — fictional name "Marta Ellison", role "Associate Vice President, Northgrid" — with a small wordmark. Below, three smaller quote cards in a row, each with quote mark, 16–18px quotation, "View case study" link, fictional attribution (name, role, company wordmark): for example "Daniel Okafor, Chief Technology Officer, Velmar"; "Priya Raman, VP Sales and Marketing, Atlas Freight"; "Tomas Lindqvist, Chief Technology and Innovation Officer, Fenwick Energy". Quotations should praise flexibility, future-proofing over a 5–10 year device lifespan, and confidence in the platform, in invented words. A small-screen testimonial slider, if used, changes slides at the 500ms script-literal speed in §8A; no auto-advance is recorded.

## Assessment call to action

A wide card with 8px radius, navy or magenta-tinted field, split into text and placeholder image. Eyebrow "Free device assessment", title over three lines "Speed up deployment with a free device assessment.", copy "Let our experts test your device for free. Receive a starter kit and speed up deployment with expert insight and seamless connectivity.", and a white or magenta pill button "Book a meeting" depending on the field colour, keeping contrast at least 4.5:1. The image side is a labelled placeholder ("Placeholder: engineer testing a device on a bench"). This is the final conversion block before the footer; no form fields are shown.

## Footer

The footer background is pale blue-grey `#f2f3f4` with about 80px vertical padding on desktop and 64px below 991px. Top area: the Harborlink wordmark in navy with a short line of copy and contact email `hello@harborlink.example`, then three link columns. Column one, "Solutions": Profile orchestration, Global device profiles, Fleet platform, Local profile choice, Fixed wireless access, Plug-and-play routers. Column two, "Services": Free starter kit and device assessment, Device certification, Advisory services, Readiness assessment. Column three, "Insights": News, Blogs, Connectivity explained, Case studies, Whitepapers, Podcast, Videos. A row of three small certification placeholder badges sits near the company information, labelled "Certification badge placeholder". Bottom bar, separated by a hairline: "© Harborlink 2026" on the left; Terms of Use, Privacy Policy and Cookie Policy text links; and simple social icon placeholders (labelled circles with initials) on the right. Footer links are 14px navy, turning magenta on hover over 300ms ease. Columns stack on phones with the company block first.

## §8A Motion Table

Evidence order applied: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is marked "not recorded" and must not be given an invented duration.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Logo marquee, continuous | Track translates X from −33.3333% to −67%, looping | 30000ms | linear, infinite | Rendered on desktop and mobile; stylesheet keyframes agree |
| Text links, card titles, post titles on hover | Colour shifts navy → magenta | 300ms | ease | Rendered repeatedly on both viewports; stylesheet `transition: all .3s` |
| Pill buttons and arrow discs on hover | Background-colour shift between magenta shades | 300ms | ease | Rendered on both viewports |
| Arrow icons inside links/buttons on hover | Stroke colour shift | 300ms | ease | Rendered on both viewports |
| Header bar state change | All-property transition on the header | 300ms | ease (default) | Stylesheet; rendered as part of hover/state changes |
| Mobile menu panel / expandable rows | Visibility and opacity change; max-height expansion | 300ms | ease; max-height ease-out | Rendered on mobile (visibility/opacity); stylesheet for max-height |
| Testimonial/story slider slide change, if slider is used | Cross-fade between slides | 500ms | not recorded | Script literal speed value; slide change itself not isolated in rendered capture |
| Sticky/fade slider panels, if used | Cross-fade | 500ms | not recorded | Script literal speed value |
| Hero entrance, headline reveal, scroll-triggered section reveals | — | not recorded | not recorded | No such rendered events isolated; sections may simply be present |
| Statistic numerals | Count-up | not recorded | not recorded | Numerals treated as static text |
| Card hover lift, image zoom, parallax, cursor effects | — | not recorded | not recorded | Do not add |
| Mega-menu panel opening | Panel appears; link colours transition as above | not recorded for the panel itself | not recorded | Only link colour transitions measured |
| Page load / preloader | — | not recorded | not recorded | Do not build a loader |

Interrupted hover fragments of tens of milliseconds are truncations of the 300ms transitions, not separate timings. Delay is 0ms throughout. No cubic-bezier easing was measured; only `ease`, `ease-out` (max-height) and `linear` (marquee).

## Responsive

Measured breakpoints cluster at 1240px, 1100px, 991px, 767px, 576px and 480px, with 991px and 767px doing most of the work. The replica must at minimum honour: container side padding 40px on desktop, 32px at or below 991px, and about 20px on phones; header navigation collapsing to a hamburger at or below 991px; solution cards three-across above 991px, two-across between 768px and 991px, one-across on small phones; insight cards four-across, then two, then one; hero entry cards side by side on desktop and stacked on phones; statistics four-across, then two by two; footer columns collapsing to a single stack. Section titles step from 40px/52px to about 32px/40px on smaller screens, and the H1 must scale down proportionally so "Intelligent connectivity." never overflows a 360px viewport. Rendered page height was about 7429px at 1440×900 and 13115px at 390×844 — a sanity check for content volume, not a pixel target. Intermediate widths were not exhaustively verified; choose options avoiding overlap and horizontal scrolling, with tap targets at least 44px on touch layouts.

## What does not exist

There is no pricing table, product configurator, coverage map with interactive lookup, device dashboard, login form, account area, shopping cart, checkout, blog article page, search results page, language switcher with working locales, live chat, cookie or consent banner, newsletter form with real submission, or working video playback in this replica. Statistics do not count up. Cards do not lift, tilt or zoom. There is no dark-mode toggle. Navigation does not lead to real sub-pages. Customer wordmarks are fictional text, not real logos, and no real company, product or person is named anywhere in the build.

## Build

Build as a single static page with semantic landmarks: header with nav, main with one H1 and section headings in order, footer with contentinfo. Use CSS custom properties for the seven palette values and reuse them everywhere; do not introduce additional hex colours. Implement the marquee with a duplicated track and the exact keyframe translation and 30000ms linear infinite timing, pausing it under `prefers-reduced-motion`. Implement all hover colour changes with 300ms ease transitions on colour, background-color and stroke, the mobile menu expansion with max-height 300ms ease-out plus visibility/opacity at 300ms ease, and, only if a testimonial slider is included, a 500ms cross-fade. Mega-menu panels must open on hover and on keyboard focus, close on Escape and when focus leaves, and expose expanded state to assistive technology. Placeholder media are divs with role="img" and descriptive labels, styled as muted navy/grey panels with the label text visible. Buttons are real buttons or links with descriptive text; the play control is a button that only updates its label. Keep JavaScript minimal: menu toggling, mega-menu focus handling, optional slider. Load no external fonts, images, scripts or trackers; use a local system sans stack.

## Verify

Check, in order: exactly one H1; every section appears in the specified order; only the seven palette hex values appear in the stylesheet; no real brand, product, customer or person names appear anywhere; all links use `.example` destinations or in-page anchors; the marquee loops seamlessly at 30000ms linear and stops under reduced-motion; hovering links, card titles, buttons and arrows shows 300ms ease colour transitions and nothing else moves; the mobile menu expands with the 300ms ease-out max-height behaviour at 390px width; the layout has no horizontal scroll at 360px, 768px, 1024px and 1440px; solution cards are three, two and one across at desktop, tablet and phone widths respectively; keyboard focus is visible on every interactive element and the mega-menu can be opened and closed by keyboard alone; placeholder media all carry visible labels; and no cookie banner, pop-up, chat widget or external network request exists. Finally, re-read §8A and confirm no animation in the build uses a duration or easing that §8A marks "not recorded".
