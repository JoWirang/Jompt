---
title: Ostral Command
sourceUrl: https://arcks-demo.webflow.io/
siteType: Tech & SaaS
author: tole
tags: operations-platform, dark-hero, live-dashboard, logistics, b2b-saas
---

# Ostral Command

## Role

You are a front-end developer building a one-page marketing site for Ostral Command, a fictional operations-intelligence platform for supply-chain, logistics, and asset-heavy teams. The page is a single long scrolling homepage: a dark navy hero with a top navigation bar, a headline and two buttons on the left, and a large warehouse photograph panel on the right carrying small floating callout pills and an overlapping statistics card; then a white trusted-by logo row; a coverage section with a two-photograph row and a three-card grid whose cards contain small charts; a capability section built around a cloud of sixteen tag chips; a three-step method row; an outcomes section with three large statistics; a closing call-to-action block; and a four-column footer. Build exactly that page and nothing beyond it: no pricing table, no blog index, no customer-story pages, no sign-up form, no chat widget, and no extra sections invented to fill space. Every name, company, figure, and line of copy in this prompt is fictional and is the only copy the page may carry.

## Goal

One self-contained page that feels like a calm control room for a busy physical operation. The top of the page is deep navy and photographic, with dotted concentric circles faintly visible in the background, white headline type, and small white data pills floating over the warehouse image as if live readings were pinned to the scene. Below the hero the page turns light: white and pale grey surfaces, dark text, restrained cards, small bright chart accents in blue and green described in words, and generous spacing so each section reads as one clear idea. Motion is quiet and exact where it was measured in rendered capture: navigation links and buttons change colour over 250ms with an ease curve, and nothing else on the page was observed to move with a measurable timing. Sections therefore rest in their final, fully readable state; do not add scroll-triggered fades, slides, counters, marquees, or parallax with invented timings. No external assets are loaded, no audio plays, and every photograph is a labelled placeholder panel.

## Rules

- Use only the fictional brand, company names, figures, and copy written in this prompt. Do not substitute real companies, real product names, or real customer logos anywhere on the page.
- Keep the palette to the four measured hex values listed in the palette section. White, pale grey, and the small bright blue and green chart accents are described in words only; mix them from the measured colours at partial opacity or use plain white and greys, and never introduce additional hex values for shadows, gradients, borders, charts, or placeholder fills.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for section reveals, the dotted-circle background, chart drawing, or statistic counters.
- Respect reduced-motion preferences: when reduced motion is requested, the 250ms colour transitions become instant state changes and every element is simply present and readable.
- All links point to in-page anchors or to addresses ending in .example. The contact address, if shown, is hello@ostral-command.example.
- Photographs are labelled placeholder panels naming what belongs there, for example "Placeholder: warehouse aisle, worker guiding a forklift between tall racking". Never embed real photography.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Figures are part of the fictional copy and must match this prompt exactly, including commas, percent signs, and downward arrows.

# Replica Specification

## §1 Palette and type

Measured colours, and only these four hex values:

- Near-black navy #050a21: the hero background, the deepest ground on the page, and the colour behind the navigation bar and hero copy. This is the one colour-to-surface mapping that was directly measured; treat it as fixed.
- Deep blue #0a1a54: a secondary dark blue for raised dark surfaces, the closing call-to-action field, and the filled state of primary buttons on hover where a blue fill is needed.
- Blue-black slate #0f1b2e: dark text on light surfaces, card headings, footer text, and the darkest lines inside charts.
- Dark green #114e0b: the green chart accent family, used sparingly for positive-trend lines, small status dots, and downward-cost indicators inside cards.

Everything else is described in words. Body sections sit on white and very pale grey. Hero text is white, with secondary hero text in a muted blue-grey mixed from white over the navy at partial opacity. Callout pills and the overlapping statistics card are white with dark slate text. Small bright blue and bright green accents appear inside the card charts; render them by mixing the measured deep blue and dark green toward white, or by labelling the chart, rather than by adding new hex values. Hairlines and card borders are pale grey. The dotted concentric circles in the hero are white dots at low opacity over the navy.

Typography by character only, never by name. Headlines are a large, bold, plain grotesque sans-serif with tight leading and slightly tight letter spacing, set in sentence case. Body copy is a regular-weight plain sans-serif at a comfortable reading size with relaxed leading. Eyebrow labels above section headings are small capital sans-serif with wide letter spacing. Figures inside cards and the outcomes statistics use a tabular, mono-flavoured numeral style so digits align; small data labels such as the callout pills and the statistics-card caption are tiny capitals with wide tracking. Navigation links and buttons are medium-weight sans-serif, smaller than body copy. There is no serif and no display face anywhere on the page.

## §2 Navigation

A single horizontal bar sits at the very top of the page, on the navy hero ground, with no separate background band, border, or shadow separating it from the hero. On the left is the wordmark "Ostral" in white, bold, plain sans-serif, modest in size. In the centre are five links in white, evenly spaced: "Platform", "Solutions", "Pricing", "Customers", "Journal". On the right are two actions: a plain text link "Sign in" and a filled white pill button "Book a demo" with dark slate text. The bar is one row tall with comfortable vertical padding, and the centre links stay centred as a group rather than spreading across the full width.

The one measured interaction in the bar is a colour change: navigation links transition their text colour over 250ms with an ease curve and no delay when hovered, moving from white toward a bright blue described in words. The filled "Book a demo" button in the bar was likewise observed shifting from white toward bright blue on hover; give it the same 250ms ease colour transition, applied to its background and text colour together, which matches the button behaviour measured at the small viewport. Do not add underlines, dropdown menus, mega-menus, or a sticky shrink effect; none were recorded. On narrow screens the centre links collapse behind a menu button at the right of the bar — a menu button was present at the small viewport — while the wordmark stays left; the exact open-menu layout was not recorded, so present the five links and two actions as a simple stacked list on the navy ground with no invented slide timing.

## §3 Hero

The hero fills the first screen on the near-black navy ground. Behind everything, faint dotted concentric circles radiate across the navy, drawn as rings of small white dots at low opacity, denser toward one side of the hero and fading into the background. The pattern is static: its exact behaviour was never verified beyond still screenshots, and no movement was measured, so render it as a fixed decorative background with no rotation, pulsing, or drift.

The hero is two columns. The left column carries, top to bottom: a large bold white headline, "Watch every depot, supplier and system in one live view", wrapping over three or four lines; a paragraph of muted blue-grey body copy, "Ostral pulls live data from depots, suppliers, fleets and systems into a single command view, so teams can head off delays, trim costs, and keep the operation moving."; and a row of two buttons. The primary button is a filled white pill, "Book a demo", with dark slate text. The secondary button is an outlined pill with a pale border and white text, "See how it works". The buttons sit side by side with a modest gap, left-aligned under the paragraph. In rendered capture the hero buttons changed background colour, text colour, and border colour together over 250ms with an ease curve and no delay; apply exactly that to both buttons on hover, the primary filling toward bright blue and the secondary brightening its border and text. No other hero hover behaviour was recorded.

The right column is a large rounded-corner photograph panel. Its placeholder label reads "Placeholder: warehouse interior, worker in a hi-vis vest guiding a forklift between tall racking, pallets stacked behind". Over the photograph float three small white callout pills with dark slate capital text and thin leader lines pointing into the scene: "STOCK" near the upper area, "ALERT" toward the middle, and "FLEET" lower down. Each pill is a small rounded rectangle with a tiny status dot, and each leader line is a hairline ending in a small dot on the photograph. Overlapping the bottom-left corner of the photograph, half on the image and half on the navy, is a white statistics card: a tiny capital caption "DATA SOURCES CONNECTED" above a large bold figure "1,450+". The card has rounded corners and a soft shadow mixed from the navy at partial opacity. The pills and card are static overlays; no floating, pulsing, or counting animation was measured for them, so they rest in place.

## §4 Trusted-by logo row

Directly below the hero, on a white ground, is a quiet logo row. A small capital eyebrow, centred or left-aligned above the row, reads "TRUSTED BY LEADING OPERATIONS TEAMS" in muted grey. Beneath it, six fictional company wordmarks sit in one evenly spaced row in muted grey capital letters, each in a plain sans-serif with slightly different weight or spacing so they read as distinct logos without any drawn marks: "HALVOR", "SOLMERE", "TAVION", "ORPHEK", "LUMARA", "CASTELLAN". The row is generous in height with the wordmarks vertically centred, and there are no dividers, boxes, or hover effects recorded for it. The wordmarks are text only; do not draw logo symbols, and do not make the row scroll or marquee.

## §5 Coverage

The coverage section sits on white. It opens with a small capital eyebrow "COVERAGE", a large bold dark headline "Every depot, supplier and system. One live view.", and a supporting paragraph in grey body copy: "Keep the whole operation in sight with live data from depots, suppliers, fleets and systems." The heading block is left-aligned and narrower than the full content width.

Below the heading is a two-photograph row: two equal rounded-corner panels side by side with a modest gap. The left panel is labelled "Placeholder: worker holding a tablet in a warehouse aisle, checking stock against tall shelving". The right panel is labelled "Placeholder: aerial view of a truck yard, rows of parked lorries and marked loading bays". Small data chips may sit on the photographs in the same white pill style as the hero callouts; one chip reads "DEPOT 9" and another "2,310 orders today", placed at a corner of a panel. Keep the chips static.

Below the photographs is a three-card grid, three equal cards in a row on pale grey or white card surfaces with rounded corners, hairline borders, and comfortable internal padding. Each card carries a small mono-style number, a bold heading, a paragraph, and a small chart or data block beneath the text.

Card one: number "01", heading "Site intelligence", paragraph "See every site as it happens. Track capacity, staffing and live orders, with alerts before small issues turn into delays." Its data block is a simple bar or line chart in the measured deep blue and dark green families, labelled in small capitals, suggesting orders across the day.

Card two: number "02", heading "Supplier oversight", paragraph "Track every supplier in one place. See delivery performance, contract status and risk signals." Its data block shows a small capital label "Supplier spend", a large figure "3,940 £k", a green downward indicator "↓14% vs last year", and a small caption "Cost by category" above a short stacked or segmented bar.

Card three: number "03", heading "Fleet & asset control", paragraph "Track every vehicle and asset in one place. See live locations, maintenance status and utilisation." Its data block shows a small capital label "Asset utilisation", a row reading "Total fleet" with the figure "16,480", a small "↓1.8%" indicator, and a large "91%" with a thin progress-style bar beneath it.

Charts are drawn with plain bars, lines, and segments in the measured colour families; they are static. No chart draw-in, bar-grow, or number count-up timing was measured, so every chart and figure rests at its final value from the moment the section is on screen. Card hover behaviour was not recorded; do not lift, tilt, or shadow-grow the cards on hover.

## §6 What Ostral does

The next section, on a pale grey or white ground, opens with the eyebrow "WHAT OSTRAL DOES", the bold headline "Operational command, built for real teams", and a supporting paragraph: "Ostral turns scattered operational data into one live view, so teams can see the whole operation, act early, and stop firefighting." Below the heading block is a cloud of sixteen tag chips: small rounded pills with hairline borders, white or pale fills, and dark slate text, arranged in loose centred rows that wrap naturally, each chip sized to its label. The sixteen labels, in order, are: "Live status", "Site map", "Fleet tracking", "Stock levels", "Alerts", "Cost tracking", "Demand forecasting", "Supplier scoring", "Maintenance", "Reporting", "Live inventory", "Compliance", "Risk signals", "Energy use", "Workforce", "Carbon tracking". The chips are a visual inventory of capabilities, not controls; no click, filter, or hover behaviour was recorded for them, so they rest as static labels. If a chip is given any hover response at all, it must be a plain colour change using the same measured 250ms ease transition as the buttons, with no movement.

## §7 The method

The method section opens with the eyebrow "THE METHOD" and the bold headline "How Ostral works". Below is a row of three equal steps. Each step has an image panel at the top, a mono-style number, a bold step name, and a short paragraph. Step one: number "01", name "Measure", paragraph "Connect your depots, suppliers, fleets and systems, and see the full picture in one live view." Step two: number "02", name "Improve", paragraph "Spot delays, waste and risk early, and act before they turn into problems." Step three: number "03", name "Report", paragraph "Show the impact with clear, live reports for teams, customers and regulators." The image panels are labelled placeholders, for example "Placeholder: operations team reviewing a wall of live site dashboards", "Placeholder: supervisor rerouting deliveries on a tablet beside a loading bay", and "Placeholder: printed performance report beside a laptop showing live charts". The exact content of the second and third step images was not verified at full load, so the labels above are honest stand-ins and must not claim to reproduce specific original photographs.

Beneath the three steps is a text link with a small arrow, "See how it works →", in dark slate. In rendered capture at the small viewport, arrow text links transitioned their colour over 250ms with an ease curve and no delay; apply that same transition here, brightening toward blue on hover. An earlier visual observation suggested the step images might fade in one by one as the section enters view, but no such animation was measured in rendered capture and no timing exists for it: the steps rest fully visible, and no stagger, fade, or slide may be invented for them.

## §8 Outcomes

The outcomes section presents results. It opens with the eyebrow "OUTCOMES", the bold headline "Real teams, real results", and a supporting line: "We are the operating system for asset-heavy teams." Below are three large statistics in a row, each a very large bold figure with a short label beneath. The first reads "41%" with the label "Fewer late departures, every month" — keep the tone of a safety-and-reliability claim without copying any real wording. The second is a statement statistic: "92% of our customers say Ostral gives them a clearer view of their operation than any tool they have used before." The third reads "97% of customers stay with Ostral after year one." Layout may set the first figure largest, with the two statement statistics as smaller bold text blocks beside or beneath it, but all three figures must be present, exact, and static. No count-up animation was measured; figures rest at their final values. There are no customer photographs, names, or company attributions in this section, and none may be added.

## §8A Motion Table

Rendered capture is the authority for every timing below. At the large viewport, 150 animations started and every one was a colour transition on a navigation link. At the small viewport, 113 animations started, covering button background colour, button text colour, button border colour, and arrow-link colour. No keyframe animation, no opacity animation, and no transform animation started at either viewport, and sampled elements held constant opacity with no transform throughout. A measured stylesheet also contained pooled shorthand durations of 100ms, 200ms, 300ms, 600ms, and 800ms, one custom cubic-bezier easing, and a spin keyframe, but none of those could be mapped to a specific element and none fired in rendered capture; they are recorded here for honesty and must not be assigned to any element in the build.

| Trigger | Element | Effect | Duration (ms) | Delay (ms) | Easing | Keyframes |
|---|---|---|---|---|---|---|
| Hover | Navigation links | Text colour change, white toward bright blue | 250 | 0 | ease | none |
| Hover | Filled and outlined buttons, including the navigation "Book a demo" and hero buttons | Background colour, text colour, and border colour change together | 250 | 0 | ease | none |
| Hover | Arrow text link ("See how it works →") | Text colour change toward blue | 250 | 0 | ease | none |
| Load | Hero headline, copy, buttons, photograph panel, callout pills, statistics card | Present in final state; no entrance timing measured | not recorded | not recorded | not recorded | not recorded |
| Scroll | Coverage cards, capability chips, method steps, outcomes statistics | Present in final state; no reveal timing measured | not recorded | not recorded | not recorded | not recorded |
| Ambient | Dotted concentric-circle hero background | Static pattern; behaviour beyond stills not verified | not recorded | not recorded | not recorded | not recorded |
| Ambient | Card charts and outcome figures | Rest at final values; no draw-in or count-up measured | not recorded | not recorded | not recorded | not recorded |
| Hover | Logo row, coverage cards, capability chips, footer links | No change recorded | not recorded | not recorded | not recorded | not recorded |

The only motion the build may implement is the 250ms ease colour transition on navigation links, buttons, and the arrow text link, with zero delay. Everything else rests. If reduced motion is requested, even those transitions become instant.

## §9 Call to action

The closing block returns to a dark ground — the deep blue or near-black navy — as a full-width band or a large rounded panel inset from the page edges. It carries a large bold white headline, "The full picture, every day", a supporting line in muted blue-grey, "See what Ostral can do for your operation.", and one filled white pill button, "Book a demo", with dark slate text. The button uses the same measured 250ms ease colour transition on hover as every other button. The block is centred or left-aligned with generous vertical padding and nothing else in it: no form fields, no email capture, no secondary link, and no decorative pattern beyond, at most, the same faint dotted circles as the hero kept static.

## §10 Footer

The footer sits on white or pale grey with dark slate text. At the top left is the wordmark "Ostral" with the line beneath it: "Operations intelligence for supply chain, logistics, and asset-heavy teams." To the right are four link columns. Column one, headed "Platform": "Overview", "Site intelligence", "Supplier oversight", "Fleet & asset control". Column two, headed "Solutions": "Logistics", "Manufacturing", "Energy", "Retail". Column three, headed "Company": "About", "Careers", "Contact", "Journal". Column four, headed "Legal": "Privacy policy", "Terms of service". Column headings are small capitals in muted grey; links are regular sans-serif in dark slate. A hairline separates the columns from a bottom row carrying "© 2026 Ostral. All rights reserved." on the left and a small green status dot with the text "All systems operational" on the right. The status dot is static; no pulsing was measured. Footer link hover was not recorded, so links either rest or use the same plain 250ms ease colour transition as the navigation, with no underline animation. All footer links point to in-page anchors or .example addresses.

## Responsive

Two viewports were captured in rendered form: a large desktop viewport and a small phone viewport. The page is substantially taller at the small viewport, which is consistent with the multi-column rows stacking into a single column, and a menu button replaces the centre navigation links there. Beyond that, exact breakpoints, column counts at intermediate widths, and the precise stacking order of every row were not recorded, and the original specification verified only one desktop viewport visually. Build the responsive behaviour sensibly and honestly: the hero columns stack with copy above the photograph panel, the callout pills and overlapping statistics card stay attached to the photograph, the logo row wraps to two or three wordmarks per line, the two-photograph row and three-card grid stack to one column, the chip cloud wraps more tightly, the method steps and outcome statistics stack, and the footer columns wrap to two per row and then one. Type scales down so headlines wrap without overflow. Do not claim any specific breakpoint matches the original, and do not introduce mobile-only sections, sticky bottom bars, or swipe carousels; none were recorded.

## What does not exist

- No consent or cookie banner of any kind, and no popup, modal, toast, or chat widget.
- No pricing table, plan comparison, or checkout, even though "Pricing" appears as a navigation label.
- No blog or journal index, article pages, or customer-story pages; navigation labels are labels only.
- No sign-up, sign-in, demo-booking, or contact form; every button is a link to an anchor or an .example address.
- No real photography, real logos, real company names, or real customer attributions; photographs are labelled placeholders and wordmarks are fictional text.
- No scroll-triggered reveals, parallax, marquees, counters, chart animations, or ambient background movement; the only motion is the measured 250ms ease colour transition.
- No dropdown menus, mega-menus, search field, language switcher, or theme toggle.
- No additional pages: this is one homepage, and sections beyond the nine specified here do not exist.

## Build

Build one self-contained page with semantic landmarks: a header containing the navigation, a main element with one section per part of the specification in order — hero, trusted-by row, coverage, capability chips, method, outcomes, call to action — and a footer. Use the four measured hex values and no others; derive tints, shadows, and chart accents by mixing those colours with white or applying opacity. Set type by character with a plain grotesque sans-serif stack and a mono-flavoured stack for figures and step numbers; name no proprietary fonts. Draw the dotted concentric circles with a repeating radial dot pattern or inline SVG rings of dots at low opacity, kept static. Draw charts with plain elements or inline SVG bars, segments, and lines in the measured colour families, resting at final values. Placeholder photograph panels are tonal fields mixed from the measured colours with their descriptive label centred in small text. Implement the single measured motion as a colour transition of 250ms with an ease curve and zero delay on navigation links, buttons, and the arrow text link, honouring reduced-motion preferences by removing it. Keep every figure and line of copy exactly as written in this prompt, keep all links on anchors or .example addresses, and load no external fonts, images, scripts, or stylesheets.

## Verify

Check the finished page against this list. The header shows the wordmark, five centre links, "Sign in", and a filled "Book a demo" pill on the navy ground. The hero headline, paragraph, and two buttons sit left; the labelled warehouse placeholder sits right with "STOCK", "ALERT", and "FLEET" pills, leader lines, and the overlapping "DATA SOURCES CONNECTED 1,450+" card; the dotted circles are faint and static. The logo row shows the eyebrow and the six fictional wordmarks as text only. Coverage shows its eyebrow, headline, paragraph, two labelled photograph panels with the "DEPOT 9" and "2,310 orders today" chips, and three numbered cards with the exact figures "3,940 £k", "↓14% vs last year", "16,480", "↓1.8%", and "91%". The capability section shows all sixteen chips with the exact labels listed. The method shows three numbered steps with their exact names and paragraphs, three labelled image placeholders, and the arrow link. Outcomes shows "41%", the "92%" statement, and the "97%" statement, all static. The call-to-action band and the four-column footer match their copy exactly, including "© 2026 Ostral. All rights reserved." and "All systems operational". Hovering navigation links, buttons, and the arrow link produces only a 250ms ease colour change; nothing fades, slides, counts, draws, pulses, or moves on scroll or load. Only the four measured hex values appear anywhere in the code. No banner, form, menu panel beyond the small-viewport stacked list, or extra section exists. At a narrow width everything stacks without horizontal overflow and the menu button is present.
