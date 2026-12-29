---
title: Clara Vane — Paintings Between Rooms
sourceUrl: https://marielelievre.com
siteType: Portfolio
author: tole
tags: artist portfolio, painting, masonry grid, split layout, minimal
category: Portfolio
style: Minimal editorial
---

# Clara Vane — Paintings Between Rooms

## Role

You are a front-end developer building a quiet, gallery-grade artist portfolio as a single-page site. The page belongs to a fictional painter, Clara Vane, whose work sits between abstraction and figuration: poured colour fields, scribed drawings, painted-over photographs, and small still-life motifs of bags, tables, houses, and packed belongings. Your job is to reproduce the structure, rhythm, and motion of the reference experience with entirely invented content — invented artist, invented artwork titles, invented biography, invented exhibitions — while keeping the layout logic faithful: a split two-wing page, a masonry works grid on one side, a long curriculum-vitae text column on the other, and a large artist name stretched across the top.

## Goal

A visitor should understand within seconds that this is one artist's complete world on one screen: the newest large painting first, a filterable index of works below it, and the full written record — introduction, biography, education, exhibitions, writing, awards, projects, collections, reviews — scrolling in a parallel column. Nothing should feel like a shop, a blog, or a marketing landing page. There are no prices, no cart, no newsletter form, no hero slogan, and no call-to-action buttons. The only invitations are to look longer, to filter the works by family, and to keep paging through the index. The emotional register is calm, literate, and slightly architectural: the page is organised like a house with two wings, and moving between the works wing and the text wing should feel like turning your head, not navigating to another site.

## Rules

- Invent every name, title, place, date, institution, and sentence. Do not copy real artwork titles, real exhibition names, or real biographical facts from anywhere.
- Media are labelled placeholder boxes only. Each placeholder states its aspect (landscape, portrait, or square) and a short invented description of the painting it stands for, for example "Placeholder — portrait painting, deep green poured field with a pale house shape". Never hotlink or embed real artwork images.
- No cookie banner, consent bar, popup, chat widget, or newsletter modal of any kind.
- No prices, no "buy" buttons, no social-media icon row, no footer sitemap. Contact is a single plain email line using a `.example` address such as `studio@claravane.example`.
- Keep the palette to the measured set in §1. Do not introduce accent colours for buttons or badges; the deep blue is the only chromatic voice besides the paintings themselves.
- Type is described by character, not by brand: use a clean neo-grotesque sans-serif with a true italic companion. Do not load a decorative display face.
- Motion must follow the §8A Motion Table exactly. Where a duration is listed, use it; where the table says "not recorded", do not invent a number — either omit the animation or keep it instantaneous.
- The two wings scroll independently on desktop. Do not collapse them into one long page at wide widths, and do not add a sticky marketing header.
- Captions are part of the artwork record, not marketing copy: title, year, medium, and dimensions, in that order, every time.

# Replica Specification

## §1 Palette and type

Measured palette (seven values, homepage only):

- Paper white `#fff` — page background, the breathing room around every painting.
- Ink slate `#222f3e` — body text, captions, and the default link colour.
- Gallery blue `#25408f` — the artist name, the filter label, and the small wing-assist arrows. This is the signature colour; use it sparingly and never as a background fill for large areas.
- Soft black `#1e1e1e` — link hover colour, slightly warmer and darker than the body ink.
- Hairline grey `#ccc` — dividers, placeholder borders, and quiet rules between record sections.
- Mist grey `#dee0e2` — placeholder box fill and the frosted fade at the bottom edge of the viewport.
- Slate grey `#73859f` — secondary metadata, muted years, and de-emphasised list entries.

Translucent versions of the ink slate and mist grey are used for the frosted bottom fade and for text that sits over imagery; derive them from the values above rather than adding new hues.

Type character: a neutral neo-grotesque sans-serif, regular weight for almost everything, with an italic cut used for the small prefix word in headings and for artwork titles inside running text. Body copy is small — around 14px with a 1.3 line height — and captions are smaller still, around 12px. The artist name is the one large typographic gesture: roughly 1.9rem on small screens rising to about 3.8rem on desktop, line height 1, set in gallery blue. Section headings in the text wing are the same size as body text; hierarchy comes from spacing and position, not from size or weight. Links inherit the ink colour with no underline; on hover they darken to soft black. Selection highlight is a translucent mid-grey. Nothing is uppercase except where a record entry conventionally requires it, and letter-spacing stays at the font's natural spacing.

## §2 Overall layout — the two wings

The page is a fixed full-viewport composition on desktop. A top brand row spans the full width with the artist's first name anchored to the left wing and the surname anchored to the right wing, space between them, in gallery blue, sitting above everything else and ignoring pointer events except on the name links themselves. Below it, the viewport divides into two independently scrolling wings. The left (west) wing holds the works: featured painting, filter, masonry grid, and pagination. The right (east) wing holds the written record. The works wing is the wider of the two — roughly sixty percent against forty — and each wing has its own invisible scrollbar; the page itself does not scroll as one document at desktop widths. Side margins are fluid, about 1.6vw on desktop and 10px on small screens. At the very bottom of the viewport a frosted fade strip — translucent mist grey with a backdrop blur, masked so it dissolves upward — softens whichever wing's content passes beneath it, like light falling off at the edge of a gallery floor. Small blue assist arrows sit at the bottom corners, one per wing, hinting that each side can be nudged or switched.

## §3 Featured painting

The works wing opens with one large featured painting in landscape aspect, full width of the wing, with a caption beneath it in the standard record format: invented title in italic, comma, year, comma, medium, comma, dimensions in millimetres — for example "Harbour (House), 2026, Oil on canvas, 1800 x 1580 mm". The featured caption starts hidden and fades in; it is not a headline and must not be enlarged. The painting itself is a labelled placeholder box with `object-fit: contain` behaviour: the whole canvas is always visible, letterboxed by paper white if needed, never cropped. Give the featured work generous white space below it (about 1.6vw) before the filter row, so it reads as a single hung painting rather than the first item of a grid.

## §4 Filter row

Directly under the featured painting, a sticky filter row pins to the top of the works wing as the grid scrolls beneath it. On the left, the word "Filter" in gallery blue; the currently selected family name sits beside it, and activating the row reveals the full list of families as plain text links, fading in as a group. Invented families in the same spirit: All, Black Abstract Paintings, Colour Slipping Paintings, Figurative / Abstract Drawings, Paraphernalia / Baggage Paintings, Photography Paintings, Scribed Paintings. The list is a dropdown in behaviour but not in costume: no box, no border, no shadow, no chevron icon — just blue text appearing over white. Selecting a family re-filters the grid in place; the works list cross-fades rather than snapping, and the current-filter label cross-fades to the new name. The filter row itself does not intercept clicks meant for the grid except on its own links.

## §5 Works grid and pagination

Below the filter, the works index is a masonry-style flex grid: items flow in rows with mixed portrait, square, and landscape aspects, tight gutters (about 0.8vw, pulled outward with negative margins so the outer edges align with the wing), and a vertical rhythm of about 1.6vw between rows. Each item is a placeholder painting above a one-or-two-line caption in the record format — title, year, medium, dimensions — at caption size. In the grid, captions may shorten to title and year only, with the full record reserved for the featured work and detail views. Twenty works show per page. Under the grid, a pagination line reads "Page 1 of 14" with a "Next" link, set at a larger 1.6rem size so it feels like a quiet signpost rather than a button; while the next page loads, a plain "Loading More" line replaces it at the same size. There are no page-number chips, no arrows in circles, and no infinite-scroll spinner graphic — the words themselves are the interface. Every grid item is a link to its (fictional) work page; hover darkens text to soft black and may reduce image opacity slightly, but items never lift, scale, or cast shadows.

Invent twenty first-page works with titles in the house style — a concrete noun, often with a parenthetical room or object: for example "Teller (House)", "Hoar (Table)", "Luck (Bag)", "Mermaid (Notes)", "Poolside (Claim)", "Port (House)", "Rain Maker (Table)", "Salt (House)", "Step (Notes)", "Tide Reader (Table)", "Bridge (Tomes)", "Cloak Catcher (Packed)", "Echo Vessel (Packed)", "Fruit (Tomes)", "Harbour Light (Packed)", "Havened Notes (Packed)", "Metal Smoker (Paraphernalia)", "Sabbath (Packed)", "Song Bed (Packed)", "Sound Keeper (Table)". Years cluster in the two most recent years; media rotate among oil on canvas, oil and charcoal on canvas, oil and acrylic on paper, and oil on board; dimensions are plausible painting sizes between 300 x 300 mm and 1800 x 1580 mm. Aspects are mostly portrait, a few square, and the featured work landscape.

## §6 Text wing — introduction and biography

The east wing opens with a short introduction paragraph: two or three sentences positioning the fictional artist between abstraction and figuration, naming an invented coastal town as home, and describing layered colour surfaces that oscillate between control and instability. Follow it with a longer biography in the same small type: practice across painting, drawing, photography, and sculpture; collaborations in moving image, ceramics, and installation; the five loose families of work (sensitive drawings, painted photographic self-portraits, "writing" works, paraphernalia paintings, and poured "slip" paintings made flat on the floor); education summary; exhibition reach; collections; representation by two invented galleries; and a single contact line, "Contact email: studio@claravane.example". Paragraphs are separated by blank space only — no drop caps, no pull quotes, no inline images. The column is narrow enough that lines stay short and book-like, and it scrolls independently of the works wing.

## §7 Text wing — the record sections

After the biography, the east wing becomes a structured record, each section headed by a plain same-size heading and filled with year-first list entries where the year and title are kept on one line whenever possible:

- **Education** — four entries from most recent degree back to an earlier unrelated bachelor's degree, invented institutions and years.
- **Exhibitions** — split into Solo Exhibitions and Group Show Exhibitions sub-lists, roughly twenty solo entries and twenty group entries, year then invented show title, descending by year.
- **Writing** — about twenty-five entries: invented authors, essay titles in quotes, catalogue or journal names, and page references where plausible.
- **Awards** — about fifteen entries: residencies, grants, and prize finalist lines with invented place names.
- **Projects** — about seven collaborative or off-site projects, year and name.
- **Selected Collections** — five invented museum, trust, and university collections, one per line.
- **Reviews** — about nine entries pairing a review headline with an invented publication name; any links use `.example` addresses only.
- **Works Index** — a closing plain link or heading that returns attention to the works wing.

Entries never become cards or tables. There are no logos, no thumbnails, and no expandable accordions required; if a list must collapse on small screens, it does so without animation claims beyond the motion table. The record should feel exhaustive and slightly overwhelming in the way a real artist CV does — that density is the point, balanced by the emptiness around the paintings opposite.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations below are measured; anything unobserved is marked "not recorded" and must not be invented.

| Trigger | Element | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Page load | Whole ground floor (both wings) | Opacity fade-in from hidden | 1000ms | ease |
| Page load | Brand name row | Opacity fade-in | 1000ms | ease, 1000ms delay |
| Page load | Brand name halves (west and east) | Opacity fade-in | 300ms | ease |
| Page load | Featured caption | Opacity fade-in | 300ms | ease |
| Page load / image ready | Painting images | Opacity fade-in, contained fit | 600ms | ease |
| Page load | East wing and featured block | Filter blur clears while opacity rises | filter 800ms, opacity 600ms | ease |
| Page load / filter change | Filter row | Opacity settles; blur clears | opacity 200ms, filter 600ms | ease |
| Filter open | Filter family list | Opacity fade-in as a group | 600ms | ease |
| Filter change | Current-filter label | Cross-fade to new family name | 600ms | ease |
| Filter change | Works list | Cross-fade of the grid | 1000ms | ease |
| Hover / caption swap | Caption line in detail context | Opacity cross-fade between caption states | 400ms | not recorded |
| Hover | Text links | Colour darkens to soft black | not recorded | not recorded |
| Wing switch (desktop) | Incoming west wing | Rises from 30vh below while fading in | opacity 1000ms, transform 1000ms | 500ms delay |
| Wing switch (desktop) | Incoming east wing | Opacity fade-in | 1000ms | not recorded |
| Page transition out | Brand and floors | Opacity fade-out | 1000ms | 300ms delay |
| Assist arrows | Bottom corner arrows | Colour transition | 600ms | ease |
| Scroll | Either wing | Native independent scrolling, no parallax | not recorded | not recorded |
| Pagination | "Loading More" state | Text swap only; no spinner graphic | not recorded | not recorded |

Headings, paragraphs, and list items also start transparent and become visible once fonts are ready, so text never flashes in a fallback face; that reveal has no separately measured duration and should be treated as part of the floor fade-in. No looping animation, marquee, autoplaying carousel, or scroll-jacking exists on the homepage. If a detail view is built later, its caption cross-fade (400ms) is the only additional measured behaviour to carry over.

## Responsive

Two viewports were captured for this specification: a desktop viewport of 1440 x 900 and a mobile viewport of 390 x 844. Breakpoints in the measured stylesheet cluster at 768/769px, with further refinement at 1441px and 2400px. At desktop widths the two wings sit side by side with independent scrolling, the brand name is at its largest, and margins are fluid at about 1.6vw. At mobile widths the composition stacks: the brand name shrinks to about 1.9rem, margins tighten to 10px, the featured painting remains full width, the filter stays sticky within the works flow, the grid keeps mixed aspects in fewer columns, and the text wing follows after the works rather than beside them. The frosted bottom fade and corner assist arrows persist on mobile, with the fade occupying a shallower band. Exact column counts at intermediate widths and the precise stacking order of every record section were not separately verified beyond the two captured viewports, so treat tablet behaviour as a sensible interpolation: single column, same order, same captions. Touch targets are the text links themselves; do not add enlarged button chrome to compensate.

## What does not exist

- No shop, prices, editions for sale, or checkout.
- No newsletter signup, mailing-list form, or contact form — one plain email line only.
- No social-media icons, follower counts, or embedded feeds.
- No hero slogan, manifesto headline, or call-to-action button.
- No cookie or consent banner, popup, modal, or chat widget.
- No search box, tag cloud, or sort menu beyond the single Filter row.
- No footer with sitemap, credits columns, or back-to-top button.
- No looping animation, parallax, marquee, or autoplaying media.
- No dark mode toggle; the paper-white ground is constant.
- No real artist name, real artwork, real institution, or real place anywhere in the build.

## Build

Build a single static page (plus optional fictional work-detail pages reusing the caption cross-fade). Structure it as: brand row with two name halves; a main region containing the west wing (featured figure, sticky filter nav, works grid, pagination line) and the east wing (introduction, biography, then the record sections in the order given); frosted bottom fade; two corner assist arrows. Use semantic landmarks — header for the brand row, main for the wings, nav for the filter, figure and figcaption for every work, section with heading for each record block. Placeholder paintings are boxes with the mist-grey fill, hairline border, centred label text naming aspect and invented description, and the correct aspect ratio reserved so the masonry layout does not jump as content settles. Implement the filter as a real list of links that re-filters the grid data in place with the measured cross-fades, updates the current-filter label, and resets pagination to page 1. Pagination appends or replaces the next twenty invented works and updates the "Page X of 14" line, showing "Loading More" during the swap. Independent wing scrolling on desktop uses overflow on each wing with hidden scrollbars; on mobile the wings stack into one document flow. Respect reduced-motion preferences by removing the fades and the wing rise while keeping all content visible. All links that leave the page use `.example` addresses; internal work links may be fragment links.

## Verify

- The brand row shows the invented first name left and surname right in gallery blue, above both wings, at about 3.8rem on desktop and 1.9rem on mobile.
- Desktop wings scroll independently; the page body does not scroll as one document at 1440 x 900.
- The featured painting is landscape, fully contained, with a record-format caption that fades in over 300ms.
- The filter row sticks within the works wing, lists seven families including All, and filtering cross-fades the grid (1000ms) and the current label (600ms).
- The grid shows twenty invented works with mixed aspects and record-format captions; pagination reads "Page 1 of 14" with a Next link and a "Loading More" state.
- The east wing contains introduction, biography with a `.example` contact line, Education, Exhibitions (solo and group), Writing, Awards, Projects, Selected Collections, Reviews, and a Works Index close — all invented.
- Palette uses only the seven measured hex values; type is a neo-grotesque sans with italic companion, body near 14px/1.3, captions near 12px.
- Motion matches §8A: floor fade 1000ms, brand fade 1000ms after a 1000ms delay, image fade 600ms, blur-clear filter 800ms with opacity 600ms, and no invented durations where the table says "not recorded".
- No cookie banner, popup, shop, prices, social icons, newsletter form, or real names/places appear anywhere.
- At 390 x 844 the layout stacks in one column with 10px margins, the filter remains usable, and the frosted bottom fade is still present.
