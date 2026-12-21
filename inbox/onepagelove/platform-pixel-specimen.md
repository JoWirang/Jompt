---
title: Platform Pixel
sourceUrl: https://departuremono.com
siteType: Art, Culture & Media
author: tole
tags: typeface, pixel-font, monospace, specimen, landing-page
---

# Platform Pixel

## Role

You are a front-end developer building Platform Pixel, a fictional single-page specimen site for a chunky pixel-style monospaced typeface. Build one long, quiet, left-aligned page that feels like a printed terminal manual crossed with a station information board: a small vertical stack of utility links at the top, an oversized pixel title with a short description and a release line beside it, three large world-clock readouts in a row, then a very long glyph inventory organised by character set, then a wide dark breakout-style block-and-paddle composition near the bottom, and a simple credit footer. Every control is inert. Add nothing beyond this specification: no pricing table, no checkout, no account creation, no newsletter form, no blog, no frequently-asked-questions block, no second page, and no footer columns.

## Goal

One self-contained page that sells nothing aggressively and instead lets the letterforms do the work. The upper page rests on a pale warm-grey ground with near-black charcoal text; the lower game panel inverts to white blocks and text on a near-black ground; a warm amber accent appears sparingly for hover and blinking details, with a pale sage wash behind hovered menu links. Lettering everywhere is chunky, pixelated, and monospaced in character: enormous in the title and clock readouts, small and workmanlike in menus, labels, and specimen group names. Motion is minimal and exact where measured: the top menu links shift background and text colour on hover with a short overshooting curve, and anything whose timing was not recorded stays still or changes plainly. Load nothing external, play no audio, and use labelled placeholder panels for every image-like element.

## Rules

- Use only the fictional typeface name, designer name, licence name, and copy written in this prompt. Describe the typeface by character only — pixel-built, monospaced, chunky, terminal-flavoured — and never name any real typeface, foundry, designer, code host, donation platform, or product anywhere.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@platformpixel.example, and the download, repository, and donation links point at download.platformpixel.example, code.platformpixel.example, and support.platformpixel.example respectively.
- Every image is a labelled placeholder panel, for example "Placeholder: printed specimen poster" or "Placeholder: badge artwork". Draw no real logo and embed no external media, font file, or script.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: any blinking or looping detail rests still, and hover changes apply instantly.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Nothing is submittable: there is no form element on the page, the download control is an inert link to a .example address, and the game panel is a static composition with no playable behaviour.

# Replica Specification

## §1 Palette and type

Measured palette, at most seven values, used for the interface only:

- `#eeeeee` — the pale warm-grey page ground and the light text inside the dark game panel.
- `#141414` — near-black charcoal primary ink for the title, body text, and glyph cells, and the ground of the dark game panel.
- `#666666` — mid-grey secondary text for the description, group labels, and footer credits.
- `#c0c0c0` — silver for hairline rules, specimen cell borders, and quiet panel edges.
- `#bccabb` — the pale sage wash that appears behind a hovered top menu link.
- `#ffa133` — the warm amber accent for hover text, blinking separators, and the ball in the game panel.
- `#e47b1a` — the deeper burnt orange reserved for pressed or emphasised accent details, used sparingly.

No other hex values are introduced. Placeholder panels may use muted named colours so their shapes read clearly, but the chrome of the page stays pale grey, charcoal, silver, sage, and amber. The game panel is the one inversion: near-black ground, pale blocks, one amber ball.

Typography by character only, never by name. Every word on the page is set in a chunky, pixelated, monospaced face with visibly stepped letterforms, as if each glyph were built from a small grid of square pixels: square corners, even stroke weight, generous counters, and digits that line up in columns like a split-flap station board. Use a generic monospace stack with a pixelated rendering character; do not load or name a real font. The root text size is small, about 11 px, so labels and credits feel like terminal fine print. Menu links are about 16.5 px. The title is very large, about 88 px, tight and left-aligned, dropping to about 44 px on narrow screens. The three clock readouts are about 44 px, dropping to about 22 px on narrow screens. Specimen glyphs range from about 24 px in the inventory grids up to a giant display size, as large as about 440 px, for a single hero glyph or letter pair in the sticky specimen panel. Corners are almost square everywhere: the only measured radius is about 2 px, so panels, cells, and links stay crisp and blocky rather than rounded. The content column is capped near 1440 px with about 44 px of inline padding, narrowing to about 16 px on small screens.

## Top utility links

At the very top of the content column, a vertical stack of three small menu links, left-aligned, each on its own line with tight leading: "Download", "Repository", and "Donate", all pointing at .example addresses. They read as plain text lines rather than buttons — no pills, no borders, no icons. On hover or keyboard focus, a pale sage wash fills behind the link text while the text colour shifts toward the amber accent. The background change runs over 75 ms and the colour change over 150 ms, both with the same overshooting easing, cubic-bezier(.36, 2.09, .07, -1.52), so the state change feels springy and slightly mechanical rather than smooth. These are the page's signature micro-interactions; reproduce both transitions at the exact measured timing. There is no navigation menu, no search field, and no sign-in button anywhere in the header area.

## Title block

Below the utility links, the title block is left-aligned and unadorned. The single level-one heading reads "Platform Pixel" at about 88 px in the chunky pixel monospace character, wrapping only if the viewport forces it. Beside or directly under the title sits a short release line in small grey text, in the spirit of "Current release — free for personal and commercial use", with no invented version number presented as fact; a fictional release label is fine as stand-in data. Under that, one short paragraph of paraphrased, fictional description, two or three sentences at most: a pixel typeface informed by early command-line terminals and the first graphical interfaces, drawn on a coarse grid so every letter keeps its stepped, mechanical edge, and made for interfaces, signage, games, and anywhere text should feel like it arrived by wire. Keep the paragraph narrow, roughly 560 px at most, in mid-grey, so the enormous title dominates. A small credit line may name the fictional designer, for example "Designed by Mara Voss", and the fictional licence, for example "Released under the Open Pixel Licence", both as plain text.

## World-clock panels

Directly below the title block, three clock panels sit in a single row with even gaps, each panel a plain block with a small grey place label above a very large time readout. Use fictional stand-in labels and static times, for example "North Terminal — 09:41", "Harbour City — 16:41", and "West Depot — 02:41", set at about 44 px so the digits feel like a station information board. The readouts are static text in this build: on the reference page the panels show current times and update, but no timer interval was recorded, so do not tick, count, or refresh them, and do not invent an update cadence. The colon separator between hours and minutes carries the amber accent and genuinely blinks: its background alternates between transparent and amber on a 1000 ms infinite loop with single-step keyframes, like a terminal cursor keeping time. Under reduced-motion preferences the separator rests solid amber. The panels have no borders, shadows, or card chrome — just label, digits, and air — and they shrink to about 22 px on narrow screens rather than wrapping awkwardly.

## Giant specimen panel

Before or beside the long inventory, a large specimen display shows one or two glyphs at display size — for example a capital "R" beside a lowercase "a", or the string "Aa" — set as large as the column allows, up to about 440 px, in charcoal on the pale ground. On wide screens this panel is sticky, holding near the top of the viewport at about a 44 px offset while the inventory scrolls past it, and it stands roughly 794 px tall; treat those as character values rather than pixel-perfect demands, but preserve the effect: one enormous, still letterform anchoring the page while hundreds of small glyphs stream by. Below the narrow breakpoint the sticky panel is replaced by a static variant that simply sits in the flow at a reduced size. The giant glyphs do not animate, follow the pointer, or cycle through characters; any such behaviour was not recorded, so they rest in their final state.

## Glyph inventory

The bulk of the page is a very long glyph specimen organised by character set. Each group opens with its set name as a small grey heading, followed by a wrapping grid of glyph cells: each cell a small square with a silver hairline border, the glyph centred at about 24 px, and, where helpful, a tiny grey code label beneath it. Render a representative inventory across the named sets, in this order, with generous vertical spacing between groups:

1. **Basic Latin** — the uppercase and lowercase alphabet, digits, and common punctuation, for example A B C D E F G H I J K L M N O P Q R S T U V W X Y Z, a b c d e f g h i j k l m n o p q r s t u v w x y z, 0 1 2 3 4 5 6 7 8 9.
2. **Punctuation and symbols** — full stops, commas, brackets, quotes, dashes, and marks such as ! ? . , : ; ( ) [ ] { } & @ # % * + = < > / \ | ~ ^.
3. **Accented letters** — a representative run such as À Á Â Ã Ä Å Æ Ç È É Ê Ë Ì Í Î Ï Ñ Ò Ó Ô Õ Ö Ø Ù Ú Û Ü Ý and their lowercase partners.
4. **Fractions and figures** — ¼ ½ ¾ ⅓ ⅔ ⅛ and tabular figure rows that line up in columns.
5. **Arrows** — ← ↑ → ↓ ↖ ↗ ↘ ↙ ↔ ↕ ⇐ ⇒ and similar directional marks.
6. **Box-drawing** — ─ │ ┌ ┐ └ ┘ ├ ┤ ┬ ┴ ┼ ═ ║ ╔ ╗ ╚ ╝ and heavier variants, shown both as single cells and as a small assembled frame so the joins read clearly.
7. **Block elements** — █ ▉ ▊ ▋ ▌ ▍ ▎ ▏ ▐ ░ ▒ ▓ ▔ ▕ ▖ ▗ ▘ ▙ ▚ ▛ ▜ ▝ ▞ ▟, including the shading steps.
8. **Braille patterns** — a representative grid of braille cells from ⠀ through ⣿, shown as data glyphs in the same cell grid.

Glyph characters themselves are data and may be rendered exactly. Cells do not lift, scale, or cast shadows on hover; a measured hover background value exists in the stylesheet for glyph examples, but that state was not separately observed, so cells either rest unchanged or take a plain instant sage wash with no invented timing. The inventory is browsed by ordinary scrolling: no scroll-triggered reveal, stagger, or pinned sequence was recorded for it, so every group is present in its final state from the start.

## Dark game panel

Near the bottom of the page, a wide dark panel inverts the palette: near-black ground, pale blocks, white-ish text. Inside it, compose a static breakout-style scene: several neat rows of small rectangular blocks near the top of the panel in pale grey and silver, with one or two rows picked out in amber and sage; a single small amber square ball below the blocks; and a short horizontal paddle near the bottom edge, offset slightly from centre as if mid-rally. A small caption in pale text may sit in a corner, in the spirit of "A small game, drawn in the same pixels". One block group inside the panel is an animated diagram element whose transform repeatedly retargets over 500 ms with an ease-out curve, drifting smoothly rather than jumping; give that group the measured transform transition and retarget it gently, or rest it still under reduced-motion preferences. The section leading into the panel crossfades its background and text colour over 400 ms with an ease curve as the page scrolls into the dark zone. Beyond that measured drift, the composition is static in this build: on the reference page the ball and paddle move and respond to play, but that behaviour and its timing were not recorded, so build no game loop, no pointer tracking, and no keyboard control. On narrow screens the whole game panel is hidden rather than shrunk, matching the measured responsive behaviour. The panel carries no score, no lives counter, and no start button.

## Footer

A simple footer row closes the page, spread to the edges of the content column. At the left, a credit line in small grey text, in the spirit of "© 2026 Platform Pixel, designed by Mara Voss. Released under the Open Pixel Licence." plus the contact address hello@platformpixel.example. At the right, a short row of quiet links — "Download", "Repository", "Donate", and "Licence" — all pointing at .example addresses, with modest gaps. Footer links take the same amber hover colour as the menu links; where no separate timing was recorded for them, the change is plain or reuses the measured link colour transition of 150 ms with the overshooting easing, and no underline animation is invented. On narrow screens the footer stacks vertically, credits above links.

## §8A Motion Table

Rendered capture timings take priority, then measured stylesheet values, then script literals, then live observation; anything unobserved is marked not recorded and must stay still or change plainly. The desktop rendered capture at 1440 by 900 returned a rate-limit response and recorded 0 animation events, so no desktop timing is claimed from it and it was not retried. The mobile rendered capture at 390 by 844 recorded 149 started animation events on a page 18,546 px tall, with no consent control clicked; its load event timed out but the page rendered and the full scroll and hover passes completed. The headline findings: a clock separator genuinely blinks on a 1000 ms infinite loop with single-step keyframes; the top-link hover transitions fire exactly as measured, background at 75 ms and colour at 150 ms with the overshooting easing; an SVG group in an animated diagram repeatedly retargets a 500 ms ease-out transform transition; and a tall transition section crossfades its background and text colour over 400 ms with an ease curve as the page scrolls into the dark zone. No scroll-triggered entrance or stagger was recorded for the glyph inventory itself.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Continuous | Clock separator in the world-clock panels | Background alternates between transparent and the amber accent, blinking indefinitely | 1000 ms, infinite | steps(1) at the 0%, 50%, and 100% keyframes |
| Continuous | SVG group in the animated diagram within the dark panel area | Transform repeatedly retargets, drifting the group smoothly from position to position | 500 ms per retarget | ease-out |
| Scroll | Tall transition section leading into the dark panel | Background colour and text colour crossfade as the page enters the dark zone | 400 ms | ease |
| Hover / focus | Three top menu links | Pale sage background wash fills behind the link text | 75 ms | cubic-bezier(.36, 2.09, .07, -1.52) |
| Hover / focus | Links generally, including the top menu links | Text colour shifts toward the amber accent | 150 ms | cubic-bezier(.36, 2.09, .07, -1.52) |
| Automatic | Three world-clock readouts | Observed showing current times and updating on the reference page, but no timer interval was recorded; readouts stay static in this build | not recorded | not recorded |
| Scroll | Glyph inventory | Browsed as a long scrolling character inventory; no scroll-triggered reveal or stagger was recorded, so groups rest in their final state | not recorded | not recorded |
| Pointer or keyboard play | Dark game panel | Ball and paddle observed moving on the reference page, but behaviour and timing were not recorded; the panel is a static composition in this build | not recorded | not recorded |
| Hover | Glyph inventory cells | A measured hover background value exists in the stylesheet, but the state was not separately observed, so cells rest unchanged or change instantly with no invented timing | not recorded | not recorded |
| Hover | Footer links | Colour shifts toward amber; no separate footer timing was recorded beyond the general link transition above | not recorded | not recorded |

Measured stylesheet values that were not separately observed — a badge hover transform and printed-ephemera item hover transforms — are deliberately not built as motion; they are recorded here only so nothing is silently invented in their place.

## Responsive

Two measured breakpoints restack the page, and the build mirrors them in character. Below about 1115 px, the footer stacks, title spacing tightens, and the specimen and ephemera-style blocks compress toward the column edges. Below about 767 px, the title halves from about 88 px to about 44 px, the clock readouts halve from about 44 px to about 22 px, inline padding narrows from about 44 px to about 16 px, the sticky giant specimen panel is replaced by a static in-flow variant, and the dark game panel is hidden entirely. The three clock panels stay in one row and shrink rather than wrap. Glyph grids wrap at every width, cells keep a comfortable touch size, and group headings remain legible. Nothing may scroll horizontally at 390 px wide, the enormous title must wrap or shrink rather than overflow, and every link stays keyboard reachable with a visible focus outline in the amber accent. Responsive behaviour beyond these measured breakpoints was not separately verified, so do not invent additional layout modes; a single column that compresses gracefully is the whole strategy.

## What does not exist

- No consent or cookie banner, popup, newsletter prompt, award badge, or chat widget anywhere.
- No pricing table, checkout, licence purchase flow, account creation, sign-in, or search.
- No real typeface, foundry, designer, code-host, donation-platform, or product name or logo; fictional names and labelled placeholders only, with type described by character.
- No live or ticking clock; the three readouts are static text.
- No playable game, canvas artwork, score counter, or pointer-tracked paddle; the dark panel is a static block composition.
- No form, text input, type tester, or editable specimen field of any kind.
- No scroll-triggered entrances, parallax, cell lift, or hover shadows.
- No audio, video, external font file, or external media of any kind.

## Build

One self-contained page with semantic landmarks: a header holding the three utility links and the title block, a main region holding the clock panels, the sticky giant specimen panel, the glyph inventory groups, and the dark game panel, and a footer with credits and quiet links. Custom properties for the seven measured palette values, a generic monospace stack with pixelated character for all type, near-square corners at about a 2 px radius, and the measured hover transitions applied exactly: menu-link background at 75 ms and link colour at 150 ms, both with cubic-bezier(.36, 2.09, .07, -1.52), the clock separator blinking at 1000 ms infinite with steps(1) keyframes, the dark-zone transition section crossfading background and text colour at 400 ms ease, and the animated diagram group carrying a 500 ms ease-out transform transition. Every placeholder carries a text alternative naming what belongs there, decorative block rows in the game panel are hidden from assistive technology while the panel itself carries a plain description, glyph cells expose their character as text, and the page remains fully readable with scripting disabled because every section is present in its final state and the only motion is hover-driven or a restrained blink.

## Verify

Check the finished page against this prompt: three small stacked utility links at the top taking a sage wash over 75 ms and an amber colour shift over 150 ms on hover, both with the overshooting easing; an oversized pixel-character title near 88 px with a short fictional description, a release line, and designer and licence credits; three large static clock readouts near 44 px with fictional place labels, no ticking digits, and an amber separator blinking at 1000 ms infinite with steps(1) keyframes; a sticky giant glyph panel on wide screens replaced by a static variant below about 767 px; a long glyph inventory across basic Latin, punctuation and symbols, accented letters, fractions, arrows, box-drawing, block elements, and braille patterns, each group headed by its set name with silver-bordered cells and no scroll reveal; a wide dark block-and-paddle panel with one amber ball and one diagram group drifting on 500 ms ease-out transform retargets, reached through a 400 ms ease colour crossfade and hidden on narrow screens; a footer with fictional credits, a .example contact address, and quiet .example links, stacking below about 1115 px; title and clocks halving below about 767 px and nothing scrolling horizontally at 390 px; no real typeface or brand named anywhere, type described by character only, no addresses other than .example, no consent banner, no form, no playable game, and reduced-motion mode resting any blink still with instant hover changes.
