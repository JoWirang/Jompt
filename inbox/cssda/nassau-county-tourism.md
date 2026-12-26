---
title: Saltmeadow Shores — A Coastal County Visitor Guide
sourceUrl: https://nassaucountytourism.com/
siteType: Travel & Hotels
author: agot
tags: tourism, coastal-county, mega-menu, map, card-carousel
---

# Saltmeadow Shores — A Coastal County Visitor Guide

## Role

You are a senior front-end engineer building a single-page visitor guide for Saltmeadow Shores, a fictional coastal county tourism office. You work from measured values only: timings, easings, colours, and sizes come from rendered CDP animation capture, served style sheets, and served script configuration, labelled by source in trust order — CDP first, then CSS, then JS literals. Loading skeletons and autofill artefacts seen during capture are explicitly excluded from the genuine motion count and must not be recreated as features. States that need a click, such as opening search or the mobile menu, are specified from CSS and JS measurement and labelled untriggered.

## Goal

Recreate the reference page structure under a fully fictional destination: a white overlay header with a wide mega menu, a full-height hero with a large place headline and search, an explore introduction, a see-and-do card carousel, a seasonal celebration banner, an autumn feature, an interactive map section with category markers, a what-to-do grid, an embedded trip-planner widget whose cards and buttons fade in with a measured stagger, a weather strip, a newsletter form, a rich footer, and a circular back-to-top button. Every place, attraction, event, and business name is invented; imagery is labelled placeholders; the map is a stylised placeholder panel with plotted markers rather than a real map service.

## Rules

- Fictionalise everything: county, towns, beaches, venues, events, and partners are invented. No real place, person, organisation, or product name appears anywhere.
- Use the exact measured timings: the one-hundred-fifty-millisecond button transition, the two-hundred-millisecond menu and back-to-top fades, the three-hundred-millisecond staggered card entrances, and the two-hundred-fifty-millisecond carousel speed.
- No video element and no moving-image file exists in the served markup; the hero is a still placeholder panel with an overlay. Do not add a video hero.
- The embedded planner widget in the reference renders its own cards and buttons; recreate that behaviour as a self-contained section with the same entrance stagger, not as a third-party embed.
- Respect reduced motion: the reference contains one reduced-motion block, and the replica extends that courtesy to every entrance and carousel.
- Contact details use a reserved example domain and are never the final token of a sentence, for example write to visits@saltmeadow.example for group enquiries and accessibility information.
- Prices, fees, and budgets are written in words, never with currency symbols or currency codes.
- Honesty caveat: no live browser was available for manual operation during capture. Evidence comes from raw fetch, style and script dissection, and headless CDP rendered capture with load, scroll, and hover passes at desktop and at three hundred ninety by eight hundred forty-four. Click-only states are labelled untriggered.

# Replica Specification

## §1 Palette and type

Palette, measured from served CSS, most frequent first:

- Deep harbour navy `#14074f` — headings, header text, footer ground, primary buttons on light.
- Coral red `#ff523b` — primary accent, call-to-action fills, active menu states, map marker highlight.
- Marigold `#fab71d` — secondary accent, category chips, rating stars, seasonal banner.
- Lagoon teal `#00d6a3` — category colour for outdoor and nature listings.
- Ink grey `#3c3c3c` — body text.
- White `#ffffff` — header ground, cards, text on navy and coral.
- Supporting navy `#2c2061`, ocean blue `#066aab`, alert red `#d63637`, hairlines `#dddddd` and `#eeeeee`, pale ground `#f4f4f4`.
- Category colours repeat across chips and markers: teal for outdoors, marigold for family and events, coral for food and nightlife, navy for history and culture. Keep the mapping consistent between the grid, the carousel, and the map.

Type, measured from served CSS:

- Body family: a humanist sans in the style of Open Sans, sixteen pixels base, one point seven line height in menu contexts.
- Display family: a heavy grotesque in the style of Mont for headings and the hero place name, with a casual script face reserved for one seasonal word in the celebration banner.
- The hero headline renders at forty-three pixels in the three-hundred-ninety-pixel mobile capture and scales up through the one-hundred and one-hundred-thirty pixel display sizes found in the style sheet on wide screens. Section headings sit near twenty-eight to thirty-six pixels; card titles near twenty to twenty-two; meta labels twelve to fourteen; button text fifteen to sixteen with slight letter spacing.
- Buttons use a shared theme-button style: inline block, centred text, variable padding, radius, and border, transitioning all properties over one hundred fifty milliseconds with ease.

## §2 Header and mega menu

The header overlays the hero in its white style, then becomes a sticky bar with a drop shadow once the visitor scrolls; the background and background-position transition over three hundred milliseconds with ease, confirmed in rendered capture. Left: the Saltmeadow Shores wordmark with a wave glyph. Centre: primary navigation items — Stay, Eat and Drink, Things to Do, Events, Plan — each opening a mega menu panel with up to six columns of links grouped under small headings, fifty-eight menu links in total across the reference structure; invent a comparable set. The submenu panel rests invisible with pointer events off and fades opacity and visibility over two hundred milliseconds with ease-in on hover or focus, an event confirmed in capture. Right: a search icon button opening a full-width search overlay, and a coral Plan your visit button. A weather mini-strip in the header shows an invented temperature and condition icon. Below the nine-hundred-fifty-nine-pixel breakpoint the navigation collapses to a burger opening a slide-in panel at the measured mobile-menu speed of three hundred milliseconds, with expandable submenus whose chevron rotates over three hundred milliseconds.

## §3 Hero

The hero row is full viewport height, vertically centred, with a still placeholder image of a fictional shoreline under a navy overlay. The place headline is the largest type on the page, followed by one line of invitation copy and a search field with a coral submit button and quick-link chips for beaches, trails, and family days. The search input carries a soft glowing pulse once the planner section loads, specified in the motion table; keep the hero search itself calm. A scroll cue at the bottom centre bounces gently or, under reduced motion, sits still. No video plays behind the headline.

## §4 Explore introduction

A centred introduction section pairs a large heading about there being more to explore with two short paragraphs and three statistics in words and numerals: miles of shoreline, public beaches, and annual events, all invented. Category tiles for the four colour families sit below, each tile a labelled placeholder image with a coloured chip and a count of invented listings. Tiles lift slightly on hover with the image zoom described in the motion table.

## §5 See-and-do carousel

A carousel of attraction cards shows four items on wide screens, stepping down through the responsive settings to one item on phones, with fifteen-pixel margins, looping, arrow navigation styled as theme buttons, no dots, autoplay off, and a slide speed of two hundred fifty milliseconds from the served configuration. Each card has a placeholder image, a category chip in its family colour, a title, a one-line description, and a distance label written in words. Cards also appear in the planner widget with the staggered fade specified below; the carousel itself moves as a track.

## §6 Celebration and seasonal banners

Two full-width feature banners follow. The first marks a fictional harbour anniversary season with script accent type, marigold ground, a short programme list, and a navy button. The second promotes an autumn visit with a placeholder image of invented marshland, coral accents, and three linked highlights. Both banners use the appear animation measured in CSS for their inner content: scaling from zero point five and opacity zero point one to full size and opacity over seven hundred milliseconds with a spring-like cubic-bezier. Trigger it once when each banner enters the viewport.

## §7 Map your journey

The map section pairs a heading and category filter buttons with a large stylised placeholder map panel: a soft cream landmass shape, a teal water edge, roads as hairlines, and plotted markers for invented locations grouped by the four colour families. Selecting a category shows only its markers; selecting a marker opens a small card with the invented name, category chip, and a directions link written as plain text. The reference loads a real mapping library with a marker list and a show-by-category function; the replica keeps the interaction but draws its own panel so no external service, key, or real geography is involved. Markers drop in with a short fade when their category is chosen.

## §8 What to do grid and trip planner

A grid of listing cards with term chips repeats the category system: each card shows a placeholder image with a five-hundred-millisecond hover zoom, a chip, a title, and meta text. Below it, the trip-planner section recreates the embedded widget behaviour: a heading, a prompt input with a glowing outline pulse, a row of suggestion buttons, and a set of itinerary cards. On load, cards fade in over three hundred milliseconds with delays stepping by fifty milliseconds from zero to four hundred; suggestion buttons fade in over three hundred milliseconds with delays stepping by one hundred milliseconds from zero to five hundred; a small sparkle glyph pulses for seven hundred milliseconds after a seven-hundred-millisecond delay; and the input glow pulses for fourteen hundred milliseconds after the same delay. All of these were confirmed as genuine rendered events. Submitting the prompt in the replica filters the invented itinerary cards locally and announces the result politely; it never calls a network service.

## §8A Motion Table

Sources are labelled CDP for rendered capture, CSS for style-sheet measurement, and JS for script configuration. Skeleton pulse events and autofill-cancel artefacts from capture are excluded and listed only in the note after the table.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Planner load | Itinerary cards opacity | Zero to one | 300ms, delays 0ms to 400ms, stagger 50ms | linear | Plays when section renders | Embedded widget styles; free alternative is CSS animation with per-card delay custom property | Cards visible immediately | CDP, eighteen events |
| 2 | Planner load | Suggestion buttons opacity | Zero to one | 300ms, delays 0ms to 500ms, stagger 100ms | linear | With planner | Widget styles; free alternative is CSS animation delays | Visible immediately | CDP, six events |
| 3 | Planner load | Sparkle glyph transform and opacity pulse | Rest to bright and back | 700ms, delay 700ms | linear | With planner | Widget styles; free alternative is CSS keyframes | Static glyph | CDP |
| 4 | Planner load | Prompt input glow shadow pulse | Soft to strong and back | 1400ms, delay 700ms | linear | With planner | Widget styles; free alternative is CSS keyframes on box-shadow | Static outline | CDP |
| 5 | Planner load | Planner panel and button accents | Fade and settle | 400ms and 320ms variants, delay 0ms | linear | With planner | Widget styles; free alternative is CSS keyframes | Instant | CDP, several events |
| 6 | Scroll | Sticky header background and position | Transparent overlay style to white shadowed bar | 300ms, delay 0ms | ease | After scrolling past hero | Theme sticky header script; free alternative is a scroll listener toggling a class | Instant class change | CDP |
| 7 | Hover or focus | Mega submenu opacity and visibility | Hidden, pointer events off, to shown | 200ms, delay 0ms | ease-in | None | Mega menu script plus CSS; free alternative is CSS focus-within | Instant show | CDP |
| 8 | Scroll | Back-to-top circular button opacity and visibility | Hidden to shown, fixed bottom right | 200ms, delay 0ms | ease | Appears after deep scroll, hides near top | Theme script; free alternative is a scroll listener | Instant, still keyboard reachable | CDP |
| 9 | Hover | Theme buttons all properties | Rest colours to hover colours | 150ms, delay 0ms | ease | None | CSS transition census: one hundred fifty milliseconds is the dominant timing with sixteen declarations | Instant | CSS |
| 10 | Hover | Listing and tile images transform | Scale one to slight zoom | 500ms via image-hover variable, delay 0ms | ease | None | CSS transition; no library needed | No zoom | CSS, untriggered in capture |
| 11 | Scroll into view | Banner inner content transform and opacity | Scale zero point five, opacity zero point one, to scale one, opacity one | 700ms, delay 0ms | cubic-bezier zero point one seven five, zero point eight eight five, zero point three two, one point two seven five | Once per banner | Page-builder appear class; free alternative is IntersectionObserver plus CSS animation | Content at rest | CSS keyframes |
| 12 | Carousel navigation | Attraction carousel track transform | One group of four to the next, fifteen-pixel margins, loop | 250ms slide speed, autoplay off | ease | None | Owl-style carousel configuration; free alternative is scroll-snap with buttons | Instant jump | JS configuration literal |
| 13 | Click burger | Mobile menu panel transform | Off-canvas to shown | 300ms | ease | Locks body scroll | Slide-in menu script; free alternative is a dialog element | Instant show | JS configuration, untriggered |
| 14 | Click search icon | Search overlay opacity | Hidden to shown, input focused | 200ms | ease-in | Locks body scroll | Theme search overlay script; free alternative is a dialog element | Instant show | CSS, untriggered |
| 15 | Category select | Map markers opacity and drop | Hidden to shown per category | 200ms, stagger 30ms | ease | None | Mapping library in reference; free alternative is inline SVG markers toggled by class | Instant show | JS behaviour measured, untriggered |
| 16 | Loading | Search spinner rotation | Zero to three hundred sixty degrees | 800ms infinite | linear | None | CSS keyframes | Static label | CSS, excluded from genuine count |
| 17 | Hover | Menu links, chips, and footer links colour | Rest to accent | 150ms to 300ms | ease | None | CSS transition | Instant | CSS, with matching CDP colour events at three hundred milliseconds |
| 18 | Form focus | Newsletter and search inputs border and shadow | Rest to focused ring | 150ms | ease | None | CSS transition | Instant ring | CSS |

Capture honesty note: ninety animation events were recorded in the desktop pass. Nine were skeleton placeholder pulses and three were autofill-cancel artefacts; both classes are excluded, leaving seventy-eight genuine events, dominated by the planner stagger, header, menu, and back-to-top behaviours above. Twenty-four linear opacity transitions at two hundred milliseconds came from planner internals and are represented by rows one to five rather than listed individually. The mobile pass at three hundred ninety by eight hundred forty-four rendered the headline at forty-three pixels with no horizontal overflow and a page height near eight thousand pixels.

## §9 Weather, newsletter, and footer

A weather strip shows an invented five-day outlook with condition glyphs and temperatures in words and numerals, styled as small navy cards; it is static placeholder data, refreshed by nobody. The newsletter section pairs a heading with an email field, interest checkboxes, and a coral subscribe button; validation is inline and the success message replaces the form. The footer is navy with the wordmark, a short invented blurb, four link columns mirroring the mega menu groups, partner wordmarks as styled text, social glyphs as inline SVG, accessibility and privacy links, and a contact line pointing to visits@saltmeadow.example for visitor information and group bookings. The circular back-to-top button is fixed at the bottom right with twenty-five-pixel margins, a popover-level stacking order, and a chevron glyph.

## Responsive

Breakpoints measured in CSS cluster at twelve hundred, ten twenty-four, nine fifty-nine, seven sixty-seven, and four seventy-nine pixels. Below ten twenty-four the carousel shows fewer items and the map stacks above its filters; below nine fifty-nine the mega menu gives way to the burger and slide-in panel; below seven sixty-seven the grid becomes two columns, banners stack their text over the image, and the planner buttons wrap; below four seventy-nine everything is one column, the hero headline sits near the captured forty-three pixels, and the search field stacks its button below the input. The three-hundred-ninety-pixel capture showed no horizontal overflow; keep the mega menu and carousel clipped to the viewport at every width.

## What does not exist

- No video element, no moving-image file, and no embedded player in the served markup.
- No booking engine, ticket checkout, or account system; listings link out in the reference and to invented detail anchors in the replica.
- No real map tiles, geolocation prompt, or directions service in the replica.
- No live weather feed; the strip is invented placeholder data.
- No cookie banner in the captured markup.
- No dark-mode toggle; the page is white, navy, and coral by design.
- No skeleton loading screens as a designed feature; those capture events were widget artefacts.

## Build

Build as one static page with semantic landmarks: header with navigation, main sections with labelled headings, footer, and dialog-based search and mobile menu. Use CSS custom properties for the four category colours and the one-hundred-fifty-millisecond button timing. Implement the mega menu with hover and focus-within plus a small script for touch, the carousel with scroll-snap or a lightweight carousel library at the measured two-hundred-fifty-millisecond speed, the planner stagger with CSS animation delays, and the map as inline SVG with toggleable marker groups. All imagery is labelled placeholder panels; partner and attraction names are invented text. Keep the planner fully local with no network calls.

## Verify

- Load the planner section and confirm card delays step by fifty milliseconds and button delays by one hundred, each fading over three hundred milliseconds.
- Scroll and confirm the header gains its white shadowed style over three hundred milliseconds and the back-to-top button fades over two hundred.
- Open each mega menu by hover and by keyboard and confirm the two-hundred-millisecond ease-in fade and full link reachability.
- Advance the carousel and confirm four items, fifteen-pixel margins, looping, and two-hundred-fifty-millisecond movement.
- Select each map category and confirm only its markers show, with the marker card opening on selection.
- Enable reduced motion and confirm entrances, pulses, and carousel movement become instant.
- Check three hundred ninety, seven sixty-eight, ten twenty-four, and fourteen forty pixel widths for overflow, including the captured forty-three-pixel mobile headline.
- Search the finished page for real place names, currency symbols, external embeds, and unlabelled imagery; the count must be zero outside the source reference in the file header.
