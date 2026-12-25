---
title: Roomforge — Design, Estimate, Shop for New Homes
sourceUrl: https://makedesign.tech/
siteType: Real Estate & Architecture
author: agot
tags: 3d interiors, real estate tool, estimation, furniture shop, scroll experience
---

# Roomforge — Design, Estimate, Shop for New Homes

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page product site for a fictional software tool that lets property developers present new homes in interactive 3D: buyers design an interior, see a real estimate, and order the actual furniture and materials, all in one place. You reproduce the layout, typography, colour, section order, and measured motion of the reference experience as closely as the specification below allows, while every word, name, product, figure, and image is invented for this fictional brand. Nothing from the reference site's own copy, branding, catalogue, or pricing may appear in the build.

## Goal

Build one long, cinematic scrolling page that sells a three-in-one tool — Design, Estimate, Shop — to developers of new residential projects. The page opens with a preloader and a full-viewport hero over interior imagery, introduces the three modules with tabs, walks through design capabilities (real-world placement, photorealistic views, camera control, apartment selection, surroundings, points of interest), shows interior customisation and curated styles, then estimation and shopping cards with product lists, then six benefit cards, and ends with a demo call to action, an overlay menu, a demo-request modal form, and a footer. The visitor should leave convinced the tool shortens the sales cycle and knowing how to book a demo.

## Rules

- Single page, fictional brand "Roomforge" throughout; no real developer, city, country, product brand, or company names anywhere. A fictional contact address may appear as hello@roomforge.example inside a sentence, never as the final token of a sentence.
- All imagery is labelled placeholder artwork: flat illustrated interior scenes, floor plans, facade diagrams, and furniture silhouettes, never photographs of real buildings, real products, or people.
- Video exists on the reference page (four muted looping background videos); in the rebuild each becomes a labelled placeholder panel with a poster frame and a play glyph, or a locally generated ambient loop. Never hotlink reference media.
- No currency symbols or currency codes anywhere; every amount is written out in words, for example "three thousand eight hundred" followed by a neutral unit word such as "credits" only if a unit is needed, otherwise present figures as plain written-out numbers.
- Exact hex values, em sizes, millisecond timings, and easing curves in this specification are requirements. Rows labelled CDP were measured in the rendered page and win over declared values; rows labelled CSS or JS come from the served code. Note honestly that the reference's main animation systems run on requestAnimationFrame, so they do not appear as CDP Animation events; those timings are JS-measured instead.
- Honour `prefers-reduced-motion: reduce`: no preloader wait, no character stagger, no smooth-scroll hijacking, content visible immediately.
- Free alternatives are named for every library behaviour; do not depend on any proprietary site-builder runtime or interaction engine.

# Replica Specification

## §1 Palette and type

Palette, measured from served CSS variables and rules:

- Ink black `#282828` — primary text, dark grounds, menu and modal gradient start.
- Near-black `#0C0A0B` — gradient end for menu, modal, and dark sections; also a text colour on light grounds.
- Signal yellow `#F9C518` — primary buttons, menu button, active states, highlights. A deeper variant `#DEB52C` appears once; keep to the main yellow.
- Warm paper `#E7E5DD` — hero ground tint and menu-button backdrop colour over the hero.
- Hero gradient from `#E9E4D5` to `#FFFEFD` at 94 percent — the hero section background behind imagery.
- Off-white `#FAFAFA` and `#FDFDFD` — light section grounds and menu backdrop over light sections.
- Mid grey `#868686` — hairline borders, preloader bar, secondary labels.
- Light grey `#BFBFBF` and `#C8C8C8` — muted text on dark, disabled states.
- Pure white `#FFFFFF` — text on dark, card surfaces at partial opacity.
- Translucent card fills: ink at forty percent (`#28282866`) for benefit and tab surfaces, white at forty percent (`#FFFFFF66`) for estimate cards, both with backdrop blur.

Type system. The reference pairs a neo-grotesque text face with a segmented LED-style display face for buttons and numerals; substitute freely licensed equivalents:

- Text and headings: a Neue Haas style grotesque (free alternative: Inter or Archivo), regular weight, uppercase for headings, line-height 100–120 percent.
- Buttons, tabs, and numeric labels: an LED counter style face (free alternative: a monospace or seven-segment style font such as Share Tech Mono), uppercase, line-height 100 percent.
- The whole layout is em-based on a fluid root: root font-size about 1.111vw on desktop, so 1em is roughly 21px at a 1920px viewport. Measured sizes: main heading 2.3em uppercase, large statement 3.25em uppercase at line-height 100 percent, caps heading 2em at 120 percent, sub-statement 1.4em uppercase at 115 percent, body 0.88em at 120 percent, caps label 1em at 120 percent, button text 1.13em, preloader numerals 10em in grey `#898989`.
- Global side padding 1.25em on desktop, 1em on mobile, from measured CSS variables. Corner radius about 0.31em on cards and media, 0.25em on buttons. Hairline borders 1px in `#868686`.

## §2 Preloader

On first load a fixed full-viewport preloader covers the page: off-white ground `#FBFAF8`, a huge percentage counter (10em, grey) counting from zero to one hundred, and a progress bar in `#868686` filling from zero to full width. Measured JS: counter and bar both run 4000ms with a custom ease defined by the path "M0,0 C0,0 0.13,0.34 0.238,0.442 0.305,0.506 0.322,0.514 0.396,0.54 0.478,0.568 0.468,0.56 0.522,0.584 0.572,0.606 0.61,0.719 0.714,0.826 0.798,0.912 1,1 1,1" — a slow-start, long-tail curve. Scroll is locked during the intro and released after about 7800ms in the reference; in the rebuild cap the total lock at the counter duration plus a short reveal, and skip the preloader entirely under reduced motion or on repeat visits within a session. When the counter completes, a trigger reveals the hero (headline characters animate in, see motion table). The preloader is an artefact for capture purposes: its events do not count as genuine page motion, but its timing is part of the experience and is specified here for fidelity.

## §3 Header, menu, and demo modal

A fixed top bar, transparent over content, bottom hairline in `#868686`, side padding 1.25em, z-index above sections. Left: the Roomforge wordmark (about 8.8em wide). Centre or right: three module links (Design, Estimate, Shop) as 8.8em by 3em link blocks with white text that adapts to the section beneath, a language-style switch pair (two small caps labels, invented codes such as "EN / ES" are generic and may be kept as a decorative toggle that does nothing), a yellow "Book a demo" pill button, and a yellow menu button with a dot-grid icon (about 51px wide, 48px tall at desktop scale). The bar background and logo colour adapt per section: over dark sections the backdrop is paper or off-white with ink logo, over light sections ink or near-black with white logo; the backdrop colour transitions over 300ms (CDP-measured, see motion table). Section colour mapping measured in JS: hero paper `#E7E5DD`, demo and benefits off-white `#FDFDFD`, intro ink `#282828`, services and design near-black `#0C0A0B`, footer ink `#282828`.

The menu button opens a full-viewport overlay menu: gradient from `#282828` to `#0C0A0B`, column layout, large caps links (Design, Estimate, Shop, Benefits), the fictional email, a generic location line with an invented district name only, and a "Schedule a demo" button. While the menu is open the header backdrop becomes transparent and the logo turns white. The demo button opens a modal panel anchored bottom-right, about 45em wide and 50vh tall, same dark gradient, containing a short form (name, email, company, message), a privacy consent line with a generic "Privacy Policy" link, a submit button, and success ("Thank you, we will reach out soon") and error states written in fictional words. Close controls are labelled "Close". Both overlays trap focus, close on Escape, and return focus to their trigger.

## §4 Hero

Full viewport height section, hero gradient ground, overflow hidden. A large placeholder interior scene fills most of the frame (labelled placeholder artwork: an illustrated living room with sofa, lamp, and window light), with a muted looping background video panel in the reference replaced by a poster panel with a play glyph and the caption "Watch a video". Headline block anchored lower-left, about 40.6em wide: eyebrow chips for the three modules, then the statement "A next-generation digital tool for residential developers" rewritten in fictional words at 2.3em uppercase, followed by three short lines: "Create high-fidelity 3D interiors", "Calculate real prices", "Order real products" — rephrase each for the fictional brand while keeping the three-beat rhythm. Two calls to action: yellow "Book a demo" and an outline "Watch a video". Headline characters animate in with the split-text effect (motion table row 2). A scroll hint sits at the bottom edge.

## §5 Three-in-one introduction

Light section. Statement at 3.25em uppercase: "Three-in-one solution for residential projects", with a supporting paragraph explaining that the tool combines Design, Estimate, and Shop in one place to maximise a project's potential. Below, a tabbed showcase: three large tabs (Design, Estimate, Shop) switching a full-width media panel (placeholder artwork per module: interior scene, cost table diagram, product grid) with a caption. Tab links are dark translucent pills, height 2.2em, LED-style caps text; the active tab is yellow with ink text. Switching tabs cross-fades the panel and moves an underline or fill indicator.

## §6 Design capabilities

Dark section, near-black ground, white text, eyebrow "Design". Six feature blocks, each with a caps heading at 2em, a paragraph at 0.88em, and a media panel (placeholder artwork or poster panel for the reference's looping videos, of which this area contains several):

- Real world, real data — map integration places the building on real terrain with satellite context so clients explore the actual surroundings. Invented map diagram, no real map service branding in the artwork.
- Photorealistic visualisation — realistic renders in real time.
- Full camera control — fly, walk, focus, and depth-of-field adjustment like a walkthrough.
- Apartment selection — choose units by facade view with filters for price band, size, rooms, and orientation; show a facade grid diagram with a few highlighted units.
- Interactive infrastructure — virtual walk through reception, parking, pool, and shared spaces.
- Points of interest — shops, playgrounds, cafes, transport, and parking on the site plan, shown as dots on an illustrated plan.

Blocks alternate media left and right, or stack in a two-column grid with generous gaps (about 0.5em card gaps, larger section rhythm). Small white dots at forty percent opacity (0.3125em circles) act as decorative markers and list bullets.

## §7 Interior customisation

Statement: "Limitless interior customisation" and "A complete furniture library for any room". Feature rows: full customisation (swap furniture, lighting, fixtures, and finishes in real time), endless material choices (a swatch grid of invented materials), pre-designed furnishing solutions (ready-made arrangements per room in one click, with room labels such as "Bedroom one", "Home office", "Bedroom two" in plain English), curated interiors (style tabs such as Minimalism and Modern switching the scene), floor plan layouts (Plan one / Plan two toggle switching an illustrated plan), and light (toggle fixtures on and off to show lighting scenarios, with a working light switch control that dims the placeholder scene). Each row pairs text with a media panel; tabs and toggles are real controls with pressed states.

## §8 Estimate and shop

Statement: "Instant project estimation" and "Furniture and materials purchase", with copy about downloading a complete order list with links to selected items for simple procurement. The centrepiece is a room scene panel with estimate cards overlaid: translucent white cards (backdrop blur 20px, radius 0.31em, height about 5.08em, padding 0.94em) listing invented products with written-out amounts, grouped by category tabs. Invent product names in the same spirit — a floor lamp, a rug, a coffee table, an armchair, a sofa, a side table, a bed, a dining table — each with an amount written in words, for example "one thousand seven hundred sixty". Category groups mirror the reference structure: lighting and furniture, materials and finishes, and room bundles (Living room, Bedroom, Home office, Kitchen). Selecting a category button swaps the background scene and card list; the active card is highlighted. A running total line updates as items are toggled, summed in words. No currency symbol or code appears anywhere; if a unit is unavoidable use a neutral invented word such as "credits".

## §9 Benefits and closing call to action

Eyebrow "Key benefits", with an audience toggle ("for new home buyers" / "for residential developers"). Six benefit cards in a grid, each a translucent ink card with backdrop blur 0.5em, radius 0.312em, width about 23.75em, padding 1.5em, a small dot marker, a caps title, and a paragraph. Fictionalised benefits: total flexibility (customise layouts, views, and interiors), transparent pricing (instant precise cost updates, no guesswork), save time and stress (clear predictable planning), transparency and trust (exportable cost reports covering materials, labour, and logistics), new revenue streams (income from finishes, furniture, and services), accelerated deal closure (buyers configure a home in roughly half an hour, streamlining sales). Closing statement at 3.25em: "Maximise the potential of your residential projects with our three-in-one solution", with a yellow "Book a demo" button. Footer: ink ground, wordmark, module links, fictional email, invented location line, small credits line, and copyright with the fictional brand. Smooth scrolling (inertia) is part of the reference feel; implement with a free smooth-scroll library or native behaviour, disabled under reduced motion, and never trap keyboard or find-in-page scrolling.

## §8A Motion Table

Capture honesty note: the reference animates mainly with a JS tween engine and a builder interaction engine, both driven by requestAnimationFrame writing inline styles. Those animations do not surface as CDP Animation events. The CDP capture (media-blocked variant with long wait, hover, menu click, and scroll pass) therefore recorded the genuine CSS transitions — 39 events — while the tween timings below are measured from served JS literals and labelled JS. Plain load and interact variants without media blocking recorded zero CDP events because the heavy page had not finished streaming; the media-blocked long-wait variant is the authoritative capture. Preloader events are artefacts and excluded from the genuine count.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing (rendered; declared) | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | First load | Preloader counter and progress bar, value and width | 0 → 100 and 0 percent → 100 percent width | 4000 / 0 / — | Custom path ease (see §2); declared in JS | Scroll locked, released after about 7800 in reference, cap in rebuild | GSAP CustomEase; free: WAAPI with cubic-bezier approximation or CSS | Skip preloader | JS (artefact, excluded from genuine count) |
| 2 | Scroll into view (top 60 percent) or hero reveal | Split headline characters, opacity | opacity 0 → 1 per character | 400 / attribute delay where set / 20 stagger, random order | power2.out declared (approx cubic-bezier(0.25, 0.46, 0.45, 0.94)) | Trigger at element top reaching 60 percent of viewport; resets when scrolled back above viewport bottom | GSAP SplitText; free: manual span split plus WAAPI or CSS | All characters visible instantly | JS |
| 3 | Section change under header | Header backdrop, background-color | section colour → next section colour | 300 / 0 / — | ease rendered; declared transition background-color 0.3s | IntersectionObserver with root margin 0 0 minus 99 percent | CSS transition; free: same | Instant colour swap | CDP (2 events) + CSS |
| 4 | Hover / current state | Module link blocks, opacity, colour, height | rest → hover or current emphasis | 200 / 0 / — | ease rendered; declared transition all 0.2s | None | CSS transition | Colour change only | CDP (majority of 39 events) + CSS |
| 5 | Hover | Menu button, background-color and outline-width | yellow rest → hover emphasis | 300 / 0 / — | ease rendered; declared transition all 0.3s | None | CSS transition | Colour change only | CDP + CSS |
| 6 | Hover | Yellow hero button, background and transform | rest → hover lift | 200 / 0 / — | ease declared (transition all 0.2s) | None | CSS transition | Colour only | CSS |
| 7 | Hover | Nav link items, colour | muted → white | 200 / 0 / — | ease declared (transition color 0.2s) | None | CSS transition | Same | CSS |
| 8 | Hover | Email and location links, colour | white at twenty percent → white | 300 / 0 / — | ease declared (transition color 0.3s) | None | CSS transition | Same | CSS |
| 9 | Hover | Map panel overlay, opacity | 0 → 1 | 300 / 0 / — | ease declared (transition opacity 0.3s) | None | CSS transition | Instant | CSS |
| 10 | Tab switch | Design tab surfaces, background and colour | inactive translucent → active yellow | 300 / 0 / — | ease declared (transition all 0.3s) | None | CSS transition plus JS class | Instant | CSS |
| 11 | Close button hover | Modal and menu close, background-color | transparent → ink tint | 200 / 0 / — | ease declared (transition background-color 0.2s) | None | CSS transition | Colour only | CSS |
| 12 | Language switch hover | Switch pill, background-color | transparent → tint | 200 / 0 / — | ease declared (transition background-color 0.2s) | None | CSS transition | Colour only | CSS |
| 13 | Menu open/close, modal open/close | Overlay panels, opacity and translateY | opacity 0, y 24px → opacity 1, y 0 (builder interaction engine) | Not exposed in served code; use 500 / 0 / — in rebuild | Use cubic-bezier(0.22, 1, 0.36, 1) in rebuild; declared value unavailable | Locks smooth scroll while open | Builder IX engine; free: WAAPI or CSS class transition | Instant show/hide | JS (timing not measurable, honest gap) |
| 14 | Scroll | Whole page, inertia smooth scroll | native → eased follow | Continuous; default smoothing | Library default | Replaces native scroll feel; anchor links still work | Lenis; free: Lenis itself is free, or native smooth | Native scroll | JS |
| 15 | Scroll into view | Section media and cards, opacity and translateY (builder interactions, 117 interaction hooks in markup) | opacity 0, y 40px → opacity 1, y 0 | Not exposed; use 800 / 0 / 80 stagger in rebuild | Use power2.out equivalent in rebuild | Once per element | Builder IX engine; free: IntersectionObserver plus CSS | Instant | JS (timing not measurable, honest gap) |
| 16 | Loading spinner (form submit) | Spinner rotation | rotate 0 → 360 degrees | 800 / 0 / —, infinite linear | linear declared (animation 0.8s linear infinite spin) | None | CSS keyframes | Static label instead | CSS (artefact class) |

Declared CSS transition census: 200ms and 300ms dominate, with one 100ms slider-dot transition and the 800ms linear spinner as the only keyframe animation in served CSS. Everything richer is JS tween or builder interaction, which is why rows 13 and 15 carry honest gaps rather than invented precision.

## Responsive

- Desktop, above 991px: fluid em layout at about 1.111vw root, side padding 1.25em, hero headline block anchored lower-left, benefit cards in a multi-column grid, estimate cards overlaid on the room scene.
- Tablet, 768px to 991px: side padding stays, feature blocks stack media above text, benefit grid two columns, header module links shrink or hide behind the menu button.
- Mobile, 767px and below, then 479px and below (measured breakpoints): side padding 1em, single column, hero statement scales with viewport, tabs scroll horizontally, estimate cards become a stacked list under the scene instead of an overlay, modal becomes full-width bottom sheet, menu overlay links at large caps size. No horizontal overflow at 390px; the reference mobile pass in capture was interrupted by slow streaming, so verify this in the rebuild rather than assuming it.
- Touch targets at least 44px; hover reveals (map overlay, link emphasis) must not hide essential content on touch.

## What does not exist

- No pricing page, plan comparison, or currency amounts; demo booking is the only conversion.
- No blog, case-study index, customer logo wall, or testimonial carousel.
- No live 3D viewer, map embed, or product checkout in the marketing page itself; those are product capabilities described, not embedded.
- No cookie banner, chat widget, or newsletter popup in the reference capture; do not add any.
- No dark-mode toggle; light and dark sections are fixed by design.
- No search, account login, or language versions beyond the decorative switch pair.

## Build

Build as a single static page or small component app with semantic sections matching the ids hero, intro, design, benefit, demo, and footer so the header colour logic maps cleanly. Use CSS custom properties for palette and padding, the em-based fluid scale, IntersectionObserver for header colour and reveals, manual character splitting for headlines, WAAPI or a free tween library for the preloader counter and character stagger, and a free smooth-scroll library with reduced-motion opt-out. Placeholder artwork is inline SVG (interior scenes, facade grid, floor plans, site plan, furniture silhouettes) with alt text beginning "Placeholder". Fonts: Inter or Archivo for text, a free LED-style mono for buttons and numerals. No proprietary builder runtime, no external media hosts, no analytics, no real product data.

## Verify

- Preloader counts zero to one hundred over 4000ms with the custom ease, then reveals the hero; reduced motion skips it and content is immediately visible.
- Headline characters fade in at 400ms each with 20ms random stagger when their block reaches sixty percent of the viewport, and reset when scrolled back above the fold.
- Header backdrop transitions background-color over 300ms between the measured section colours; module links transition opacity, colour, and height over 200ms ease; menu button over 300ms ease — matching the 39 genuine CDP events.
- Menu and modal open and close by keyboard, trap focus, close on Escape, and lock page scroll while open.
- Tabs (modules, styles, plans, estimate categories, benefits audience) are real tablists or pressed-state toggles and work without a pointer.
- Estimate amounts and totals are written in words; searching built files finds no currency symbol, no reference brand or product names, no real place names, and no non-English copy outside the source URL in this prompt's header.
- At 390px wide there is no horizontal scrollbar and the estimate cards stack readably.
- Video panels are labelled placeholders with poster frames; nothing autoplays with sound.

Honest caveats: the reference is a builder-made page whose richest motion (overlay entrances, scroll reveals across 117 interaction hooks) runs inside a proprietary interaction engine and a JS tween library, so those timings are not exposed in served code and did not appear as CDP Animation events; rows 13 and 15 give rebuild values and are labelled as gaps. The genuine CDP evidence is the 39 CSS transition events from the media-blocked long-wait variant; two earlier variants recorded zero events because the heavy page had not finished streaming, which is a capture limitation, not evidence of a motionless page. Product names and amounts in the rebuild are invented and written in words. The LED-style and grotesque typefaces are licensed, so substitutes will differ in letterforms while keeping size, case, and rhythm.
