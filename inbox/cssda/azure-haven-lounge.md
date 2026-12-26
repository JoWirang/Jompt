---
title: Azure Haven Lounge — Private Charter Lounge Ship
sourceUrl: https://www.bluefrontshibaura.com/lp/bfs-lounge-ship/
siteType: Travel & Hospitality
author: tole
tags: charter ship, lounge, hospitality, blue, landing page
---

# Azure Haven Lounge — Private Charter Lounge Ship

## Role

You are a front-end developer building a single long landing page for a fictional private charter lounge ship called Azure Haven Lounge, berthed at a fictional waterfront district in the invented harbour city of Kestrel Bay. The vessel is hired whole, by one party at a time, for at most twelve guests: a hotel-grade lounge that leaves the pier, cruises the bay, and returns. The page must sell that idea in one scroll — a full-screen hero over moving water, an about statement with a slow photographic marquee and a news list, three sticky full-screen "moment" chapters, an experience section split into day, sunset, and night charters with partner-restaurant carousels hidden behind an accordion, a tabbed route map, an interior section, a gallery floating over a sticky tinted video, tabbed access directions for two fictional piers, a specification and document-download section with a contact box, and a tall blue footer. Every photograph, film, map, route diagram, logo, and icon is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind. Every brand, restaurant, hotel, pier, district, person, date, price, and address is invented.

## Goal

Recreate the feeling of a calm, corporate, water-blue hospitality page: mostly white and pale blue-grey fields, one saturated harbour blue used for headings' underlines, pill buttons, labels, and the footer, and generous vertical padding (about 240px desktop) between chapters so each section breathes like a printed brochure. Type is a single clean humanist sans, fluidly sized with viewport units capped at desktop maxima, centred for headings and statements, left-aligned for detail. Motion is slow and nautical rather than snappy: the hero photograph settles from a 1.15 zoom over fifteen seconds, the hero title fades up over 1500ms, section headings rise and their blue rule draws itself over 1000ms when scrolled into view, a photographic strip drifts sideways on a 100-second loop, three moment chapters stack sticky while their vertical text fades with scroll position, and a ship illustration cross-fades over a full four seconds. Interactive pieces — tabs, an accordion, carousels, a gallery lightbox — respond in a uniform 300–500ms. Success means the page reads as one continuous, unhurried descent from open water to booking details, with nothing shouting and nothing faster than it needs to be.

## Rules

- Fictional content only. The ship is "Azure Haven Lounge"; its home district is the invented "Azure Haven Waterfront" in the fictional city of Kestrel Bay, and the second pier is the invented "Northlight Pier". Invent every restaurant, hotel, menu, news item, route name, landmark, address, and credit. Do not use any real shipping line, hotel, restaurant, developer, city district, or person name anywhere in the interface, code comments, or placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — lounge ship at dusk seen from the pier, city lights behind]`, `[VIDEO PLACEHOLDER — slow aerial drift over harbour water, muted and looping]`, `[MAP PLACEHOLDER — walking route from office entrance to passenger waiting room]`, `[DIAGRAM PLACEHOLDER — bay cruise route with two turning points marked]`. Placeholder boxes may carry flat tones from the palette so layout can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown must be fictional and use a `.example` address, for example `charter@azurehaven.example` and `https://azurehaven.example/booking`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, chat widget, or tracking prompt of any kind, even as a visual imitation.
- No proprietary font names. Describe and implement type by character only (see §1) using an openly licensed humanist sans or a system equivalent.
- Colour is restricted to the measured palette in §1: white, one harbour blue, black, and a ladder of pale blue-greys. Do not invent accent colours; saturated colour may exist only inside labelled placeholder artwork, never in chrome, text, or controls.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- The page scrolls vertically as one document. Sticky chapters and the sticky gallery video are the only pinned elements; there is no scroll-jacking, no horizontal page scroll, and no preloader gate.
- Carousels must be operable by drag/swipe, arrow buttons where specified, fraction pagination, and keyboard in the gallery lightbox. Tabs and the accordion must expose their state to assistive technology.
- Respect `prefers-reduced-motion`: disable the hero zoom, the marquee loop, the scroll-line loop, and the sticky-text fade, and show all reveal content in its final state.

## Replica Specification

## §1 Palette and type

Measured palette — use only these seven values for chrome, text, and controls:

- White `#fff` — page background for most chapters, text on blue and on photography, footer link strip.
- Harbour blue `#003da5` — the single accent: heading underline rules, pill buttons, story-card labels and their borders, contact email link, the tall footer field, small square external-link icons.
- Black `#000` — section headings, contact-box border, dark carousel pagination.
- Pale mist `#e7ecef` — body background behind/above chapters and hairline borders.
- Ice `#f3f6f9` — access section background.
- Light grey `#e3e3e3` — specification section background.
- Ink `#222` — default body text colour.

Two translucent overlays sit outside the hex list because they were measured as rgba: the gallery lightbox backdrop is a deep navy at 70% opacity with a 20px backdrop blur, and the sticky gallery video carries a blue colour-blend tint at about 67% opacity so footage reads as a duotone wash behind white content. Captions inside the lightbox sit on black at 70% opacity. Hover states mostly drop opacity to 0.7 rather than changing colour.

Type character: one humanist sans-serif throughout — open apertures, even stroke, quiet corporate-hospitality voice — in regular (400), medium (500), and bold weights. No serif, no display face, no monospace. Latin section labels (ABOUT, EXPERIENCE, GALLERY, ACCESS, SPEC, DAY, SUN SET, NIGHT, ROUTE, INTERIOR, NEWS) are set in the same sans, letter-spaced slightly (about 0.03em on headings, 0.05em on captions and pagination). Body line-height is 1.6. Sizing is fluid: nearly every size is `min(<vw>, <cap>px)`, scaling with the viewport up to a desktop cap, with a separate larger scale under the mobile breakpoint. Reference sizes at desktop cap: body text 16px; small notes and hours 14px; card body and captions 18px; buttons, access sub-headings, and story text 20px; moment-chapter vertical text and story scene lines 24px; section headings 40px with a 5px blue rule beneath, centred, width fit to content. The hero title is not live text but a wide wordmark graphic (placeholder box, about 1000px wide at cap, centred near the bottom of the hero). Moment text is vertical (`writing-mode: vertical-rl`, upright orientation), white, line-height 2, letter-spacing 0.2em — preserve that vertical setting on desktop; it becomes a sticky horizontal-feeling overlay block on mobile (see Responsive).

Geometry: corners are square almost everywhere. The exceptions are pill buttons (100px radius), story-card labels (4px radius), and circular elements (50%). Section padding is about 240px top and bottom on desktop. Content columns are centred with fluid widths — the news column caps near 922px, the ship illustration near 1460px, the contact box near 600px. Hairlines are 1px. Buttons are at least 70px tall and about 474px wide at cap, harbour blue with white text, fully rounded, with a small icon pinned to the right edge.

## §2 Fixed header and navigation

A fixed header spans the top of the viewport, fully transparent, above everything except the lightbox. It carries a small wordmark placeholder at the left and a navigation of five anchor links — ABOUT, EXPERIENCE, GALLERY, ACCESS, SPEC — that smooth-scroll to their sections, offset by the measured header height so headings are not hidden beneath it. On mobile the navigation collapses behind a hamburger button fixed at the top right (80×60px): three 2px bars, the outer bars offset ±6px, middle bar centred. Toggling animates the bars over 400ms — outer bars rotate to ±45 degrees into an ×, the middle bar fades out, and the bars turn white while the menu is open. Choosing a link closes the menu. The header itself never gains a background, shadow, or border on scroll; it floats transparently over hero, chapters, and footer alike. A page-top control exists at the document end and fades to 0.7 opacity on hover.

## §3 Hero — full-screen water and wordmark

The first screen is exactly one viewport tall (100vh desktop, 100dvh mobile) and full width. Behind everything, a placeholder film of the ship and harbour water fills the frame (`object-fit: cover`, anchored to the bottom centre), autoplaying muted and looping, with a poster placeholder. The hero image layer begins scaled to 1.15 and settles to scale 1 over 15000ms linear, transform origin at bottom centre, holding its final state — a slow, almost imperceptible push-out. Centred near the bottom (about 10vw from the bottom edge on desktop, flush on mobile) sits the wordmark placeholder, roughly 1000px wide at cap (about 573px on mobile), which fades up on load: from opacity 0 and 40px below its place to full opacity in place, 1500ms with a soft ease-out curve, starting after a 500ms delay, holding both ends. Beneath the wordmark on mobile only, a "Scroll" cue: vertical text beside a 1px vertical line about 164px tall at 30% white, inside which a solid white segment travels from above the line to below it on a 2000ms ease-in-out infinite loop, resting off-screen for the last 40% of each cycle. There is no headline sentence, no button, and no booking widget in the hero — water, wordmark, and the scroll cue only.

## §4 About statement, photographic marquee, and news

The about chapter opens with the centred section heading pattern used throughout: a Latin label (ABOUT) at 40px cap, black, with the 5px harbour-blue rule drawing beneath it when revealed (see §8A). Below, a centred statement in two movements: a large line inviting the visitor to host someone important in a private space on the water, then a smaller supporting line about chartering the whole vessel for one party. White text over the continuing water backdrop gives way, lower down, to a photographic marquee: a full-width overflow-hidden strip whose track is a flex row of wide image placeholders (about 688px wide at cap, 12px gaps) duplicated so the track can translate from 0 to −50% on a 100000ms linear infinite loop — a barely-moving river of photographs. The strip's background is a vertical gradient from transparent through half-white to solid white, so the photographs dissolve into the white news chapter below.

The news chapter is white, padded about 72px top and 180px bottom, with a centred column capping near 922px. A NEWS label heads a list of three dated items (invent the dates and headlines — for example a launch announcement, a seasonal fireworks-cruise notice, and a site-opening note), each row a date followed by a headline, separated by hairlines. Below the news, three story cards in a row (stacked on mobile) each pair a scene line at 24px bold — entrances that lead straight to the pier; turning an ordinary dinner into an occasion on the water; a fully private space floating on the bay for up to twelve guests — with supporting text at 20px and a small outlined label chip: harbour-blue 1px border, 4px radius, blue text, centred, capping near 260px wide.

## §5 Moment chapters — three sticky full-screen scenes

Three full-viewport chapters stack with sticky positioning: each is `position: sticky; top: 0; height: 100vh`, with increasing z-index, so each new scene slides over and covers the previous one as the visitor scrolls, without any JavaScript pinning. Each scene is a split image pair — two placeholder photographs side by side filling the viewport height on desktop (`object-fit: cover`) — with a vertical white text column over the left half: large, widely tracked (0.2em), line-height 2, centred in its half. The three scenes carry invented lines in the same spirit: from office and hotel straight out to sea; adding "on the water" to an ordinary dinner without disturbing the schedule; a completely private space for a maximum of twelve. As the visitor scrolls, each scene's text fades out based on scroll position: opacity is driven continuously (requestAnimationFrame-throttled scroll handler) from 1 to 0 as the scene's second image top travels from 25% of viewport height to the top of the viewport, exposed as a CSS custom property. On mobile the image pair collapses to a single full-bleed image, the chapter becomes relatively positioned, and the text becomes a sticky block occupying the top half at a larger size (about 33px cap), still fading with the same scroll formula.

## §6 Experience — day, sunset, night, and partner restaurants

A white chapter with 240px vertical padding, headed EXPERIENCE with an invented sub-statement about a new story of hospitality beginning at the pier. Three charter windows are presented as story cards like those in §4: DAY (an invented afternoon window, e.g. 14:00–17:00) for an open, light-filled meeting on the water; SUN SET (e.g. 17:30–20:00) for dinner against the evening sky; NIGHT (e.g. 20:30–21:30) for an after-dinner second gathering under city lights. Each card has its label chip, scene line, and supporting text.

Below, a partner-restaurant block explains that dining before or after the cruise can be arranged with waterfront restaurants near each pier. A harbour-blue pill accordion button (plus icon that becomes a minus when open) expands and collapses the restaurant list with a grid-rows animation: 500ms ease between 0fr and 1fr, inner wrapper overflow hidden. Inside, two groups — restaurants a zero-minute walk from the home pier, and restaurants a zero-minute walk from the second pier — each present their invented restaurant cards (name, fictional hotel or hall, "official site" link to a `.example` address, and a paragraph of invented menu copy) in an inline carousel: centred slides wider than the viewport peek, inactive slides at 0.6 opacity rising to full when active over 300ms ease-out, fraction pagination (current / total) and drag/swipe navigation, looping. Card name heights are equalised by script on load and resize so rows align. The accordion starts closed; the carousels inside still initialise.

## §7 Route map and ship illustration

Still within the experience flow, a ROUTE heading introduces an invented line about seeing the city panorama from the water. Two tab buttons switch between two fictional cruise routes (for example "Harbour Lights Route" and "Airport Bay Route"); only the active panel displays, switching is instant with no fade. Each panel is a full-width route-diagram placeholder (an inline SVG-style map with the course drawn and turning points marked). The map's marker buttons reveal when the map scrolls into view: from opacity 0 and 24px below, rising to place over 1000ms with the same soft ease-out curve as the headings, after an 800ms delay; hovering a marker fades it to 0.7 over 300ms. Clicking a marker opens a photo modal: a titled placeholder image decoded before display, fading in over 300ms, closable by its close control or the Escape key, with aria-hidden state managed.

Below the map, a wide ship illustration placeholder (capping near 1460px) is layered: a second image stacked exactly over the first which, once scrolled into view, fades to opacity 0 over a full 4000ms after a 1200ms delay, revealing the image beneath — a slow dissolve from exterior to interior cutaway, or day to night. On mobile the illustration becomes horizontally scrollable at about 192vw wide so detail survives.

## §8 Interior and on-board equipment

An INTERIOR heading with an invented line about hotel interior design living aboard a refined lounge. An inline carousel (same centred-slide pattern as §6, fraction pagination, looping) shows invented interior scenes: lounge seating, counter, deck, washroom, lighting details. Beneath it, a short equipment list in four items with small icon placeholders — Wi-Fi available on board; a monitor projectable over wired HDMI; Bluetooth for music; a disc player for video — followed by a note asking guests to speak to the attending staff to use them. Keep this chapter quiet: white ground, centred heading, carousel, four-up list collapsing to two-up or stacked on mobile.

## §9 Gallery over sticky tinted video

The gallery chapter is white at its edges but its heart is a sticky full-viewport video: a placeholder film pinned at `top: 0`, height 100vh, pulled under the following content with a negative bottom margin, covered by the blue colour-blend tint described in §1 so the water reads as a blue duotone. Content scrolls over this pinned wash with about 240px of vertical padding. A GALLERY heading (white variant) introduces a grid of eighteen thumbnail buttons (invented scenes: deck at noon, sunset table setting, night skyline, lounge details, pier approach, crew service moments). Hovering a thumbnail fades it to 0.7 opacity. Clicking one opens the lightbox: a fixed full-screen layer above everything, backdrop deep navy at 70% with 20px blur, fading and becoming visible over 300ms ease-out; body scroll locks while open. Inside, a centred carousel of large slides (about 860px wide at cap, 520px tall, `object-fit: cover`, 24px gaps) where inactive slides sit at 0.4 opacity and half brightness, the active slide full, transitioning over 300ms; each slide carries a caption chip at its bottom right on 70% black. Fraction pagination, previous/next arrows, keyboard arrows, and looping are enabled; the lightbox opens already positioned at the clicked thumbnail with no slide animation. Clicking the backdrop, the close button (top right, about 40px), or anywhere outside slide/nav/close dismisses it with the same 300ms fade. A further inline carousel of gallery highlights may sit below the grid on the white ground, using the dark pagination variant.

## §10 Access — two piers, tabbed

An ice-tinted (`#f3f6f9`) chapter, 240px padding, headed ACCESS. Two tab buttons switch between the home pier and the second pier; panels toggle instantly, active panel only. Each panel is a two-column grid (roughly 450fr / 726fr with a 60px gap): directions on one side — a sub-heading ("Guide to the pier"), numbered invented walking steps from the office entrance through the hotel floor to the passenger waiting room where staff wait, plus the fictional address — and a map placeholder with a small caption on the other. The second pier's panel carries a caution note not to confuse it with neighbouring fictional piers. On mobile the grid stacks to one column with the map first, full-bleed width.

## §11 Specification, documents, contact, and footer

A light-grey (`#e3e3e3`) chapter, 240px padding, headed SPEC. An introductory block offers a downloadable document pack for fictional tenant companies, summarising everything from consideration to the day itself in one booklet. Three white spec cards in a row (stacked on mobile, 48px/32px padding) describe the pack's contents with small icon placeholders and bold 18px headings: plan details (course structure, duration, capacity, invented pricing approach, catering choices, use-case scenes); how to book (steps from application to boarding day, required information, deadlines); and notes/Q&A (weather decisions, cancellation terms, meeting arrangements). A tall harbour-blue pill download button (about 94px minimum height, download icon at right, hover opacity 0.7) follows. Below, a bordered contact box (1px black border, centred, capping near 600px) names the fictional operations office, its invented reception hours on weekdays, and an underlined harbour-blue email link using a `.example` address.

The footer is a full-viewport-height harbour-blue field, content pushed to the bottom: an enormous wordmark placeholder spanning about 94% of the width, then a white strip containing a sub-logo placeholder, a menu of invented legal links (standard carriage terms, commercial-transactions notice, terms of use and boarding notes, privacy policy — all `.example` destinations), social icon placeholders, and a copyright line for a fictional operating company. On mobile the wordmark sits in padded space and the white strip stacks.

## §8A Motion Table

Evidence hierarchy: rendered capture first, then measured stylesheet values, then script literals. "Measured CSS" rows are exact values read from the site's own stylesheets; "JS literal" rows are exact values in its scripts; carousel slide movement itself is library-driven and its duration was not recorded in the site's own code.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero image layer | Scale 1.15 → 1, origin bottom centre, holds end state | 15000ms | linear | CDP rendered + measured CSS |
| Page load (500ms delay) | Hero wordmark | Opacity 0 → 1, translateY 40px → 0, holds both ends | 1500ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP rendered + measured CSS |
| Continuous loop (mobile) | Scroll-cue line segment | Travels top −100% → 100% by 60% of cycle, rests off-screen | 2000ms, infinite | ease-in-out | CDP rendered (mobile) + measured CSS |
| Continuous loop | About photographic marquee track | translateX 0 → −50%, duplicated track | 100000ms, infinite | linear | CDP rendered + measured CSS |
| Scroll into view (heading) | Section heading label | translateY 100% → 0, opacity 0 → 1, after 800ms delay | 1000ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered + measured CSS |
| Scroll into view (heading) | Heading blue rule | Width 0 → 100%, after 400ms delay | 1000ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered + measured CSS |
| Scroll into view (route map) | Route marker buttons | Opacity 0 → 1, translateY 24px → 0, after 800ms delay | 1000ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered + measured CSS |
| Scroll into view (ship image) | Stacked top illustration | Opacity 1 → 0 revealing image beneath, after 1200ms delay | 4000ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP rendered + measured CSS |
| Scroll position (continuous) | Moment chapter text | Opacity 1 → 0 as scene top crosses from 25% viewport height to 0 | scroll-linked, no fixed ms | linear mapping, rAF-throttled | JS literal |
| Click | Restaurant accordion | Grid rows 0fr ↔ 1fr expand/collapse; plus icon swaps to minus | 500ms | ease | Measured CSS |
| Click | Hamburger bars | Outer bars rotate to ±45°, middle fades, colour to white | 400ms | ease | Measured CSS |
| Click | Gallery lightbox open/close | Opacity and visibility fade, backdrop blur 20px | 300ms | ease-out | Measured CSS |
| Slide change | Lightbox slides | Inactive 0.4 opacity + brightness 0.5 → active full | 300ms | ease-out | Measured CSS |
| Slide change | Inline carousel slides | Inactive 0.6 opacity → active full | 300ms | ease-out | Measured CSS |
| Click / swipe / arrows | All carousels (slide travel) | Centred looping slide movement, fraction pagination | not recorded | not recorded | Library default, unobserved in own code |
| Click | Route / access tabs | Panel display swap, active only | instant, no transition | — | Measured CSS |
| Click | Photo modal open/close | Fade after image decode; Escape closes | 300ms | ease-out | Measured CSS |
| Hover | Pill buttons, thumbnails, markers, page-top | Opacity → 0.7 | 300ms where transitioned, otherwise not recorded | ease-out | Measured CSS |
| Click | Anchor navigation | Smooth scroll offset by header height | not recorded (browser smooth) | browser default | JS literal |
| Reveal trigger | All scroll-into-view elements | Observer fires once, root margin bottom −20%, then unobserves | — | — | JS literal |

## Responsive

One breakpoint governs the layout: mobile at 767px and below, desktop at 768px and above. Type and spacing scale fluidly in viewport units on both sides of it, with mobile sizes proportionally much larger (body about 29px cap equivalent, section headings about 49px, story scene lines about 41px) so the page reads like a poster on a phone. Under the breakpoint: the hero is 100dvh with the wordmark lower and narrower and the scroll cue visible; the navigation hides behind the hamburger; story and spec cards stack; moment chapters lose sticky stacking for relative positioning with a single full-bleed image and a sticky text block in the top half; the ship illustration scrolls horizontally at about 192vw; access panels stack with the map first and full-bleed; pill buttons go full width and taller (about 143px); section padding stays near 245px; the footer wordmark gains padding and the link strip stacks. Inline carousel slides widen to about 89vw. Honest limits: the capture traversed the full page height at 1440×900 and 390×844 with stepwise scrolling, hover, and non-anchor button clicks, so sticky stacking, reveals, tabs, accordion, and lightbox behaviour were exercised at both sizes; intermediate widths between 391px and 1439px, landscape phones, and print rendering were not traversed, and exact behaviour there is inferred from the single-breakpoint fluid sizing rather than observed.

## What does not exist

- No booking form, availability calendar, price table, or checkout — enquiry is by email and a downloadable document pack only.
- No preloader, intro gate, age gate, or splash screen; the hero is the first thing seen.
- No cookie banner, consent dialog, chat widget, or newsletter popup.
- No video controls, sound toggle, or play/pause button; films are muted ambient loops.
- No search box, language switcher, account login, or member area.
- No blog, journal, or article pages; news is three headline rows only.
- No map embed with pan/zoom; maps and routes are static diagram placeholders.
- No testimonials, ratings, partner logo wall, or social feed embed.
- No dark mode, theme toggle, or font-size switcher.
- No horizontal page scrolling and no scroll-jacked pinned sequences beyond the sticky chapters and sticky gallery video.

## Build

Build one static page (semantic HTML, one stylesheet, small vanilla script plus a carousel library of your choice) with sections in order: fixed header, hero, about with marquee, news with story cards, three moment chapters, experience with accordion carousels, route tabs with photo modal and ship illustration, interior carousel with equipment list, gallery over sticky video with lightbox, access tabs, specification with contact box, footer. Implement reveals with a single IntersectionObserver (bottom root margin −20%, fire once, unobserve) adding a class that the heading, rule, marker, and ship-image transitions key off; split heading label text into per-character spans only if needed for the rise effect, keeping an aria-label of the full word. Drive moment-text opacity from a passive, rAF-throttled scroll handler writing a CSS custom property, using the 25%-of-viewport formula in §5. Tabs toggle an active class within their section only. The accordion animates grid-template-rows between 0fr and 1fr. Carousels: centred slides, looping, fraction pagination; lightbox additionally keyboard-enabled, opening at the clicked index without animation, body scroll locked while open. Equalise restaurant card name heights on load and resize. Anchor links smooth-scroll with header-height offset; the hamburger toggles navigation and closes on link choice. All media are labelled placeholder boxes with palette-toned fills and descriptive invented captions. Gate every loop and reveal behind `prefers-reduced-motion` fallbacks that show final states statically.

## Verify

- Hero fills exactly one viewport at desktop and mobile; wordmark fades up once; hero image zoom is slow and ends at scale 1; scroll cue loops on mobile only.
- Marquee drifts continuously without a visible jump at the loop point and dissolves into white at its base.
- Each section heading rises and its blue rule draws exactly once when scrolled into view; content is never left invisible if scripting fails or reduced motion is set.
- Moment chapters cover one another in order; each text fades fully before its scene is covered; mobile shows single images with sticky text.
- Day/sunset/night cards, accordion open/close with icon swap, and both restaurant carousels (drag, fraction count, active opacity) all work; card names align.
- Route tabs swap panels instantly; markers reveal once, hover-fade, and open the photo modal; Escape and close control dismiss it; ship illustration dissolves over about four seconds once.
- Interior carousel and equipment list render; gallery video stays pinned and tinted while thumbnails scroll over it; lightbox opens at the clicked image, arrows/keyboard/fraction work, backdrop click closes, page behind does not scroll.
- Access tabs swap both piers; mobile stacks map-first; spec cards, download button, and contact box render with `.example` destinations only.
- At 390px wide nothing overflows horizontally except the intentionally scrollable ship illustration; at 1440px columns cap as specified; header stays transparent and anchors land below it.
- No real brand, place, restaurant, or person names anywhere; no cookie or consent UI; palette limited to §1; every media slot is a labelled placeholder.
