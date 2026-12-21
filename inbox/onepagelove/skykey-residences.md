---
title: Skykey Residences
sourceUrl: https://upstairz.it/en/
siteType: Real Estate & Architecture
author: tole
tags: luxury-apartments, penthouse-listings, property-showcase, minimal-editorial, one-page
---

# Skykey Residences

## Role

You are a front-end developer building a one-page luxury-apartment showcase for Skykey Residences, a fictional private collection of six top-floor apartments across four fictional cities. The page is a fixed-rail editorial scroll, not a conventional stacked page with a top navigation bar. In order it contains: a slim fixed left rail on desktop (small diagonal logo mark at the top, a rotated "LIFT YOUR WAY OF LIVING" label, four city navigation dots, an "INFO" control and a hairline scroll-progress bar at the rail's edge); a near-black slide-in information drawer hidden off the left edge until INFO is pressed, holding a language switcher, a close control, an about statement, and a footer row with logo, email and social links and a copyright line; a full-viewport hero with a two-line headline; six numbered apartment sections, each with a numeric counter, a very large two-line serif title, a data table, an availability pill, a "More info" mail link and a horizontal strip of tall placeholder gallery panels; and a final full-viewport section carrying only an oversized brand wordmark. On mobile the rail is replaced by a fixed top bar (INFO, centred logo mark, language label) and the drawer becomes full-screen, additionally showing a LOCATION list of the four cities above the about statement.

An honesty note that shapes the build: an earlier observation was stuck behind the page's pale loader — a centred diagonal logo mark with four progress dots — on first load and reload. Later rendered captures did load the full page and recorded its motion (see §8A), and the structure, listings and data below were verified against the live page's markup and stylesheets. Build the content settled and fully readable; do not reproduce a loader that traps the page, and do not invent behaviour that was never recorded.

Add nothing beyond this specification: no search, no filters, no map, no booking flow, no mortgage calculator, no account area, no newsletter form, no blog and no second page beyond the language-switcher labels. The only working interactions are opening and closing the information drawer, the four city dots scrolling to their city sections, and inert mail and social links. There is no form and nothing that can be submitted.

## Goal

One self-contained page that feels pale, spacious and quietly expensive: a white ground, black and grey text, one turquoise accent used sparingly, a near-black drawer as the single dark counterweight, and a great deal of empty space around very large type. Labels, the hero headline, the about statement and all data use a clean geometric sans-serif; the six listing titles and the closing wordmark use an elegant display serif at oversized scale. The listings read like catalogue entries — numbered, data-led, with tall gallery imagery running off the right edge — rather than sales cards. Motion is quiet and measured: drawer and slow panel transitions at 1200 ms, panel settles at 500 ms, border-colour eases at 300 ms and mid-speed shifts at about 667 ms, detailed in §8A. Where a duration is not recorded, do not invent one. Photography is represented by labelled placeholder panels, never by embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional brand, cities, property names and copy written in this prompt. Do not substitute real names, real listings or real contact details anywhere. Listing figures, availability and amenity lists follow the inventory below exactly.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills.
- Type is described by character only. Do not name or load any proprietary font; use a generic clean geometric sans-serif stack for labels, headline, about copy and data, and a generic display serif stack for listing titles and the closing wordmark.
- Motion must follow §8A, whose timings are confirmed by rendered capture in both viewports and by measured stylesheet transitions. Anything not listed is not recorded and must rest settled — no invented fades, slides, parallax or reveals.
- Respect reduced-motion preferences: when reduced motion is requested, show everything settled and fully opaque at once, with no transitions at all; the drawer still opens and closes instantly.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@skykey-residences.example and each listing's enquiry address is stay@skykey-residences.example, with a subject naming that listing.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: tall photograph of a penthouse terrace above the harbour at dusk".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The drawer is the only hidden content, and it is opened by the labelled INFO control. Listing data is always visible; do not build expanding accordions.
- Keep listing figures and availability wording consistent everywhere they repeat, including the condensed mobile data lines.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #fff: the page ground, drawer text and placeholder panel grounds.
- Near-black #080808: the information drawer ground.
- Pale grey #dadada: the about statement on the drawer, hairline dividers, placeholder panel fills and inactive navigation-dot outlines.
- Mid grey #808080: secondary text, data labels, captions, inactive language label and quiet footer text.
- Black #000: the diagonal logo mark, headline, listing titles and primary text.
- Turquoise #00bad8: the single accent — the full stop after each hero headline line, the active city dot, the scroll-progress hairline and one filled loader dot. A dot of colour, not a theme.
- Green #5cd938: the small dot inside the AVAILABLE pill only. The NOT AVAILABLE pill uses a mid-grey dot in this build so the palette stays at seven values.

No other colours appear: no gold, no navy, no warm beige. The luxury signal comes from space, scale and restraint, with the near-black drawer as the one dramatic surface.

Typography by character: labels, controls, the hero headline, the about statement and all data use a clean geometric sans-serif — even stroke, open apertures, neutral tone — with small labels often set in letterspaced capitals at roughly 9–11 px. The hero headline sits at about 34 px with 39 px line height on mobile and about 60 px with 68 px line height on desktop, tight letter spacing. The about statement is large sans, about 34 px on mobile and 40 px on desktop, in pale grey on the near-black drawer. Listing titles use an elegant display serif with fine hairlines and high contrast, set very large — scaling with viewport width up to roughly 190 px with about 160 px line height on desktop, about 60 px on mobile — across two lines, with old-style numerals in the unit numbers. Data text is small sans, about 14 px on mobile and 12 px on desktop, labels in mid grey and values in black. Numerals in areas, floors and room counts are tabular so the data columns align.

Layout character: on desktop a fixed 150 px left rail stays in place while the content column scrolls beside it; each listing section is a full viewport tall, its title and data table on the left and its gallery strip beginning around 80% of the width and running off the right edge. On mobile everything stacks in one column under the fixed top bar. Favour calm, regular spacing over decoration.

## Loader mark (observed, not a trap)

The loader seen rendered was a full-screen pale screen with a black diagonal logo mark centred — a few bold diagonal bars suggesting a rising stair or a key turned at an angle, with a small turquoise detail — and four small outline progress dots, one filled turquoise. In this build, do not trap the visitor behind that screen. The mark appears settled as the brand device in the rail and mobile top bar at modest size (about 62 × 30 px); if any introductory state is built at all, it must clear immediately and leave all content readable with scripting disabled. The safer reading, and the one this specification asks for, is no loader overlay at all. The measured 1200 ms stylesheet transition on the mark is recorded in §8A for completeness, but rendered capture recorded no animation events, so the mark rests still.

## Fixed rail and information drawer (desktop)

The desktop rail is fixed at the left edge, about 150 px wide and full height, white ground, content spaced between top and bottom with generous vertical padding. From top to bottom: the diagonal logo mark; the rotated label "LIFT YOUR WAY OF LIVING" in small letterspaced capitals; the four city navigation dots — 8 px circles with a pale grey outline, the active city's dot filled turquoise, each an anchor scrolling to the first section of its city; and the "INFO" control in small letterspaced capitals. A 1 px turquoise scroll-progress hairline runs down the rail's right edge, filling as the page scrolls. The rail never scrolls away and carries no other links.

Pressing INFO slides the near-black drawer in from the left over the content, leaving the rail visible at its right edge; the content column shifts right as it opens (timing in §8A). Inside the drawer, with large padding: at the top, a pill-shaped language switcher holding "ITA" and "ENG" labels — the active language in pale grey, the other in mid grey, both inert — and a close control of two crossing hairlines at the opposite corner. In the middle, a small letterspaced "ABOUT" label above the statement in large pale-grey sans: "Skykey Residences is your direct access to the top floors, your key to a quieter, higher way of living. Discover how far up we can take you." At the bottom, a footer row: the brand wordmark in white, then quiet links "Email" (hello@skykey-residences.example) and "Instagram" (an .example address), then "@ 2026" and "All rights reserved" in mid grey. Closing returns the drawer off-canvas and the content to rest. The drawer contains nothing else: no menu of pages, no form, no search.

## Mobile top bar and drawer

On narrow screens the rail disappears and a fixed top bar appears instead, about 104 px tall with a soft backdrop blur: "INFO" at one side, the logo mark centred, and the "ITA" language label at the other side. The drawer becomes full-screen. Its contents gain one block above the about statement: a small "LOCATION" label and the four fictional city names as a wrapping list of large pale-grey links — "Aurelia Bay", "Porto Vela", "San Merano", "Castel Lume" — each anchoring to that city's first section and closing the drawer. Below that, the label reads "LIFT YOUR WAY OF LIVING" above the same about statement, and the footer row keeps the wordmark, Email and Instagram links. The copyright line moves to the closing section on mobile (see Footer).

## Hero

The first content section is a full viewport tall, content vertically centred in the column beside the rail. It holds only the two-line headline in the geometric sans, black, tight leading, each line ending in a turquoise full stop:

"Others dream of the top floor.
You hold its keys."

No supporting paragraph, button, badge or image accompanies it; the headline stands alone with large empty space around it, and the first listing begins below. A clipped oversized logo-mark graphic may sit between hero and first listing as a quiet brand divider, settled and still.

## The six listings

Six numbered catalogue sections in a fixed order — two in Aurelia Bay, one in Porto Vela, two in San Merano, one in Castel Lume. Each section contains, in order: a numeric counter in small sans ("1 / 6" through "6 / 6", the slash a thin diagonal); the property name as a two-line display-serif title; on desktop a data table of three columns, on mobile the same data as condensed stacked lines; an availability pill — a hairline-outlined rounded label with a small dot and "AVAILABLE" (green dot) or "NOT AVAILABLE" (mid-grey dot) in tiny letterspaced capitals; a "More info" mail link to stay@skykey-residences.example with a subject naming the listing; and the gallery strip.

Desktop data-table row order is identical for all six: row one — Asset type, Floor, availability pill; row two — Location, Rooms; row three — Total area, Bathrooms; row four — Amenities (wide value), "More info" link. Labels are mid-grey small sans with a colon; values are black. The mobile condensed lines repeat the same fields as single lines ("Asset type: apartment", "Location: …", "Floor: …", "Rooms: …", "Bathrooms: …", "Total area: …", "Amenities: …") with the pill above them and "More info" below.

Gallery strips are horizontal rows of tall placeholder panels — about 65 vh tall on desktop, beginning near the right edge of the section and extending beyond it with even gaps, so the strip reads as continuing off-screen; on mobile the strip sits below the data, full-width panels stacked or scrolling sideways without arrows, thumbnails, counters or autoplay. Panel counts differ per listing as inventoried below. Each panel is pale grey with a mid-grey label naming the photograph that belongs there; vary labels across living spaces, terraces, kitchens, bedrooms, bathrooms and views. No carousel controls are specified and no swipe or drag behaviour was recorded; panels rest still.

The six fictional listings, exactly as written — every one is an apartment; note the paired pattern of the first two and the middle two, which share a building and specification:

1. **1 / 6 — Meridian / 3302.** AVAILABLE. Asset type: apartment. Floor: 33. Location: Aurelia Bay. Rooms: 2. Total area: 170 m². Bathrooms: 3. Amenities: parking, gym, 2 pools, tennis court, restaurant, concierge, security 24/24. Gallery: 11 placeholder panels.
2. **2 / 6 — Meridian / 3905.** AVAILABLE. Asset type: apartment. Floor: 39. Location: Aurelia Bay. Rooms: 2. Total area: 170 m². Bathrooms: 3. Amenities: parking, gym, 2 pools, tennis court, restaurant, concierge, security 24/24. Gallery: 9 placeholder panels.
3. **3 / 6 — Piazza / Alta.** AVAILABLE. Asset type: apartment. Floor: 3. Location: Porto Vela. Rooms: 2. Total area: 140 m². Bathrooms: 2. Amenities: — (an em dash, none listed). Gallery: 11 placeholder panels.
4. **4 / 6 — Torre / Serena 15A.** NOT AVAILABLE. Asset type: apartment. Floor: 15. Location: San Merano. Rooms: 2. Total area: 152 m² + 60 m² terraces. Bathrooms: 2. Amenities: parking, gym, concierge, security 24/24. Gallery: 10 placeholder panels.
5. **5 / 6 — Torre / Serena 15B.** NOT AVAILABLE. Asset type: apartment. Floor: 15. Location: San Merano. Rooms: 2. Total area: 152 m² + 60 m² terraces. Bathrooms: 2. Amenities: parking, gym, concierge, security 24/24. Gallery: 8 placeholder panels.
6. **6 / 6 — Casa / Brisa.** NOT AVAILABLE. Asset type: apartment. Floor: 5. Location: Castel Lume. Rooms: 3. Total area: 196 m² + 113 m² terraces. Bathrooms: 3. Amenities: parking, gym, security 24/24, pool, whole-home audio system. Gallery: 10 placeholder panels.

Availability is part of the data: entries 1, 2 and 3 are AVAILABLE; entries 4, 5 and 6 are NOT AVAILABLE. Do not add prices anywhere — no asking price, no price per square metre, no "price on request" badge beyond the quiet "More info" mail link. Do not add agent names, viewing times, open-house dates or descriptive marketing paragraphs; the data table is the whole description.

## Footer

The closing section is a full viewport tall and holds one dominant element: the brand wordmark "SKYKEY" set extremely large in black, spanning most of the content column, as a closing graphic rather than a link, with its small turquoise detail. On desktop nothing else appears in this section — the copyright line lives in the drawer footer. On mobile, beneath the wordmark, a centred quiet block repeats the Email and Instagram links, "@ 2026" and "All rights reserved". No link columns, no newsletter field, no legal-page links.

## §8A Motion Table

Motion is specified exactly where it was measured, and honestly marked not recorded where it was not. An earlier observation never got past the loader, but rendered captures at desktop 1440 × 900 and mobile 390 × 844 later loaded the full page (about 7846 px tall on desktop, 29402 px on mobile) and recorded hundreds of started transitions in both viewports. The dominant rendered families were transform and opacity settles at 500 ms, border-colour eases at 300 ms, and slower transform and opacity transitions at 1200 ms and about 667 ms. Measured stylesheet transitions agree: 1200 ms with cubic-bezier(0.4, 0, 0.12, 1) on the drawer and logo mark, 500 ms ease-out on rising text lines and data cells, 300 ms ease on navigation dots and controls. Rows below state only what those rendered events and the measured stylesheet support; anything unmapped rests settled.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Drawer slides in, content shifts | Pressing INFO, and close control | Near-black drawer and content column | 1200 ms | 0 ms | cubic-bezier(0.4, 0, 0.12, 1) | Stylesheet-measured on the drawer; rendered capture started 1200 ms transform and opacity transitions in both viewports. Drawer travels from off the left edge to rest beside the rail; reverse on close. |
| 2 | Listing and section panels settle | Scrolling into view | Listing titles, data cells and section blocks | 500 ms | small stagger, exact steps not recorded | ease-out for rising text lines; otherwise not recorded | Rendered capture started transform and opacity transitions at 500 ms repeatedly in both viewports; stylesheet measures 500 ms ease-out on text-line rises and data cells. Panels rise a short distance into place and rest fully opaque; never leave content hidden waiting for a reveal. |
| 3 | Control and dot border-colour ease | Hover, focus and active-city change | City navigation dots, links and controls | 300 ms | 0 ms | ease | Rendered capture started border-colour transitions at 300 ms across many elements on desktop; stylesheet measures 300 ms ease on the dots. A plain colour change; nothing scales or lifts. |
| 4 | Mid-speed panel shifts | Scrolling into view | Listing and gallery panels | about 667 ms | 0 ms | not recorded | Rendered capture started transform transitions of about 667 ms repeatedly in both viewports. Apply as a plain panel settle or rest static; invent no other timing. |
| 5 | Loader logo bars draw in, shift and fade | Page load, class change | Diagonal logo mark centred on the pale loader screen | 1200 ms | not recorded | cubic-bezier(0.4, 0, 0.12, 1) | Stylesheet-measured transition on the loader logo and its shape parts. Build the mark settled and still in the rail; do not loop it and do not trap the page behind it. |
| 6 | Progress dots indicate loading state | Automatic, during load | Four small outline dots, one filled turquoise | not recorded | not recorded | not recorded | Observed only as a static progress indication. No pulsing, filling or stepping sequence is recorded; omit or show static. |
| 7 | Gallery strip behaviour | Scroll, swipe or click | Tall gallery panels in each listing | not recorded | not recorded | not recorded | No carousel, autoplay, drag or swipe behaviour was recorded. Placeholder panels rest still with no arrows or counters. |
| 8 | Scroll-progress hairline | Scroll | 1 px turquoise bar at the rail edge | not recorded | not recorded | not recorded | The bar's fill follows scroll position; no timing was recorded. Update it directly with scroll or omit the fill animation. |
| 9 | City dot navigation | Clicking a city dot or drawer city link | Page scroll to that city's first section | not recorded | not recorded | not recorded | Anchor destinations exist for the four cities; smooth-scroll timing was not recorded. A plain jump is acceptable. |

No other motion exists in this specification. There is no parallax, no marquee, no counting-up numbers, no accordion animation, no page-transition effect and no scroll-jacking. Anything not listed above rests in its final state from the moment the page loads, and under reduced-motion preferences every transition above must settle at once.

## Responsive

Responsive behaviour is partly verified: rendered capture loaded the full page at 1440 × 900 (about 7846 px tall) and 390 × 844 (about 29402 px tall), and the stylesheet switches at a tablet step (about 641 px) with further large-screen steps, but layout was not screenshot-inspected at intermediate widths, so only the two ends are specified.

At wide widths: the fixed 150 px rail with logo, rotated label, four dots, INFO and progress hairline; the drawer slides over the content leaving the rail visible; hero and each listing section are a full viewport tall; listing titles are oversized serif across two lines; data sits in the three-column table; gallery strips are about 65 vh tall, beginning near 80% of the width and running off the right edge; the closing wordmark spans the column.

At narrow widths: the fixed top bar (INFO, centred mark, ITA) replaces the rail; the drawer is full-screen and gains the LOCATION city list; the hero headline steps down to about 34 px; each listing stacks — counter, serif title at about 60 px, availability pill, condensed data lines, "More info", then gallery panels full-width below; the closing section adds the centred Email, Instagram and copyright block. Nothing scrolls horizontally except the intentional gallery strips, tap targets stay comfortably large, and data labels never collide with their values. The build may choose its own breakpoint values as long as no width breaks, overlaps or clips content, and no intermediate behaviour is claimed as verified.

## What does not exist

- No loader overlay that traps or delays the content; the diagonal mark appears settled as a brand device only.
- No consent or cookie banner of any kind, and no popup, modal, toast or newsletter prompt. The information drawer is the only overlay, opened by INFO.
- No top navigation bar on desktop, no hamburger menu, no page menu inside the drawer.
- No search, filters, map, mortgage calculator, booking or viewing-scheduler interface.
- No prices, agent names, open-house dates, availability calendar or marketing paragraphs per listing.
- No working form, file input or submit button; every control except the drawer toggle and city anchors is an inert placeholder link, and the language switcher does not rebuild the page.
- No expanding accordions; listing data is always visible.
- No carousel arrows, thumbnails, counters or autoplay in the gallery strips.
- No embedded video, audio, map or social feed; all imagery is labelled placeholder panels.
- No marquee, parallax, scroll-jacking, counting-up statistics or scroll-triggered text reveals beyond §8A.
- No dark mode for the content column; the page is white-ground at all times, with only the drawer near-black.
- No real brand names, real cities as listing locations, real property names or real contact details anywhere; every name and address is the fictional one given in this prompt, and every address ends in .example.

## Build

Build one self-contained page with embedded styles and minimal script only for the drawer toggle, active city dot and progress hairline; with scripting disabled the content column, hero, listings and closing wordmark must still read correctly, and the drawer content must remain reachable or gracefully absent without hiding listing data. Load no external fonts, images, scripts or stylesheets. Use a generic clean geometric sans-serif stack for labels, headline, about copy and data, and a generic display serif stack for listing titles and the closing wordmark. Use only the seven measured hex values; never write any other colour as hex. Render every photograph area as a labelled placeholder panel in pale grey with a mid-grey label, and draw the diagonal logo mark with plain rotated bars in black with one turquoise detail. Keep all copy, listing figures, availability wording, panel counts and addresses exactly as written in this prompt. Honour reduced-motion preferences by settling everything immediately. Make sure the page is fully readable with no introductory state of any kind.

## Verify

Check the finished page against this list before calling it done:

- The page opens directly on readable content; no loader overlay traps, covers or delays anything, and the diagonal mark appears settled in the rail or top bar.
- Desktop shows the fixed left rail — logo mark, rotated "LIFT YOUR WAY OF LIVING", four city dots with the active one turquoise, INFO, turquoise progress hairline — and no top bar.
- INFO slides in the near-black drawer (1200 ms) with ITA/ENG pill switcher, close control, ABOUT label, the about statement, and the footer row with wordmark, Email, Instagram, "@ 2026" and "All rights reserved"; closing reverses it.
- Mobile shows the fixed INFO / logo / ITA top bar, and the full-screen drawer adds the LOCATION list of Aurelia Bay, Porto Vela, San Merano and Castel Lume above the statement.
- The hero is a full viewport with only the two-line sans headline "Others dream of the top floor. / You hold its keys.", each line ending in a turquoise full stop.
- Six listing sections appear in order with counters 1/6 to 6/6, the exact two-line serif titles, data, amenity lists, gallery panel counts (11, 9, 11, 10, 8, 10) and availability — 1, 2, 3 AVAILABLE with a green dot, 4, 5, 6 NOT AVAILABLE — each with a "More info" link to stay@skykey-residences.example and no prices anywhere.
- Desktop data uses the three-column table in the specified row order; mobile uses the condensed stacked lines with identical figures.
- The closing section shows only the oversized SKYKEY wordmark on desktop, plus the centred Email, Instagram and copyright block on mobile.
- Motion matches §8A exactly: 1200 ms drawer, 500 ms panel settles, 300 ms border-colour eases, about 667 ms mid-speed shifts; the loader mark does not loop; there is no parallax, marquee or carousel motion.
- At wide and narrow widths the layout behaves as described with no horizontal scrolling except the gallery strips, and no overlap or clipped text.
- No banner, popup, chat widget, form, embedded media or external request exists anywhere on the page, and every address ends in .example.
