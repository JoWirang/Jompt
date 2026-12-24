---
title: Marlowe Court Atelier — Architecture, Interiors and Objects in One Index
sourceUrl: https://www.franklinazzi.fr/en
siteType: Real Estate & Architecture
author: agot
tags: architecture portfolio, search index, image grid, uppercase typography, minimal gallery
---

# Marlowe Court Atelier — Architecture, Interiors and Objects in One Index

## Role

You are a senior front-end engineer building a single-page architecture practice homepage. You care about exact typography, exact timing values, and restraint: this page is a search field, a row of category words, and a dense wall of project images on a warm off-white ground. Nothing decorative is added beyond what this specification names.

## Goal

Build one self-contained page for Marlowe Court Atelier, a fictional architecture, interior design and object design practice with a small endowment fund for contemporary art. The page must feel like an index rather than a brochure: a huge uppercase wordmark in the header, an equally huge centred search prompt, four category links, and a masonry-feeling grid of sixty-nine project tiles (sixty-eight still images and one muted looping video tile), each tile revealing a small dark caption banner that follows the pointer on desktop. A plain footer closes the page. All names, projects, places and copy in your build are the fictional ones given here; every image and the video are labelled placeholders, never real photography.

## Rules

- One page only: header, search, category row, tile grid, footer. No hero photograph, no carousel, no testimonial block, no newsletter form, no cookie banner.
- Palette is fixed: warm paper background, near-black ink, two greys. No accent colour anywhere; the only colour on the page comes from the placeholder tiles themselves.
- Type is one neo-grotesque sans family in two weights (500 and 700) plus a condensed cut reserved for nothing on this page except fallback. Everything structural is uppercase with positive letter-spacing.
- The root font size is 62.5 percent, so 1rem equals 10px at default settings. Every rem value below assumes that root.
- Motion is short and quiet: 150ms to 300ms transitions, one 1000ms caret blink, image fades at 250ms. No scroll-triggered reveals, no parallax, no entrance choreography, no smooth-scroll library.
- The grid tiles have no visible titles at rest on desktop. The title lives in a pointer-following banner; on touch devices the caption sits under the image instead.
- Search is a real input with a fake blinking caret rendered beside the word SEARCH until the field is focused or filled. Typing filters the grid by title text.
- Respect prefers-reduced-motion: kill the caret blink, the image fades and every transition, and pause the video tile on its poster frame.
- Links that would leave the page (practice, journal, social, contact, legal) are inert placeholder links pointing at fragment identifiers on the same page. The only email-style string allowed is studio@marlowecourt.example and it must never end a sentence.
- Do not invent extra sections, prices, awards, client logos or statistics. If a detail is not specified, choose the quieter option.

# Replica Specification

## §1 Palette and type

Colours, exactly:

- Paper background: #faf7f4 (page, header ground, footer ground, banner text on dark).
- Ink: #262626 (body text, header wordmark, active underline, banner background, footer text).
- Pure black: #000000 (search caret bar and the native text caret only).
- Placeholder grey: #d9d9d9 (tile backing while an image loads, disabled category text, empty-tile fill).
- Mid grey: #b3b3b3 (focus outline on tile links, 2px solid).
- Pale grey: #f2f2f2 (skip-to-content background).
- Search prompt grey: #dcdcdc (the resting SEARCH word with its caret).
- White: #ffffff appears once in the source system; do not use it on this page.

There is also a dark theme in the source system (ink and paper swap roles). This homepage ships in the light theme only; implement the swap as a class you never toggle, or omit it entirely. Do not add a theme switcher.

Type scale (root 62.5 percent, 1rem = 10px):

- Family: a Helvetica-class neo-grotesque stack, weight 500 for body and labels, weight 700 for header, search, footer and the active category. Antialiased rendering.
- Header wordmark and side links: 3.3rem (33px) at desktop widths from 1024px, line-height 1, weight 700, letter-spacing 0.04em, uppercase. It steps up with viewport width as measured: 3.3rem at desktop base, 4.7rem from 1440px, 6.6rem at the next wide step, 7.6rem at the widest step. The centre wordmark uses letter-spacing 0.11em; the side links use 0.04em.
- Search prompt and typed search text: 7.6rem (76px) desktop, 4.6rem (46px) below 1024px, line-height 1, weight 700, letter-spacing 0.11em desktop and 0.05em small, uppercase, centred.
- Category row, menu button, caption banner: 1.6rem (16px), line-height 2.1rem, weight 500, letter-spacing 0.05em, uppercase. Below 1024px these drop to 1.5rem with line-height 1.2.
- Footer items: 1.6rem, line-height 1.1, weight 700, letter-spacing 0.05em, uppercase; 1.5rem below 1024px.
- Skip-to-content link: 3.2rem, weight 700, letter-spacing 0.04em, uppercase, padding 2rem, background #f2f2f2, text #000000.
- Visually hidden H1 at 2rem exists for assistive technology only; it is not a visible headline. Do not render a visible H1.

## §2 Header

The header is absolutely positioned at the top of the page, full width, z-index 10, ink-coloured, with no background fill and no bottom border. Inside, a container with 0.6rem side margins on small screens and calc(100% - 4rem) width centred from 1024px, top margin 0.6rem rising to 1rem on desktop.

The menu is a single flex row, baseline-aligned, space-between, wrapping allowed. Three items: left link PRACTICE, centre wordmark MARLOWE COURT (the primary item), right link JOURNAL. On desktop all three sit on one line in source order with the wordmark centred by the space-between distribution and 1rem side margins. Below 1024px the wordmark takes the full first row, centred, at max(32px, 8.5vw), with 1rem bottom margin, and PRACTICE and JOURNAL share the second row at the same fluid size.

Each menu item carries a transparent bottom border, 0.5rem thick on desktop, whose colour transitions to the ink colour on hover over 300ms (see §8A row 1). There is no background change, no underline offset animation and no colour change of the text itself. The skip-to-content link sits off-canvas translated left by calc(-100% - 0.2rem) and slides to translateX(-0.2rem) on focus over 150ms.

## §3 Search prompt

Below the header, the main column starts with generous top padding: the homepage root pads 10rem top and 10rem bottom on small screens, bottom padding dropping to 0 on desktop. The search block sits 6.4rem below the top of the main column on small screens and 15rem on desktop.

The search form is a centred flex row, position relative, full width. Two layers occupy the same box, height 7rem small and 14rem desktop:

- A button layer, absolutely centred with left 50 percent and translateX(-50%), z-index 5, showing the word SEARCH in #dcdcdc with a 2px wide, 7.7rem tall black caret bar inline after the word (4.6rem tall below 1024px). The caret blinks by opacity: visible, then opacity 0 at the 50 percent keyframe, 1000ms step-start infinite. Hovering the button shows a text cursor.
- A real search input underneath, full width, height matching the button, uppercase, centred text, transparent placeholder, native caret colour #000000, opacity 0 at rest, z-index 2. Search cancel and decoration pseudo-elements are removed.

Clicking the button focuses the input: the button fades to opacity 0 with pointer-events none, the input fades to opacity 1, both over 250ms with cubic-bezier(0.65, 0, 0.35, 1). Typed text is ink-coloured, 7.6rem, weight 700, letter-spacing 0.11em. Clearing the field and blurring restores the grey SEARCH prompt and its blinking caret. Typing filters grid tiles by case-insensitive title match, live on each keystroke, with no debounce visible to the user and no results count printed. When nothing matches, the grid area is simply empty; there is no illustrated empty state and no suggestion list.

## §4 Category row and filter button

Under the search, 7.6rem below it on small screens and 15rem on desktop, a single uppercase row holds four category links on the left and one filter button pushed to the right edge with margin-left auto. The categories, in order: SELECTION (active by default), PROJECTS, ENDOWMENT FUND, NEWS. Each is a link; SELECTION is the unfiltered index, the others filter the grid to their kind and update the active state without a page reload.

Category styling: underline always present but transparent at rest, underline offset 0.2rem. On hover the underline colour fades to ink over 300ms. The active category has a solid ink underline 0.2rem thick and weight 700. A disabled category (a kind with no entries) is #d9d9d9, no underline, cursor not-allowed. Spacing between categories is 2.3rem, rising to 3rem on desktop. On narrow screens the row does not wrap: it scrolls horizontally with the scrollbar hidden (scrollbar-width none and the webkit scrollbar display none), items flex-shrink 0.

The right-hand button is labelled FILTERS in the same 1.6rem uppercase style with the same transparent-to-ink underline hover over 300ms. Pressing it expands a filter panel beneath the row: the expandable region animates height over 170ms (no easing stated in source, so the browser default ease applies). The panel contains checkbox filter groups (expertise, programme, status, decade) in the same small uppercase type; checkbox tick paths fade opacity over 250ms cubic-bezier(0.65, 0, 0.35, 1). The button is hidden (opacity 0, visibility hidden) while a search query is active, and disabled in #d9d9d9 when no filters apply. Keep the panel functional but visually plain: columns of labels, no cards, no chips, no shadows.

## §5 Tile grid

The grid begins 2.6rem below the category row. It is a CSS grid: repeat(auto-fill, minmax(264px, 1fr)), gap 1.6rem, padding-bottom 3rem; from 1024px the gap becomes 2rem and padding-bottom 12rem. At a 1920px viewport the columns measure about 297px wide. There are sixty-nine tiles in the default SELECTION view. Tiles keep their natural image aspect ratios, so row heights vary (measured examples at 297px wide: 156px, 160px, 198px, 233px, 256px, 167px tall). The grid does not use a masonry library; alignment is plain grid rows with items at their natural height.

Each tile is a link wrapping an image block. The image block is position relative, width and height 100 percent, backed by #d9d9d9 while loading. The image itself starts at opacity 0 and fades to opacity 1 over 250ms cubic-bezier(0.65, 0, 0.35, 1) when loaded; simultaneously the wrapper runs a background-removal keyframe: 250ms duration, 250ms delay, forwards, from a flat paper gradient at the 10 percent keyframe to no background image. The wrapper also transitions all properties over 250ms with the same easing. Focus on a tile link shows a 2px solid #b3b3b3 outline around the image block.

One tile, roughly a third of the way through the grid, is a video tile: muted, autoplaying, looping, inline, same column width, 16:9-ish height (measured 297 by 167px), with a poster frame that fades out over 250ms cubic-bezier(0.65, 0, 0.35, 1) once playback starts. No controls, no sound toggle, no play button. Use a labelled placeholder poster and a short muted placeholder loop; if no video asset is available, an animated placeholder panel with the same fade behaviour is acceptable.

Tile content is fictional. Use these sixty-nine titles in order, each rendered as a labelled placeholder panel (flat tonal block with the title and a small index number printed on it), varied aspect ratios between roughly 0.75 and 1.9 width-to-height: 1 Harbour Tower Reclad, 2 Hotel Vesper Court, 3 Madeleine Quarter Offices, 4 North Arcade Housing, 5 Ariane Spire, 6 Riverbank Dining Hall, 7 Silk Scarf Edition, 8 Castile Row Offices, 9 Twenty-Sixth Avenue Gallery, 10 Motor Works Pavilion, 11 Department Store Roof Garden, 12 Atelier Headquarters, 13 Artist Residency Barn, 14 Beaupassage Courtyard, 15 Cloister Housing, 16 Dining Hall Ceiling, 17 South Station Interchange, 18 Foundry Warehouses School, 19 North Station Forecourt, 20 Horizon Housing, 21 Broadcast Headquarters, 22 Design Museum Wing, 23 Eastern Pavilion, 24 Small Stables Conversion, 25 Hill Housing, 26 Guillot Tower, 27 Grand Avenue Offices, 28 Furniture Collection One, 29 Messenger Building, 30 Tobacco Files Exhibition, 31 Tripostal Hall, 32 Printing Works, 33 General Stores, 34 Support Centre Offices, 35 Saint Hall Video (the video tile), 36 Stone Library, 37 Glasshouse Offices, 38 Canal Housing, 39 Market Hall, 40 Observatory Retreat, 41 Textile Mill Lofts, 42 Corner Bank Conversion, 43 Rooftop Cinema, 44 Brick School, 45 Harbour Baths, 46 Archive Tower, 47 Garden Offices, 48 Ferry Terminal, 49 Winter Garden, 50 Stone Chapel, 51 Timber Housing, 52 Print Room, 53 Courtyard Offices, 54 Signal Box Studio, 55 Bath House, 56 Reading Room, 57 Orchard Housing, 58 Tower Lobby, 59 Workshop Row, 60 Museum Store, 61 Cliff House, 62 School Gymnasium, 63 Office Atrium, 64 Housing Steps, 65 Gallery Annex, 66 River Steps, 67 Studio Barn, 68 Market Offices, 69 Endowment Print One. Assign each tile one kind (project, endowment, news) so the category filters and the search have something to act on; SELECTION shows all sixty-nine.

## §6 Pointer caption banner

On devices with hover, each tile owns a caption banner: position fixed, top 0 left 0, width auto, max-width 400px, padding 0.4rem 0.9rem, background #262626, text #faf7f4, 1.5rem weight 500 letter-spacing 0.06rem, pointer-events none, opacity transition 250ms cubic-bezier(0.65, 0, 0.35, 1). At rest it is opacity 0 and visibility hidden. While the pointer is over a tile, the banner shows that tile title in uppercase and follows the pointer position (transform translate updated on pointer move, no lag, no easing on the follow itself). Leaving the tile hides it again with the same 250ms fade. The banner never blocks the tile link. On touch devices there is no banner; instead the caption prints under the image in ink at 1.5rem with 0.4rem top padding. The video tile caption behaves identically.

## §7 Footer

The footer sits after the grid, margin-top auto, background #faf7f4, padding 1rem 0.6rem calc(env(safe-area-inset-bottom) + 2rem), becoming padding 2rem on desktop, gap 2rem rising to 3rem. It is a wrapping flex row, space-between, holding three link lists. On desktop each list is a horizontal row with 3rem gaps, aligned to the end; below 1024px each list is a vertical column with 0.5rem gaps. The first list has margin-right auto on desktop.

List one: PRACTICE, PROJECTS, JOURNAL. List two (socials): INSTAGRAM, LINKEDIN as inert placeholder links. List three: language selector showing SELECT LANGUAGE with options English and Alternate, then CONTACT, then LEGAL NOTICE. Every footer item is 1.6rem weight 700 letter-spacing 0.05em uppercase with a transparent 0.2rem bottom border that transitions to ink on hover over 300ms, exactly like the header items but thinner. The language selector is a plain select element styled to match; changing it does nothing beyond updating its own value. No copyright line, no address block, no logo in the footer.

## §8A Motion Table

Sources are labelled per row: CDP rendered means the animation was recorded running in a real browser capture of the reference page; CSS-measured means the value was read from the served stylesheet; JS-literal means read from served script. Trust order is CDP rendered, then CSS-measured, then JS-literal. Every row also states trigger, element and property, from-to, duration, delay, stagger, easing, scroll behaviour, implementation library plus a free alternative, and the reduced-motion fallback. There is no stagger anywhere on this page; where stagger is absent it is stated as none.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Pointer hover on header item | Header menu item border-bottom-color | transparent → ink #262626 | 300ms / 0ms / none | ease (browser default, none stated) | none | Plain CSS transition; no library needed | Instant colour swap | CDP rendered (6 events) |
| 2 | Pointer hover on category link | Category underline colour (text-decoration-color) | transparent → ink #262626 | 300ms / 0ms / none | ease | none | Plain CSS transition | Instant underline | CDP rendered (7 events) |
| 3 | Page load, always running | Search caret bar opacity | 1 → 0 at 50 percent → 1 | 1000ms / 0ms / none, infinite | step-start | none | CSS keyframes; free alternative is the same keyframes | Caret static at opacity 1 | CDP rendered (1 event) |
| 4 | Click SEARCH prompt / focus input | Search button opacity and input opacity (crossfade) | button 1 → 0, input 0 → 1 | 250ms / 0ms / none | cubic-bezier(0.65, 0, 0.35, 1) | none | CSS transition plus focus call | Instant swap | CSS-measured |
| 5 | Image finishes loading | Tile image opacity | 0 → 1 | 250ms / 0ms / none | cubic-bezier(0.65, 0, 0.35, 1) | none; fires per tile as it loads, including below the fold | CSS class toggle on load event | Image visible immediately | CSS-measured |
| 6 | Image finishes loading | Tile wrapper background-image | flat paper gradient → none | 250ms / 250ms delay / none, forwards | ease (none stated) | none | CSS keyframes | No background phase | CSS-measured |
| 7 | Pointer enter / leave tile | Caption banner opacity and visibility | 0 hidden → 1 visible, and back | 250ms / 0ms / none | cubic-bezier(0.65, 0, 0.35, 1) | none; banner is fixed and follows pointer | CSS transition plus pointermove transform | Banner appears instantly | CSS-measured |
| 8 | Video tile starts playing | Video poster opacity | 1 → 0 | 250ms / 0ms / none | cubic-bezier(0.65, 0, 0.35, 1) | none; autoplay on load | Native video element; free alternative is a muted loop file | Poster stays, no autoplay | CSS-measured |
| 9 | Click FILTERS button | Filter panel height | 0 → content height, and back | 170ms / 0ms / none | ease (none stated) | none | CSS height transition with measured content height; free alternative is the grid-template-rows 0fr to 1fr technique | Panel toggles instantly | CSS-measured |
| 10 | Toggle filter checkbox | Checkbox tick path opacity | 0 → 1 | 250ms / 0ms / none | cubic-bezier(0.65, 0, 0.35, 1) | none | Inline SVG plus CSS transition | Instant tick | CSS-measured |
| 11 | Pointer hover on footer item | Footer item border-bottom-color | transparent → ink | 300ms / 0ms / none | ease | none | Plain CSS transition | Instant | CSS-measured |
| 12 | Keyboard focus on skip link | Skip link transform translateX | calc(-100% - 0.2rem) → -0.2rem | 150ms / 0ms / none | ease (none stated) | none | Plain CSS transition | Link appears instantly | CSS-measured |
| 13 | Pointer hover on menu/filter button | Button underline colour | transparent → ink | 300ms / 0ms / none | ease | none | Plain CSS transition | Instant | CSS-measured |

Filled rows: 13 of 13. Excluded from the table, deliberately: expandable height transitions belonging to inner pages (office, project and journal templates) at 170ms, 250ms and 270ms, cross-icon rotations at 200ms ease-in-out on dropdowns that do not appear on this homepage, and a dark-theme banner colour swap, because none of those elements exist on this page. No JS-literal motion values exist in the served scripts: there are no duration, ease, delay or stagger literals and no animation library; all motion is CSS. That absence is a requirement, not an oversight.

## Responsive

Breakpoints measured in the stylesheet: 500px, 680px, 750px, 1024px (the main divide), 1150px, 1440px, 1920px, plus hover-capability queries. Behaviour that matters:

- Below 1024px: header wordmark full-width centred on its own row at max(32px, 8.5vw), side links on the second row; search prompt 4.6rem in a 7rem box with a 4.6rem caret; search block margin-top 6.4rem; category row horizontally scrollable with hidden scrollbar; labels 1.5rem; grid gap 1.6rem, columns minmax(264px, 1fr) so phones show one column and small tablets two; captions print under images; footer lists stack vertically; homepage bottom padding 10rem.
- From 1024px: one-line header, search 7.6rem in a 14rem box, search margin-top 15rem, category margin-top 15rem, grid gap 2rem and padding-bottom 12rem, pointer caption banner active, footer lists horizontal.
- From 1440px and 1920px the header and search type step up as listed in §1; the grid simply gains columns through auto-fill. At 390px wide there must be no horizontal overflow; the only horizontal scroll allowed is inside the category row.
- Hover styles are gated behind hover-capable media queries so touch devices never stick in a hover state. The sticky bottom button bar that exists in the source system on small screens is hidden on this page at desktop widths; do not build it.

## What does not exist

No visible H1 or hero headline. No hero image or full-screen video. No project titles printed under tiles on desktop. No prices, budgets, dates or locations on tiles. No awards strip, no client logos, no statistics, no team photographs, no map, no newsletter, no cookie banner, no chat widget, no back-to-top button, no pagination, no load-more button (all sixty-nine tiles render at once), no scroll reveal, no parallax, no custom cursor, no preloader, no page-transition overlay. The search has no suggestion dropdown and no results count. The filter panel has no apply or clear buttons; filtering is immediate. If you are tempted to add any of these, do not.

## Build

Build as a single static page with semantic landmarks: header with nav, main, footer. Use one stylesheet and one small script; no framework is required, though a component framework is acceptable if the rendered output matches. Data-drive the sixty-nine tiles from a single array of title, kind and aspect ratio so search and category filtering share one code path. Placeholder tiles are tonal panels with the fictional title and index printed on them, sized by aspect-ratio so the grid matches the measured column behaviour. The video tile uses a muted, looping, autoplaying, playsinline video element with a poster; the poster fades on the playing event. The caption banner is one fixed element reused by all tiles, positioned from pointer coordinates, hidden on pointer leave and on scroll. Filtering hides non-matching tiles with display none and reflows the grid instantly, with no FLIP animation. Keep the whole page under a few hundred kilobytes excluding placeholder media. Fonts: use a Helvetica-class system stack or a self-hosted neo-grotesque; do not load a display serif, a script face or an icon font. Icons: none are needed beyond the caret bar, which is a plain div.

## Verify

Check each item in a real browser before calling the build done:

- At 1920 by 1000: header on one line, wordmark centred, search prompt 76px grey with a blinking 2px caret, four categories with SELECTION bold and underlined, grid columns about 297px, sixty-nine tiles, one video tile playing muted, footer three lists on one row.
- Hover a header link and a category link: underline or bottom border fades in over 300ms, nothing else moves.
- Click SEARCH: grey prompt crossfades to a focused input over 250ms; type "tower" and confirm only matching tiles remain; clear and blur to restore the prompt and caret.
- Hover a tile: dark banner with the uppercase title follows the pointer and fades out on leave over 250ms; the tile itself does not scale, lift or shadow.
- Click PROJECTS, ENDOWMENT FUND, NEWS in turn: active state moves, grid filters, no reload, no layout jump in the header.
- Open FILTERS: panel height animates over 170ms; tick a checkbox and confirm the tick fades in over 250ms and the grid updates immediately.
- At 390 by 844: wordmark centred on its own row, search 46px, category row scrolls sideways with no visible scrollbar, captions under images, no horizontal page overflow, footer stacked.
- Keyboard only: skip link slides in on focus, tile links show the 2px #b3b3b3 outline, search and categories are reachable in order.
- With prefers-reduced-motion emulated: no caret blink, no fades, video paused on poster, every state change instant.
- Confirm no real names, places, clients or copy from any reference site appear anywhere, and that the only email-style string is studio@marlowecourt.example, never at the end of a sentence.
