---
title: Millbridge Marker Walks
sourceUrl: http://walkietalkies.warface.co.uk/
siteType: Landing Page
author: tole
tags: walking guide, heritage, map, route planner, local history
---

# Millbridge Marker Walks

## Role

You are a senior front-end engineer building a single-page, content-rich walking-guide web app for a fictional river town. You care about dense but legible directory design, tactile pill-shaped navigation, photographic motion that never fights the reader, and a route-building tool that feels like a pocket field notebook rather than a booking funnel.

## Goal

Build the homepage for "Millbridge Marker Walks", a fictional guide to the heritage markers, old taverns, memorials, public artworks, and half-forgotten corners of the invented town of Millbridge. A visitor should be able to: take in a tall, drifting photographic hero; jump into a neighbourhood from endlessly scrolling name ribbons; search for a person, place, or street; browse categories, nearby stops, recently added stops, and ready-made tours; see stops beside a map; assemble an ordered personal route with a stop count and distance; share that route with a copied link; and suggest a missing stop through a small form. Everything is fictional sample content. The page must work as one self-contained front-end build with local state only — no account, no backend, no real geography.

## Rules

- Fictional content only: invented town, neighbourhoods, people, taverns, markers, and tours. Do not use real place names, real people, or real venue names anywhere.
- Media is labelled placeholder boxes with captions, never hotlinked photography. Each placeholder states what image belongs there (for example "Placeholder: riverside marker at dawn").
- Email and link examples use the `.example` suffix only, such as `walker@millbridge.example`.
- No newsletter modal, chat widget, or pop-up of any kind.
- Motion must honour `prefers-reduced-motion`: drifting ribbons, breathing photos, and hover lifts stop or settle instantly.
- Every button on the page does a visible, honest job; there are no decorative dead controls.
- Keep the directory scannable: mono-spaced micro-labels for metadata, generous pill targets for thumbs, and one clear primary action per panel.
- The route builder is local state. Adding, removing, reordering, sharing, and restoring a route must all work in-memory and survive a reload via browser storage.
- Never invent precise animation timings beyond the measured values given in §8A; anything not listed there is "not recorded" and should use a plain, short ease.

## Replica Specification

### §1 Palette and type

Two themes share one token set. Dark is the default mood: near-black ground `#0A0A0B`, raised panels `#161618`, warm off-white ink `#F4F3EF`. Light theme flips to a warm paper ground `#F5F5F1` with white panels and near-black ink, keeping the same accents. Three accent colours do the storytelling: marker blue `#3358E0` for heritage-marker categories, selected states, and focus-adjacent highlights; verdigris green `#15855A` for parks, nature, and "near you" success states; and marigold `#F2A400` reserved for the logo tile, the route call-to-action, and small moments of wayfinding emphasis. Muted text, hairline rules, and hover washes are derived from ink at low opacity rather than extra hues, so the palette stays at these seven measured colours. Category chips may tint toward blue, green, or marigold, but never introduce a rainbow.

Typography has four voices. A heavy, slightly condensed display grotesque with tight leading carries the wordmark and the largest headings — poster-like, uppercase-friendly, never delicate. A neutral humanist grotesque handles UI text, card titles, and body copy at 14–16px. A mono-spaced face at 10–13px, often uppercase with slight tracking, labels metadata: neighbourhood, category, distance, stop counts, and form hints. An editorial serif appears sparingly for long-form descriptions and pull-quotes inside stop detail, giving the guide its local-history-book flavour. Fluid display sizes clamp from roughly 52px up to about 140px in hero-adjacent type; section headings sit around 28–40px; card titles 15–17px semibold; metadata 11px mono. Line-height is tight (1.05–1.1) for display, relaxed (1.55–1.625) for prose.

Geometry: content column maxes at 1280px with 20px side padding on phones and 32px from the small breakpoint up. Cards use 16px radius, panels 18–22px, chips and search are full pills (999px), the logo tile is a 9–11px rounded square, and small controls sit at 7–14px radius. Hairline 1px rules separate header, hero, and sections. Shadows are soft and low: a 1px contact shadow plus a wide, faint drop, stronger in dark theme.

### §2 Header

A slim header bar with a hairline bottom rule. Left: the logo lockup — a marigold rounded-square tile (32px on phones, 44px above) holding a bold abstract marker glyph, beside the wordmark set in the display face at about 22–28px tall, with a screen-reader-only full title. The lockup is one link home and fades slightly on hover. Centre-right: a pill search field ("Search a person, place or street…") about 260px wide on larger screens, full-width row on phones, with a clear button appearing once text is entered and a suggestions dropdown below it (keyboard navigable, selected option highlighted with the raised surface colour, capped near 70vh tall). Right: a theme toggle switching dark/light, and a route button showing a small speaker-like route glyph, the current stop count in a badge, and a chevron; it expands the route panel (§7). On narrow screens the header wraps into two rows: lockup plus toggles first, search second. A "Skip to content" link precedes everything for keyboard users.

### §3 Photographic hero

Immediately under the header, a full-bleed hero 68vh tall on phones and 84vh from the small breakpoint up, with a hairline bottom rule and 12px vertical padding. Inside, two or three horizontal rows of photographic cards drift continuously sideways like slow conveyor ribbons, alternate rows travelling in opposite directions. Each row is a seamless loop: a duplicated set of cards translating from 0 to −50% so the wrap is invisible. Cards vary in width, some tall and narrow, some wide, separated by 12px gaps, with 16–28px corner radius that scales with row height. Every card is a labelled placeholder box with a dark bottom gradient (transparent to roughly 62% black at the base) and a caption anchored bottom-left: stop name in semibold, neighbourhood in mono beneath. The image inside each card slowly breathes — scaling from 1 to 1.09 and back — with per-card delays so the wall never pulses in unison. Hovering a row pauses that row's drift so a caption can be read or clicked; rows scrolled off-screen pause too. Small equaliser-like bars near the route glyph wave with a scaleY oscillation, a playful nod to audio walking tours. Sample cards (all fictional): "The Clockmaker's Marker — Tannery Row", "Old Ferry Steps — Low Water", "The Gilded Eel Tavern — Market Cross", "Widow Hart's Garden Wall — Chapel Fields", each captioned with its invented neighbourhood.

### §4 Discover ribbons

Below the hero, a "Discover" section: a large display heading and one plain sentence — "Every neighbourhood, category and stop in Millbridge, in one place." Under it, three full-width ribbons of oversized neighbourhood pills scroll endlessly, alternating direction per row. Each pill is bold 18px text with 20px vertical and 30px horizontal padding, fully rounded, tinted per neighbourhood from the accent family. The ribbons duplicate their pill sets for a seamless −50% loop; with scripting enabled each ribbon becomes a swipeable strip whose drift is driven by scrolling, so a thumb swipe takes over instantly and the auto-drift resumes after. Hovering a pill lifts it 2px and brightens it slightly; pressing settles it back and darkens it. Fictional neighbourhoods: Tannery Row, Low Water, Market Cross, Chapel Fields, Ironbridge, Saltmarsh Edge, Cobble Yard, North Mill, Heron Reach, Gasworks Lane, Orchard Steps, and Bellfoundry. Clicking a pill filters the stop list (§6) to that neighbourhood and scrolls it into view.

### §5 Near you, categories, and tours

A "Stops" region opens with three stacked blocks. First, "Near you": heading, the line "See the stops closest to where you are.", and a "Use my location" pill button; after a (simulated) fix, a status line and a short list of the closest fictional stops with mono distance labels appear, plus nearest-neighbourhood shortcuts. Second, "Explore": category cards or chips — Heritage Markers, Old Taverns, Memorials, Public Art, Parks & Gardens, Industrial Remains, Cemeteries, River & Bridges — each with a small glyph and a stop count; selecting one filters the list. Third, "Tours": ready-made walks as wide cards with title, stop count, distance, and duration, including a seasonal "Midwinter Walks" collection and an "All walking tours" link. These blocks are hidden until relevant data exists in the real product; in this build they render with the fictional sample set so the layout can be judged.

### §6 Recently added and the stop list with map

"Recently added" shows a grid of twelve stop cards: surface background, hairline border, 16px radius, 16px horizontal and 12px vertical padding, title semibold, mono neighbourhood line beneath, border darkening to ink on hover. Fictional entries: "The Marrow Lane Pump", "Hart & Daughter, Bellfounders", "Tomb of Elias Vane", "The Saltmarsh Signal Box", "Grave of Miriam Quill", "The Old Dye Works Chimney", "Heron Reach Cattle Trough", "The Night Watchman's Box". Below, the main browsing area pairs a scrollable stop list with a map panel (a labelled placeholder box reading "Placeholder: street map with stop pins", with blue pins, a route polyline, and zoom controls drawn as static chrome). A result-count line in mono ("48 stops · Market Cross") sits above the list; each row offers an add-to-route toggle. On phones the map stacks above the list and can collapse; on desktop they sit side by side within the 1280px column. Filtering by search text, neighbourhood pill, or category updates the count, the list, and the pins together; an empty state explains that no stops match and offers to clear filters.

### §7 Your route panel

A persistent route panel, reachable from the header route button and as a bottom bar on phones showing "Your route · 5 stops · 2.1 km". Expanding it reveals: the ordered stop list with drag-or-button reordering and remove controls, total distance and estimated walking time, a route map placeholder with numbered pins in walking order, and actions — "Open in Maps" (a `.example` link), "Save as GPX" (downloads a generated file), and "Share your route" opening a small dialog with a read-only link field (`https://millbridge.example/route/…`) and a "Copy link" button that confirms the copy. If a shared route is loaded, a notice reads "Shared route loaded." with a "Restore my previous route" option. The panel animates open with a measured panel ease (see §8A); newly added stops flash briefly with a soft blue wash so the eye catches the change. An empty route shows a friendly prompt to add stops from the list rather than dead controls.

### §8 Footer, suggest a stop, and share

The footer carries a copyright line ("© Millbridge Marker Walks · The River Parishes"), a social link, and a "Suggest a stop" block: heading, the line "Know a place we've missed? Tell us about it.", and a compact form — Link (URL field with hint "An archive page, a marker listing, the venue's site…"), Description (textarea), Your email, and a "Send suggestion" button, with the honest note "Opens your email app with this filled in." Submitting composes a `mailto:` to `suggestions@millbridge.example`. The share dialog from §7 also lives here in the DOM order. Footer type is small, muted, and mono for labels; the form fields use the raised surface, hairline borders, and 12–14px radius, with marigold-or-ink focus rings depending on theme.

## §8A Motion Table

Evidence priority used: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is "not recorded" — no timing below is invented.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load, continuous | Hero card rows | TranslateX 0 → −50% seamless drift, alternate rows reversed | 95000ms, 105000ms, and 120000ms per row loop | linear, infinite | Rendered capture |
| Page load, continuous | Hero card image | Scale 1 → 1.09 breathing, per-card delay | 12000ms and 14000ms variants | ease-in-out, infinite alternate | Rendered capture |
| Page load, continuous | Equaliser bars by route glyph | ScaleY 0.25 → 1 | 1100ms | ease-in-out, infinite alternate | Measured CSS |
| Page load, continuous | Discover neighbourhood ribbons | TranslateX 0 → −50% / −50% → 0 alternating rows | 55000ms per loop | linear, infinite | Rendered capture |
| Hover | Hero row | Drift pauses while hovered; resumes on leave | not recorded | not recorded | Measured CSS (play-state) |
| Hover / press | Neighbourhood pill | TranslateY −2px + brightness 1.08; press returns to 0 + brightness 0.94 | 150ms | ease | Measured CSS |
| Page load | Logo glyph stroke | Stroke draws in, then widens; dot scales 0 → 1; early layer fades in | draw 1000ms after 870ms delay; widen 150ms after 870ms; dot 200ms after 750ms; fade 1150ms after 750ms | linear / ease-out / cubic-bezier(0.3, 1.4, 0.5, 1) | Measured CSS |
| Route active | Speaker/route waves | Opacity 0 → 1 → 0, outer wave offset | 1600ms | ease-in-out, infinite | Measured CSS |
| Route view opens | Route panel content | Opacity 0 → 1, translateY 6px → 0 | 320ms | ease-out, both | Measured CSS |
| Stop added | Route list row | Background flash from soft blue to surface | 1600ms | ease-out | Measured CSS |
| Expand / collapse | Panels, sheets, sticky bars | Max-height / grid-rows / transform / padding / gap transitions | 300–500ms (320ms, 340ms, 350ms, 450ms, 500ms variants) | cubic-bezier(0.32, 0.72, 0, 1) | Measured CSS |
| Hover / focus | Cards, chips, buttons, links | Colour, border, opacity, transform, filter, shadow transitions | 120ms, 150ms, 160ms, 200ms, 250ms variants | ease; utility default cubic-bezier(0.4, 0, 0.2, 1) at 150ms | Measured CSS |
| Script-driven moves | Map/list/route updates | Web animations fired during capture; exact element mapping not recorded | 420ms rendered (140ms and 250ms script literals also present) | not recorded | Rendered capture + script literal |
| Scroll reveal | Section entrances | not recorded | not recorded | not recorded | Not observed |
| Page transition | Between views | not recorded | not recorded | not recorded | Not observed |

Reduced-motion: ribbon drift, breathing, wave, and hover lifts are disabled under `prefers-reduced-motion: reduce`; content remains fully usable static.

## Responsive

Breakpoints measured at 640px, 768px, 1024px, 1280px, and 1536px. Phones (below 640px): hero 68vh, header wraps with search on its own row, 20px gutters, route becomes a bottom bar with an expanding sheet (22px top radius), map stacks above the list, recently-added grid is one to two columns, neighbourhood pills stay swipeable. From 640px: hero grows to 84vh, gutters widen to 32px, search sits inline at about 260px, logo tile grows to 44px. From 1024px: list-and-map sit side by side, category and tour blocks spread into multi-column rows, sticky neighbourhood bar docks under the header once the ribbons scroll past. The 1280px content cap centres everything on wide screens; beyond 1536px only margins grow. Touch targets stay at least 40px; hover-only effects (row pause, pill lift) are gated behind hover-capable media so touch scrolling never sticks.

## What does not exist

No account system, sign-in, or saved-profile area. No booking, ticketing, pricing, or checkout. No real map tiles, geocoding, or live location tracking — the map is a labelled placeholder and "near you" is simulated. No comments, ratings, reviews, or user photos. No blog, news feed, or newsletter signup. No audio player beyond the decorative wave glyph. No dark-pattern pop-ups, exit-intent modals, or autoplaying sound. No second page is required: neighbourhood, stop, and tour detail are states of this single homepage build, and any detail view reuses the same header, palette, and route panel.

## Build

Build one self-contained page (semantic HTML, one stylesheet, one script; a utility-CSS layer is acceptable if the measured values above win). Structure: skip link, header (logo lockup, search with suggestions, theme toggle, route button), hero rows, discover ribbons, stops region (near you, explore categories, tours), recently-added grid, list-plus-map browser, route panel and bottom bar, footer with suggest form, share dialog. Seed a fictional dataset of roughly 48 stops across 12 neighbourhoods and 8 categories, each with name, neighbourhood, category, short description, and placeholder caption. Implement: theme toggle persisted to storage; live search filtering with suggestion dropdown and keyboard support; neighbourhood/category filtering with result counts; simulated near-you ordering; add/remove/reorder route with distance total, share-link copy, GPX download, shared-route notice and restore; suggest form composing a mailto. Duplicate ribbon and hero sets in markup for seamless loops, marking duplicates aria-hidden. Gate hover effects behind hover-capable media and all continuous motion behind reduced-motion checks. Keep placeholder boxes labelled and aspect-ratio stable so layout never shifts as content loads.

## Verify

Check at 390×844 and 1440×900: header wraps cleanly on phone and sits in one row on desktop; hero occupies about 68vh / 84vh respectively with rows drifting opposite ways and pausing on hover; discover ribbons loop seamlessly with no visible jump and pills lift on hover; search filters the list and count together; category and neighbourhood filters compose; route add/remove/reorder updates count, distance, bottom bar, and header badge, and survives reload; share dialog copies a `.example` link; suggest form opens a pre-filled mailto; theme toggle flips ground, surface, and ink while accents hold; reduced-motion stops drift, breathing, and lifts; keyboard-only pass reaches skip link, search suggestions, filters, route controls, and form with visible focus; no real place or person names appear anywhere; no pop-up interrupts the page.
