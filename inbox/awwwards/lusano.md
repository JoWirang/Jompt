---
title: Marlow & Fen Heirloom Furniture Gallery
sourceUrl: https://www.lusano.com
siteType: E-commerce
author: tole
tags: furniture, gallery, serif, minimal, product-list
---

# Marlow & Fen Heirloom Furniture Gallery

## Role

You are a front-end builder recreating, as a single self-contained page, the quiet gallery experience of a small heirloom-furniture studio. Everything in this specification is fictional: the studio name, the product names, the people, the prices, the copy, and the contact details were invented for this replica. Build the atmosphere and the interaction model faithfully — a calm, editorial, product-first gallery — without copying any real brand, photograph, or text.

## Goal

Produce one page that feels like walking through a hushed showroom. A visitor arrives, a short preloader counts up, and then a full-height product gallery takes over: one large piece of furniture at a time, its name and number set in a refined serif, with room-based filters (All / Sleep / Live / Eat / Work) that narrow the collection. A slim navigation bar with a live local clock sits above the gallery, and a dropdown menu carries the studio links, an email address, and a social link. The page should read as expensive through restraint: warm off-white and deep brown, generous empty space, hairline rules, small type, and slow colour transitions rather than decoration.

## Rules

- Fictional content only. Use the invented studio name "Marlow & Fen", the invented product names in this specification, and placeholder boxes for every photograph. Never hotlink or reproduce real imagery.
- One page, no routing library required. Product entries may link to placeholder detail anchors, but the deliverable is the gallery page itself.
- No cookie banner, no consent dialog, no newsletter popup, no chat widget, no promotional modal of any kind.
- No prices with real currency checkout, no cart, no account system. An "Inquire" affordance is a mailto-style placeholder link only.
- Keep the palette to the measured colours listed in §1. Do not introduce bright accent colours, gradients, drop shadows, or rounded pill buttons.
- Type is a single classical serif family throughout, including navigation, labels, and numbers. Do not add a sans-serif UI font.
- Motion is slow and soft: colour and opacity cross-fades measured in hundreds of milliseconds, line-drawing underlines, and blurred fade-ins for imagery. No bouncing, no spring overshoot, no parallax spectacle.
- Every image is a labelled placeholder box with its intended subject written inside it, at the aspect ratios specified.
- Contact details use `.example` addresses only, for example `hello@marlowfen.example`.
- The layout must work at a wide desktop width and at a narrow phone width, with the breakpoint behaviour described under Responsive.

# Replica Specification

## §1 Palette and type

The measured palette is a warm brown scale on an off-white ground. Use at most these seven measured values:

- Off-white ground: `#f7f4ef`
- Deep brown (primary text and dark ground): `#4a2214`
- Mid brown: `#6f402d`
- Warm tan brown: `#88583c`
- Pale tan: `#bc9b7c`
- Palest sand: `#d7c6b3`
- Near-black brown-black for the darkest text and overlays: `#000`

Two themes invert each other. In the light theme the ground is the off-white and the foreground is the deep brown; in the dark theme the ground is the deep brown and the foreground is the off-white. Hairline rules use the current foreground at low opacity, roughly one twentieth of an em thick, so lines feel drawn rather than printed. A theme toggle in the gallery controls flips between the two themes, and the flip is a slow colour cross-fade, not a snap.

Typography is one classical old-style serif with bracketed serifs, a modest x-height, and old-style figures — the character of a Garamond-like book face. Everything is set in it: the wordmark, navigation, product titles, filter labels, counts, and the clock. The base label size is small, around 1.2rem, with a slightly larger 1.4rem for secondary text; product titles and section statements step up through roughly 3.6rem to about 5rem. Letter-spacing stays at the font's natural spacing — no tracked-out uppercase micro-labels. Italics are used sparingly for indices, style labels, and emphasised words inside statements. Numbers are part of the design: each product carries a two-digit index, filter counts sit beside their labels in smaller type, and a percentage counter runs during the preloader.

Page gutters are generous: about 2.1rem at desktop width, tightening to about 1.5rem on smaller screens. Image corners, where rounded at all, use a small half-rem radius. Portrait product imagery follows an aspect ratio near 0.91 (slightly taller than wide) and landscape imagery near 1.49.

## Preloader

On first load a preloader covers the viewport in the deep brown theme. In the middle sits the studio wordmark, large, in off-white serif. Along the bottom edge, three zones are spread left, centre, and right: a short line of small text on the left, a smaller wordmark in the centre, and a percentage counter on the right that climbs from `00 %` toward one hundred as assets settle. Small stacked text lines sit above the bottom row. When loading completes the whole preloader fades and blurs away — imagery elsewhere on the page arrives through a blur-in, starting heavily blurred (around a 2.5rem blur radius) and resolving to sharp while opacity stays present. The preloader must never trap the visitor: if assets stall, it dismisses anyway after a few seconds, and it never reappears during the session.

Placeholder for the wordmark: a centred text wordmark, "Marlow & Fen", set in the serif, not an image.

## Navigation bar and clock

A fixed navigation bar spans the top. On the left is the wordmark as a home link. The bar itself has a translucent ground with a backdrop blur, so product imagery softens as it passes beneath, separated from the page by a hairline. Near the wordmark sits a small live clock showing the studio city's local time, labelled with the city name and a timezone word, updating every second in the same small serif. On the right is a menu toggle button: a hamburger glyph that morphs into an X when open, beside the label of the currently active page, which cross-fades vertically when the page label changes.

Opening the toggle drops a full-width dropdown panel beneath the bar. Inside, a vertical list of large serif links — Products, About, Lifestyle — each with a small count or index beside it and a hairline rule under each row. The active link is marked, inactive links dim. At the bottom of the dropdown a row spreads three items: an email link (`hello@marlowfen.example`), a small wordmark or monogram in the centre, and a social link labelled with the platform name. Hovering a dropdown link shifts its colour slowly toward the mid brown; the underline line grows from the left. Closing the menu reverses the panel with the same soft motion. The dropdown never pushes page content; it overlays it.

## Gallery controls: filters, view toggle, theme

The gallery fills the viewport height and pans through the collection rather than scrolling a long page. Near the bottom edge, the gallery's own control bar holds three groups. First, room filters as plain text buttons separated by slashes: `All / Sleep / Live / Eat / Work`. The active filter is full-strength foreground; inactive filters are dimmed and brighten on hover over a slow colour fade. Choosing a filter re-flows the gallery to only the pieces for that room, with pieces outside the filter fading and collapsing out rather than snapping away. A small count of visible pieces sits with the filter group, phrased like a quiet tally next to the word for the whole collection.

Second, a view toggle switches between a list view and a grid view, the two options separated by a small `[ + | - ]`-style bracketed glyph control. The active option is marked; switching cross-fades and re-arranges the pieces through intermediate transition boxes that carry each product image from its old position to its new one.

Third, a theme button flips the light and dark themes described in §1. Its label or icon indicates the theme you will get, and the whole page — ground, text, rules, controls — cross-fades colour together over the same slow duration.

On the right of the control bar, a small "scroll" hint text appears while there are more pieces below, and the currently centred product's index and title are echoed in miniature, updating as the visitor moves through the collection.

## Product gallery: list view

The default view is a tall, single-column procession of products. Each entry is dominated by one large placeholder image box — portrait ratio for beds, chairs, and tables shown from the front; landscape ratio for wide pieces — centred in the viewport width with wide margins of empty ground on either side. Beneath or beside the image, a row carries the two-digit index and the product title in serif, for example `01 — Alder Bedside Table`. Hovering an entry while a pointer is available slightly enlarges or sharpens the image and brings its title to full strength while neighbouring entries recede in opacity; on touch devices this hover state simply does not exist and every entry rests at full strength.

The invented collection, in order, with room and type:

1. `01` Alder Bedside Table — Sleep, Tables. Placeholder: ebonised oak bedside table, front view, tan drawer front.
2. `02` Alder Armless Chaise — Live, Sofas. Placeholder: walnut chaise with woven cross-wave upholstery, side view.
3. `03` Wren Lounge Chair — Live, Chairs. Placeholder: ebonised lounge chair, side profile.
4. `04` Alder Swivel Lounge Chair — Live, Chairs. Placeholder: ebonised swivel chair, front view.
5. `05` Halloway Bed — Sleep, Beds. Placeholder: panelled bed with velvet headboard, side view.
6. `06` Alder Bench — Live, Benches. Placeholder: long ebonised bench, front view.
7. `07` Marrow Dining Table — Eat, Tables. Placeholder: stone-topped dining table, front view.
8. `08` Marrow Dining Armchair — Eat, Chairs. Placeholder: ebonised dining armchair, side view.
9. `09` Alder Counter Stool — Eat, Stools. Placeholder: natural-finish counter stool, side view.
10. `10` Alder Desk — Work, Tables. Placeholder: ebonised desk table, side view.
11. `11` Alder Mirror — Live, Objects. Placeholder: walnut-framed mirror, side view.
12. `12` Harrow Coffee Table — Live, Tables. Placeholder: oak coffee table with ebonised base, side view.
13. `13` Rill Cocktail Tables — Live, Tables. Placeholder: travertine cocktail tables, side view.
14. `14` Alder Bookshelf — Work, Storage. Placeholder: single ebonised bookshelf, front view.
15. `15` Alder Bed — Sleep, Beds. Placeholder: ebonised bed with leather headboard, side view.

Scrolling is smooth and slightly eased, as if the page has gentle inertia, and entries blur-fade in as they enter. Behind the list, a very subtle warped background tint shifts between the pale sand and off-white tones as different pieces centre, tinted by each product's dominant warm brown. The tint change is a slow background-colour cross-fade; it should be felt rather than noticed.

## Product gallery: grid view

The grid view shows the same fifteen pieces as a multi-column mosaic of smaller placeholder boxes, each with its number and title in a compact row beneath the image. Portrait and landscape ratios are preserved per piece, so the grid has an irregular editorial rhythm rather than uniform tiles. Pieces excluded by the active room filter fade out and leave the flow. Hovering a grid item brings its image to full opacity while others dim slightly. Clicking any item, in either view, is a placeholder link to a detail anchor; a real detail page is out of scope for this replica, but the link affordance — pointer cursor, title colour shift — must be present. A custom cursor may appear over gallery imagery on pointer devices: a fine crosshair with a small text label such as "View" that follows the pointer and expands over clickable pieces. It must never hide the system cursor entirely for keyboard or touch users, and it disappears when the pointer leaves the gallery.

## Studio statement and footer

Below the gallery, a quiet statement section sets one large serif sentence, for example: "An architectural approach to furniture — pieces built slowly, in small numbers, to be kept." The sentence reveals line by line, each line masked and rising into place, with an italic word or two for emphasis. Under it, a small block gives the studio city and a line about visiting by appointment, plus the email placeholder `hello@marlowfen.example`.

The footer is minimal: a hairline rule, the wordmark, the city and timezone label with the live clock repeated small, and the three navigation links again. No newsletter form, no social icon row beyond the single text link, no legal wall of text. A skip-to-content link exists for keyboard users and becomes visible on focus.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is written as "not recorded"; no duration below is invented.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Page load | Preloader percentage counter | Counts from `00 %` upward while assets load | not recorded |
| Page load complete | Preloader overlay | Fades/blurs away revealing gallery | not recorded |
| Image enters / loads | Product placeholder imagery | Blur-in from a heavy blur (about 2.5rem radius) to sharp, opacity present throughout | not recorded |
| Hover | Navigation and dropdown links | Colour shifts toward mid brown | 800 ms |
| Hover / click | Filter buttons | Opacity brightens to full strength (rendered) | 250 ms |
| Hover | Gallery item image | Opacity settles to full; neighbours recede | 250 ms |
| Hover | Line-button underline | Hairline grows under label, colour follows | 800 ms |
| Click | Theme toggle | Whole-page ground/foreground colour cross-fade | 800 ms |
| Click | View toggle (list/grid) | Pieces re-arrange via transition boxes, opacity cross-fade | 800 ms |
| Filter change | Excluded product entries | Fade out and leave the flow | 300 ms |
| Image load | Transition-box product imagery | Opacity fade-in as each image settles (rendered, both viewports) | 300 ms |
| Pointer move | Custom crosshair cursor sticks | Colour shift over interactive imagery (rendered, desktop) | 400 ms |
| Scroll into view | Statement lines | Masked lines rise into place, staggered | not recorded |
| Menu open/close | Dropdown panel | Panel reveals under navigation bar; hamburger morphs to X | not recorded |
| Continuous | Clock | Second hand value updates each second | 1000 ms interval |
| Script-driven tweens | Page transitions and text lines | Eased tweens, commonly strong ease-out / in-out curves | 400–1200 ms range observed in script literals |

Measured stylesheet transitions cluster at 250 ms, 300 ms, 400 ms, 600 ms, and 800 ms, with colour changes almost always at 800 ms and opacity at 250–300 ms. A spinning preloader glyph for image loading, if used, rotates linearly at 1000 ms per turn; keep it nearly invisible or omit it. Easing is a soft ease-out for entrances and ease-in-out for theme and view changes; no bounce or elastic easing anywhere.

## Responsive

The measured breakpoint is around 967 px. Above it, the desktop arrangement applies: wide 2.1rem gutters, the full navigation bar with clock, the control bar in one row, and the grid view in multiple columns. At and below it, gutters tighten to about 1.5rem, product imagery widens relative to the screen, the wordmark moves to a compact mobile position in the bar, the clock may hide, filters wrap or shrink to smaller type, and the grid collapses toward fewer columns while the list view remains a single column. Hover-only effects (image emphasis, custom cursor, neighbour dimming) apply only where a fine pointer exists; touch layouts rest at full opacity with tap targets at least as tall as the label text plus padding. Honest limit: only the two broad arrangements above are specified; intermediate tablet widths and very large monitors were not separately verified, so interpolate gutters and image widths proportionally rather than inventing extra breakpoints.

## What does not exist

- No shopping cart, checkout, payment, or account sign-in.
- No prices on the gallery entries and no "add to bag" buttons.
- No search box, no sort dropdown, no pagination.
- No cookie or consent banner, no popup, no newsletter capture.
- No blog, journal, or news section on this page.
- No social feed embeds, videos, or autoplaying media.
- No sans-serif type, no bright accent colour, no gradients, no drop shadows.
- No product detail page in this deliverable — entries link to placeholder anchors only.
- No footer sitemap, legal columns, or payment icons.

## Build

Build a single page with semantic landmarks: a skip link, a header with the navigation bar and dropdown, a main region containing the gallery controls, the list/grid gallery, and the statement, and a minimal footer. Model the fifteen products as a small data array with index, title, room, type, aspect ratio, and placeholder label, and render both views from that one array so filtering and view-switching stay consistent. Implement the two themes as CSS custom properties for ground, foreground, and their inverses, toggled by a class on the root element, with colour transitions at 800 ms. Implement filters as buttons that set the active room and toggle a hidden state on non-matching entries with a 300 ms opacity fade. Implement the preloader as an overlay that counts up while images (placeholder boxes) settle and always dismisses within a few seconds. The clock reads the visitor's time formatted for the studio city label and updates once per second. Smooth scrolling may use a light inertia helper, but native scrolling with scroll-behaviour smoothing is acceptable if it stays gentle. All imagery is labelled placeholder boxes; no external assets, fonts beyond a generic classical serif stack, or network calls are required.

## Verify

- Load the page: preloader shows the wordmark and a climbing percentage, then dismisses and never returns.
- Confirm the fifteen entries appear in order with correct indices, titles, and placeholder labels, in list view first.
- Click each room filter — All, Sleep, Live, Eat, Work — and confirm only matching pieces remain and the count updates.
- Switch list/grid views both ways and confirm no piece is lost, duplicated, or reordered.
- Toggle the theme and confirm ground and foreground invert with a slow cross-fade, and text stays readable in both.
- Open and close the menu; confirm the three links, email, and social link are present and the hamburger becomes an X.
- Hover links, filters, and gallery items on a pointer device and confirm the slow colour/opacity shifts; confirm no hover dependence on touch.
- Resize through the 967 px breakpoint and to a narrow phone width; confirm gutters tighten, nothing overlaps, and the control bar stays usable.
- Confirm there is no cookie banner, popup, cart, search, or sans-serif type anywhere.
- Keyboard-tab through the page: skip link appears, all controls are reachable and visibly focused.
