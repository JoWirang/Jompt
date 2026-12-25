---
title: Ferro Keepsake Co. — Pocket Merch for Touring Acts
sourceUrl: https://magnetlover.com/
siteType: Shopping & Retail
author: agot
tags: music merch, custom magnets, touring, editorial typography, profit calculator
---

# Ferro Keepsake Co. — Pocket Merch for Touring Acts

## Role

You are a senior front-end engineer and motion designer rebuilding a single-page marketing site for a fictional company that makes premium custom fridge magnets as merchandise for bands, touring artists, festivals, and music brands. You reproduce the layout, typography, colour, section order, and measured motion of the reference experience as closely as the specification below allows, while every word, name, number, and image is invented for this fictional brand. Nothing from the reference site's own copy, branding, photography, or pricing may appear in the build.

## Goal

Build one long, poster-like scrolling page that argues a single commercial point: a small, flat, collectible object earns more per litre of tour-bus space than bulky apparel. The page opens with an oversized typographic hero, states the problem (most fans at a live show buy nothing), splits the pitch for artists and for fans, explains the touring-space reality, offers an interactive space-versus-profit calculator, tells a short brand story, lists quality and collaboration promises, and ends with a contact form and a giant footer wordmark. The visitor should leave understanding the product, the maths, and how to start a conversation.

## Rules

- Single page, fictional brand "Ferro Keepsake Co." throughout; no real artist, festival, venue, city, or company names anywhere.
- All imagery is labelled placeholder artwork: flat illustrated magnet tiles with invented glyphs and abstract shapes, never photographs of real people, real logos, or real products.
- No currency symbols or currency codes anywhere; any money amount is written out in words, for example "twelve units of currency per magnet" phrased naturally as "a twelve-note price point" only if needed, otherwise omit amounts.
- No video element exists on the reference page and none may be added; motion is type, tiles, and interface animation only.
- Exact hex values, pixel sizes, millisecond timings, and easing curves in this specification are requirements, not suggestions. Where a value is labelled CDP it was measured in the rendered page and wins over any declared value; where labelled CSS or JS it comes from the served code.
- Honour `prefers-reduced-motion: reduce` everywhere: entrances become instant opacity changes, marquees stop, and no element is left hidden.
- The page must work with JavaScript animation libraries replaced by free alternatives named in the motion table; do not depend on any proprietary site-builder runtime.
- Keep every interactive control keyboard reachable with a visible focus ring in the accent yellow.

# Replica Specification

## §1 Palette and type

Palette, measured from served styles (CSS source):

- Deep plum ink `#30293A` — primary dark ground and headline colour on cream.
- Muted plum grey `#5A5266` — the most-used colour in the served CSS; body text, rules, secondary labels, and tile borders.
- Soft variant `#5A5166` — near-identical plum used on a minority of text runs; treat as the same role, do not introduce a visible seam.
- Warm cream `#F8E6D1` — page background and light text on dark grounds; a one-step variant `#F8E6D2` appears on some runs and is interchangeable.
- Signal yellow `#FCC716` — accent for badges, focus rings, calculator highlights, and hover states.
- Hot pink `#EA3B64` — small accent, used sparingly on stickers and one chart series.
- Stage green `#00C76C` — small accent for positive figures in the calculator.
- Near-black `#120D14` — footer ground and the darkest text.
- Sky `#00A0CC` — single-use accent; optional, keep to one decorative tile at most.

Type system. The reference uses a licensed display family in several weights plus a neutral grotesque for text; substitute freely licensed equivalents and keep the metrics:

- Display: a condensed, high-contrast poster sans in light, semibold, and black weights (free alternative: Anton for black headlines, Archivo Expanded or Oswald for lighter display runs). Headlines are uppercase, tight leading (0.95–1.05), slight negative tracking.
- Text: Inter or system grotesque for paragraphs, labels, and form fields.
- Measured sizes (CSS): hero display 132px and 123px on desktop, section display 80px, sub-display 40px, card titles 32px and 28px, lead-ins 24px, body 18px and 16px, labels 14px, micro-labels 11px, 10px, and 8px for ticket-stub details. The mobile hero headline rendered at about 207px in a 390px viewport in CDP capture, meaning the hero word is set to overflow-crop rather than shrink politely; reproduce that behaviour with a viewport-relative size and hidden overflow.
- Eyebrow labels are 11px uppercase with wide letter-spacing, prefixed by an index such as "FK — 001".

Layout constants: generous cream margins, hairline rules in `#5A5266` at low opacity, corner radius 10px on cards and tiles, 100px (full pill) on badges and buttons. Breakpoints measured in served CSS: desktop from 1200px, tablet 860px to 1199px, mobile below 860px, with a secondary pair at 1440px/900px for one wide section. Content is triplicated per breakpoint in the reference markup; in the rebuild use one DOM with responsive CSS instead.

## §2 Header and hero

A slim top bar sits over the cream ground: small wordmark left ("Ferro Keepsake Co." stacked on two lines), anchor links centre (Story, Calculator, About, Contact), and a pill "Get in Touch" button right in deep plum with cream text. The bar is not sticky in a heavy sense; it scrolls away or pins with a cream background — either is acceptable, but it must not cover the hero headline.

The hero is a typographic poster. Four stacked display lines, each one word, at 123–132px: "Merch / that / makes / more / sense" rephrased for the fictional brand as "Small / things / fans / keep / forever" — keep five short lines, left aligned, ink `#30293A` on cream, with one word in outlined stroke text and one word carrying a yellow highlight swipe. Scattered around the type are six to nine illustrated magnet tiles (rounded rectangles, 10px radius, plum borders, invented glyphs: a heart, a star, a lightning bolt, a cassette, a moon) at slight rotations between minus eight and plus eight degrees. A vertical "SCROLL" label repeats down one edge as a decorative column. Beneath the headline, a row of three badge chips reads "Bespoke design", "Custom services", "Premium quality", each a pill outline with an 8px micro-label, plus a circular rotating stamp badge with the words "Music · Memories · Merch ·" around a centre dot and "Est. MMXXV" beneath. No photograph, no video, no gradient mesh: flat cream, ink type, coloured tiles.

## §3 Marquee strip

Directly under the hero, a full-width dark plum band (`#30293A`) carries an infinite horizontal marquee of short phrases separated by star glyphs: "Premium and durable", "Bespoke design", "Custom services", "Made for the merch table". Cream uppercase text at 24px, band height about 64px. The marquee is one of the long linear animations measured in CDP (10000ms linear on the hero container group); implement as a 10000ms linear infinite translateX loop over duplicated content, pausing on hover and stopping entirely under reduced motion.

## §4 The situation

Eyebrow "FK — 001 / The Situation". A huge statement at 80px: "But only one in five people buy merch at live shows" rewritten in fictional words with the fraction set in yellow. Supporting paragraph at 18px in `#5A5266`, maximum width about 560px, explaining that the other four leave with a memory and nothing to hold. To the right, a grid of twenty small dots or ticket stubs with four filled in pink and sixteen hollow, visualising the ratio without a chart library. A tempo detail, "70 — 160 BPM", sits as a micro-label row, a nod to the music context.

## §5 For artists, for fans

Eyebrow "FK — 002". A two-tab switch, "For Artists" and "For Fans", pill-shaped, the active tab filled deep plum. Each tab shows a lead line ("A profitable, practical addition for artists" / "A keepsake that outlives the tour poster") and three benefit cards:

- Artists: Profit Density ("Exceptional profit density"), Practicality ("Operationally effortless"), Additive Revenue ("Additive revenue, not replacement").
- Fans: Budget Friendly ("Appeal at every price point"), Collectible ("Variants encourage loyalty"), Longevity ("A premium keepsake that lasts").

Cards are cream-on-cream with 10px radius, hairline plum border, 32px display title, 14px supporting line, and a small index numeral. Switching tabs cross-fades and slides the card row (see motion table). A "Get in Touch" / "Get Started" pill button closes the section. The tab switch must be a real tablist with arrow-key support.

## §6 The touring reality

A dark section, ground `#30293A`, cream text. Eyebrow "FK — 003 / The Touring Reality". Display headline at 80px: "Touring artists have limited space." Body copy explains that merchandise competes with production gear and wardrobe inside flight cases and bus bays, and that freight for bulky stock gets expensive, while flat magnets take almost no space and therefore deliver far greater profit density than standard merch. Decorative element: a row of outlined flight-case rectangles of decreasing size with magnet tiles stacked neatly inside the smallest. Keep copy invented; do not reuse reference sentences.

## §7 Space versus profit calculator

Eyebrow "FK — 004 / Space vs. Profit". Headline: "See how much more you could make compared with traditional items." The calculator compares three apparel rows (Per T-Shirt, Per Sweatshirt, Per Hoodie) against magnets. Controls: a quantity stepper or slider for apparel units, and the output panel shows three figures — apparel quantity that fits a standard case, equivalent magnet quantity, and resulting profit multiple — rendered as large display numerals (the reference shows three- and four-figure counts; invent your own plausible fictional counts and label them as illustrative averages). A footnote in 11px states the numbers are averages based on volumetric measurements and an assumed average selling price written in words, and that limited signed editions can push profit higher. Positive figures in stage green `#00C76C`, the apparel baseline in plum grey, the magnet figure in yellow highlight. Updating the slider animates the numerals counting to their new values over about 600ms. All maths is client-side and fictional; no real pricing data.

## §8 About and promises

Eyebrow "FK — 005 / About Us". A short mission statement at 40px: "We are on a mission to empower live events with efficient merchandise", followed by a paragraph about memories made standing in a crowd watching the music you love. The giant wordmark "FERRO KEEPSAKE" repeats as a background typographic texture at low opacity. Then three promise rows, each with a 32px title and a paragraph:

- Premium Quality — photo-quality printing, gloss finish, rigid core, substantial feel; looks professional on the merch table and matches the polish of the artist's visuals.
- Collaboration — creative flexibility and real collaboration on artwork, variants, and limited editions.
- Tour-Friendly — a scalable partner that ships flat, restocks fast, and never eats the freight budget.

Rows are separated by hairlines and may expand as an accordion; if accordion behaviour is used, only one row open at a time, with the chevron rotating 180 degrees.

## §9 Contact and footer

Contact block: "Leave us a message using the form below and we will get back to you as soon as we can." Fields: Name, Email, Phone, "Number of live shows you are in charge of annually", Message, and a pill Submit button. Inputs are cream with plum hairline borders, 10px radius, 14px labels; focus state lifts the border to yellow. A fictional contact address may appear as hello@ferrokeepsake.example inside a sentence, never as the final token of a sentence. On submit, show an inline thank-you state; never send data anywhere.

Footer: near-black `#120D14` ground, the wordmark set enormous across the full width ("ferro / KEEPSAKE" on two lines, display black weight, cream), a social link labelled with a generic network name, a copyright line with the fictional brand and the current year, and a small "Website by" credit with an invented studio name. Anchor links repeat the header set.

## §8A Motion Table

Sources are labelled per row. CDP means measured in the rendered page via the Chrome DevTools Protocol Animation domain (commit and domcontentloaded variants, hover and click interaction, scroll pass; 47 genuine events in the interaction variant, 21 in the plain commit variant — loader, consent, and spinner artefacts: none present). CSS means declared in served styles. JS means literals in the served script chunks. Where rendered and declared easing differ, both are given and the rendered value governs.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing (rendered; declared) | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero container group, opacity and translateY | opacity 0, y 24px → opacity 1, y 0 | 1500 / 0 / — | cubic-bezier(0.1, 0.4, 0.17, 0.98) | None, plays once on load | WAAPI; free: CSS animation or Motion | Instant opacity | CDP |
| 2 | Page load | Five hero text-line containers, opacity and translateY | opacity 0, y 40px → opacity 1, y 0 | 1000 / 500, 600, 650, 700, 800 / 50–150 stagger | cubic-bezier(0.08, 0.51, 0.25, 1) | None | WAAPI; free: CSS keyframes with per-line delay | Instant, no offset | CDP |
| 3 | Page load | Wide hero tile container, opacity and scale | opacity 0, scale 0.96 → opacity 1, scale 1 | 1200 / 850 / — | cubic-bezier(0.08, 0.51, 0.25, 1) | None | WAAPI; free: CSS animation | Instant | CDP |
| 4 | Page load | Header pair containers, opacity and translateY | opacity 0, y 16px → opacity 1, y 0 | 600 / 0 and 80 / 80 stagger | cubic-bezier(0.55, 0, 0.19, 1) | None | WAAPI; free: CSS animation | Instant | CDP |
| 5 | Page load | Hero accent container, opacity | opacity 0 → 1 | 1200 / 800 / — | cubic-bezier(0.6, 0, 0.14, 1) | None | WAAPI; free: CSS animation | Instant | CDP |
| 6 | Page load, infinite | Marquee / rotating stamp container, translateX or rotate | 0 → minus fifty percent (loop) | 10000 / 0 / —, infinite | linear | None, continuous | CSS animation; free: same | Static, no loop | CDP |
| 7 | Hover on headline or nav item | Split text segments, translateY and opacity | y 0 → y minus 100 percent roll, per segment | 200 / 20, 70, 120, 170, 220, 270, 320 / 50 stagger | cubic-bezier(0.68, 0, 0.17, 1) | None | WAAPI; free: CSS transition with nth-child delays | No roll, colour change only | CDP |
| 8 | Scroll into view | Section text segments, opacity and translateY | opacity 0, y 20px → opacity 1, y 0 | 200 / 300, 450, 600, 750, 900 / 150 stagger | cubic-bezier(0.15, 0.33, 0.56, 1) | IntersectionObserver, once, threshold about 0.2 | WAAPI; free: IntersectionObserver plus CSS class | Instant | CDP |
| 9 | Scroll into view | Generic reveal blocks, opacity and translateY | opacity 0, y 32px → opacity 1, y 0 | 400–1000 / 0–120 / stagger 50 typical | Declared curves include cubic-bezier(0.51, 0, 0.31, 1), cubic-bezier(0.44, 0, 0.56, 1), cubic-bezier(0.57, 0, 0.47, 1), cubic-bezier(0.76, 0.02, 0.19, 1) | Once per element | Motion-style tween; free: CSS transition | Instant | JS |
| 10 | Tab switch (Artists/Fans) | Benefit card row, opacity and translateX | opacity 0, x 24px → opacity 1, x 0 | 500 / 0 / 50 per card | cubic-bezier(0.44, 0, 0.56, 1) declared | None | WAAPI; free: CSS transition | Instant swap | JS |
| 11 | Accordion open/close | Promise row body, height and opacity | height 0, opacity 0 → natural height, opacity 1 | 400 / 0 / — | cubic-bezier(0.51, 0, 0.31, 1) declared; spring alternative stiffness 400, damping 30 declared in chunks | None | WAAPI; free: CSS grid-template-rows transition | Instant | JS |
| 12 | Calculator input | Output numerals, counted value | old value → new value | 600 / 0 / — | cubic-bezier(0.08, 0.51, 0.25, 1) | None | requestAnimationFrame counter; free: same | Set final value instantly | JS |
| 13 | Button hover | Pill buttons, background and translateY | plum → yellow, y 0 → y minus 2px | 200 / 0 / — | cubic-bezier(0.68, 0, 0.17, 1) | None | CSS transition | Colour change only | CSS/JS |
| 14 | Tile hover | Magnet tiles, rotate and scale | rest rotation → rotation 0, scale 1.04 | 300 / 0 / — | cubic-bezier(0.44, 0, 0.56, 1) declared | None | CSS transition | No transform | JS |
| 15 | Form field focus | Input border colour | plum hairline → yellow | 200 / 0 / — | ease (declared input transition variable) | None | CSS transition | Same, it is not motion | CSS |

Declared JS duration census for reference when tuning secondary reveals: 1000ms and 400ms and 500ms are the most frequent tween durations in the served chunks, followed by 200ms, 300ms, 800ms, and 600ms; delays cluster at 0ms with 50ms and 100ms staggers; two spring configurations appear (stiffness 400 damping 30, and stiffness 607 damping 100) for snappy interface elements. Long durations of 10000ms and 20000ms in code belong to ambient loops, not entrances. No CSS keyframe animations exist in the served styles; all motion is WAAPI or JS-driven, which is why the CDP capture shows WebAnimation events exclusively.

## Responsive

- Desktop, 1200px and wider: full poster hero at 123–132px, two-column situation and calculator layouts, three benefit cards per row, footer wordmark spanning the viewport.
- Tablet, 860px to 1199px: hero display scales down proportionally, benefit cards wrap to two per row then one, calculator stacks controls above outputs, marquee text stays 24px.
- Mobile, below 860px: single column, hero word set viewport-relative and allowed to crop at the edge (CDP measured a 207px hero headline in a 390px viewport with no horizontal page overflow — overflow hidden on the hero section is mandatory), tabs remain pill switch, form fields full width, footer wordmark two lines. CDP mobile pass confirmed no horizontal overflow.
- Touch targets at least 44px; hover-only effects (text roll, tile straighten) must have tap or focus equivalents that do not hide content.

## What does not exist

- No video, no autoplay media, no canvas or WebGL scene, no audio.
- No e-commerce cart, checkout, pricing table, or currency amounts; the calculator is illustrative only.
- No blog, no artist roster, no testimonial carousel, no logo wall of real acts.
- No cookie banner, chat widget, newsletter popup, or exit-intent modal in the reference capture; do not add any.
- No dark-mode toggle; the cream and plum scheme is fixed.
- No map, no address block, no phone number; contact is the form plus one fictional email.

## Build

Build as a single static page (semantic HTML, one stylesheet, one script) or a small component app; either is acceptable if the specification holds. Use CSS custom properties for the palette, clamp-based type scaling between the measured desktop sizes and mobile, IntersectionObserver for scroll reveals, WAAPI (`element.animate`) for the hero choreography so timings match the CDP rows exactly, and a requestAnimationFrame counter for the calculator. Illustrated magnet tiles are inline SVG with invented glyphs, labelled as placeholder artwork in alt text such as "Placeholder magnet tile with a star glyph". Fonts: Anton or Archivo for display, Inter for text, both freely licensed and self-hostable. No proprietary builder runtime, no external image hosts, no analytics.

## Verify

- Hero lines animate in the measured order: header pair at 600ms with 80ms stagger, text lines at 1000ms with delays 500–800ms, accent at 1200ms delay 800ms, all with the cubic-bezier curves in rows 1–5; check in DevTools Animations panel.
- Marquee loops at 10000ms linear, pauses on hover, stops under reduced motion.
- Text-roll hover shows 200ms segments with 50ms stagger; scroll reveals fire once at 200ms with 150ms stagger.
- Tab switch, accordion, and calculator all work by keyboard; calculator numerals count over about 600ms and its footnote contains no currency symbol.
- At 390px wide there is no horizontal scrollbar, the hero word crops inside its section, and tap targets are at least 44px.
- Search the built files for the reference brand name, real artist or festival names, currency symbols, and non-English copy: zero hits outside the source URL in this prompt's header.
- With `prefers-reduced-motion: reduce` emulated, every section is fully visible with no looping or rolling motion.

Honest caveats: the reference is a site-builder page whose markup triplicates content per breakpoint and whose motion is almost entirely JS-driven WAAPI; secondary reveal timings beyond the CDP-captured hero, hover, and scroll rows are taken from declared JS literals and labelled as such, so exact per-element assignment of every declared curve could not be verified element by element. Colours and sizes are measured from served styles; the display typeface is licensed, so the substitute will differ in letterforms while keeping size, weight contrast, and uppercase poster character. Calculator figures in the rebuild are fictional and illustrative.
