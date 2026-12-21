---
title: Swiftline Studio
sourceUrl: https://www.speeddial.design
siteType: Agency & Studio
author: tole
tags: subscription-design, sticky-hero, pricing-plans, product-design, one-page
---

# Swiftline Studio

## Role

You are a front-end developer building a one-page sales site for Swiftline Studio, a fictional one-person subscription design service for early-stage startup founders. The page is a single document with a floating pill navigation at the top right, a sticky left column that carries the pitch, and a longer right column that scrolls through work, services, benefits, process, a cost comparison, three pricing plans, an about block, and a small footer. Add nothing beyond this specification: no blog, no team grid, no contact form, no booking calendar, and no extra pages.

## Goal

One self-contained page that sells ongoing product-design support plainly and confidently. The left column stays in view while the right column tells the whole story, so the offer, the availability note, and the inquiry button are never out of sight. Every plan is currently unavailable, and the page says so honestly rather than hiding it. Work imagery, client logos, and the portrait are labelled placeholder panels, because no real photography, video, or logos are embedded. Motion is restrained: a measured fade-in on load, a measured sideways entrance for the work ticker, and plain state changes elsewhere where no timing was recorded.

## Rules

- Use only the fictional studio name, people, clients, and copy written in this prompt. Do not use any real brand, person, client, or logo.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every element settled and fully opaque at once, with no fade and no sideways entrance.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@swiftline-studio.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: mobile ticketing app screens".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Plan buttons are inert and state unavailability; nothing is submitted anywhere.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Off-white #fcfbfc: the page ground and card surfaces.
- Near-black #0f141a: primary text, headlines, and the inquiry button label.
- Blue-grey #536471: secondary text, captions, and quiet labels.
- Pale blue-grey #cfd9de: hairline borders on cards, dividers, and the pill navigation outline.
- Burnt orange #c15a00: the sparing accent — small markers, step numbers, and highlighted words.
- Pale green #ebffe5: the call-to-action and availability background tint.
- Fresh green #84e0a4: the availability dot and small positive markers.

Type is a neutral grotesque sans throughout: bold, tightly tracked headlines at large sizes; regular-weight body text with generous line height; and small, medium-weight labels for the pill navigation, section eyebrows, and buttons. Use a generic sans-serif stack only, with weight and size doing all the hierarchy work. Geometry: a wide two-column split with the narrower sticky column on the left, cards with modest rounding and hairline borders, fully rounded pill navigation and buttons, no shadows, and generous spacing between sections in the scrolling column.

## §2 Floating pill navigation

A fully rounded pill sits fixed at the top right, above the scrolling column, with a hairline outline on the off-white ground. It holds five small items in order: Services, Benefits, Process, Pricing, and More Work. The first four are in-page anchors to their sections; More Work is an inert placeholder link. The item for the section currently in view is highlighted with a filled background while scrolling; the timing of that highlight change is not recorded, so change it plainly. On narrow screens the pill remains at the top and may shrink its labels, but it never becomes a hamburger menu.

## §3 Sticky left column

The left column holds position while the right column scrolls. From top to bottom: a simple wordmark reading "Swiftline" with a small burnt-orange dot; a large bold headline, "A design partner for startup founders"; a short pitch paragraph explaining that senior product-design support helps early teams raise sooner, validate faster, and ship a credible first version without a full-time hire; an availability note on the pale green tint with a fresh green dot, reading "Currently unavailable for new projects"; a fully rounded inquiry button labelled "General inquiry" on the pale green tint with near-black text, pointing to hello@swiftline-studio.example; a small label, "Collaborators and clients", above a row of four labelled placeholder logo panels; and two short testimonials with invented names and roles — one from Mara Ellison, founder at Northloop, praising the speed of iteration, and one from Jonah Price, product director at Harbor Rail, praising the design-system work. Testimonial copy is written fresh for this fictional studio; keep each to two or three sentences.

## §4 Work showcase

The right column opens with a work slideshow: a wide placeholder panel labelled with the current project, previous and next arrow buttons at its sides, and a small position indicator. Stepping through slides is plain state change; no slide-transition timing was recorded, so do not invent one. Below the slideshow sit three short case-study summaries, each with a client name, a one-line outcome, and two or three sentences: exploring upcoming live-activity ideas with a rail-ticketing client's mobile team; leading that same client's multi-platform design system; and lifting a venue-management client's web and tablet presence. All client names are invented: Harbor Rail for the ticketing client and Lumen Yard for the venue client. No video is embedded; where a moving piece would sit, use a still placeholder panel labelled as such.

## §5 Services

A section eyebrow and heading, "Services", followed by an introductory statement that good design is what turns first users into returning ones, then two supporting paragraphs: one about partnering with founders in several time zones, and one about accelerating validation, pitching, and first builds. Below, a five-item capability list, each item a row separated by hairlines with a small burnt-orange marker: Product design; Web and mobile apps; Prototypes and interaction; Product websites; Design systems.

## §6 Benefits

A heading, "Benefits", and four cards in a two-by-two grid on wide screens, stacking on narrow ones. Each card has a short title and two or three sentences: asynchronous working across time zones with updates by chat and short recorded video; delivery of most requests inside two to three days; request management on a shared board where priorities can be reordered at any time; and the ability to pause the billing cycle when there is no active work and resume later without losing the remaining days.

## §7 Process and comparison

A heading, "Simple process", and three numbered steps in a row, each with a burnt-orange numeral: 1 Subscribe — choose a plan and join a private chat channel the same day; 2 Request — add unlimited design requests to the shared board, one active at a time; 3 Receive — get designs back in about two to three business days and iterate until they are right. Below the steps, a comparison strip: a heading about better results sooner, a paragraph contrasting the subscription with a full-time hire on cost, management overhead, and start speed, and two large figures side by side — an in-house hire shown above one hundred thousand dollars a year against the service shown from two thousand dollars. Keep the figures as round invented numbers in that spirit.

## §8 Pricing plans

A heading, "Flexible plans", and three plan cards. Founder: ongoing support for a single founder — unlimited design and prototyping requests, one active request at a time, delivery inside three days, chat communication, pausing allowed; include a short invented testimonial from Theo Bennett, founder at Lumen Yard. Growth: for faster-moving teams — everything in Founder with priority two-day delivery and website development added; include a short invented testimonial from Mara Ellison. Boost: a one-off five-day sprint — three mobile app screens, an editable design file, an interactive prototype, and one revision round, with a note that work starts Monday, revisions land Wednesday, and delivery is Friday. Every plan button is inert and labelled "Unavailable". Under the cards, four short reassurance items covering lower outlay than a hire, pausing at any time, simple terms, and no hidden fees, plus a small secure-payments note.

## §8A Motion Table

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero and scrolling stack fade in from near-invisible | Page load or reload | Left hero column and right scrolling stack | 1000ms | 800ms | spring, bounce 0 | Measured appear-animation data: opacity from near zero to full. No blur value was recorded, so only the fade is built. |
| 2 | Work ticker slides in from a sideways offset | Page load or reload | Desktop work ticker in the right column | 1000ms | 800ms | spring, bounce 0 | Measured appear-animation data: horizontal offset of 80px settling to zero at full opacity. |
| 3 | Mobile heading, pitch, client block, and ticker fade in | Page load at narrow width | Mobile variants of those blocks | 1000ms | 300ms | spring, bounce 0 | Measured appear-animation data for the narrow-layout variants. |
| 4 | Paired small labels crossfade and shift sideways | Hover over navigation-style links | Two stacked label layers inside the hovered item | 400ms | 0ms | smooth spring-like curve | Rendered capture recorded this pair repeatedly during the hover pass, with sampled opacity swapping between the layers and a sideways shift of 18px. Apply it to pill navigation labels; do not apply it to slideshow arrows. |
| 5 | Small text spans fade and rise in stagger | Hover pass over linked text | A row of five small spans | 300ms | 0ms, 50ms, 100ms, 150ms, 200ms across the row | smooth spring-like curve | Rendered capture recorded five spans per cycle at those staggered delays, sampled rising from an 8px vertical offset while fading in. The exact labelled element could not be isolated, so use this only for small linked labels and nowhere else. |
| 6 | Headline-scale spans fade in with a longer stagger | Page load or reload | Five spans in the opening text | 1000ms | 200ms, 280ms, 360ms, 440ms, 520ms across the row | smooth spring-like curve | Rendered capture recorded five spans at those staggered delays on load. Build the headline as five word spans using exactly this stagger, alongside row 1. |
| 7 | Slideshow arrows and buttons change shade | Hover | Arrow and button backgrounds | not recorded | not recorded | not recorded | Shade change observed; no timing value was isolated for the arrows themselves. Change shade plainly. |
| 8 | Pill navigation highlights the current section | Scrolling past a section | Pill item for the section in view | not recorded | not recorded | not recorded | Highlight follows the section in view; no separate timing was isolated. |
| 9 | Left column stays fixed while the right column scrolls | Page scroll | Left hero column | not recorded | not recorded | not recorded | Sticky layout behaviour, reproduced with sticky positioning. |

Rendered capture at desktop and mobile sizes confirmed rows 1 to 6 directly: the opening blocks faded from near-invisible to full opacity, the desktop work ticker settled from its 80px sideways offset, and the narrow layout used the shorter 300ms entrance delay. A generic 10000ms library handoff animation also appeared in capture; it is a library value, not a site motion, and is not built.

## §9 About and footer

An about block with a portrait placeholder panel labelled "Placeholder: studio portrait", a greeting heading in the spirit of "Hello, I am Alex", and two biography paragraphs about a decade spent partnering with founders and working across design and front-end engineering for web and native apps — all invented for this fictional studio. An email prompt and the address hello@swiftline-studio.example follow. The footer is a single small line with a copyright notice for Swiftline Studio and the current year. No builder badge or platform credit appears anywhere.

## Responsive

One layout breakpoint at 1000px was measured. At and above it, the two-column layout applies with the sticky left column. Below it, the page stacks into a single column: wordmark, headline, pitch, availability note, inquiry button, client block, then the work ticker and every right-column section in the same order, with benefit cards and plan cards stacking full width and the process steps stacking vertically. The narrow-layout entrance fade uses the shorter measured delay in the motion table. Honest limits: the narrow layout was characterised from measured breakpoint and variant data rather than a full visual pass at every width, so exact narrow spacing, pill label sizing, and slideshow proportions are reasonable interpretations, not verified values. Nothing overlaps or scrolls horizontally at 390px wide.

## What does not exist

No second page; every section is an anchor on the one document. No contact form, booking flow, newsletter signup, or account system. No real photography, video, logos, or portrait — labelled placeholder panels only. No cookie or consent banner, popup, chat widget, award badge, or platform credit. No pricing checkout; every plan button is inert and says unavailable. No blog, team grid, careers page, or social feed. No dark-mode toggle is built, even though a dark surface token exists in the measured data.

## Build

Build one self-contained page with no external requests: inline styles and a small inline script for the slideshow stepping and pill highlight only. Use semantic landmarks, real buttons for the slideshow arrows, and anchor links for the pill items. The load fade and ticker entrance use the measured durations and delays from the motion table, with a smooth ease-out curve standing in for the spring where a spring is unavailable, disclosed here as a stand-in. Placeholder panels use the measured palette at partial opacity with a visible label. Keep the sticky column sticky only above the breakpoint.

## Verify

Check that the pill navigation anchors reach Services, Benefits, Process, and Pricing; that the left column stays put while the right column scrolls on a wide screen; that the slideshow arrows step between panels and update the indicator; that every plan button reads "Unavailable" and does nothing; that the only contact address ends in .example; that no hex value appears outside the seven measured colours; that the load fade runs once at the measured duration and delay and is skipped under reduced motion; and that at 390px wide the page is a single column with no horizontal scrolling and no overlapping text.
