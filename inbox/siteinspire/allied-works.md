---
title: Hallow Works
sourceUrl: https://alliedworks.com/
siteType: Portfolio & Agency
author: tole
tags: architecture-studio, fullscreen-slideshow, sticky-nav, project-search, serif-titles
---

# Hallow Works

## Role

You are a front-end developer building the one-page homepage of Hallow Works, a fictional integrated architecture and design practice guided by craft and innovation. The page is almost nothing but a picture: a full-width slideshow of thirteen project photographs fills the viewport below a thin sticky navigation bar, each slide carrying only the project name in a light old-style serif at the upper left. Above the navigation, at first load, sits a quiet grey contact header — email and social accounts, three workshop lines (Architecture; Info; Form), and two office addresses — which politely scrolls itself off the top of the screen a moment after arrival, leaving the slideshow alone with the nav. The nav holds the wordmark on the left and five featherweight links on the right: Work, Practice, People, News, and Search with a small magnifier glyph. Choosing Search swaps the slideshow area for a plain project index table — Project name, Location, Year — filtered as you type. Far below, after generous white space, a one-line footer gives the copyright, the year span, and the words "except when noted". That is the whole page. Add nothing beyond it: no hero headline or manifesto, no project grid, no services list, no team portraits, no news cards, no newsletter, no chat widget, and no second page — every link is an in-page anchor or a .example address and goes nowhere.

## Goal

One self-contained page that feels like a gallery wall with a caption: white ground, hairline greys, one light grotesque sans for everything functional and one light old-style serif reserved for project names and the workshop word inside the logo lockups. The slideshow is the page — full-bleed, edge to edge, at a strict 3:2 ratio, advancing on its own every three seconds, looping forever, with near-invisible arrows at the sides and no dots, thumbnails, counters or progress bars. Motion is restrained and measured: the contact header gliding away, the search field sliding in, fades of a third of a second, and the slide change itself. Every timing in §8A comes from rendered capture, measured stylesheet values, or script literals; anything not recorded there rests settled. All photography is labelled placeholder panels. Load nothing external and play no audio.

## Rules

- Use only the fictional practice, project names, places, addresses and copy in this prompt. No real firm, client, person, address or product name appears anywhere.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, borders, icons and placeholder fills.
- Type is described by character only. Do not name or load any proprietary font; use a generic light grotesque sans stack and a generic old-style serif stack where specified.
- Motion must follow §8A exactly. Anything not listed is not recorded and must rest settled — no invented fades, parallax, Ken Burns drift or reveals.
- Respect reduced-motion preferences: stop the slideshow autoplay and the header auto-scroll, show the first slide settled, and make search and menu changes instant.
- All links point to in-page anchors or addresses ending in .example. The contact address is hello@hallowworks.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: museum atrium photograph, full bleed".
- No banner, popup, award badge or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- The search index is local and inert beyond filtering the thirteen fictional projects listed in this prompt; it fetches nothing and submits nowhere.
- Keep the thirteen project titles, their light/dark title treatment, and their order identical wherever they repeat — slideshow and search index alike.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #ffffff: page ground, navigation ground, and the light slide titles over dark photographs.
- Ink grey #333333: primary text, dark slide titles, active and hovered links, and every 1 px underline rule.
- Header grey #4d4d4d: the small text of the grey contact header.
- Mid grey #808080: resting navigation links, search-result locations and years, and quiet secondary text.
- Rule grey #b3b3b3: the search field's bottom border and the hairlines above search-result entries.
- Panel grey #e5e5e5: the contact header ground, and the mobile navigation ground when the contact panel is open.
- Pale grey #f4f4f4: placeholder panel fills behind the slideshow while images settle.

No other colour appears: no link blue, no accent hue, no gradient. The slideshow arrows sit on translucent white — about three-quarter opacity at rest, rising to about nine-tenths on hover — expressed with alpha over the photograph, not a new hex. Hover states are expressed by darkening from mid grey to ink grey and by 1 px underlines, never by new colours. Corners are square throughout; the only rounding is the 2 px radius on the arrow chips and the circular loading spinner.

Typography by character: a light grotesque sans with even stroke and open apertures carries everything functional — body copy at weight 300, 14 px on an 18 px line; navigation at weight 500, 16 px on 25 px, except the five links, which are set at a featherweight 100 in mid grey; the contact header and footer at 13 px (header weight 300 on 17 px, footer weight 100 on 18 px); the search input at weight 300, 16 px on 23 px; search column heads at weight 500, 13 px on 18 px; search rows at weight 300, 14 px on 19 px with the project name at weight 500. Against this, a light old-style serif — bracketed serifs, gentle contrast, the feel of a book face — appears in exactly three places: the slide titles at weight 300, 24 px on 29 px, word-spacing tightened by a tenth of an em; the workshop word inside the three header lockups at 15 px on 17 px; and the empty serif slot inside the wordmark at 20 px on 25 px, which stays empty on this page. Hierarchy comes from this sans/serif contrast and from weight, never from size jumps or colour. Links inherit their colour and carry no underline at rest.

## Contact header

The page opens with a full-width panel on panel grey #e5e5e5, padded 20 px vertically and 10 px at the sides, its inner row centred and capped at 1240 px on wide screens, 800 px in the middle range, and 360 px on small screens, with three 360 px columns spread across it. The first column holds the accounts: the email hello@hallowworks.example, then two small social glyphs — a bird and a camera outline, 16 px tall, text replaced by the glyph — linking to .example addresses. The middle column lists the three workshops as stacked lockups, each 50 px tall, the name at weight 500 with the workshop word swapped into the light serif: "Hallow Works Architecture" over the light gloss "Spaces, Buildings"; "Hallow Info Works" over "Information, Interactive"; "Hallow Form Works" over "Objects, Furniture". The third column holds the two offices side by side, each 180 px wide, the second offset 185 px from the first: "418 Mercer Street, Alder City" with the phone 555.014.2200, and "77 Fenwick Lane, Harborview" with 555.014.2217, addresses linking to .example map addresses. All header text is 13 px header grey. On small screens the header also shows the five navigation links in a row above the contact columns, and its padding tightens to 12 px.

The header is a visitor, not a fixture. About a second and a half after load — unless the pointer is resting on it, or the visitor has already scrolled past it — the page glides upward until the header is off-screen and the navigation sticks to the top; scrolling again re-arms the same glide after about two and a half seconds of quiet. Arriving from another page of the same site skips the header entirely. The glide itself is the measured scroll tween in §8A. Nothing about the header fades or collapses; it simply leaves by scrolling.

## Sticky navigation bar

Directly under the header sits the navigation: sticky at the top of the viewport, white ground, 12 px vertical and 10 px side padding, its inner row capped like the header's. On this page the bar is in its thin state, 30 px tall. The left 360 px column holds the wordmark "Hallow Works" at weight 500, 16 px, with an empty serif slot between the two words where other pages of the practice insert a workshop name; here the slot is blank and the two words sit a normal space apart. The right 360 px column holds the five links — Work, Practice, People, News, Search — at weight 100 in mid grey, 13 px apart, the Search link pushed 30 px from News and preceded by a 20 px magnifier glyph. Hovering a link darkens it to ink grey and underlines it with a 1 px rule; the active link is weight 400. Between the columns, hidden in the thin state, sits the controls column: a search field, a "Categories" toggle and an "Everyone" toggle, each with a small downward chevron, revealed only in search mode as described below. The bar casts no shadow and has no bottom border; it separates from the slideshow by whiteness alone.

## Splash slideshow

The body of the page is one figure holding the slideshow: full viewport width, height exactly the width divided by 1.5, no margins, no caption, no frame. Thirteen slides loop in this order, each a full-bleed placeholder photograph panel with the project name as a link in the light serif, 24 px, in a 300 px measure, positioned 30 px from the top of the slide and aligned to the same left column edge as the navigation content — 10 px from the edge on narrow screens, stepping inward as the viewport widens past the 820 px and 1260 px column widths so the title always sits over the content column, not the screen edge. Titles are white over dark photographs and ink grey over light ones, in this fixed pattern:

1. Harborlight Museum of Art — light title; placeholder: museum facade at dusk.
2. The Juniper Bar — light title; placeholder: dark timber bar interior.
3. Calder Museum of Art, Northfield University — light title; placeholder: limestone museum court.
4. Riverbend Stadium Expansion — light title; placeholder: stadium bowl at night.
5. 214 West Alder Street — light title; placeholder: brick mixed-use facade.
6. Fenwick County Historical Society — Milltown Museum — dark title; placeholder: bright gallery interior.
7. Larkspur County Residence — light title; placeholder: house in a meadow.
8. Marlowe and Finch — light title; placeholder: restaurant dining room.
9. Hallow Form Works — Stillwater Bench — dark title; placeholder: pale bench on white.
10. Cedar Hollow Winery — light title; placeholder: vineyard tasting room.
11. The Wren Room Dinnerware — dark title; placeholder: tableware on linen.
12. Hillside Residence — dark title; placeholder: pale house above a slope.
13. Meridian Music Centre — dark title; placeholder: concert hall foyer.

Hovering a title underlines it. The slideshow autoplays: each slide rests about three seconds, then the strip moves horizontally to the next in a 600 ms slide transition, looping from the thirteenth back to the first with no pause or rewind effect. There are no bullets, thumbnails, slide counters or captions. Previous/next arrows live in 44 px zones at the left and right edges, full height, their glyphs on small translucent-white chips with 2 px corners, set high on the slide rather than centred; they auto-hide when the pointer is still and are hidden on touch devices. Keyboard left/right arrows also step the slides. Dragging and swipe-to-slide are off, clicking a slide does not advance it, and loaded slides do not fade in. While a slide image loads, a small double-bounce spinner — two overlapping ink-grey circles scaling between 0 and 1 in counterphase — may show at the centre; it is a loading state only, never a design element. On small landscape screens the chrome disappears entirely — header, nav, footer and mode buttons all hide — leaving only the slideshow.

## Search overlay

Choosing Search (the nav link, or the magnifier mode button on small screens) puts the bar into search mode: the five links and the toggles fade out, the controls column appears, and the search field — up to 350 px wide, magnifier glyph at its left, a dismiss cross at its right, a 1 px rule-grey bottom border, placeholder "Project name, location, or year" — slides in from 200 px to the right into place while fading in, and takes focus. Below the bar, the slideshow gives way to the project index: a table up to 1240 px wide with three columns of at most 360 px, headed "Project name", "Location" and "Year" at weight 500 with a small em-dash marker above each head, padded 15 px above and 22 px below. Each project row is spaced 36 px from the next; every cell's text sits under its own 1 px rule-grey hairline with 3 px of padding, the name in ink grey at weight 500, location and year in mid grey, and hovering a row underlines and darkens it. The thirteen fictional projects appear with invented locations and years — Harborlight Museum of Art, Harborview, 2024; The Juniper Bar, Alder City, 2023; Calder Museum of Art, Northfield, 2025; Riverbend Stadium Expansion, Riverbend, 2022; 214 West Alder Street, Alder City, 2021; Milltown Museum, Milltown, 2020; Larkspur County Residence, Larkspur County, 2019; Marlowe and Finch, Harborview, 2023; Stillwater Bench, Alder City, 2018; Cedar Hollow Winery, Cedar Hollow, 2017; The Wren Room Dinnerware, Harborview, 2016; Hillside Residence, Milltown, 2015; Meridian Music Centre, Northfield, 2014. Typing filters the rows live by name, location or year; when nothing matches, a single "No Results" line shows. The dismiss cross leaves search mode, restoring links and slideshow. In the middle width range the Location and Year columns merge into one combined column; on small screens the column heads disappear and each project becomes a stacked block separated by a hairline, 28 px of padding below.

## Menu panels

Beneath the bar sits a sticky menu strip holding two collapsed panels — a categories filter panel and a people roster panel — both empty and closed on this homepage: the "Categories" and "Everyone" toggles that would open them live in the hidden controls column, so on the homepage nothing opens them and they occupy no visible space. Build them as present-but-closed: zero height, white ground, a dismiss cross in the corner that never appears here. Do not invent filter categories or a staff roster for this page; their content belongs to other pages and is not recorded here.

## Footer

After the slideshow, 95 px of white padding above and below frames a single quiet row, capped and columned like the header, in weight-100 13 px grotesque: "All work copyright Hallow Works" in the first column, "1998–" followed by the current year in the second, and "except when noted" in the third. No links, no social row, no address repeat, no back-to-top. On small screens the three lines stack vertically.

## §8A Motion Table

All durations below are measured: rendered capture first, then stylesheet values, then script literals. Anything not listed is not recorded and must rest settled.

| Element | Trigger | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Slideshow | autoplay | rest on each slide, then move to the next | 3000 ms rest | loops forever |
| Slideshow strip | slide change, arrow, keyboard | horizontal move transition | 600 ms | cubic-bezier(0.445, 0.05, 0.55, 0.95) |
| Page scroll | 1500 ms after load, header not hovered | glide up until contact header is off-screen | 250 ms + 30 × ln(distance px) | quartic ease-in-out |
| Page scroll | 2500 ms after last scroll, header still in view | same glide away from the header | 250 ms + 30 × ln(distance px) | quartic ease-in-out |
| Nav links, logo | hover | colour mid grey to ink grey, 1 px underline appears | 250 ms | ease-in-out |
| Slide title | hover | underline appears | not recorded | — |
| Search field | entering search mode | slides from 200 px right offset into place, fading in | 500 ms transform, 333 ms opacity | ease-in-out |
| Nav links and toggles | entering/leaving search mode | fade out / in, pointer events off while hidden | 250–333 ms | ease-in-out |
| Search index | entering search mode | fades in over the page | 666 ms | ease-in-out |
| Slideshow figure | search mode and other state changes | opacity change | 500 ms | ease-in-out |
| Images | load | opacity settle | 333 ms | ease-in-out |
| Mobile contact aperture | plus button | height opens to the contact block, nav ground turns panel grey | 500 ms height, 500 ms background | ease-in-out |
| Mobile nav bar | plus button | bar fades and collapses while links fade in | 333 ms | ease-in-out |
| Mobile plus button | contact panel open | rotates 135 degrees into a cross | 333 ms | ease-in-out |
| Mobile page body | contact panel open | content dims to quarter opacity | not recorded | — |
| Menu panels | toggles (not reachable on homepage) | height opens | 333 ms | ease-in-out |
| Loading spinner | slide image loading | two circles scale 0 to 1 in counterphase | 2000 ms, infinite | ease-in-out, second circle delayed −1000 ms |
| Arrow chips | hover | translucent white deepens from about 0.75 to 0.9 opacity | not recorded | — |
| Arrows | pointer still / touch | auto-hide; hidden on touch | not recorded | — |

No parallax, no scroll-triggered reveals, no hover zoom on photographs, no marquee, and no entrance animation on the wordmark or titles is recorded; the first slide and the header are simply there at load.

## Responsive

Three width regimes, measured at 739 px and 1259 px boundaries. Wide (1260 px and up): content columns cap at 1240 px, three 360 px columns across header, nav and footer; the slideshow title aligns to the 1260 px column edge. Middle (740–1259 px): columns cap at 800 px and wrap two-over-one — the nav bar becomes an 80 px two-row wrap, the footer wraps into a 36 px two-line arrangement, the search index merges Location and Year into one combined column with tighter 6 px row spacing, and the slideshow title aligns to the 820 px column edge. Small (739 px and down): everything caps at a single 360 px column; the nav links leave the bar and appear inside the contact header and the mobile panel instead; two fixed mode buttons — magnifier and plus, each 40 by 30 px — sit at the top right of the column; the plus opens the contact aperture inside the nav, turning its ground panel grey, rotating into a cross, fading the bar away and dimming the page behind to quarter opacity, with touch scrolling locked while open; the search field loses its magnifier glyph and its dismiss target grows to 60 by 26 px; search results stack as hairline-separated blocks without column heads. At 350 px and below the mode buttons and link spacing tighten further. Small landscape screens hide all chrome and show the slideshow alone. The slideshow itself never changes character: always full width, always 3:2, always autoplaying, title measure always 300 px at 30 px from the top.

## What does not exist

- No hero headline, manifesto, strapline or call-to-action button anywhere; the first slide title is the largest text on the page.
- No project grid, thumbnails, slide dots, counters, captions or progress indicator for the slideshow.
- No services, principles, awards, press, testimonial or client-logo sections.
- No team grid or staff roster content, and no filter category list — those panels exist closed and empty on this page.
- No news list, article cards, newsletter signup, contact form or map.
- No footer navigation, social row or legal links beyond the single copyright line.
- No dark mode, language switcher, or accessibility toolbar.
- No banner, popup, award badge or chat widget of any kind — in particular no consent or cookie banner.

## Build

Build one self-contained page with no external requests: inline styles and scripts, system font stacks matching the character descriptions in §1, and labelled placeholder panels in pale grey #f4f4f4 with a short caption naming each photograph, sized to fill their slide. Structure in order: contact header, sticky thin nav with hidden controls column, closed menu strip, slideshow figure, search index section, footer. Implement the slideshow as a looping horizontal strip with a 3000 ms autoplay timer and 600 ms move transition on cubic-bezier(0.445, 0.05, 0.55, 0.95), arrow zones at both edges, keyboard stepping, no drag, no dots, and title alignment computed from the 380/820/1260 px column steps with a 10 px floor. Implement the header glide with the measured scroll tween — duration 250 ms plus 30 times the natural log of the distance, quartic ease-in-out — armed at 1500 ms after load and re-armed 2500 ms after scrolling stops, cancelled while the header is hovered or already passed. Implement search as a mode toggle on the nav: field slides and fades in, links fade out, index fades in over 666 ms, typing filters the thirteen fictional rows locally, empty state shows "No Results", dismiss restores the slideshow. Implement the mobile plus/magnifier mode buttons and contact aperture exactly as the responsive section describes, including the 135-degree rotation, the dimmed page and the scroll lock. Honour reduced-motion by disabling autoplay, the header glide and all transitions. Every link is an in-page anchor or a .example address.

## Verify

- At load, the grey contact header is visible with accounts, three workshop lockups and two offices; about a second and a half later the page glides so the header leaves and the thin white nav sticks, unless the pointer rests on the header.
- The slideshow fills the width at a 3:2 ratio, shows the Harborlight Museum of Art title in white serif at the column edge, rests about three seconds per slide, moves in 600 ms, and loops through all thirteen titles in order with the specified light/dark pattern.
- No dots, thumbnails, counters or captions appear; arrows show on pointer movement, hide when still, and are absent on touch; keyboard arrows step the slides; dragging does nothing.
- Search opens with the field sliding in and the index fading in; typing filters the thirteen rows by name, location and year; a nonsense query shows "No Results"; dismiss restores the slideshow.
- Only the seven hex values in §1 appear anywhere; type is light grotesque plus light old-style serif in the three specified places only.
- At 800 px the columns wrap two-over-one and the search columns merge; at 390 px the mode buttons appear, the plus opens the grey contact aperture with the page dimmed, and results stack; small landscape shows the slideshow alone.
- The footer reads as one quiet line — copyright, year span ending in the current year, "except when noted" — and nothing else exists below it.
- With reduced motion, nothing autoplays or glides; the first slide, header and nav rest settled, and search still works instantly.
