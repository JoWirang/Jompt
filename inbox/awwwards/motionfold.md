---
title: Motionfold
sourceUrl: https://annnimate.com
siteType: Tech & SaaS
author: tole
tags: motion, components, dark, pricing, library
---

# Motionfold

## Role

You are a front-end developer building a single marketing site for Motionfold, a fictional subscription library of ready-made animated interface components. The page is dark from end to end: a pale announcement strip, a fixed dark navigation bar, a huge white hero headline over a curved wall of small colourful component preview cards, an interactive circular-slider demo, a six-card feature grid, a coding-tools section with tabs and an orange planet graphic, a row of newly released components, a showcase of sites built with the library, testimonials, pricing, a free-pack email card, frequently asked questions, a final call to action, and a footer with a live clock and a weekly-drop email field. A second pricing view follows the footer. Add nothing that is not specified here.

## Goal

One self-contained page that sells motion by showing it: the hero preview cards drift on a very slow loop behind the headline, sections rise into view as the visitor scrolls, navigation labels roll vertically on hover, and pricing is stated plainly with two plans and two one-off kits. Every preview, portrait, and graphic is a labelled placeholder box; load nothing external, send no data anywhere, and complete no purchase or signup.

## Rules

- Use only the fictional brand, people, prices, and copy written in this prompt.
- Keep the ground near-black and the text white; the single loud accent is a bright orange-red used for buttons, highlights, and the planet and cube graphics.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element in its settled state or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show the headline, preview cards, and every section settled, with no looping drift, marquee, or pulse.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@motionfold.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: component preview" or "Placeholder: orange planet graphic".
- Email fields are visual only; submitting one changes nothing and sends nothing.

# Replica Specification

## §1 Palette and type

Measured colours, used exactly as listed:

- Bright orange-red `#fb460d`: the brand accent for primary buttons, active states, and highlights.
- Soft orange `#fd8d68`: the muted accent for secondary highlights and glow edges.
- Near-black `#0a0a0a`: the page ground behind every section.
- Dark charcoal `#181818`: raised panels, cards, and the navigation surface.
- Pale grey `#d5d5d5`: the announcement strip and the light pricing-card ground.
- Off-white `#ebebeb`: light panel ground where a softer surface than pure white is needed.

Around those, describe the rest in words: white headline and body text, mid grey secondary labels, hairline borders a shade lighter than the panels they divide, and preview cards in assorted saturated colours — orange, gold, mint, sky blue, plum, and pale grey — each carrying a small dark label. A lime-green pulse accent appears on small status dots, described in words only.

Typography by character only: headlines use a large, heavy, clean grotesque sans with tight spacing, scaled fluidly so the hero line dominates the first viewport. Body copy and navigation use a small neutral grotesque at comfortable reading sizes. Eyebrows, labels, prices, and the footer clock use a small monospaced style, often uppercase with wide letter spacing. Corners are mostly small radii on cards and panels, with fully round pills on buttons and navigation highlights. Measured breakpoints cluster around small phones, tablets, and wide desktop widths, with separate hover-capable and hover-less variants; use those as guides rather than fixed rules.

## Announcement bar

A slim pale strip across the very top, dark text centred on the light ground: "Regional pricing is now live for Southeast Asia." The strip is plain text with no button and no dismiss control. It sits above the navigation and scrolls away with the page, while the navigation below it stays fixed.

## Navigation bar

A fixed dark bar under the announcement strip: a compact Motionfold wordmark on the left, centre links labelled Library, Pricing, Showcase, and Changelog, and an orange pill button on the right reading "Get access". Each centre link is a rolling label: two stacked copies of the word inside a masked slot, so on hover the visible copy slides up and the second copy takes its place at the measured timing, while the label colour and its pill background shift slightly faster. Hovering Library opens a large dark mega-menu panel beneath the bar; the panel fades and settles into place at the measured timing and holds columns of fictional component categories — Heroes, Menus, Sliders, Cards, Footers — each with three short fictional component names. Hovering Pricing gives it a dark pill highlight. On scroll the whole header can hide by translating upward and return when the visitor scrolls back, at the measured timing, and its top padding tightens as it settles. A small orange status dot beside the wordmark pulses continuously.

## Hero

The hero fills the first viewport on the near-black ground. Behind the text, a curved wall of small component preview cards bends in perspective like the inside of a cylinder: rows of colourful placeholder cards, each labelled with a fictional component name such as "Orbit Slider", "Stack Reveal", or "Magnetic Menu", tilted toward the centre and fading at the edges. The whole wall drifts on an extremely slow continuous loop at the measured timing, so card positions differ between visits minutes apart without ever demanding attention. A soft blurred orange mesh glow sits behind the wall, drifting and breathing slowly at the measured stylesheet timings. In front, a huge white headline reads "Give any site award-level motion in minutes." with the word "motion" picked out in the orange accent. Beneath it, one supporting line: "A growing library of production-ready animated components. Copy one in, tune the timing, ship it today." Two orange action buttons follow: "Get access" and "Browse the library". On load the headline reveals letter by letter with an orange block wiping across it; that reveal timing is not recorded, so the headline may simply appear settled if the wipe cannot be reproduced honestly. A page-load overlay fades out over the hero at the measured timing and delay, leaving the settled composition.

## Circular-slider demo

Directly under the hero, a wide dark panel holds an interactive demo: a circular slider — a ring of fictional component cards arranged around a centre dial — with a caption reading "Drag the ring. Every component in the library behaves like this: direct, physical, and finished." Small mono labels under the panel name the current card and its position in the ring. The demo is presented as a labelled placeholder arrangement with the ring cards shown as colourful boxes; no real drag physics is required, and any rotation applied must not invent a timing.

## Feature grid

A six-card grid on the dark ground, each card a charcoal panel with a small orange index number, a short title, and two lines of copy. The fictional features are: "Copy, paste, done" — components arrive as clean, self-contained code; "Timing included" — every easing curve is tuned and documented; "Framework friendly" — drop components into the stack you already use; "Accessible by default" — reduced-motion states ship with every piece; "New drops weekly" — fresh components land every Friday; and "Yours to keep" — anything you download stays in your projects. Cards enter with a staggered rise, unblur, and settle at the measured timing as the grid scrolls into view, and lift slightly on hover at the measured timing.

## Coding-tools section

A split section: on the left, a heading "Built for the tools you already code in." with a short paragraph about pasting components into an existing project and adjusting them with plain props. Below the paragraph, a row of tool tabs labelled Editor, Terminal, and Assistant; selecting a tab swaps a dark code-panel placeholder beneath, labelled for example "Placeholder: editor view with component code". On the right, a large orange planet graphic placeholder: a glowing sphere with a thin ring, labelled "Placeholder: orange planet graphic", floating over the dark ground with the soft orange accent as its glow. Tab changes are plain state changes; no timing is recorded for them.

## Just shipped row

A section headed "Just shipped" with a mono eyebrow reading "THIS MONTH". A wide row of component preview cards — colourful placeholder boxes with fictional names such as "Parallax Footer", "Hover Marquee", "Text Scramble", and "Scroll Gallery" — travels sideways on a very slow continuous loop at the measured timing, wider than the viewport so cards continually enter from one edge and leave at the other. Under reduced motion the row stands still and can be scrolled horizontally instead.

## Sites built with Motionfold

A showcase headed "Shipped with Motionfold". A row of site preview placeholders, each a dark panel labelled with a fictional site name and kind: "Harbour Studio — portfolio", "Fernway — shop", "Alto Records — label site", and "Northlight — festival". One line under the row reads "From one-page portfolios to full storefronts, the same components carry the motion." The panels rise in with the staggered entrance at the measured timing.

## Testimonials

Three testimonial cards in a row, each with a short quote, a fictional name, and a role. The quotes are: "I replaced a week of animation work with an afternoon of pasting." — Lena Marlowe, independent designer. "The timing is the product. Everything feels expensive." — Tomas Reyes, front-end lead at a fictional agency. "Our landing page finally moves like the mockups promised." — Priya Nair, founder of a fictional studio. Small portrait placeholders sit beside each name, labelled for example "Placeholder: portrait of Lena Marlowe".

## Pricing

A pricing section headed "Every component. €18 a month." with a mono eyebrow reading "PRICING". Two pale cards sit side by side on the dark ground. The Single card covers one person: the full library, weekly drops, and project use, at €18 a month. The Team card covers a whole studio, per seat, adding shared collections and priority support, at €14 per seat a month. Beside them, two smaller dark kit cards: the Unveil Kit and the Navigation Kit, each €69, marked down from €139, described as one-off bundles of reveal and menu components. Buttons on every card are .example links and complete no purchase. Cards enter with the staggered rise at the measured timing.

## Free-pack email card

A wide charcoal card with an orange wireframe cube placeholder on one side, labelled "Placeholder: orange wireframe cube", and on the other a heading "Start with the free pack." plus one line: "Twelve components, no card required. We email the download link." An email field with placeholder text "you@studio.example" and an orange button reading "Send the pack" sit beneath. The field is visual only and sends nothing.

## Frequently asked questions

A list of four questions in hairline rows, each expanding to a short fictional answer: whether components can be used in client work (yes, under the plan that covers the team), whether the library works without a framework (yes, plain versions are included), what happens when a subscription ends (downloaded components keep working; new drops stop), and how often new components arrive (every Friday). Expanding a row is a plain state change; no timing is recorded for it.

## Final call to action

A centred closing block: a large white line, "Your next site deserves better motion.", one supporting sentence, and the two hero buttons repeated — "Get access" and "Browse the library" — over a faint return of the blurred orange mesh glow.

## Footer

A dark footer with three zones. Left: the Motionfold wordmark, a live clock in mono type showing the visitor's local time, and the line "Designed in the open. Shipped every Friday." Centre: link columns headed Library, Company, and Resources, each with four short fictional links pointing to in-page anchors or .example addresses. Right: a weekly-drop signup block headed "The Friday drop" with an email field and a small orange button; the field is visual only. A quiet bottom row carries a fictional copyright line and the contact address hello@motionfold.example.

## Pricing second view

Below the footer, a second full pricing view repeats the offer in detail. A heading reads "Pricing that scales with your studio." with a Quarterly / Yearly toggle; the toggle is a visual control whose state changes the figures shown, with no recorded timing. The Single and Team cards return with seat steppers — minus and plus controls around a seat count — and per-seat figures. The Unveil Kit and Navigation Kit cards return at €69 each, marked down from €139. Beneath them: a component list in two columns naming fictional included components, the three testimonials repeated in compact form, a student-discount block offering half price with proof of enrolment, and a short FAQ list. On load this view's heading wipes in with dark blocks and its prices roll through digits before settling; that timing is not recorded, so heading and prices may simply appear at their final values.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. The headline finding is the hero preview wall: its cards run a 90000 ms linear loop, which settles a behaviour previously observed only as slow, unpinned movement. A wide component row likewise loops in 150000 ms. The headline letter reveal and the pricing digit roll remain unmeasured.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Page-load overlay | Overlay fades out and hides, 2000 ms delay | 600 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Load | Hero headline | Letters reveal with an orange block wipe | not recorded | not recorded |
| Auto | Hero preview-card wall | Fifteen card panels drift on a continuous loop | 90000 ms loop | linear |
| Auto | Hero mesh glow | Blurred glow drifts, stylesheet value | 20000 ms loop | linear |
| Auto | Hero mesh glow | Glow opacity breathes, stylesheet value | 8000 ms loop | ease-in-out |
| Auto | Wide component row | Row travels sideways and loops | 150000 ms loop | linear |
| Auto | Status dot | Dot scales up and fades in a ping | 1000 ms loop | cubic-bezier(0, 0, 0.2, 1) |
| Scroll | Sections | Fade in while rising 40 px, stylesheet value | 1600 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Scroll | Cards in a grid | Staggered rise, unblur, and settle from scale 0.96, stylesheet value | 800 ms | cubic-bezier(0.87, 0, 0.13, 1) |
| Scroll | Fade-in-up elements | Fade in while rising 20 px, stylesheet value | 800 ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) |
| Scroll | Header | Hides and returns by translating, with top padding tightening | 400 ms | cubic-bezier(0.76, 0, 0.24, 1) hiding, cubic-bezier(0.34, 1.56, 0.64, 1) returning |
| Scroll | Sticky panel | Top offset adjusts as the header hides | 400 ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Hover | Navigation label | Stacked label copies roll up one line | 500 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Navigation label | Label colour and pill background shift | 300 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Mega-menu panel | Panel width, position, and padding settle into place | 300 ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Hover | Mega-menu panel | Panel opacity and visibility fade | 300 ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Hover | Cards and buttons | Lift, scale, or glow, stylesheet value | 400 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover | Magnetic elements | Element eases toward the pointer, stylesheet value | 400 ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Auto | Shimmer placeholders | Highlight sweeps across, stylesheet value | 2000 ms to 3000 ms loop | ease-in-out |
| Auto | Lime pulse accents | Accent opacity and scale pulse, stylesheet value | 2000 ms loop | cubic-bezier(0.4, 0, 0.6, 1) |
| Auto | Gradient borders | Border gradient angle rotates, stylesheet value | 2000 ms to 5000 ms loop | linear |
| Click | Dialog panel | Panel enters with fade and rise | 800 ms | ease |
| Click | Dialog backdrop | Backdrop fades in and out | 150 ms | ease |
| Load | Pricing heading and prices | Heading wipes in with dark blocks; prices roll through digits | not recorded | not recorded |
| Click | Tool tabs, FAQ rows, pricing toggle | Plain state change | not recorded | not recorded |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At the mobile size the page-load overlay fade, the preview-card wall loop, the wide row loop, the status-dot ping, the header hide and return, and a dialog entering in 800 ms over a 150 ms backdrop were all observed in rendered form, so those behaviours must exist on small screens; the navigation label roll and mega-menu were desktop observations, so on small screens keep navigation labels settled and fold the menu behind a simple menu button rather than claiming the desktop hover behaviour. Measured stylesheet breakpoints sit around 479 px, 767 px, 1023 px, and wider desktop widths, with hover-capable and hover-less variants. Below tablet width stack the feature grid, testimonials, and pricing cards to one column, let the hero headline wrap to three lines, keep the preview wall behind it at reduced density, and stack the footer zones. Exact mobile spacing and menu layout beyond those observations were not verified; make conservative choices that preserve the order and hierarchy above, and do not claim pixel-level mobile fidelity.

## What does not exist

- No light theme and no theme switch; the ground stays near-black.
- No checkout, account area, login, or real signup; every button and field is visual or an .example link.
- No real photography, video, logos, or external media; placeholders only.
- No component beyond the fictional names listed in this prompt.
- No invented timings for the headline letter reveal, the pricing digit roll, the tool tabs, the FAQ rows, or the pricing toggle.
- No additional plans, kits, or currencies beyond the fictional set above.

## Build

One self-contained page with semantic landmarks and sections in the stated order, the pricing second view following the footer. Custom properties for the six measured colours, fluid viewport-scaled display type, and transform and opacity for all animation. The preview wall is a perspective-transformed grid of placeholder cards on the 90000 ms linear loop; the wide row is a duplicated track on the 150000 ms loop; scroll entrances use the measured 1600 ms section reveal and 800 ms staggered card rise, degrading to settled content without scripting. The header hides and returns on scroll direction at 400 ms. Dialogs trap focus while open, close on escape, and return focus; visible focus states throughout.

## Verify

Check the finished page against this prompt: near-black ground throughout with the orange accent `#fb460d` on buttons; preview wall looping in 90000 ms and wide row in 150000 ms; overlay fading out in 600 ms after a 2000 ms delay; navigation labels rolling in 500 ms with colour shifting in 300 ms; header hiding and returning in 400 ms; sections rising in 1600 ms and cards staggering in 800 ms; six fictional features, three fictional testimonials, two plans and two kits at the stated fictional prices; no external media, no real brand names, and no addresses other than .example; reduced-motion mode showing everything settled; and a 390 px wide layout with no horizontal scrolling and every section still reachable in order.
