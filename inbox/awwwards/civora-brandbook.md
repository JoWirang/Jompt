---
title: Civora Brandbook
sourceUrl: https://brand.helloasso.com/
siteType: Business & Services
author: tole
tags: brandbook, mosaic, community, splash, guidelines
---

# Civora Brandbook

## Role

You are a front-end developer building a single-page brandbook homepage for Civora, a fictional platform that helps community groups collect support, sell tickets, and run memberships. The page is deliberately spare: a mostly white splash screen carrying one enormous black name and a small tagline at the lower left, followed by a full-screen mosaic of many small colour photographs of people, divided by thin white grid lines, with three theme tiles for generosity, culture, and sport sitting over the photographs. Add nothing that is not specified here: no navigation bar, no footer, no forms, no extra chapters, and no invented brand-guideline content beyond the splash and the mosaic.

## Goal

One self-contained page that feels like a poster first and a wall of faces second. The visitor lands on white, reads the name at poster scale, takes in the tagline, then scrolls into a dense full-screen grid of small colour images of people taking part in sport, culture, community life, food, and work. The three theme tiles invite a hover and a click, and clicking rearranges the mosaic rather than leaving the page. Every photograph is a labelled placeholder box; load nothing external, and let the contrast between the empty white splash and the crowded colour mosaic carry the whole experience.

## Rules

- Use only the fictional brand, tagline, credit line, theme labels, and copy written in this prompt.
- Keep the splash mostly white with black type; colour arrives through the small green accent square, the theme colours named in the palette, and the mosaic placeholder panels.
- Motion must follow the measured and rendered values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show the name, tagline, tiles, and mosaic in their settled state with no entrance reveal, no wipe, and no blinking caret.
- All links, if any are needed for focus order, point to in-page anchors or to addresses ending in .example. The one contact-style address allowed is hello@civora.example, and it does not need to be displayed.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: volunteers packing food parcels" or "Placeholder: youth football training".
- The theme tiles are controls over the mosaic, not links to other pages. Clicking a tile rearranges the mosaic in place and never navigates away.

# Replica Specification

## §1 Palette and type

Measured main colours, and only these values, form the palette:

- Near-black `#101010`: the enormous name, the tagline, the credit line, and all main text on the white splash.
- White `#fff`: the splash ground and the thin grid lines that divide the mosaic photographs.
- Deep leaf green `#4a8100`: the principal accent, used for the small square that appears beside a theme tile on hover and for faint grid-line details during loading.
- Culture red `#f0393c`: the warm red associated with the culture theme and its mosaic panels.
- Pale sky blue `#bdd4ee`: the soft blue associated with the generosity theme and its mosaic panels.
- Pale lemon yellow `#f8f899`: a light yellow highlight used sparingly among the mosaic panels and theme accents.
- Forest green `#2e5b46`: a darker green for depth among the mosaic panels and secondary accents.

Around those measured values, describe the rest in words: full-colour photography in the mosaic, soft mint and pastel tints among the panels, warm tan and plum tones in a few panels, and mid greys only where a quiet secondary label is unavoidable. Do not introduce saturated brand colours outside the list above; the photographs themselves supply the variety.

Typography by character only, never by name. The name uses a very bold, wide, condensed grotesque in tight capitals, scaled fluidly with the viewport so it can reach poster sizes well beyond ordinary headline scale; measured display sizes run through roughly 132 px, 150 px, and 210 px steps before fluid scaling takes over. The tagline and tile labels use a small plain rounded-feeling grotesque; measured text sizes include a 64 px top heading, 48 px and 38 px sub-headings, 24 px and 20 px navigation-scale text, 16 px button and chapter text, 14 px body and tag text, and 12 px eyebrow and caption text. The theme-tile hover label is bold, around 18 px, set tight. Corners are mostly square; the only measured radius is a large percentage radius suited to circular or pill-shaped details, so keep panels and tiles square-cornered and reserve rounding for small circular markers if any are needed.

## Splash hero

### The white field

The first viewport is mostly white and almost empty. There is no navigation bar, no menu, no logo lockup in a corner, and no call-to-action button. The emptiness is the design: a clean white field, the name, a tagline low on the left, and a small credit line. Keep generous white space on every side of the name so the page reads as a printed title page rather than a product landing page. Nothing else competes for attention in this viewport, and no scroll cue, arrow, or hint text is added.

### The enormous name

Centred in the white field sits the single word "CIVORA" in near-black, set in the very bold wide condensed grotesque described above, at a size that dominates the viewport width. The letterforms are plain and confident, with tight spacing and no outline, gradient, shadow, or decoration. The name is the headline, the logo, and the whole message of the splash at once. It enters with the page entrance reveal described in the motion table, staggered by small per-element delays, and settles into a completely still final state. Under reduced motion it is simply present from the first paint.

### Tagline at lower left

At the lower left of the splash, in small black capitals, sits the tagline: "SHOWING UP CHANGES EVERYONE." It is set in the small plain grotesque, letterspaced slightly, left aligned, and kept to one line on desktop. A blinking text caret may sit at the end of the tagline area, blinking at the measured caret timing; under reduced motion the caret is hidden or shown steady. The tagline is the only sentence on the splash, so give it clear space above and below and do not add supporting paragraphs, statistics, or buttons near it.

### Credit line

A small credit line reads "made by ATELIER NOOR", set in the same small grotesque, with the studio name in capitals. Its exact original placement was not recorded, so place it as a quiet line below the tagline at the lower left and keep it visually subordinate to everything else on the splash. It is plain text, not a link, and it carries no logo or icon.

### Loading state

Before the hero settles, the page shows a blank white screen with faint green grid lines and faint outline shapes in the centre, and the hero appears after several seconds. The total length of that wait was not recorded, so do not invent a duration for it: either show the settled hero immediately, or hold the faint grid state only until the measured entrance reveal begins. The reveal itself is timed in the motion table; the wait before it is not. Reloading shows the same brief white state before the hero appears.

## Photo mosaic

### The full-screen grid

Scrolling down replaces the splash with a full-screen mosaic: many small colour photographs of people arranged in a dense grid that fills the viewport edge to edge, divided by thin white grid lines. The subjects are people in the middle of things — sport, culture, community gatherings, shared food, and everyday work — shown in varied crops, some close and some wide, so the wall feels like a crowd rather than a catalogue. Build every photograph as a labelled placeholder box in a varied natural colour, with a short label naming the scene, for example "Placeholder: choir rehearsal", "Placeholder: neighbourhood clean-up", "Placeholder: five-a-side football", "Placeholder: community kitchen", or "Placeholder: workshop volunteers". Keep the white dividing lines thin and even, keep the grid gapless apart from those lines, and let the mosaic occupy the full height of its viewport with no heading, caption, or margin around it.

### Rearranging photographs

Scrolling or clicking swaps and rearranges the photographs, each change fast, under half a second. The exact timing of the swap was not recorded, so implement it as a plain, immediate rearrangement of the placeholder panels, or with the measured entrance timings only where they genuinely apply; do not invent a dedicated swap duration. The rearrangement changes which panel sits where, and may change panel sizes within the grid, but the wall always stays full, edge to edge, with the same thin white lines. Whether the original images are stills or moving images was not verified, so build still placeholder panels only.

### Three theme tiles

Three invisible buttons sit over the mosaic, one for each theme: "Generosity", "Culture", and "Sport". In their resting state they show little more than a small icon or marker over the photographs; the label reveals on hover. Build them as three clearly focusable controls spread across the mosaic, each labelled with its theme name for assistive technology, each carrying a small simple icon drawn in plain shapes — an open hand or heart for generosity, a mask or note for culture, a ball or figure for sport — with no external icon assets. The tiles have no card background, border, or shadow in their resting state; they belong to the photograph wall rather than floating above it in boxes.

### Hover square and label

Hovering or focusing a theme tile reveals a small bright-green square beside the tile's icon and slides the theme label in beside it. The label movement uses the measured hover timings in the motion table: a faster fade and a slightly slower slide, with the arrow detail, where present, transforming more slowly. The green square uses the deep leaf green from the palette and stays small and square-cornered. On touch devices with no hover, tapping a tile performs the same rearrangement as a click, and the label may be shown briefly as a plain state change with no invented timing.

### Clicking a tile

Clicking "Generosity" does not navigate anywhere; the mosaic photographs rearrange instead. The same in-place behaviour applies to all three tiles: a click reshuffles the wall, emphasising panels of that theme's colour family — pale sky and mint for generosity, culture red for culture, greens for sport — without leaving the page, opening a dialog, or loading new content. Whether the tiles open separate pages in some other context was not verified, so build no theme pages and no outbound links from the tiles. Keyboard activation with Enter or Space triggers the same rearrangement, and focus stays on the tile afterwards.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Delays are part of the effect where listed. In rendered form at a desktop viewport, only the theme-tile hover label was observed starting: its transform and opacity transitions below are therefore rendered values, and they confirm the measured stylesheet figures for that label. No entrance reveal, media wipe, hover arrow, call-to-action image movement, caret blink, or script-driven animation was observed starting in rendered form, so those rows rest on measured stylesheet values alone and must not be described as rendered. The total loading wait and the mosaic rearrangement were observed but their durations were not recorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Page content | Content reveals on first entry, staggered by index | 800 ms, 50 ms delay per index | cubic-bezier(0.2, 0.3, 0.1, 1) |
| Load | Media and wipe elements | Clip-path wipe reveal from fully clipped at the bottom to fully shown | 800 ms, 50 ms delay per index | cubic-bezier(0.2, 0.3, 0.1, 1) |
| Load | Whole splash | Blank white screen with faint green grid lines and faint centre outlines before the hero appears | not recorded | not recorded |
| Hover | Theme-tile label | Label fades in while sliding in beside the tile icon, with the small green square, rendered | 300 ms opacity, 400 ms transform, no delay | ease for opacity, cubic-bezier(0.19, 1, 0.22, 1) for transform |
| Hover | Theme-tile arrow | Arrow detail transforms beside the label | 1000 ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Hover | Call-to-action image | Image inside a call-to-action control transforms | 400 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Auto | Typing caret | Caret blinks between visible and hidden in hard steps, looping | 800 ms loop | step-end |
| Scroll or click | Mosaic photographs | Panels swap and rearrange, each change fast, under half a second | not recorded | not recorded |
| Click | Generosity tile | Mosaic rearranges in place; no navigation occurs | not recorded | not recorded |

Under reduced motion, the entrance reveal and wipe are removed entirely, the caret stops blinking, and the mosaic rearrangement, if kept at all, is an instant state change.

## Responsive

The design was rendered at a desktop viewport of 1440 by 900, where the theme-tile hover label movement was observed; small-screen rendered behaviour was not verified, so exact small-screen layout is not claimed. The measured stylesheet does contain a breakpoint at 767 px and below, plus hover-capable and hover-less variants, and a reduced-motion variant. Build conservatively from those facts: below 767 px, keep the splash white with the name scaled fluidly to the viewport width, keep the tagline at the lower left wrapping to at most two lines, and keep the credit line beneath it. Keep the mosaic full-screen with the same thin white lines but fewer, larger panels so labels stay readable, and keep the three theme tiles reachable without hover, with their labels available on focus and tap. Do not claim pixel-level mobile fidelity, and do not invent a mobile navigation, menu, or footer that was never observed.

## What does not exist

- No navigation bar, menu, logo corner lockup, or scroll cue on the splash.
- No footer; no footer content was reached, so none is built.
- No theme pages and no outbound navigation from the generosity, culture, or sport tiles.
- No forms, login, checkout, signup, search, or contact section.
- No real photography, film, logos, icons, or external media; labelled placeholder boxes only.
- No invented timings for the total loading wait or the mosaic rearrangement.
- No extra chapters of brand guidelines — no colour swatch pages, type specimen pages, logo rules, or download lists beyond the splash and mosaic specified here.
- No sound, autoplay media, or background music.

## Build

One self-contained page with semantic landmarks: a main region holding the splash section and the mosaic section in that order. Custom properties for the seven measured palette colours, fluid viewport-scaled display type for the name, and transform, opacity, and clip-path for all animation at the measured values. The mosaic is a gapless grid of placeholder panels separated by thin white lines, reshuffled in place by script when a tile is activated or the visitor scrolls through it; without scripting, the splash, tagline, tiles, and a static mosaic still read correctly in order. Tiles are real buttons with visible focus states, the green square and label appear on focus as well as hover, and reduced-motion preferences remove the reveal, wipe, and caret blink.

## Verify

Check the finished page against this prompt: white splash with the enormous near-black name centred; tagline at the lower left reading "SHOWING UP CHANGES EVERYONE."; small "made by ATELIER NOOR" credit beneath it; entrance reveal and media wipe at 800 ms with 50 ms stagger per index; full-screen mosaic of labelled placeholder panels divided by thin white lines; three theme tiles labelled Generosity, Culture, and Sport; hover label fading in 300 ms and sliding in 400 ms beside a small deep-green square; caret blinking in 800 ms steps; clicking a tile rearranging the mosaic without navigating; no footer, no navigation, no external media, no real brand names, and no addresses other than .example; reduced-motion mode showing everything settled; and a narrow layout below 767 px with no horizontal scrolling and both sections still reachable in order.
