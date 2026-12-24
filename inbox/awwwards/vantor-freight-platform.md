---
title: Vantor — One Freight Platform for Shippers and Carriers
sourceUrl: https://madarplatform.com/en
siteType: Tech & SaaS
author: tole
tags: logistics, saas, dark, webgl, scroll-story
---

# Vantor — One Freight Platform for Shippers and Carriers

## Role

You are a senior front-end engineer and motion designer building a single-page marketing homepage for a fictional freight-technology company. The fictional client is "Vantor", a unified logistics platform that connects shippers and carriers with live tracking, automated compliance paperwork, an open freight marketplace, and in-platform payments. Every name, company, person, number, place, and sentence in this specification is invented for the build; do not substitute any real logistics brand, customer, or slogan.

## Goal

Recreate the feeling of a dark, cinematic, scroll-driven SaaS homepage: a deep-navy canvas, a glowing WebGL-style globe/route visual behind the hero, oversized light-weight grotesque headlines, glassmorphism telemetry cards pinned over the visual, and a long pinned "chapter" sequence in which four product pillars replace each other as the visitor scrolls. Below the story sit a customer logo marquee, three key figures, one wide case-study panel, a demo-request form, and a footer with two large navigation cards. The page must feel engineered and calm: measured flicker-in character reveals, 300–600 ms eased transitions, hairline borders, small 5 px corner radii, and generous negative space. Nothing is playful; everything reads like an operations console rendered as marketing.

## Rules

- Build one self-contained page (semantic HTML, one style block, one script block) unless the host framework dictates otherwise; no external images, fonts, or libraries are required. The hero visual may be a canvas 2D / WebGL approximation or a labelled placeholder panel with drawn route arcs — it must never hotlink real photography or map tiles.
- All media are labelled placeholder boxes: a bordered rectangle with a centred caption such as "Placeholder — customer logo, recycling group". Customer logos are fictional wordmarks set in type, not image files.
- Links use fictional destinations on the `.example` domain (for example `https://vantor.example/platform`) and email uses `hello@vantor.example`. Never use a real domain.
- Do not add any cookie banner, consent dialog, newsletter popup, chat widget, or age gate. None of those exist in this design.
- Motion timings in §8A are measured values; reproduce them as written. Anything marked "not recorded" must be implemented with a tasteful default and must not be presented as measured.
- Keep the palette to the seven measured colours in §1. Tints must be opacity variants of those colours, not new hues.
- Type is described by character only. Use a neutral Swiss-style grotesque sans stack for everything; do not embed proprietary font files and do not name a commercial typeface.
- Accessibility: visible focus rings in the orange accent, `prefers-reduced-motion` disables the preloader draw, character flicker, marquee, and pinned chapter cross-fades (chapters become a normal stacked list), all interactive elements are real buttons or links, the menu and dropdowns are keyboard-operable with Escape to close, and form fields keep visible labels.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, used exactly):

- Platform navy: `#172E64` — the primary dark background, header theme, and text colour on light sections.
- Deep navy: `#060A3D` — the alternate, darker background for the hero depths, footer, and gradient falloff.
- Signal orange: `#FF6340` — primary accent: call-to-action fills, progress bars, active pins, eyebrow markers.
- Ember orange: `#FB441A` — the darker orange used for button hover fills and pressed states.
- Orchid violet: `#A65DB4` — secondary accent for gradient glows, chapter highlights, and small data marks.
- Sky tint: `#89AEFF` — pale blue for pin glows, route lines, and soft highlights on navy.
- White: `#FFFFFF` — text on dark, light-section background, glass-card borders and fills at low opacity.

Derived usage: glass cards are white at 5–10% opacity with a 15–25 px backdrop blur and a white hairline at 10–20% opacity; muted text on navy is white at 40–60%; hairlines on light sections are navy at 5–20%; the hero glow blends orchid violet and sky tint at low opacity over deep navy. No other hex values may appear; form error states use ember orange rather than a separate red.

Type character:

- One neutral Swiss-style grotesque sans throughout, in light and regular weights only; hierarchy comes from scale, not boldness.
- Display headlines are very large (roughly 64–120 px on desktop, fluid), light weight, tight line-height around 1.0, slightly negative letter-spacing, sentence case, often broken into two or three stacked lines with one word per line in the hero.
- Chapter headlines sit around 40–64 px light; card titles around 20–24 px regular; body copy 15–18 px, line-height about 1.5, muted at 60–70% opacity, measure roughly 55–65 characters.
- Small labels, telemetry readouts, and footer meta are 11–13 px, sometimes uppercase with modest letter-spacing, with tabular numerals for speeds, temperatures, and figures.
- Key figures are display-size light numerals with a small regular-weight caption beneath.

Layout system: a fluid grid with wide side margins (about 4–6vw on desktop, 20 px on mobile), sections separated by hairlines or by a background shift between navy, deep navy, and white, small consistent 5 px corner radii on cards and buttons, and pill shapes reserved for small status chips and pin labels. The hero story is pinned: the visual stays fixed while chapter layers cross-fade over a tall scroll track.

## §2 Preloader

On first load a full-screen deep-navy preloader covers the page: a thin line-drawn geometric mark (an abstract orbit/route glyph built from three sliding rectangular blocks and a stroked path) draws itself in white and orange over about two seconds, then the overlay lifts away and the hero is revealed. The page background behind it is already navy, so there is never a white flash. If scripting is unavailable or reduced motion is preferred, the preloader is skipped entirely and content is simply present. Keep it non-blocking: it must never trap keyboard focus or delay interaction beyond its draw.

## §3 Header and menu

A fixed header sits over the hero in the dark theme: left, the fictional wordmark "vantor" in lowercase white with a small orange route-dot; right, a single prominent "Get Started" button with a chevron. Activating "Get Started" opens a dropdown panel (glass, blurred, hairline border) with three rows — "Open Transport Market", "Get a Demo", and "Download Fleet & Driver App" — each row a link with a small arrow that slides on hover. A slim custom scrollbar/progress rail hugs the right edge of the viewport, its fill tracking overall page progress in orange. As the visitor scrolls into light sections the header theme inverts to navy text on white; the transition is a colour cross-fade, not a slide. A full menu (opened from a compact button beside "Get Started" on smaller widths) lists Platform, Marketplace, Case Studies, Company, Contact, plus "Platform Login" and a language toggle labelled "EN / AR" as inert fictional controls.

## §4 Hero — pinned chapter story

The hero is a tall pinned scroll sequence over a dark WebGL-style visual: a slowly rotating wireframe globe / route network with glowing arcs and node points in sky tint, orchid violet, and orange, vignetted into deep navy. In front of it, layers cross-fade chapter by chapter while a vertical progress rail of eleven small segments fills segment by segment.

Opening layer: three small glass telemetry cards float around the edges — "Shipment Efficiency / Load Optimization / 100% Shipment Fulfillment / On time", "Driver Compliance / Driving Licence Valid / Work Permit Verified", and "Vehicle & Route / Route Optimized / Operating Card Valid / Inspection in 120 days" — while seven small map pins with pill labels show live-feeling readouts such as "Speed 54 km/h", "Temperature 38°C", "Humidity 31%", and "Weight 16 tons". Centre stage, the headline stacks one word per line: "Unified / Freight / Platform", followed by a short paragraph: "Unlock measurable performance with real-time insight, automation, an open marketplace, and digital payments — the freight network, rebuilt in the open." Characters of each headline flicker in with a stepped opacity animation, staggered per character.

The story then advances through four chapters, each with a large two-line headline, a row of glass feature cards (title, two-to-three-sentence copy, "Read More" text-arrow link), and the same globe visual re-lit per chapter:

- Chapter one, "Real-Time / Intelligence": five cards — Live Shipment Tracking and Monitoring; Driver Behaviour Analysis; Government Services Integration; Automated Route Planning and Optimisation; Complete Range of KPIs. Copy stresses sensor telemetry, driver scorecards, automatic compliance documents, live-traffic routing, and a panoramic KPI dashboard.
- Chapter two, "Instant In-Platform / Payments": two wider cards — Digital Wallet and Digital Invoicing — about split-second settlement on delivery confirmation and automatically generated, verifiable invoices.
- Chapter three, "Open Freight / Marketplace": two cards — Access to a Wide Network of Carriers & Shippers (mention a fictional pool of "over 12,000 validated trucks") and Dynamic Pricing and Auctions (acceptable price ranges, automatic bidding, market-median guidance).
- Chapter four, "Frictionless / Integration": two cards — Augmenting Existing Logistics Systems and Full Operational Interoperability (microservices, open API, order creation and permits automated across systems).

Before the chapters, an introductory panel repeats the platform name as a headline with one paragraph explaining that the platform adds visibility, automation, government-service integration, marketplace, and payments on top of existing infrastructure "in a matter of days — no rip-and-replace required". Cards enter with opacity/transform transitions and a brief flicker; inactive chapter layers are fully hidden, not merely transparent, so screen readers meet one chapter at a time in DOM order.

## §5 Customer marquee — "Driving Leaders Forward"

A light or navy section headed "Driving Leaders Forward" contains an infinite horizontal marquee of customer cards. Each card is a hairline-bordered rectangle holding a fictional wordmark placeholder (for example "Placeholder — logo, Verdant Recycling Group"), the company name in regular weight, and its sector in muted small text: Recycling, Energy, Consumer Goods, Building Materials, Healthcare, Supply Chain, Food & Beverage, Petrochemicals. Eight fictional customers repeat in a continuous loop that translates linearly and wraps seamlessly; the loop pauses on hover and is static under reduced motion. Cards are wide (roughly 260–460 px depending on viewport) with the logo area left-aligned and a thin divider line above the sector label.

## §6 Key figures

A restrained band headed "Key Figures" with three statistics in a row, separated by hairlines: "12k — Platform Users", "640 — Fleet Providers", "1.4M+ — Shipments Registered". Numerals are display-size light grotesque; captions are small and muted. Figures may count up when scrolled into view, but the final values must be present in the DOM for assistive technology regardless of animation state.

## §7 Case study

One wide case-study panel headed "Case Studies": a large placeholder visual area (labelled "Placeholder — cement plant fleet at dawn, wide shot") beside or above a headline such as "Northgate Cement — a Giant Leap in Productivity", a paragraph describing automated shipment scheduling, load-permit generation, accurate load data, and digital payment management for a fictional building-materials producer, and a "Learn More" text-arrow link to `https://vantor.example/case-studies/northgate-cement`. The panel uses the glass/hairline treatment on navy, with the image area carrying a subtle orchid-to-navy gradient wash.

## §8 Request a demo

A section headed "Request / a Demo" in two stacked lines, with a side note "For other enquiries, contact us at hello@vantor.example" and a form card titled "Request a demo". Fields, each with a visible label and required asterisk where marked: First Name*, Last Name*, Phone Number* (prefilled with a fictional dialling prefix), E-mail*, Company Name*, Request Type* (select, "Select one…"), Region of Operations (select), Shipments per Month (select with ranges "Less than 100", "100 to 500", "500 to 1000", "More than 1000"), and Comment with the hint "How can Vantor help you?". Below, a line "By clicking Submit you agree to our Privacy Policy terms" with fictional `.example` links, and a full-width orange Submit button that darkens to ember on hover. On submit, validate client-side, show inline errors in ember orange, and replace the form with a thank-you state: "Thank you! We will get back to you soon." No data leaves the page.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals; anything unobserved is "not recorded" and must not be presented as measured.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Page load | Preloader line mark | Stroke draws itself (dash offset sweep), two line phases | 1000–2000 ms | cubic-bezier(0.7, 0, 0.3, 1) per stylesheet; rendered effect easing reported linear | rendered capture + measured CSS |
| 2 | Page load | Preloader blocks | Three blocks slide horizontally in sequence, then content/background fade away | 1000–2000 ms blocks; 1000 ms exit fade | cubic-bezier(0.7, 0, 0.3, 1) blocks; cubic-bezier(0.6, 0, 0.4, 1) exit | rendered capture + measured CSS |
| 3 | Chapter becomes active | Headline characters | Stepped opacity flicker per character, staggered 10 ms per character | 200 ms per character | cubic-bezier(0.7, 0, 0.3, 1) per stylesheet; rendered effect easing reported linear | rendered capture + measured CSS |
| 4 | Element reveal | Hero intro card / panels | Opacity flicker-in through stepped intermediate values | 300 ms | cubic-bezier(0.7, 0, 0.3, 1) per stylesheet; rendered effect easing reported linear | rendered capture + measured CSS |
| 5 | Scroll | Chapter layers | Cross-fade with slight transform as pinned story advances | 600 ms | cubic-bezier(0.7, 0, 0.3, 1) | measured CSS |
| 6 | Hover / press | Buttons and links | Background shift and arrow-icon slide | 250 ms background; 300–600 ms arrow transform | ease (background); cubic-bezier(0.7, 0, 0.3, 1) (arrow) | rendered capture + measured CSS |
| 7 | Hover | Glass cards / pins | Transform and backdrop-blur/border emphasis | 400 ms | ease | measured CSS |
| 8 | Idle loop | Customer marquee | Continuous horizontal translation, seamless wrap | 24000 ms per loop, infinite | linear | rendered capture + measured CSS |
| 9 | Menu / dropdown open | Get Started dropdown | Grid-rows expansion of the menu panel | 300–600 ms | cubic-bezier(0.7, 0, 0.3, 1) | rendered capture + measured CSS |
| 10 | Accordion / select expand | Rows | Grid-rows / max-height expansion | 350–600 ms | cubic-bezier(0.7, 0, 0.3, 1) | measured CSS |
| 11 | Page transition | Outgoing / incoming view | Outgoing view rises 25svh while fading out; incoming view fades in | 600 ms each | linear at effect level | rendered capture + measured CSS |
| 12 | Idle / reveal | Hero globe / route visual | Canvas fades in; slow rotation and arc glow pulsing thereafter | 600 ms fade-in; rotation not recorded | ease for fade-in | rendered capture (fade) |
| 13 | Scroll | Custom scrollbar / progress rail | Rail fades to visible; segment fill advances with chapter progress | 300 ms fade; fill not recorded | ease for fade | rendered capture (fade) |
| 14 | Form submit | Thank-you state | Form swaps to confirmation message | not recorded | not recorded | unobserved |

The dominant easing across the stylesheet is cubic-bezier(0.7, 0, 0.3, 1), with cubic-bezier(0.6, 0, 0.4, 1) as the secondary curve for menus and clip reveals; standard durations cluster at 200, 300, 400, and 600 ms. A script literal of 220 ms with the same primary easing was also measured for a small UI toggle.

## §9 Footer

Above the footer proper, two large navigation cards sit side by side — "Platform" and "Marketplace" — each a tall hairline/glass panel with a big light headline, a short line of copy, and a "Get Started" text-arrow link; hovering lifts the border emphasis and slides the arrow. The footer itself is deep navy: left, the wordmark and a short line; centre columns of links — Open Transport Market, Get a Demo, Download Fleet & Driver App, Platform Login; Platform, Marketplace, Case Studies, Company, Contact; right, Privacy Policy, Terms of Service, and the inert "EN / AR" language toggle. A bottom hairline row carries "© 2026 Vantor Freight Technologies (fictional)" and the contact email `hello@vantor.example`. All footer links point to `.example` destinations.

## Responsive

Desktop (1440×900) is the reference: pinned hero story, floating telemetry cards at the edges, five-card chapter rows wrapping to a grid, marquee cards at their widest, figures in three columns, form beside its heading. At tablet widths the telemetry cards tuck closer to the headline and chapter cards go two-up. On mobile (390×844) the layout becomes a single column: headline words stack full-width, telemetry cards become a horizontally swipeable strip, chapter cards stack vertically with the pinned sequence shortened (or unpinned into a normal stacked list if pinning harms usability), pins reduce to the three most important readouts, marquee cards narrow, key figures stack, and the form goes full-width with 16 px inputs to avoid zoom. Breakpoints in the measured stylesheet cluster around 568, 668, 980, 1200, 1440, and 1920 px, several combined with aspect-ratio conditions; approximate them with width breakpoints at 640, 980, and 1440 px. A landscape-phone prompt ("Please rotate your device") exists in the reference design; do not reproduce it as a blocking overlay — the layout must simply work in landscape. Touch targets stay at least 44 px; hover-only reveals must have tap equivalents. Honesty note: desktop motion above is rendered-verified, but a rendered mobile pass could not be completed (repeated timeout), so the mobile layout is specified from the measured breakpoint system and mobile-specific motion timings are not recorded.

## What does not exist

- No cookie or consent banner, popup, chat widget, or age gate.
- No pricing table, plan comparison, or checkout — this is a demo-request funnel only.
- No blog, news list, careers board, or team directory on the homepage.
- No real customer logos, real map tiles, live tracking data, or real company names; every mark and figure is fictional.
- No light/dark mode toggle for the visitor; section themes are fixed by design.
- No search box, account dashboard, or logged-in state; "Platform Login" is a plain outbound link.
- No video hero and no autoplaying audio anywhere.

## Build

Build a single page with semantic landmarks (header, main, sections with labelled headings, footer). Implement the pinned chapter story with a tall scroll track and sticky stage, cross-fading chapter layers at measured thresholds and filling the eleven-segment progress rail; provide the stacked fallback for reduced motion and no-JS. Draw the hero visual on canvas (wireframe globe, route arcs, glowing nodes) or as an inline SVG approximation in the seven palette colours; it must degrade to a static gradient panel without scripting. Character flicker is achieved by splitting headline text into per-character spans with a 10 ms stagger — keep the unsplit text accessible via aria-label and aria-hidden on the spans. The marquee duplicates its list once for a seamless loop and pauses on hover/focus. The form validates locally and swaps to the thank-you state without any network call. Keep all copy fictional, all links on `.example`, and all media as labelled placeholders or type-set wordmarks.

## Verify

- Palette audit: only the seven §1 hex values appear; tints are opacity variants.
- No real brand, customer, person, place, or domain appears anywhere; every link and email uses `.example`.
- Preloader draws and clears without trapping focus; with reduced motion it never appears.
- Scrolling the hero advances all four chapters and the progress rail; keyboard and screen-reader users can reach every card's link in order.
- Headline flicker staggers per character at 10 ms and settles fully opaque; no text remains at partial opacity.
- Marquee loops seamlessly, pauses on hover, and is static under reduced motion.
- Key figures read correctly with animation disabled.
- Form: required-field errors are announced, invalid submit keeps entered values, valid submit shows the thank-you state, and nothing is transmitted.
- At 390×844 there is no horizontal scroll, inputs are at least 16 px, and the chapter story remains usable; at 1440×900 the pinned stage never overlaps the header.
- No cookie banner, popup, chat widget, pricing, or search appears at any viewport.
