---
title: Velvet Grid Atelier — Portfolio Archive
sourceUrl: https://erichu.info/
siteType: Portfolio
author: tole
tags: portfolio, dark grid, editorial, archive, typography
---

# Velvet Grid Atelier — Portfolio Archive

## Role

You are a front-end builder recreating a single-page design-studio portfolio as a dense, tile-based archive. The fictional studio is **Velvet Grid Atelier**, led by the fictional designer **Mara Voss**. Every name, client, project, caption, year pairing, and contact detail in this specification is invented for the rebuild. Do not use any real studio name, real client name, real project title, or real contact address. The only real-world reference allowed anywhere in the finished page is none at all: the page must read as a self-contained fictional portfolio.

Build one long scrolling page. There is no separate hero splash, no marketing funnel, no pricing, no testimonial carousel, and no blog. The work itself is the page: a header made of dark tiles, a sticky two-pill navigation bar, one large statement row, then row after row of project imagery with small caption bars, and finally a compact footer that repeats the two navigation pills beside an address tile.

## Goal

The finished page should feel like a wall of dark index cards separated by hairline pale-olive grout. A visitor should understand within the first screen that this is a creative-direction and graphic-design practice working across fashion, music, architecture, commerce, and technology, and then be able to scroll through a very long visual archive without ever losing the two persistent actions: **Information** and **Get in Touch**.

Success means: the tile-and-grout construction is exact and consistent from header to footer; the archive rows mix wide, square, portrait, and narrow spacer cells at uneven flex ratios so the wall never settles into a uniform card grid; every project cell carries a year chip and a one-line caption bar; entrance motion rises, un-skews, and de-blurs each row's cells with a short stagger as the row enters view; and the whole page collapses cleanly to a single column on a phone while keeping the sticky pill navigation.

## Rules

1. One page only. The Information and Get in Touch pills may link to placeholder routes such as `/information` and `/contact`, but do not build those pages.
2. All copy is fictional and written in English. Invent project captions in the spirit of the examples given here; never copy a real caption.
3. Media is always a labelled placeholder box. Each placeholder states its subject in words, for example `[Placeholder image: album cover with oversized serif numerals]`. Never hotlink, embed, or imitate a real photograph, cover, logo, or artwork.
4. No cookie banner, consent bar, newsletter popup, chat widget, age gate, or loading overlay of any kind.
5. No proprietary font names anywhere. Describe type by character only, as specified in §1.
6. Colour is restricted to the measured palette in §1. Do not introduce accent colours beyond the single acid-lime flash that appears only inside the entrance animation.
7. Gaps between tiles are hairlines, never generous whitespace. If a gap looks comfortable, it is wrong.
8. Corner rounding is small and constant on tiles, and fully pill-shaped only on the two navigation actions.
9. Motion must match §8A exactly where a duration is given. Where §8A says "not recorded", either omit the motion or use an instant state change; never invent a duration.
10. Respect reduced-motion preferences: with reduced motion requested, all entrance animation is disabled and content is simply present.
11. The header must not flash unstyled or fully visible before the entrance animation begins; content starts hidden only when scripting is available to reveal it, and must never remain hidden if scripting fails.
12. Keep the page usable with keyboard alone: both pills and every text link are real links with a visible focus state.

# Replica Specification

## §1 Palette and type

### Palette (measured values only)

- Near-black tile surface: `#0c0c0c` — the default background of header tiles, caption bars, navigation pills, statement tile, and footer tiles.
- Pale olive grout: `#c5c7b2` — the page background showing through every hairline gap, and the resting background behind archive rows.
- Pale mint-cream text: `#ddefea` — the default text colour on dark tiles.
- Pure black: `#000` — year chips, some caption bars, and the page backdrop behind everything.
- White: `#fff` — the thin frame behind the header row and sticky navigation, and hover text on the pills.
- Acid lime: `#c8ff00` — never a resting colour. It appears only as the first frame of the header and navigation entrance, flashing behind the dark tiles before settling to near-black.
- Mid grey: described in words only, a neutral medium grey used solely as the hover background of the two navigation pills. No measured hex is claimed for it.

That is the complete palette: six measured hex values plus one described grey. Placeholder imagery may use muted photographic tones inside its own box, but the chrome of the page — tiles, grout, text, chips, pills — uses nothing else.

### Type character

- One sans-serif family throughout, medium weight (around 500) for almost everything. The character is a clean, slightly narrow grotesque with even stroke, modest apertures, and no decorative terminals; it should feel like a workhorse studio sans, not a display face. A system sans stack is an acceptable substitute.
- No serif, no monospace, and no second family anywhere on the page, including captions and the footer.
- Letter-spacing is tight on large text (about −0.025em to −0.05em) and essentially neutral, a hair positive, on small text.
- Line-height is compressed: roughly 100% on headings and pills, roughly 110% on small body and caption text.
- Sizes are fluid, scaling with viewport width between a small floor and a large ceiling rather than jumping at breakpoints:
  - Statement heading: about 20px on a phone, rising fluidly to roughly 50px on a wide desktop.
  - Header introduction and services text: small body size, roughly 12–17px fluid.
  - Navigation pills: about 12px on a phone, about 16px on desktop.
  - Caption bars and year chips: 12px on a phone, fluid small text of roughly 12–14px on desktop.
  - Footer address: the same small body size as the header introduction.
- Uppercase is used sparingly: only the small "Read More" link in the header introduction is uppercase and underlined. Everything else, including the navigation pills and captions, is sentence case.
- Underlines are one pixel, offset normally, used for the email address and the "Read More" link only.

### Surfaces and geometry

- The page body has a 1px padding on all sides, so the pale olive grout forms a hairline frame around the entire wall.
- Tiles are separated by 1px gaps. Rows are separated by a 1px bottom margin. Nothing on the page uses a larger structural gap.
- Tile corners use a small radius of about 8px. Image corners and the sticky navigation frame use about 6px. Navigation pills are fully rounded.
- Tile padding is compact: about 12px inside header and statement tiles, about 8px inside caption bars and year chips.
- There are no drop shadows, no borders on tiles other than the white hairline frame behind the header and navigation, and no gradients in the resting design.

## §2 Header tile row

The header is a single flex row of four dark tiles on a white hairline frame, wrapping only if the viewport forces it. From left to right:

1. **Wordmark tile, first half.** A wide dark tile (flex proportion roughly 3.2) containing a large wordmark placeholder: `[Placeholder wordmark: MARA]` set in bold, tightly tracked capital letters, left-aligned with about 12px padding. The whole tile is a link back to the top of the page. The wordmark should occupy most of the tile's width and read as drawn lettering rather than typed text, but a heavy grotesque in capitals is an acceptable stand-in.
2. **Wordmark tile, second half.** A matching dark tile (flex proportion roughly 3.1) containing `[Placeholder wordmark: VOSS]` in the same lettering, also linking to the top. Together the two tiles spell the designer's name across the header, split at a tile boundary rather than inside one box.
3. **Introduction tile** (flex proportion 2, desktop only). Small pale text on near-black: "Velvet Grid Atelier produces striking visual identities and design in the world of fashion, music, architecture, commerce, and technology." Followed inline by an uppercase underlined link, "READ MORE", pointing to `/information`.
4. **Contact and services tile** (flex proportion 2, desktop only). Two stacked lines of small text: "General Inquiries:" followed by the underlined fictional address `hello@velvetgrid.example`, then "Services: Creative Direction, Design, Illustration, Development, Strategy".

On narrow screens the introduction and services tiles are hidden entirely; only the two wordmark tiles remain, side by side, each taking roughly half the width. The header is not sticky; it scrolls away and is replaced by the sticky navigation below it.

Entrance: on first load the four header tiles animate in with the acid-lime cascade described in §8A — each tile's background flashes from acid lime to near-black while its text goes from near-black to white, staggered left to right.

## §3 Sticky pill navigation

Directly beneath the header sits a sticky navigation bar that pins to the top of the viewport (top offset 0, high stacking order) and remains visible for the entire scroll. It contains exactly two actions:

- **Information** — a fully rounded dark pill, centred pale text, linking to `/information`.
- **Get in Touch** — an identical pill linking to `/contact`.

The two pills share the width equally, separated by a 1px gap, inside a white hairline frame with about 1px vertical padding and slightly rounded outer corners. Pill text is centred with about 12px vertical padding. On hover, a pill's background becomes the described mid grey and its text becomes white, with a pointer cursor. No transition duration is recorded for this hover change, so apply it instantly or not at all beyond the colour swap itself; do not add a fade.

The pills participate in the same acid-lime entrance cascade as the header tiles on first load. After that they are static: no shrink, no shadow, and no background change when stuck.

## §4 Statement row

The archive opens with one statement row: a wide dark tile (flex proportion about 5) beside a narrower empty dark tile (flex proportion about 3). The wide tile vertically centres a single large heading in pale mint-cream, tight tracking, compressed line-height:

> "Creative Direction and Design for Culture, Technology, and Commerce"

The narrow tile beside it is deliberately empty — a plain near-black cell with no text, icon, or placeholder. It exists to keep the statement from spanning the full width and to set the uneven rhythm of the rows that follow. On mobile the empty tile still appears beneath the statement tile as a short dark block; do not hide it.

This row animates with the standard row entrance (§8A): both tiles rise, un-skew, and de-blur together when the row first enters the viewport.

## §5 Archive rows

Below the statement, the page is a long archive of roughly three dozen rows containing around ninety project cells in total. Reproduce the system faithfully; the exact count of invented projects may vary slightly, but the wall must feel exhaustive — a career archive, not a curated six-project showcase. Aim for at least thirty rows so the scroll is genuinely long.

### Row construction

- Each row is a flex container on the pale olive grout with 1px gaps and a 1px bottom margin. On desktop the cells sit side by side; on mobile they stack full-width.
- Cells in a row have deliberately uneven flex proportions derived from the aspect ratios of their imagery — for example a row might split roughly 1.44 : 1.39 : 0.24, or 1 : 1.45, or 5 : 3. Never use equal columns for a whole row, and never use a uniform card grid with fixed column counts.
- Most rows hold two or three image cells. A few rows hold a single wide cell. Occasional narrow spacer cells (a slim vertical strip of imagery or an empty dark cell, hidden on mobile) punctuate the rhythm.
- A small number of cells — about three across the whole archive — are motion pieces instead of stills: a 16:9 placeholder box labelled `[Placeholder motion piece: looping title sequence]` that would autoplay muted and loop. It carries the same caption bar as a still cell. Do not add playback controls.

### Project cell construction

Each project cell is a figure containing:

1. **Image placeholder** filling the cell width at its natural aspect ratio, corners rounded about 6px, content cropped to fill. Aspect ratios vary widely: landscape around 3:2, square, portrait around 4:5 or taller, and occasional panoramic strips. Label every placeholder with its fictional subject, for example:
   - `[Placeholder image: radio-show artwork, concentric rings over a duotone portrait]`
   - `[Placeholder image: monograph spread, jewellery photographs on black]`
   - `[Placeholder image: record sleeve, chrome lettering on a wet street]`
   - `[Placeholder image: exhibition identity, oversized numerals on raw concrete]`
   - `[Placeholder image: magazine cover, masthead cropped by a redacted portrait]`
   - `[Placeholder image: sneaker campaign, product suspended over a city grid]`
   - `[Placeholder image: book cover, pale field with a single black rule]`
   - `[Placeholder image: poster, stacked condensed type in three colours]`
2. **Caption bar** directly beneath the image, separated by 1px, itself split into two dark tiles with a 1px gap:
   - A **year chip**: pure black tile, about 8px padding, containing only a four-digit year such as `2025`, `2023`, or `2019`. Years run from the present backwards as the archive descends, roughly 2025 at the top to 2017 near the bottom, without strict sorting.
   - A **caption tile**: near-black tile taking the remaining width (flex proportion about 4 against the chip), about 8px padding, containing one line — occasionally two — of small pale text describing the fictional project and collaborators, for example:
     - "Artwork for a late-night radio residency"
     - "Visual identity for a travelling exhibition on temporary homes"
     - "Monograph design for a jewellery archive, published by Northlight Press"
     - "Album artwork for Glass Orchard — with June Park"
     - "Editorial design and direction for Fieldnotes Magazine, Issue 07"
     - "Identity and lettering for a ceramics studio"
     - "Campaign typography for a spring footwear launch"
     - "Book design for The Slow Atlas, edited by R. Almeida"
     - "Single artwork for Paper Weather, released on Harbour Records"
     - "Poster for a lecture series on vernacular signage"

Captions are plain text, never links. There are no category filters, no search, no hover overlays revealing titles, no like buttons, and no per-project detail pages. Hovering a project cell does nothing recorded; do not invent a zoom, lift, or colour effect for imagery.

### Archive rhythm

Mix the cell types so the wall breathes unevenly: a row of two landscapes, then a square beside a portrait, then one wide panoramic cell, then three narrower cells with a slim spacer, and so on. Repeat subjects across distant rows the way a real archive does — the same fictional magazine or musician may reappear several rows apart with a different year. A handful of cells may have an empty caption tile or a missing year to mimic archival incompleteness, but keep these rare.

## §6 Footer

After the last archive row, a footer row mirrors the header's construction: dark tiles with 1px gaps on the grout.

- **Address tile** (flexible width): small text, medium weight, not italic, stacked lines: "Velvet Grid Atelier" / "Rotterdam, NL" / the underlined fictional address `hello@velvetgrid.example`.
- **Information pill** and **Get in Touch pill**: identical in shape, colour, hover behaviour, and destination to the sticky navigation pills in §3, sharing the remaining width equally.

There is no copyright line, no social icon row, no back-to-top button, and no sitemap. The footer pills also take part in the entrance cascade system; in practice they animate when first revealed like other header-style cells.

## §7 Page behaviour

- **Smooth scrolling:** wheel scrolling is smoothed with a long, soft ease (see §8A). Anchor jumps and keyboard scrolling remain functional. Touch scrolling on mobile stays native.
- **Row reveal:** each archive row's cells animate in the first time the row approaches the viewport; rows already visible on load animate immediately. Once revealed, a row never re-animates on later scrolls.
- **No preloader:** content is hidden only for the instant before the entrance system takes over, to prevent a flash of unanimated tiles. If scripting is unavailable, everything is simply visible.
- **Page transitions:** navigating to the placeholder Information or Contact routes, if they existed, would use no animated transition — the swap is instant with the header, navigation, and footer persisting. Do not build a page-transition effect.
- **Selection and focus:** text selection uses default browser styling. Focus outlines must remain visible against the dark tiles.

## §8A Motion Table

Evidence priority used for this table: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be given an invented duration. All entrance animations below were rendered identically at desktop and mobile sizes: every observed started animation ran 750ms with the same easing curve, with delays staggered in 100ms steps.

| # | Trigger | Element | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---------|---------|--------|----------|-----------------|--------|----------|
| 1 | Page load | Header tiles (wordmark, introduction, services) | Background flashes acid lime `#c8ff00` → near-black `#0c0c0c`; text near-black → white | 750ms | Staggered in 100ms steps across tiles (observed delays 0–700ms) | cubic-bezier(0.6, 0, 0.01, 0.99) | Rendered capture + script literal |
| 2 | Page load | Sticky navigation pills and footer pills | Same acid-lime cascade as header tiles | 750ms | Same 100ms stagger system | cubic-bezier(0.6, 0, 0.01, 0.99) | Rendered capture + script literal |
| 3 | Page load, then each row entering viewport | Archive row cells (image figures, statement tile, empty tile) | Rise from 200px below with a 10deg vertical skew, settling to no offset and no skew; simultaneously filter goes brightness(1) blur(20px) → brightness(2) blur(10px) → brightness(1) blur(0) | 750ms | Staggered in 100ms steps within each row (observed delays 0, 100, 200, and up to 700ms in wide rows) | cubic-bezier(0.6, 0, 0.01, 0.99) | Rendered capture + script literal |
| 4 | Page load | Main archive container | Background near-black → pale olive grout; opacity 0 → 1 | 1000ms | 0ms | not recorded | Script literal |
| 5 | Page load | Header frame behind tiles | Background black → pale olive | 0ms (instant set) | 0ms | not recorded | Script literal |
| 6 | Wheel scroll | Whole page | Smoothed scrolling with exponential decay easing (fast start, long soft settle) | 1200ms scroll smoothing | — | Exponential ease-out, formula-driven | Script literal |
| 7 | Hover | Navigation and footer pills | Background near-black → mid grey; text → white; pointer cursor | not recorded (no transition in measured stylesheet; apply instantly) | — | not recorded | Measured stylesheet |
| 8 | Hover | Project cells, captions, wordmark tiles | No recorded visual change beyond pointer cursor on wordmark | not recorded | — | not recorded | Measured stylesheet |
| 9 | Route change | Whole page | No animated transition; instant swap, header/nav/footer persist | 0ms | — | — | Measured stylesheet |
| 10 | Reduced motion requested | All entrance animation | Disabled entirely; content present without motion | 0ms | — | — | Measured stylesheet |

Notes for the builder:

- The 750ms entrance is a single shared system: header cascade, pill cascade, and row reveal all use the same duration and easing. Do not tune them separately.
- Each animated cell runs two parallel animations (for example transform plus filter, or background plus colour), which is why rendered counts are roughly double the number of cells. Implement as one combined animation per cell; the visual result is what matters.
- The blur-and-brightness mid-frame matters: cells should briefly overexpose as they sharpen. A plain fade-up is not a faithful substitute.
- The skew is vertical (skewY) starting at 10 degrees, combined with the 200px rise, so cells appear to lean upright as they arrive.
- Stagger is per row, restarting at each row, not a single global sequence down the page.
- No looping, pulsing, marquee, parallax, or scroll-linked animation exists anywhere on the page. The only continuous motion is inside the three motion-piece placeholders.

## Responsive

- One structural breakpoint at 48rem (768px). Above it: header shows all four tiles, archive rows are horizontal flex rows, spacer cells appear, pill text is about 16px, captions use fluid small text. Below it: introduction and services tiles hide, archive cells stack full-width with a 1px top margin each, spacer cells hide, pill text is about 12px, captions are a flat 12px.
- Type scales fluidly with viewport width on both sides of the breakpoint; do not add extra breakpoints for font sizes.
- The statement heading shrinks to about 20px on a phone and the empty tile beside it stacks beneath as a short dark block.
- The sticky pill navigation is present and pinned at every width, including small phones. The two pills always share the width equally and never wrap.
- Images are full-bleed within their cells at every width; on mobile each placeholder spans the screen width minus the 1px grout frame.
- The page is very long on mobile — roughly double the desktop scroll length — because every cell stacks. That length is expected; do not paginate, truncate, or add a "load more" control.
- Horizontal scrolling must never occur. Long captions wrap inside their tile rather than pushing the row wider.

## What does not exist

- No hero image, hero video, or full-screen splash.
- No menu button, hamburger, drawer, or dropdown; the two pills are the entire navigation.
- No project detail pages, case-study links, or clickable project cells.
- No filters, categories, search, sorting, or archive index.
- No client logo wall, testimonial, award list, statistics band, or services pricing.
- No newsletter form, contact form, or booking widget; contact is a single email address.
- No social media icons or external links of any kind.
- No cookie or consent banner, chat widget, popup, or toast.
- No dark/light mode toggle; the page is always dark tiles on pale olive grout.
- No shadows, gradients, glassmorphism, or decorative shapes in the resting design.
- No footer sitemap, copyright line, or back-to-top control.

## Build

1. Create a single HTML page with embedded or linked CSS and a small script for reveal and smooth scrolling. No build step or framework is required; semantic elements (`header`, `nav`, `main`, `figure`, `footer`, `address`) should carry the structure.
2. Set the body background to the pale olive grout with 1px padding, default text to pale mint-cream, and the single medium-weight grotesque sans as the only family.
3. Build the header as a flex row of four dark tiles with the flex proportions in §2, hiding the introduction and services tiles below 48rem.
4. Build the sticky navigation as two equal pill links inside a white hairline frame, pinned to the top with a high stacking order.
5. Build the statement row, then generate the archive rows from a data list of fictional projects (year, caption, aspect ratio, placeholder label, optional motion flag), grouping them into rows of one to three cells with uneven flex proportions.
6. Build the footer with the address tile and the two repeated pills.
7. Implement the entrance system: cells start offset, skewed, blurred, and overexposed; an intersection observer triggers each row once, applying the 750ms animation with the specified easing and 100ms per-cell stagger. Header and pills run the acid-lime cascade on load. Guard the initial hidden state so content is visible without scripting, and disable everything under reduced-motion.
8. Add smoothed wheel scrolling with the 1200ms exponential ease, leaving touch and keyboard scrolling native.
9. Verify all links: wordmark tiles to top, pills to `/information` and `/contact`, email to `mailto:hello@velvetgrid.example`, "READ MORE" to `/information`. No other links exist.

## Verify

- First screen: two wordmark tiles, introduction and services tiles on desktop, sticky pills directly beneath, statement row visible, first archive row beginning — all separated by hairline pale-olive grout.
- Scroll: pills stay pinned; each new row's cells rise 200px, un-skew from 10 degrees, and sharpen from a bright blur over 750ms with a 100ms stagger; revealed rows never re-animate.
- Header entrance flashes acid lime once and settles to near-black; the lime never appears again at rest.
- Hovering either pill swaps it to mid grey with white text instantly; hovering project cells changes nothing.
- At 390px wide: only wordmark tiles in the header, cells stacked full-width, captions at 12px, pills pinned and equal, no horizontal scroll.
- At 1440px wide: four header tiles, uneven multi-cell rows, statement heading near its fluid ceiling, archive roughly thirty-plus rows long.
- Colour audit: only the six measured hex values plus the described hover grey appear in the page chrome.
- Copy audit: every name, project, and address is fictional; the only email domain used is `.example`; no real brand, client, or person is mentioned anywhere.
- Reduced-motion audit: with reduced motion requested, the page loads fully visible with no entrance animation and native scrolling.
- Keyboard audit: both pills, the wordmark links, "READ MORE", and the email link are reachable in order with a visible focus state.
