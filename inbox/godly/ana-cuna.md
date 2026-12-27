---
title: Mara Lumen — Illustration Project Index
sourceUrl: https://anacuna.com
siteType: Portfolio & Agency
author: tole
tags: [illustration, portfolio, index, playful, editorial]
---

# Mara Lumen — Illustration Project Index

## Role

You are a front-end developer rebuilding the homepage of a fictional illustrator, Mara Lumen. The page is not a conventional hero-plus-grid portfolio. It is a single, full-width index of twenty-six project rows, each row one enormous uppercase title with a small client label tucked beside it, stacked edge to edge between thin black rules under a fixed pill-button header. The playfulness lives in the motion: rows cascade up on arrival, the header pills drop in with an elastic bounce, a hovered row lifts, floods with its own pastel colour, and reveals a small illustration that rises into the row, and any title too wide for the screen slowly slides sideways on hover so its ending can be read. Every image is a labelled placeholder box; you fetch no real artwork.

## Goal

Recreate the feeling of a printed contents page that has learned to bounce. Success means: the first screen is immediately the work itself — giant titles, no hero copy, no introduction paragraph; the header reads as a row of outlined pills floating over the list; hovering any row on desktop gives three simultaneous rewards (lift, colour flood, rising illustration) without shifting the rows around it; on a phone, tapping a row activates it the same way and a circular arrow button appears as the explicit way into the project; and the whole page stays black on white with pastel colour used only as a temporary, per-project event. The footer is a single quiet line. Nothing on the page sells anything directly, even though a shop, a play page, and an about page exist in the navigation.

## Rules

- Fictional content only. The illustrator is Mara Lumen; every project title, client, publication, festival, and brand named in the index is invented (see §4 for the full fictional list). Do not use any real illustrator, client, magazine, company, or product name anywhere.
- All media are labelled placeholder boxes, for example `[ILLUSTRATION PLACEHOLDER — small spot drawing, transparent background]`. Never hotlink, embed, or imitate real artwork. The small arrow glyphs are simple drawn SVG arrows, not image files.
- Any email or link shown in the interface must use a `.example` address, for example `studio@maralumen.example` and `https://maralumen.example/shop`. Project rows link to fictional project routes such as `https://maralumen.example/project/paper-moon-festival`.
- No cookie banner, consent dialog, newsletter modal, pop-up, or tracking prompt of any kind, even though the footer carries a legal link.
- No proprietary font names. Describe and choose type by character only (see §1), using a system or openly licensed equivalent.
- Colour is restricted to the measured palette in §1 — seven hex values maximum in the whole build. Intermediate tones come from opacity variations of those colours, never from new hex values.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate — never present an estimate as measured.
- The index must remain fully usable by keyboard and touch: every row is a real link, focus produces the same lift-and-colour state as hover, and no information is available only on hover.
- Respect `prefers-reduced-motion`: replace the elastic drops, cascade, and sideways title slide with short fades, and show row colour statically on focus/active instead of animating it.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours; use opacity for everything else):

| Role | Hex | Usage |
|---|---|---|
| Ink / rules / borders | `#000` | All text, 1px row rules, pill outlines, arrow strokes |
| Paper / row base | `#fff` | Page and resting row background, pill background |
| Logo pink | `#ffc8c8` | Logo pill background on the homepage and on logo hover |
| Menu yellow | `#f9da37` | Hover flood for the middle navigation pill |
| Menu green | `#70cf9e` | Hover flood for the last navigation pill |
| Menu coral | `#ff7070` | Hover flood for the first navigation pill |
| Row pastel (representative) | `#ffc4e3` | One measured per-project row flood; other rows cycle the measured accents and their opacity tints |

An honest note on row colour: in the reference each of the twenty-six rows carries its own individual pastel flood colour, so the full set is far larger than seven. This replica deliberately restricts itself to the seven measured values above and cycles them (with opacity tints over white for paler variants) across the rows, so the effect — every row floods a different candy colour — survives without inventing unmeasured hex values. Assign colours so neighbouring rows never share one.

Type character, one voice only:

- **Grotesque sans, regular weight (400), never bold.** A neutral, slightly mechanical grotesque with even stroke weight and plain letterforms; no italics except an occasional italic word inside a project title, which is a measured styling detail worth keeping. Line-height is 1 everywhere — titles sit tight against their rules. Letter-spacing is effectively zero.
- **Project titles** are uppercase, `6.54762vw` on desktop (capped at `110px` on very wide screens), `7.8125vw` at tablet width, and `15.55556vw` in portrait phones (`7.77778vw` landscape). They never wrap: `white-space: nowrap`, one line per row, overflowing titles slide sideways instead (§5).
- **Client labels** (the small label beside each title) sit at body size, top-aligned with a small offset (`margin-top` about `12px`, `margin-left` about `8px` at desktop scale), in normal case, regular weight. The contrast between the huge title and the small client label is the page's main typographic joke — keep it.
- **Header pills and body text** share one size: `2.14286vw` desktop, capped at `36px` on very wide screens, `2.92969vw` at tablet width, `6.66667vw` portrait phone, `3.33333vw` landscape phone. Pill labels are uppercase; the logo pill carries the illustrator's name in the same size and weight as everything else — the logo is a pill, not a wordmark.
- **Footer text** is smaller: `18px` at desktop scale (`1.5625vw`), rising proportionally on smaller screens, line-height 1.125, uppercase.

Layout constants measured from the reference: header is fixed, full width, `z-index` far above the list, with side padding `1.42857vw` (`24px` at the wide cap, `3.55556vw` portrait phone) and `pointer-events: none` on the header shell with `pointer-events: all` restored on the pills themselves, so the gaps between pills let clicks fall through to the rows beneath. Pills have a `1px` black border, a fully rounded radius (`1.90476vw`, `32px` at the wide cap — effectively a capsule at any size), and padding roughly `9px 16px 7px` at desktop scale. Project rows overlap slightly with a negative bottom margin (`-1.90476vw` desktop, `-32px` wide cap, `-7.11111vw` portrait phone) so the 1px top and bottom rules of adjacent rows coincide instead of doubling. Row inner padding is about `14px 16px 2px` at desktop scale — the title nearly touches the rule below it. Breakpoints measured in the stylesheet: `1024px`, `767px` (with portrait/landscape variants), `768px`, `1280px`, `400px`, and a wide-screen cap from `1681px` where viewport-relative sizes freeze into pixel values.

## §2 Loader and first-visit entrance

On a first visit the page opens with a brief loader moment built from the header pills themselves: two pill-shaped labels (the illustrator's first name and the word "Illustration") drop in from above with an elastic ease over `1500ms`, the first after a `500ms` delay, positioned where the real logo pill will sit (side by side on desktop, stacked with an `8px` gap on narrow screens). A thin progress line (`2px` tall) grows to `200%` width over `1500ms`, then anchors to the right and shrinks to zero over `1000ms` while the header fades in instantly (`0ms` duration in the measured code — it is a switch, not a fade). The loader pills then exit upward. A returning visitor in the same session skips the loader pills and goes straight to the row cascade; reproduce that with a session flag. The exact exit timing of the loader pills was only partially legible in the measured code, so treat the exit as an estimate and mark it as such; the drop-in timings above are measured.

Immediately after (or instead of) the loader, two entrance systems run:

1. **Menu pills drop in.** Each main navigation pill starts translated up by `-200%` of its own height on desktop (`-300%` on mobile) and falls into place over `1500ms` with an elastic ease, staggered by `400ms` per pill. The bounce should overshoot visibly — this is the page's signature greeting. The logo pill and cart do not take part; they are simply present.
2. **Project rows cascade up.** The list starts invisible and non-interactive (`opacity: 0`, `pointer-events: none`). Every row is first translated down by the full height of the list, the list is switched visible, and then rows tween to `y: 0` one after another: each row's travel takes `1000ms` with a `power3.out` ease, and each successive row starts only `100ms` after the previous one begins (the measured code overlaps each tween by 90% of its duration), so twenty-six rows pour upward in a continuous waterfall lasting roughly three and a half seconds end to end. On mobile the same cascade runs, but each row additionally flashes its pastel flood colour as it lands — colour in over `200ms`, hold, then back to white over `300ms` after a `500ms` delay — because touch devices get no hover, the cascade itself shows off the colours. Only when a row's entrance completes does it become hoverable/tappable and its sideways-slide behaviour (§5) arm; the list as a whole gains pointer events as rows land.

Do not block scrolling during the entrance, and do not replay the cascade on resize or back-navigation within the session.

## §3 Header

The fixed header contains, left to right:

- **Logo pill**: the text "Mara Lumen" inside an outlined capsule, background logo pink `#ffc8c8` on this homepage (white with a pink hover flood on other pages, but this replica is the homepage, so pink at rest). It links to the homepage itself.
- **Navigation pills**, right-aligned as a group: "Shop", "Play", "About". Each is an outlined capsule on white; on hover each floods its own measured colour — Shop coral `#ff7070`, Play yellow `#f9da37`, About green `#70cf9e`. The flood is a background-colour change; its transition duration was not separately recorded, so use a short estimate (around `200ms`) and mark it as one. These pills are the ones that drop in elastically during the entrance (§2).
- **Language switch**: two small text links, "EN" and "ES", the current language visually distinguished (the reference homepage is the Spanish version with English as the alternate; in this English replica make "EN" current). No pill outline — plain text at body size. Switching language is out of scope for the replica; the links point at `.example` routes.
- **Cart**: a hand-drawn style cart outline icon (thin black stroke, two small wheel circles, roughly `26px × 28px`) with a count badge showing `0`, fixed at the top-right corner. It links to a fictional cart route. The count never changes on this page; there is no add-to-cart anywhere on the homepage.

A hidden "previous" arrow control also exists in the header markup for project pages; on the homepage it is not shown. Do not render a back arrow on the homepage. The header has no background bar, no shadow, and no border — pills float directly over the scrolling rows, and rows pass underneath them. Because the header shell ignores pointer events, only the pills, language links, and cart intercept clicks.

## §4 The project index

The body of the page is one list of twenty-six project rows, full-bleed, no side margins, no gaps. Each row is a single link containing:

- A **title** in the giant uppercase grotesque (§1), one line, never wrapping.
- A **client label** in small normal-case type immediately after the title, top-aligned.
- A **hidden illustration slot** on the right side of the row: an absolutely positioned area (about a third of the row width by default, or sized to the free space left of the title when the title is short) holding a small spot illustration placeholder, initially translated down out of the row (`translateY(200%)`) and invisible until hover (§5). The placeholder is a small drawing, roughly square, labelled `[ILLUSTRATION PLACEHOLDER — spot drawing for {project}]`.
- On mobile only, a **circular arrow button** (§6) that slides in when the row is active.

Rows rest on white with a `1px` black rule above and below. There are no thumbnails visible at rest, no dates, no categories, no descriptions, and no numbering. The list is the entire content; after the twenty-sixth row the footer follows directly.

Use exactly these twenty-six fictional projects, in this order (title — client), cycling the §1 row colours so neighbours differ:

1. Paper Moon Festival — Starlight Games
2. Annual Report of Small Joys — Filepost
3. What Makes a Marshmallow Soft — The Daily Sprout Kids
4. Pride Parade 2026 — Sneaker Union
5. Summer of the Paper Boats — The Daily Sprout
6. The Sprout Kids' Almanac — Sprout Kids
7. Among the Fireflies — The Daily Sprout
8. The Richest Gardeners in Town — Fortune Fern
9. Happy Soda — Fizz & Co.
10. Visual Identity 2026 — Harbour Sound Festival
11. News and Coffee — News and Coffee
12. Telescope Magazine — Starline Media
13. Trojan Horse Family Album — Five Corners Studio
14. Business as Usual — Fortune Fern Weekly
15. Interactive Treasure Game — Thread & Loom Group
16. Harbour Sound 18–22 — Harbour Sound Festival
17. My Festive Story — Pixelworks
18. It Is Cool to Be Kind — Filepost
19. The Harbour City Guide — Harbour Review
20. Quaran-stream Nights — Evening Weekly
21. Interactive Treasure Game II — Thread & Loom Group
22. My Therapist Is a Toaster — The Morning Retina
23. Native and Digital — The Morning Paper
24. Bookshop Tote Bag — Folio Books
25. Get Me Out of Here — Evo Bank of Ideas
26. Mode On — Stream Club

One title may contain a single italic word for flavour (measured styling allows italic inside titles); keep the rest upright. Every row links to its own fictional `.example` project route. The destination project pages themselves are out of scope — a simple placeholder page per route is acceptable, but the homepage must not depend on them.

## §5 Desktop hover behaviour

Hovering a row on a pointer device triggers four coordinated effects; leaving the row reverses them:

1. **Lift.** The row translates up by `20px` over `400ms`. Neighbouring rows do not move; the lifted row overlaps the rule above it slightly, which is intended. (A related measured state translates the row's illustration to `translateY(-32px)`; see below.)
2. **Colour flood.** The row background tweens to its assigned pastel over `100ms` — fast, almost a snap, deliberately quicker than the lift so colour leads and movement follows. On mouse-leave the background returns to white over `200ms` and the row settles back to `y: 0` over `400ms` after a `200ms` delay, so the colour drains before the row lands.
3. **Illustration rises.** The spot illustration inside the row transitions its transform over `700ms` with the CSS `ease` timing function, from `translateY(200%)` (hidden below the row) to `translateY(-32px)` (poking slightly above its resting line). This is the one effect directly confirmed in rendered capture on desktop: repeated `700ms` ease transform transitions on row images during the hover pass, with a few shortened transitions (about `120ms` and `192ms`) where a hover ended mid-flight and the transition reversed from its current position — reproduce that natural reversal by using a real CSS transition rather than a scripted tween. The illustration is pointer-events none; it never blocks the row link.
4. **Title slide for overflowing titles.** If title plus client label is wider than the viewport, the text block is armed with a slow sideways slide: on hover it translates left until the end of the client label is visible, travelling at a measured `100px` per second (duration = overflow distance ÷ 100, in seconds), linear (`power0`) easing, repeating back and forth (yoyo) for as long as the hover lasts. On mouse-leave the slide pauses where it is rather than snapping back. Titles that fit never move. This is why titles never wrap and never shrink — overflow is a feature with its own choreography.

While any row entrance or activation animation is running, pointer events on rows are temporarily disabled so hovers cannot fight the cascade. Keyboard focus on a row must produce the lift, flood, and illustration rise identically; the title slide may also run on focus.

## §6 Mobile and touch behaviour

On narrow screens the interaction model changes, because there is no hover:

- Row titles grow to `15.55556vw` portrait (`7.77778vw` landscape), so most titles overflow and the sideways slide matters more, not less.
- The spot illustration is not rendered at all on small screens (measured: row images are `display: none` in the mobile stylesheet). Do not squeeze it in; the colour flood carries the delight instead.
- **Tap to activate, arrow to enter.** Tapping a row (anywhere except the arrow button) does not navigate. It activates the row: the previously active row returns to white over `200ms` and settles to `y: 0` over `400ms`; the tapped row lifts `-20px` over `400ms` after a `200ms` delay and floods its pastel over `100ms` after the same `200ms` delay; its text block shifts right by `20vw` over `300ms` with CSS `ease`; and a square arrow panel slides in from the left edge — the panel is `20vw` wide in portrait (`10vw` landscape), white with a `1px` black right border, containing a circular outlined button (`8.88889vw` portrait, `4.44444vw` landscape, `1px` border, `50%` radius) with a small arrow glyph rotated `-45deg` (pointing up-right). The panel's slide uses a `300ms` transform transition with CSS `ease`. Tapping that arrow button is what actually navigates to the project. Tapping another row moves the active state; there is only ever one active row.
- The overflowing-title slide also runs on the active row on mobile, at the same measured `100px` per second, starting when the row is tapped and pausing when another row takes over.
- During the entrance cascade each row flashes its colour as it lands (§2), since that may be the only time some colours are seen.
- The header pills shrink proportionally (body size `6.66667vw` portrait) but remain a single row: logo left, navigation and cart right. If space is tight, the language links may drop, but the three navigation pills and cart must stay reachable without a hamburger menu — the reference has no hamburger at any width.

Honest capture note: in rendered capture the desktop viewport produced genuine animation events (the `700ms` illustration transitions), while the mobile viewport produced none — consistent with the mobile stylesheet removing the illustration and with tap-activation requiring a tap the capture did not perform on rows. Mobile timings above therefore rest on measured CSS and script values, not on rendered mobile events, and are labelled that way in §8A.

## §7 Footer

Directly after the last row, a single-line footer: left, "MARA LUMEN ILLUSTRATION © 2026" in uppercase at the smaller footer size; right, "LEGAL | COOKIES" as two plain text links separated by a pipe. Padding about `16px 24px` at desktop scale (`3.55556vw` portrait phone). No columns, no social icons, no newsletter field, no back-to-top button. The legal and cookies links point at `.example` routes; following them is out of scope, and no consent banner appears anywhere as a result of their presence.

## §8 Navigation destinations (out of scope, but acknowledged)

Shop, Play, About, the cart, and each project row lead to real destinations in the reference, but this replica is the homepage only. Provide minimal placeholder routes so no link is dead: a shop page stub, a play page stub, an about page stub, a cart stub showing an empty cart, and one project stub template reused by all twenty-six rows (title, client, one large illustration placeholder, and a back link). Keep the same header and footer on the stubs so navigation feels continuous, with the logo pill white at rest and pink on hover there. Do not build product listings, prices, checkout, games, or biography content — inventing those would exceed the measured homepage. If a stub must show a price or contact detail for layout reasons, it must be clearly fictional and any email or link must use `.example`.

## §8A Motion Table

Evidence priority: rendered capture events first, then measured CSS, then script literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it. Rendered capture summary: desktop produced 9 genuine animation-started events, all of them the row illustration transform transition; mobile produced 0. No consent, cookie, spinner, or third-party widget artifacts were present in either capture, so nothing was excluded.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Row illustration, desktop hover in/out | Transform `translateY(200%)` ↔ `translateY(-32px)` | 700 | 0 | ease | Rendered capture desktop (9 started events) + measured CSS |
| 2 | Row illustration, hover ends mid-flight | Same transition reversing from current position, shortened | about 120–192 observed | 0 | ease | Rendered capture desktop |
| 3 | Menu pills, first-visit entrance | Drop from `y: -200%` (desktop) / `-300%` (mobile) into place | 1500 | 400 stagger per pill | elastic | Script literal |
| 4 | Loader name pill, first visit | Drop from `y: -200%` | 1500 | 500 | elastic | Script literal |
| 5 | Loader progress line | Width grows to 200%, then shrinks to 0 from the right | 1500, then 1000 | 0 | not recorded | Script literal |
| 6 | Header, loader completes | Opacity to 1 | 0 | 0 | none | Script literal |
| 7 | Project rows, entrance cascade | Rise from `y:` full list height to 0 | 1000 each | next row starts 100 after previous (90% overlap) | power3.out | Script literal |
| 8 | Project row, mobile entrance landing | Background floods pastel, then returns to white | 200 in, 300 out | 500 hold before draining | not recorded | Script literal |
| 9 | Row, desktop hover | Lift to `y: -20px` | 400 | 0 | not recorded | Script literal |
| 10 | Row background, desktop hover | Flood to row pastel | 100 | 0 | not recorded | Script literal |
| 11 | Row, desktop mouse-leave | Background to white; settle to `y: 0` | 200; 400 | 0; 200 | not recorded | Script literal |
| 12 | Overflowing title block, hover (desktop) or active tap (mobile) | Slide left until label end visible, yoyo repeat, pause on leave | overflow px ÷ 100 px/s (e.g. 300px overflow = 3000) | 0 | linear (power0) | Script literal |
| 13 | Row, mobile tap activation | Lift to `y: -20px`; flood pastel | 400; 100 | 200; 200 | not recorded | Script literal |
| 14 | Previously active row, mobile | Background to white; settle to `y: 0` | 200; 400 | 0; 0 | not recorded | Script literal |
| 15 | Active row text block, mobile | Shift right `20vw` | 300 | 0 | ease | Measured CSS |
| 16 | Arrow panel, mobile active row | Slide in from left edge | 300 | 0 | ease | Measured CSS |
| 17 | Row link / arrow panel, general state changes | Transform transition | 300 | 0 | ease | Measured CSS |
| 18 | Row text block during activation animation | Transform transition | 400 | 0 | ease | Measured CSS |
| 19 | Navigation pill hover flood | Background colour change | not recorded | 0 | not recorded | Measured CSS (colour only) |
| 20 | Logo pill hover flood (non-homepage) | Background to logo pink | not recorded | 0 | not recorded | Measured CSS (colour only) |
| 21 | Loader pills exit | Rise away upward | not recorded | not recorded | not recorded | Partially legible script; estimate |
| 22 | Page transition to project/shop/play/about | — | not recorded | — | — | Not observed on homepage capture |
| 23 | Scroll-triggered motion | — | not recorded | — | — | None observed; rows animate on entrance/hover/tap only |
| 24 | Cart count change, language switch | — | not recorded | — | — | Not observed |

Notes: rows 9–14 are script tweens whose easing was not specified in the measured code, so the library default applies in the reference; in the replica use a plain ease-out and do not claim it as measured. Row 12's speed is the measured constant — implement duration from distance, never a fixed duration, so long titles slide longer at the same speed. Row 1 must be a CSS transition (not a scripted tween) to reproduce the shortened reversals in row 2.

## Responsive

Measured breakpoints: `1681px` (wide cap, viewport-relative sizes freeze to pixels: titles `110px`, body/pills `36px`, row overlap `-32px`, pill radius `32px`), `1280px`, `1024px` (tablet: titles `7.8125vw`, body `2.92969vw`, arrow panel `8.78906vw`), `768px`/`767px` (phone, with separate portrait and landscape rules), and `400px`. Verified behaviour: desktop titles `6.54762vw` with hover lift, flood, rising illustration, and title slide; portrait phone titles `15.55556vw`, body `6.66667vw`, no row illustration, tap-to-activate with a `20vw` arrow panel and `20vw` text shift; landscape phone titles `7.77778vw`, body `3.33333vw`, arrow panel `10vw`. The header never collapses into a hamburger; pills scale with viewport width instead. Rows are always full-bleed with coinciding 1px rules at every width. Honest limits: rendered capture verified desktop motion only — the mobile capture produced zero animation events, so mobile behaviour rests on measured CSS and script values; exact behaviour between `1024px` and `1280px`, foldables, and very short landscape viewports was not verified; whether the language links remain visible at the narrowest widths was not recorded. Keep tap targets at least the full row height, and never let the fixed header pills cover the first row's title at rest — the cascade starts below the header zone.

## What does not exist

- No hero section, headline, introduction, biography, or portrait on the homepage — the index starts immediately.
- No visible thumbnails at rest, no grid, no cards, no dates, categories, filters, search, or sorting.
- No cookie or consent banner, newsletter modal, chat widget, or social share buttons.
- No prices, product listings, or add-to-cart on the homepage, despite the shop link and cart icon.
- No hamburger menu, sidebar, or footer columns at any width.
- No dark mode; the page is always black on white with pastel floods.
- No real artwork, real client names, or real links — placeholders, fictional copy, and `.example` addresses only.

## Build

Single-page homepage plus minimal stub routes (§8), any modern framework or vanilla modules. Structure: a fixed header component (logo pill, navigation pills, language links, cart), a project index component driven by a data array of twenty-six fictional projects (title, client, colour from the §1 palette, slug), a footer, and a small entrance controller. Use a tween library or WAAPI for the scripted timings in §8A (elastic drops, cascade, lift/flood, title slide) and plain CSS transitions where the table says measured CSS (illustration rise, arrow panel, text shift) so mid-flight reversals behave naturally. The title slide must measure overflow at runtime and derive duration from the measured `100px` per second speed; recompute on resize and disarm when the title fits. First-visit loader state lives in session storage; repeat visits in the session skip straight to the cascade. Fonts: one openly licensed regular-weight grotesque sans, uppercase titles, line-height 1. Accessibility: rows are real links with visible focus states mirroring hover, the arrow button has an accessible label naming its project, colour is never the only signal (lift and arrow accompany it), and `prefers-reduced-motion` replaces elastic/cascade/slide with fades. Performance: twenty-six rows is small — keep it that way; no heavy libraries beyond a tween helper, placeholders instead of image downloads, and pause the title slide when the row is off-screen or the tab is hidden.

## Verify

1. First visit: loader pills drop in elastically over `1500ms` (first after `500ms`), progress line grows and drains, menu pills drop from `-200%` over `1500ms` with `400ms` stagger and visible overshoot; a same-session reload skips the loader.
2. Cascade: rows pour up from below, each travelling `1000ms` with `power3.out`, successive rows starting `100ms` apart; on mobile each row flashes its pastel (`200ms` in, `500ms` hold, `300ms` out) as it lands; rows are not interactive until landed.
3. Header: logo pill pink at rest, navigation pills flood coral/yellow/green on hover, cart shows `0`, clicks pass through header gaps to rows beneath, no hamburger at any width.
4. Desktop hover: row lifts `20px` over `400ms`, floods pastel over `100ms`, illustration rises over `700ms` ease to `translateY(-32px)` and reverses naturally (shortened) if hover ends early; leaving drains colour over `200ms` and settles after a `200ms` delay.
5. Title slide: an overflowing title slides left on hover at `100px` per second, yoyos while hovered, pauses on leave; a fitting title never moves; resizing re-arms or disarms correctly.
6. Mobile: no row illustration; tapping a row lifts and floods it after `200ms`, shifts text `20vw` over `300ms`, slides in the arrow panel over `300ms`; only the arrow navigates; tapping another row moves the active state and resets the previous row.
7. Index and footer: exactly twenty-six fictional rows, giant uppercase titles with small client labels, coinciding 1px rules, neighbouring row colours differ, footer is one line with legal/cookies links and no banner appears.
8. Content audit: no real illustrator/client/brand names, no real artwork, every link and email is `.example`, and the build contains at most the seven measured hex values from §1 plus opacity variants.
