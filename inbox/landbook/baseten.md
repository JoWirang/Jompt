---
title: Northbeam Inference Cloud Landing Page
sourceUrl: https://baseten.co
siteType: SaaS & Dashboard
author: tole
tags: ai platform, inference, saas, pastel, landing page
---

# Northbeam Inference Cloud Landing Page

## Role

You are a senior front-end engineer and visual designer. Recreate, as a single self-contained page, the structure, rhythm, and visual character of a modern artificial-intelligence infrastructure marketing homepage: a calm near-black-and-white editorial layout, very large tight-tracked headlines, small monospace eyebrow labels, hairline rules, and soft pastel product panels in pale green, pale blue, pale lilac-pink, and pale amber. Every name, person, company, figure, and line of copy below is fictional and must be used as given; do not substitute real brands, real customers, or real product names.

## Goal

Build a convincing homepage for "Northbeam", a fictional platform where engineering groups train, serve, and scale custom and open models. A visitor should grasp three things within one screen: the platform unifies serving, training, and agent execution; it is aimed at production workloads rather than experiments; and it carries proof in the form of customer results and operating figures. The page is a marketing surface only. There is no working console, no real sign-in, no real model library, and no live data behind any control.

## Rules

- One page, one scroll. Navigation items may open the described menu panels, but no control navigates to a real external service; use in-page anchors or placeholder links on a `.example` domain, for example `https://northbeam.example/docs`.
- Media is represented by clearly labelled placeholder boxes with a short caption inside, such as "Placeholder: abstract vector diagram of a serving pipeline". Never hot-link imagery, never draw a real logo, and never imitate a real customer's mark; customer names appear as plain fictional wordmarks in type only.
- Keep the palette to the measured values in §1. Do not add gradients that introduce new hues, and do not use stock-photo colour washes.
- Type is a neutral humanist sans for display and body copy, paired with a monospace for eyebrows, figures, and small labels. Do not name or load a proprietary typeface; use a system sans stack and a system monospace stack.
- Do not add a cookie banner, a consent dialog, a chat widget, a newsletter pop-up, or a discount modal. None of those belong in the build.
- Motion follows §8A only. Where a row says "not recorded", use a plain instant state change or a conservative fade with no invented timing claim in comments or copy.
- Respect reduced-motion preferences: with that preference set, reveals become instant and no looping cursor blink runs.
- Every interactive element is reachable by keyboard, shows a visible focus ring, and exposes its expanded state where it toggles a panel.

# Replica Specification

## §1 Palette and type

Measured colours, and the only hex values allowed in the build:

- Ink near-black `#0E0E0E` — headline and body copy on light grounds, dark footer ground, primary button fill.
- White `#FFFFFF` — page ground, card ground, copy on ink.
- Vivid signal green `#19E76E` — small status dot, tiny highlights, and the occasional underline accent. Use sparingly; it is a signal, not a surface.
- Pale green `#D7FACE` — first product panel and success-tinted result card.
- Pale blue `#D4EBFF` — second product panel and cool result card.
- Pale lilac-pink `#F4E7F2` — third product panel and soft result card.
- Pale amber `#FFEDC4` — fourth product panel and warm result card.

Hairlines, muted copy, and panel edges are tints or low-opacity versions of the ink above; do not introduce a separate grey hex. Pastel panels carry ink copy directly, with no dark overlay.

Type character: display headlines are a clean humanist sans at very large sizes, tight line-height near 1.0, slight negative tracking, mixed case, and short line lengths so each headline breaks into two or three stacked lines. Body copy is the same family at a comfortable reading size with line-height near 1.5 and a measure under roughly sixty characters in narrow columns. Eyebrows, index numbers, and figure labels are monospace, uppercase, small, and letter-spaced. Buttons are sans, medium weight, mixed case. Quotes are larger than body copy and set in the display family at a lighter weight.

Layout character: a wide outer margin, a twelve-column feel, generous vertical spacing between major bands, hairline rules separating rows, and cards with modest corner rounding and flat fills. Nothing is glassy, nothing floats with a heavy shadow, and there is no decorative blur.

## Header and navigation

A slim top bar sits above the hero. Left: the fictional wordmark "Northbeam" in bold sans beside a small square mark drawn with CSS. Centre or right, in order: Products, Solutions, Resources, Customers, Pricing, Models, Docs. Far right: a quiet "Log in" text link and a filled ink pill button "Get started" with white copy. The bar ground is white, separated from the hero by a hairline, and it stays in place while scrolling.

Products opens a wide menu panel with five rows, each row a bold name plus a one-line description: "Dedicated Serving — Serving for your specialised models"; "Model APIs — Frontier model APIs from day zero"; "Training — Outperform closed models with your own"; "Sandboxes — A secure place for agents to run"; "Grid — Govern model access and cut AI spend". Solutions opens a grouped panel with three labelled groups. "By stage": Startups, Enterprise. "By industry": Healthcare, Financial services. "By use case": Coding, Voice, Labs, each with a short supporting line. Resources opens a panel with Blog, Guides, Webinars, Events, Changelog, Contact, Careers, Newsroom, plus a featured card labelled "Placeholder: featured article artwork" with the fictional headline "The building blocks of the open frontier". Only one panel is open at a time; Escape closes it and returns focus to its trigger.

## Hero

The hero is a white band with a faint dotted or fine-line texture suggested by a labelled placeholder strip behind the headline area, kept extremely subtle. The headline reads, over two lines: "The open frontier is built on Northbeam". Beneath it, one paragraph: "Northbeam brings serving, training, and execution together on one platform for the fastest-growing product groups in the world." Two calls to action follow: a filled ink pill "Start building" and a quiet outlined pill "Talk to an engineer".

Below the calls to action, a row of five product strips previews the platform. Each strip pairs a small abstract placeholder diagram with one line: "Scale custom models with performance tuned to your workload."; "Production-ready APIs for frontier models on day zero."; "Train custom models with your own code or our training toolkit."; "Everything agents need to act fast, on one platform."; "The control layer to govern access, monitor usage, and route requests." On wide screens the strips sit side by side divided by hairlines; the active strip is full ink while siblings sit at reduced opacity, and hovering or focusing a strip raises it to full opacity.

## Manifesto band

A single large paragraph in display type, left-aligned, occupying most of the width: "Scale beyond the frontier with intelligence that is durable: data you own, costs you can control, and the freedom to choose the best model for each task. Built for performance and reliability, with engineers who work as an arm of your group." Key phrases may carry a pale-green highlight wash. No button sits in this band; its job is pace and confidence before the product detail.

## Products band

Eyebrow in monospace: "OUR PRODUCTS". Headline: "Built for every AI workload". Under it, a grid of product cards, one per product named in the Products menu. Each card uses one pastel fill from §1, a bold product name, two or three lines of fictional descriptive copy, a small labelled placeholder for an abstract vector diagram, and a text link such as "Explore Dedicated Serving". Cards are flat, equal in height within a row, and separated by white gutters rather than shadows.

Beside or below the grid, a featured-customer panel on white with a hairline border: eyebrow "Featured customer", fictional wordmark "Harborline" in type, and the quote: "Through this partnership we can serve many kinds of models, so my group can focus on the ones that fit best." Attribution: "Mara Ellison, VP of Engineering". A quiet link reads "Explore customer stories".

## Customer results band

Eyebrow in monospace: "CUSTOMER RESULTS". Headline: "Northbeam in production". Supporting line: "From the exam room to the analyst's desk, see how groups run the AI their customers rely on."

Then a stack or carousel of five result stories. Each story has a lead-in line, one oversized figure, a short category label, a supporting quote, an attribution with a fictional name and role, and a "Read story" link. Use these fictionalised entries:

1. "For faster answers at the point of care, clinical search delay falls by" — figure "74%" — label "Clinical search" — quote about training and deploying faster, cheaper models with results in under half an hour — "Elena Ruiz, SVP of Machine Learning".
2. "To keep analysts in their flow, the first token arrives" — figure "4× faster" — label "Financial analysis" — quote about delay requirements and bursty workloads no longer queuing behind other users — "Arjun Mehta, CTO".
3. "To cover more of the web in less time, search throughput" — figure "triples" — label "Web research" — quote about spiky workloads, paying for peaks rather than valleys, and an easy switch to open models — "Mina Park, Engineering Lead".
4. "To give customers better answers, GPU management is handed over" — figure "fully managed" — label "Customer support" — quote about focusing on output quality rather than serving and capacity — "Jonas Weber, Head of Platform".
5. "To offer AI meeting notes at scale, running costs fall by" — figure "48%" — label "AI meeting notes", with secondary figures "2–3× lower delay" and "48% lower cost" — quote about transcripts that cannot be lost if the service pauses for half a minute — "Priya Nair, AI Engineer".

Result cards alternate the pastel fills from §1. A summary list under the stack repeats each lead-in as a plain row, and a final link reads "All customer stories". If a carousel is used, provide previous and next buttons plus a visible position indicator; auto-advance is not recorded, so do not auto-advance.

## Closing call to action and figures

Eyebrow in monospace: "GET STARTED". Headline over two lines: "Built to scale. Ready to serve." Calls to action repeat the hero pairing: filled pill "Start deploying" and quiet pill "Talk to an engineer".

Underneath, three numbered figure rows divided by hairlines, each with a monospace index, a label, and a large figure: "001 — Uptime — 99.99%"; "002 — Cloud providers — 18+"; "003 — Daily serving calls — 12B+". Figures are fictional and must stay as given.

## Footer

The footer ground is ink with white copy. Link columns headed Products, Resources, Legal, and Developer repeat the product names plus Blog, Guides, Webinars, Events, Changelog, Contact, Careers, Newsroom, Privacy Policy, Terms and Conditions, Service Level Agreement, Model Library, and Documentation. A status line shows the vivid green dot beside "All systems normal". Social links are plain text labels, "GitHub" and "LinkedIn", pointing at `.example` placeholders. The very bottom carries an oversized wordmark "Northbeam" spanning the full width in white display type, a repeat of the hero headline in small type, and the line "© 2026 Northbeam". Contact email, if shown, is `hello@northbeam.example`.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then live impression. Rows without a measured value say "not recorded" and must not be given invented timings.

| Trigger | Element | Effect | Duration / easing | Evidence |
| --- | --- | --- | --- | --- |
| Page load | Hero headline and supporting copy | Rise into place with a fade | 560ms, staggered by a per-element delay; stylesheet easing cubic-bezier(.22, 1, .36, 1) | Rendered capture (rise, 560ms) and measured stylesheet |
| Page load | Fine line or diagram strokes in hero artwork | Stroke draw-on | 700ms, staggered by a per-element delay; stylesheet easing cubic-bezier(.75, 0, .1, .99) | Rendered capture (draw, 700ms) and measured stylesheet |
| Menu open | Navigation menu panel | Reveal with fade and slight drift | 300ms ease-out for the panel reveal; inner items fade and drift over 180ms with a 60ms delay, cubic-bezier(.4, 0, .2, 1) and cubic-bezier(.22, 1, .36, 1) | Measured stylesheet animation |
| Menu close | Navigation menu panel | Fade out while visibility flips after the fade | 300ms ease-out, visibility delayed 300ms | Measured stylesheet transition |
| Hover / focus | Product strip in hero row | Opacity rises to full | 400ms for opacity shifts on some elements, 300ms and 200ms opacity shifts also rendered | Rendered capture and measured stylesheet |
| Hover | Text links and nav items | Colour shift | 300ms, ease | Rendered capture (colour, 300ms) and measured stylesheet |
| Hover | Buttons | Background-colour shift | 300ms, ease in capture, ease-out in stylesheet variants | Rendered capture and measured stylesheet |
| Scroll into view | Product and result cards | Card entrance fade/rise | 300ms ease-out for card-in; 200ms ease-out for the smaller reveal-card variant | Measured stylesheet animation |
| Expand / collapse | Accordion-style rows where present | Row height opens via grid rows | 500ms ease-out | Measured stylesheet transition |
| Transform states | Sliding panels and arrows | Transform and opacity move together | 400ms, cubic-bezier(.75, 0, .1, .99); path-shape and clip-path variants rendered at 400ms, 460ms, and 640ms with the same family of easing | Rendered capture and measured stylesheet |
| Idle | Blinking cursor in any terminal-style label | Hard blink, two steps | 1000ms, steps(2, jump-none), infinite | Measured stylesheet animation |
| Script-driven reveals | Section entrances driven from script | Eased rise/fade | Script literals include durations of 0.4, 0.5, and 0.6 with a power2-out style easing; exact element mapping not recorded | Script literals, mapping not recorded |
| Carousel advance | Customer result stack | Slide or crossfade between stories | not recorded | Not observed with a measurable value |
| Header on scroll | Top bar background or shadow change | Any change of ground or rule | not recorded | Not observed with a measurable value |

## Responsive

The measured stylesheet switches layout at a boundary near 800px: wide rules apply from 801px upward and narrow rules at or below roughly 801px, with further wide adjustments near 1025px and 1200px. Build to that character. On wide screens the hero product strips form one row, product cards form a multi-column grid, result stories show figure and quote side by side, and the footer columns sit in one row above the oversized wordmark. On narrow screens the navigation collapses behind a menu button, hero type scales down while keeping its stacked breaks, product strips stack vertically, cards become a single column, each result story stacks lead-in, figure, then quote, figure rows stay full width, and footer columns wrap two-up before the wordmark. The oversized footer wordmark scales with viewport width and never overflows horizontally. Touch targets stay at least 44px tall. Both a wide viewport near 1440px and a narrow viewport near 390px were rendered for this specification; the narrow view uses a menu button opening stacked product and solution rows, and page height stays broadly similar across the two widths. Any behaviour beyond these layout facts, such as a rotate-device prompt, is not part of the build.

## What does not exist

- No working console, dashboard, sign-in, sign-up, or model library; every such control is a placeholder link.
- No live pricing, no checkout, and no plan comparison table on this page.
- No real customer logos, photographs, or named real companies or people.
- No cookie banner, consent dialog, chat widget, newsletter pop-up, or discount modal.
- No blog index, article body, documentation body, or careers listing; those are menu labels only.
- No search field, language switcher, or theme toggle.
- No auto-advancing carousel and no background video.

## Build

Build one static page with semantic landmarks: header, nav, main with one section per band above, and footer. Use CSS custom properties for the seven measured colours and reuse them everywhere; do not scatter additional hex values. Menu panels are toggled with a small script that manages one-open-at-a-time, Escape to close, and aria-expanded. Reveal-on-scroll uses an intersection observer adding a class that runs the card entrance from §8A, and it must no-op under reduced motion. Placeholder media are divs with a dashed hairline border, a pale fill from §1, and a centred caption naming what would sit there. Links use in-page anchors or `https://northbeam.example/...` placeholders, and the only email shown is on a `.example` domain. Keep copy exactly as fictionalised above, including figures. No external fonts, no external images, no analytics, and no third-party embeds.

## Verify

- Header block is present with title, sourceUrl, siteType, author, and at most five tags.
- Only the seven measured hex values appear, and each appears in §1.
- No real brand, customer, person, or product name appears anywhere in the page copy.
- Hero, manifesto, products, results, closing figures, and footer bands all render in order at a wide viewport and stack cleanly at a narrow viewport near 390px with no horizontal scroll.
- Each menu opens, closes on Escape, and reports its expanded state; only one panel is open at a time.
- Motion matches §8A timings where measured, and rows marked "not recorded" have no invented timing.
- With reduced motion enabled, reveals are instant and the cursor blink does not run.
- No cookie or consent element exists in the markup, and no link leaves the placeholder domain.
