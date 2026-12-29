---
title: Solace Gallery — Contemporary Art Beyond the Centre
sourceUrl: https://goodman-gallery.com
siteType: Art, Culture & Media
author: tole
tags: gallery, contemporary-art, exhibitions, editorial, minimal
---

# Solace Gallery — Contemporary Art Beyond the Centre

## Role

You are a senior front-end engineer building a faithful, self-contained recreation of an international contemporary art gallery homepage. Use only fictional branding and copy supplied below. The fictional gallery is Solace Gallery, with rooms in three fictionalised city locations and an online programme. Do not use any real gallery, artist, exhibition, fair, or person names anywhere in the build.

## Goal

Recreate a stark white, image-led gallery homepage: a slim utility header with menu, search, currency and account actions; a full-viewport hero pairing a huge two-part statement with artwork imagery; quick-entry cards for an anniversary timeline, an online initiative and film screenings; a current-exhibitions list; shop and screening feature bands; news rows; a featured film; an initiative section; a what's-on list; a collector account call to action; and a dense locations-and-links footer. The page should feel quiet, spacious, museum-like, and confident — artwork first, chrome almost invisible.

## Rules

- Single self-contained page; no external images, fonts, or scripts. Media are labelled placeholder boxes only, e.g. `[Placeholder: large contemporary artwork photograph, full-bleed]`.
- All links point to `https://solace.example/...` paths and any email shown uses an `.example` address such as `hello@solace.example`.
- Never add a cookie or consent banner, popup, chat widget, pricing table, or testimonial carousel — none of those belong in this build.
- Respect `prefers-reduced-motion`: disable entrance fades, split-word rises and hover scaling for those users.
- Keep copy fictional and generic; do not copy real headlines, artist names, exhibition titles, addresses, phone numbers, or dates tied to real shows.

# Replica Specification

## §1 Palette and type

Measured colours (use exactly these, no others for core surfaces): pure white page background `#ffffff`, near-black ink `#000000`, hairline light grey `#e9e9e9`, soft panel grey `#f2f2f2`, mid grey secondary text `#878787`, dark grey body text `#484848`, and pale divider grey `#d2d2d2`. Artwork placeholders may use muted neutral tones derived from these greys only; colour comes from the (placeholder) art, never from UI chrome.

Typography is a two-family system described in words only: a clean neutral grotesque sans for navigation, labels, dates and body copy, and an elegant old-style serif reserved for the second line of the hero statement and occasional display accents. Headlines are large, tight-leaded and left-aligned; eyebrow labels are small, uppercase, letter-spaced grey sans; dates and locations sit in small grey sans under titles. Body text is modest (around 15–17px) with generous line-height.

## §2 Header navigation

A slim fixed header on white with a hairline bottom border. Left: a "Menu" button and a "Support" link. Centre: a simple wordmark placeholder `[Placeholder: Solace Gallery wordmark]`. Right: "Search", a currency selector showing a symbol plus code (e.g. "£ GBP"), "Subscribe" and "Account" actions. A thin news-feed ticker strip may sit above the header with short rotating headlines and a "Loading…" state. Opening Menu reveals a full overlay panel: primary links Artists, Exhibitions, Fairs, Films, Screenings, Gift Store, Available Works, About, Contact; secondary links Curatorial Initiatives, Advisory, Secondary Market, What's On, News, Press; plus Follow and Subscribe rows. A short intro line in the overlay invites visitors to browse available artworks, view pricing on selected works, and purchase through the online shop. On mobile the header collapses to Menu, wordmark, Search and Account.

## §3 Hero statement

A full-viewport hero. A very large two-part headline: first line in grotesque sans, "Beyond the Centre"; second line in serif italic-feel display, "Making art since 1968". Words are split into individually animated units on load (see §8A). Behind/beside the headline sits a full-bleed artwork placeholder `[Placeholder: monumental contemporary artwork in a white gallery space]` with a muted video-style panel option. Two quiet actions sit near the headline: "Collect Art Online" and "Current Exhibitions", plus a small "Scroll Down" cue at the lower edge. Directly under the hero, three quick-entry cards in a row: (1) "60th Anniversary Timeline — Tracing six decades through selected artists, exhibitions, projects and milestones — View"; (2) "Southern Exchange — View the online exhibition from our curatorial initiative for exchange across the Global South — Discover"; (3) "Screenings — A monthly presentation of artist films, documentaries and moving-image works, available for a limited time — Watch". Each card is a labelled image placeholder with title, one sentence, and a text action.

## §4 Current exhibitions

Section heading "Exhibitions" with a "See All" link at the right. Four exhibition cards in a row (stacking on mobile), each: large artwork placeholder, exhibition title, subtitle line, city, and date range in grey. Fictional entries: (1) "How to Live Together | North Room" — "Solace at 60" — Harbour City — 14 Nov – 23 Jan; (2) "How to Live Together | South Room" — "Solace at 60" — "Bay City" — 26 Nov – 31 Jan; (3) "How to Live Together | West Room" — "Solace at 60" — "Mill City" — 19 Nov – 23 Jan; (4) "Southern Exchange: This Is Where You Are" — Online — 01 Nov – 28 Feb. Below the grid, two wide feature bands: a shop band "Artist Plates — 60th Anniversary Edition — Shop Now" over a product placeholder, and a screenings band "Solace Screenings" with two paragraphs about a curated film programme celebrating sixty years and an "Explore the Programme" action, followed by an anniversary band "Solace at 60 | How to Live Together — Explore Now".

## §5 News and featured film

Section heading "News" with "See All". Two news rows plus one shop card: each row has a category eyebrow (News / Feature), a date, and a headline — fictional examples: "Solace announces a new Senior Director and Global Head of Curatorial Affairs" and "Inside the radical sixty-year legacy of a gallery that started in one room"; third card "The Art of Gifting — A festive edit — Shop Now" with a product placeholder. Then a "Featured Film" section: a wide 16:9 placeholder `[Placeholder: artist in conversation, film still]` with eyebrow "In Conversation", title "In Conversation: Mara Ellison and Tomas Rey", a runtime label such as `28"02`, and a "See All" link.

## §6 Initiative and what's on

An initiative section titled "Southern Exchange": two sentences explaining it is a curatorial initiative launched in 2015 to foster exchange across the Global South, now a quarterly online programme connecting artists across the Global Majority; a line "The current exhibition is curated by …" and an "Explore Now" action, beside a large placeholder. Then "What's On" with "See All" and copy "Find out about current exhibitions, forthcoming events and public programmes." Two event rows: eyebrow (Solo Exhibition / Museum Show), title, venue and city, date range — fictional venues only. Finally a collector call-to-action band on soft grey: heading "Create an account to start collecting artworks", one sentence "Explore artworks, view pricing, purchase with ease, and manage your preferences.", and a dark "Create Account" button.

## §7 Footer

A large footer. Top: five location blocks — Bay City, Harbour City, Mill City, Northport (contact only), and a reservation-only lodge analogue "Sable Plains" — each with Address, Contact (`hello@solace.example` style per-city addresses), an "(Open Now)" indicator, and opening hours by weekday. Then a newsletter block: heading "Newsletter", line "Be the first to know about our events, exhibitions, artists and much more", email input and "Subscribe" button, plus a "Follow" row of social text links. Below: link columns Gallery (Artists, Exhibitions, Fairs, Films, Screenings, Gift Store, Available Works, FAQs), Company (About, Contact, Curatorial Initiatives, Advisory, Secondary Market, What's On), Headlines (Press), My Solace (My Account, My Enquiries (0), My Cart (0)), and Legals (Terms of Use, Privacy Policy, Online Terms of Sale, Modern Slavery Statement, Cookie Policy, Cookie Settings). Bottom: three address blocks with "Get Directions" links and a small copyright line. All links use `https://solace.example/...`.

## §8A Motion Table

Evidence priority used: rendered CDP animation events first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded; no durations are invented. Loading-skeleton pulse and preloader artefacts observed in capture are excluded from the build motion below.

| Trigger | Element | Effect | Duration / easing (measured) |
|---|---|---|---|
| Page load | Hero headline split lines | Transform rise/settle of each headline line | 800ms, cubic-bezier(0.165, 0.84, 0.44, 1) |
| Page load | Hero action buttons row | Opacity fade-in | 800ms, linear |
| Scroll / image enters viewport | Artwork and exhibition images | Opacity fade-in as each image loads/reveals | 500ms, linear |
| Scroll / hover | Picture and video panels | Filter transition (soften/sharpen) | 100ms, ease-out |
| Hover (desktop) | Exhibition and feature card imagery | Gentle scale-up of the image inside its frame | 750ms, cubic-bezier(0.25, 1, 0.5, 1) |
| Hover | Nav and text links (underline pseudo-element) | Underline transform sweep | 200ms, ease |
| Hover | Hero call-to-action blocks | Opacity shift | 100ms, linear |
| Click Menu / currency | Overlay and selector panels | Height/opacity panel transition in stylesheet | 600ms, cubic-bezier(0.4, 0.4, 0.1, 1) height with 600ms linear opacity (stylesheet-measured; panel open not separately confirmed in rendered capture) |
| Ambient / looping background motion | — | Not recorded as build motion; only loading-skeleton pulses were observed and they are excluded | Not recorded |
| Reload | Hero sequence | Not separately recorded; build may replay the load sequence | Not recorded |

Stylesheet dissection also showed common opacity transitions of 200ms and 300ms linear, colour transitions of 500ms cubic-bezier(0.4, 0.4, 0.1, 1), and transform transitions of 500ms cubic-bezier(0.25, 1, 0.5, 1), which support the table above.

## Responsive

Verified at desktop 1440×900 and mobile 390×844 viewports: desktop shows the full header, full-viewport hero, three quick-entry cards and four exhibition cards across; mobile collapses the header to Menu / wordmark / Search / Account, stacks cards and exhibition entries full-width, and roughly multiplies page height. Stylesheet breakpoints cluster at 481px and 769px (with a 1025px step), so implement stacking below 769px and two-column layouts between 481px and 1024px; intermediate widths were not directly observed in rendered capture, so do not claim pixel fidelity there. Touch targets should stay at least 40px tall on mobile.

## What does not exist

No cookie/consent banner, no marketing popup, no pricing table, no testimonial or logo wall, no chat widget, no dark-mode toggle, and no autoplaying sound. Do not add any of these.

## Build

Build one static page (semantic header, nav, main, section, article, footer elements) with inline CSS only. Use the seven measured colours from §1, serif/sans system stacks described in words, labelled placeholder boxes for every artwork, film and product image, fictional copy as specified, and `https://solace.example/...` links throughout. Implement the menu overlay with button + panel markup, keyboard-focusable, closing on Escape and outside click. Add the §8A motion exactly as tabled, gated behind `prefers-reduced-motion: no-preference`.

## Verify

Check: (1) no real gallery, artist, or exhibition names appear anywhere; (2) every link is a `solace.example` destination and every image is a labelled placeholder; (3) hero split-word entrance and hover transitions run at the §8A timings; (4) at 390px wide the header collapses, cards stack, and nothing overflows horizontally; (5) at 1440px wide four exhibition cards sit in one row and footer columns align; (6) reduced-motion users see content immediately with no fades or rises; (7) no banner, popup, pricing table, or chat widget exists on the page.
