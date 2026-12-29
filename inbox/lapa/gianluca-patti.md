---
title: Paper Octagon — Illustrator Portfolio
sourceUrl: https://glcpatti.com
siteType: Portfolio
author: tole
tags: portfolio, illustration, animation, playful, editorial
---

# Paper Octagon — Illustrator Portfolio

## Role

You are a front-end developer rebuilding a single-page portfolio homepage for a fictional illustrator and frame-by-frame 2D animator. Build it as one self-contained page (semantic HTML, one stylesheet, a small amount of vanilla JavaScript for the marquee and reveal states). Every name, headline, and paragraph in this specification is fictionalised placeholder copy — use it as written, and do not substitute any real person's name, studio name, publication, event, or social handle anywhere in the build.

## Goal

Recreate the feeling of a warm, hand-made paper portfolio: an off-white page, deep cocoa-brown ink, oversized rounded display headings, looping muted video tiles that sit in greyscale until hovered, a lilac "about" panel with an animated halftone backdrop and a scrolling image marquee behind it, three tilted-on-hover reading cards, and a quiet footer. The page must read as playful and tactile, never corporate: thick brown outlines, very large corner radii, octagon-clipped portrait imagery, and small pixel-flavoured eyebrow labels above each big heading.

## Rules

- One page only: hero intro, three work-category tiles, one about panel, one reading section, footer. No extra routes, no navigation menu beyond what is specified, no pricing, no testimonials, no newsletter form, no search.
- No cookie banner, consent bar, popup, modal, loader, or spinner of any kind.
- All imagery and video are labelled placeholder boxes (for example a box captioned "Looping character animation — placeholder") with the specified aspect ratio, blend mode, and clipping. Do not hotlink real media.
- Links are in-page anchors or fictional `.example` addresses only, for example `https://social.example/mara-venn` and `hello@mara-venn.example`. Never use a real domain or a real email address.
- Colour comes only from the measured palette in §1. Do not introduce gradients except the halftone dot pattern described in §4, and do not add drop shadows except where specified.
- Type is described by role, not by proprietary name: a chunky rounded display face for headings, a friendly humanist sans for body text, and a pixel/dot-matrix style face for eyebrow labels. Use freely available equivalents with similar proportions.
- Motion follows §8A exactly. Anything marked "not recorded" must be implemented as a plain, instant state change or omitted — never invent a duration for it.
- The layout must work at 1440×900 and at 390×844 with no horizontal scrolling at either size.

## Replica Specification

### Inspection limitations (read first)

This specification was written from a terminal dissection of the homepage HTML and its own linked stylesheets (homepage-only totals recomputed from those files; no other page contributed), plus a rendered-browser CDP animation capture at 1440×900 and 390×844. Motion durations in §8A are the CDP-measured values from that capture; anything the capture did not observe is marked "not recorded" rather than estimated. Treat the structure, palette, and type scale as measured, and the unrecorded motion as deliberately unspecified.

## §1 Palette and type

Measured palette (five values, all taken from the homepage's own stylesheet variables):

- Page background, warm off-white paper: `#f5f4f2`
- Ink, outlines, and button fills, deep cocoa brown: `#593c3c`
- Panel and hover accent, pale lilac pink: `#ead8f9`
- Secondary tint, pale spring green (defined in the palette; use sparingly, e.g. one badge): `#f1ffdf`
- Card surface, white: `#ffffff`

Root font size is 10px, so 1rem equals 10px throughout; every rem figure below assumes that. Body text colour is the cocoa brown on the off-white background. The custom cursor is a small graphic with a 12px hotspot offset; approximate it with a simple dot-and-ring cursor or leave the default cursor — do not ship a broken cursor URL.

Type scale (measured, desktop value first, mobile value second where they differ):

- Eyebrow / special label: pixel-style face, uppercase where noted, 1.8rem at line-height 1.25 for section eyebrows, 1rem at line-height 1.6 for the smallest footer text.
- Body: humanist sans, `clamp(1.8rem, 1.505vw, 2.6rem)` at line-height 1.25 on desktop, fixed 1.8rem on mobile.
- Lead paragraph: `clamp(3rem, 2.778vw, 4.8rem)` at line-height 1.15, bold, centred; 3rem on mobile.
- Category headings: display face, `clamp(4rem, 4.167vw, 7.2rem)` at line-height 1.1, centred; 4rem on mobile.
- Biggest heading (inside the lilac panel): display face, `clamp(4rem, 6.481vw, 11.2rem)` at line-height 1.2; 4rem on mobile.
- Card titles and card eyebrows: 1.8rem–2.6rem range, centred.

Corner radii are generous: 2.4rem for cards, 4rem for the big panel and the floating badge, fully pill-shaped for buttons. Borders are 1px cocoa on mobile and 2px cocoa from the medium breakpoint up. The standard fast transition used across hover states is 100ms with an ease-in curve (`cubic-bezier(0.4, 0, 1, 1)`); the page-content fade-in is 150ms ease-in after a 150ms delay.

## §2 Page frame and fixed bar

The whole page sits inside a content wrapper that starts at opacity 0 and fades in (150ms ease-in, 150ms delay — measured). A fixed bar spans the full width at the top with small padding and a high stacking order; in the observed homepage it carries no visible menu items, so render it as an empty fixed strip (or omit visible content entirely) rather than inventing a logo or nav links. Main content has generous top padding (12rem) to clear that bar, side padding of 1rem on mobile and 2.5rem from the medium breakpoint, and vertical gaps of 2.5rem on mobile growing to 8rem on desktop between the major blocks. Everything is centre-aligned by default; this is a poster-like page, not a left-aligned document.

## §3 Hero intro and floating badge

The first block is a single centred sentence at body size, constrained to at most two-thirds of the width: "Mara Venn is a visual designer and illustrator based in a Tuscan hill town." That is the entire hero copy — no giant name, no subheading, no call-to-action button in this block.

On large screens only (hidden below the large breakpoint), a floating badge card overlaps the top-right of this block: pale lilac background, 4rem radius, 2px cocoa border, about 46rem wide, positioned absolutely at the top right, initially transparent and revealed with the page (exact reveal timing not recorded). Inside it, centred: an uppercase pixel-face label reading "AKA MARA" at 1.8rem, then a square octagon-clipped animated portrait placeholder about 20rem wide. The octagon clip is a rounded-corner octagon (corners cut at roughly 45 degrees with softened vertices) with a 2px cocoa stroke tracing the same path; implement it with an SVG clip path plus a stroked outline path, image covering the square. The same octagon treatment recurs in §4, so build it once as a reusable component.

## §4 Work category tiles

Below the intro, a 12-column grid (2.5rem gutters) holds three large category links, each spanning 8 of 12 columns on desktop and the full width on mobile, alternating alignment: first tile starts at column 1, second starts at column 5 (pushed right), third starts at column 1 again, producing a gentle zig-zag down the page. On very wide screens the whole grid is capped at two-thirds width and centred.

Each tile is one big link containing:

- A muted, looping, inline video placeholder (labelled box, multiply blend mode against the off-white background so its edges melt into the paper). On desktop the tile media is greyscale by default and transitions to full colour on hover; on mobile it is in colour and autoplays. Video dimensions follow the media's natural ratio; keep a wide, cinematic placeholder.
- A centred display-face heading under the media at the category size from §1, which changes colour to the pale lilac on hover with the 100ms fast transition. Note the lilac-on-off-white heading is intentionally low-contrast and playful; keep it.

The three fictional categories, in order: "Featured", "Playground", and "Ads & Animation". Each links to an in-page anchor (`#featured`, `#playground`, `#ads-animation`). No descriptions, dates, client names, or tags accompany the tiles.

## §5 About panel with halftone and marquee

A section eyebrow in the pixel face at lead size reads "In a Nutshell", centred, above a wide panel that spans columns 2–12 of the 12-column grid on desktop and the full width on mobile.

The panel itself: pale lilac background, 4rem radius, 2px cocoa border (1px on mobile), internal padding, contents centred in a column with 2.5rem gaps. Inside, top to bottom:

1. A square octagon-clipped portrait placeholder (same component as §3), about 20rem wide on mobile and 30rem on desktop.
2. A scrolling marquee strip behind/above the portrait area: a horizontal ribbon of repeated wide illustrated banner placeholders (each 15rem tall on mobile, 30rem from 768px up), clipped by cocoa side borders, translating continuously sideways. The ribbon's gap transition is measured at 300ms ease-out; the scroll speed itself is not recorded, so choose a slow, calm loop and do not claim a specific duration. The marquee is decorative: hide it from assistive technology or mark it presentational, and pause it under `prefers-reduced-motion`.
3. The biggest heading on the page, display face: "Hi there".
4. A centred paragraph, max three-quarters width on large screens: "I work in illustration and 2D animation. If you have a project that fits my sign, I'm here to listen. Got something big in mind? Let me introduce you to Fern Studio, the essence of my creative practice."
5. A pill button labelled "About" with a small right-arrow glyph, 1px/2px cocoa border, padding 0.8rem vertical and 1.6rem horizontal; on hover it fills cocoa and its text turns pale lilac, 100ms fast transition. It links to `#about`.

Behind the panel on desktop only, offset so it peeks out around the edges, sits an animated halftone layer: a dot pattern (radial-gradient dots on a 0.4em grid, multiply blend, very high contrast) whose focal point drifts around the panel on a measured 4000ms ease-in-out infinite loop, moving through positions roughly (60%, 20%) → (60%, 60%) → (30%, 40%) → back to (60%, 20%). Implement with animated CSS custom properties registered via `@property` so the gradient centre interpolates smoothly; if `@property` is unsupported, the layer may sit still — that is acceptable. A small animated sticker-like placeholder image overlaps the panel's top-right corner on desktop, translated up by a quarter of its height; hidden on mobile.

## §6 Reading section

Eyebrow in the pixel face at body size: "More to Read". Heading in the display face at category size: "After Work". Beneath it a small square multiply-blended animated placeholder about 15rem wide, then a bold lead paragraph, centred, max three-quarters width (two-thirds on extra-large): "Thoughts, processes and insights that emerge while I work. Away from noise, close to ideas."

Then a row of three white cards (stacked full-width on mobile, equal thirds from the medium breakpoint, 2.5rem gaps). Each card: white background, 2.4rem radius, cocoa border (1px mobile, 2px desktop), padding 2rem top and 3rem bottom, contents centred in a column with 1.5rem gaps. On hover the whole card rotates 5 degrees with the 100ms fast transition — a deliberate sticker-like tilt. Card contents, top to bottom: a pixel-face eyebrow "Read me!", a body-face title, and an underlined text button "Read it here" (2px underline, 8px offset) whose underline disappears when the card is hovered. The whole card is one link to a fictional article address such as `https://reading.example/paper-puppets`.

The three fictional cards:

1. Title: "A Paper Puppet Pavilion at the Comics Fair"
2. Title: "Fern Studio at Design Days"
3. Title: "Launching My Studio"

Below the cards, a pill button identical in style to the §5 button (hover fill cocoa, text turns off-white this time) labelled "Check my socials!" with the arrow glyph, linking to `https://social.example/mara-venn`.

## §7 Footer

The footer is body-face text with 1rem padding (2.5rem on desktop, extra top padding). First row: "Write at" followed by the arrow glyph, then a pill button containing the fictional address `hello@mara-venn.example` (hover fill cocoa, text off-white, 100ms transition). Second row: an arrow glyph and an underlined home link labelled "Home" pointing to `#top`. Bottom row, spread apart on desktop and stacked on mobile: left, "All Rights Reserved | 2026"; right, a small (1rem) row of underlined links with 4px underline offset, underline removed on hover, 100ms transition: "Design by", "Code by", "Cookie", "Privacy" — all pointing to fictional `.example` addresses. These are plain text links; do not build any consent interface behind them.

## §8A Motion Table

Evidence: rendered CDP capture at 1440×900 (desktop) and 390×844 (mobile). Every duration, delay, and easing below was measured in that capture; rows marked "not recorded" were not observed as animation events in the capture and must not be given an invented duration.

| Trigger | Element | Effect | Duration / delay / easing | Evidence |
|---|---|---|---|---|
| Page load | Whole content wrapper | Opacity 0 → 1 fade-in | 150ms, 150ms delay, ease-in | CDP, desktop + mobile |
| Continuous (desktop) | Halftone backdrop (§5) | Gradient focal point drifts through four keyframe positions, loops | 4000ms, 0ms delay, ease-in-out keyframes, infinite | CDP, desktop |
| Load / scroll | Small looping video tile | Opacity transition | 100ms, 0ms delay, cubic-bezier(0.4, 0, 1, 1) | CDP, desktop + mobile |
| Load / scroll | Video play-button overlay | Opacity transition | 150ms, 0ms delay, ease-in | CDP, desktop + mobile |
| Scroll (desktop) | Fixed bar (§2) | Shrinks/expands: background colour, bottom border colour and width, top and bottom padding transition together | 100ms, 0ms delay, cubic-bezier(0.4, 0, 1, 1) | CDP, desktop |
| Scroll | Content images | Opacity transition to fully opaque | 100ms, 0ms delay, cubic-bezier(0.4, 0, 1, 1) | CDP, desktop + mobile |
| Page load | Floating badge card (§3) | Fades in from transparent | not recorded | Not observed in CDP capture |
| Hover (desktop) | Category tile media (§4) | Greyscale → full colour | not recorded | Not observed in CDP capture |
| Hover | Category heading (§4) | Text colour cocoa → pale lilac | not recorded | Not observed in CDP capture |
| Continuous | Marquee ribbon (§5) | Horizontal translation loop | not recorded | Not observed in CDP capture |
| Hover | Pill buttons (§5, §6, §7) | Fill cocoa, text lilac or off-white | not recorded | Not observed in CDP capture |
| Hover | Reading card (§6) | Rotates to 5 degrees; inner underline removed | not recorded | Not observed in CDP capture |
| Hover | Footer and card text links | Underline removed | not recorded | Not observed in CDP capture |
| Scroll | Section reveals, sticker, portrait | Any entrance animation beyond the rows above | not recorded | Not observed in CDP capture |
| Autoplay (mobile) / hover-or-load (desktop) | Category video placeholders | Muted looping playback | not recorded | Not observed in CDP capture |

Do not add scroll-jacking, parallax, cursor trails, page transitions, or entrance choreography beyond the measured rows above; none were measured.

## Responsive

- Breakpoints observed in the measured CSS: 640px, 768px, 1024px, 1280px, and 1536px (40/48/64/80/96rem at the 10px root), with most layout switches at 768px (medium) and the floating badge appearing at 1024px (large).
- At 390×844: single column throughout; category tiles full width with colour autoplaying media; floating badge, halftone layer, and corner sticker hidden; borders 1px; headings at their fixed mobile sizes (4rem category/panel, 3rem lead, 1.8rem body); reading cards stacked; footer rows stacked.
- At 1440×900: 12-column zig-zag tiles, badge overlapping top-right, halftone and sticker visible, 2px borders, fluid clamp() type at or near its upper values.
- Marquee item height doubles from 15rem to 30rem at 768px. Panel and grid widths follow §4–§5 column spans; nothing may overflow horizontally at either reference size.

## What does not exist

- No visible navigation menu, logo lockup, or hamburger in the fixed bar.
- No hero headline with the person's name, no portrait hero image, no call-to-action in the intro block.
- No project grid with thumbnails, dates, clients, or case-study links beyond the three category tiles.
- No services list, pricing, testimonials, client logos, awards, statistics, or FAQ.
- No contact form, newsletter signup, search, language switcher, or dark-mode toggle.
- No cookie banner, consent dialog, popup, modal, loader, or spinner.
- No blog index beyond the three reading cards; no article pages in scope.
- No social feed embeds; social presence is a single pill button and footer text links.

## Build

Build one static page: semantic landmarks (`nav` for the fixed bar, `main`, footer as a contentinfo region), the octagon portrait as a reusable inline-SVG component, labelled placeholder boxes for every image and video (with visible captions naming what belongs there), the marquee as a duplicated ribbon translated with a CSS keyframe loop (speed your choice, calm), the halftone via registered custom properties, and hover states exactly as specified. Keep all copy fictional as written above, all links `.example` or in-page anchors, and all colour within the §1 palette. Respect `prefers-reduced-motion` by stilling the marquee and halftone drift.

## Verify

- At 1440×900 and 390×844: no horizontal scroll; zig-zag tiles on desktop, stacked tiles on mobile; badge, halftone, and sticker present only at desktop widths.
- Hover each category tile: media colourises (desktop), heading turns lilac within about 100ms.
- Hover each reading card: it tilts 5 degrees and its "Read it here" underline disappears.
- Hover every pill button: cocoa fill with lilac or off-white text as specified.
- Halftone focal point visibly drifts on a roughly 4-second loop; marquee scrolls continuously and pauses under reduced-motion settings.
- Search the build output: no real names, no real domains, no email outside `.example`, no cookie or consent interface, and no colour outside the five measured palette values.
