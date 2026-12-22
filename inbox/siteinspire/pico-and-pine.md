---
title: Pico & Pine
sourceUrl: https://www.craigandkarl.com/
siteType: Portfolio
author: tole
tags: portfolio, illustration, duo, grid, clocks
---

# Pico & Pine

## Role

You are a front-end developer rebuilding a single-page portfolio for a fictional two-person art and design duo. Build exactly what this specification describes: a fixed black header with a wordmark, a short navigation row, and two live analogue clocks for the partners' two home cities; a full-bleed grid of square project thumbnails that fade in one after another; a project overlay panel that slides up over the grid; and a two-column about view. Every name, place, project, client, and sentence in the build must be the fictional content given here. Do not invent extra pages, sections, marketing blocks, or features.

## Goal

Recreate the feeling of a bold, bright, playful studio portfolio that is mostly pictures: the page opens straight onto a wall of colourful square project tiles under a tall black header, the two clocks quietly ticking in the header corner to show that the partners work from opposite sides of an ocean. Interaction is minimal and physical — thumbnails fade in in sequence, a dark caption band rises over a tile on hover, clicking a tile slides a full project sheet up from the bottom, and the about view cross-fades its two columns in. There is no hero headline, no call-to-action banner, no footer marketing block, and no scrolling story; the work itself is the homepage.

## Rules

- Fictional content only: the brand, people, cities, projects, clients, emails, and copy in this specification are invented. Use them as written and do not substitute real-world names.
- All email addresses and external links must use the `.example` suffix, for example `hello@picoandpine.example`. Never link to a real domain.
- Media are labelled placeholder boxes: every image, animation, portrait, and logo is a flat coloured rectangle carrying a short centred label describing what belongs there (for example "Project tile — striped sun mural"). Do not fetch stock photography and do not hotlink anything.
- Do not build a cookie banner, consent bar, newsletter pop-up, chat widget, preloader, or age gate. None of those exist in this design.
- Colours come only from the measured palette in §1. Do not add new accent colours; project tiles and project sheets may use flat placeholder fills described in words (mustard, coral, sky, lilac, mint, and so on) because each project carries its own background colour.
- Type is described by character, not by typeface name: use a geometric humanist sans with a bold weight for interface text and a lighter book weight for long copy. Do not load a named commercial font.
- Motion timings come only from the motion table in §8A. Where the table says "not recorded", keep the change instant or use the stated measured stylesheet value; never invent a duration.
- The header is fixed and always visible. Sections switch in place without a page reload; the address may update, but the header never scrolls away.
- Keep the page usable with keyboard focus visible on links and tiles, and keep tap targets at least as large as the paddings specified.

# Replica Specification

## §1 Palette and type

Measured palette (the only hex values permitted in the build):

- Page and header background, near-pure black: `#000`
- Primary text and link colour, white: `#FFF`
- Signature accent, saturated golden yellow, used for link hover/active states, the selected navigation item, the mobile menu sheet, and the main contact email: `#FFCD00`
- First partner's clock label colour, a muted orchid pink: `#CB5B9F`
- Second partner's clock label colour, a warm tangerine orange: `#F4702A`
- Thumbnail caption subtitle colour, a pale powder blue: `#B1D5EF`
- Clock second-hand colour, a deep signal red: `#CD0000`

Two further measured tones are described in words only and must be matched by eye, not by adding hex values: the hour and minute hands and the offline status dot are a mid neutral grey and a brick red respectively, and the online status dot is a deep leaf green. Overlay scrims are translucent black: the thumbnail caption band is black at roughly eighty-five percent opacity, and the project footer strip is black at roughly twenty percent opacity over the project sheet's own background colour.

Each project also carries its own flat background colour for its overlay sheet and its tile placeholder fill. Those per-project colours are content, not interface palette: choose flat, cheerful fills (mustard yellow, coral red, sky blue, lilac, mint green, peach, teal, blush pink) and keep them solid with no gradients.

Type character: a geometric humanist sans-serif in two weights. The bold weight carries almost everything — navigation, captions, clock labels, footer links — set with normal (not extra-bold) rendering, tight line-height around 1 to 1.25, and no letter-spacing tricks. The book weight, visibly lighter, is reserved for long reading copy: the about paragraph, project descriptions, mobile menu links, and the small project names under the previous/next footer links. Headings are the same bold sans at a modest size; there is no display serif, no condensed face, and no italic anywhere.

Measured text sizes: body and interface base 14px; headings 24px with line-height 1.25; navigation links 16px; thumbnail caption titles 16px with line-height 1.25; caption subtitles 12px, uppercase; clock labels 12px, uppercase; about and project body copy 16px with line-height 1.5; mobile menu links 30px in the book weight. Paragraphs have no default margins except where a section below states one, and long words wrap rather than overflow.

Shape language: almost everything is square-cornered — tiles, sheets, columns, and images have no rounding at all. The only rounded elements are pill-shaped: the analogue clock faces are perfect circles, the burger-menu bars and clock hands have fully rounded ends, and the tiny status dot is a circle. In stylesheet terms that rounding is an oversized pill radius; visually, treat those elements as circles and capsules and everything else as sharp rectangles. There are no drop shadows, no borders except the thin white rule under each clock label line, and no outlines around tiles; the grid is a seamless mosaic with zero gutters.

Spacing rhythm: a consistent 8/12/16/24/32/48px ladder. Header internals sit on 16–32px offsets, captions pad 16px, columns pad 32px, and project imagery stacks with 48px gaps.

## §2 Fixed header and wordmark

The header is fixed to the top of the viewport, full width, 160px tall on desktop, solid black, sitting above the page content. It contains four things: the wordmark at top-left, the navigation row at bottom-left, a centred project-title slot that only appears while a project sheet is open, and the pair of city clocks at top-right. On narrow screens the header shrinks to 120px, the clocks disappear well before that (see Responsive), and a burger button appears at top-right.

The wordmark is a placeholder box labelled "Pico & Pine wordmark", rendered 24px tall, positioned 32px from the top and 16px from the left of the header, with 16px of padding around it so the clickable area is generous. Clicking the wordmark returns to the project grid view and closes any open project sheet. The wordmark is the page's top-level heading for document structure, but visually it is just the small logo; there is no headline text beside it.

The navigation row sits at the bottom-left of the header, 12px from the bottom edge and 20px from the left. It holds four bold 16px links in a horizontal row, each padded 12px on all sides: "Our Projects", "About Us", "Shop", and "Instagram". The first two switch the in-page view; the last two are external links and must point at `https://shop.picoandpine.example/` and `https://social.picoandpine.example/` respectively, opening in a new tab. Link colour is white, transitioning to the golden yellow accent on hover (only on devices that support hover) and on active press, over 150ms with linear easing. The currently selected in-page item ("Our Projects" or "About Us") is held in the golden yellow colour permanently until the other view is chosen.

While a project sheet is open, a centred title slot appears in the header: a 320px-wide, 120px-tall box centred horizontally, its text vertically and horizontally centred, showing the open project's title in the 24px heading size. At the same time the clocks are hidden so the title owns the header. Closing the project restores the clocks and hides the title slot. On mobile widths the header title slot is hidden entirely and the project title instead appears at the top of the sheet itself (see §5).

## §3 The two city clocks

At the top-right of the desktop header, offset 32px from the top and 8px from the right, sit two clock blocks side by side, each with 24px of right margin. They embody the duo's premise: Pico works from the fictional harbour city of Porto Verde and Pine from the fictional northern city of Northhaven, and each clock shows that partner's local time, day, date, and whether they are likely at their desk.

Each clock block contains, left to right: a small stacked text label, a circular analogue clock face, and a small animated character placeholder. The text label is 12px uppercase bold, coloured orchid pink for Pico and tangerine orange for Pine, with each line separated by a thin white bottom rule, 8px of space above the line and 4px below it. The lines read, top to bottom: the partner's name with a tiny circular status dot floated to its right; the city name; the full weekday name; and the date in day, abbreviated month, year form. The final date line has no rule under it. The status dot is 8px across: brick red when that partner is outside working hours, deep leaf green between 9am and 5pm their local time.

The clock face is a 96px circle with a labelled placeholder background ("Clock face — daytime" swapping to "Clock face — night-time" between 6pm and 6am local time). Three hands rotate from the centre: a short thick hour hand, a long minute hand, and a thin red second hand, the hour and minute hands in mid neutral grey with fully rounded ends. Hands update once per second, stepping rather than sweeping, computed from each city's real timezone offset so the two clocks genuinely disagree. The second hand jumps in six-degree steps each second; there is no smooth sweep and no transition on the hands.

Beside each face is a 144px by 96px placeholder box labelled with the partner's name and the current scene, for example "Pico — morning coffee scene". The scene changes with the partner's local hour and weekday: weekend scenes on Saturday and Sunday, and different scenes for early morning, mid-morning, lunch, afternoon, evening, late evening, and overnight. The scene only swaps when the hour changes, not every second. These are playful animated illustrations in spirit; as placeholders they are flat boxes whose label updates with the scene name.

The clocks are decorative information, not controls: they are not links, not buttons, and clicking them does nothing. They vanish entirely at viewport widths of 1280px and below, leaving the header with just wordmark and navigation.

## §4 Project thumbnail grid (home view)

The home view begins immediately below the fixed header — content starts 160px from the top of the page on desktop, 120px on mobile — and consists of nothing but the thumbnail grid. There is no introductory text, no filter bar, no search, and no heading above the grid.

The grid is a seamless mosaic of square tiles with zero gutters, laid out as floated columns. Tile width steps with viewport width: five across (20% each) on very wide screens above 1920px, four across (25%) at 1920px and below, two across (50%) at 1024px and below, and one full-width tile per row at 768px and below. Each tile is a square placeholder image filling the tile width, labelled with the project name and a one-line description of the artwork, for example "Tile — Sun Mural, striped rising sun". Tiles use flat cheerful fills in the spirit of bold pattern-and-shape illustration: stripes, checkerboards, concentric suns, oversized fruit, wavy grids, and smiling geometric characters, each described in its label.

Use these twelve fictional projects, in this order, each with a title and an uppercase subtitle naming the fictional client or context:

1. "Sun Mural" — "Harbour Festival, Porto Verde"
2. "Checkerboard Dogs" — "Pet food packaging"
3. "The Wavy Library" — "Children's reading room"
4. "Giant Pear Parade" — "Orchard brand campaign"
5. "Night Market Map" — "City wayfinding"
6. "Dancing Chairs" — "Furniture fair identity"
7. "Rainbow Staircase" — "School installation"
8. "Moon Post Office" — "Picture book"
9. "Striped Lighthouse" — "Tourism poster series"
10. "The Polite Volcano" — "Museum exhibition"
11. "Bubble Tram" — "Transit wrap"
12. "Garden of Shapes" — "Botanical garden signage"

Tiles load and reveal strictly one after another in reading order: each tile image starts fully transparent, and once it has loaded it fades to full opacity over 500ms with ease-in easing, then the next tile begins loading after a short 100ms pause. The result is a gentle cascade across the mosaic rather than everything appearing at once. Until a tile's turn comes it remains invisible against the black page, so the grid assembles itself tile by tile. This sequential fade is the homepage's signature motion and must be preserved even with placeholder boxes: reveal them in order, 500ms ease-in fade each, 100ms apart.

Hovering a tile (on hover-capable devices only) raises a caption band over its lower half: a translucent black panel, half the tile's height, that starts pushed completely below the tile's visible area and slides up so it covers the bottom half, over 150ms with linear easing. The tile clips the band so nothing spills into neighbouring tiles. Centred in the band, vertically and horizontally, is the project title in bold 16px white with 16px padding, and beneath it the subtitle in 12px uppercase powder blue, 8px below the title. Moving the pointer away slides the band back down out of sight over the same 150ms linear timing. On touch devices there is no hover band; tapping a tile opens the project directly.

The whole tile is the click target and shows a pointer cursor. Clicking opens that project's sheet (§5) and updates the address to a project-specific path. There are no separate "view project" buttons, no like counts, and no dates on tiles.

## §5 Project overlay sheet

Opening a project does not navigate to a new page. Instead a full-width sheet, fixed in the viewport, slides up from below the screen to sit beneath the header: it starts with its top edge at 100% of the viewport height (fully off-screen) and transitions its top position to 120px from the top over 250ms with linear easing, after a 100ms delay while the view settles. The sheet's height fills the remaining viewport below that point, it scrolls internally with its own vertical scrollbar, and the thumbnail grid behind it stops scrolling while the sheet is open. The sheet's background is the project's own flat colour, so each project floods the screen with a different cheerful field. The header stays fixed above it, showing the project title centred and hiding the clocks, as described in §2.

Inside the sheet, content is a single centred column. Project images are placeholder boxes up to 960px wide, centred, each with 48px of space above it, labelled with a description of the artwork (for example "Project image — full mural across harbour wall"). Each image starts transparent and fades in over 500ms ease-in once loaded, the same fade as the tiles. Between image groups sits a description paragraph in the book weight at 16px, centred, at most 640px wide, with 16px padding and 48px of space above it. Links inside the description are underlined and, unusually, do not change colour on hover — they keep the surrounding text colour. Write two or three short fictional sentences per project describing the commission and the idea; keep the tone bright and plain. Text colour on the sheet must contrast with the project's background colour; use white on saturated fills and black on pale fills.

On mobile widths, the project title also appears inside the sheet near the top: centred 24px heading text with 48px of space above it and 16px side padding. On desktop that in-sheet title is hidden because the header carries the title instead.

At the bottom of the sheet is a footer strip, 80px tall on desktop, washed with translucent black over the project colour, centred text. It holds two navigation controls side by side: "PREVIOUS PROJECT" on the left and "NEXT PROJECT" on the right, each in bold interface text with the neighbouring project's title beneath it in the lighter book weight, 8px below, wrapping to a second line if long. Each control has 24px of space above it and 16px side padding, shows a pointer cursor, and clicking it swaps the sheet's contents to that neighbouring project in place — the sheet stays up, scrolls back to the top, its background colour changes to the new project's colour, and the header title updates. The sequence wraps around the twelve projects. At the footer's right edge, vertically centred around 32px from the top and 32px from the right, is a row of three small social icon placeholders, each 16px tall with 24px between them, labelled "Instagram", "Facebook", and "Twitter", linking to `https://social.picoandpine.example/` in a new tab.

On mobile the footer grows to 256px tall: the previous and next controls each take half the width with 12px side padding, and the social row moves to a centred line near the bottom of the footer, icons spaced 12px apart on each side.

Closing the project — via the wordmark or the "Our Projects" navigation item — slides the sheet back down off the bottom of the screen over the same 250ms linear timing, restores grid scrolling, brings the clocks back, and clears the header title.

## §6 About view

Choosing "About Us" replaces the grid with the about view, again below the fixed header with the same 160px desktop / 120px mobile top offset. The view is two floated columns, each half the width with 32px padding on all sides. The left column holds the text; the right column holds a single large portrait placeholder, full column width up to a 720px maximum, labelled "Portrait — Pico and Pine waving from their two studios".

The text column opens with a small greeting placeholder image, 24px tall, labelled "Hello greeting graphic", displayed as a block with 32px of space beneath it. Below it, one long paragraph in the book weight at 16px with line-height 1.5, at most 960px wide, reading in this fictional spirit:

"Hi, we're Pico & Pine. We're an art and design duo working across design, illustration, and installation. We collaborate daily, from our respective bases in Porto Verde and Northhaven, creating bold, playful, multi-disciplinary work rooted in an evolving exploration of colour, pattern and shape. We have exhibited in institutions around the world."

A blank line follows, then contact details in the same paragraph: "Our email is hello@picoandpine.example, or you can contact us at pico@picoandpine.example and pine@picoandpine.example". Email links are set in the bold weight; the main hello address is coloured golden yellow, the two personal addresses stay white, and all links follow the standard 150ms linear colour transition to golden yellow on hover. A final blank line and a credit line close the paragraph: "Site by Fern Studio", with the studio name as a bold link to `https://fernstudio.example/` opening in a new tab.

Entering the about view choreographs a staggered fade: both columns start fully transparent, the view switches, then after a 100ms pause the text column fades to full opacity over 500ms ease-in, and 250ms after the text begins, the portrait column fades in over the same 500ms ease-in. The page scrolls to the top as the view opens. Leaving and returning replays the stagger each time. There are no other elements in the about view: no team grid, no client logo wall, no awards list, no form.

## §7 Mobile menu

At viewport widths of 768px and below, the header is 120px tall and a burger button appears at the top-right: three white horizontal bars, each 4px tall with fully rounded ends and 6px gaps between them, inside a generous padded tap area offset from the top and right edges. The desktop navigation row becomes a full-screen menu sheet: fixed, full width and height, solid golden yellow, padded 40px at the top and 24px at the left. Its links stack vertically in the book weight at 30px, coloured black, each padded 8px and only as wide as its text.

The closed menu sits parked above the viewport with zero opacity. Tapping the burger brings it into place and fades its opacity to full over 250ms with ease-in easing; tapping the burger again, or choosing "Our Projects" or "About Us" from the menu, fades it back out over the same 250ms ease-in and parks it above the screen again. The burger stays visible above the yellow sheet so it can always close the menu. External links ("Shop", "Instagram") behave as on desktop. There is no separate close icon and the bars do not morph into a cross; the same three bars toggle both ways.

## §8A Motion Table

All timings below are reconciled from rendered capture first, then measured stylesheet values, then script literals. "Not recorded" means the motion exists as a state change but no duration was observed or measured; keep it instant rather than inventing one.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load, tiles loading in sequence | Each thumbnail image | Opacity 0 to 1 fade-in, next tile starts 100ms after the previous loads | 500ms | ease-in | Rendered capture, both viewports |
| Pointer hover over a link | Navigation, email, and footer links | Colour white to golden yellow (and back on leave) | 150ms | linear | Rendered capture (desktop) and measured stylesheet |
| Pointer hover over a tile | Caption band over lower half of tile | Slides up from below the tile to cover bottom half (and back down on leave) | 150ms | linear | Measured stylesheet; not separately recorded in rendered capture |
| Tile click | Project overlay sheet | Top edge slides from off-screen bottom to 120px from viewport top, after a 100ms settling delay | 250ms | linear | Measured stylesheet and script literal |
| Project close | Project overlay sheet | Slides back down off-screen | 250ms | linear | Measured stylesheet |
| Project image load | Each project image in the sheet | Opacity 0 to 1 fade-in | 500ms | ease-in | Measured stylesheet |
| About view opens | Text column, then portrait column 250ms later | Staggered opacity 0 to 1 fade-in, beginning 100ms after the view switch | 500ms each | ease-in | Measured stylesheet and script literals |
| Burger tap (mobile) | Full-screen menu sheet | Opacity 0 to 1 fade-in while moving into place (and reverse on close) | 250ms | ease-in | Measured stylesheet |
| Every second | Clock hands in both header clocks | Step to the new time; second hand jumps 6 degrees | Instant step, 1000ms interval | None | Script literal |
| Hour change | Clock scene placeholder and day/night face | Scene label and face swap | Not recorded (instant swap) | None | Script behaviour |
| View switch (grid / about / project) | Page scroll position | Returns to top after a 100ms pause | Not recorded (instant jump) | None | Script literal |
| Project open/close | Header clocks and centred title | Clocks hide, title shows (and reverse) | Not recorded (instant swap) | None | Script behaviour |

There are no keyframe animations anywhere in this design: no looping pulses, no marquees, no parallax, no scroll-triggered reveals beyond the load cascade, and no animated counters. If an element is not listed above, it does not move.

## Responsive

Breakpoints are measured from the stylesheet and must be implemented as stated:

- Above 1920px: five thumbnail tiles per row (20% width each); header 160px; clocks visible.
- 1920px and below: four tiles per row (25% each).
- 1280px and below: the two header clocks are hidden entirely; wordmark and navigation remain.
- 1024px and below: two tiles per row (50% each). This is the tablet behaviour — there is no separate tablet layout beyond the two-column grid, the clockless header, and the desktop navigation row.
- 768px and below: header shrinks to 120px and content top offset follows; one full-width tile per row; burger button appears and navigation becomes the full-screen golden yellow menu sheet with 30px book-weight black links; the header's centred project title is hidden and the in-sheet project title shows instead; the about columns stack full width, text above portrait; the project footer grows to 256px with half-width previous/next controls and a centred social row near its bottom.

Rendered capture covered a 1440×900 desktop viewport and a 390×844 mobile viewport, confirming the tile fade cascade at both sizes and the link colour transitions on desktop. Tablet widths were not rendered; tablet behaviour above is stated from the measured breakpoints only. Hover effects (caption band, link colour) apply only on hover-capable devices and must be gated accordingly so touch taps open projects immediately without a stuck hover state.

## What does not exist

- No hero section, headline, subheading, or call-to-action on the home view; the grid starts immediately under the header.
- No footer on the home or about views; the only footer is the previous/next strip inside the project sheet.
- No search, filtering, sorting, categories, tags, or pagination for projects.
- No project dates, client logos, testimonials, awards, press mentions, or case-study metrics.
- No contact form, newsletter signup, chat widget, cookie banner, consent bar, preloader, or pop-up of any kind.
- No blog, news section, shop catalogue, cart, or checkout; "Shop" is a single external link.
- No dark/light mode toggle; the interface is always black with white text and the golden yellow accent.
- No rounded cards, shadows, gradients, or glass effects; squares and circles only.
- No keyframe animation, parallax, marquee, autoplay video, or scroll-jacking; the project sheet scrolls normally inside itself.
- No separate pages per project in the build's information architecture beyond the overlay sheet state, and no sitemap or breadcrumb trail.

## Build

Build a single-page application or a single HTML file with embedded styles and script; no build step or framework is required, though a small component structure (header, clocks, grid, sheet, about, menu) maps cleanly onto the specification. Keep the fixed header outside the switching views. Represent the twelve projects as a data list with title, subtitle, sheet background colour described in words, description sentences, and labelled image placeholders, and render tiles and sheet content from that data so previous/next navigation and the wrap-around sequence stay consistent.

Implement the tile cascade honestly: reveal tiles in order, each fading in over 500ms ease-in, starting the next 100ms after the previous reveal begins loading, even though placeholders need no network. Implement clocks from real timezone offsets for two fictional cities mapped onto two real, well-separated timezones of your choosing, updating every 1000ms, with the status dot, day/night face, and hourly scene label rules from §3. Gate hover styles behind a hover-capable media query. Use the measured breakpoints exactly: 1920px, 1280px, 1024px, and 768px. Keep all placeholder boxes labelled and flat-filled, all links on `.example` domains, and all hex values within the §1 palette.

## Verify

- Load the page: header is fixed, black, 160px tall on desktop, with wordmark top-left, four navigation links bottom-left, and two ticking clocks top-right; tiles fade in one by one in reading order, each over about half a second.
- Hover a navigation link: it turns golden yellow smoothly over roughly 150ms; the selected view's link stays yellow.
- Hover a tile on a desktop pointer: the translucent caption band slides up over the tile's lower half in about 150ms showing title and powder-blue uppercase subtitle; leaving slides it away.
- Click a tile: the project sheet slides up over about 250ms to just under the header, flooded with the project's colour, header title centred, clocks hidden, grid behind no longer scrolling; images fade in over 500ms.
- Use previous/next in the sheet footer: content swaps in place, sheet scrolls to top, background colour and header title update, sequence wraps after the twelfth project.
- Close the project: sheet slides down, clocks return, grid scrolls again.
- Open About: text column fades in over 500ms ease-in, portrait follows 250ms later; emails are bold, the hello address golden yellow.
- Resize through 1920px, 1280px, 1024px, and 768px: tile columns step 5 → 4 → 2 → 1, clocks vanish at 1280px, and at 768px the header is 120px with a burger opening the full-screen golden yellow menu that fades over 250ms ease-in.
- Check the clocks against their two timezones: second hands step once per second, status dots and day/night faces match local hour, scene labels change on the hour.
- Confirm absences: no cookie banner, no hero, no home footer, no search or filters, no rounded cards or shadows, and no link or email pointing anywhere except `.example` addresses.
