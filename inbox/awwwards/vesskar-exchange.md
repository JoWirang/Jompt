---
title: Vesskar Exchange
sourceUrl: https://ornn.com/
siteType: Finance
author: tole
tags: compute-marketplace, dark-hero, price-table, accordion, live-demo-panel
---

# Vesskar Exchange

## Role

You are a front-end developer building a marketing site for Vesskar Exchange, a fictional marketplace where teams buy and sell spare accelerator capacity by the hour. The build has two views switched in place: a long homepage and a capacity page reached from the navigation. The homepage runs, in order: a narrow top navigation bar, a dark centred hero over a blurred data-centre photograph, a wide stat strip, a horizontal logo strip, a two-column trade section pairing an animated product-demo panel with a numbered accordion, a three-column questions row, a two-column pricing section pairing a model accordion with a dark price table, a four-card products grid, a three-item trust list, testimonial panels, a frequently-asked-questions heading, and a final call to action. The capacity page keeps the same styling: a headline, two buttons, a search box, a price table, a three-step strip, and a featured-model panel. Add nothing beyond this specification: no blog, no careers page, no pricing calculator, no chat widget, and no footer columns.

## Goal

One self-contained page that feels like a trading floor rendered in editorial type: near-black panels, pale ground between sections, a large elegant serif for headlines, small uppercase labels, and one bright green accent reserved for price movement and live-status marks. Motion is exact where rendered capture measured it: a paired half-second hero entrance in which a thin vertical line grows at the top centre, link colour easing on hover, a steadily looping logo row, and a self-running product-demo panel whose rows, chips, drawer, status pill, and step indicators cycle on their own measured timings. Where a duration was not recorded, the element rests in its final readable state. All photography is a labelled placeholder panel; no real image, logo, or price feed is embedded, and no price values are shown anywhere.

## Rules

- Use only the fictional brand, company names, model names, statistics, and copy written in this prompt. Contact addresses end in .example; the contact address is desk@vesskar-exchange.example.
- Keep the palette to the single measured hex value in the palette section plus colours described in words. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the logo loop, for accordion opening, or for scroll reveals beyond the measured entrance family.
- Respect reduced-motion preferences: when reduced motion is requested, show the hero settled with its vertical line present, stop the logo row and the demo panel cycle, and present every section in its final state at once.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: blurred aisle of server racks in near darkness".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere. In particular, build no consent or cookie banner of any kind.
- Show no price values in either table and no figure beside the live-price label; the tables carry structure, model names, and sparkline shapes only.

# Replica Specification

## §1 Palette and type

One measured colour, and only this hex value:

- Bronze #ad8147: the single distinctive measured accent, used sparingly for small marks and rules.

Everything else is described in words and mixed from plain black, white, and greys at partial opacity: a pale off-white page ground with mid-grey logo tiles; hero and demo and price panels in very dark, near-black tones; white headline text on the dark areas with pale grey-blue body text; and a bright green accent, not recorded as a flat measured value, reserved for sparkline strokes, upward movement marks, and the small live dot beside the wordmark. Photography is dark and near-monochrome, carried by the placeholder labels rather than by introduced colour values.

Typography by character only, never by name. Headlines use a large, elegant, light serif with generous line height; body copy, navigation, and tables use a clean plain sans-serif; labels and table headings are small, uppercase, and letter-spaced. Stat figures are large and tabular. Buttons are fully rounded pills; cards and panels are square or barely rounded; hairline rules separate accordion items, table rows, and list entries. The active accordion item carries a solid black underline that reads as a progress track.

## Header

A narrow navigation bar sits across the top. At the left, the wordmark "VESSKAR" with a small bright green dot. Centre links, in order: "Capacity", "Capital", "Pricing", "About", "Log in". At the right, a white pill button reading "Buy Capacity". "Capacity" switches to the capacity view and the wordmark switches back to the homepage; the other links and the pill are inert anchors. Link colour eases on hover at the measured 200 ms timing; hovering the pill produced no visible change in observation, so it keeps its resting appearance. Nothing else stands in the header.

## Hero

A centred single column over a labelled placeholder panel, "Placeholder: blurred aisle of server racks in near darkness, motion smear along the cabinets". A thin vertical line stands at the top centre above the headline. Headline: "What if spare capacity had a market?" Subtext: "Vesskar is a marketplace for accelerator time. Buy and sell capacity like any other commodity." Two pill buttons: "Buy Capacity" in white, and "Sell Capacity" dark with a white outline; both are inert. On load the headline and line arrive as a paired entrance at the measured 500 ms timing: one layer fades while the other scales vertically into place, the line growing downward at the top centre. Build that entrance once on first load; afterwards the hero rests in its final visible state.

## Stat strip

A wide strip under the hero carrying four statistics in a row, figure over small uppercase label: "2,400,000+ accelerator-hours traded", "30+ accelerator models", "2.9x average cost savings", "99.9% delivery reliability". The strip is static text; no count-up timing was recorded, so the figures render at their final values.

## Logo row

A horizontal strip of grey tiles on the pale ground, each tile carrying one fictional company name in plain capitals: "NORTHGRID", "TESSALINK", "HELIXCLOUD", "BRACKEN", "OSLO COMPUTE", "VANTAWORKS", "KESTREL AI", "LOWLAND", "PARALLAX", "GOODHOST". The row moves steadily left in a continuous loop, duplicated so the seam never shows. The loop duration was not recorded; choose an unhurried constant pace and do not present it as a measured value. The tiles are text only, never logo images.

## Trade

Heading: "Trade capacity like a commodity." A two-column split. On the left, a large near-black panel holding a self-running product demo: a list of capacity rows that highlight in turn, filter chips, a small status pill that appears and dismisses itself, a drawer that slides in and out over the panel edge, a blinking caret in a search field, pulsing live dots, and a column of step indicators that light up in sequence. All demo labels are fictional and generic — row names such as "Cluster A-12, available now", chips such as "Hourly", "Weekly", "Reserved" — and the panel is decorative: it accepts no input and submits nothing. Its cycle uses the measured timings in the motion table. On the right, a numbered accordion: "01 Buy Capacity", "02 Sell Capacity", "03 Resell Hours", "04 Use Capital". The first item is active with its black underline; items render as headings only, with no body copy, and no opening timing was recorded, so they do not expand.

## Three questions

Three columns, each a short heading over the same visible subtext: "Cost — What do prices really look like?", "Power — What do prices really look like?", "Uptime — What do prices really look like?" Headings and subtext only; no column body copy.

## Pricing

Heading: "Capacity, priced like a market." A two-column split, mirrored against the trade section. On the left, a numbered accordion of fictional accelerator models: "01 Aurora X80", "02 Aurora X90", "03 Boreal B40", "04 Cirrus C16", "05 Cirrus C12". On the right, a dark panel holding a price table with column headings "MODEL", "PRICE/HR", "24H", "7D", "30D", "TREND" and one row per model above, each row ending in a small bright green sparkline drawn as a plain line shape. The price and movement cells stay empty — no values are shown or invented. Below the panel, an inert button reading "Browse the exchange".

## Products

Heading: "One market. Every way to use it." A four-column card grid, one plain card per product, title only: "Capacity", "Capital", "Insurance", "Futures". No card body copy.

## Trust

Heading: "Built for institutions." A list of three numbered items, heading only: "01 Verified Providers", "02 Secure Transactions", "03 Proven Reliability". No item body copy.

## Customers, questions, and closing call

Heading: "Loved by teams who run on capacity." Below it, plain testimonial panels with no invented quotes — labelled placeholder panels reading "Placeholder: customer testimonial panel". Then the heading "Frequently Asked Questions." with no questions or answers beneath it. The page closes with the heading "Ready to trade capacity?" and the contact address desk@vesskar-exchange.example. No footer is built.

## Capacity view

Reached from the "Capacity" nav link; the wordmark returns to the homepage. Heading: "Capacity, priced like a market." Subtext: "Trade accelerators by the hour, from a single card to full clusters." Buttons: "Start Trading" and "View the exchange", both inert. Then the line "Browse live accelerator prices", an inert search box labelled "Search for capacity...", and a price table with column headings "MODEL", "PRICE", "24H", "UNITS" and rows "Aurora X80", "Aurora X90", "Boreal B40", "Cirrus C12", again with no values in the price or movement cells. A three-step strip follows: "01 Pick your model", "02 Set your terms", "03 Deploy in minutes". The view ends with a featured panel: "01 The Aurora X80." with "Available now", "Aurora X80 accelerator", the label "Live price" with no figure beside it, and the specs "80 GB memory" and "990 TFLOPS half precision".

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 467 started animations on a page about 6,400 px tall, and the mobile capture at 390 by 844 recorded 1,653 started animations on a page about 7,900 px tall, both with no errors and no consent controls touched. The headline findings: the hero entrance is a paired 500 ms fade and vertical scale; navigation link colour eases at 200 ms; and the dark trade panel is not a still image but a self-running demo whose rows, chips, drawer, pill, caret, and step indicators cycle continuously, which accounts for most started animations on both captures, including the indefinitely pulsing live dots and blinking caret. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Hero headline layer and vertical line | Paired entrance, one layer fading while the other scales vertically into place, line growing at top centre; seventy-two starts recorded on desktop | 500 ms | sampled ease-out curve |
| Hover | Navigation and text links | Link colour eases between rest and hover states | 200 ms | cubic-bezier(0.44, 0, 0.56, 1) |
| Ambient | Logo row | Row moves steadily left in a continuous duplicated loop | not recorded | linear |
| Demo cycle | Capacity rows and call-to-action buttons in the demo panel | Background colour shifts as rows highlight in turn | 180 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Demo cycle | Filter chips in the demo panel | Background colour, shadow, and a small transform settle as chips activate | 160 ms / 110 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Demo cycle | Demo call-to-action buttons | Short transform nudge as the highlighted action changes | 67 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Demo cycle | Status pill in the demo panel | Pill fades and rises in, then fades out | 300 ms in / 240 ms out | linear |
| Demo cycle | Drawer over the demo panel edge | Drawer slides in and back out | 460 ms in / 380 ms out | linear |
| Demo cycle | Offer and availability labels | Labels fade in as listings refresh | 300 ms | linear |
| Demo cycle | Demo surface panels | Surface fades in and out between demo states, recorded on mobile | 520 ms in / 360 ms out | linear |
| Demo cycle | Step indicators | Background, shadow, and colour light up in sequence | 220 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Demo cycle | Weekly availability cells | Cells fade and shift as the availability grid refreshes, recorded heavily on mobile | 220 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Ambient | Live-status dots | Dots pulse indefinitely at three recorded periods | 900 ms / 1200 ms / 1400 ms | linear |
| Ambient | Search-field caret in the demo panel | Caret blinks indefinitely | 1000 ms | linear |
| Load | Embedded panel frame | Frame opacity fades in | 400 ms | ease-out |
| Hover | "Buy Capacity" pill | No visible change recorded; keep the resting appearance | not recorded | not recorded |
| Scroll | Sections entering view | Sections rest in their final visible state; no separate reveal timing pinned down | not recorded | not recorded |
| Click | Accordion items | Items do not expand; the active item keeps its black underline | not recorded | not recorded |

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured; the page is a long single column of sections at both sizes, taller on mobile as the two-column splits stack. The header keeps the wordmark at the left and the pill at the right at both sizes, with centre links wrapping or condensing rather than overflowing. The hero stays centred with the vertical line above the headline. The stat strip wraps from four across to two by two. The logo row keeps its sideways loop within its own strip at both sizes and never widens the page. The trade and pricing splits stack with the panel above its accordion on narrow screens, and the demo panel keeps its internal cycle without horizontal scrolling. The three questions, four product cards, and three trust items stack into one column. Price tables scroll sideways inside their dark panel if needed rather than compressing their columns. Exact breakpoint widths were not recorded and must not be presented as measured; choose conservative breakpoints that preserve this hierarchy, keep every control reachable by keyboard, and never rely on hover alone to reveal content.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text tiles only.
- No price values, movement percentages, or live figures in either table or beside the live-price label.
- No footer, and no pages behind "Capital", "Pricing", "About", or "Log in"; those links are inert.
- No accordion body copy, product card body copy, trust item body copy, testimonial quotes, or frequently-asked-questions entries beyond the headings specified.
- No working search, checkout, login, or trading flow; the demo panel is decorative and accepts no input.
- No hover effect on the "Buy Capacity" pill beyond its resting appearance.
- No invented timing for the logo loop, accordion behaviour, or scroll reveals.
- No blog, careers, press, or news section.

## Build

One self-contained page with semantic landmarks: a header holding the wordmark, links, and pill; a main region holding the homepage sections in order; and the capacity view as its own section toggled in place, with focus moved to its heading when shown and back to the wordmark on return. A single custom property carries the one measured bronze; every other colour is black, white, or grey at partial opacity, with the bright green accent mixed in words-described tones for sparklines and live marks only. Transform and opacity carry all animation, at exactly the measured durations in the motion table. The demo panel runs its cycle with timers that pause when the panel is off screen or the page is hidden, and it is hidden from assistive technology as decoration with a text summary beside it. Every placeholder panel carries a text alternative, every control is keyboard reachable with a visible focus outline, tables use real table markup with heading cells, and the page remains fully readable with scripting disabled because both views' content is present in its final state.

## Verify

Check the finished page against this prompt: header with the dotted "VESSKAR" wordmark, five centre links, and the white "Buy Capacity" pill, link colour easing at 200 ms and the pill unchanged on hover; hero with the vertical line growing in the paired 500 ms entrance over the labelled blurred-aisle placeholder, headline, subtext, and two pills; four fictional statistics at their final values; a grey-tiled logo row of ten fictional names looping steadily left with no claimed duration; the trade split with its self-running demo panel — rows highlighting at 180 ms, chips settling at 160 ms, pill in at 300 ms and out at 240 ms, drawer in at 460 ms and out at 380 ms, caret blinking at 1000 ms, live dots pulsing at 900, 1200, and 1400 ms — beside the four-item accordion with the first item underlined; the three questions columns; the pricing split with five fictional models, empty price cells, and green sparklines; four product cards, three trust items, plain testimonial placeholders, the questions heading alone, and the closing call with the .example contact; the capacity view with its search box, valueless table, three steps, and featured-model panel with a figureless live-price label; only the one measured hex value anywhere; no external media, no real brand, company, or model names, no addresses other than .example; and reduced-motion mode showing everything settled with the logo row and demo cycle stopped.
