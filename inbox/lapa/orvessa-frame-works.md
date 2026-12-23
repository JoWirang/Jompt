---
title: Orvessa Frame Works
sourceUrl: https://mitchelleaton.com/
siteType: Portfolio
author: tole
tags: portfolio, motion design, dark, line grid, scroll reveal
---

# Orvessa Frame Works

## Role

You are a senior front-end engineer and motion designer building a single-page portfolio for a fictional independent motion designer. Treat this document as the complete specification: layout, copy, colour, type character, imagery placeholders, responsive behaviour, and every animation timing that is stated. Where a timing is marked "not recorded", do not invent a duration for it; implement the state change in the simplest honest way (for example a scroll-linked transform with no fixed duration) and leave the timing unspecified in code comments.

## Goal

Build a dark, line-ruled, editorial portfolio homepage for "Orvessa Frame Works", the practice of fictional motion designer Sable Orvessa, based in the fictional harbour city of Port Lumen. The page must feel like a printed ledger crossed with a film contact sheet: a near-black field, mid-grey grotesque type, thick horizontal rules that form a strict row grid, and almost no decoration beyond those rules and the work itself. A visitor should understand within one screen that this is a one-person motion practice offering direction, design, and production, then be pulled down through a scroll-driven image-set sequence, an information section with client/agency/offering columns revealed behind black blinds, and a grid of eight project tiles that wake from greyscale to colour on hover. The only conversion actions are an email link and a social follow link; there is no form, no pricing, no booking flow, and no shop.

## Rules

- Fictional content only. Use exactly the fictional brand, person, place, client names, agency names, project titles, and contact details given in this specification. Do not substitute real brands, real people, or real places.
- Media are labelled placeholder boxes, never real photographs or videos. Each placeholder carries a visible label describing what would sit there (for example "[Placeholder: looping product film, portrait crop]"). Placeholder boxes keep the exact aspect ratios and positions specified, use flat dark-grey fills with a slightly lighter diagonal hatch or a centred label, and must not load any external image or video file.
- No cookie banner, consent dialog, newsletter modal, chat widget, age gate, or pop-up of any kind.
- No rounded cards, drop shadows, gradients as decoration, pill buttons, or icon fonts. Corners are square everywhere except where this specification says otherwise. The visual system is rules, rows, and type.
- One typeface character throughout: a semibold grotesque sans with tight, even spacing, used for everything from the smallest label to the largest display line. Do not introduce a serif, a mono face for body copy, or a second display face.
- Colour is restrained to the measured palette in section 1. Do not add an accent colour; emphasis comes from opacity, greyscale-to-colour shifts, and rule weight.
- Every animation duration, delay, and easing curve in the motion table is measured evidence. Implement those values exactly. Anything marked "not recorded" must not be given an invented millisecond value.
- Honour `prefers-reduced-motion`: when it is set, reveals land in their final state immediately, the scroll-driven image sets show a single static set, and smooth scrolling is disabled.
- All interactive elements are real links with visible focus states. The left/right halves of the image-set stage are pointer affordances for stepping sets; they must also be reachable and operable by keyboard with clear labels.
- Contact links use the `.example` domain only: `hello@orvessa.example` and `https://social.example/orvessa`. Never use any other domain for fictional links.

# Replica Specification

## §1 Palette and type

Measured palette (homepage only, from the page's own styles; library player chrome colours excluded):

- Page background and blind/overlay black: `#0f0f0f` — a warm-neutral near-black that covers the entire page, including behind images.
- Primary text and rule colour: `#adadad` — a flat mid grey. Rules are drawn in this same colour at full strength; text sits at the same value, so type and rules read as one material.
- Pure white `#ffffff` appears only inside media placeholders' brightest areas and any reversed label on a dark image; it is not a text colour on the page background.
- Pure black `#000000` is reserved for the deepest shadow inside media placeholders; the page itself never goes darker than the near-black above.
- Greyscale media state: project tiles and the portrait sit at 60% opacity with a full greyscale filter at rest, rising to 100% opacity and full colour on hover (desktop) or when in view (touch). That opacity/filter pair is the site's only "colour event".

That is the complete palette: three measured values plus opacity and greyscale states of the media. Do not introduce blue, red, or any brand accent.

Type character: a single semibold grotesque sans-serif, humanist-neutral, with closed apertures and even stroke weight; capitals are plain, numerals are lining and tabular-feeling. Set everything in this one face at weight 600. Body size steps with viewport width: 12px below 1024px, 14px from 1024px, and 18px from 1366px, always with line-height 1.4. Headings are not larger than body text except for the one oversized display moment in the image-set stage, which is set at `clamp(30px, 8.4vw, 120px)`. Hierarchy is otherwise created by position in the row grid, by rules above and below a line of text, and by whitespace rows — never by a size jump. Letter-spacing is normal; do not track labels out into spaced capitals. Text is left-aligned everywhere except the right-hand navigation cluster and the contact pair, which are right-aligned on desktop.

The row grid: the whole page is built on a repeating row unit. Row height is 18px on small screens, 28px from 1024px, and 35px from 1366px. A text line occupies exactly one row, with its text sitting on the baseline near the bottom of the row and 3px of padding below it (6px from 1366px). Horizontal rules are 3px thick (6px from 1366px), full width of the content column, in the text grey. Page side padding is 10px on small screens and 20px from 768px. Many rows are intentionally empty: blank ruled rows are the site's whitespace, and they must be preserved — do not collapse them.

## §2 Header

A fixed-feeling top bar built from the same row system, spanning the content width inside the side padding. Left: the wordmark "Orvessa Frame Works" on one text line. Directly associated with it, on the same visual block, the location line "Port Lumen, Vessia". Right: three text links in a row with generous gaps — "Work", "Info", "Contact". "Work" scrolls to the project grid, "Info" and "Contact" both scroll to the information section. There is no logo mark, no hamburger button at any width, and no background panel behind the header; it sits directly on the near-black field, separated from the hero by ruled rows. On narrow screens the wordmark and the three links remain on shared rows, simply tighter; nothing collapses into a menu. Header text uses the standard body size for the current breakpoint. Hover state for header links is not recorded; implement a simple opacity change with no invented timing claim, or none at all.

## §3 Hero — ruled statement block

The first section is a tall ruled field: a stack of empty ruled rows (roughly fourteen rows on desktop) occupying the upper portion of the first screen, with the statement text arriving low in the stack. Three discipline words appear as separate reveal lines, each on its own row, right-of-centre in an eight-column mental grid: "Direction", "Design", "Production", staggered so each starts further right than the one above, forming a shallow diagonal. Below them, offset to the left columns, a short paragraph in the standard body size:

"I specialise in purposeful motion design. Partnering with studios and companies worldwide, my goal is to empower their brands and captivate their audiences. Merging design, direction, and production under one roof, I strive for impactful work that is both responsive and surprising — elevating each client's vision to meet their strategic goals."

The paragraph occupies about five-eighths of the width on desktop and the full width on mobile. To its right, on desktop, a contact pair on one row: "Email" (mailto link to hello@orvessa.example) and "Follow" (link to https://social.example/orvessa), right-aligned with a wide gap between them. On mobile the contact pair moves below the paragraph. The hero contains no image, no button, and no headline larger than body text; its drama is the empty ruled rows and the staggered discipline words. Text lines in this block reveal by rising from below their row mask (see motion table). A large animated wordmark treatment may occupy the empty ruled field as a placeholder labelled "[Placeholder: animated line-drawn wordmark across the ruled field]"; its internal animation timing is not recorded, so keep it static or scroll-linked without a claimed duration.

## §4 Image-set stage — scroll-driven sets

Immediately after the hero, a tall scroll section (about 250vh) containing a sticky full-viewport stage. The stage holds three image columns arranged as an asymmetric mosaic: on desktop, a two-column grid where the left column is a tall portrait stack spanning both rows, the top-right cell is a wide landscape frame, and the bottom-right cell is a second landscape frame. On mobile the mosaic becomes a single column of four rows: landscape, portrait, landscape, with the order shuffled so the portrait sits second.

There are five image sets. Each set is a trio of placeholders (one per mosaic cell) labelled, for example, "[Placeholder: Set 1 portrait film still]", "[Placeholder: Set 1 landscape still A]", "[Placeholder: Set 1 landscape still B]", through Set 5. Only one set is fully visible at a time. As the visitor scrolls through the tall section, the sets translate through their cells: the portrait column slides vertically, one landscape cell slides horizontally, the other slides vertically in the opposite direction, all driven by a single scroll-progress value from 0 to 1 across the section. The motion is scroll-linked, not timed; its duration is not recorded because it is bound to scroll position. The left half and right half of the stage are invisible step controls: clicking or tapping the right half advances toward the next set, the left half steps back, and the cursor over each half becomes a chunky left or right arrow drawn in the text grey. At the first set the left arrow cursor reverts to the default cursor, and at the last set the right arrow does the same. A huge display line in the clamp size from section 1 crosses the stage, centred, non-interactive, reading "Frame by frame" — it starts translated down by about 60vh and rises through the stage as scroll progress increases, while a second line, "set by set", moves in the opposite direction. Both are scroll-linked; no fixed duration is recorded. Above and below the mosaic are single ruled spacer rows. The stage must never trap scroll: normal page scrolling always continues past it.

## §5 Information — portrait, statement columns, and blinds

The information section (the "Info"/"Contact" anchor target) opens with a few ruled rows, then splits into two halves on desktop and stacks on mobile.

Left half: a tall portrait placeholder labelled "[Placeholder: studio portrait, greyscale, 60% opacity]" in a 3:4-ish crop, covered at first by a stack of black horizontal blinds — many thin near-black bars, one per row of the grid, that scale away from the top as the section scrolls into view, uncovering the portrait row by row. The portrait itself stays greyscale at 60% opacity permanently; it never colourises.

Right half: three stacked blocks, each headed by a row of three labels and followed by a column list revealed behind a black overlay panel that wipes upward:

- Header row: "Brand", "Agency", "Offering" — three labels spaced across thirds (quarters on very wide screens).
- First list block (brands, fictional): Halden Watch Co., Corvane Luggage, Pell & Rook, Maison Verre, Alto Athletics, Brenner Audio, Solace Eyewear, Fennel Hotels, Orison Motors, Kestrel Optics, Vela Jewellery, Nordhaus Living. Presented in three columns.
- Second header row repeats the same three labels: "Brand", "Agency", "Offering".
- Second list block mixes the three categories in three columns: agencies — Studio Marrow, Field & Form, Bureau Lumen, Atelier Nord, Paperplane Co., Sensitive Works, Tomorrow Office; offerings — Creative Direction, Digital Design, Fake out-of-home, Immersive 3D Billboards, Project Management, Social Campaigns, Storytelling through motion. Keep the three-column arrangement with each column reading as its own list.
- Closing row: "Email" on the left two-thirds and "Follow" right-aligned, repeating the hero contact pair with the same fictional links.

Each list block sits under a black overlay that scales away from the top when the block enters the viewport, with the three columns staggered (see motion table). The column text itself fades in as the overlay clears. Ruled rows separate every block; preserve the empty rows.

## §6 Work grid — eight project tiles

A "Work" section with a sticky header row that stays pinned at the top of the viewport while the grid scrolls beneath it: a ruled row, the word "Work" on its own text line, then another rule. Below, eight project tiles in rows: four across on desktop (each a quarter width), three across on tablet widths, two across on mobile. Each tile is a single link containing, top to bottom: a 3:4 portrait media placeholder, a text line with the project title, and a rule beneath the title that is invisible at rest. The eight fictional projects, in order:

1. "Maison Verre: Paper Garden" — placeholder labelled "[Placeholder: looping campaign film, portrait crop]".
2. "Halden: Meridian Chronograph" — "[Placeholder: watch product still, portrait crop]".
3. "Pell & Rook: Rouge No. 9" — "[Placeholder: fragrance film still, portrait crop]".
4. "Alto: Tailwind Runner" — "[Placeholder: footwear still, portrait crop]".
5. "Alto: Aero Knit" — "[Placeholder: footwear detail still, portrait crop]".
6. "Alto: Alphawing Racer" — "[Placeholder: racing shoe still, portrait crop]".
7. "Brenner: R25 Headphones" — "[Placeholder: headphone film still, portrait crop]".
8. "Kestrel: I/O Mag Goggle" — "[Placeholder: goggle product still, portrait crop]".

Three of the tiles are film placeholders (muted, looping, autoplaying in spirit — but as labelled placeholders they must not load media); the other five are still placeholders. At rest every tile's media is greyscale at 60% opacity. On desktop hover, the media colourises and rises to full opacity, and the rule under the title fades in. On touch devices there is no hover colourisation; tiles remain greyscale until tapped through. Tiles reveal on scroll by rising from below their row mask, staggered across each row (see motion table). Generous empty space — roughly a third of a tile height — sits below each row of tiles before the next row begins. Project links point to fictional paths such as https://orvessa.example/work/paper-garden; they do not need to resolve, but they must be real anchor elements.

## §7 Footer

The footer is minimal: a ruled row, then one text line repeating the wordmark "Orvessa Frame Works", revealed with the same rising-line motion as the hero text. No columns, no sitemap, no social icons, no copyright line, no back-to-top button. The page simply ends on the wordmark and the near-black field.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. All durations below are measured; "not recorded" means no honest value exists and none may be invented. The dominant easing across the site is `cubic-bezier(0.4, 0, 0.2, 1)`.

| # | Trigger | Element | Effect | Duration | Delay | Easing |
|---|---------|---------|--------|----------|-------|--------|
| 1 | Page load / section in view | Hero discipline words and paragraph lines | Rise from translateY(110%) inside an overflow-hidden row mask to translateY(0) | 800ms | 0ms, then sibling lines stagger at 200ms and 400ms; hero contact/paragraph lines use 100ms, 200ms, 300ms steps | cubic-bezier(0.4, 0, 0.2, 1) |
| 2 | Scroll into view | Information header labels (Brand / Agency / Offering) and closing Email/Follow row | Same masked rise as row 1 | 800ms | 0ms / 200ms / 400ms across the three labels | cubic-bezier(0.4, 0, 0.2, 1) |
| 3 | Scroll into view | Portrait blinds (stack of black bars) | Each bar scales on Y from full height to 0 with transform-origin at top, and fades out; also driven by scroll progress in the continuous variant | 1000ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 4 | Scroll into view | Client/agency/offering list overlays | Black overlay panel scales on Y away from the top, uncovering the columns | 1000ms | 0ms first column, 150ms second, 300ms third | cubic-bezier(0.4, 0, 0.2, 1) |
| 5 | Scroll into view | List column text under the overlays | Opacity from 0 to 1 as the overlay clears | 800ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 6 | Scroll into view | Work tiles (each row) | Rise from translateY(100%) inside a mask to translateY(0) | 700ms | Desktop: 0ms / 200ms / 400ms / 600ms across the four tiles in a row; mobile: 0ms for all | ease-out |
| 7 | Hover (desktop only) | Work tile media | Greyscale filter removed; opacity 60% to 100% | 800ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 8 | Hover (desktop only) | Rule under work tile title | Opacity 0 to 1 | 800ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 9 | Image finished loading | Lazy media placeholders | Opacity 0 to 1 | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 10 | Scroll through the 250vh stage | Image-set mosaic columns | Sets translate vertically/horizontally through their cells by scroll progress (0 to 1) | not recorded (scroll-linked) | — | — |
| 11 | Scroll through the stage | Oversized display lines | One line rises from +60vh, the other moves to −60vh, by scroll progress | not recorded (scroll-linked) | — | — |
| 12 | Click/tap left or right half of stage | Image sets | Step to previous/next set; arrow cursor on each half, default cursor at the ends | not recorded | — | — |
| 13 | Continuous | Smooth scrolling | Eased scroll with a 750ms duration parameter and 0.1 lerp factor in the scroll library configuration | 750ms (library parameter, not a CSS transition) | — | exponential-out curve from the library |
| 14 | Page transition to a project | Whole page | Outgoing page translates away; transition completes after a scripted wait | 1200ms wait (script literal); visual curve not recorded | — | not recorded |
| 15 | Footer in view | Footer wordmark line | Masked rise, same as row 1 | 800ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 16 | Hover | Header and contact text links | State change exists in spirit only | not recorded | — | — |

Notes for implementers: rows 1–9 and 15 were observed rendered in both desktop (1440×900) and mobile (390×844) captures, except rows 7–8 which are desktop-hover only and did not fire on mobile. Rows 10–12 are scroll/click driven and produce no fixed-duration transition; do not fake them with timed animations. Before first paint, reveals must be held in their starting state with transitions disabled so nothing flashes unmasked, then enabled once the page is ready.

## Responsive

Breakpoints measured in the stylesheet: 480px, 768px, 1024px, 1280px, 1366px, and 1720px, with the load-bearing ones at 768px (side padding 10px to 20px; mosaic and information halves switch), 1024px (body 12px to 14px; row height 18px to 28px; work grid three to four across; hover colourisation enabled), and 1366px (body 14px to 18px; row height 28px to 35px; rule thickness 3px to 6px). Below 768px: the hero paragraph and contact pair stack full-width; the image-set mosaic becomes one column of four rows with the portrait second; the information halves stack with the portrait first; work tiles go two across; tile reveal stagger collapses to 0ms; hover effects are absent. The oversized display line scales fluidly via its clamp at every width. Rendered evidence covers two viewports — desktop 1440×900 and mobile 390×844 — and both showed the full reveal system firing; intermediate widths are specified from the stylesheet breakpoints above rather than from rendered captures, so treat exact tablet composition as stylesheet-derived, not observed. The page must never scroll horizontally; overflow is clipped on the x-axis.

## What does not exist

No navigation menu or hamburger at any width. No search. No form of any kind — no contact form, newsletter signup, or enquiry builder. No pricing, services packages, or rate card. No testimonials, awards list, press logos beyond the text client list, or statistics counters. No blog, journal, or news section. No shop, cart, or checkout. No cookie or consent banner. No chat widget, no pop-up, no modal, no lightbox on the homepage. No social icon row — only the two text links "Email" and "Follow". No footer sitemap, legal links, or copyright line. No light mode or theme toggle; the page is always near-black. No accent colour anywhere. Do not add any of these.

## Build

Build as a single static page (semantic HTML, one stylesheet, one small script) or the equivalent in any framework; no backend is needed. Structure: header, hero statement section, image-set stage section, information section, work section, footer. Implement the row grid with a CSS custom property for row height and rule thickness, switched at the breakpoints in the Responsive section, and build every text line as a fixed-height row with an overflow-hidden mask for reveals. Use IntersectionObserver (with a root margin that triggers slightly before the element is fully in view) to add an in-view class that releases the masked rises, blinds, and overlays with the exact durations, delays, and easing from the motion table. Drive the image-set stage and display lines from a scroll-progress value computed from the tall section's position, applied via a CSS custom property; add click/tap and keyboard stepping on the stage halves that animates progress toward the adjacent set without a claimed duration. Add eased smooth scrolling with the 750ms / 0.1 lerp parameters from row 13, disabled under reduced-motion. Media placeholders are divs with labels, aspect-ratio boxes (3:4 for tiles and portrait, landscape for mosaic side cells), greyscale and 60% opacity at rest where specified, and the 300ms fade-in when they "load" (simulate with a class added on intersection). Keep all copy exactly as written in this specification, including the fictional names and the `.example` links.

## Verify

Check the finished page against this list: (1) background is the measured near-black and all text/rules the measured mid grey, with no accent colour anywhere; (2) the row grid is visible throughout — empty ruled rows preserved in hero, information, and footer, rule thickness and row height stepping at 1024px and 1366px; (3) hero discipline words stagger diagonally and rise with 800ms masked reveals; (4) scrolling the stage cycles five image sets through the mosaic with arrow cursors on each half and default cursor at both ends, and the oversized display line crosses the stage; (5) portrait blinds and list overlays clear at 1000ms with the 0/150/300ms column stagger; (6) work tiles rise at 700ms with the desktop row stagger, colourise from greyscale 60% to full on desktop hover with the title rule fading in at 800ms, and stay greyscale on touch; (7) at 390px wide everything stacks as specified with no horizontal scroll and no hamburger; (8) reduced-motion lands every reveal in its final state; (9) no banner, modal, form, or extra section exists; (10) every name, place, and link on the page is the fictional one from this specification.
