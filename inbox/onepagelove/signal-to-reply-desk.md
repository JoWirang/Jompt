---
title: Signal to Reply Desk
sourceUrl: https://www.reactin.io
siteType: Tech & SaaS
author: tole
tags: prospecting-platform, signal-pipeline, dark-saas, logo-marquee, flow-diagram
---

# Signal to Reply Desk

## Role

You are a front-end developer building a one-page marketing site for Signal to Reply Desk, a fictional prospecting platform for business-to-business sales teams. The product watches public engagement signals on a professional network, enriches and screens the people behind those signals, runs sequenced outreach from several sender accounts, and gathers every reply into one shared workspace. Build one long, dark, diagram-rich page in this order: a floating pill navigation bar; a hero with a live flow panel; a client-logo marquee; a showreel panel; a problem section about fragmented tools; a six-stage pipeline strip; a capability grid; six feature chapters; audience tabs; a results band; a four-part advantage strip; a competitor comparison table; three pricing tiers with an agency seat-dot panel; a dark finale panel with orbiting signal badges; a summarised pricing-questions section; and a large footer. Add nothing beyond this specification: no blog index, no testimonial carousel, no announcement bar, no email-capture form, no chat widget, and no second page. Every call to action is an inert placeholder link.

## Goal

One self-contained page that feels like a control room for outbound sales: a very dark navy, near-black ground, white text, bright signal blue for buttons, highlights and live dots, muted blue-grey cards and borders, a warm orange accent reserved for reply badges, and pale grey secondary text. The page persuades with diagrams rather than photography — flow nodes connected by marching dashed wires with travelling pulses, pinging live dots, a forty-second logo marquee, seat dots that seat themselves one by one, and orbit badges floating around the finale. Motion is exact where rendered capture measured it: the logo track laps in 40000 ms, live dots ping on a 1600 ms cycle, connector wires march at 500 ms and carry pulses at 1800 ms, sections rise into view over 700 ms, and hover responses settle in 200 to 360 ms. Where a duration is marked not recorded, do not invent one. All logos, diagrams and the showreel are labelled placeholder panels or flat drawn shapes, never embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional product name, company names, people, prices, statistics and copy written in this prompt. No real organisation, network, client or competitor name appears anywhere on the page.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. Pure white and pure black are used as named colours only, and the warm orange reply accent is described in words and mixed from a named colour at partial opacity rather than given a new hex value.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, stop the marquee, ping, marching wires, travelling pulses, twinkle, beam rotation and orbit float, and show every section, card and seat dot settled and fully opaque at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@signal-to-reply-desk.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: client logo for Northwind Metrics".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- There is no working form, account creation, checkout or video playback; the showreel panel, audience tabs, theme toggle, language choices and calls to action are inert.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Deep ink navy #0d1326: the page ground behind the hero and finale, the darkest field on the page.
- Slate ink #101828: raised dark panels, the flow-panel interior and card grounds.
- Near-black #121213: the deepest panel edges, diagram wells and the footer ground.
- Signal blue #4379ff: primary buttons, live dots, connector wires, highlights and the one loud note repeated through every diagram.
- Deep signal blue #2f60ee: button hover states, gradient ends on beams and call-to-action rims, and pressed states.
- Pale ink #f1f3fa: headings and primary text on the dark ground, softened from pure white.
- Pale grey #e5e7eb: hairline borders, dividers, table rules and quiet panel outlines at full or partial opacity.

Pure white is used as a named colour for the brightest text and button labels, and pure black as a named colour for the deepest shadows. Muted blue-grey secondary text, card borders and the warm orange of reply badges are described in words and mixed from the measured colours and named colours at partial opacity; do not add hex values for them. Shadows are translucent near-black, never a new colour. The reference also carries a full light theme behind a day-night toggle, but the rendered page presents the dark character described here, so build the dark page and keep the toggle as an inert control in the navigation bar.

Typography by character only, never by name. Headlines are a bold, rounded-looking sans-serif at large sizes with tight letter spacing, stepping from an oversized hero headline of roughly 62 px on wide screens down through section headings around 56, 44, 40 and 30 px. Body text is a clean geometric sans-serif at roughly 13 to 15 px with generous line height. Small labels, figures, badges and diagram annotations use a monospace-flavoured style at roughly 10 to 13 px, often uppercase and letter-spaced, so the diagrams read like instrument readouts. Corner rounding is modest on cards and controls — steps of about 6, 10, 16 and 22 px — and fully round on pills, badges, dots and the floating navigation bar.

## Navigation bar

A slim navigation bar floats as a rounded pill, sticky at the top of the viewport with a small margin from the edges, over the dark ground. At the left stands the wordmark "Signal to Reply Desk" beside a small signal-blue mark. The middle links read "Features" (a menu button), "Comparison", "Pricing", "Tools", "Journal" and "Affiliates". At the right sit a day-night toggle button with no visible label, given an accessible name such as "Toggle colour theme", and a bright blue pill control reading "Start free". The features menu, theme toggle and start control are inert placeholders; the remaining links point at their section anchors. On hover or keyboard focus, navigation links shift colour over the measured 200 ms ease transition, small tiles inside the features menu lift with a 360 ms spring-like transform, and the dropdown surface fades and slides with opacity and transform at 200 ms while its visibility flips after a 200 ms delay on close. The bar itself eases its background, border colours and shadow over 360 ms when the page scrolls or the theme state changes. Nothing else stands in the bar: no search box, no social icons and no price.

## Hero

The hero pairs left-aligned copy with a dark flow panel on wide screens and stacks them on narrow ones. Above the headline sits a small pill badge with a pinging signal-blue dot and a short line naming the product category: the all-in-one prospecting platform for business-to-business teams. The oversized headline, in the fictional voice of the product, promises the whole loop in one place: find the people already showing interest, enrich and check them, and start conversations without juggling separate tools. A supporting paragraph explains that the platform reads more than twenty public engagement signals, screens out poor fits, sequences outreach across sender accounts, and collects replies in one workspace. Two controls follow: a primary blue pill reading "Get leads now" and a quieter secondary control inviting the visitor to watch the showreel. Beneath them, a reassurance line offers a seven-day trial with no card required, beside a small rating figure of 4.9 out of 5 from more than five hundred teams. Three tiny twinkling star marks decorate the hero field, fading in and out on the measured 2400 ms cycle.

The flow panel is the hero's centrepiece: a dark rounded slab with a dotted texture, a caption line reading "Your outbound engine, end to end" with a "Running" status and a pinging dot, and a vertical chain of five nodes — signal capture, enrichment, screening, sequenced outreach and reply handling. Live connector wires join the nodes, their dash patterns marching downward at 500 ms while bright pulses travel the wire length at 1800 ms, staggered by 0, 300, 600 and 900 ms in the hero flow. Two cards flank the panel: a new-signal card whose badges land with a 460 ms spring pop and whose temperature meter bars rise at 520 ms with 0, 70 and 140 ms delays, and an arrival card that fades in at 360 ms beside a reply-rate figure of twenty-four percent. A rotating beam gradient sweeps the panel rim at 5000 ms. Every figure and label here is fictional; the panel is drawn with flat shapes and text, never a screenshot.

## Client-logo marquee

Directly under the hero, a full-width strip between hairline borders carries fourteen fictional client logos in a duplicated track that translates by half its width and repeats indefinitely, one lap taking exactly 40000 ms at a linear pace, pausing while hovered. The fourteen fictional names are Northwind Metrics, Halcyon Works, Brightcart, Ledgerly, Framecraft, Velvet Systems, Cobalt Cabin, Ascent Capacity, Marble Union, Quiet Harbour, Fernway Labs, Octant Studio, Paperplane Co and Low Orbit. Each logo is a labelled placeholder panel, for example "Placeholder: client logo for Velvet Systems", rendered as a quiet grey wordmark on the dark ground with no links. The duplicated second set is hidden from assistive technology so the list is read once. Under reduced motion the track stands still and every logo remains visible.

## Showreel

A showreel section presents one wide, dark, rounded panel with a centred circular play disc and a caption noting a thirty-seven-second tour of the whole loop. The panel is a labelled placeholder — "Placeholder: muted product showreel, thirty-seven seconds" — and never plays anything; no playback timing was recorded, so pressing the disc changes nothing beyond the measured hover response of the surface, whose background, border and shadow ease over 360 ms. Keep the play disc keyboard reachable with an accessible "Play showreel" label, and keep the caption readable whether or not any script runs.

## Problem: the cost of a fragmented stack

A section heading argues that separate tools cost more than their invoices. Three cards follow. The first describes fragmented tools: one subscription to find people, another to enrich them, a third to send, a fourth to manage replies, each with its own login and its own idea of the truth. The second describes cold lists: purchased data that was stale before it was bought, producing bounces, complaints and silence. The third describes manual hand-offs: exports, spreadsheets and copy-pasting between systems, where warm prospects cool down while someone moves a file. A comparison line totals the fictional stack at $298 a month across four tools against the single platform. Cards rise into view on scroll with the measured 700 ms opacity and transform reveal, some staggered by delays of 80, 90, 160 or 180 ms, and settle fully readable.

## Six-stage pipeline

A pipeline strip walks the visitor from cue to conversation in six numbered stages: capture the signal, enrich the profile, screen for fit, assign a sender, run the sequence, and handle the reply. Each stage is a compact node with a small icon tile, a one-line description and a monospace stage number. Horizontal connector wires join the stages on wide screens, marching across at 500 ms with pulses travelling at 1800 ms on delays stepping through 250, 500, 750, 1000 and 1250 ms; on narrow screens the strip stacks and the wires run downward with the same timings. The strip is a diagram, not a control: nothing in it is clickable.

## Capability grid

A capability grid summarises the platform in seven cards: signal capture across more than twenty engagement types; enrichment with firmographic and contact data; screening rules that remove poor fits before anyone writes a message; sender rotation that spreads volume across accounts; sequenced outreach with branching follow-ups; a shared inbox where every reply lands; and a closing summary card noting that one login replaces the stack. Each card carries a small tile icon, a heading, two sentences of fictional copy and, where the reference shows one, a small figure such as 1,800 enrichment credits a month or a ceiling of forty sender accounts. Card tiles lift on hover with the 360 ms spring-like transform, card surfaces shift background over 200 ms, and the whole grid reveals on scroll at 700 ms.

## Six feature chapters

Six feature chapters alternate copy and diagram panels down the page, each pairing a heading, a short argument, a result figure and a small drawn diagram with live wires.

The first chapter, on signals, argues that warm prospects can be spotted early: reactions, comments, profile visits, event attendance and hiring posts are gathered into one feed, with new-signal badges landing at 460 ms and a temperature meter whose bars rise at 520 ms. Its figure claims a sixteen percent lift in positive replies when outreach starts from a signal rather than a cold list.

The second chapter, on enrichment, promises the right person with the right context: role, company size, recent activity and a verified route to reach them, assembled before the first message is written. Its diagram shows a sparse profile card filling in field by field; no separate timing was recorded for the field fill, so present the completed card.

The third chapter, on campaigns, argues for conversations rather than mere connections: multi-step sequences branch on replies, pauses respect working hours, and every step is written in the sender's own voice. Its figure gives fictional acceptance and reply percentages of thirty-eight and twenty-four percent.

The fourth chapter, on lead management, puts every answer in one workspace: replies from all sender accounts arrive in a shared inbox with labels, assignment and a full history of what was sent and when. Its diagram shows three sender lanes merging into one inbox column, wires marching at 500 ms.

The fifth chapter, on multiple senders, explains how volume grows without courting restrictions: rotation, daily caps per account and gradual warm-up keep each sender inside safe limits, up to the fictional ceiling of forty accounts. Its diagram is a row of sender dots taking turns to light; the lighting cadence was not separately recorded, so keep the dots in a settled pattern with the measured ping on the active dot only.

The sixth chapter, on integrations, sends events to the visitor's existing stack: new replies, booked meetings and status changes flow to a customer database, a spreadsheet or a webhook. Its diagram shows event chips leaving the platform along horizontal wires with 1800 ms travelling pulses. No real integration partner is named anywhere in the chapter.

## Audience tabs

An audience section headed for revenue teams offers three tabs: Agencies, Software founders and Independent consultants. The served panel is the agency panel, rising in at 420 ms with the standard easing: it describes running outbound for many clients from one workspace, per-client sender pools, and reporting that separates every client's pipeline. The other two tabs are present as quiet labels; switching behaviour was not recorded in the rendered capture beyond the served panel, so keep the agency panel shown and the tabs inert rather than inventing panel copy or a switching timing. Tab labels shift colour over 200 ms on hover and focus.

## Results band

A results band headed around real impact on the pipeline carries three large figures: more than 4,200 campaigns run, a twenty-four percent average reply rate, and nineteen months of steady growth for a fictional customer cohort, beside the stack-cost comparison of $298 a month for four separate tools against the platform's single subscription. Figures are set in the monospace-flavoured style at display size. No count-up timing was recorded for the figures, so present them at their final values from the first paint, including with scripting disabled.

## Advantage strip

A four-part advantage strip follows, each part a short heading and one sentence: one login instead of four; signals instead of stale lists; replies in one inbox instead of five; and sender safety built in rather than bolted on. The strip is quiet — hairline dividers, no icons larger than a small tile, no links — and reveals on scroll at the measured 700 ms.

## Comparison table

A comparison table sets the fictional platform against three fictional alternatives — CadenceWorks, Prospectly and Northloop Outbound — across eight rows: signal capture, enrichment included, screening rules, sender rotation, shared inbox, integrations, starting price and trial length. The platform column is highlighted in signal blue with check marks; alternatives carry a mix of checks, dashes and starting prices of $89, 35 euros and $72 a month. The table scrolls horizontally inside its own region on narrow screens, keeps its row headers readable, and never forces the page itself to scroll sideways. No real competitor name, price or claim appears in the table.

## Pricing

Three pricing tiers sit side by side with the middle tier emphasised by a signal-blue rim whose gradient rotates on hover at 2400 ms, measured in the stylesheet. The first tier, Starter, is $24 per sender a month and includes signal capture, 600 enrichment credits, screening rules and the shared inbox. The middle tier, Growth, is $59 per sender a month and adds sequenced outreach with branching, sender rotation, integrations and priority support. The third tier, Agency, is $840 a month and covers up to forty sender accounts across client workspaces, per-client reporting and a dedicated success manager. Each tier lists its included features with small check marks and ends in an inert pill control reading "Start free", with the seven-day trial reassurance repeated beneath. There is no monthly-annual toggle, no checkout and no payment field.

Beside the tiers, an agency seat-dot panel visualises the forty-account ceiling as fifty small dots that seat themselves one by one: each dot animates for 520 ms with the standard easing, delayed by 200 ms plus 22 ms per index, so the field fills in a smooth wave when the section arrives. Under reduced motion all fifty dots appear seated at once. The panel caption explains that every dot is one sender seat under a single agency login.

## Finale

The page's closing argument is a single dark rounded panel with a dotted texture, six orbiting signal badges floating around a centred heading that invites the visitor to replace the outbound stack in ten minutes, a supporting line, and a primary pill reading "Get leads now" with the trial reassurance beneath. The six badges — small chips naming signal types such as a reaction, a comment, a profile visit, an event seat, a new role and a funding post — float on a 7000 ms ease-in-out cycle with negative delays of 0, minus 1200, minus 2400, minus 3200, minus 4100 and minus 5300 ms so they drift out of phase. A beam gradient rotates around the panel rim at 5000 ms, and the call-to-action dot pings at 1600 ms on hover or focus. The panel is the last sales surface on the page; nothing competes with it.

## Pricing questions

A closing section summarises the pricing page: the three tiers are repeated in compact form with the same fictional prices, followed by six pricing questions rendered as a static list — how per-sender pricing works, what counts as a sender seat, whether credits roll over, how the trial converts, whether an invoice is provided, and how to change tiers mid-cycle, pointing at hello@signal-to-reply-desk.example. No answers are invented beyond one plain sentence each, and no expansion timing was recorded for the rows, so they rest as static questions rather than an accordion. A back-to-top link labelled with the fictional product name closes the section.

## Footer

A large footer spreads six link columns across the width: Product, Resources, Account, Tools, Comparisons and Alternatives, each column a short list of inert or anchor links in pale grey that shift colour over 200 ms on hover and focus. Beneath the columns sit language choices as plain text labels, legal links reading "Terms of use" and "Privacy Policy", the contact address hello@signal-to-reply-desk.example, and a plain copyright line reading "© 2026 Signal to Reply Desk". The language switch is inert; no form element exists anywhere in the footer or elsewhere on the page.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 1140 started animations across a page about 13796 px tall, with repeated hover and click passes retriggering some badge, meter and tile animations, so the patterns below are stated once each with their measured durations rather than as raw event totals. The mobile capture at 390 by 844 timed out during navigation after sixty seconds and recorded no started animations, so every mobile-specific timing is honestly not recorded; apply the desktop values conservatively at narrow widths and never claim they were verified there. The headline findings: this is a living diagram page — a 40000 ms logo marquee, 1600 ms live-dot pings, 500 ms marching connector wires carrying 1800 ms pulses, a 7000 ms orbit float in the finale, fifty seat dots seating at 520 ms with a 22 ms stagger, and 700 ms scroll reveals — over a base layer of 200 to 360 ms hover transitions. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load, pausing on hover | Duplicated client-logo track | Translates by half its width and repeats indefinitely; hover pauses the lap | 40000 ms per lap | linear |
| Load | Live ping dots in the hero badge, flow status and signal cards | A ring expands and fades around the dot, repeating indefinitely | 1600 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Load / hover | Signal badges and call-to-action dots | The same ping runs for two iterations, then rests | 1600 ms, two iterations | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Load | Vertical connector wires in hero and feature flows | Dash pattern marches downward, repeating indefinitely | 500 ms | linear |
| Load | Horizontal connector wires in the pipeline and integration flows | Dash pattern marches across, repeating indefinitely | 500 ms | linear |
| Load | Pulses travelling the vertical wires | A bright dot travels the wire length, hero delays staggered 0, 300, 600 and 900 ms | 1800 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Load | Pulses travelling the horizontal wires | A bright dot travels the wire length, delays stepping through 250, 500, 750, 1000 and 1250 ms and 300, 600 and 900 ms | 1800 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Load | Three twinkling star marks in the hero field | Opacity and scale breathe in and out, repeating indefinitely | 2400 ms | ease-in-out |
| Load | Beam gradients on the hero flow panel and finale rims | The rim gradient rotates, repeating indefinitely | 5000 ms | linear |
| Load | Six orbiting signal badges in the finale | Badges float gently out of phase, negative delays of 0, -1200, -2400, -3200, -4100 and -5300 ms | 7000 ms | ease-in-out |
| Scroll into view | Fifty agency seat dots | Each dot seats itself in a wave, delayed 200 ms plus 22 ms per index | 520 ms per dot | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Load / scroll into view | New-signal badges | Badges land with a spring pop | 460 ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Load / scroll into view | Temperature meter icon and bars | Icon lands and bars rise, bar delays 0, 70 and 140 ms | 520 ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Load | Hero arrival card | Fades from transparent to full | 360 ms | ease |
| Load | Served agency audience panel | Rises and fades into place | 420 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Scroll into view | Reveal-marked sections and cards | Opacity, transform and shadow settle together, some staggered by 80, 90, 160 or 180 ms delays | 700 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Hover / focus | Icon tiles in cards, menus and chapters | Tile lifts with a spring-like transform | 360 ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Hover / focus | Cards, links and controls | Background colour, colour and opacity shift; control transform settles | 200 ms | ease for colours, cubic-bezier(0.2, 0.8, 0.2, 1) for transform |
| Hover / focus | Features dropdown surface | Fades and slides in at 200 ms; visibility flips after a 200 ms delay on close | 200 ms | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Scroll / theme state | Navigation bar surface | Background, border colours and shadow ease together | 360 ms | ease |
| Theme state | Page ground and text colour | Colour and background cross-fade | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Emphasised pricing tier rim | Rim gradient rotates, measured in the stylesheet | 2400 ms | linear |
| Click | Showreel play disc | No playback recorded; panel stays a labelled placeholder | not recorded | not recorded |
| Click | Audience tabs beyond the served agency panel | No switching recorded; agency panel stays shown | not recorded | not recorded |
| Click | Pricing question rows | No expansion recorded; rows rest as static questions | not recorded | not recorded |
| Load | Results figures | No count-up recorded; figures present at final values | not recorded | not recorded |
| Any | Every animation at the 390 by 844 mobile viewport | Mobile capture timed out with no started animations recorded | not recorded | not recorded |

## Responsive

The desktop viewport of 1440 by 900 was rendered and measured in full: a page about 13796 px tall with every pattern in the motion table observed. The mobile viewport of 390 by 844 was attempted but navigation timed out after sixty seconds and no animation, page height or layout was recorded there, so narrow-screen behaviour below is a conservative reading of the measured stylesheet breakpoints, not a verified observation. The stylesheet declares min-width breakpoints at 40rem, 48rem, 64rem, 80rem and 96rem, with max-width variants at 520, 639, 640 and 767 px, plus hover-capable, coarse-pointer and reduced-motion variants. On narrow screens, compress the pill navigation behind a menu control while keeping the wordmark, theme toggle and start control reachable; stack the hero copy above the flow panel with the flanking cards below it; let the logo marquee keep its forty-second lap; collapse problem, capability and pricing grids to one column; stack feature chapters with the diagram under the copy; turn the pipeline strip vertical with downward wires; scroll the comparison table sideways inside its own region; and keep every control reachable by keyboard and touch without relying on hover to reveal content. Exact layout claims beyond the captured desktop viewport were not verified, so choose conservative breakpoints that preserve this hierarchy.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge or chat widget anywhere.
- No real photography, video, audio, logos or external media; labelled placeholder panels, flat diagram shapes and text only.
- No form, input, search box, email capture, checkout or payment field anywhere; every call to action, tab, toggle and language choice is inert.
- No announcement bar, testimonial carousel, blog index or second page; navigation links are in-page anchors and the contact address ends in .example.
- No monthly-annual pricing toggle, and no expansion behaviour on the pricing questions.
- No real organisation, professional-network, client, competitor or integration-partner name, and no real price or statistic; every name, figure and price is fictional.
- No count-up on the results figures and no playback on the showreel panel.
- No invented timing for anything marked not recorded, and no claim that mobile behaviour was verified.

## Build

One self-contained page with semantic landmarks: a sticky header holding the pill navigation, a main element holding the hero, logo marquee, showreel, problem, pipeline, capability grid, six feature chapters, audience tabs, results band, advantage strip, comparison table, pricing with the seat-dot panel, finale and pricing-questions sections in that order, and a footer with six link columns. Custom properties for the seven measured colours, transform, opacity and background position for all animation, and the measured durations, delays, staggers and easings from the motion table applied exactly: the 40000 ms linear logo lap with hover pause, 1600 ms pings, 500 ms marching wires with 1800 ms staggered pulses, 2400 ms twinkle, 5000 ms beam rotation, 7000 ms orbit float with its negative delays, 520 ms seat dots delayed 200 ms plus 22 ms per index, 460 and 520 ms spring badge and meter landings, the 360 ms arrival fade, the 420 ms audience panel rise, 700 ms scroll reveals, and 200 to 360 ms hover transitions. Trigger each scroll reveal and the seat-dot wave once, when the section first enters the viewport, and never re-hide content afterwards. The duplicated logo set and purely decorative diagram marks are hidden from assistive technology, every placeholder panel carries a text alternative, every link, tab and control is keyboard reachable with a visible focus outline, and the page remains complete and readable if no animation ever runs.

## Verify

Check the finished page against this prompt: a floating sticky pill navigation with the fictional wordmark, six links, an inert theme toggle and a blue start control; a hero with a pinging badge, oversized headline, two controls, trial reassurance and a five-node flow panel whose wires march at 500 ms with 1800 ms pulses staggered 0, 300, 600 and 900 ms, flanked by a new-signal card and a reply-rate card; a fourteen-logo marquee lapping in exactly 40000 ms and pausing on hover; a static thirty-seven-second showreel placeholder; three problem cards with the $298 stack comparison; a six-stage pipeline with horizontal marching wires; a seven-card capability grid; six feature chapters alternating copy and diagram; three audience tabs with only the agency panel shown, rising at 420 ms; a results band at final values with no count-up; a four-part advantage strip; an eight-row comparison table against three fictional alternatives; three pricing tiers at $24, $59 and $840 with the middle rim emphasised and fifty seat dots seating at 520 ms with 200 ms plus 22 ms per index delays; a finale panel with six badges floating at 7000 ms on the measured negative delays; six static pricing questions; and a six-column footer ending in the .example contact address. Confirm only the seven measured hex values appear anywhere, no real organisation or network name appears outside the source reference, no external media loads, mobile timings are nowhere claimed as verified, and reduced-motion mode shows everything settled, opaque and still.
