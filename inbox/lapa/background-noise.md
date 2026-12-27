---
title: Amber Frequency — Growth Consultancy
sourceUrl: https://www.backgroundnoise.co/
siteType: Agency & Studio
author: tole
tags: agency, consultancy, brutalist, grid, animated
---

# Amber Frequency — Growth Consultancy

## Role

You are a front-end developer building the homepage for Amber Frequency, a fictional independent marketing and business-growth consultancy. The page is a loud, hard-edged, grid-ruled poster that happens to scroll: a near-black violet ground, off-white hairlines everywhere, square corners, uppercase grotesque type, and sudden full-bleed slabs of lime, yellow, magenta, orange, and violet. A sticky bordered header sits over a hero built around a huge gradient sound-wave artwork and a one-sentence positioning statement. Below that, two rows of rotating cube faces spell out the studio's credentials in words as tall as the viewport is wide, an expertise index swaps detail panels on hover, a client logo wall fades in, and a light testimonial section auto-advances through four quotes with a progress bar before a bordered footer closes the page. Every brand, person, client, product, quote, and credit is invented. Every logo, portrait, badge, icon, and artwork is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of a consultancy that refuses to whisper. The layout is a ruled ledger — 1px off-white borders divide everything into cells, nothing is rounded, nothing floats on a shadow — and the colour arrives in flat, saturated blocks that rotate, flip, and wipe like faces of a cube. Motion is confident and mechanical: a percentage preloader with a spinning mark, split-character headline reveals, cube faces turning every couple of seconds, hover panels that invert instantly, testimonial words rolling up line by line on an eight-second cycle, and a faint animated film grain over the whole page. Success means the visitor reads the positioning in one screen, feels the grid discipline in every section, and never sees a soft edge, a muted tint, or a generic card shadow.

## Rules

- Fictional content only. The consultancy is "Amber Frequency"; its creator-campaign product is called "Pulse". Invent every client, testimonial author, role, quote, badge, and statistic. Do not use any real agency, real client, real publication, real person, or real product name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[LOGO PLACEHOLDER — fictional snack brand wordmark]`, `[ARTWORK PLACEHOLDER — gradient sound-wave bars]`, `[ICON PLACEHOLDER — arrow glyph]`. Placeholder boxes may carry flat palette colours so layout can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown must be fictional and use a `.example` address, for example `hello@amberfrequency.example` and `https://amberfrequency.example/about`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, chat widget, or tracking prompt of any kind, even as a visual imitation.
- No proprietary font names. Describe and implement type by character only (see §1) using an openly licensed grotesque sans or a system equivalent.
- Colour is restricted to the seven measured values in §1. Do not invent tints, greys, or accent colours; translucent variants are the same colours at reduced opacity, and saturated colour appears only as flat slabs, gradient text/artwork, and placeholder fills.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- The page scrolls vertically with smoothed scrolling; the header sticks. Every hover effect needs a tap and focus equivalent, the testimonial carousel needs working previous/next controls, and no content may depend on animation to become visible.

# Replica Specification

## §1 Palette and type

Measured palette — seven colours, used flat and at full strength:

| Role | Hex | Usage |
|---|---|---|
| Ink violet-black | `#1b152b` | Page ground, dark text on light slabs, header ground |
| Off-white | `#f5f5f5` | Primary text on dark, hairline borders, light section ground |
| Acid lime | `#b8ff12` | Hero statement text, call-to-action slab, cube face, active states |
| Signal yellow | `#fff42c` | Cube face, footer contact slab, gradient stop |
| Magenta | `#e934d4` | Cube face, hover slab, gradient stop |
| Deep violet | `#5214e1` | Cube face, progress bars, testimonial artwork ground, gradient end |
| Tangerine | `#ff8d0a` | Cube icon faces, hover slab, gradient stop |

The dark sections are ink with off-white text and off-white 1px rules; the testimonial section inverts to off-white ground with ink text. The five saturated colours appear as solid rectangular slabs and as a single vertical gradient — magenta at the top, through yellow and lime, then tangerine, ending in deep violet — used for the hero sound-wave artwork and for the word "Pulse" wherever it appears as gradient text. There are no other gradients, no shadows, and no rounded corners anywhere in the chrome; the only radius in the system is a small 1.2rem rounding reserved for embedded video-style placeholders, which the homepage does not use. Borders are always 1px solid off-white on dark and 1px solid ink or off-white-at-low-opacity on light. A fixed film-grain overlay at about 5–10% opacity sits above everything, pointer-transparent.

Type character, one family voice with weight contrast:

- A clean grotesque sans-serif with neutral apertures and a slightly condensed display cut, used at medium weight (500) for almost everything, a semibold cut for the preloader name and expertise headings (about 700 there), and never italic. Headlines and labels are uppercase; body copy is sentence case only inside testimonial quotes and detail lists.
- The root font size is fluid: `clamp(10px, 100vw / 1440 * 10, 16px)`, so 1rem is 10px on a 1440px screen and every rem measurement scales with viewport width between the clamps. Line-height is 1 by default; paragraphs carry slight letter-spacing (about 0.04em).
- Base text and links: 1.6rem. Navigation and footer links: 1.4rem, uppercase, weight 500. Small labels: 1.2–1.4rem uppercase.
- Hero statement: 3.2rem, weight 500, line-height 1.1, uppercase, acid lime, with two words ("women-led" and "multicultural" in the fictional copy) picked out in a heavier weight.
- Section headings ("Expertise", "Our clients", "Testimonials"): 6.4rem, weight 500, line-height 1.5, uppercase; the testimonial and client headings are centred with 5rem vertical padding.
- Cube words: 13.5vw, weight 500, line-height 1, uppercase, ink on saturated slabs.
- Expertise headings: `min(3.2rem, 3.2vw)`, weight 700, uppercase, 4rem padding. Expertise detail list items: `min(2.25rem, 2.25vw)`, line-height 1.3, uppercase.
- Testimonial names: 4rem, weight 500, line-height 1.3, uppercase. Roles and brands: about 2rem uppercase. Quotes: 2rem, weight 500, line-height 1.5, uppercase, letter-spacing 1px.
- Footer: small lime line at 1.6rem uppercase; the big "Contact us" line at 7.2rem, weight 500, uppercase; footer links 1.4rem uppercase in cells at least 5.3rem tall.
- Preloader name: 4.8rem uppercase; preloader sub-line 1.5rem weight 500; percentage count 2rem weight 500.
- Layout rhythm: page side padding is `max(10px, 4vw)`; the header is `max(56px, 5.6rem)` tall; square cells of 5rem recur for icon buttons and arrows; section vertical padding is generous (7–10rem) while internal cells stay tight and ruled.

## §2 Preloader, grain, and page transition

On first load a full-screen ink preloader covers the page. Centred in it is a bordered composition: a square bordered cell (3rem padding) holding a mark placeholder about 8.3rem square, a percentage count in its own bordered strip sitting directly above the cell (1rem padding, 2rem type), and a bordered text block beside it with the studio name at 4.8rem uppercase over the positioning sub-line at 1.5rem, both on single nowrap lines. The count and mark cell start scaled to zero. As assets report loaded, the count climbs to 100%; then the count and mark scale up to full size while the mark rotates a full turn, the count strip collapses to zero height and fades, the mark rotates another full turn, and finally the preloader fades out as the hero artwork scales up from 0.3 and fades in, the hero statement block and header slide up into place, and the hero button row grows to its natural height (see §8A). On repeat views in the same session the preloader is skipped and the hero elements settle in directly with a longer exponential ease. The preloader never blocks content if assets stall: it is a loading artifact, not a gate, and it must not reappear on in-page navigation.

Two permanent atmosphere layers sit above the page. The first is the film grain: a fixed full-viewport canvas of random monochrome speckle, redrawn at a random offset every animation frame, at roughly 10% opacity on desktop and 5% on smaller screens, pointer-transparent, above all content including the header. The second is a page-transition curtain: a fixed ink panel, clipped away to nothing at rest (`inset(0 0 100%)`), that wipes down to cover the screen when leaving for another page and wipes away on arrival; on the homepage itself it rests invisible. Neither layer intercepts clicks, and both are removed entirely under reduced-motion preferences.

## §3 Header

The header is a sticky bordered bar, inset by the page side padding, with a top margin equal to that padding (`max(10px, 4vw)`) and sticking 10px from the viewport top. It is `max(56px, 5.6rem)` tall, ink ground, 1px off-white border on all sides, and laid out as a flex row: a 6.6rem square logo cell at the left, divided from the rest by a 1px rule, holding a centred mark placeholder about 32px tall; then a five-column grid of equal navigation cells filling the remaining width, each cell divided by a 1px rule, its label centred, 1.4rem uppercase weight 500. The five fictional labels are "About Amber", "Testimonials", "Case Studies", "Journal", and "Pulse". A sixth cell at the right end is the call to action, "Get in Touch", rendered as an acid-lime slab with ink text; on hover its ground shifts to magenta over 350ms. The current-page link, where applicable, is acid lime text. Navigation labels reveal on load by rising from behind a clipped mask, staggered 100ms apart over 750ms. Buttons and links across the site share a wipe-fill hover: an off-white panel slides in from below (or from the left for side-labelled buttons) over 500ms while the label colour flips to ink over 350ms, and on leave the panel exits upward (or rightward) over 500ms as the colour flips back.

Below 768px the header reorganises: the logo cell remains, a square off-white menu button (58px wide) appears at the right with a two-line glyph, and the navigation grid becomes a drop-down panel under the bar, initially clipped away to nothing. Tapping the menu button rotates the two glyph lines into an X (45° and −45°, offset 5px, 500ms) while the panel unclips downward over 750ms and its labels rise staggered; tapping again reverses the whole timeline. Panel links are 56px tall rows divided by hairlines. The call-to-action cell keeps its lime slab inside the panel.

## §4 Hero

Directly under the header, sharing its side padding and overlapping its bottom border by 1px, is a bordered ink panel with 7rem top padding and 1rem bottom padding. Centred inside, at 85% of the panel width, is the hero artwork: a wide sound-wave composition of hundreds of thin vertical bars of varying heights, filled with the five-stop vertical gradient (magenta, yellow, lime, tangerine, violet), like a frozen audio waveform or a city skyline of light. It is a labelled artwork placeholder with that gradient treatment; its gradient stops slowly breathe — each stop's offset and opacity wander randomly, yoyoing indefinitely with individual durations between about 500ms and 2500ms and staggered delays, so the colour bands drift up and down the bars like a slow equaliser. The artwork scales from 0.3 and fades in during the preloader exit (see §2).

Below the panel, a bordered statement block (side and bottom rules only) holds the positioning sentence in acid lime at 3.2rem uppercase: "An independent, women-led and multicultural marketing and business consulting agency", with "women-led" and "multicultural" in the heavier weight. The block has 2rem padding, extra on the right (4rem). It slides up from above its mask during load, and its words reveal line by line on scroll entry (see §8A). At the right end of the same ruled row sits the hero button: a 26rem × 5rem bordered cell labelled "About us" in uppercase, joined to a 5rem square cell holding an arrow icon placeholder. The button row starts at zero height and grows open during load; the button uses the standard wipe-fill hover. There is no other hero copy, no sub-headline, and no scroll indicator.

## §5 Rotating credential cubes

A section with 10rem vertical padding holds two stacked rows, each row pairing a wide word slab with a square icon slab, mirrored between rows. Row one: a flexible word cell on the left and a 21.6rem square icon cell on the right. Row two: the square icon cell on the left and the flexible word cell on the right. Each cell is 21.6rem tall, clipped, with extreme perspective so faces turn like a physical cube.

The word cells each contain two stacked faces. The top-left cell shows "Founder" in ink on signal yellow, then rotates on the X axis to "tested" in ink on acid lime, alternating forever. The bottom-right cell shows "Energy" in off-white on deep violet, right-aligned, then rotates to "Expertise" in ink on magenta, also right-aligned. Word type is 13.5vw uppercase with 3rem side padding. The icon cells each contain two faces with a centred glyph placeholder about 16rem square: top-right rotates on the Y axis between a magenta face and a tangerine face; bottom-left rotates on the Y axis in the opposite direction between tangerine and signal yellow. All four cells turn in synchrony: each flip takes 1750ms with the site's default ease, the timeline repeats indefinitely with a 500ms pause and a 500ms initial delay, and faces enter from the opposite side so the rotation reads as a continuous cube tumble rather than a swap. The words are credentials, not navigation; the cells are not links and carry no hover state.

## §6 Expertise index

The expertise section opens with the heading "Expertise" at 6.4rem uppercase, its characters rising from a clipped mask with a 20ms stagger over 1500ms when it enters the viewport. Below, with 5rem top padding, a two-column grid (1.8fr to 1fr) holds the index on the left and a detail panel on the right; the section has 10rem bottom padding.

The left column is a stack of four bordered heading cells, each `min(3.2rem, 3.2vw)` uppercase weight 700 with 4rem padding: "Research and Analytics", "Strategy", "Paid Media", and "Pulse: Performance-Based Creator Campaigns", with the word "Pulse" in gradient text. The first cell starts inverted — off-white ground, ink text — and the rest rest ink with off-white text. On desktop, hovering a heading inverts it and un-inverts the others over 250ms with a linear ease, the active heading's "Pulse" word switching to a tighter three-stop gradient; simultaneously the right panel crossfades to the matching detail over the same 250ms. Heading words also reveal line by line on scroll entry.

The right panel is a bordered box (rules on top, right, and bottom) whose four detail sheets are stacked absolutely, only the active one opaque. Each sheet has a top row — a large glyph placeholder about 19.3rem wide at the left and a 5rem square bordered arrow cell at the right — above an uppercase list at `min(2.25rem, 2.25vw)`, line-height 1.3, with 2rem side padding, and a closing link line. The four fictional sheets are:

1. Research and Analytics — Market research; Audience segmentation; Consumer journey mapping; Conversation tracking and sentiment analysis; Measurement plans; Performance reporting. Closing line: "Learn more about Pulse".
2. Strategy — Business growth strategy; Brand strategy; Content strategy; Product strategy; Commerce strategy. Closing line: "Learn more about Pulse".
3. Paid Media — Search; Social; Programmatic; Direct buys; Online video; Audio; Out of home; Print. Closing line: "Learn more about Pulse".
4. Pulse: Performance-Based Creator Campaigns — "We manage the creator workflow end to end"; Creator strategy; Creator management; Creative development; Paid amplification; Measurement and reporting. Closing line: "Learn more about Pulse".

The arrow cell in each sheet hovers to a tangerine ground over 350ms. On screens below 992px the right panel disappears and each left heading cell becomes a sticky bordered block (sticking 6.5rem from the top) with its detail list shown inline beneath an off-white inverted heading at 2rem with 2rem padding, so the four services read as a stacked, sticking accordion of sheets as the visitor scrolls.

## §7 Client wall

An ink section with 2rem top and 4rem bottom padding opens with the centred heading "Our clients" at 6.4rem uppercase, character-revealed on entry like the other section headings. Below it, a four-column grid with gaps of `max(1.6rem, 12px)` holds eleven client cells. Each cell is 16.3rem tall, bordered with off-white at low opacity, with 3rem vertical and 6rem horizontal padding, centring a fictional logo placeholder: "Northwind Pantry", "Velvet Hour", "Casa Lumen", "Fern and Field", "Orbit Snacks", "Maison Rye", "Alto Athletics", "Petal Press", "Harbor Roast", "June Botanics", and "Studio Marrow". The cells start transparent and fade-and-scale in with a 100ms stagger over 500ms when the grid reaches 65% of the viewport height, reversing when scrolled back past. Logos are monochrome placeholders; no cell is a link and none has a hover state. On small screens the grid becomes two columns with 15rem cells and 4rem padding.

## §8 Testimonials and badges

The testimonial section inverts the page: off-white ground, ink text. At its top, a badge row — four fictional award/partner badge placeholders in a centred row with 12vw column gaps, 4rem vertical padding, and an ink hairline below; badges are at most 6.5rem tall, the middle ones scaled up slightly (about 1.25× and 1.45×). Below, the centred heading "Testimonials" at 6.4rem uppercase with 5rem vertical padding, character-revealed on entry.

The carousel proper has three stacked zones. First, a header row padded 8vw each side: at the left, the current author's name at 4rem uppercase over their role and fictional brand at about 2rem uppercase; at the right, a 21vw-wide artwork cell (aspect about 260/168, minimum 195px) whose ground cycles through the palette per author — deep violet, tangerine, acid lime, magenta — centring that brand's logo placeholder with 3rem padding, flanked by two 5rem square ink arrow buttons (previous and next) with off-white glyph placeholders. Second, the quote zone: a 76%-width block padded 8vw each side holding the current quote at 2rem uppercase, letter-spacing 1px, line-height 1.5, with key phrases in a heavier weight. Third, a footer row of four equal cells, each 14rem tall with a hairline border and generous padding, centring each brand's logo placeholder; the active cell's ground clears to transparent while inactive cells sit on off-white, and a deep-violet progress bar 0.8rem tall fills along the bottom of the active cell over the full cycle.

Behaviour: the carousel auto-advances every 8000ms, wrapping around. On change, the outgoing name, role, brand, and quote words roll up out of their clipped line masks while the incoming words roll in from below, each word taking 500ms with a power1-out ease, a 7.5ms stagger, and a 400ms delay for the incoming set; the artwork cell rolls vertically with the same timing; footer cell grounds crossfade over 250ms linear; the progress bar restarts and fills linearly over 8000ms. Previous/next arrows move one step with the roll direction reversed for previous; clicking a footer cell jumps to that author and restarts the timer. The four fictional testimonials are:

1. "Mara Ellison", Head of Social, "Orbit Snacks" — "They think and dream big without compromising on details, and within a few months the measured impact was already in the millions."
2. "Devon Park", Head of Digital, "Velvet Hour" — "Unmatched dedication to our business. They operate as an in-house team, and you will not find a harder-working or more strategic partner."
3. "Priya Nair", Head of Marketing, "Fern and Field" — "Exactly what we needed. We implemented their recommendations and within three weeks new customers were up by two hundred percent."
4. "June Calloway", Co-Owner, "Casa Lumen" — "They spent an incredible amount of time learning the ins and outs of our business and tailored everything to how we actually operate."

On screens below 768px the carousel becomes a sticky stack: the arrow buttons and footer row disappear, the header row stacks vertically with the artwork cell at 20rem wide, each author's block sticks 6.5rem from the top as the next scrolls over it, and the quote sits under each author at 1.8rem with large bottom padding. The badge row wraps to two columns.

## §9 Footer

The footer returns to ink, inside the page side padding, with bottom padding of `max(20px, 5vh)`. Its top is a ruled composition: a 16rem square off-white cell at the left centring a mark placeholder; a centre column split into a 5rem bordered strip holding the positioning line in acid lime at 1.6rem uppercase ("An independent, women-led and multicultural marketing and business consulting agency") and an 11rem bordered strip holding "Contact us" at 7.2rem uppercase, centred; and a narrow right column split into a 5rem cell with a small glyph placeholder and an 11rem cell with a larger glyph placeholder, both bordered. Below, a link row: five equal bordered cells — "About Amber", "Testimonials", "Case Studies", "Journal", "Pulse" — each at least 5.3rem tall with centred 1.4rem uppercase labels, followed by a signal-yellow contact slab 5rem tall with ink text and a glyph, whose arrow nudges right twice on hover (see §8A). A wide brand artwork placeholder closes the page beneath the links. Footer links use the wipe-fill hover; the contact slab links to `https://amberfrequency.example/contact` and a mail line, if shown, reads `hello@amberfrequency.example`.

On small screens the footer recomposes: the off-white mark cell shrinks to 9rem, the big contact line moves into its own full-width 6.5rem bordered strip at 2.4rem, the right glyph column collapses to a single square cell, the link row becomes a two-column grid of 56px rows, and the wide artwork swaps to a taller mobile crop about 20rem high.

## §8A Motion Table

Evidence priority: rendered animation events first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it. The site's default scripted ease is a custom curve equivalent to cubic-bezier(0.7, 0, 0.14, 1) with a default duration of 1000ms; rows below name a different ease only where one is specified. Loading-count and font-swap artifacts are excluded from genuine motion counts.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Preloader count and mark cell, load | Scale 0→1; mark rotates 360° | 1000 (timeline at 1.2× speed) | 500 before timeline | power3-out | Script literal |
| 2 | Preloader count strip, load | Height and opacity to 0; mark rotates another 360° | 1000 (1.2× speed) | after row 1 | power3-out | Script literal |
| 3 | Hero artwork, statement, header, button, preloader exit | Artwork scale 0.3→1 and fade in; statement and header slide up; button height opens; preloader fades out | 1000 (1.2× speed); button overlaps by 500 | after row 2 | power3-out | Script literal |
| 4 | Hero elements, repeat view | Same settle without preloader | 1250 | 150 | expo-out | Script literal |
| 5 | Navigation labels, load | Rise from clipped mask | 750 | stagger 100 | default custom curve | Script literal |
| 6 | Mobile menu, toggle | Glyph lines rotate to X; panel unclips; labels rise | 500 glyph; 750 panel and labels | labels stagger 100 | default custom curve | Script literal |
| 7 | Section headings, scroll entry | Characters rise from mask, fade in | 1500 | stagger 20 per character | expo-out | Script literal |
| 8 | Statement, headings, paragraphs, scroll entry | Words rise line by line from 120% offset | 750 | delay 120 per line | power1-out | Script literal |
| 9 | Hero gradient stops, ambient | Stop offset and opacity wander, yoyo, repeat | 500–2500 randomised per stop | randomised, up to about 2000 plus 200 per stop | power1-in-out | Script literal |
| 10 | Credential cubes, ambient | Four cells flip faces (X axis words, Y axis icons), repeat | 1750 per flip | 500 initial, 500 between cycles | default custom curve | Script literal |
| 11 | Expertise heading hover, desktop | Heading invert; detail sheet crossfade | 250 | 0 | linear | Script literal |
| 12 | Client cells, scroll entry | Fade and scale in, reverse on scroll back | 500 | stagger 100 | default custom curve | Script literal |
| 13 | Testimonial change, auto or manual | Name/role/quote words roll vertically through masks | 500 | stagger 7.5 per word; incoming delay 400 | power1-out | Script literal |
| 14 | Testimonial auto-advance and progress bar | Advance cycle; violet bar fills | 8000 cycle and fill | 0 | linear fill | Script literal |
| 15 | Testimonial footer cells, change | Ground and border crossfade | 250 | 0 | linear | Script literal |
| 16 | Button wipe-fill, hover in/out | Off-white panel slides in from below/left, exits up/right | 500 | 0 | default custom curve | Script literal |
| 17 | Button label colour, hover in/out | Colour flips to ink and back | 350 | 0 | default custom curve | Script literal |
| 18 | Call-to-action and arrow cells, hover | Ground colour change (lime→magenta; arrow→tangerine) | 350 | 0 | ease-out | Rendered desktop + mobile |
| 19 | Text link underline, hover | 1px underline scaleX wipe, origin flips | 700 | 0 | cubic-bezier(0.19, 1, 0.22, 1) | Stylesheet measured |
| 20 | Footer contact arrow, hover | Nudges right 10px twice and returns | 750 | 0 | ease-in-out | Stylesheet measured |
| 21 | Film grain, ambient | Speckle canvas redrawn at random offset each frame | per frame, not recorded as ms | 0 | — | Script literal |
| 22 | Smooth scrolling | Eased scroll following wheel/touch | not recorded | 0 | not recorded | Script literal |
| 23 | Page transition curtain, navigation | Ink panel clip wipe down/up | not recorded | 0 | not recorded | Stylesheet measured (rest state only) |
| 24 | Persona card levitation and flip (dormant markup, not rendered) | Card floats and tilts; click flips 180° | 5000 levitate loop; 1250 flip | 0 | ease-in-out levitate; default flip | Stylesheet + script literal |

Notes: two motion families dominate. Ambient loops — the breathing gradient, the 1750ms cube tumble, the grain — run constantly and give the page its pulse, while interface motion is fast and linear-edged: 250ms expertise inversions, 350ms colour flips, 500ms wipe fills. Reveals are the slow layer: 1500ms character rises for headings, 750ms word rises for paragraphs, and the preloader's three 1000ms phases at 1.2× speed. The testimonial carousel is the only timed content change, locked to its 8000ms progress bar.

## Responsive

Measured breakpoints: 991px and 992px for tablet layout changes, 767px/768px for the main mobile change, and 479px/480px for small phones. The fluid root font size (`clamp(10px, 100vw / 1440 * 10, 16px)`) scales all rem measurements continuously between breakpoints.

- **992px and wider**: full desktop layout — five-cell header grid plus call to action, expertise hover index with right detail panel, testimonial carousel with arrows and footer cells, four-column client grid, cube rows at 21.6rem.
- **991px and below**: expertise right panel hides; heading cells become sticky stacked sheets with inline detail lists and inverted off-white headings; section headings drop to 5rem, then `max(6.5vw, 3rem)`; hero statement drops to 2rem; cube cells drop to 14rem with words at 11.5vw; client cells drop to 12rem.
- **767px and below**: header gains the menu button and drop-down panel; hero statement 1.35rem, statement padding tightens, hero button goes full width; cube section padding 5rem, cells 22vw, words 12.5vw; client grid two columns; testimonial becomes the sticky author stack with no arrows or footer row; badge row two columns; footer recomposes as in §9; grain opacity drops to about 5%.
- **479px and below**: smallest type steps (footer contact line 2rem, footer links 1.4rem in two columns), client cells 13rem with tighter gaps, badge gaps tighten, expertise detail text 1.6rem.
- **Pointer capability**: expertise inversion, wipe-fill hovers, and underline wipes apply under hover-capable pointers. On touch, expertise sheets are all readable in the sticky stack, testimonial authors are all reachable by scrolling, and the menu, arrows-equivalent scrolling, and every link remain tappable; no content is hover-only.
- **Reduced motion**: preloader collapses to an instant fade, grain and gradient breathing stop, cubes rest on their first faces, character and word reveals become plain fades or cuts, the testimonial carousel stops auto-advancing (manual controls remain), and smooth scrolling is disabled. Content must never depend on animation to become visible.
- Honest limits: layout and motion were verified at 1440×900 and 390×844 viewports with full-page scroll traversal; behaviour in landscape phones, foldables, split-screen windows, and very short desktop windows was not separately verified; the sticky expertise sheets and testimonial stack should be tested at short viewport heights rather than assumed. The page-transition curtain timing and smooth-scroll easing were not recorded.

## What does not exist

- No cookie/consent banner, no privacy notice, no chat widget, no tracking prompt, no newsletter modal.
- No rounded cards, pill buttons, soft shadows, or blurred glass anywhere; square ruled cells only.
- No search field, filter tabs, category menu, or sorting control on the homepage.
- No blog or article grid on the homepage, even though a journal link exists in navigation.
- No rendered persona/archetype card section: dormant card markup exists in the page but is not displayed, so the homepage shows no flip cards, no card footer tabs, and no contact modal.
- No pricing table, no statistics band, no team grid, and no map on the homepage.
- No real photography, real logos, real client or product names, or real contact details — labelled placeholders and fictional copy only.
- No autoplay sound or video; the hero artwork is a silent gradient composition.
- No dark-mode toggle; the ink/off-white inversion between sections is fixed.

## Build

Single-page build with a sticky header, preloader overlay, grain canvas, transition curtain, and five content sections (hero, cubes, expertise, clients, testimonials with badges) plus footer. Coordinate state through a small store: `preloaded`, `menuOpen`, `activeExpertise`, `activeTestimonial`, `testimonialTimer`, plus scroll-entry observers for headings, paragraphs, and the client grid.

Implementation notes: set the fluid root font size exactly as in §1 so rem geometry scales; build every section from 1px-ruled square cells with the seven-colour palette only. Preloader: count from asset load progress, then run the three-phase 1000ms power3-out timeline at 1.2× speed (scale/rotate, count collapse/rotate, hero settle), skipping it on repeat session views in favour of the 1250ms expo-out settle. Split headings into characters and paragraphs into lines/words behind clipped masks for the 1500ms/750ms reveals. Hero artwork: generate the gradient bar composition as a placeholder panel and animate gradient stop offsets with randomised 500–2500ms yoyo tweens. Cubes: four clipped cells with two faces each, flipping in synchrony at 1750ms with 500ms pauses, repeating. Expertise: hover inversion and sheet crossfade at 250ms linear on desktop; sticky stacked sheets below 992px. Clients: 500ms staggered fade-scale at 65% viewport entry, reversing on scroll back. Testimonials: 8000ms auto-advance with linear progress fill, 500ms word-roll changes (7.5ms stagger, 400ms incoming delay), arrows and footer-cell selection restarting the timer; sticky author stack below 768px. Buttons: 500ms wipe-fill with 350ms label colour flip; call-to-action and arrow hovers 350ms ease-out; link underlines 700ms expo-out wipe. Grain: fixed speckle canvas redrawn per frame at 5–10% opacity. Respect `prefers-reduced-motion` as specified in Responsive. Keyboard: navigation, menu button, expertise headings, testimonial arrows and footer cells are real buttons/links in reading order; the carousel pauses auto-advance on focus or hover; focus is visible against both ink and off-white grounds. Performance: animate only transform, opacity, clip-path, and gradient stops; pause ambient loops when off-screen or when the tab is hidden. All copy fictional; all links and emails `.example`; all media labelled placeholders.

## Verify

1. Load: preloader count climbs to 100%, mark cell scales up and rotates twice in 1000ms phases at 1.2× speed, hero artwork scales from 0.3 while statement and header slide in; repeat view skips the preloader and settles over 1250ms.
2. Header: sticky bordered bar, logo cell plus five navigation cells plus lime call to action; labels rise staggered on load; call to action hovers to magenta over 350ms; below 768px the menu button rotates to an X over 500ms and the panel unclips over 750ms.
3. Hero: gradient sound-wave artwork at 85% width with slowly breathing colour bands; lime statement at 3.2rem with two heavier words; bordered "About us" button with arrow cell and wipe-fill hover.
4. Cubes: two mirrored rows, words "Founder/tested" and "Energy/Expertise" plus icon faces, all flipping in synchrony every 1750ms with 500ms pauses, colours exactly as §5.
5. Expertise: four heading cells, first inverted; hovering inverts the hovered cell and crossfades the detail sheet over 250ms linear; "Pulse" renders in gradient text; below 992px the sheets stack sticky with inline lists.
6. Clients: eleven bordered logo cells in four columns, fading and scaling in with 100ms stagger at 65% viewport entry and reversing on scroll back; two columns on phones.
7. Testimonials: off-white section, badge row, centred heading; carousel auto-advances every 8000ms with the violet progress bar filling linearly; words roll over 500ms with 7.5ms stagger; arrows and footer cells jump and restart the timer; below 768px authors stack sticky with no arrows.
8. Footer: off-white mark cell, lime positioning strip, 7.2rem "Contact us", glyph column, five link cells, yellow contact slab with double-nudge arrow hover, wide artwork placeholder; mobile recomposition as §9.
9. Atmosphere and audit: grain speckle visible at low opacity over everything and never blocking clicks; palette contains only the seven measured colours; no real agency, client, product, or person names anywhere; every email/link is `.example`; every logo, badge, icon, and artwork is a labelled placeholder; no consent, newsletter, chat, or dormant persona section is rendered.
