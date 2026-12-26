---
title: "Varra Studio — Interface Designer and Creative Developer"
sourceUrl: https://bleibtgleich.dev/
siteType: Portfolio
author: tole
tags: [portfolio, theme-switcher, awards-list, globe-gallery, fluid-reveal]
---

# Varra Studio — Interface Designer and Creative Developer

## Role

You are a front-end developer rebuilding a single-page portfolio homepage for a fictional interface designer and creative developer. Work from this specification only. Recreate the layout, hierarchy, spacing rhythm, typography character, colour behaviour, and motion described below using invented placeholder content. Do not fetch, copy, or hot-link any asset, copy, logo, photograph, project cover, certificate, or name from the reference; every person, project, award, address, and link in the build is fictional and points at an `.example` destination or a local placeholder box.

## Goal

Build one long, grid-ruled portfolio page that behaves like a piece of precision machinery with a sense of humour. A percentage preloader counts up while a hairline progress rule grows. A compact pill menu button opens a fan of large numbered link cards. The hero states a role, a city, and a collaborator in small type, then sets the designer's name and discipline in very large, tight, medium-weight grotesque lines. A row of five square theme swatches recolours the entire page — ground, ink-adjacent surfaces, navigation, and favicon-equivalent accent — in one click. A short manifesto statement sits above a fluid, pointer-reactive reveal block and a full-viewport orbit of project tiles. Featured work is presented as a rotating globe of project covers on desktop and as a plain stacked list on mobile. An awards ledger lists thirteen honours by year; hovering a row wipes a certificate image up over the table. The footer turns a sentence about sentences into a live clock, offers a direct email link, three circular social buttons, and a cycling logo mark. A sticky name bar hugs the bottom edge throughout, its small print fading in as the visitor reaches the end. Everything is flat, hairline-ruled, and set in one grotesque family at two sizes: very large and very small.

## Rules

- Fictional content only. The designer is "Nils Varra", the studio mark is "Varra", the city is the fictional "Port Sable", projects, collaborators, awards, dates, and the email address are invented, and every outbound link uses an `.example` host (for example `https://work.varra.example/`). Never reproduce a real person, studio, client, awarding body, publication, or place name.
- No cookie, consent, privacy, or tracking banner of any kind. Do not build one, do not reserve space for one, and do not mention one in the UI.
- No external fonts, icon fonts, analytics, maps, form services, or third-party scripts. Use a system grotesque stack matching the character in §1, inline SVG for the logo mark and social glyphs, and CSS-generated placeholder boxes — each labelled as a placeholder — for every project cover and certificate.
- Motion must follow the §8A table exactly: durations, delays, staggers, and easings there are measured values, not approximations to be "improved". Where the table says "not recorded", do not invent a duration — implement the state change without a timed transition or leave it static.
- The five theme modes are functional, not decorative: choosing a swatch recolours the page ground and every surface that derives from it, marks the swatch active with a thick border, and persists the choice for the session. The default mode is the white ground.
- Respect `prefers-reduced-motion`: skip the preloader count, the gooey text reveals, the globe rotation, and the fluid simulation; show all text, tiles, and rows in their final state immediately, and make page transitions instant cross-fades with no blur.
- The page must remain readable with JavaScript disabled: hero text visible, theme swatches inert but present, featured projects listed as static placeholder boxes, award rows legible, footer and sticky name reachable in normal flow. JavaScript enhances; it must not gate content.
- Keep the document to one HTML file with embedded CSS and JS unless the host project dictates otherwise. Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), one `h1`-equivalent name block, descriptive `alt` text on placeholder artwork, and visible keyboard focus states are required.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

The page is monochrome by default and recolours as a whole in four alternate modes. Use only these measured values for chrome, text, borders, and theme grounds; placeholder project artwork may use flat tints of the same values.

- Ink: `#000` — all primary text, hairline borders at full strength, the menu button fill, and the active navigation indicator.
- Paper: `#ffffff` — the default page ground, text on ink fills, and the first theme swatch.
- Mist: `#f2f2f2` — the secondary surface behind the default theme (navigation card backing, tertiary fills at low emphasis).
- Concrete: `#bec1ca` — the second theme ground, a cool blue-grey.
- Rust: `#ff633d` — the third theme ground, a hot orange-red.
- Verdigris: `#919e44` — the fourth theme ground, a muted olive green.
- Signal red: `#d5312f` — the fifth theme ground, a deep poster red; also the colour of the single blinking word in the sticky bar.

Secondary text and hairlines are the ink at reduced opacity (roughly one-half for secondary copy, one-tenth for table rules), never a separate grey hex. In the four coloured modes the ink stays `#000` and the ground changes; surfaces that were mist become a slightly deepened shade of the active ground, derived by overlaying ink at low opacity rather than by introducing new hex values. The five theme swatches are bordered squares showing, in order, paper, concrete, rust, verdigris, and signal red.

### Type

One grotesque family does everything, in a single medium weight (500). Its character: a neutral, Swiss-inflected grotesque with a fairly tall x-height, closed apertures, tabular-feeling numerals, and no decorative contrast — closer to a transit-signage grotesque than to a geometric sans. A system stack in that spirit is correct; do not load a webfont.

Two sizes dominate, both fluid with viewport width because the root font size is set to one percent of the viewport width and every measure is derived from a scale ratio:

- Display: about 90px at a 1440px-wide viewport, line-height 88%, letter-spacing tightly negative (roughly −0.05em). Used for the name, the discipline lines, the manifesto, the awards heading, and the footer sentence. On a 390px phone it lands near 45px with line-height 90%.
- Body/label: about 14px at desktop width, line-height about 107%, letter-spacing slightly negative. Used for everything else — navigation, meta lines, table cells, buttons, footer small print. On mobile it lands near 12px at 100% line-height.
- A mid display size near 40px at desktop width, line-height 80%, exists for secondary headings such as the featured-work title treatment where it is not set at full display size.

There is no italic, no light weight, and no uppercase tracking style; emphasis is achieved by size and placement alone. Numerals in the preloader count, menu indices, award years, and footer clock use the same family and weight as the surrounding text.

### Grid, spacing, and shape

An eight-column grid with 16px gutters (12px on mobile) underlies the whole page; a faint column overlay in the same rhythm sits behind the content during load and transitions. Page padding is 16px. The spacing scale is built from a small set of steps — 4, 8, 12, 16, 24, 32, 48, 64, 72, 96, 104, 120, 144, 192, and 240px at desktop scale — and vertical rhythm leans on the large steps: 104px and 240px gaps separate hero blocks, and the hero heading group is spaced with a gap of about 44% of viewport height between the meta row and the name. Corners are square almost everywhere. The exceptions are deliberate: the menu button and navigation indicator are fully rounded pills (16px radius at their small height), social buttons and theme-swatch inners that sit in circular holders are circles (50% radius), and small cards such as menu links and project tiles carry a modest 16px or 32px radius. Hairlines are a quarter-pixel-equivalent stroke derived from the scale — visually the thinnest rule that still prints. No drop shadows except a soft inset shadow inside the circular dial holes described in §7; depth comes from overlap and motion, not elevation.

## §2 Preloader, page frame, and navigation

### Preloader

On first load a fixed, full-viewport preloader layer sits above everything (the highest stacking level on the page) and does not accept pointer events. It contains a thin vertical progress rule and a percentage count in body size, plus two short lines of small text. The count runs from 0% to 100% over 2000ms with the strong in-out easing defined in §8A, while the progress rule grows to full height over 4000ms on the same easing; the count finishing is what releases the page — the rule is a slower ambient companion, not the gate. As the count completes, it hides with the gooey text treatment of §3, and the navigation grid and menu button, which start offset from their resting places, slide home over 800ms on the ease-out curve. Scrolling is locked until the preloader releases, then smooth scrolling takes over. A returning visitor within the same session, or any visitor with reduced motion, skips straight to the settled page. If the count elements are absent, the page must still reveal itself — the preloader can never trap the content.

### Frame and smooth scroll

The whole page scrolls with an eased, slightly lagging smooth-scroll feel on desktop; anchor jumps and menu-triggered scrolls use the same easing. Scroll position resets to the top on reload rather than being restored. A slim custom scrollbar thumb appears while scrolling and fades when idle; its exact fade timing is not recorded, so keep it simple and unobtrusive. Page-to-page transitions (the menu links lead to sibling pages in the full site; in this single-page build they may point at `.example` destinations) blur the outgoing page to 24px while fading it out over 800ms on the in-out curve, then bring the incoming page in from the same blur; the cursor shows a wait state during the swap.

A playful extra exists in the reference: pressing the slash key opens a small chat bubble attached to the visitor's own cursor, and other visitors' cursors can appear as labelled arrows. In this build, implement only the local half — a slash-key bubble with a text input, styled as an ink pill with paper text, square top-left corner, 4px by 8px padding — with no network component. Its entrance timing is not recorded.

### Navigation

The navigation is a fixed top bar with 16px padding, content spaced to the edges, and pointer events only on its interactive children so the page beneath stays usable. At rest it shows a single pill button filled with ink and labelled "Menu" in paper body text, padded 4px by 8px. The label is a rolling text link: its characters are split and masked so label changes roll vertically (see §8A).

Clicking the button opens a group of four large link cards — Home, Work, Contact, and Experiments — each roughly 320 by 180px at desktop scale, numbered 1, 2, 3 (the fourth is unnumbered), with the link word repeated as a rolling label inside. The cards reveal with a clip-path wipe: on desktop each card unclips from the bottom edge upward, staggered from last to first; the fourth card additionally rises from below. Opening takes 800ms per card on the ease-out curve with the stagger spread across the group; the button label rolls to "Close". Closing reverses the wipe from the top over 400ms on the ease-in curve, staggered first to last, and the label rolls back to "Menu". On mobile the wipe direction rotates ninety degrees: cards unclip from the right edge, staggered first to last on open and last to first on close. Scrolling more than about 10px while the menu is open closes it automatically. The current page's card carries a filled indicator dot in ink; inactive indicators are hollow. Menu cards sit on the mist surface in the default theme and on a deepened shade of the active ground in coloured modes.

## §3 Intro hero

The first section is a tall intro built on the eight-column grid. Near the top, a small logo mark — an abstract geometric glyph drawn as a single SVG path inside a square holder — reveals by unclipping downward over 800ms, after which the path itself morphs from a plain rectangle (95 by 160 units) into the final glyph shape over 1200ms, both on the ease-out curve. Beside the hero heading block, a meta column in body size reads, in three short stacks: the role ("Interface Designer" over "& Creative Developer"), the base ("Based in Port Sable"), and the current collaboration ("Working with" over the fictional studio name, set as a rolling text link). The heading group is pushed down by a gap of about 44% of viewport height, so the first screen is mostly empty ground, meta text, and anticipation.

The name block sets the designer's first and family names as two display lines. Below it, after an 8px step, the discipline block sets four display lines — a verb, a noun, and two hyphenated fragments in the reference manner, for example "Design / Digital / Products, / Interfaces & / Site / builds." — with the third group offset right by 120px and a 104px bottom margin. Every display line enters with the signature gooey reveal: the line is split, given an SVG blur-and-contrast filter, and resolves from a heavy blur (standard deviation 50, contrast matrix amplified) to sharp type over 1200ms on the ease-out curve, lines staggered by 100ms, the whole block delayed 200ms after its trigger. Hiding reverses the effect faster, over 400ms. The visual result is letters that condense out of fog rather than sliding or fading. Body-size blocks use a simpler cousin: fade in from 20px blur over 1200ms with a soft ease-out, and hide over 400ms.

Under the discipline block sits the theme row (§4), then a body-size paragraph of three lines describing the practice — websites, products, and digital systems, with a focus on clarity, performance, and usability — capped by a display-size manifesto of four short lines ("the / best / ideas deserve / execution." in spirit; write a fictional equivalent such as "good / tools deserve / careful / hands."). A small "© '26" mark sits in the grid near the manifesto. The intro's lower half is given to the fluid reveal block and the orbit of project tiles described in §4, so the hero flows directly into work without a section break.

## §4 Theme switcher, fluid reveal, and orbit tiles

### Theme switcher

Five square swatches sit in a grid row, each cell one grid column wide (about 162px at desktop scale, about 113px on mobile), filled with the tertiary surface, the swatch itself centred inside. In order they offer paper, concrete, rust, verdigris, and signal red. The active swatch carries a thick border in its own colour (about 0.55rem at desktop scale, much thicker on mobile); inactive swatches carry a hairline border. Clicking a swatch recolours the entire page ground to that mode, updates every derived surface, swaps the favicon-equivalent accent, and stores the choice for the session so a reload keeps it. On desktop, hovering a swatch scales its inner square to 1.125 over 600ms on the in-out curve. The recolour itself is a hard cut of the ground with surfaces transitioning their background over 400ms on the ease-out curve where they are table-like cells; do not cross-fade the whole page.

### Fluid reveal block

Below the manifesto paragraph, a full-width reveal block holds a canvas layered above a cover image. On desktop only (above 991px), the canvas runs a fluid simulation in the page-ground colour: moving the pointer through the block throws dye-like disturbances that spread, wobble, and decay, gradually wiping the cover away to expose the placeholder artwork beneath, with a grain texture and a soft fade at the bottom edge. The simulation's internal constants are tuned so a single sweep opens a readable window that slowly closes again. Exact pointer-to-clear timing is not recorded; implement a lightweight canvas approximation with the same behaviour — pointer velocity injects disturbance, disturbance decays over roughly a second, the mask colour always matches the active theme ground and re-syncs when the theme changes. On mobile the block is a static placeholder image with no canvas.

### Orbit tiles

The intro ends with a full-viewport-height orbit stage, overflow clipped, centring a collection of four project tiles. Each tile is a demo card with a cover placeholder image; the tiles are arranged around a centre point and drift or rotate slowly as a group, responding to drag with inertia. The precise orbit period and drag physics are not recorded; implement a slow continuous rotation that pauses on hover, tiles counter-rotated so covers stay upright, and pointer drag that spins the ring with decaying momentum. Tiles are links to `.example` project pages. On mobile the orbit remains but tiles shrink to fit the narrower stage; if space forces a choice, a two-by-two grid of the same four tiles is an acceptable fallback, labelled honestly in the build notes.

## §5 Featured work

The featured section opens with a heading row: the word "Work" at display or mid-display size, a year range ("24–26" in spirit; use a fictional "23–26"), and an "All Works" rolling text link. On desktop, the centrepiece is a globe: sixteen project covers from a hidden database list are mapped as cards onto a rotating sphere rendered on a WebGL-style canvas. The globe reveals over 1400ms when it enters the viewport and hides over 600ms when it leaves; it rotates continuously, cards split apart and regroup as the visitor scrolls through the section, and the heading width animates in sympathy with the globe's presence. The exact rotation speed and card-split choreography are not recorded beyond those reveal and hide durations; implement a steady slow rotation, pointer drag to spin with inertia, and a scroll-linked scale or spread of the cards. Each card is a labelled placeholder box with a fictional project title beneath or overlaid. Sixteen covers are present in the database even though only the front hemisphere is readable at once; duplicates in the list are intentional filler and may repeat.

On mobile (991px and below) the globe is not initialised at all. A separate mobile featured section, hidden on desktop, presents the same heading row and the same sixteen covers as a simple stacked or two-column list of placeholder tiles with titles. Only one of the two featured sections is ever visible; they are duplicates in content, not a sequence. The "All Works" link appears in both.

## §6 Awards and recognitions

The awards section is headed by three display lines — "Awards / & / Recog- / nitions" with the hyphenated break preserved as a typographic joke; a fictional equivalent such as "Honours / & / Recog- / nition" is acceptable if the break survives. Below, a ledger table lists thirteen award rows grouped by year. Each row is a set of cells separated by hairline rules at one-tenth ink opacity, cell padding 4px, body-size text throughout. Columns carry, in order, the year mark (for example '23, '24, '26, shown once per group), the project or portfolio name with its year suffix, the awarding body (fictional names only, such as "Northlight Annual", "Interface Gallery", "Motion Society"), and the honour ("Site of the Day", "Developer Award", "Portfolio Honours", "Typography Honour", "Weekly Pick"). Ten of the thirteen rows have a certificate image attached.

Hovering a row on desktop does two things. The row's cells fill instantly with the tertiary surface — the background transition is 0ms on hover-in, then eases back over 400ms on the ease-out curve when the pointer leaves. Simultaneously the row's certificate wipes up over the table: it starts clipped away from the top (inset 100% from the top) at 0.9 scale, and animates to fully unclipped at scale 1 over 400ms on the ease-out curve, stacking above previously shown certificates in the order hovered. Leaving the row wipes it away downward — clipped from the bottom — over the same 400ms. Rows without certificates only fill. On touch devices there is no hover; rows are static and certificates stay hidden, which is acceptable and should not be replaced with tap-to-open behaviour that shifts layout.

## §7 Footer and sticky name bar

### Footer

The footer ground matches the active theme. It opens with a display-size sentence broken across lines — in spirit, "Everything / that exists / had first / existed as / ( 00 ) : 00 : / nothing / more / than a / sentence." — where the parenthesised figures are a live clock: hours and minutes of the visitor's local time, updating every minute, set in the same display size and weight as the words around them. Write a fictional sentence of the same shape, keeping the clock embedded mid-sentence. Below, a body-size block states availability ("Available for / selected projects"), then "Write directly to:" and the email address as a rolling text link to a `mailto:` at an `.example` host. Three circular social buttons sit in a row; each is an ink-outlined circle with a small glyph, and on desktop hover the button scales to 0.9 over 300ms with a plain ease while its glyph colour flips instantly to the ground colour against an ink fill. A logo mark near the footer cycles through nine variants — the same glyph redrawn in different weights or crops — advancing every 5000ms and also on click, each swap a hard cut with no transition. Footer padding is 16px with a deep 120px bottom pad so the sticky bar never covers the last line. A circular dial motif — a large ring with nine items placed around its circumference at 30-degree steps, each item counter-rotated upright, with inset-shadowed circular holes — appears in the contact area of the full site; in this single-page build it may be represented as a static decorative ring behind the email block, or omitted and noted under "What does not exist". Do not invent dial interactions beyond a slow rotation, whose period is not recorded.

### Sticky name bar

A sticky bar hugs the bottom of the viewport for the whole page: height about 104px on desktop, 72px fixed on mobile, 16px side and bottom padding, pointer events off except on its link. It carries the designer's name split into two display fragments at opposite ends ("Varra" left, "Studio" right, in spirit), with small print between and beneath: the copyright line and a two-word tagline whose second word — a mild, funny adjective such as "stubbornness" in "made with stubbornness" — blinks in signal red. The bar's inner content starts at 0.1 opacity and resolves to full as the visitor reaches the bottom of the page; the exact scroll mapping is not recorded, so tie opacity linearly to scroll progress through the final section. The blinking word, once the bar has fully triggered, waits, then blinks three times at 80ms steps in signal red, pauses two seconds, and repeats; it never blinks under reduced motion. The name fragments are a link back to the top.

## §8A Motion Table

Evidence labels: "measured CSS" means the value was read from the homepage's own stylesheet; "JS literal" means the value was read from the homepage's own script constants and tween definitions; "CDP rendered" means the animation was observed starting in a rendered capture. The shared timing scale is 200 / 400 / 800 / 1200ms with a 600ms default, a 100ms stagger unit, and a 200ms reveal delay. The shared easings are: ease-out `cubic-bezier(0.25, 1, 0.5, 1)`, ease-in `cubic-bezier(0.5, 0, 0.75, 0)`, in-out `cubic-bezier(0.76, 0, 0.24, 1)`, plain `cubic-bezier(0.25, 0.1, 0.25, 1)`, and a write ease `cubic-bezier(0.333, 0, 0.667, 1)` reserved for handwriting-style strokes.

| Trigger | Element | Effect | Duration | Delay / stagger | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| First load | Preloader count | Counts 0% to 100% | 2000ms | none | in-out | JS literal |
| First load | Preloader progress rule | Grows to full height | 4000ms | none | in-out | JS literal |
| Count completes | Navigation grid and menu button | Slide from offset to resting place | 800ms | none | ease-out | JS literal |
| Section enters | Display text lines | Gooey blur resolve, blur 50 to 0 | 1200ms | 200ms delay, 100ms per line | ease-out | JS literal |
| Section leaves / hide | Display text lines | Gooey blur dissolve | 400ms | none | ease-in character | JS literal |
| Section enters | Body-size blocks | Fade in from 20px blur | 1200ms | 200ms delay, 100ms stagger | soft ease-out | JS literal |
| Hide | Body-size blocks | Fade out to 20px blur | 400ms | half stagger | soft ease-in | JS literal |
| Reveal / label change | Rolling link characters | Rise from masked below, y 100% to 0 | 400ms | 75ms total spread | in-out | JS literal |
| Hide | Rolling link characters | Exit upward, y 0 to −100% | 400ms | 75ms total spread | in-out | JS literal |
| Load | Logo mark holder | Unclips downward | 800ms | none | ease-out | JS literal |
| Logo unclip completes | Logo glyph path | Morphs rectangle to final glyph | 1200ms | chained | ease-out | JS literal |
| Menu button click | Menu link cards | Clip wipe open, staggered | 800ms | stagger spread across group | ease-out | JS literal |
| Menu close / scroll | Menu link cards | Clip wipe closed, staggered | 400ms | 100ms each | ease-in | JS literal |
| Hover (desktop) | Theme swatch inner | Scales to 1.125 | 600ms | none | in-out | measured CSS |
| Theme click | Page ground and surfaces | Recolour; cell backgrounds ease | 400ms | none | ease-out | measured CSS |
| Pointer move (desktop) | Fluid canvas | Dye disturbance spreads and decays | not recorded | none | not recorded | JS literal (behaviour only) |
| Drag / idle | Orbit tile ring | Slow rotation with inertia | not recorded | none | not recorded | JS literal (behaviour only) |
| Globe enters viewport | Featured globe | Reveal | 1400ms | none | not recorded | JS literal |
| Globe leaves viewport | Featured globe | Hide | 600ms | none | not recorded | JS literal |
| Hover (desktop) | Award row cells | Background fill in | 0ms | none | none | measured CSS |
| Pointer leaves row | Award row cells | Background fill out | 400ms | none | ease-out | CDP rendered |
| Hover (desktop) | Award certificate | Wipes up, scale 0.9 to 1 | 400ms | none | ease-out | JS literal |
| Pointer leaves row | Award certificate | Wipes away downward, scale to 0.9 | 400ms | none | ease-out | JS literal |
| Hover (desktop) | Social button | Scales to 0.9 | 300ms | none | plain ease | CDP rendered |
| Interval / click | Footer logo variants | Hard-cut cycle of nine marks | 5000ms interval | none | none | JS literal |
| Bar triggered, repeating | Sticky tagline word | Three red blinks, 80ms steps, 2s pause | 80ms per step | 3200ms initial wait | none | JS literal |
| Page transition | Outgoing / incoming page | Blur to 24px and fade, then reverse | 800ms each | sequential | in-out | JS literal |
| Scroll | Sticky bar inner | Opacity 0.1 to full near page end | not recorded | scroll-linked | not recorded | measured CSS (start state) |
| Hover (desktop) | Underline links | Background-size sweep | 600ms | none | in-out | measured CSS |
| Any | Loading spinner (utility) | Rotation loop | 800ms | infinite | linear | measured CSS |

## Responsive

Breakpoints measured in the stylesheet are 991px (the main desktop/mobile divide), 767px, and 479px, with matching min-width queries at 992px and 768px. Above 991px: eight-column grid, 16px gutters, display type near 90px at 1440px width, globe featured section visible, fluid canvas active, hover states live, sticky bar sticky at 104px. At 991px and below: the scale ratio changes so display type lands near 45px on a 390px phone and body text near 12px, gutters narrow to 12px, the globe is replaced by the mobile featured list, the fluid block becomes static, menu cards wipe from the right instead of the bottom, theme swatch cells shrink, the sticky bar becomes fixed at 72px, and hover-only effects (certificates, swatch scale, social scale) simply do not occur. The 767px and 479px steps further compress multi-column rows; their exact per-component behaviour beyond the scale change is not recorded, so collapse secondary columns to a single stack at 767px and keep the awards table horizontally scrollable rather than crushing its cells at 479px. Because type is viewport-derived, intermediate widths scale continuously between the two regimes; there is no fixed container max-width to honour. Landscape phones and tablet widths between 768px and 991px follow the mobile rules — this is verified by the breakpoint structure, not by a separate tablet layout.

## What does not exist

- No cookie, consent, privacy, or tracking banner, and no reserved space for one.
- No real multiplayer cursor presence, chat backend, or websocket connection; only the local slash-key bubble is built.
- No working contact form, booking flow, shop, cart, search, or account system; contact is a single email link.
- No blog, journal, or article index on this page; menu destinations beyond the homepage are `.example` placeholders.
- No video, audio, autoplay media, or sound of any kind.
- No dark-mode toggle separate from the five theme swatches; the swatches are the only colour control.
- No pagination, filtering, or sorting on the awards ledger or featured work within this page.
- No testimonial carousel, client logo wall, pricing table, or services accordion.
- No footer sitemap beyond the email link, three social buttons, logo cycle, and small print.
- If the circular dial is omitted, it belongs on this list for that build; do not half-build its interactions.

## Build

Build one self-contained HTML file. Structure: preloader layer, fixed navigation, main containing intro (logo, meta, name, discipline, theme row, paragraph, manifesto, fluid block, orbit stage), featured section (desktop globe) plus its mobile twin, awards section, footer, and the sticky name bar. Define the palette, spacing steps, timing scale (200 / 400 / 800 / 1200ms, 600ms default), and the five easings as CSS custom properties and reuse them everywhere; the script should read the same constants rather than re-declaring divergent numbers. Set the root font size from viewport width and derive display and body sizes from the scale ratio so the fluid type behaviour matches §1 at both 1440px and 390px. Implement text splitting for display lines and rolling links with accessible names preserved on the parent element; the gooey reveal uses an SVG filter per line that is removed once the line is sharp. The globe may be a canvas sphere with cards projected onto it or a CSS 3D approximation, provided sixteen labelled placeholder covers rotate as one body, drag spins with inertia, and the 1400ms reveal / 600ms hide are honoured. The fluid block is a desktop-only canvas mask in the active ground colour over a placeholder cover. Theme switching sets a mode attribute on the root, swaps the ground and derived surfaces, updates the active swatch border and favicon accent, and persists to session storage. Smooth scrolling must yield to reduced-motion and to keyboard navigation. All placeholder artwork is generated locally — flat tints of the seven palette values with a visible "placeholder" label and fictional project title — never hot-linked.

## Verify

- Header, title, and every name, project, award, and address are fictional; the only real URL in the file is the source reference, and all build links use `.example` hosts.
- Exactly the seven palette values appear as hex colours in the build; secondary text and hairlines are ink at reduced opacity.
- At 1440px wide, display type measures about 90px and body text about 14px; at 390px, about 45px and 12px; no horizontal scrollbar at either width.
- Preloader counts to 100% in about two seconds, releases scroll, and never traps content if its elements are removed or reduced motion is on.
- Menu opens with the staggered clip wipe in about 800ms, closes in about 400ms, closes on scroll, and the button label rolls between "Menu" and "Close"; mobile wipe comes from the right.
- Each theme swatch recolours the whole page, marks itself active, and survives a reload within the session; the fluid mask and sticky bar follow the active ground.
- Display lines resolve from blur with the gooey treatment; rolling links rise character by character; no invented durations appear where §8A says "not recorded".
- Desktop shows the rotating sixteen-cover globe and no mobile list; at 991px and below the globe is absent and the stacked list shows instead.
- Award rows fill instantly on hover, certificates wipe up in 400ms and away downward on leave, stacking in hover order; thirteen rows, ten certificates.
- Footer clock shows the visitor's local time inside the sentence and updates each minute; logo variants cycle every five seconds and on click; social buttons scale on hover.
- Sticky bar stays at the bottom, resolves from faint to full near the page end, and its tagline word blinks red in threes; nothing blinks under reduced motion.
- Keyboard-only pass: menu, swatches, links, and social buttons are reachable with visible focus, and content is fully readable with JavaScript disabled.
