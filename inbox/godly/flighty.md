---
title: Northbound Journey Companion
sourceUrl: https://flightyapp.com
siteType: Tech & SaaS
author: tole
tags: travel-app, live-alerts, dark-ui, phone-mockups, testimonials
---

# Northbound Journey Companion

## Role
You are a front-end developer building a fictional marketing page for a mobile travel companion that watches a traveller's itinerary, predicts disruption, and sends clear alerts before the carrier does. The page must feel like a polished consumer product site: confident, data-rich, warm, and immediately understandable, with phone-shaped product previews carrying most of the storytelling.

## Goal
Create one long scrolling landing page that moves a visitor from curiosity to a free download. Open with a bold promise and a cluster of live-looking notification cards, then explain delay prediction, tower-level disruption data, fast alerts, effortless import, sharing with loved ones, a lifetime travel record, and live airport conditions. Close with social proof, a large user-count claim, and a simple final call to action. All names, quotes, routes, people, and figures in the replica are fictional placeholders.

## Rules
- Build a single self-contained page with placeholder imagery only; do not hotlink real product screenshots, logos, press marks, or app-store badges.
- Every outbound link points to an `.example` address, for example `https://download.northbound.example`.
- Do not reproduce any cookie, consent, or privacy banner, popup, or settings dialog.
- Keep copy in the spirit of the specification below, written fresh for the fictional product; do not copy real marketing text, reviews, or award names.
- Motion timings come only from the measured table in §8A; anything marked "not recorded" must not be given an invented duration.

# Replica Specification

## §1 Palette and type
Measured palette, seven values maximum:
- Signal blue `#0099FF` — primary accent, links, active states, route lines, and key data highlights.
- Near-black violet `#05010D` — deepest section background and footer ground.
- Deep navy `#010A1A` — gradient partner for dark hero and airport sections.
- Paper `#FAFAFA` — light section background.
- White `#FFFFFF` — cards, phone screens, and text on dark grounds.
- Black `#000000` — headline text on light grounds and phone hardware frames.
- Go green `#039855` — on-time, landed, and positive status accents.

Type by character, not by name: a clean, neutral grotesque sans with tight tracking for headlines and interface text; a refined old-style serif, used sparingly in italic, for editorial pull-quotes; a compact monospace for airport codes, times, and data labels; and a casual handwritten style for small annotation notes beside product cards. Headlines are large, bold, and tightly leaded; body copy is comfortable and plain-spoken; status labels are small, uppercase, and widely tracked. Cards use generous corner radii around 20px, soft shadows, and hairline borders at low black opacity.

## §2 Promo strip and navigation
A slim dark strip sits above everything announcing a fictional annual travel-record edition, with a short "Get yours" link at the right. Below it, a sticky navigation bar carries a simple plane-mark logo and wordmark on the left, centre links for Pricing, Gift Cards, Passport, Airports, and Help Center, and a pill-shaped "Get the app" button on the right. Secondary links (About, Press, Support, Businesses) appear in a quieter row or menu. On narrow screens the centre links collapse away and only the logo, a compact download pill, and a menu affordance remain; the exact open-menu behaviour is not recorded.

## §3 Hero — the promise and the alert cluster
The hero opens on a dark navy-to-near-black gradient. A huge two-line headline promises "the truth when you travel", followed by one paragraph explaining real-time updates, the fastest alerts, and delay predictions, plus a shorter mobile version of that paragraph. Two fictional award laurels sit beneath as quiet proof. Around and below the copy, a scattered cluster of phone-style notification cards floats at slight angles: a loved one landed early with sunny weather, a gate change with terminal and gate, a departed-gate taxiing notice, a good-morning on-time greeting, check-in opening, a 45-minute delay, a landed message, a rescheduled departure, and a baggage belt assignment. Each card has a small app glyph, a bold title, one line of detail, and a route label in monospace. Under the cluster, three stage tabs — Preflight, At the airport, After landing — suggest the journey timeline, with a Download button nearby. Use fictional airport codes and times throughout.

## §4 Press quotes
A light band carries five short fictional press-style pull-quotes in the serif italic, each attributed to an invented outlet name rendered as a simple text wordmark. Keep them to one line each on desktop, stacking on mobile, with generous whitespace and no logos.

## §5 Delay intelligence
A light section headed by a claim about knowing everything about a flight, with an introductory paragraph. Three feature blocks follow, each pairing copy with a phone preview card: first, seeing why a flight is delayed by tracking the inbound aircraft a day ahead; second, machine-learned delay prediction for late-arriving aircraft hours before the carrier speaks; third, tower-direct disruption data, illustrated by a fictional ground-stop advisory card naming thunderstorms, a grounding window, and an extension probability. Alternate text and preview sides on desktop; stack preview under text on mobile.

## §6 First to know, pro data, and import
Three further feature rows continue the rhythm. "First to know" emphasises instant, unfiltered alerts for delays and gate changes. "Pro data, plainly shown" shows gate, departure, baggage belt, and booking code at a glance on one dense but legible phone screen. "Import in seconds" shows trips arriving from calendar, email, and a fictional itinerary service, ending with a friendly "give it a try" call to action. Each row keeps one idea, one preview, and short copy.

## §7 Sharing with loved ones
A warm section about sharing journeys with friends and family. Copy explains adding loved ones once so they are notified automatically, choosing who sees what, and receiving well-timed notifications about their flights. Preview cards show a parent flying today with departure countdown and a take-off notice with arrival time. A small note mentions sharing a good-looking story card to social apps, shown with a placeholder image only.

## §8 Lifetime travel record
A darker, celebratory section presents a fictional "passport" of flying history: total distance around the Earth, worst delay, most-flown aircraft, favourite seats and classes, and total time lost to delays. Present these as a scrollable hall-of-fame stack of stat cards and placeholder imagery, with copy noting that past flights can be imported. Keep the tone playful rather than analytical.

## §9 Live airport conditions
Return to the dark navy ground for a live-airport section: thousands of fictional airports with live arrivals, departures, delays, and operational performance. Show a grid or ticker of monospace airport codes, a warnings card listing disruptions from hail and de-icing to strikes and taxiway congestion, a friendly leaderboard of "runway regulars" among friends, and a broadcast "TV mode" feature with a Go Live button and a placeholder video panel. Muted looping placeholder video panels are acceptable here; their playback timing is not recorded.

## §10 More reasons, testimonials, and closing
A compact two-up block covers family sharing for up to five members and privacy-first handling of travel history. Then a testimonial wall: many short fictional reviews and social posts in masonry columns, each with an invented name, date, star row or handle, and two to five lines of praise about early delay warnings and rebooking in time. A "View more" control sits under the wall. Follow with a very large user-count figure in the millions, a final "Have a nice flight" heading, one line saying the product handles the details across phone, tablet, desktop, and watch, and a free-download button. The footer lists Product, Compare, and Company link columns, a line saying the team works from three fictional cities, and standard legal links — all pointing to `.example` addresses, with no consent dialog attached.

## §8A Motion Table
Evidence priority: rendered capture first, then measured stylesheet values, then script literals. The homepage stylesheet contains no transition, animation, or keyframe declarations, and the main script contains no duration literals, so every timing below comes from rendered capture at desktop and mobile sizes.

| Trigger | Element | Effect | Duration | Delay | Easing |
| --- | --- | --- | --- | --- | --- |
| Page load | Hero and section containers | Fade in while scaling up from about half size and settling to full opacity | 360 ms | 0 ms, 100 ms, or 200 ms stagger | linear |
| Page load | Lead hero container | Fade and settle into place | 460 ms | 0 ms | linear |
| Scroll into view / hover | Feature cards and hover-state containers | Soft rise-and-fade reveal with a long, gentle tail | 650 ms | 0 ms | sampled ease-out curve (fast start, very long settle) |
| Scroll into view | Secondary reveal elements | Same soft reveal, slightly quicker | 500 ms | 0 ms | sampled ease-out curve |
| Hover | Small interactive elements | Subtle state change | 200 ms | 0 ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Hover / state change | One larger interactive element | Subtle state change | 300 ms | 0 ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Page load | One hero container | Long linear progression observed alongside the load reveal; its exact visual purpose is not recorded | 10000 ms | 0 ms | linear |
| Click | Buttons, tabs, menu, View more | No click targets were exercised in capture | not recorded | not recorded | not recorded |
| Ambient | Looping video panels, any marquee or ticker | Present in markup; playback motion not measured | not recorded | not recorded | not recorded |

Sampled computed styles confirm the load reveal: opacity rises from near zero to one while transform settles from a reduced scale to none on desktop; on mobile the same elements fade with little or no scale. Respect reduced-motion preferences by showing final states immediately.

## Responsive
Measured breakpoints cluster around 1200 px, 840 px, and 790 px. At desktop width (1440×900 capture, page height about 14331 px) feature rows alternate side by side, the notification cluster spreads wide, and testimonials form multiple columns. In the tablet band (roughly 790–1199 px) columns narrow, the cluster tightens, and some rows stack. At mobile width (390×844 capture, page height about 17663 px) everything becomes a single column: navigation collapses to logo plus download pill, the hero uses its shorter paragraph, notification cards stack with slight rotation preserved, feature previews sit under their copy, airport codes wrap into a denser grid, and testimonials become one column. Keep tap targets comfortable and never let monospace data labels overflow their cards.

## What does not exist
- No cookie, consent, or privacy banner, popup, or settings dialog anywhere in the replica.
- No real brand name, logo, press mark, award name, review, person, route, or app-store badge.
- No working account system, booking flow, live flight data, search form, or checkout; every control is a placeholder link to an `.example` address.
- No pricing table, gift-card purchase flow, or help-centre content beyond navigation labels.
- No invented animation timings: unmeasured interactions stay "not recorded" in §8A.

## Build
Build one semantic page: promo strip, sticky header, hero, press band, feature sections in the order above, testimonial wall, closing call to action, and footer. Use CSS custom properties for the seven palette values, fluid type with clamp(), and grid/flex layouts that collapse at the measured breakpoints. Phone previews are pure CSS frames with placeholder screens; notification and stat cards are styled articles. Implement reveals with an intersection observer applying the §8A durations and easings, staggered by 100 ms steps where specified, and disable them under reduced-motion. All imagery is local placeholder shapes, gradients, or inline SVG; all links use `.example` hosts.

## Verify
Check at 1440×900 and 390×844: the hero promise, alert cluster, and stage tabs read clearly; no horizontal scrolling; navigation collapses cleanly on mobile; every section appears in order; the palette uses no more than the seven measured values; reveals run at 360/460/500/650 ms with the specified delays and hover states at 200/300 ms; reduced-motion shows final states; no consent banner exists; no real brand words appear outside the source reference; and every link resolves to an `.example` address.
