---
title: The Gilded Table Atlas
sourceUrl: https://www.laliste.com/
siteType: Editorial & Magazine
author: tole
tags: restaurant guide, ranking, editorial, hospitality, awards
---

# The Gilded Table Atlas

## Role

You are a front-end builder recreating a single long, editorial homepage for a fictional, highly selective guide to restaurants, hotels, and pastry shops. Build one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the menu panels, the rotating announcement line, scroll reveals, the map markers, and the progress indicators. Use no framework, no external fonts, no external images, and no network requests. Every photograph is a labelled placeholder box with a caption describing the intended subject, crop, and mood. Every name, place, score, price, date, and quotation in this specification is invented; use the fictional copy supplied here and do not substitute real establishments, real chefs, real cities presented as ranked entries, or real publications.

The page should feel like a printed annual that learned to move: warm paper, near-black ink, pastel section washes, pill-shaped navigation, rounded cards, oversized serif-leaning display lines mixed with a tight grotesque, tiny mono labels, score numerals treated as jewellery, and a world map rendered as a field of dropping dots. It is dense but calm. Nothing should look like a generic SaaS landing page, a booking engine, or a delivery app.

## Goal

A visitor should understand within one screen that this is an annual, score-based atlas: eight hundred tables, one score out of one hundred, many countries, plus hotels and pastry shops. Scrolling should then walk them through how the score is made, where excellence sits on a map, the newest stories, a set of special awards, a social-style photo strip, and a closing invitation for both celebration nights and ordinary Tuesdays. The primary actions are exploring the ranking, opening the method page, and downloading a companion app; all three are presentational links to fictional destinations ending in `.example`, for example `https://atlas.example/ranking` and `https://atlas.example/app`. A contact address, if shown in the footer, is `editors@atlas.example`.

## Rules

- One page only. Do not build ranking detail pages, place pages, a checkout, a booking flow, accounts, search results, or a working map service.
- No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, or app-install sheet that blocks content. A slim announcement ribbon at the very top is part of the design; a dismissible bottom app pill may appear after scrolling, but it must never cover the footer links and must be closable with a real button.
- Colours come only from the measured palette in §1. Do not introduce additional hex values anywhere, including shadows, borders, gradients, and placeholder boxes; derive tints with opacity over the palette colours instead.
- Type is described by character only. Do not name or load proprietary typefaces. Use system stacks that approximate a tight grotesque for interface text, an elegant high-contrast serif for display italics, and a mono for labels and scores.
- Motion timings come only from §8A. Where §8A says a value was not recorded, either omit that motion or make it instantaneous; never invent a duration or easing.
- Honour `prefers-reduced-motion: reduce` globally: reveals, drops, floats, marquees, tickers, sheens, and dashed-line flow all stop, and content is visible in its final state without scrolling.
- Every interactive element is reachable by keyboard, has a visible focus ring, and exposes its state with `aria-expanded` where it opens a panel. Hover effects must have focus equivalents.
- Placeholder media boxes keep their aspect ratio at every width, carry a short label such as "Placeholder — chef plating under warm light, 4:5", and never collapse to zero height.
- Scores are always shown with one decimal place. Ranks use a numero sign. Prices, where mentioned, are fictional and modest.
- The layout must not scroll horizontally at 390 px or at 1440 px. The marquee and the photo strip are the only elements allowed to overflow their own clipped containers.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Paper canvas: `#f5f2ec` — the page background and the default section ground.
- Ink: `#0d0d0e` — body text, the footer ground, primary buttons, and the announcement ribbon.
- Card white: `#fff` — cards, the floating navigation pill, score chips, and text on ink.
- Gilded ochre: `#b8954f` — rank numerals, hairline rules under headings, map dots, progress fill, and small caps labels on paper.
- Blush deep: `#e48d86` — the pastry section accent, award ribbons, and hover states on warm cards.
- Sage deep: `#98b47c` — the method section accent, map landmass tint at low opacity, and success-like ticks.
- Berry deep: `#d2556e` — the awards accent, the live dot beside the announcement, and the closing call to action.

Pastel section washes are these same colours at roughly 12–25 percent opacity over the paper canvas; do not add new pastel hex values. Borders are ink at about 8 percent opacity. Shadows are ink at 4–15 percent opacity, large and soft, never hard offset blocks. Text on pastel washes stays ink; text on ink stays card white; ochre is never used for paragraph text.

Type character: interface and body text is a tight, neutral grotesque with slightly condensed proportions, regular weight for paragraphs, medium for navigation, semibold for card titles. Display headlines pair that grotesque at large sizes with an elegant serif italic for one or two emphasised words per headline — the italic word is the emotional word, never the whole line. Labels, scores, ranks, dates, and coordinates use a mono face, uppercase for labels with generous letter-spacing. Measured size steps follow a familiar scale: 12, 14, 16, 18, 20, 24, 30, 36, 48, 60, and 72 px equivalents, with the hero headline fluid between about 44 px on a phone and 84 px on a wide desktop. Body copy is 16–18 px with line-height near 1.5. Card titles sit at 20–24 px. Section headlines sit at 36–60 px. Corner radii measured on the reference run from 6 px on small controls through 10, 14, 18, 22, and 26 px on cards, with fully rounded pills for navigation, chips, and buttons.

## §2 Announcement ribbon and floating navigation

At the very top, a slim ink ribbon, about 40 px tall, carries a rotating line of short announcements on the left — "The 2028 Atlas is out", "Eight hundred tables, sixty-one countries", "Pastry selection now live" — cross-fading and sliding vertically on the ticker timing in §8A, with a small berry dot pulsing beside the current line. A soft sheen sweeps the ribbon once shortly after load, and a handful of tiny ochre and blush specks drift upward and fade like rising steam during the first seconds; both effects are decorative, `aria-hidden`, and absent under reduced motion. On the right of the ribbon, a quiet text link reads "Download the app".

Below the ribbon, navigation floats as a white pill bar, roughly 56 px tall, inset from the viewport edges, with a soft shadow and a hairline border. Left: a compact wordmark, "GILDED TABLE ATLAS" in mono small caps with an ochre numero-like glyph before it. Centre: four menu triggers — Rankings, Awards, News, More — each with a small chevron that rotates when its panel opens, plus a plain Method link. Right: a two-letter language toggle rendered as a small rounded capsule with the active language filled in ink, and an ink pill button, "Download the app". Opening a trigger reveals a white rounded panel beneath the pill containing two or three large link rows; each row pairs a bold title with a one-line description and a count, for example "Top 800 2028 — 800 tables in 61 countries", "Special Awards — 12 awards, 33 winners", and "The Everyday Principle — 240 tables under 45 credits across the continent". Panels open and close on the enter/exit timing in §8A, close on Escape, close when another trigger opens, and never trap focus. On narrow screens the centre triggers collapse behind a single round menu button at the right of the pill; the panel becomes a full-width sheet under the bar with the same rows stacked.

## §3 Hero — the selective guide

The hero sits on paper with a very faint dotted world-map texture made of tiny ink dots at low opacity, denser behind the headline. A mono eyebrow reads "ANNUAL GUIDE · RESTAURANTS · HOTELS · PASTRY". The headline, three lines maximum on desktop, reads "The world's most *selective* guide" with "selective" in serif italic ochre. Beneath it, one paragraph: "One score out of one hundred, distilled from guides, reviews, and the judgement of people who eat for a living. No table buys its place." Two actions follow: an ink pill, "Explore the Top 800", and a ghost pill with a hairline border, "Our method".

To the right on desktop, and below the copy on mobile, a stacked trio of entry cards represents the three collections: Restaurants ("800 establishments ranked"), Hotels ("800 establishments ranked"), and Pastry shops ("Discover the selection"). Each card is white, generously rounded, with a placeholder image area on top, a mono count label, a semibold title, and an arrow that slides a few pixels on hover. The cards are offset vertically from one another like a fanned hand, and each carries a small floating score chip — "99.5", "98.9", "97.4" — that bobs gently on the float timing in §8A, with different delays so they never move in unison.

Under the hero copy, a "shared first place" strip highlights that thirteen fictional tables share the top score. It is a horizontal row of compact entries, each with rank "Nº1 · 2028", score "99.5", an invented establishment name such as "Alder & Ash", and an invented location such as "Port Lumen, Caldera". A progress hairline under the strip fills in ochre on the width timing in §8A as the strip auto-advances; pausing on hover or focus stops the advance. A final text link reads "Explore the Atlas Top 800".

## §4 The world's best, measured

A white section introduces the method with the headline "The world's best, *measured*" and a short paragraph explaining that the score blends published guides, online reviews, and observer judgement into one number. Four feature blocks follow in a two-by-two grid on desktop, stacked on mobile, each with a small line icon in a pastel disc, a title, and two sentences: "Guides and publications", "Online reviews", "One score out of 100", and "A truly global ranking". A fifth wide block, "Special Awards", spans the grid with a berry-tinted wash and a link to the awards section. Numbers inside the copy animate only if they are already visible without JavaScript; counting-up numerals were not recorded, so figures simply appear with the section reveal.

Beside or below the grid, three editorial teaser cards carry placeholder images and invented headlines in the spirit of "The innkeeper of the old mint", "A quiet cook in the northern hills", and "The farmhouse at the end of the lane", each with a mono kicker such as "OBSERVERS" or "IN YOUR POCKET". One card promotes the companion app with two store-badge-shaped placeholder buttons labelled "Download on the mobile store" and "Get it on the app market"; the badges are drawn boxes, not real store artwork.

## §5 Excellence, mapped

A sage-washed section titled "Excellence, *mapped*" holds the visual centrepiece: a stylised world map drawn as a dotted landmass in ink at low opacity, with ochre dots marking ranked places. When the section enters the viewport, dots drop in one after another — each starts large and transparent, lands with a slight overshoot below its final size, then settles — using the drop timing in §8A with per-dot delays spread across roughly the first two seconds. A small number of featured markers rise as labelled pins with a name and score, scaling up from their base point on the marker timing in §8A; hovering or focusing a pin enlarges its label card. Dashed route lines between a few pins carry a slow marching-ants flow on the flow timing in §8A. Under the map, a "Leading countries" row lists invented country names with counts, and a caption notes that the map is illustrative. On mobile the map keeps its aspect ratio, pins shrink, and only the featured labels remain; the dot drop still runs once.

## §6 Latest from the Atlas

An editorial section on paper, headline "Latest from the *Atlas*", presents a lead story with a large placeholder image and three smaller stories in a column. Each story has a mono kicker (NEWS, OBSERVERS, VIDEO), a serif-italic-accented headline, a one-line standfirst, and a date. Invented examples: "Single Table, Healdsport" becomes, in this fictional world, "One Table, Harbourfield — a dining room of twelve seats and no menu"; "The quiet cook of the northern hills"; "The farmhouse at the end of the lane". A "Latest news" link and a "More videos" link sit at the section foot. Video cards show a play glyph in a white disc over the placeholder; pressing one does nothing beyond a pressed state, because no video player exists on this page. Cards lift by a few pixels and their images scale very slightly on hover, on the standard 300 ms transition in §8A; the exact image scale factor was not recorded, so keep it subtle and do not state a number in code comments as if measured.

## §7 Special Awards and social strip

A berry-washed section announces "International Special Awards 2028" with a grid of award categories, each a white rounded card with a ribbon glyph, category name, and one fictional winner: Award of Honour, New Destination Champion, Talent of the Year, Pastry Talent of the Year, Game Changer, Innovation, Community Spirit, Ethical and Sustainability, Artisan and Authenticity, Sommelier and Service, Opening of the Year, and Discovery Gem. One category appears twice in the grid with different winners, mirroring a long list rather than a tidy dozen. A link reads "Discover all the winners". Award cards reveal in a staggered rise when scrolled into view, using the reveal timing in §8A with small incremental delays.

Next, a social strip headed "Follow the *Atlas*" shows a slow horizontal marquee of square placeholder photographs — plated dishes, hotel lobbies, pastry counters, dining rooms at dusk — each captioned with an invented handle such as "@gildedtableatlas". The marquee loops seamlessly by translating half its width on the marquee timing in §8A, pauses on hover and on keyboard focus within, and is duplicated content marked `aria-hidden` for the second copy. A partners row of muted wordmark placeholders follows, labelled "Our partners", rendered as text in varied type styles rather than logos.

## §8 Closing invitation and footer

The closing section returns to ink. Headline: "For the big nights and for *every day*". Two large cards sit side by side: one for celebration tables drawn from the Top 800, one for the Everyday Principle selection of generous tables under a modest price. Each card has a placeholder image, a short paragraph, and a pill link. A final app call to action repeats the store-badge placeholders and a QR-shaped placeholder box labelled as such.

The footer is ink with paper text: wordmark, four link columns (Guide: Restaurants, Hotels, Pastry shops, Method; Atlas: The app, The team, Brand kit, Developers; Follow: News, Videos, Press, Contact; Legal: Privacy, Cookies, Terms), a language capsule, and a bottom line with a fictional copyright notice and "Made with appetite". Footer links are `.example` destinations. No consent or privacy-choices pop-up is built; legal links are plain links.

## §8A Motion Table

All durations below were measured from rendered animation events and the homepage stylesheet; anything not listed was not recorded and must not be invented. Spinner, skeleton-pulse, and consent-related animations are excluded from this table and from the build. Sub-millisecond no-op transitions are likewise excluded.

| Element / trigger | Effect | Duration | Easing | Delay / notes |
| --- | --- | --- | --- | --- |
| Section and card reveal on scroll into view | Fade in while rising about 24 px | 800 ms | cubic-bezier(0.22, 1, 0.36, 1) | Example delay 240 ms; stagger siblings in small increments |
| Hero score chips and floating badges | Gentle vertical bob, about 5 px | 6000 ms, infinite | ease-in-out | Stagger with positive and negative delays so chips are out of phase |
| Map dots entering | Drop from roughly triple size and transparent, overshoot to slightly under final size, settle | 700 ms (600 ms variant also measured) | Fast-in curve cubic-bezier(0.55, 0, 1, 0.45), settling ease-out | Per-dot delays spread up to about 2 s |
| Featured map pins | Scale up from base point | 500 ms | cubic-bezier(0.22, 1, 0.36, 1) | Delays up to about 1860 ms for late pins |
| Dashed route lines on map | Marching dashes | 2200–2400 ms, infinite | linear | Two speeds measured; use one per line |
| Announcement ribbon line rotation | Slide up and fade, next line rises from below | 8000 ms cycle, infinite | ease-in-out | Negative delay measured so rotation starts mid-cycle |
| Announcement ribbon sheen | Light band sweeps across once | 1100 ms | ease-out | 600 ms delay after load |
| Announcement ribbon steam specks | Rise, drift, blur in, fade out | About 1800–2500 ms each, once | linear | Staggered delays; decorative only |
| Social photo marquee | Translate to −50 percent, loop | 49000–135000 ms depending on strip width, infinite | linear | Pauses on hover and focus-within |
| Navigation panel open / close | Fade with slight rise | 300 ms | cubic-bezier(0.22, 1, 0.36, 1) | Chevron rotates on the same 300 ms |
| Link and button colour / background hover | Colour and background cross-fade | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Default interface transition |
| Card hover lift, image settle, app pill show/hide | Translate and opacity | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) | App pill slides from below the viewport edge |
| Hero strip progress hairline | Width and fill colour advance | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) | Segmented indicator variant also measured at 500 ms |
| Badge shine on award ribbons | Highlight band crosses the badge | 5000 ms, infinite | ease-in-out | Stylesheet-measured; keep very subtle |
| Page-load progress hairline | Scale from 0 to about 92 percent of width | 8000 ms | cubic-bezier(0.1, 0.7, 0.2, 1) | 150 ms delay; only if a loading bar is shown at all |
| Score flip digits, if used in hero | Fold away then land, like a split-flap | 220 ms fold, 220 ms land | ease-in, then ease-out | Land delayed by the fold duration |
| Mobile menu sheet open | Fade and rise | 200 ms | ease-in-out | Measured on the small viewport |
| Counting numerals, parallax rates, cursor effects, page-transition choreography | — | not recorded | not recorded | Omit or make instantaneous |

Reduced motion: every infinite loop above stops, reveals and drops render in final state, the marquee becomes a static scrollable row, and the announcement ribbon shows its first line without rotating.

## Responsive

Breakpoints measured in the stylesheet sit at 40, 48, 64, 80, and 96 rem (640, 768, 1024, 1280, and 1536 px at the default root size). The design was captured rendered at 1440 × 900 and at 390 × 844; behaviour between those widths, including tablet, is inferred from the breakpoint steps rather than directly observed, and should be treated as interpolation, not as verified fact.

At desktop widths the navigation pill shows all triggers, the hero splits copy left and cards right, the method grid is two columns, award cards form three or four columns, and the closing cards sit side by side. Below 64 rem the hero stacks, the entry cards become a vertical fan with reduced offsets, and the method grid collapses to one column. Below 40 rem the navigation triggers hide behind the menu button, the announcement ribbon keeps only the rotating line and the app link, section headlines step down toward 36 px, the shared-first-place strip becomes a swipeable row with the progress hairline retained, map pins show labels only for featured places, and the footer columns stack two per row then one. Touch targets stay at least 44 px tall. The bottom app pill, when shown on mobile, insets from both edges and leaves the footer reachable.

## What does not exist

There is no search box, no filter, no booking or reservation flow, no prices on cards, no user account, no favourites, no comments, no real map tiles, no geolocation, no video player, no audio, no newsletter form, no cookie or consent banner, no chat, and no dark-mode toggle. The language capsule switches its own active state only; it does not translate the page. Store badges, partner wordmarks, and the QR box are drawn placeholders. Nothing on the page fetches data.

## Build

Build a single HTML file with embedded CSS and JavaScript. Structure: announcement ribbon, header navigation with panels, main with hero, measured-method, map, latest stories, awards, social marquee, partners, closing invitation, and footer. Draw the dotted map with a generated grid of dots clipped by a rough continent silhouette path, or with absolutely positioned dots from a small coordinate list; either is acceptable if the drop-in and pins behave as specified. Use IntersectionObserver for reveals, map dots, and pins, firing once per element. Use buttons for menu triggers and the app-pill dismiss control; use links for navigation. Keep all copy fictional as supplied. Keep the palette to the seven measured values. Keep motion to §8A. The page must be fully readable with JavaScript disabled: panels may stay closed, but all section content, scores, and footer links remain present and visible, and reveal targets must not start hidden in a way that only script can undo — apply the hidden start state from script, not from CSS alone.

## Verify

Check at 1440 × 900 and 390 × 844: no horizontal scrolling; ribbon rotates and pauses under reduced motion; each navigation panel opens, closes on Escape, and rotates its chevron; hero chips bob out of phase; the first-place strip advances and pauses on hover; map dots drop once with staggered delays and pins scale from their base; dashed routes flow; award cards stagger in; the marquee loops without a visible jump and pauses on focus; the app pill can be dismissed and never covers footer links; keyboard focus is visible everywhere; with JavaScript disabled all content is readable; with reduced motion emulated, nothing loops and nothing is stuck invisible. Confirm that no colour outside the seven palette values appears, that every visible link destination ends in `.example`, that placeholder boxes retain aspect ratio, and that scores always show one decimal place.
