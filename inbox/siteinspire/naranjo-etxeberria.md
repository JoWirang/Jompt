---
title: Vela Norte — Black Index Portfolio
sourceUrl: https://naranjoetxeberria.com
siteType: Agency & Studio
author: tole
tags: portfolio, monospace, black, horizontal-scroll, editorial
---

# Vela Norte — Black Index Portfolio

## Role

You are a front-end developer rebuilding a single-page studio portfolio as a stark black index. The whole page is set in one small monospace voice, divided by hairlines, and organised like a printed ledger that happens to contain photographs and moving images. There is no hero headline, no marketing pitch above the fold, and no decorative chrome. The work itself, stacked in full-width rows, is the entire argument.

## Goal

Build one long scrolling page for the fictional graphic-design studio Vela Norte. A sticky header, a sticky filter bar, then a sequence of roughly two dozen project rows. Each project row has its own sticky title bar (project, category, year), a horizontally draggable strip of portrait media, occasional text blocks, occasional scrolling marquee bars, and a collapsible credits block. A slide-in about panel opens from the right. A sticky footer closes the page with a collapsible terms list. Every name, client, place, and sentence in the build is fictional; use the copy supplied in this specification.

## Rules

- One page only. No routing, no separate project pages; filtering and the about panel happen in place.
- Everything is black, white, mid grey, and one signal orange used sparingly. No gradients, no shadows, no rounded corners anywhere.
- One monospace typeface for absolutely everything: navigation, body copy, captions, buttons, form fields. No display face, no serif, no size hierarchy beyond a single small text size.
- Hairline rules do all the structural work. If a boundary is needed, draw a 1px grey line; never use a card, a panel fill, or whitespace alone to separate sections.
- Media are labelled placeholder boxes with a caption naming what belongs there, for example `[Placeholder image: campaign poster, portrait crop]`. Never hotlink or invent image URLs.
- Links and emails use `.example` addresses only, for example `studio@velanorte.example`.
- Do not add a cookie banner, consent dialog, newsletter popup, chat widget, or any modal other than the about panel described below.
- Do not add scroll-jacking, parallax, reveal-on-scroll choreography, or a custom cursor. The only ambient motion is the marquee bars and lazy media fading in.
- Keep the page usable with the keyboard: the about trigger, filter links, credits triggers, and terms trigger must be focusable, and Escape must close the about panel.

# Replica Specification

## §1 Palette and type

Measured palette, and the only colours allowed:

- Page background: pure black (named colour, no hex needed).
- Primary text: pure white (named colour).
- Hairlines, secondary text, inactive filter labels, and thumbnail placeholder fill: `#666666`.
- A near-white grey `#f6f6f6`, reserved for light surfaces such as a store-style block if one is shown; on the portfolio page it barely appears, so use it only where a light panel is explicitly described.
- Signal orange `#ff5100`, used as a rare accent (for example a single active marker or a highlighted word), never as a background wash.

Type: a single monospace face with a neutral, typewriter-like character — even stroke, plain letterforms, no quirky details. Set it at 12px with a line-height of about 1.667, giving a 20px text row; that 20px row is the vertical unit for the whole layout. Bars, headers, and footers are each one text row tall plus 5px padding top and bottom. Body copy is sentence case; bars, labels, navigation, and marquees are uppercase. Letter-spacing stays at the font's natural spacing. Links are white and not underlined at rest; secondary or inactive items drop to `#666666`. There are no headings larger than body text anywhere on the page — hierarchy comes from position, uppercase, and hairlines, not size.

Layout constants: side margin 10px, top/bottom margin 5px, column gap 10px, row gap 5px. The desktop grid is a fine 48-column field; most components span a counted number of those columns. Content always runs edge to edge between the 10px side margins — there is no centred max-width container.

## §2 Loader

On first load a plain black full-screen layer covers the page with a wait cursor and no logo, spinner, or percentage. It fades out shortly after the document is ready (timing in §8A) and is then removed from interaction. Do not animate anything behind it in a choreographed entrance; the index is simply there when the layer lifts.

## §3 Sticky header

A sticky bar pinned to the top of the viewport, full width, black background, 1px `#666666` bottom border, 10px side padding, one text row tall. Inside, a 12-column grid:

- Left cell: the studio mark as plain text, `© 2026 VELA NORTE`, uppercase. It is a link back to the top of the page.
- Middle cells: a newsletter field — a bare text input with the placeholder `NEWSLETTER` and no visible box, border, or button chrome, sitting directly on the black. Submitting swaps the field's value to a thank-you message after a short wait (see §8A); clicking it again resets it.
- Right cells: a menu grid with `INSTAGRAM`, `STORE`, and the about trigger. The about trigger is a text button that reads `ABOUT` when closed and `CLOSE` when the panel is open; the label swap is instant, not animated.

The header stays pinned for the entire scroll. Project title bars slide underneath it and stack below it (see §5), so the header must have the highest stacking order of the bars.

## §4 Filter bar

Directly under the header, a second sticky bar, same construction: black, hairline below, uppercase, one text row. It carries column headings on the left — `PROJECT`, `CATEGORY`, `YEAR` — and the filter links on the right: `ALL`, `ART DIRECTION`, `BRANDING`, `DIGITAL`, `EDITORIAL`. `ALL` is the active filter and renders in white; the others render in `#666666` until active. Each filter is a plain link (in the replica, a link to a `.example` address or an in-page filter action — either is acceptable, but it must look identical). Long filter labels truncate with an ellipsis rather than wrapping. On wide screens the filter row is always visible; on narrow screens it collapses behind a `FILTER` / `CLOSE` text trigger (see Responsive).

## §5 Project rows — the index

The body of the page is a vertical stack of project rows, roughly two dozen, newest first, years descending from the current year. Fictional entries to use, in this order, repeating the pattern with invented titles if more rows are needed:

1. `MERIDIAN PRIVATE CLUB` — Branding, Editorial — 2026
2. `SPRING WINDOWS FOR MAISON LUEUR` — Digital — 2026
3. `FIELD KITCHENS` — Branding, Digital, Editorial — 2025
4. `ORBIT TALENTS` — Branding, Digital — 2025
5. `LANTERN FILMS` — Branding, Digital — 2025
6. `THE QUIET ARCHIVE` — Editorial — 2025
7. `RARE BOOKS ROOM` — Branding — 2024
8. `RARE BOOKS ROOM, CAMPAIGN` — Art Direction — 2024
9. `COASTAL BIENNALE IDENTITY` — Branding, Editorial — 2024
10. `PAPER HOTEL` — Digital — 2024
11. `STUDIO VISITS, VOLUME TWO` — Editorial — 2023
12. `NIGHT MARKET POSTERS` — Art Direction — 2023

Each row is built from the same parts, in this order:

### §5.1 Sticky title bar

A sticky bar identical in construction to the filter bar: 24-column grid on desktop, uppercase, hairline below, black background. Title spans 4 columns, category 4, year 3, and any trigger (credits, description) sits toward the right end. As the visitor scrolls, each project's bar sticks beneath the header/filter stack and is pushed away by the next project's bar, so at any moment the current project's name, category, and year are readable at the top. This stacking behaviour is the signature of the page; implement it with native sticky positioning, not JavaScript.

### §5.2 Horizontal media track

Below the title bar, a full-width horizontal strip of portrait media. The strip scrolls sideways (overflow-x) with the scrollbar hidden, and on desktop it can also be dragged with the mouse: pressing and dragging moves the strip opposite the pointer, like pulling a film strip. Vertical page scroll must not be hijacked by the strip. Each item is a thumbnail box with a portrait aspect ratio of roughly 0.8 (width divided by 0.8 gives height), filled `#666666` while empty, with the placeholder media covering the box completely (object-fit: cover). Items sit in a column-flow grid with 10px gaps and 10px side padding. Some rows group several thumbnails into a gallery module that spans multiple columns; some rows mix stills and muted looping video placeholders. Label every placeholder, for example `[Placeholder video: identity animation, portrait crop, muted loop]`. Media fade in from transparent when they load (see §8A); before loading they are invisible against the grey box, never a broken-image icon.

### §5.3 Text module

Some rows include a text block under or between media: one or more short paragraphs in the same 12px monospace, white on black, left-aligned, spanning a counted number of grid columns rather than the full width. Copy is plain and factual, describing the fictional project. Example for the first row: "Vela Norte designed the identity for Meridian Private Club, a membership programme for a fictional department store. The system pairs an engraved wordmark with plain monospace captions, so that invitations, cards, and letters all read as one document." Write two to four such sentences per text module; never use lorem ipsum.

### §5.4 Marquee bar

Some rows carry a marquee bar: a full-width uppercase line of text that scrolls continuously to the left, separated from its own repetition by a spaced en dash. The text is a project-related phrase, for example `MERIDIAN PRIVATE CLUB – IDENTITY, PRINT, DIGITAL – ` repeated. The bar has the same hairline treatment as other bars. Only marquees whose text is wider than the viewport actually move; a short phrase that fits sits still. The moving version duplicates its content once and translates the pair leftward in a linear infinite loop; speed varies per instance depending on text length (measured range in §8A). Marquees never pause on hover and have no controls.

### §5.5 Credits block

Many rows end with a credits trigger in the title bar area reading `CREDITS`, which expands a collapsed block beneath it: a list of role/name pairs in the same monospace, for example `Creative Direction / Ana Beltrán`, `Photography / Tomás Rey`, `Web Development / Inés Duarte`, `Type Design / Pablo Serra`. All names fictional. Expanding and collapsing is a vertical slide (see §8A). Links inside credits point to `.example` addresses. Only the clicked block toggles; opening one does not close others.

## §6 About panel

Clicking `ABOUT` in the header slides a panel in from the right edge. On desktop it occupies roughly the right quarter of the viewport (a counted slice of the 12-column field), full height, black background, 1px `#666666` left border, its own vertical scroll with hidden scrollbar, padded to clear the header bar. Content, top to bottom:

- Three short paragraphs introducing the fictional studio: founded in 2016, based in the fictional port city of Port Sable, a flexible team collaborating with outside specialists, graphic design as the connecting thread. Sentence case, same monospace.
- A `CONTACT` heading (uppercase, hairline below), then the studio block: `VELA NORTE`, `14 Lantern Street, Office 9, Port Sable`, `studio@velanorte.example`, and a fictional phone number. Then a representation block: `HARBOUR REPRESENTS`, a fictional street address in another invented city, `agent@harbour.example`.
- A `CLIENTS` heading and one dense paragraph of fictional client names separated by commas, ending `among others.`
- An `AWARDS & JURY` heading and a two-column list: year in the first column, award description in the remaining columns, roughly twenty entries descending by year, all invented, for example `2025 / Silver, National Design Annual. PAPER HOTEL (Website)`.
- A `CREDITS` heading and one line: `Web development by Inés Duarte`.

The panel closes via the header trigger (now reading `CLOSE`), by pressing Escape, or by clicking anywhere outside the panel. While it is open the underlying index remains visible to its left; there is no dimmed overlay.

## §7 Sticky footer and terms

A sticky bar pinned to the bottom of the viewport, mirroring the header: black, hairline above, one text row, 10px side padding. It holds a `TERMS & CONDITIONS` text trigger that swaps to `CLOSE` when open and expands a terms block above the footer bar: a numbered list (01, 02, 03 …) in two columns on desktop, each item a short fictional clause about ordering, shipping, and returns for the studio's small shop. If the visitor is already at the very bottom of the page when opening terms, the page scrolls smoothly to the new bottom so the expanded block is visible (see §8A).

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script timing literals. Anything not observed is marked "not recorded" — do not invent durations for it.

| Trigger | Element | Effect | Duration / easing |
|---|---|---|---|
| Page load | Marquee content (each active marquee) | Translates left from 0 to −100% of its own width, linear, infinite loop; content duplicated once so the loop is seamless | Per-instance, measured between 10667ms and 210000ms depending on text length (examples measured: 10667ms, 11000ms, 13000ms, 25000ms, 186000ms, 210000ms), linear |
| Media finishes loading (lazy load) | Thumbnail image/video | Fades from opacity 0 to opacity 1 | 300ms, linear |
| Document ready | Loader layer | Fades out after a short delay, then stops intercepting input | Delay 600ms, fade 600ms (script literal: base speed 300ms, doubled) |
| Click `ABOUT` / `CLOSE`, Escape, or click outside | About panel | Slides in/out from the right edge | 300ms, cubic-bezier(0.65, 0, 0.35, 1) (script literal) |
| Click `CREDITS`, `TERMS & CONDITIONS`, or filter trigger | Collapsed block | Slides open/closed vertically | 300ms, cubic-bezier(0.65, 0, 0.35, 1) (script literal) |
| Opening terms while at page bottom | Whole page | Smooth scroll to the new document bottom | 300ms, cubic-bezier(0.65, 0, 0.35, 1) (script literal) |
| Filter bar opening/closing on narrow screens | First sticky title bar | Its sticky top offset transitions to the new position | 300ms, cubic-bezier(0.65, 0, 0.35, 1) (measured stylesheet transition on `top`) |
| Submit newsletter field | Newsletter input | After a wait, value is replaced with a thank-you message and the field blurs | 2000ms wait (script literal); the swap itself is instant |
| Mouse drag on media track (desktop, wide viewport) | Horizontal media strip | Strip scrolls opposite the pointer while dragging | Follows pointer 1:1; no easing, duration not recorded |
| Touch swipe on media track | Horizontal media strip | Native sideways scroll with snap to each thumbnail on narrow screens | Native scrolling; duration not recorded |
| Hover on links, filters, triggers | Text links | Colour change between white and `#666666` where applicable | not recorded — keep it instant, do not add a transition |
| Scrolling the page | Sticky header, filter bar, title bars, footer | Bars stick and stack natively | No animation; native sticky positioning |

No other motion exists. In particular there is no entrance choreography for project rows, no parallax, no hover zoom on thumbnails, and no animated page transitions.

## Responsive

Two rendered viewports were observed (desktop 1440×900 and mobile 390×844); the breakpoints below come from the measured stylesheet, and intermediate widths between the observed viewports were not individually rendered, so treat exact behaviour there as following the stated rules rather than verified pixel-for-pixel.

- Above 1280px: full layout as specified; filter links always visible in the filter bar; about panel is the narrowest slice.
- 1024–1280px: header cells widen, menu drops to two columns, about panel takes a larger slice, media columns widen slightly.
- At or below 896px: header becomes two columns; the newsletter field and the Instagram link are hidden; the menu collapses to the store link and about trigger; filter links hide behind a `FILTER`/`CLOSE` trigger that expands them in a row under the bar; title bars switch to a 12-column grid with the trigger right-aligned; media tracks gain mandatory horizontal scroll-snap so each thumbnail snaps into place; mouse dragging is disabled (touch swipe only).
- At or below 600px: title bars use 6 columns, the category cell is hidden, media tracks lose side padding and gaps so thumbnails run edge to edge at full viewport width, the about panel becomes full-width with no left border, and the terms list becomes one column.
- At or below 390px: text size drops to 11px with an 18px row, side margin to 8px.
- At or below 340px: text size drops to 10px with a 16px row.

The page must never scroll horizontally as a whole; only the individual media tracks scroll sideways.

## What does not exist

- No hero section, headline, or introductory statement above the project index.
- No logo image or wordmark graphic; the studio name is plain monospace text.
- No cards, shadows, rounded corners, gradients, or background imagery.
- No search box, account system, cart, or checkout on this page (the store is a separate destination, linked only).
- No social feed embeds, share buttons, or comment sections.
- No cookie banner, consent dialog, popup, or modal besides the about panel.
- No custom cursor, preloader animation beyond the plain black layer, or sound.
- No light mode; the page is black at every width.
- No footer sitemap, address block, or copyright line beyond the sticky terms bar.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, small vanilla script). Structure: loader layer, header, filter bar, main containing the project rows, about panel as a fixed aside, footer with terms. Use CSS custom properties for the palette, the 300ms base speed, and the cubic-bezier(0.65, 0, 0.35, 1) easing so every timed behaviour shares them. Implement sticky stacking with `position: sticky` and descending top offsets for header, filter bar, and title bars. Implement the marquee by duplicating the phrase once and animating `translateX(0 → −100%)` linear infinite, setting each instance's duration proportional to its text length within the measured range; only animate when the phrase overflows its bar. Implement lazy media with an intersection observer that adds the loaded class, triggering the 300ms linear opacity fade; videos start muted and looping when they enter the viewport. Implement drag-to-scroll on media tracks for fine pointers on wide viewports only. Implement the about panel, credits, terms, and mobile filter as slide toggles at 300ms with the shared easing, swapping trigger labels between their open and closed words. All copy, names, clients, and addresses must be the fictional ones from this specification or invented in the same spirit; all links and emails must use `.example`.

## Verify

- Header, filter bar, current project title bar, and footer are all visible and correctly stacked at any scroll position; title bars replace each other without overlap or gaps.
- Only the measured palette appears: black, white, `#666666`, `#f6f6f6`, `#ff5100`. No other hex values in the stylesheet.
- Every text element renders in the single monospace at 12px/20px on desktop; no element is larger.
- Marquees move left linearly and loop seamlessly; short phrases that fit do not move.
- Thumbnails fade in over 300ms when loaded; no broken-image icons, no layout shift in the tracks.
- Media tracks drag with the mouse on desktop, swipe with snap on mobile, and never trap vertical page scroll.
- About panel slides from the right in 300ms, closes via trigger, Escape, and outside click; its content scrolls independently.
- Credits and terms slide open/closed in 300ms; trigger labels swap correctly.
- At 390px wide: no newsletter field, no Instagram link, `FILTER` trigger present, category cell hidden in title bars, about panel full-width, and no horizontal page scroll.
- No cookie banner, popup, or placeholder text from any real brand appears anywhere; all emails and links end in `.example`.
