---
title: Everfern — Agents That Keep Improving
sourceUrl: https://www.adaline.ai/
siteType: Tech & SaaS
author: tole
tags: ai-agents, self-improving, evaluations, logo-marquee, cream-and-green
---

# Everfern — Agents That Keep Improving

## Role

You are a front-end developer building a one-page marketing site for Everfern, a fictional platform that helps teams building AI agents watch how those agents behave in production, turn repeated behaviour into evaluations and test data, and ship fixes with confidence. The page is a long, calm, cream-coloured scroll: a sticky top bar, a spare hero with a large light heading and two buttons, a slowly scrolling strip of customer names, three feature blocks with animated product-visual panels, a short essay-style section about agents improving on their own, a grid of thirteen testimonial cards, a four-step loop diagram whose paths draw themselves when scrolled into view, an enterprise section, a final call to action, and a deep-green footer with a large heading and three link columns. Add nothing beyond this specification: no pricing table, no blog index, no sign-up form, no chat widget, and no second page.

## Goal

One self-contained page that feels like a quiet greenhouse for software: warm off-white ground, deep green ink, small monospace labels, generous white space, and product panels that are quietly alive — bars rising from a baseline, dots pulsing in staggered waves, rows of tiny monospace text cycling, a live badge breathing. Motion is exact where it was measured in rendered capture: the navigation, hero copy, hero buttons and customer strip rise and fade in on load over roughly half a second each with staggered delays, the customer strip drifts sideways in a very slow continuous loop, the loop diagram draws its two paths over about a second apiece when it enters the viewport, and the small product-visual animations run on their measured cycles. Where a duration was not recorded, the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional company name, customer names, people, quotes, and copy written in this prompt. Every name on the page is invented.
- Keep the palette to the measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Tints are mixed from the measured colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, every entrance, the customer-strip loop, the path drawing, and every pulsing or cycling product visual settles instantly into its final readable state, with no looping animation at all.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@everfern.example.
- Product visuals are labelled placeholder panels describing the interface they stand for, with simple animated bars, dots, and rows drawn inside them; no real screenshots, logos, or photography are embedded.
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.
- Every control is reachable by keyboard with a visible focus outline, and nothing essential is revealed by hover alone.

# Replica Specification

## §1 Palette and type

Measured colours, and only these hex values:

- Warm cream #fafbf7: the page ground.
- Near-white #fdfefb: card surfaces, panels, and pale text on the deep-green footer.
- Deep fern green #123b0e: primary text, headings, the primary button fill, and the footer ground.
- Forest green #124627: secondary headings, link text, and the loop-diagram strokes.
- Moss green #2b6b5e: accents, live badges, pulsing dots, diagram pills, and highlighted marks at full strength.
- Sage grey-green #a6b9b5: secondary text, captions, and quiet labels.
- Pale mist #cbdad6: hairline borders, dividers, and resting pill outlines.
- Pale leaf tint #ddeabd: highlighted marks, badge fills, and soft panel washes.

Shadows are the deep green or plain black at low opacity; never introduce a coloured shadow. The animated bars, dots, and rows inside the product panels are drawn only from the greens, sage, and mist above, mixed at partial opacity where a softer step is needed.

Typography by character only, never by name. Body text and headings use a clean, neutral grotesque sans with a system sans fallback; headings are large, light in weight, tightly tracked, and set in the deep green with plenty of air around them. Small pills, eyebrow labels, table-like rows, and code-ish fragments use a plain monospace face at a small size, often uppercase or widely tracked. A refined serif display face appears sparingly for an occasional display word or pull-quote, and a bookish serif carries any long-form essay paragraph. Buttons are small, mostly monospace or small sans, with fully rounded or gently rounded corners. Cards and product panels have modest corner rounding, roughly ten to twelve pixels, a hairline mist border, and a very soft shadow. The overall impression is sparse and editorial rather than dense or dashboard-like, even where the product panels show data.

## Header

A sticky top bar, about sixty pixels tall, sits over the cream ground with a hairline bottom border that may be barely visible. At the left sits a small Everfern wordmark with a simple leaf-like mark. In the middle or right sit a few quiet text links — "Product", "Pricing", "Enterprise", "Changelog", "Docs", "Blog" — and at the far right a small text link "Book a demo" beside a solid deep-green pill button reading "Start building". On load the whole bar fades in while sliding down a short distance from above, at the measured 520 ms with a 580 ms delay and a strong ease-out curve, so it is the last of the opening elements to settle. Links rest in deep green and change colour or opacity on hover; no hover timing was pinned down for the header links themselves, so keep the change plain and immediate rather than inventing a duration. On narrow screens the links collapse behind a single square menu button at the right edge; the menu's exact contents were not recorded, so build a simple disclosure listing the same links and the same button, opening and closing plainly with no invented timing. Nothing else stands in the header: no search field, no language switcher, no announcement strip above it.

## Hero

The hero is spare and left-aligned within a centred column, with a large amount of cream space around it. First a small monospace eyebrow pill reading "The self-improving agent", in moss green on a pale leaf wash or outlined in mist. Then the main heading in very large light sans: "Keep learning, quietly." — or set as two short lines if the column demands it. Under it, one supporting paragraph in sage-grey-green sans explaining, in Everfern's voice, that the platform watches live agent runs, surfaces problems before customers notice them, turns what it finds into evaluations and fixes within minutes, and lets the team finally feel sure about what their agents will do next. Below the paragraph sit two buttons side by side: a solid deep-green pill "Start building" with near-white text, and an outlined pill "Read the guide" with deep-green text on cream. The hero copy block rises about fourteen pixels while fading in at the measured 520 ms with a 20 ms delay; the button row follows with the same rise-and-fade at the measured 540 ms with a 150 ms delay, both on the same strong ease-out curve. A product-visual panel may sit under or beside the copy — a rounded near-white card with a hairline border containing small animated bars, a pulsing live badge, and rows of tiny monospace text — fading in at the measured 1000 ms with a 750 ms delay where such a stage panel is used. Keep the hero free of photography, stock imagery, star ratings, and press quotes; the calm type and the one quiet panel carry it.

## Customer strip

Directly under the hero, a small monospace label reads "Teams already growing with Everfern", followed by a horizontal strip of customer names that scrolls sideways in a continuous, very slow loop. The strip container rises and fades in on load at the measured 600 ms with a 500 ms delay; the sideways drift itself runs at the measured 233 seconds per full loop, linear, translating the doubled track by half its width so the loop is seamless, and it never pauses for hover in any way that was recorded — if you pause it on hover or focus for readability, do so plainly and treat that as an accessibility courtesy, not a measured behaviour. The names are rendered as quiet text wordmarks in bordered pills or as plain dimmed wordmarks, all fictional, in this order: Northbeam Health, Cartwheel, Fieldnote, Harborly, Samepage, Letterbox Labs, Discourse Club, Meridian Partners, Glueworks, Atrium AI, Coframe Studio, Serif Health, Simpledocs, Daybreak Bank, and Statflo. Duplicate the list once inside the track so the loop wraps without a jump, hide the duplicate from assistive technology, and keep every name readable at rest under reduced motion, where the strip simply stands still and may wrap or scroll manually within itself without widening the page.

## Features

Three feature blocks follow, each pairing a heading and a short paragraph with an animated product-visual panel. Alternate or stack them in a calm rhythm with generous vertical spacing; each panel is a rounded near-white card, hairline mist border, soft shadow, carrying a small monospace caption label and simple drawn interface elements — never a real screenshot.

The first block is headed "See what your agents actually do" and explains that Everfern ingests live run records and groups repeated agent behaviour into behaviour maps the team can browse, so patterns that were invisible in raw logs become obvious. Its panel shows a cluster of small dots and short rows that pulse in staggered waves: dots fade to half strength and back on the measured 2000 ms cycle, each offset from its neighbours by a small stagger step of about seventy milliseconds, so a ripple travels across the panel.

The second block is headed "Evaluations that draft themselves" and explains that spotted behaviours and user feedback are turned into ready-made tests, so regressions are caught before a new agent version reaches customers. Its panel shows rows of tiny monospace checklist items cycling through states, with row backgrounds and text shifting at the measured 280 ms and 200 ms timings on the shared ease-out curve, and a small chevron that rotates over 200 ms when a row expands.

The third block is headed "Edge cases become coverage" and explains that lifelike synthetic data is generated for the awkward cases teams keep meaning to test and the ones nobody knew existed. Its panel shows a row of vertical bars rising and settling from a shared baseline, each bar transforming at the measured 360 ms on the shared ease-out curve, with a small spinning indicator at the measured 1000 ms linear cycle where a generation step is in progress, and a breathing live badge at the measured 1800 ms ease-in-out cycle.

Panels that mount as cards rise and fade in at the measured 680 ms with a 300 ms delay on the same strong ease-out curve as the hero. Beyond the cycles named here, do not invent extra panel choreography; if a panel element has no measured timing, it rests finished.

## Self-improvement essay

A narrower, essay-like section follows, set in the bookish serif for its paragraph and the light sans for its heading: "Agents that keep getting better on their own". The paragraph describes Everfern as the learning layer between run records and agent changes — behaviours, evaluations, data — and contrasts it with code assistants that guess at fixes without checking them, arguing that this loop is grounded in real signals from real usage, so each change is verified before it ships. Keep it to one heading and one or two paragraphs, with perhaps a single highlighted phrase washed in pale leaf tint. No illustration, no pull-quote graphic, and no author byline were recorded for this section; a gentle fade-and-rise as it scrolls into view is acceptable only at the measured 700 ms ease-out timing recorded for essay reveals, and under reduced motion or without scripting the text simply stands finished and readable.

## Testimonials

A grid of thirteen testimonial cards follows, each a near-white rounded card with a hairline border holding a short quote in sans or serif, then the speaker's name, role, and fictional company in small text, with a small placeholder logo mark described in words rather than drawn as a real logo. All thirteen speakers and companies are invented; keep the quotes in the spirit below, one or two sentences each:

1. A product manager at a large consultancy says the tool has become essential for her team building generative-AI products. Speaker: Tessa N., Product Manager, Meridian Partners.
2. A technical staff member at an AI lab calls it the best platform he has found for closing the gap between technical and non-technical language-model work. Speaker: Ivan W., Member of Technical Staff, Northlab.
3. A chief executive says prompt iteration and evaluation used to be painful, and the tool changes that completely. Speaker: Jonas P., CEO, Coframe Studio.
4. A chief executive says it is now a core part of their stack and cut their poor-answer rate to almost zero. Speaker: Asha E., CEO, Epsilon Health.
5. An AI engineer describes evaluations as automating the manual review of every user interaction. Speaker: Lio M., AI Engineer, Thrive Ventures.
6. A director says AI work cannot follow a rigid waterfall plan; teams keep returning to the drawing board. Speaker: Marta R., Director, Agent Platform, Harborly.
7. A co-founder says at scale there are too many problem types and patterns to pin down by hand. Speaker: Ari D., Co-founder and CEO, Samepage.
8. A founder says the goal in this market is to learn as often as possible. Speaker: Bram K., Founder and CEO, Fieldnote.
9. A growth advisor says onboarding matters far more for AI products because the experience is not deterministic. Speaker: Galen V., Advisor and Head of Growth, Letterbox Labs.
10. A go-to-market lead says the hard part is turning the hype in people's heads into real value. Speaker: Bryn H., Founding Go-to-Market Lead, Fieldworks.
11. A co-founder says communication loses detail, so holding a feature's whole lifecycle in one place is very valuable. Speaker: Dario G., Co-founder and CEO, Glueworks.
12. A co-founder says his team keeps rechecking whether they use the right techniques and processes. Speaker: Elio O., Co-founder and CEO, Atrium AI.
13. A co-founder says putting customers first is how you keep ahead when things keep shifting. Speaker: Rae J., Co-founder and CEO, Daybreak Bank.

The grid is multi-column on wide screens and single-column on narrow ones. Cards rest finished; no card hover lift, tilt, or carousel behaviour was recorded, so build none. Small pulsing dots or live badges may appear inside a card's placeholder logo area only on the measured cycles already named; otherwise keep the cards still.

## Loop diagram

Next, a section headed "Ship once. Improve forever." holds a four-step loop diagram, roughly square, drawn as an inline vector figure with an accessible label naming the steps in order: "Trace", "Behaviours", "Evaluations and data", "Improve". The four steps sit as small monospace pills arranged around a loop, connected by two curved paths with arrowheads. When the diagram scrolls into view, the first path draws itself over the measured 950 ms with an 850 ms delay, and the second path over the measured 1000 ms with a 1932 ms delay, both on the shared ease-out curve and both ending fully drawn and staying drawn. The arrowheads fade in at the measured 220 ms and the step pills fade and shift at the measured 350 ms on the same curve. Before the diagram enters the viewport it may rest undrawn, but with scripting disabled or reduced motion requested the complete loop — both paths, both arrows, all four pills — is shown finished at once. A short supporting line under the heading may explain that every production run feeds the next improvement; keep it to one sentence and invent no statistics.

## Enterprise

An enterprise section follows, headed "Enterprise controls for agents that improve themselves", with one paragraph listing, in words, the compliance and control story: an independently audited security programme, European data-protection readiness, single sign-on with directory sync, health-data safeguards, and privacy agreements for personal data — closing with the thought that whatever a security chief's wish list holds, Everfern has more. Present the items as a row of small outlined monospace pills or a simple two-column list; no badge artwork, certificate logos, or audit dates were recorded, so invent none. The section rests finished, with no measured entrance of its own beyond the generic essay reveal already described.

## Final call to action

A final, centred call to action on the cream ground: the heading "Let your agents improve themselves now." in the large light sans, and the same two buttons as the hero — solid deep-green "Start building" and outlined "Read the guide" — side by side beneath it. No email field, no countdown, no discount badge, and no secondary fine print were recorded; keep the section to the heading and the two buttons with generous space around them. The buttons point to in-page anchors or .example addresses like every other link on the page.

## Footer

The footer is a deep fern green field with near-white and sage text. At its top, the large light heading returns: "Keep learning, quietly." Below it, three link columns headed "Company", "Resources", and "Connect" in small monospace. Company lists: The self-improving agent, Labs, Applied, Blog, Careers. Resources lists: Documentation, API reference, Data processing agreement, Privacy policy, Terms of service, Report a vulnerability. Connect lists: Code repository, Newsletter, Professional network, Social profile, Video channel. Every footer link is inert, pointing to an in-page anchor or a .example address, and the contact address hello@everfern.example may appear once in the Connect column. A bottom row carries the copyright line "© 2026 Everfern Inc." in small sage text. No address block, no phone number, no app-store badges, and no language selector appear in the footer.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 9110 started animations on a page about 12970 pixels tall, and the mobile capture at 390 by 844 recorded 7875 started animations on a page about 11496 pixels tall, both with no errors. Those large counts are dominated by the small product-visual animations — thousands of pulsing dots, rising bars, and cycling rows restarting throughout the scroll and hover passes — not by thousands of distinct effects; the distinct measured behaviours are the ones in the table. The headline findings: the four opening entrances run at roughly half a second each with staggered delays, the customer strip loops over 233 seconds, the loop diagram genuinely draws its two paths when scrolled into view, and the product panels are continuously alive on short measured cycles. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Load | Sticky navigation bar | Fades in, sliding down a short distance from above | 520 ms | 580 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Load | Hero copy block | Rises about 14 px while fading in | 520 ms | 20 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Load | Hero button row | Rises about 14 px while fading in | 540 ms | 150 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Load | Customer strip container | Rises about 14 px while fading in | 600 ms | 500 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Load | Mounted product card | Rises about 14 px while fading in | 680 ms | 300 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Load | Hero stage panel | Fades in | 1000 ms | 750 ms | ease-out |
| Loop | Customer name strip | Track drifts sideways by half its width, seamless loop | 233000 ms | 0 ms | linear |
| Loop | Product-panel dots | Fade to half strength and back, staggered by about 70 ms steps between neighbours | 2000 ms | staggered | cubic-bezier(0.4, 0, 0.6, 1) |
| Loop | Live badge dot | Breathing pulse | 1800 ms | 0 ms | ease-in-out |
| Loop | Generation spinner | Full rotation | 1000 ms | 0 ms | linear |
| Scroll / cycle | Product-panel bars | Bars rise and settle from a shared baseline | 360 ms | 0 ms | cubic-bezier(0.32, 0.72, 0, 1) |
| Cycle | Small round markers in panels | Short opacity or scale step | 900 ms | 0 ms | ease-out |
| Cycle | Monospace checklist rows | Row content shifts and recolours | 280 ms / 200 ms | 0 ms | cubic-bezier(0.32, 0.72, 0, 1) |
| Cycle | List rows in panels | Background colour steps | 120 ms / 370 ms | 0 ms | ease-out / linear |
| Click / expand | Row chevron | Rotates to point up or down | 200 ms | 0 ms | cubic-bezier(0.32, 0.72, 0, 1) |
| Scroll into view | Loop diagram, first path | Path draws itself | 950 ms | 850 ms | cubic-bezier(0.32, 0.72, 0, 1) |
| Scroll into view | Loop diagram, second path | Path draws itself | 1000 ms | 1932 ms | cubic-bezier(0.32, 0.72, 0, 1) |
| Scroll into view | Loop diagram arrowheads | Fade in | 220 ms | not recorded | cubic-bezier(0.32, 0.72, 0, 1) |
| Scroll into view | Loop diagram step pills | Fade and shift into place | 350 ms | not recorded | cubic-bezier(0.32, 0.72, 0, 1) |
| Scroll into view | Essay text blocks | Fade and rise | 700 ms | not recorded | cubic-bezier(0.32, 0.72, 0, 1) |
| Hover | Header and footer links | Colour or opacity change; no timing pinned down | not recorded | not recorded | not recorded |
| Hover | Testimonial cards | No lift, tilt, or shadow change recorded | not recorded | not recorded | not recorded |
| Click | Mobile menu button | Opens the link disclosure; contents and timing not recorded | not recorded | not recorded | not recorded |
| Auto | Hero rotation or testimonial carousel | None recorded; nothing auto-advances | not recorded | not recorded | not recorded |

Micro-transitions measured in the stylesheet but not tied to a distinct observed element — background and text colour shifts at 180 ms, and small translate-and-opacity steps at 240 ms and 180 ms, all on the shared ease-out curve — may be used for button and pill state changes; do not use them to invent new effects elsewhere. Under reduced motion every row of this table collapses to its final state instantly, including the 233-second strip loop and the diagram drawing.

## Responsive

Both a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844 were rendered and measured, with the same opening entrances, the same customer-strip loop, and the same diagram drawing at both sizes; the mobile page is somewhat shorter, consistent with single-column stacking. The header keeps the wordmark at the left and collapses its links behind a square menu button at the right on narrow screens, with the primary button reachable inside that disclosure. The hero heading steps down in size but stays large and light, the two hero buttons stack or wrap without crowding, and the customer strip keeps drifting within its own overflow without widening the page. Feature blocks stack panel below text on narrow screens, the testimonial grid collapses to one column, the loop diagram scales down as a whole while keeping its four pills legible, the enterprise pills wrap, and the footer columns stack above the copyright line. Exact breakpoint widths were not recorded and must not be presented as measured; choose conservative breakpoints that preserve this hierarchy, keep every control comfortably tappable, never rely on hover alone, and ensure no horizontal scrolling at either captured size. The mobile menu's exact contents and any opening animation were not recorded, so the disclosure is built plainly from the same links, as described in the header section.

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, customer logos, or external media; labelled placeholder panels, drawn bars and dots, and text wordmarks only.
- No pricing table, plan comparison, or checkout flow.
- No sign-up form, email capture field, or demo-booking form; buttons are inert anchors.
- No blog index, article list, or news block beyond the single footer and header link labels.
- No testimonial carousel, hero rotation, or any auto-advancing content.
- No statistics band, customer-count claim, uptime figure, or benchmark chart with invented numbers.
- No compliance badge artwork, certificate logos, or audit dates in the enterprise section.
- No address block, phone number, app-store badges, or language selector in the footer.
- No hover lift or tilt on testimonial cards, and no invented timing for link hovers or the mobile menu.

## Build

One self-contained page with semantic landmarks: a header holding the wordmark, navigation, and primary button; a main column holding the hero, customer strip, three feature blocks, essay section, testimonial grid, loop diagram, enterprise section, and final call to action in that order; and the deep-green footer. Custom properties for the eight measured colours, transform and opacity for all animation, and the measured durations and delays from the motion table applied exactly. The customer strip track is doubled for a seamless loop with the duplicate hidden from assistive technology. The loop diagram is an inline vector figure with an accessible label naming its four steps, drawn on scroll into view and shown finished without scripting or under reduced motion. Product panels are labelled placeholder regions whose bars, dots, rows, spinner, and live badge animate on their measured cycles and settle still under reduced motion. Every control is keyboard reachable with a visible focus outline, the mobile disclosure is a real button controlling a real list, and the page remains fully readable with scripting disabled because all copy, names, cards, and the finished diagram are present in their final state.

## Verify

Check the finished page against this prompt: a sticky sixty-pixel header with the Everfern wordmark, six quiet links, a demo link, and a solid green pill button, fading and sliding in at 520 ms after a 580 ms delay; a spare hero with a monospace eyebrow pill, the large light heading, one supporting paragraph, and two buttons rising in at 520 ms and 540 ms with their measured delays; a customer strip of the fifteen fictional names drifting sideways over a 233-second linear loop inside a container that rose in at 600 ms after 500 ms; three feature blocks with the specified headings and animated placeholder panels — staggered 2000 ms dot pulses, 280 ms and 200 ms row cycles with 200 ms chevrons, 360 ms rising bars with a 1000 ms spinner and 1800 ms live badge; a serif essay section; thirteen testimonial cards with the invented speakers in order and no hover effects; a loop diagram headed "Ship once. Improve forever." whose two paths draw at 950 ms after 850 ms and 1000 ms after 1932 ms when scrolled into view, with 220 ms arrows and 350 ms pills; an enterprise section with compliance items in words only; a final call to action with heading and two buttons; a deep-green footer repeating the heading over three link columns and the copyright line; only the eight measured hex values anywhere; no external media, no real company, customer, or person names, no addresses other than .example; no horizontal scrolling at 1440 by 900 or 390 by 844; and reduced-motion mode showing everything settled, the strip still, and the diagram fully drawn.
