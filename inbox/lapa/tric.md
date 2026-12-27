---
title: Slateharbour Studio — Brand and Culture Work Index
sourceUrl: https://tric.studio/
siteType: Agency & Studio
author: agot
tags: studio, portfolio grid, splash video, filter pills, minimal
---

# Slateharbour Studio — Brand and Culture Work Index

## Role

You are a front-end developer building a single-page studio homepage: a full-screen splash film that hands over to a very long, quiet index of project tiles. Build it with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript. No framework, no build step, no external assets. Every photograph and film is a labelled placeholder box with exact dimensions, so the layout, rhythm, and motion can be judged without real media.

## Goal

Recreate the measured behaviour of the reference homepage under a fictional brand, Slateharbour Studio, a creative practice working where brand and culture meet. The page has four parts in order: a splash film overlay shown once per session, a 55px sticky header, a filterable grid of 55 project tiles, and a spare footer. The visual character is black text on white, one grotesque typeface, pill-shaped translucent navigation chips with a 15px backdrop blur, tiles with 5px corner radius and a fixed 63 percent media ratio, and a floating filter pill bar pinned 16px above the bottom edge of the viewport. Motion is restrained: 200ms ease hovers, a 1000ms splash fade, a 500ms content fade-in, and lazy media fading in over 500ms linear after a 200ms delay.

## Rules

- Use only the fictional brand, project names, people, and copy written in this specification. Invent nothing that resembles a real studio, client, or product.
- Every image and film is a labelled placeholder box: a flat fill from the palette, a 1px inset outline, and a centred label naming the slot and its pixel size, for example Placeholder film 1888 by 1000.
- No currency symbols and no amounts in figures anywhere; if a price-like value is ever needed, write it in words.
- No telephone numbers. The single contact address is hello@slateharbour.example and it never ends a sentence.
- Exact values only: every size in px, every colour as a hex value, every duration and delay in ms, every easing named or written as a cubic-bezier curve.
- The splash appears once per session. A returning visitor in the same session goes straight to the grid with no overlay and no fade.
- Honour prefers-reduced-motion: reduce by removing the splash film, all fades, and all hover transitions, showing the grid immediately.
- Keyboard order follows visual order: header chips, filter pills, then tile links row by row. Every interactive element has a visible 2px focus outline in #000000 offset by 2px.

# Replica Specification

## §1 Palette and type

Palette, measured from the stylesheet census. Page background #FFFFFF. Primary text #000000, used 94 times as a six-digit value and 29 times in short form. Chip hover and active fill #C3C7D0. Chip resting fill is rgba(235, 235, 235, 0.1) over whatever passes beneath, with backdrop-filter blur(15px). Hairlines and secondary borders #ECECEC and #D9D9D9. Muted caption grey #A2A2A2. Deep panel tone #1A1A1A for the two darkest placeholder fills. Placeholder fills rotate through #ECECEC, #D9D9D9, #C3C7D0, #F6F6F6, and #1A1A1A so the grid reads as varied media without images. Error red #D9534F exists in the source for form states; use it only for a form error message if you add one, never decoratively.

Type. One family everywhere: a grotesque display sans in the Neue Haas tradition, declared as font-family "Neue Haas Grotesk Display", Helvetica, Arial, sans-serif, with font-feature-settings "liga" off and "clig" off, letter-spacing 0.5px on body text, and -webkit-font-smoothing antialiased. Base size 16px, line-height 21px. The intro statement and tile titles sit at 16px to 20px using the fluid rule calc(16px + (20 - 16) * ((100vw - 300px) / (1600 - 300))), so 16px at a 300px viewport, 20px at 1600px and above. Footer headings are 16px bold with normal letter-spacing. Small print is 14px (0.875rem). Filter and navigation chips inherit 16px. No serif, no mono, no second display face anywhere on the page.

Layout constants. Header height 55px. Tile media ratio padding-bottom 63 percent, radius 5px, margin below media 10px on desktop and 5px on small screens. Grid bottom padding 180px desktop, 90px small. Filter bar fixed at bottom 16px, z-index 20. Header z-index 104. Chips padding 2px 14px, radius 30px. Body overflow-x hidden, position relative.

## §2 Splash film overlay

On first visit in a session, a fixed overlay covers the viewport: a desktop variant shown at 576px and wider, a mobile variant below that, each holding one muted, autoplaying, inline film placeholder filling the frame. While the splash is up, the header, main content, and footer are display none and the body carries a no-scroll class that locks scrolling. The splash container starts visibility hidden in markup and is switched to visible by script only when it will actually play, so a returning visitor never sees a flash of it.

Dismissal has two triggers, whichever comes first: the film ends, or the visitor clicks anywhere on the film. On dismissal the overlay fades opacity 1 to 0 over 1000ms with the default swing easing, then is removed from the document, the no-scroll class is removed, and the header, content, and footer fade in from opacity 0 to 1 over 500ms. Session storage records that the splash has been seen before playback starts, so a reload mid-film does not replay it. Under reduced motion, skip the overlay entirely: no film, no fade, content visible at once.

The placeholder for this slot is labelled Placeholder splash film 1920 by 1000 on desktop and Placeholder splash film 390 by 844 on mobile, fill #1A1A1A, label text #FFFFFF at 16px.

## §3 Header

A sticky header, height 55px, top 0, width 100 percent, transparent background, z-index 104, transition all 300ms. Inside, a row of height 55px holds three zones. Left: the wordmark Slateharbour set in 16px bold, or a 130px wide logo placeholder box 130 by 24 labelled Logo placeholder. Centre-left: the intro statement, one sentence at the fluid 16px to 20px size, reading Slateharbour is a creative studio exploring where brand and culture meet, shown on large screens only. Right: navigation chips and a store chip with a cart count.

Each navigation chip is an inline-block link, padding 2px 14px, radius 30px, background rgba(235, 235, 235, 0.1), backdrop blur 15px, margin-left -14px so the text edge aligns with the column, transition all 200ms. Chip labels in order: Studio, Contact, Store, and a social chip labelled IG. The store chip carries a cart count badge showing 0, updated by script if items are added; on this page it stays 0. On hover or keyboard focus the chip background becomes #C3C7D0 with no underline; that background-color change is the single most repeated motion on the page, measured rendered at 200ms ease, delay 0ms, in both directions.

When the page is scrolled and the header becomes fixed, scrolling down adds a black background and scrolling up slides the header to top -55px, hiding it; both movements ride the same 300ms all-property transition on the header. At the very top the header returns to transparent and top 0.

## §4 Filter pill bar

A fixed bar at bottom 16px, left aligned to the page gutter, z-index 20, holding six filter pills in one row: All, Creative Direction, Campaign, Digital, Publication, Packaging. Each pill matches the navigation chip exactly: inline-block, padding 2px 14px, radius 30px, background rgba(235, 235, 235, 0.1), backdrop blur 15px, margin-right -3px, transition all 200ms. The first pill has margin-left -14px. The active pill and any hovered pill use background #C3C7D0. Because the bar is fixed, it floats over the tile grid as the visitor scrolls, and the blur keeps labels readable over moving media.

Selecting a pill filters the grid to tiles in that category and marks the pill active; selecting All restores all 55 tiles. Filtering is instant, with no fade or slide on tiles, matching the source behaviour where the category change is a plain show and hide. The bar never wraps; on a 390px viewport the six pills shrink to 14px text and the row scrolls horizontally inside its own container with the scrollbar hidden, keeping the bar height at 28px.

## §5 Project tile grid

The main content is one long grid of 55 project tiles in a fluid container with 40px side padding on desktop and 20px at 767px and below. Tiles flow in rows of two at 992px and wider, each tile spanning half the container with a 24px gutter, and one per row below 576px. At the measured 1920px by 1000px viewport the full page is 18176px tall, which tells you how dominant the grid is: roughly eighteen viewport heights of tiles. Grid bottom padding is 180px desktop, 90px on small screens, so the last row clears the fixed filter bar.

Each tile is a link wrapping a media box and a title. The media box is position relative, padding-bottom 63 percent, border-radius 5px, margin-bottom 10px, overflow hidden. Inside it, either a still placeholder or a looping muted film placeholder sits absolute at width 100 percent, height 100 percent, object-fit cover. Ten of the 55 tiles are film tiles, autoplaying, muted, inline, and looping; the other 45 are stills. Lazy media starts at opacity 0 and, once loaded, transitions opacity to 1 over 500ms linear with a 200ms delay. The title under each tile is 16px to 20px fluid text in #000000, one line, no underline, with the category as a second muted line in #A2A2A2 at 14px only when a filter other than All is active.

Tile titles are fictional and varied, mixing hospitality, publishing, food, fashion, and cultural work. Use these 55 in order: Lantern Quay Hotel, Paper Meadow Press, Velvet Anchor Bakery, North Field Tailoring, The Glass Orchard, Marigold Radio, Copperline Coffee, Fernway Botanics, Atlas Reading Room, Juniper Film Festival, Hollow Creek Winery, The Sunday Ledger, Pebble and Post, Aurora Swim Club, The Cartographers Ball, Mabels Pantry, Stonefruit Ceramics, The Night Market, Harborlight Theatre, Willow and Wren, The Apricot Society, Fieldnotes Magazine, Basalt Skincare, The Linen Exchange, Cinder Path Cycles, Golden Hour Records, The Salt Library, Meadowlark Hotels, Inkwell Stationery, The Fig Tree Deli, Parcel and Pine, The Winter Biennale, Solace Spa Retreat, The Amber Room, Driftwood Furniture, Honeycomb Apiary, The Paper Garden, Northlight Publishing, Velvetine Chocolates, The Observatory Bar, Fern Gully Retreat, The Marble Index, Poppyseed Bakery, The Quiet Gallery, Larkspur Cosmetics, The Tidal Pool, Ember and Oak, The Ribbon Archive, Coastline Ferries, The Velvet Staircase, Almond Grove Farm, The Print Room, Saffron Table, The Ivory Tower Hotel, and Wrenfield Sporting Club. Assign each tile one of the five filter categories so every category holds between 8 and 14 tiles.

Hovering a tile does nothing in the source beyond the link cursor: no zoom, no overlay, no title slide. Keep it that way. The stillness of the tiles against the floating blurred pills is the character of the page.

## §6 Footer

The footer is transparent, padding-bottom 14px, and deliberately spare after the long grid. A closing block with padding-top 160px holds a short invitation in 16px #000000 text, for example Tell us what you are making, and a contact link styled with a 2px solid #000000 bottom border, inline-block, centred text, transition 300ms. Inside that link an arrow glyph starts at font-size 0 and, on hover, becomes inline-block at 16px with padding-right 12px, transition all 500ms, so the arrow grows into the line and pushes the label right. The link itself keeps border and colour #000000 in both states.

Below that, footer columns with padding 60px 0 hold the studio name at 16px bold, a postal address in two lines, the address hello@slateharbour.example as a mail link mid-sentence, and the same Studio, Contact, Store links as the header. The footer bottom strip is 14px text, padding 20px 0, centred, holding a copyright line with the year written in words if a year is needed, for example Copyright two thousand and twenty-six Slateharbour Studio. A scroll-to-top button 40px by 40px sits fixed at bottom 20px, right 20px on small screens, transition all 400ms ease, appearing only after the visitor has scrolled past one viewport height.

## §7 Buttons, links, and states

The generic button style, used for any call to action you add, is transition all 200ms ease, radius 30px, padding 2px 14px, background rgba(235, 235, 235, 0.1), blur 15px, hover background #C3C7D0. A button underline pseudo-element, where used, transitions all 300ms. Pagination and sharing links, if present, transition all 200ms ease. The search toggle in the header, if you include search, transitions all 100ms ease on the container and all 200ms ease on the toggle itself; the reference page keeps search collapsed and unused, so omitting search entirely is acceptable and must be noted in the build summary.

Focus states mirror hover states plus the 2px #000000 outline offset 2px. Active filter pill and current navigation chip share the #C3C7D0 fill. Disabled elements, if any, use #A2A2A2 text and no transition.

## §8A Motion Table

Capture disclosure. Motion was captured with the browser Animation domain at a 1920px by 1000px viewport plus a 390px by 844px mobile pass, with scroll steps of 900px and hover passes over the header chips and first tiles. The standard load, domcontentloaded, and commit variants all timed out or rendered a zero-height body because the splash holds the content display none and the page carries eleven autoplaying films. The successful variant served the fetched same-origin document, stylesheet, grid stylesheet, library script, and theme script bytes locally, blocked media, image, font, and tracker requests, preset the session flag so the splash was skipped as it is for a returning visitor, and aborted unrelated plugin scripts. That variant produced 10 genuine animation events, all of them the header chip background-color transition at 200ms ease, delay 0ms, firing on hover in and hover out. No consent, loader, spinner, player, skeleton, challenge, or shimmer artefacts appeared, so nothing was excluded. Rows below label each value by source: CDP-rendered first, then CSS-measured, then JS-literal. Where rendered and declared values agree, that agreement is stated.

| Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|
| Hover in and out on header chip | Navigation chip background-color | rgba(235, 235, 235, 0.1) to #C3C7D0 and back | 200ms, delay 0ms, no stagger | ease, rendered and declared identical | None; header sticky at top 0 | Plain CSS transition; no library needed | Instant fill change, no transition | CDP-rendered, 10 events |
| Hover in and out on filter pill | Filter pill background-color | rgba(235, 235, 235, 0.1) to #C3C7D0 and back | 200ms, delay 0ms, no stagger | ease implied by all-property shorthand | Bar fixed at bottom 16px while grid scrolls beneath | Plain CSS transition | Instant fill change | CSS-measured |
| First visit, film ends or click on film | Splash overlay opacity, then removal | Opacity 1 to 0, then display none | 1000ms, delay 0ms | Swing default of the fade helper | Scroll locked until dismissal completes | jQuery fadeOut in the source; free alternative is a CSS opacity transition plus a transitionend listener | No splash at all | JS-literal |
| Splash dismissal completes | Header, content, footer opacity | Opacity 0 to 1 | 500ms, delay 0ms | Swing default | Scroll unlocks at fade start | jQuery fadeIn in the source; free alternative is a CSS opacity transition | Content visible immediately | JS-literal |
| Lazy tile media finishes loading | Tile image or film opacity | Opacity 0 to 1 | 500ms, delay 200ms | linear | Fires as tiles enter the viewport during scroll | CSS transition on the loaded class; free alternative is an IntersectionObserver adding the class | Media visible at once | CSS-measured |
| Scroll down past header, then up | Header top and background | Top 0 to -55px hidden; transparent to #000000 | 300ms, delay 0ms | ease implied by shorthand | Driven by scroll direction | CSS transition on header; free alternative is a scroll listener toggling classes | Header stays visible and transparent | CSS-measured |
| Hover on footer contact link | Arrow glyph font-size and padding-right | Font-size 0 to 16px, padding-right 0 to 12px | 500ms, delay 0ms; link border transition 300ms | ease implied | None | Plain CSS transition | Arrow shown at 16px permanently | CSS-measured |
| Page change begins | Whole page wrapper opacity and transform | Opacity 1 to 0 with a small transform | 200ms, delay 0ms | ease implied | Scroll position resets on the new page | CSS transition on a leaving class; free alternative is no page transition | Instant navigation | CSS-measured |
| Body background state change | Body background | White to a tinted state and back | 200ms, delay 0ms | ease implied | None | Plain CSS transition | Instant change | CSS-measured |
| Scroll-to-top button appears | Button opacity and position | Hidden to visible at bottom 20px, right 20px | 400ms, delay 0ms | ease | Appears after one viewport of scroll | CSS transition plus scroll listener | Button always visible | CSS-measured |

Timing census behind the table: the theme stylesheet carries 39 transition and animation declarations. Durations cluster at 200ms with 27 hits, then 300ms with 6, 400ms with 2, 500ms with 2, 100ms with 2, and a single 1000ms. Easing is ease in 19 declarations and linear in 2, with three one-off cubic-bezier curves reserved for menu mechanics not present on this homepage: cubic-bezier(0.25, 0.25, 0.25, 1.5) on a submenu expand icon at 200ms, cubic-bezier(0.15, 1, 0.3, 1) on a menu toggle at 300ms, and cubic-bezier(0.18, 1, 0.21, 1) on menu social icons at 1000ms. A large library of named keyframes ships in the stylesheet, including bounce, fadeInUp, and flip variants, but the homepage markup uses none of them; do not add entrance animations to tiles. There is no prefers-reduced-motion block in the theme stylesheet, so the reduced-motion column above is a requirement of this specification, not a measured behaviour. Script literals found: splash fadeOut 1000ms, content fadeIn 500ms, archive slideUp and slideDown 300ms on a different page type, and a 500ms animated scroll to an anchor when a hash is present. No stagger, spring, or cubic-bezier array literals exist in the theme script.

## Responsive

Breakpoints measured in the stylesheet: 576px, 768px, 992px, 1200px, and 1500px minimum widths, with matching maximum widths at 575px, 767px, 991px, and 1199px. The mobile pass at 390px by 844px rendered a 15059px tall page, header still 55px, no horizontal overflow, all 55 tiles present. Below 576px the mobile splash variant replaces the desktop one, tiles go one per row, tile media margin-bottom drops to 5px, and grid bottom padding drops to 90px. At 767px and below the container side padding is 20px, the contact chip loses its left margin and gains margin-right -14px, and footer columns centre with margin-bottom 40px. The intro statement hides below 1200px. Navigation chips remain visible at every width; there is no hamburger menu on this homepage. Fluid type follows the calc rule in §1 at every width, reaching its 20px ceiling at a 1600px viewport.

## What does not exist

No hero headline, no hero image, and no call-to-action band above the grid; the splash film and then the tiles are the whole opening. No search field in use, no newsletter form on the homepage, no testimonials, no client logo strip, no services list, no team section, no pricing, and no blog feed. No tile hover zoom, overlay, or caption slide. No entrance animation on tiles, no parallax, no scroll-triggered reveal, no custom cursor, and no page loader beyond the splash film. No dark mode. No cookie banner is part of this specification; do not invent one. The store, cart, and checkout exist elsewhere on the source site and are represented here only by the Store chip and its 0 count badge.

## Build

Build one HTML file with embedded CSS and JavaScript, or three files named index.html, style.css, and main.js. Structure: splash overlay section, header, main containing the tile grid section, fixed filter nav, footer. Generate the 55 tiles from a data array in script or write them as static markup; either way each tile carries a data-category attribute matching one filter pill. Placeholder boxes are divs with the palette fill, a 1px inset outline in rgba(0, 0, 0, 0.12), and a centred 14px label. Film tiles use the same box with a play triangle glyph and the word Film in the label. Implement the splash with session storage exactly as §2 describes, the filter with click handlers that toggle tile display and the active pill, the header hide and show with a scroll direction listener, lazy media fade with an IntersectionObserver that adds the loaded class, and the scroll-to-top button with the same scroll listener. Keep total script under 300 lines. No external requests of any kind: no fonts, no libraries, no trackers, no media files.

## Verify

Check each item and report the result. One: first load shows the splash, click dismisses it with a 1000ms fade, content fades in over 500ms, reload in the same session skips the splash. Two: header is 55px, sticky, transparent at top, black on scroll down, hidden at top -55px on scroll up, all over 300ms. Three: every chip and pill hovers from rgba(235, 235, 235, 0.1) to #C3C7D0 in 200ms ease with 15px backdrop blur. Four: filter bar sits at bottom 16px, stays fixed through the full scroll, each pill filters correctly, All restores 55 tiles. Five: tile media ratio is 63 percent, radius 5px, lazy fade is 500ms linear after 200ms delay, ten film tiles loop. Six: page height at 1920px by 1000px is within ten percent of 18176px and at 390px by 844px within ten percent of 15059px, with no horizontal overflow at either size. Seven: reduced motion removes splash, fades, and transitions. Eight: keyboard focus is visible on every chip, pill, and tile, in visual order. Nine: no external requests in the network panel, no currency symbols, no telephone numbers, and the only address is hello@slateharbour.example never ending a sentence.
