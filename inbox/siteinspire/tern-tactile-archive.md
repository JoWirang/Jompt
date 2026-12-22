---
title: Tern Tactile
sourceUrl: https://kin-design.com/
siteType: Agency & Studio
author: tole
tags: interaction design, archive, portfolio, collage hero, minimal
---

# Tern Tactile — an interaction-design practice, kept as an archive

## Role

You are a front-end builder recreating, as a single self-contained page, the homepage of a small interaction-design studio that has closed its doors and left its site standing as an archive of its work. Everything you invent — the studio name, the project titles, the clients, the places, the copy — is fictional. The layout, proportions, palette, type character, and motion timings below are the measured substance of the reference; reproduce those faithfully and invent the rest in the same spirit. Do not reproduce any real brand, logo, photograph, project name, or client name.

## Goal

The page has one job: state, in a single calm full-height screen, what the practice was — "We are an interaction design practice. We make relationships between people, information, places, and objects." — while a quiet collage of past-work imagery breathes behind the words on desktop. A fixed archive notice across the very top explains that the studio is closed and the site remains as a record. On a phone the same statement is followed by a stacked list of ten archive projects, each a wide image over a bold title, and then a dark footer. There is no sales funnel, no pricing, no call to action beyond navigation into the archive categories and an About page.

## Rules

- One page only. Navigation items are inert archive links (use `#` or `https://tern-tactile.example/...` placeholders); no other pages need to exist.
- Every image is a labelled placeholder box with a short fictional caption describing what the photograph would show. No external image URLs, no stock photos, no real project photography.
- No cookie banner, no consent dialog, no popup, no newsletter modal, no chat widget. The only fixed bar is the yellow archive notice at the top.
- No invented motion timings. Use exactly the durations and easings in §8A; anything not listed there does not animate.
- Square corners everywhere except the two circular controls named in the specification (the mobile scroll hint and, if you include it, a round play button pattern). No drop shadows except the hairline shadow under the archive notice.
- Text is left-aligned inside a centred content column; the page body itself is centre-aligned only as a fallback. Links are plain ink-coloured text with no underline.
- The desktop collage must never sit above the headline or header: imagery is background, text is foreground, always legible.
- Respect `prefers-reduced-motion`: stop the collage rotation and show a static set of tiles at their resting opacity.

# Replica Specification

## §1 Palette and type

Measured colours — use only these seven:

- Paper grey ground: `#f0f0f0` — the page background, the mobile menu panel, and light text on dark areas.
- Ink: `#1d1d1b` — body text, links, the dark footer background, and the text-selection background.
- Near-black panel: `#1b1b1b` — image placeholder wells before a picture fades in, the mobile menu dimming mask, hairline rules.
- Mint highlight: `#8BEDBD` — the hover and current-item background behind header navigation links, and the fill that rises behind styled inline links.
- Archive yellow: `#F3E409` — the fixed closed-for-business notice bar across the top.
- Pale panel grey: `#E5E5E5` — banner wells and the circular scroll-hint disc.
- Caption grey: `#717171` — small sub-text and figure captions.

Per-project placeholder wells on the mobile list may use flat muted tones described in words only (dusty blue, umber, ochre, slate, signal yellow) — do not add further hex values for them; approximate with the palette above or with opacity variations of ink.

Type character: two grotesque sans voices. Headings use a warm humanist grotesque in the spirit of early twentieth-century British lettering — normal weight for most headings, bold only where specified, tight leading, no letter-spacing tricks. Body and interface text use a neutral neo-grotesque sans, regular weight, with bold reserved for project titles and the hero statement. Base size on desktop is 22px with a line-height of about 1.625rem; on mobile the base drops to 16px. Header and footer interface text is small: 0.75rem on a 1.2rem line. Captions and sub-text are 0.6rem on a 0.8rem line in caption grey. The hero statement on desktop is 2.5rem on a 2.75rem line, bold. Secondary headings are 1.875rem on a 2.25rem line. Nothing is uppercase by transformation; navigation labels are written in ordinary title case. Selection colour is ink background with paper-grey text.

Layout skeleton: a sixteen-column float-style grid inside a content column capped at 1280px and centred. Between 1025px and 1440px viewport width the content column takes 80px side margins; between 720px and 1024px it takes 20px side margins; below that, 1rem side margins. Column widths are sixteenths (one column = 6.25%), and offsets are expressed as left margins in the same sixteenths. Vertical rhythm uses a coarse spacing scale: 1rem, 2rem, 3rem, and 6rem steps for margins and padding. The whole page is pushed down 35px to make room for the fixed archive notice.

## §2 Archive notice bar

A fixed bar pinned to the top of the viewport, full width, archive yellow, ink text, centred, small type (about 0.9em), 3px vertical and 6px horizontal padding, a soft hairline shadow beneath it, sitting above everything else. Its fictional text reads: "Tern Tactile is now closed for business. We are keeping this website open as an archive of our work." It never dismisses, never animates, and has no close button. The page content begins below it.

## §3 Header and navigation

On the homepage the header is positioned absolutely over the hero, transparent, full width, with a 3rem top margin and a 6rem bottom margin in the flow it overlays. Inside the content column, three zones sit on the sixteen-column grid:

1. A one-column logo block at the far left: an 80px square, solid ink-black, containing the fictional wordmark "tern" in paper grey, centred, set in the humanist grotesque at about 2.5rem. The square is a link home. In the footer the same square inverts: paper-grey square, ink wordmark.
2. A five-column navigation block offset one column from the logo. Two top-level groups, each a bold-ish plain link with a permanently visible sub-list beneath it on desktop: "Client Work" with sub-items All, Museums & Culture, Broadcast & Print, Learning, Retail, Technology; and "Research" with sub-items All, Behaviour, Learning, Materials, Technology. A third top-level item, "About", stands alone. Sub-lists are unbulleted, small interface type, each item on its own line, no indent beyond the column edge. The current section's link carries the mint highlight behind it.
3. A five-column tagline block offset three further columns, right portion of the header, containing one sentence in interface size with a forced line break: "We make relationships between people," / "information, places, and objects." It does not wrap mid-phrase; keep the break.

Header links on non-touch devices get a mint highlight on hover, applied as a background that hugs the text with 6px of horizontal padding compensated by −6px margins so the text itself does not shift. There is no underline and no colour change. The highlight appears instantly — no transition is measured for it, so do not fade it.

## §4 Hero statement with living collage (desktop)

The hero fills the viewport height (minimum about 670px on desktop) and vertically centres its content like a table cell. Inside the content column, the statement occupies ten of sixteen columns, offset two columns from the left, bold, 2.5rem on 2.75rem leading, in two movements with explicit line breaks:

"We are an interaction" / "design practice."
then, after a 1rem gap, in the same size and weight:
"We make relationships" / "between people, information," / "places, and objects."

Behind the statement, clipped to the hero box, is the collage: a loose grid of rectangular placeholder tiles, each 384px wide by 264px tall, placed at random grid positions (the grid is offset by half a tile so tiles bleed off the edges). Up to eight tiles are visible at once. Each tile is a labelled placeholder box — for example "[Placeholder: visitors leaning over a glowing tide table, fictional museum gallery]" — rendered at 60% opacity once faded in, so the paper-grey ground and the ink statement always dominate. Tiles arrive and leave one at a time on a one-second cycle: a new tile fades in while the oldest fades out and is removed. The exact timings are in §8A. The collage runs on desktop only; it never runs on a phone-width viewport, and it must pause or freeze under reduced-motion preferences.

There is no hero button, no scroll arrow on desktop, no date, no byline. The statement and the breathing collage are the entire first screen, with the header floating above and the footer waiting below the fold.

## §5 Mobile statement, contact links, and scroll hint

At phone widths the hero keeps the same statement, smaller (see Responsive), left-aligned in the content column with 1rem side margins, and gains three elements that desktop never shows:

- Two stacked plain links under the statement, each with a 2px solid ink border, inline-block, minimum width 75px, centred text, small padding: "Call Us" and "Find Us". They are fictional placeholders (`tel:`-style and map-style links to `.example` destinations are fine; never a real number or address). Each sits on its own line with a 2rem top margin.
- A circular scroll hint centred at the bottom of the hero: a 40px disc in pale panel grey with a small centred downward chevron glyph, fully round. Tapping it jumps the page directly to the project list — an instant jump, not a smooth scroll; no scroll animation is recorded.
- The collage does not run. The hero background is plain paper grey.

## §6 Archive project list (mobile presentation)

Immediately below the hero on mobile — and only on mobile; on desktop this list is not displayed on the homepage — a single column of ten archive projects, each a full-width link block with a 3rem bottom margin, inside the content column with 2rem top padding. Each project is:

- A wide image well, aspect ratio roughly 1120 × 770 (about 1.45 : 1), overflow hidden, flat muted background tone while the placeholder "loads", containing a labelled placeholder box describing a fictional installation photograph.
- Directly beneath it, the project title in bold heading type (1.875rem on mobile), ink, no underline, wrapping naturally over one or two lines. Title and client are run together in one line of text, project first, client second, separated by a space — for example "Listening to the Tide The Harbour Museum of Sound".

The ten fictional projects, in order:

1. Listening to the Tide — The Harbour Museum of Sound. Placeholder: visitors around a brass listening table.
2. The Night Ferry Jukebox — The Museum of Journeys. Placeholder: a glowing song-selection wall in a dark gallery.
3. A Field Guide to Clouds — The Weather Observatory. Placeholder: children pointing at projected cloud shapes.
4. Re:Pair — The Repair Biennale. Placeholder: hands mending a chair under a work lamp.
5. The Clockwork Sun — The Planetarium of Small Hours. Placeholder: a mechanical sun rising over a model town.
6. Beast Quest at Larkspur Hall — Larkspur Hall. Placeholder: families following paw-print projections down a corridor.
7. Invisible Rivers — The Eden Trust of Gardens. Placeholder: a misty walkway with hidden water channels lit from below.
8. First to the Future — The Museum of Flight and Folly. Placeholder: a paper aeroplane wall with visitor messages.
9. The Listening Room — The Airfield Memorial. Placeholder: a dark room, silhouettes, lights arranged as a small aircraft.
10. The Department Store of Wishes — Hartley & Sons. Placeholder: a festive window with interactive wish tags.

Images fade in as they become ready (see §8A); before that, the well shows its flat tone. Titles do not change colour on tap or hover in this list. There are no category labels, dates, excerpts, or "read more" links — image, then title, ten times, then the footer.

## §7 Footer

A full-width ink-dark band, paper-grey text, small interface type (0.75rem / 1.2rem), 2rem top padding and 3rem bottom padding, content in the same centred column on the sixteen-column grid. Desktop arrangement, left to right:

- The inverted logo square (paper grey, ink wordmark) in a one-column block.
- An address block, two columns wide, offset one column: fictional studio name and a short fictional address over three or four lines, for example "Tern Tactile Ltd, Unit 4, The Old Ropewalk, Bristol BS1 0AA" — clearly invented, never a real address.
- A newsletter block, five columns wide, offset two columns. Note honestly: in the reference as archived this form is present in the layout but its fields are not part of the visible homepage experience; if you include it, render a simple email input (paper-grey field, ink text, 40px tall, square corners, about two-thirds of the block width) beside a dark grey button (40px tall, square corners, paper-grey label "Join") and make submission a no-op that shows a short fictional thanks line. Never collect or transmit anything.
- A social block, three columns wide, offset one column: four small 25px × 20px icon placeholders in a row, evenly spaced, labelled for screen readers as fictional social profiles (for example "Tern Tactile on a photo-sharing service"). Use simple geometric glyphs or initials in boxes; do not reproduce any real network's logo.
- A copyright line: "© 2023 Tern Tactile Ltd" followed, in the archived state, by the sentence "Tern Tactile is now closed for business. We are keeping this website open as an archive of our work." Keep both; the repetition with the top bar is part of the reference's character.

On mobile the footer simplifies: logo and address blocks are hidden, the social row and copyright stack full-width with 3rem top margins, and text may wrap (the desktop footer's no-wrap behaviour is relaxed). The dark band and paper-grey text remain.

## §8A Motion Table

Motion here is quiet and functional. Two durations do almost all the work: 300ms for interface state changes and 1000ms for imagery fading. Easing is the standard `ease` throughout the measured interface transitions. The table below is the complete inventory; if a behaviour is not listed, it does not animate, and any timing not stated is not recorded — do not invent one.

| # | Trigger | Element | Effect | Duration | Easing |
|---|---------|---------|--------|----------|--------|
| 1 | Page load, then every 1000ms cycle (desktop only) | Collage tile (384 × 264px) | New tile inserted at a random grid cell at opacity 0; 100ms after its image is ready its opacity is set to 0.6, fading in | 1000ms fade | ease |
| 2 | Same 1000ms cycle, once eight tiles are visible | Oldest collage tile | Opacity set to 0, fading out; element removed 750ms after the fade starts | 1000ms fade (removal at 750ms) | ease |
| 3 | Image becomes ready and enters the lower three-quarters of the viewport | Project / content images | Opacity from 0 to 1 | 1000ms | ease |
| 4 | Image well resizes to its picture's height | Image well container | Height transitions to the new height | 300ms | ease |
| 5 | Hover (non-touch) | Archive card image | Image opacity drops to 0.3 while a centred overlay caption fades to full opacity; both reverse on mouse-leave | 300ms | ease |
| 6 | Hover | Styled inline link | Mint fill rises behind the text: the backing bar grows from 1px to full height and widens by 4px each side | 300ms | ease |
| 7 | Hover | Header navigation link | Mint background highlight appears | not recorded (treat as instant) | — |
| 8 | Tap menu toggle (mobile) | Full-screen menu panel | Slides in from the right edge (translateX 100% → 0) over a dimming mask that fades to 20% ink opacity; reverse on close | 300ms | ease |
| 9 | Carousel becomes ready (pattern, not on this homepage) | Carousel container | Opacity from 0 to 1 | 300ms | ease |
| 10 | Hover | Circular play button (pattern, not on this homepage) | Opacity from 0.8 to 1 | 300ms | ease |
| 11 | Tap scroll hint (mobile) | Page scroll position | Instant jump to the project list | not recorded (instant) | — |

Notes on honesty: rows 9 and 10 describe reusable patterns measured in the reference's stylesheets but not present on this homepage; include them only if you build those components elsewhere, and do not add a carousel or video to this page. Spinner and preloader rotations that exist in third-party library styles are artifacts, not design motion, and are excluded. No keyframe animation is part of the homepage's own design: everything above is transition- or timer-driven. The collage cycle interval is 1000ms as measured in code, whatever any comment claims. Scroll-triggered reveals beyond the image fade in row 3 are not recorded; do not add parallax, reveal-on-scroll translation, or staggered entrances.

## §9 Mobile menu

At phone widths a menu toggle appears at the top right of the header: a square button about 2.5rem (3.75rem on slightly wider phones) showing a simple three-line glyph, no label. Tapping it slides in a full-screen paper-grey panel from the right (300ms, ease) over a 20%-opacity ink mask; the page behind stops scrolling. The panel contains the logo square and close glyph at the top, then the same navigation groups as the header but large: top-level items at 1.5625rem, sub-items at 1.25rem, each group expanded and stacked, left-aligned with 1rem side padding. Tapping the mask or the close glyph slides the panel back out. Menu links are plain ink text; the current item may carry the mint highlight.

## Responsive

- Desktop (above 1024px): content column capped at 1280px; 80px side margins between 1025px and 1440px. Hero statement 2.5rem / 2.75rem, stepping down at measured widths: 2.2rem / 2.45rem at or below 1327px, 2rem / 2.25rem at or below 1275px, 1.8rem / 2.05rem at or below 1080px, 1.5rem / 1.75rem at or below 870px. Collage runs. Project list hidden. Header shows logo, navigation groups, and tagline.
- Tablet (720px–1024px): content side margins 20px. This range is breakpoint-inferred from the measured margin rules and heading steps; no separate tablet layout was observed, so keep the desktop arrangement, allow the tagline block to wrap under the navigation if space requires, and keep the collage running only while the viewport is wider than the mobile threshold below.
- Mobile (at or below 768px, with the mobile behaviour keyed to a 769px threshold in script): base font 16px; content margins 1rem; hero statement 1.875rem / 2.25rem, stepping to 1.6rem / 1.85rem at or below 425px and 1.3rem / 1.55rem at or below 320px; hero minimum height about 500px; collage off; "Call Us" / "Find Us" bordered links and the circular scroll hint appear; the ten-project list appears below the hero; header reduces to logo plus menu toggle; footer stacks as described. The hero gains a 2px ink rule beneath it where it meets the project list.
- The archive notice bar is fixed and identical at every width; the 35px top offset for it applies everywhere.

## What does not exist

- No pricing, plans, shop, basket, or checkout.
- No hero call-to-action button on desktop, no email capture in the hero, no announcement beyond the archive bar.
- No carousel, slideshow controls, or video player on this homepage, despite those patterns existing elsewhere in the reference.
- No search box, no filters, no sorting, no pagination on the homepage.
- No testimonials, client logo wall, statistics band, awards list, or team grid on the homepage.
- No blog feed or news section on the homepage.
- No cookie or consent banner, and no dismiss control on the archive bar.
- No dark-mode toggle, language switcher, or accessibility toolbar.
- No parallax, scroll-jacking, pinned sequences, cursor effects, or page-transition animations; unobserved behaviours are not recorded and must not be invented.

## Build

Build one static page with semantic landmarks: the fixed notice as a plain banner region, a header with navigation, a main region containing the hero and (mobile) project list, and a footer. Implement the sixteen-column proportions with CSS grid or flexbox using the same fractions; float layout is not required, but the visual columns and offsets must match. The collage is a small script: on viewports wider than 769px, maintain up to eight absolutely positioned 384 × 264px placeholder tiles inside the hero's clipped background layer, choosing random cells from a grid offset by half a tile, cycling every 1000ms, fading tiles to 0.6 opacity with the 1000ms ease transition, fading the oldest out and removing it after 750ms. Placeholder tiles and project images are labelled boxes with fictional captions; give each an accessible name. Images in the project list start at opacity 0 over their flat-toned wells and fade to full opacity over 1000ms when ready and in view. The mobile menu is a class toggle driving the 300ms slide and mask fade. All links point to `#` or `https://tern-tactile.example/` paths; the only email-shaped string allowed is on the `.example` domain, for instance `archive@tern-tactile.example`. No external fonts, scripts, or images: use local system grotesque stacks that match the described character.

## Verify

- The yellow archive bar is fixed, full-width, and the page content starts 35px below the viewport top; it has no close button.
- Desktop first screen: header floating over a full-height hero, statement bold at 2.5rem in a ten-column measure offset two columns, collage tiles at 60% opacity behind it, no project list, no buttons.
- Collage: at most eight 384 × 264px tiles, one change per 1000ms cycle, 1000ms ease fades, oldest removed 750ms after its fade-out begins; nothing moves under reduced-motion.
- Header hover shows the mint highlight instantly with no text shift; current item keeps the highlight.
- At 390px wide: no collage, statement at 1.875rem (1.6rem at 425px and below), bordered "Call Us" / "Find Us" links, circular scroll hint that jumps instantly to the list, ten stacked projects with image wells at roughly 1.45 : 1 and bold titles, menu toggle opening the sliding panel in 300ms over a 20% mask.
- Footer is ink-dark with paper-grey small text; desktop shows inverted logo, fictional address, newsletter pattern, four social placeholders, and the copyright plus archive sentence; mobile stacks and hides logo/address.
- Only the seven measured hex colours appear; corners are square except the scroll-hint disc; no cookie banner, carousel, video, pricing, or invented animation exists anywhere on the page.
