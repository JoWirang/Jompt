---
title: Switchyard Gateway
sourceUrl: https://router.com/
siteType: Tech & SaaS
author: tole
tags: ai-gateway, developer-tools, saas, benchmarks, models
---

# Switchyard Gateway

## Role

You are a front-end developer building the two-view website of Switchyard, a fictional AI gateway that routes requests between many language models behind one key, one set of controls, and one invoice. The primary view is a long single-column landing page: a scrolling announcement ticker, a navigation bar, a pale blue-grey hero with a dashed diagonal grid and a giant blurred wordmark, a four-step "connect once" accordion beside a terminal panel, a full-width dark banner panel, an optimizer section, a quotes carousel, a benchmark section with chart tabs, a black statistics band, four article cards, a final call to action with an oversized lime-yellow dollar sign, and a dark footer with many link columns. The second view is a models index: a heading, a search field, three filter controls, and a pricing table of five rows. Every photograph, video frame, chart, logo, and screenshot area is a labelled placeholder panel in a flat measured colour or a tone described in words; no real media, logo file, or icon font is loaded anywhere.

## Goal

The page should feel like a confident piece of developer infrastructure: white and pale grey grounds, black text, black pill buttons, one electric lime-yellow accent, deep navy dark sections, and small monospace labels that make the whole thing read like a well-kept terminal. Type is a plain medium-weight sans-serif for headlines and body, with monospace reserved for the terminal panel, step numbers, and small labels. Motion is mostly ambient and measured: the ticker and a provider marquee loop slowly and linearly, dashed route lines drift, the hero wordmark carries a slow light sweep, a terminal sequence types itself once with a blinking caret, and chart bars and table rows arrive in short staggered steps as they enter view. Clicks are quiet — an accordion opens downward, a quote advances — and nothing autoplays sound, opens a modal, or asks for consent.

## Rules

- Use only the fictional brand, parent company, people, models, providers, prices, statistics, and copy in this prompt. Invent no further models, customers, dates, or contact details.
- Keep the palette to the six measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is black, white, or a tone described in words, or one of the six at partial opacity.
- Motion must follow the motion table exactly. Where a duration is not recorded, keep the element settled or change it instantly, and never invent a timing to make a section feel livelier.
- The navigation items other than the models view are inert, because where they lead was never verified. There is no working sign-in, no working key request, and no documentation, pricing, or journal page.
- The models search field and its three filter controls render static and inert; typing or choosing changes nothing.
- Every media area is a labelled placeholder panel. Load no real image, video, audio, logo file, or icon font.
- The only contact address allowed is the placeholder address given in the footer section, on an `.example` domain. No other address, domain, or link target appears anywhere in the build.
- No cookie, consent, privacy, or age prompt of any kind appears, at any width.

# Replica Specification

## §1 Palette and type

Six measured colours, and no others:

- `#e4f222` — electric lime-yellow. The oversized dollar sign in the final call to action and the brightest chart accents.
- `#f0ff31` — near-fluorescent yellow. A companion accent beside the lime, used sparingly in chart highlights and small markers.
- `#2378e9` — clear signal blue. Links, chart series, and small interactive accents on pale grounds.
- `#5ab570` — fresh green. Positive deltas, savings figures, and one chart series.
- `#001b4a` — deepest navy. The dark banner panel, the statistics band ground, and the footer ground.
- `#0e366f` — dark steel blue. Secondary dark panels, table header grounds, and placeholder tones inside the dark sections.

Black and white may be used plainly — white for the page ground and cards, black for primary text and the pill buttons — and any other tone, such as the pale blue-grey of the hero, the pale grey of alternating sections, the grey of secondary text, and the purple of some chart and model accents, is described in words and mixed from the six above or from black and white at partial opacity. Add no further hex for any of them; in particular the purple accents have no measured value and must stay a described tone.

Type has two characters. The first is a plain, medium-weight, neutral sans-serif used for the wordmark, headlines, body copy, buttons, and table text; headlines are large and tight, body copy is comfortable and unhurried. The second is a clean monospace used for the terminal panel, the numbered accordion steps, small uppercase section labels, and figures inside the pricing table. No proprietary font name is specified; choose freely available faces with those plain characters and use regular and medium weights only.

## Announcement ticker

Above everything sits a slim full-width ticker bar. Its message reads, in uppercase, "$420 IN MODEL CREDITS PER COMPANY TO GET STARTED. | FREE ROUTING THROUGH 2027, WITH SWITCHYARD-MANAGED OR YOUR OWN PROVIDER KEYS |" and the message repeats end to end so the bar is never empty. The whole strip scrolls continuously leftwards, one full pass every 120,000 ms, linear and infinite, exactly as recorded in the motion table. The ticker is not a link and clicking it does nothing. Under a reduced-motion preference the strip stands still showing the message once.

## Navigation

Below the ticker, a navigation bar carries the wordmark "Switchyard" on the left. Across the middle or right sit four small items in this order: "The Journal", "Pricing", "Docs", and "Sign in", followed by a black pill button reading "Get the API Key". The four items and the button are inert and lead nowhere; hovering the button produces no visible colour or shape change, so keep it visually still on hover beyond the ordinary cursor. One further item, "Models", switches the page to the models view described below; on that view a "← Home" item switches back. The bar itself is white with black text and a hairline rule beneath it, and it stays present at the top of both views.

## Hero

The hero fills the first screen on a pale blue-grey ground overlaid with a dashed diagonal white grid, like graph paper tilted a few degrees. Behind the copy, the word "Switchyard" is set enormous in white, heavily blurred, spanning wider than the viewport so its edges crop; a slow light sweep travels across that blurred wordmark on a 14,000 ms linear loop, and a fine static grain layer shimmers over the hero on a 320 ms linear loop, both as recorded in the motion table. A dashed route line is drawn across the grid and its dashes flow steadily along it on a 1,400 ms linear loop on wide screens. The headline reads "One AI gateway with controls and optimization built in", set large in black. Beneath it, three short lines stack in order: "Get started. No waitlists. No onboarding.", "One API key. Every frontier model. One invoice.", and "Built by Corvane. Trusted by 31,000+ companies." Two black pill buttons sit below the lines; both are inert. A provider marquee runs along the foot of the hero: a single row of fictional provider names — "Northbeam", "Halcyon Labs", "Verdict AI", "Palefire", "Ostinato", "Meridian Models" — repeated so the row loops seamlessly, travelling leftwards on a 45,000 ms linear infinite pass. The hero copy is simply present in its final state; no load fade is built for the headline, because its timing was never recorded.

## Connect once

The heading reads "Connect once". On the left, a four-step accordion lists, in order, "01 Set your org key", "02 Route to any model", "03 Add your keys or use Switchyard's", and "04 Watch it optimize", each step number in monospace. Clicking a step opens its panel downward over 200 ms with an ease-out curve, as recorded in the motion table; the open panel holds one short fictional sentence explaining that step in the same plain tone, and opening one step closes the others. On the right sits a dark terminal panel, captioned "Terminal: installing the gateway and listing available models", showing two monospace command lines: "npx @switchyard/gateway@latest init" and "curl <gateway-address>/v1/models". The panel cascades in as it enters view over 500 ms with cubic-bezier(.22, .61, .36, 1) easing. Inside the panel, a short typed sequence plays once: lines are revealed character by character by a moving cover, a caret travels with the typing and then settles into a steady blink of 760 ms per cycle after a 4,150 ms delay, two small progress bars grow over 900 ms each, and a small icon fades in over 200 ms near the end of the sequence — all exactly as tabled. With scripting disabled, the terminal simply shows both command lines in full.

## Measure every request

The heading reads "Measure every request. Optimize every token." Beneath it stretches a full-width dark banner in the deepest navy, a labelled placeholder panel captioned "Video still: a dashboard tracing one request across several models". No video element exists and nothing plays; the panel is still, with a field of fine dashed route lines drifting slowly across it — many parallel dashed paths whose dashes travel on a 6,000 ms linear infinite loop, the same drift that recurs in later dark panels. A short line of copy under the banner explains, in fictional terms, that every request is logged with its model, latency, and cost so teams can see exactly where their tokens go.

## Optimizer

A small monospace label reads "Optimize — Models". The heading line reads "Switchyard Optimizer uses real usage patterns to suggest the best model for each task." Below, a placeholder panel captioned "Panel: suggested model swaps with projected monthly savings" shows three suggestion rows as quiet cards: each row names a fictional task, the model it currently uses, the model suggested instead, and a projected saving in the fresh green. The cards arrive in sequence as the section enters view, each over 460 ms with delays stepping from 150 ms upward in roughly 80 ms increments, and a thin timeline rule beneath them draws itself over 420 ms after a 920 ms delay, as recorded in the motion table. The rows are not links and accept no input.

## Quotes

A small monospace label reads "Quotes". A carousel shows one quote card at a time with a "Show next quote" arrow button. The first card reads "I use Switchyard for basically all my AI work. The coding assistant through Switchyard is my default." attributed to "Priya Anand, Data, Corvane", with a small line beneath reading "Kestrel-4 Code — Highest performing model". The second card reads "Switchyard's optimizer saved me so much money." attributed to "Tomás Rivera, Software Engineer, Corvane". Clicking the arrow changes to the next quote; the change itself has no recorded timing, so swap the card instantly with no invented transition, and after the second card the arrow returns to the first. No portraits, logos, or star ratings accompany the quotes.

## Benchmarks

The heading reads "How did it go? — Benchmarks — Real model performance, measured honestly." A line beneath reads "Harbour-Bench Verified 2026 — Corvane's AI agents complete 71.4% of real-world software tasks…" and trails off exactly there. Below sit chart tabs and a chart placeholder panel captioned "Chart: benchmark completion rate by model, with cost per task". Inside the panel, five horizontal grid lines fade in over 400 ms with delays stepping from 120 ms to 240 ms, eighteen stacked bars grow over 400 ms each with delays stepping from about 170 ms to about 578 ms, axis labels and a legend fade in over 360 ms, and the panel header arrives over 360 ms after a 100 ms delay — all as recorded in the motion table. Bar colours come only from the measured palette and described tones, including the described purple. The tabs are inert; choosing one changes nothing, and no chart values beyond the one quoted line are stated anywhere.

## Statistics band

A full-width black band carries the heading "Put to work at Corvane" in white. Two statistics sit beneath it in large type: "$0.31 Average cost per agent coding hour" and "46% Tasks completed at lower cost". Both figures render as final static values from the moment the band appears; there is no count-up, odometer, or reveal animation on either number. The dashed route-line drift from the dark banner recurs faintly behind the band on its 6,000 ms linear loop.

## More from the Journal

The heading reads "More from the Journal". Four article cards stand in a row on wide screens, each a white card with a small placeholder panel on top captioned "Article cover: abstract route lines on a pale ground" and one title: "How to choose the best AI coding model", "The Switchyard Harbour-Bench Verified benchmark", "The best coding model is now 58% cheaper", and "How to save 18% on AI coding with Switchyard". The cards are inert; they open no article and carry no dates, authors, or reading times.

## Final call to action

The closing section is pale, with the heading "Tokens are money. Save both." set very large in black. Beside or behind the heading stands an oversized dollar sign in the electric lime-yellow, tall enough to crop against the section edge. One black pill button reading "Get the API Key" sits beneath the heading and is inert, still on hover like its namesake in the navigation. Nothing else belongs to this section — no form, no email field, no countdown.

## Footer

The footer is dark navy with many link columns of small quiet labels grouped under fictional headings such as "Product", "Company", "Resources", and "Legal"; every label is inert. A line reads "© 2026 Corvane", followed by "Corvane is a financial technology company…" trailing off exactly there, and the three labels "Privacy", "Terms of Use", and "Security". One contact line is allowed: "hello@switchyard.example". No address, phone number, map, newsletter form, or social icon appears. The wordmark "Switchyard" may repeat once, large and quiet, across the footer's base.

## Models view

Switching to the models view replaces the landing page below the ticker and navigation; the ticker keeps scrolling and the navigation keeps its shape, with "← Home" offered in place of "Models". The heading reads "Models", with the line "74 documented models" and beneath it "Compare live model pricing and context windows." A search field carries the placeholder "Search models", and three filter controls read "All providers", "All capabilities", and "Sort by: Alphabetical"; all four render static and inert. Below stands a pricing table with columns for model, provider, context window, and price per million tokens in and out. Exactly five rows appear, in this order: "Aurora 4 Neon — Northbeam — 3M — USD 3 / USD 15"; "Kestrel-6.2 Astra — Halcyon Labs — 3M — USD 8 / USD 40"; "Kestrel-6.3 — Halcyon Labs — 1M — USD 5 / USD 25"; "Aurora 4 Flash — Northbeam — 1M — USD 0.50 / USD 3"; and "Opaline-5.1 — Verdant Systems — 1M — USD 5 / USD 25". The rows arrive in sequence as the table enters view, each over 340 ms with delays stepping from 200 ms upward in roughly 36 ms increments, as recorded in the motion table. No further rows, pagination, sorting, or filtering behaviour exists, and the footer closes the view exactly as on the landing page.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Announcement ticker | Continuous | Ticker strip, two repeating copies | Scrolls continuously leftwards, seamless loop | 120,000 ms per pass | 0 ms | linear | TranslateX loop |
| Provider marquee | Continuous | Provider name row at the hero foot | Travels leftwards, seamless loop | 45,000 ms per pass | 0 ms | linear | TranslateX loop |
| Hero wordmark light sweep | Continuous | Blurred giant wordmark layer | A light band sweeps across the blurred letters | 14,000 ms | 0 ms | linear | Opacity / background position loop |
| Hero grain shimmer | Continuous | Fine grain layer over the hero | Static-like shimmer | 320 ms | 0 ms | linear | Opacity loop |
| Hero route-line flow | Continuous, wide screens | Dashed route line across the hero grid | Dashes flow along the line in short steps | 1,400 ms | 0 ms | linear, stepped per keyframe | Stroke dash offset loop |
| Dark panel route drift | Continuous | Many dashed paths in dark panels and the statistics band | Dashes drift steadily along each path | 6,000 ms | 0 ms | linear | Stroke dash offset loop |
| Accordion open | Click | "Connect once" step panels | Panel opens downward | 200 ms | not recorded | ease-out | Height / opacity |
| Terminal panel cascade | Scroll into view | Terminal panel | Panel cascades in | 500 ms | not recorded | cubic-bezier(.22, .61, .36, 1) | Opacity and translateY |
| Terminal typing sequence | Scroll into view | Typed lines inside the terminal | A cover reveals each line character by character while a caret travels with it, in eight staggered steps | 120–650 ms per step | 220–3,500 ms, staggered | linear | Cover width and caret position |
| Terminal progress bars | Scroll into view | Two small bars in the terminal | Bars grow to full width | 900 ms each | 1,630 ms and 1,730 ms | linear | Width |
| Terminal icon arrival | Scroll into view | Small icon in the terminal | Fades in near the end of the sequence | 200 ms | 3,070 ms | linear | Opacity |
| Terminal caret blink | After typing | Caret at the end of the typed lines | Blinks steadily, infinite | 760 ms per cycle | 4,150 ms | linear | Opacity loop |
| Optimizer cards arrival | Scroll into view | Three suggestion cards | Cards fade and rise in sequence | 460 ms each | 150 ms, about 230 ms, 310 ms | cubic-bezier(0.2, 0.72, 0.2, 1) | Opacity and translateY |
| Optimizer timeline draw | Scroll into view | Timeline rule under the cards | Rule draws itself across | 420 ms | 920 ms | linear | ScaleX / width |
| Benchmark panel arrival | Scroll into view | Chart header, axis, legend | Fade in in sequence | 360 ms each | 100–235 ms | cubic-bezier(0.2, 0.72, 0.2, 1) | Opacity |
| Benchmark grid lines | Scroll into view | Five chart grid lines | Fade in staggered | 400 ms each | 120–240 ms | cubic-bezier(0.2, 0.72, 0.2, 1) | Opacity |
| Benchmark bars grow | Scroll into view | Eighteen stacked chart bars | Bars grow staggered | 400 ms each | about 170–578 ms | cubic-bezier(0.2, 0.72, 0.2, 1) | ScaleY / height |
| Models table rows arrival | Scroll into view | Table rows | Rows fade in staggered | 340 ms each | 200 ms upward, roughly 36 ms steps | cubic-bezier(0.2, 0.72, 0.2, 1) | Opacity and translateY |
| Link background hover | Hover, wide screens | Navigation and footer links | Background colour eases behind the label | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Background colour |
| Quote change | Click | Quote card | Card swaps to the next quote instantly | not recorded | not recorded | not recorded | not recorded |
| Hero headline arrival | Load | Hero headline | Present in final state; no fade built | not recorded | not recorded | not recorded | not recorded |
| Section fade or slide | Scroll | Whole sections | Present in final state; only the tabled inner elements move | not recorded | not recorded | not recorded | not recorded |
| "Get the API Key" hover | Hover | Pill buttons | No visible colour or shape change | not recorded | not recorded | not recorded | not recorded |
| Models search and filters | Input | Search field and filter controls | Static and inert; nothing changes | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the looping ambient timings — ticker, marquee, wordmark sweep, grain, route flow, and route drift — and the staggered arrival timings for the terminal sequence, optimizer cards, benchmark chart, and table rows were recorded from rendered observation at both a wide desktop width and a phone width, where the same durations and delays held; the hero route-line flow was recorded on the wide screen only, so on narrow screens that line may simply stand still. The accordion's 200 ms ease-out opening and the terminal panel's 500 ms cascade come from measured style values for those exact elements. The quote change, hero headline arrival, whole-section reveals, and button hover were never timed, so they are built settled or instant and claim no number. Under a reduced-motion preference every loop and arrival becomes instant and all content, including both terminal lines and the full ticker message, is present at once.

## Responsive

Two widths were exercised in rendered observation, a desktop width of 1,440 by 900 and a phone width of 390 by 844, and the recorded timings held identically at both, with the single exception of the hero route-line flow noted above; no exact breakpoint values are claimed, so choose breakpoints that achieve the following layouts and keep every other timing the same across widths. On a wide screen, the ticker runs above a one-row navigation; the hero headline sits left over the blurred wordmark with the provider marquee along its foot; the accordion and terminal panel stand side by side; the dark banner, statistics band, and footer span the full width; the four article cards stand in a row; and the models table shows all five columns without scrolling sideways. On a narrow, phone-width screen, the navigation items collapse behind a simple menu control that opens and closes a panel listing the same items, while the wordmark and pill button remain; the hero headline and blurred wordmark shrink but stay large, and the marquee keeps travelling; the accordion stacks above the terminal panel; the article cards stack in one column; the statistics stack; the oversized dollar sign scales down whole; and the models table keeps its five rows readable by tightening columns or allowing the table alone to scroll sideways. No banner, prompt, or overlay appears at any width, and nothing gains further animation on the narrow screen.

## What does not exist

- No cookie, consent, privacy, or age banner or prompt, at any width.
- No working sign-in, key request, documentation, pricing, or journal page; those controls are inert, and the only view switch is between the landing page and the models index.
- No video or audio element anywhere; the dark banner is a still labelled placeholder panel.
- No animated count-up on the two statistics; both are final static values.
- No working search, filtering, or sorting on the models view, and no table rows beyond the five specified.
- No invented models, providers, prices, chart values, quotes, or article contents beyond what is specified.
- No hero load fade or whole-section scroll fade; sections are present in their final state and only the tabled inner elements move.
- No contact form, newsletter signup, account area, or checkout anywhere.
- No real photography, logo files, or icon fonts; every image area is a labelled placeholder panel.
- No contact details beyond the single `.example` placeholder address, and no phone number, street address, or map.
- No colours beyond the six measured hex values, black, white, and tones described in words.

## Build

Build one self-contained page with plain scripting and no page reload: ticker, navigation, the landing sections in order — hero with provider marquee, connect once, measure every request, optimizer, quotes, benchmarks, statistics band, journal cards, final call to action — then footer, plus the models view swapped in below the same ticker and navigation. Placeholder panels are flat fills in the measured colours or in tones described in words, each with a centred caption naming what it stands for, and they never load real media. Implement the recorded motion exactly: the 120,000 ms ticker and 45,000 ms marquee loops, the 14,000 ms wordmark sweep, 320 ms grain, 1,400 ms hero route flow on wide screens, 6,000 ms dashed drift in dark panels, the 200 ms ease-out accordion, the 500 ms terminal cascade with its typed sequence, 900 ms bars, and 760 ms caret blink after 4,150 ms, the 460 ms optimizer cards and 420 ms timeline, the benchmark grid lines, bars, header, axis, and legend at their tabled durations and delays, the 340 ms staggered table rows, and the 150 ms link background hover on wide screens. The quote swap is instant. Elements start transparent or offset only when scripting is active, so with scripting disabled everything — both terminal lines included — is simply visible in its final state; under a reduced-motion preference every movement becomes instant and all content is present at once. Every inert control is a real, focusable element with a visible focus state that simply does nothing when activated; the accordion steps, quote arrow, menu control, and view switch are real buttons. Use semantic landmarks, one top-level heading per view, alt-style captions for placeholders, and keep the six measured hex values as the only hex in the stylesheet.

## Verify

- The page opens with the scrolling ticker carrying the credits and free-routing message, above a navigation bar with the "Switchyard" wordmark, "The Journal", "Pricing", "Docs", "Sign in", "Models", and the inert black "Get the API Key" pill, still on hover.
- The hero shows the pale blue-grey dashed grid, the enormous blurred "Switchyard" wordmark with its slow light sweep, the headline "One AI gateway with controls and optimization built in", the three short lines in order, two inert black pills, and the provider marquee travelling along the foot.
- "Connect once" shows the four numbered steps; clicking one opens its panel downward over 200 ms and closes the others, beside the terminal panel cascading in over 500 ms, typing its sequence, growing its two bars over 900 ms, and settling into the 760 ms caret blink.
- "Measure every request. Optimize every token." sits above the still dark banner placeholder with its drifting dashed routes; no video plays.
- The optimizer label, heading line, three suggestion cards arriving over 460 ms in sequence, and the 420 ms timeline draw all appear as specified.
- The quotes carousel shows the first quote with its attribution and model line; the arrow swaps instantly to the second quote and back, with no invented transition.
- The benchmarks heading and the trailing-off Harbour-Bench line appear above the chart placeholder, whose grid lines, eighteen bars, header, axis, and legend arrive at their tabled timings; the tabs change nothing.
- The black statistics band shows "Put to work at Corvane" with "$0.31 Average cost per agent coding hour" and "46% Tasks completed at lower cost" as static values with no count-up.
- The four journal cards, the "Tokens are money. Save both." finale with its lime-yellow dollar sign, and the dark footer with its link columns, copyright line, trailing-off company line, three legal labels, and single `.example` contact address all appear in order.
- The models view shows "Models", "74 documented models", the comparison line, the inert search and three inert filters, and exactly the five specified rows arriving over 340 ms in staggered sequence; "← Home" returns to the landing page.
- At a phone width of 390 by 844 the navigation collapses behind a menu control, the accordion stacks above the terminal, cards and statistics stack, and the table stays readable; at 1,440 by 900 the wide layouts hold, with identical timings at both widths apart from the hero route-line flow.
- No banner, form, video, real media, extra colour, extra row, or invented copy appears anywhere, and the only hex values in the build are the six measured ones.
