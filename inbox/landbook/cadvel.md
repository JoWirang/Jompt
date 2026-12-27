---
title: Verdara Data Cost Consultancy Landing Page
sourceUrl: https://cadvel.com
siteType: Agency & Studio
author: tole
tags: data consultancy, cost measurement, dark green, tabs, landing page
---

# Verdara Data Cost Consultancy Landing Page

## Role

You are a senior front-end engineer and visual designer. Recreate, as a single self-contained page, the structure, rhythm, and visual character of a boutique data-engineering consultancy homepage: deep green and warm cream bands, very large tight-tracked headlines, numbered problem tabs with an auto-advancing progress line, an approach sequence, two fixed-price entry offers, a case-study carousel, industry tabs, and a large-type footer. Every name, company, figure, place, and line of copy below is fictional and must be used as given; do not substitute real brands, real customers, real platforms, or real product names.

## Goal

Build a convincing homepage for "Verdara", a fictional consultancy that measures what a data problem costs before proposing any fix. A visitor should grasp three things within one screen: data should drive value rather than cost; the firm works on cloud data platforms and observability tooling; and the first step is a cost calculation, not a broad transformation programme. The page is a marketing surface only. There is no working calculator, no real booking system, no client portal, and no live data behind any control.

## Rules

- One page, one scroll. Navigation items may open the described menu panels, but no control navigates to a real external service; use in-page anchors or placeholder links on a `.example` domain, for example `https://verdara.example/services`.
- Media is represented by clearly labelled placeholder boxes with a short caption inside, such as "Placeholder: muted looping abstract data-flow visual". Never hot-link imagery, never draw a real logo, and never imitate a real customer's mark; partner and client names appear as plain fictional wordmarks in type only.
- Keep the palette to the measured values in §1. Do not add gradients that introduce new hues, and do not use stock-photo colour washes.
- Type is a neutral grotesque sans for both display and body copy. Do not name or load a proprietary typeface; use a system sans stack.
- Do not add a cookie banner, a consent dialog, a chat widget, a newsletter pop-up, or a discount modal. None of those belong in the build.
- Motion follows §8A only. Where a row says "not recorded", use a plain instant state change or a conservative fade with no invented timing claim in comments or copy.
- Respect reduced-motion preferences: with that preference set, reveals and tab transitions become instant, auto-advance stops, and any looping visual stays still.
- Every interactive element is reachable by keyboard, shows a visible focus ring, and exposes its expanded or selected state where it toggles a panel or tab.

# Replica Specification

## §1 Palette and type

Measured colours, and the only hex values allowed in the build:

- Deep green ink `#0A1F1A` — headline and body copy on light grounds, darkest band and footer ground, primary button fill.
- Warm cream `#F5F3EE` — light band ground, copy on deep green, card ground on dark bands.
- Mid green `#2F7A4D` — progress line, small status accents, active-tab underline, occasional highlight word. A signal, not a surface.
- Forest panel green `#15362E` — raised panels and cards sitting on the deep green ground.
- Warm stone `#E3E0D5` — secondary panel fill, hairline-adjacent blocks, quiet card ground on cream.
- Pale sage `#DDE1E0` — muted diagram panels, placeholder fills, inactive tab ground.
- White `#FFFFFF` — card ground on cream, copy on mid green, input ground.

Hairlines, muted copy, and panel edges are tints or low-opacity versions of the colours above; do not introduce a separate grey hex. Cream copy sits directly on deep green with no overlay; deep green copy sits directly on cream, stone, and sage.

Type character: display headlines are a clean grotesque sans at very large sizes (the hero approaches five rem and above on wide screens), weight near medium, line-height near 1.0, tight negative tracking, mixed case, and short line lengths so each headline breaks into two or three stacked lines. Body copy is the same family at a comfortable reading size with line-height near 1.4 and slight negative tracking. Eyebrows and section labels are small, uppercase, and letter-spaced. Index numbers ("01" to "05") are large, light, and tabular in feel. Buttons are sans, medium weight, mixed case, in pill or softly rounded rectangles. Footer statement type is oversized, uppercase, and tight.

Layout character: a wide outer margin, generous vertical spacing between bands, hairline rules separating rows, flat fills, modest corner rounding, and alternating deep-green and cream bands. Nothing is glassy, nothing floats with a heavy shadow, and there is no decorative blur. Diagrams are flat line-and-node drawings suggested by labelled placeholders.

## Header and navigation

A slim top bar sits above the hero on the cream ground. Left: the fictional wordmark "Verdara" in medium sans beside a small square mark drawn with CSS. Centre or right, in order: Home, Cost measurement, Services, Industries, How we work, Blog, About. Far right: a filled deep-green pill button "Book a call". The bar is separated from the hero by a hairline and stays in place while scrolling; on narrow screens the links collapse behind a menu button that opens a full-width panel with the same items stacked.

Services opens a wide menu panel with five rows, each row a small line-icon placeholder, a bold name, a one-line promise, and a trailing arrow: "Data modelling and lineage — One number everyone trusts"; "Performance and cost optimisation — Cut waste, keep performance"; "Real-time monitoring and anomaly detection — Know before your users do"; "Data platform migration and reconciliation — Move fast, lose nothing"; "AI data preparation and observability — Data your models can rely on". A final row reads "Want to learn more? — All services". Industries opens a similar panel with five rows: "Energy and EV — Energy, grid and charging data"; "Manufacturing — Production, quality and maintenance data"; "Finance — Financial reporting and transaction data"; "Retail and e-commerce — Sales, inventory and customer data"; "Logistics and transport — Shipment, fleet and warehouse data". A quieter grouped column lists Company links (About, How we work, Technologies, Case studies, Contact) and "Certifications and partnerships". Only one panel is open at a time; Escape closes it and returns focus to its trigger. Panel open and close timing follows §8A.

## Hero

The hero is a deep-green band. A muted, looping abstract visual fills or backs the band, represented by a labelled placeholder: "Placeholder: slow abstract flow of lines and nodes suggesting data pipelines, deep green on darker green, no text". The headline reads, over two lines: "Your data should drive value. Not costs." Beneath it, one paragraph: "Data engineering and consulting for cloud warehouses and streaming platforms. We help companies speed up analytics, cut infrastructure costs and build data they can trust." Two calls to action follow: a filled cream pill "Calculate the cost" and a quiet outlined pill "See our work".

Below the calls to action, a proof strip on the forest panel green carries one measured claim in smaller type: "A recent retail assessment identified an estimated 40,000 in monthly savings within six weeks, primarily through analysis of idle warehouse space and overlapping cloud pipelines." Keep the figure as plain fictional copy with no currency symbol attached to a real place or client. The hero visual's own motion is not recorded; if it moves at all in the build, it drifts slowly and stops entirely under reduced motion.

## Five buyer pains

Eyebrow: "Five buyer pains". Headline: "Five data problems we get hired to fix". Below, a tab interface with five tabs in a row, each labelled with a short pain name: "Late detection", "Fragmented data", "Conflicting numbers", "Unexplained spend", "Data not ready for AI". A thin progress line under the tab row tracks the active tab and fills over the auto-advance interval described in §8A; a small Pause/Play toggle sits beside the tabs and honestly labels its state.

Each panel pairs a large index number ("01" to "05"), a bold statement, one supporting sentence, and a text link to the matching service, all fictionalised as follows:

1. "Data failures become more expensive when they are discovered too late." — "We measure the cost and duration of failures before they are detected and resolved." — link "Real-time monitoring and anomaly detection".
2. "Data spread across systems creates duplicate infrastructure, manual work, and additional operating costs." — "We measure the cost of running, moving, reconciling, and maintaining data across systems." — link "Data platform migration and reconciliation".
3. "Conflicting reports create manual reconciliation, repeated analysis, and delayed decisions." — "We measure reconciliation costs and the impact of decisions delayed by conflicting numbers." — link "Data modelling and lineage".
4. "Platform costs grow without a clear connection to the workloads and outcomes they support." — "We measure which workloads, queries, storage, and services are driving cost." — link "Performance and cost optimisation".
5. "AI models consume time and infrastructure without reaching production because the underlying data is not ready." — "We measure the cost of stalled development and identify the data gaps that must be closed before production." — link "AI data preparation and observability".

Tabs advance automatically on the §8A interval, pause while the panel is hovered or focused, support arrow-key navigation, and never trap focus. Beside or beneath each panel, a flat diagram placeholder in pale sage is labelled per pain, for example "Placeholder: timeline diagram showing a failure detected late".

## About and approach

A cream band. Eyebrow: "About us". One paragraph: "Verdara is a boutique data engineering consultancy. We help enterprises reduce costs, improve performance, and deliver measurable business value across cloud warehouses, streaming platforms, and observability tooling." No city, country, or real platform is named.

Next, eyebrow "Our approach" and the headline "We only fix what we can measure", followed by: "We measure what your problem costs before we propose anything. If the savings will not cover the cost of fixing it, we say so and stop there." Three numbered approach cards sit in a row on white, divided by hairlines:

- "Baseline" — "We establish where the problem starts, what it affects, and what it costs. You get the number and the method behind it."
- "Root cause" — "We identify what is driving the problem: architecture, workload, cost, data quality, or process. Until the cause is clear, implementation is guesswork."
- "Proof" — "We measure the change on your data, in your environment. You keep the result and method; where implementation is in scope, the code stays in your repository."

## Two entry offers

Eyebrow: "Two entry offers". Headline: "Start with one defined problem and a measurable baseline". Supporting line: "Start with a fixed-price assessment focused on one costly problem. Expand only if the findings justify it." Two large cards side by side, one on deep green with cream copy and one on warm stone with deep-green copy:

- "Diagnosis" — "We start with interviews and an architecture review, using production data only if the agreed scope requires it. You leave with a calculated cost and clear priorities." — link "Read more".
- "Measurement pilot" — "One process or one source, with a working proof built in your cloud. You keep the result, method, and reusable code. Implementation beyond the pilot is agreed separately." — link "Read more".

Under the cards, a band headed "Senior expertise stays close to the work" with three short statements in columns: "We build each delivery team around the problem, required skills, architecture, and scope."; "We start with one defined problem, not a broad transformation programme."; "We work alongside your IT team, under NDA and with access agreed for each stage." A fourth line notes platform fluency in generic terms only: "We work with leading cloud warehouses and observability platforms, and use other technologies where the workload requires them."

## Case studies

Eyebrow: "Case studies". Headline: "Every project leaves a number behind". Supporting line: "Some clients remain unnamed. We publish the industry, the situation, the measured result, and the calculation method. We identify the company only with its consent."

A horizontal carousel of four cards, each with an industry eyebrow, a bold fictional title, a result sentence with one oversized figure, a sage diagram placeholder, and a "Read full story" link. Previous and next arrow buttons sit above the track; the track shows a partial next card on wide screens. Entries:

1. Eyebrow "Logistics and transport" — "Tank Fleet Visibility and Utilisation" — "Fleet utilisation rose from 37% to 53% year on year and gross profit per tank-day by 21%, after tank status, lease costs and sales decisions were connected in one view."
2. Eyebrow "Retail" — "Sales Data Reconciliation and Cloud Cost Assessment for an International Retail Group" — "40,000 in potential monthly cloud savings identified in a six-week assessment, seven CRM systems reconciled with ERP and accounting, and key reports generated 40% faster."
3. Eyebrow "Finance" — "Secure Data Sharing for an International Payments Technology Company" — "More than 4 TB shared across three core tables in one business day, with no duplicate storage and no separate data-transfer pipeline."
4. Eyebrow "Manufacturing" — "Migrating a Manufacturing and Retail Data Warehouse to a Streaming Platform" — "Query performance and out-of-memory failures resolved on 20 years of sales data, with stable pipelines across datasets of more than 300 million rows."

Below the track, a quiet link reads "See use cases". Carousel movement follows §8A; it rewinds rather than looping endlessly, and keyboard arrows work only while the carousel is in view and focused.

## How we work

A deep-green band. Headline: "You can stop after the first stage. We designed it that way." Supporting line: "The first stage gives you a decision, whether or not you continue with us." Three tabbed or stacked stages, each with a flat line-diagram placeholder showing a path that can stop or continue:

- "Fixed-price assessment" — "We start with a fixed-price assessment focused on one costly problem. After that, you decide whether the findings justify further work."
- "Decision based on evidence" — "If the findings do not justify further work, we stop rather than recommend work the evidence does not support."
- "The knowledge stays with you" — "Code, documentation, and knowledge stay with your team. When the scope includes implementation, the code stays in your repository."

Selecting a stage slides an indicator line to it and plays the matching diagram segment; the segment playback itself is not recorded, so the placeholder may simply crossfade or swap instantly. A following cream sub-band carries the statement "The cost of bad data rarely appears on the balance sheet" and three rows: "Wasted hours." with copy about engineering time spent maintaining pipelines and reconciling reports; "Unexplained infrastructure costs." with copy about cloud resources that cannot be connected to workloads or owners; "Customer impact." with copy about delayed or incorrect information damaging retention. A highlighted aside reads: "Why does it matter? At a 3% net margin, operational waste equal to 1% of revenue can reduce annual profit by roughly one-third." Closing lines: "Our work starts by exposing that hidden invoice." and "Because the most expensive decision is the one nobody made." One filled pill button: "Book a 30-minute call".

## Industries

Eyebrow: "INDUSTRIES". Headline: "Where data, operations, and regulation meet". A second tab interface, visually echoing the buyer-pains tabs but without auto-advance, with five tabs: "Energy and EV", "Manufacturing", "Finance", "Retail and e-commerce", "Logistics and transport". Each panel pairs one statement, a "Learn more" link, and a sage placeholder labelled for that industry:

- Energy and EV — "For utilities, suppliers and charge point operators."
- Manufacturing — "Production data split between planning, factory and operator systems, plus packaging-waste and sustainability reporting requirements."
- Finance — "Access control for people and autonomous agents, and the requirement for every number in a report to be fully reproducible."
- Retail and e-commerce — "Several sales systems around a single ERP, seasonality, and margin calculated per product, per channel and per promotion."
- Logistics and transport — "Costs that arrive by invoice after the order closes: waiting-time charges, detention, freight corrections, surcharges."

No regulation, vendor, or system is named. Tab behaviour matches the pains tabs minus the progress line and pause toggle.

## Closing call to action and newsletter

A deep-green band. Headline: "Start with one costly problem." Supporting line: "We measure its cost and define the scope through a fixed-price assessment, then recommend what, if anything, to build." Two actions: a filled cream pill "Book a 30-minute call" and a quiet outlined pill "Case studies".

Beside or below, a newsletter block headed "Our perspective, straight to your inbox" with one email input and a submit button. Microcopy: "By subscribing, you agree to receive Verdara updates. See our Privacy Policy." The form is decorative: submitting shows an inline success message "Thank you! Your submission has been received!" without sending anything anywhere, and an invalid address shows "Oops! Something went wrong while submitting the form." Input ground is white with deep-green copy.

## Footer

Deep-green ground, cream copy. An oversized uppercase statement spans the width: "VERDARA IS A BOUTIQUE DATA ENGINEERING COMPANY. WE START BY MEASURING THE COST OF ONE PROBLEM, THEN RECOMMEND WHAT, IF ANYTHING, TO DO NEXT." A large fictional wordmark "Verdara" in type sits beside a simple arrow mark drawn with CSS. Link columns: Services (the five services), Industries (the five industries), Company (About, How we work, Technologies, Blog, Contact, Case studies). Contact line: `hello@verdara.example`. Quiet links: "Privacy policy" and "Certifications and partnerships". Social links are plain text labels "LinkedIn", "X", and "Facebook" pointing at `.example` placeholders, with no drawn logos. A final hairline row carries "© 2026 Verdara. All rights reserved." No street address, registration number, or tax identifier appears anywhere.

## §8A Motion Table

Capture evidence: live CDP animation capture at 1440×900 and 390×844. Desktop recorded 363 raw events, of which 244 started events are genuine page motion (one consent-dialog transition excluded; no consent or popup control was clicked or hovered). Mobile recorded 148 raw events, of which 48 started events are genuine. Every duration below is a measured CDP value; anything the capture did not observe is "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / focus | Header navigation links | Background colour and opacity crossfade together | 220ms | ease | CDP capture, desktop |
| Menu open / close | Services, Industries, and About menu panels | Panel transform and opacity animate together; visibility flips after the close | 320ms (visibility delay 320ms) | cubic-bezier(.22,1,.36,1) | CDP capture, desktop |
| Menu open / close | Menu trigger icon | Icon transform animates; filter crossfades separately | 260ms transform, 180ms filter | cubic-bezier(.22,1,.36,1) transform, ease filter | CDP capture, desktop |
| Scroll into view | Headings, cards, rows, footer newsletter block (reveal targets) | Fade in while rising; same-row items stagger, capped at the largest delay shown | 650ms desktop (delays 0/75/150ms), 500ms mobile (delays 0/45ms) | cubic-bezier(.22,1,.36,1) | CDP capture, desktop and mobile |
| Auto-advance timer | Active pain panel progress line | Progress line fills, then the next pain tab activates | 8000ms | linear | CDP capture, desktop and mobile |
| Scroll into view | Entry-offer card background | Background opacity crossfade | 300ms | cubic-bezier(.4,0,.2,1) | CDP capture, desktop |
| Tab change (pains and industries) | Incoming panel, active tab label, indicator line | Panel and indicator change | not recorded | not recorded | Not observed in capture |
| Stage select (how we work) | Indicator line and diagram segment | Indicator moves; segment swaps | not recorded | not recorded | Not observed in capture |
| Accordion toggle (where used) | Expanding row, answer, icon | Height and fade change; icon rotates | not recorded | not recorded | Not observed in capture |
| Carousel arrow / keyboard | Case-study track | Slides by one card, rewinding at the ends | not recorded | not recorded | Not observed in capture |
| Page scroll | Whole page | Any smoothed scrolling | not recorded | not recorded | Not observed in capture |
| Hero load | Hero headline, copy, actions | Entrance treatment beyond the reveal row above | not recorded | not recorded | Not observed in capture |
| Ambient | Hero background visual | Slow looping abstract motion | not recorded | not recorded | Not observed in capture |
| Hover | Cards, arrows, service rows, buttons other than header links | Any lift, arrow shift, zoom, or colour crossfade | not recorded | not recorded | Not observed in capture |

Reduced motion: reveals, tab and panel transitions, carousel sliding, and smoothed scrolling are disabled or instant; the pains auto-advance and its progress line stop and the toggle reads "Play" in a disabled state; the hero visual holds still.

## Responsive

Measured stylesheet breakpoints sit near 991px, 767px, and 479px, with type and spacing scales stepping down at each. A mobile capture at 390×844 completed and recorded genuine motion (see §8A); the layout reading below still follows those stylesheet rules.

- Wide (above roughly 991px): full tab rows, three approach cards in a row, two offer cards side by side, carousel showing a partial next card, smoothed scrolling active for fine pointers.
- Medium (roughly 768–991px): headline sizes step down, approach and offer cards stack or pair up, tab rows may scroll horizontally with the active tab scrolled into view, header links begin collapsing.
- Small (roughly 480–767px): single-column stacking throughout, hero headline near 2.5rem, pains and industries tabs become a horizontally scrollable row, carousel shows one card at a time, footer columns stack, the oversized footer statement wraps to several lines.
- Very small (below roughly 480px): tighter margins, buttons may go full width, index numbers shrink, and no horizontal page scroll is allowed; only the tab rows and carousel track scroll sideways.
- Reveal duration shortens on mobile (500ms) per §8A; hover-only effects must have tap and focus equivalents, and tap targets stay comfortably large.

## What does not exist

- No cookie banner, consent dialog, or consent-settings surface of any kind.
- No working cost calculator, booking flow, client login, dashboard, or live data feed.
- No real company, client, partner, platform, regulation, city, or person is named; no real logo, photograph, or video file is used.
- No street address, company registration number, tax identifier, or real email address.
- No pricing table, checkout, cart, or payment surface.
- No chat widget, pop-up offer, exit modal, or autoplaying sound.
- No blog index, article page, or service detail page; those labels are menu items and placeholder links only.
- No dark-mode toggle; the green and cream bands are fixed sections, not a theme switch.

## Build

- Single self-contained page; semantic landmarks for header, main sections, and footer; one `h1` in the hero and a sane heading order after it.
- Tabs use proper tab semantics with arrow-key movement, visible focus, and panels labelled by their tabs; the pains auto-advance pauses on hover, focus, and reduced motion, and exposes its Pause/Play state.
- Carousel is a labelled region with previous/next buttons, keyboard support while in view, and no infinite loop.
- All imagery is labelled placeholder boxes in the §1 palette; the hero visual is a placeholder panel, never an embedded external video.
- Links point to in-page anchors or `.example` placeholders only; the newsletter form validates locally and sends nothing.
- Motion implements §8A exactly where a duration is given and uses instant changes where a row says "not recorded"; no timing values appear in comments or copy beyond §8A.
- Colour use stays inside the seven §1 values, with tints and opacity variants derived from them.

## Verify

- Confirm §8A durations match the measured capture values and that rows marked "not recorded" use instant state changes with no invented timing.
- Check that no real brand, platform, client, place, regulation, address, or identifier appears anywhere in the build, and that every external-looking link uses a `.example` domain.
- Count hex values in the build: only the seven §1 values may appear.
- Walk the page by keyboard alone: menus, both tab sets, carousel, accordion rows, form, and footer links are all reachable with a visible focus ring, and Escape closes menus.
- Enable reduced motion and confirm reveals are instant, auto-advance is stopped, the carousel jumps without sliding, and scrolling is unsmoothed.
- Resize through roughly 1200px, 900px, 700px, and 390px widths: no horizontal page scroll, tab rows scroll internally, cards stack cleanly, and the footer statement wraps without clipping.
- Submit the newsletter form empty, with an invalid address, and with a valid-looking address; confirm the two inline messages and that no network request is made.
