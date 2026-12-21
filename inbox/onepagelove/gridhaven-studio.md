---
title: Gridhaven Studio Dark Portfolio
sourceUrl: https://www.divblockers.com
siteType: Agency & Studio
author: tole
tags: dark-studio, project-cards, oversized-hero, testimonials, contact-overlay
---

# Gridhaven Studio Dark Portfolio

## Role

You are a front-end developer building a one-page dark studio site for Gridhaven Studio, a fictional web design and build studio. The page is a long single column on a near-black ground under a slim fixed top bar: an oversized multi-line hero headline wrapped around a small studio descriptor, then twelve wide client project cards alternating dark and pale surfaces, a client strip with city names and a client-name list, a testimonial section with circular portrait panels, an about section beside a decorative editor-style mock panel with a team row, a services section with capability blocks, a frequently-asked-questions section rendered closed, a large closing invitation, a compact footer, and a hidden contact overlay represented as a static inert panel at the foot of the page. Add nothing beyond this specification: no blog, no pricing table, no booking calendar, no newsletter, no shop and no second page.

## Goal

One self-contained page that feels like a confident studio portfolio at night: near-black ground, off-white text, muted grey secondary lines and hairlines, white and pale card surfaces, and one saturated blue accent used sparingly in highlights, underlines and card details, with colourful invented project imagery inside the cards. The persuasion is scale and accumulation — a huge hero statement, then card after card of fictional client work, then logos, praise, people, services and questions, ending in a single invitation to start a project. Motion is exact where rendered capture measured it: shining highlight words loop over 6000 ms with staggered delays, three small floating chips drift on 8000 ms, 10000 ms and 20000 ms ease-in-out loops, forty small pixel cells blink over 5000 ms on desktop, background review rows crawl over 50000 ms, navigation underlines grow over 350 ms, one card background fades in over 1000 ms on hover, another card's rule lines extend and its imagery scales over 800 ms, and a small pin graphic spins and shifts over 1000 ms. Where a duration was not recorded, do not invent one. All imagery is labelled placeholder panels, never embedded media. Load nothing external and play no audio.

## Rules

- Use only the fictional studio, clients, people, cities, years, budget ranges and copy written in this prompt. Every name, place and address is invented.
- Keep the palette to the five measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. Colourful project imagery and secondary greys are written as named colours or as the measured colours at partial opacity, never as extra hex values.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, stop the shine, floating chips, pixel blink and background-row crawl, and show every element settled and readable at once.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@gridhaven-studio.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: layered project imagery for the fictional client card".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- The contact overlay is a static inert panel only: its boxes accept no submission, send nothing anywhere, and no challenge widget of any kind is reproduced. The decorative editor mock is likewise inert.
- Project cards may look clickable, but they lead only to in-page anchors or .example addresses; there are no case-study pages.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values:

- Ground black #000: the near-black page ground and the darkest card surfaces.
- Panel charcoal #222: lifted dark panels, the top bar ground and dark card interiors.
- Off-white #fff: primary text on dark, white card surfaces and pale panels.
- Pale grey #ddd: pale project-card surfaces, hairlines on light cards and quiet fills.
- Accent blue #037bff: the single saturated accent — highlight words, navigation underlines, links, icon details and small card accents.

Muted grey secondary text and hairlines on dark are off-white at reduced opacity or a named dimgrey; colourful project imagery inside cards uses named colours only — steelblue, goldenrod, seagreen, tomato, slateblue and tan panels in rotation — never extra hex values. Shadows, where a card lifts at all, are black at very low opacity.

Typography by character only, never by name. One bold geometric-humanist sans-serif family carries the whole page at weights from regular through bold, with the hero headline set huge, tight and heavy across several lines, section headings large and bold, and dense small body copy underneath. Small uppercase mono-like labels — navigation meta, section eyebrows, the local-time readout, card years and footer lines — use a generic monospace character at small sizes with wide letter spacing. Measured pixel sizes in the reference run from about 10 px labels to about 40 px headings with most sizing in relative units; buttons sit near 1.6rem and the fixed top bar is about 7.2rem tall. Corners recur as full pills for buttons and chips, small radii of a few pixels for panels and inputs, and perfect circles for portraits and question icons. The layout is a wide centred column with generous side padding; project cards span nearly the full column width and stack with consistent gaps.

## Fixed top bar

A slim fixed bar spans the top of the viewport and stays while the page scrolls beneath it, its ground near-black and slightly lifted from the page, separated by a hairline. From left to right: the fictional wordmark "Gridhaven" in bold off-white; a navigation row of four quiet links — "Work", "About", "Services" and "Contact" — pointing at the project cards, about section, services section and contact panel respectively; a local-time readout rendered static, a small uppercase mono label "Local Time" beside a fixed fictional time value such as "14:32 — Port Ellery"; and a pill-shaped contact button labelled "Get in Touch" in accent blue or off-white. On hover or keyboard focus each navigation link's underline grows from nothing to full width and the link opacity lifts, both over the measured 350 ms with the soft ease-out curve in the motion table. The bar's own background colour eases over 350 ms when it changes state over pale cards. Nothing else stands in the bar: no search, no social icons, no language switcher. At phone width the bar tightens, the readout may drop away, and the navigation compresses, but the bar stays fixed.

## Hero

The hero fills the first viewport beneath the top bar. An oversized bold headline wraps across several lines in off-white, built around a small descriptor chip or line set into the statement, along the lines of "We are" then a small uppercase descriptor "a fictional design-and-build studio" then "Gridhaven" at full scale, with one or two words carrying the shining highlight treatment and the accent blue. Beneath the headline sits a paraphrased partner tagline in muted grey, along the lines of "The build partner behind launches for teams who care about the last four pixels", and a pill contact button labelled "Get in Touch" pointing at the contact panel. Small floating chip placeholders — three small rounded image chips — drift slowly near the headline on their long ease-in-out loops. The hero was observed starting centred and rising into place on load, but that entry timing was not recorded, so render the hero settled and fully readable from the first paint; only the measured shine, chip drift and a 350 ms hero-heading opacity ease carry timing here. No scroll indicator, client logos or statistics appear in the hero.

## Project cards

Below the hero, twelve client project cards stack in a single column, each a wide rounded panel alternating dark charcoal and pale or white surfaces. Every card carries the same anatomy: a top row with the fictional client name in bold and a year or year span in small mono at the opposite edge; a one- or two-sentence paraphrased summary of the engagement in muted text; and a large layered imagery area of overlapping placeholder panels in named colours, labelled for what belongs there, for example "Placeholder: layered dashboard imagery for the fictional client". Invent twelve fictional clients with plausible years — for example a fictional finance dashboard, a fictional climate-data platform, a fictional hotel group, a fictional developer-tools startup, a fictional museum, a fictional logistics network, a fictional music label, a fictional health app, a fictional architecture practice, a fictional food brand, a fictional education platform and a fictional space-tourism concept — each summary invented, none naming a real company, product or place.

Four cards carry measured hover or ambient behaviour and should be identifiable in the build. One pale card holds four background review rows that crawl slowly in alternating directions over 50000 ms linear loops, their background fading in over 1000 ms on card hover with the soft ease-out curve. One dark card carries thin rule lines and imagery that extend and scale on hover over 800 ms with the strong custom curve in the motion table. One card carries a small pin graphic that spins and shifts over 1000 ms linear on hover, its background colour easing over 500 ms. One card carries a static muted background-video placeholder panel — a labelled still panel only, never a playing video element. A scatter of forty small pixel cells in one card or section divider blinks over 5000 ms on desktop with staggered delays. Cards reveal and drift gently on scroll in the reference, but that reveal timing was not recorded, so every card rests settled and readable; only the measured hover and loop timings above are built. Card image positions may ease over 1000 ms where layered panels shift, as noted in the motion table.

## Client strip

A centred section heading reads "Clients", with a small uppercase mono eyebrow above it. Beneath, a strip of fictional client-name wordmarks — text only, in muted off-white, no real logos — arranged in a wrapping row or loose grid, accompanied by a line of fictional city names where the studio's clients sit, such as "Port Ellery · Northvale · Cape Serein · Alder Bay", all invented. The strip is quiet and static; no marquee timing was recorded for it, so it rests still. A short paraphrased sentence may introduce the strip, along the lines of teams in those invented cities trusting the studio with launches that had to land first time.

## Testimonials

A centred heading reads "What They Say" with a small uppercase eyebrow. Beneath it, a horizontal strip or carousel-like row of testimonial items: each with a circular portrait placeholder labelled with a fictional person's name, a short paraphrased praise quote in that person's invented voice, and their fictional name and role beneath. Invent five or six speakers from the fictional client list — a head of product, a founder, a marketing lead, an engineering manager — with praise about craft, speed and care, none borrowed from anywhere real. Testimonial items ease opacity over the measured 350 ms on hover, and slide transforms ease over 350 ms with the in-out curve noted in the motion table; no auto-advance timing was recorded, so the strip does not advance on its own. Portraits are perfect circles and never embedded photographs.

## About and team

A centred heading reads "About". Two-column copy follows: paraphrased paragraphs tracing the fictional studio's founding and present day — started by two designers who kept rebuilding the same marketing pages, now a small senior team shipping sites for funded teams — beside a decorative editor-style mock panel. The mock panel imitates a design-tool canvas in miniature: a dark rounded panel with a small toolbar row, colour-block swatches in named colours, two inert spacer boxes that look like fields but accept nothing, and small labelled placeholder graphics. Its colour blocks and box backgrounds ease opacity and background over 350 ms on hover, as measured. Below the columns, a subheading reads "Team" over a row of fictional team members: circular portrait placeholders with invented names and roles — creative director, lead builder, motion designer, producer, and a few more — each label naming the placeholder portrait. Nothing in this section submits, edits or uploads anything; the editor mock is a picture of a tool, not a tool.

## Services

A centred heading reads "Services" with a small uppercase eyebrow. A grid of paraphrased service blocks follows — for example website design, design-system build, motion and interaction, migration and rebuild, launch support, and ongoing optimisation — each block a bold title, two or three sentences of invented description, and a short capability list in small muted text. Blocks sit on charcoal panels with hairline borders and small radii; accent blue appears only in small markers or numerals. The grid collapses to one column at narrow widths. No prices, packages or booking controls appear here; the only call to action remains the contact button.

## Frequently asked questions

A centred heading reads "Frequently Asked Questions". Beneath it, a column of question rows, each a paraphrased fictional question — how engagements start, typical timelines, who does the work, what happens after launch, how revisions run, what a first project costs in invented ranges — with a circular icon button at the right edge. Rows render closed; answers, if included in the build at all, stay hidden behind the row and open plainly, because no opening duration was recorded. The circular icon's border colour eases over the measured 350 ms with the in-out curve in the motion table on hover. Hairlines separate the rows, and the column is narrower than the project cards, centred.

## Closing call to action and footer

A large closing invitation fills a final dark section: an oversized bold line along the lines of "Have a launch that has to land?" with a shining highlight word if desired, a short muted sentence, and the pill "Get in Touch" contact button pointing at the contact panel. Arrow icons inside buttons shift over the measured 300 ms ease-in-out on hover. The footer below is compact: a copyright line with an invented year and the fictional studio name, the counted social labels "Instagram", "Twitter" and "Email" as quiet text links pointing to .example addresses or the contact address, and a small end panel whose transform eases over 350 ms on hover. No legal menu, newsletter field or back-to-top button appears.

## Contact overlay panel

At the foot of the page, representing the hidden overlay the contact buttons open, sits a static panel on a pale or charcoal ground: a heading inviting a project enquiry, inert labelled boxes for name, email, an optional design-link field and a budget selector showing invented ranges such as "Under 10k", "10k–25k", "25k–50k" and "50k+" in fictional currency-neutral terms, a submit-looking pill that submits nothing, and a "Close" label. Field borders and backgrounds ease over the measured 350 ms on hover or focus, as noted in the motion table, but the boxes accept no real submission, send nothing anywhere, and no challenge widget is reproduced. The contact address hello@gridhaven-studio.example appears as a text link beside the panel for anyone who prefers email. Opening and closing travel for the overlay was not recorded, so if the panel is shown and hidden by the contact buttons, it appears and disappears plainly with no invented timing.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Rendered capture at 1440 by 900 recorded 79 started animations and capture at 390 by 844 recorded 400 started animations; the page measured about 15235 px tall on desktop and about 13142 px tall on mobile. Both captures' initial navigation wait timed out at sixty seconds while the page itself rendered and animated, so treat the counts as rendered evidence from a slow-loading page, not as a clean load. The headline findings: four shining highlight spans loop over 6000 ms linear with delays of 0 ms, 2000 ms, 3000 ms and 8000 ms; three floating chips drift over 8000 ms, 10000 ms and 20000 ms ease-in-out, infinite; forty pixel cells blink over 5000 ms on desktop; four background review rows crawl over 50000 ms linear in alternating directions; navigation underlines and link opacity ease over 350 ms; one card background fades over 1000 ms on hover; rule lines and imagery move over 800 ms on hover; and a pin graphic spins over 1000 ms linear on hover. Hero entry and scroll reveals were observed but their timing was not recorded. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load, continuous | Four shining highlight spans | Highlight sheen loops across the words, staggered | 6000 ms, delays 0 ms, 2000 ms, 3000 ms and 8000 ms, infinite | linear |
| Page load, continuous | Three floating chip placeholders near the hero | Gentle drift and return | 8000 ms, 10000 ms and 20000 ms, infinite | ease-in-out |
| Page load, continuous, desktop | Forty small pixel cells | Soft blink, staggered delays | 5000 ms, infinite | ease per keyframe |
| Page load, continuous | Four background review rows in one card | Slow crawl, alternating directions | 50000 ms, infinite | linear |
| Hover or focus | Navigation links and their underlines | Underline width grows, link opacity lifts | 350 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Background layer of the review-row card | Background fades in | 1000 ms | cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover | Rule lines and imagery in one dark card | Lines extend, imagery scales | 800 ms | cubic-bezier(0.684, 0.001, 0, 0.989) |
| Hover | Pin graphic in one card | Pin spins and shifts; card background eases | 1000 ms spin, 500 ms background | linear spin, ease background |
| Scroll or load | Hero headline block | Rises into place from centred | not recorded | not recorded |
| Scroll | Project cards and section headings | Reveal with gentle drift | not recorded | not recorded |
| Hover | Testimonial items and slides | Opacity eases; slide transform eases | 350 ms | ease opacity, cubic-bezier(0.55, 0.055, 0.675, 0.19) transform |
| Hover | Question-row circular icons | Border colour eases on all sides | 350 ms | cubic-bezier(0.55, 0.055, 0.675, 0.19) |
| Hover | Contact and navigation buttons | Background colour eases; button wrapper opacity eases | 150 ms to 350 ms background, 200 ms wrapper | ease |
| Hover | Button arrow icons | Arrow shifts within the button | 300 ms | ease-in-out |
| State change | Fixed top bar and hero heading | Background colour and heading opacity ease | 350 ms | ease, heading cubic-bezier(0.215, 0.61, 0.355, 1) |
| Hover or focus | Contact panel fields and editor mock blocks | Border, background and block opacity ease | 350 ms | ease |
| Pressing a question row | Question answers | Row opens or closes | not recorded | not recorded |
| Pressing a contact button | Contact overlay panel | Panel appears or disappears | not recorded | not recorded |

Inspection-only measured values, recorded in the stylesheet but not separately observed as distinct motion, and therefore not to be built as extra timed behaviour beyond the rows above: card image-position easing at 1000 ms on the layered cards; one visual panel background at 500 ms; a card overlay opacity at 300 ms on hover; a pin transform at 300 ms beside its spin; and footer end-panel transform at 350 ms on hover. These values are documented here for honesty; the visible page must not depend on them.

## Responsive

Rendered evidence exists at exactly two viewports: 1440 by 900, where the page measured about 15235 px tall, and 390 by 844, where it measured about 13142 px tall. Measured breakpoints in the reference recur near 479 px, 767 px, 768 px and 991 px. Below the wide breakpoints the hero headline scales down while staying multi-line and oversized, project-card name and year rows stack, layered imagery panels compress, the about columns stack with the editor mock below the copy, the team row wraps, the services grid collapses to one column, the testimonial strip compresses, question rows keep their circular icons, and the fixed top bar tightens while staying fixed. The pixel-cell blink was recorded on desktop capture and not in the mobile started set, so at phone width those cells may rest still; the shine, floating chips and review-row crawl were recorded on both viewports. Intermediate widths between the two captured viewports were not separately rendered, so fluid behaviour there should follow the same stacking rules without inventing new layouts.

## What does not exist

- No cookie or consent banner of any kind, and no privacy popup.
- No working contact form: no submission, no sending, no challenge widget, and no real input behaviour in the editor mock.
- No playing video: the one background-video moment is a labelled static placeholder panel.
- No case-study pages, blog, pricing table, checkout, booking calendar or newsletter.
- No real studio, client, person, city, logo or address anywhere; every identity is fictional and every address ends in .example.
- No auto-advancing testimonial carousel, marquee timing, count-up statistics or parallax timing beyond the measured rows; scroll reveals rest settled because their timing was not recorded.
- No second page in the build: navigation is on-page anchors and the contact overlay is a closing panel in the same document.

## Build

Build one self-contained page with no external resources: no webfonts, no images, no audio, no video, no iframes and no network calls. Project imagery, portraits, chips and the editor mock are labelled placeholder panels in the measured colours and named colours. The fixed top bar, hero, twelve project cards, client strip, testimonials, about and team, services, questions, closing invitation, footer and inert contact panel appear in that order. Loops — shine, chip drift, pixel blink, review-row crawl — run only at their measured durations and stop under reduced motion; hover timings follow the motion table exactly; everything marked not recorded changes plainly or rests settled. All links point to in-page anchors or .example addresses. Keep every heading, card summary and paragraph readable with scripting disabled; motion is an enhancement layered over a complete static page, never a gate in front of the content.

## Verify

Check the finished page against this specification point by point. Confirm the fixed top bar carries the fictional wordmark, four navigation links with 350 ms underline growth, a static local-time readout and a contact button. Confirm the hero headline is oversized with its descriptor, tagline and contact button, resting settled with only shine and chip drift moving. Confirm twelve fictional project cards alternate dark and pale, each with name, year, summary and labelled layered imagery, and that the review-row card, rule-line card, pin card and static video-placeholder card carry their measured hover and loop timings. Confirm the client strip, testimonials with circular portraits, about beside the inert editor mock, team row, services grid, closed question rows, closing invitation, footer with its three social labels, and the inert contact panel with invented budget ranges all appear in order. Confirm the palette uses only the five measured hex values, with named colours for imagery and opacity mixes for greys. Confirm the motion table timings exactly: shine 6000 ms with its four delays, chips at 8000 ms, 10000 ms and 20000 ms, pixel blink 5000 ms, review rows 50000 ms, navigation 350 ms, card background 1000 ms, rule lines 800 ms, pin spin 1000 ms, and everything marked not recorded changing plainly. Confirm reduced motion stops every loop, phone width stacks the columns under a tightened fixed bar, and no consent banner, working form, playing video or real identity appears anywhere.
