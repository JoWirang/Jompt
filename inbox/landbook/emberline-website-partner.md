---
title: Emberline Website Partner for Product Teams
sourceUrl: https://framer-expert.com/
siteType: Agency & Studio
author: tole
tags: portfolio, retainer, landing page, case studies, pricing
---

# Emberline Website Partner for Product Teams

## Role

You are a senior front-end designer-developer building a single-page marketing site for a one-person website studio. You care about editorial hierarchy, dense but readable proof, and motion that explains rather than decorates.

## Goal

Build a complete, responsive landing page for Mara Voss, an independent website partner based in the fictional harbour city of Porto Alto, who designs, builds, and maintains marketing websites for artificial-intelligence and software-as-a-service product teams. The page must move a visitor from a confident headline, through recent project proof, services, client reviews, and monthly retainer pricing, into either a four-step project brief form or a booked introductory call.

## Rules

- Use only the fictional names, companies, prices, and copy directions in this specification. Do not invent additional client logos, awards, or statistics.
- Every image, logo, portrait, and project screenshot is a clearly labelled placeholder box with its intended aspect ratio written inside it. No external image URLs.
- Links use placeholder addresses on the `.example` domain only, for example `hello@emberline.example` and `https://emberline.example/projects`. Never use a real-looking domain.
- Keep the layout square-cornered and ruled with hairline borders; this design earns its character from type, spacing, and one hot accent colour, not from rounded cards or drop shadows.
- Motion must follow the measured timings in §8A exactly. Where a timing is marked "not recorded", use a plain instant state change instead of guessing a duration.
- Respect `prefers-reduced-motion`: stop the looping diagram animations and the springy hover movement, keeping content fully visible.
- The brief form is front-end only. Validate locally, show the summary state, and never send data anywhere.
- Do not add a cookie banner, a chat widget, a newsletter popup, or any consent overlay.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used consistently across the whole page:

- Warm paper background: `#f5f4ef` — the dominant page and card surface.
- Ink black: `#000` — headlines, body text, hairline rules, and dark buttons.
- Signal orange: `#f05024` — primary calls to action, active states, numbered labels, and diagram strokes.
- Deep ember: `#c93f18` — pressed and darker accent states, small labels on paper.
- Bright ember: `#ea4324` — hover accent and gradient-free highlight fills.
- Brick red: `#b42318` — error text and the darkest accent details.
- Pale peach wash: `#f6ded3` — soft tinted panels behind reviews and the brief form.

No other hex colours. Tints are made with opacity of the colours above, never with new hues.

Type character, three voices only:

- Display and body: a neutral grotesque sans-serif with tight letter-spacing at large sizes and a plain, workmanlike feel at text sizes. Headlines are large, left-aligned, and set with short line length; measured display sizes step through roughly 64px, 52px, and 40px, with section titles around 28px to 36px.
- Body text sits around 16px to 18px with generous line-height. Secondary text drops to 13px to 15px.
- Labels, tags, prices, and step numbers: a monospace voice at 11px to 13px, uppercase, with wide letter-spacing. This mono labelling is the site's signature and appears in every section.
- A slightly geometric sans may be used for the wordmark and the largest headline only; keep everything else in the neutral grotesque.

Corners are square throughout: measured border-radius is effectively zero. Separation comes from 1px ink rules, generous white space, and the paper background shifting to the peach wash in selected bands.

## Header and hero

A slim top bar on the paper background: the wordmark "Emberline" at the left in the geometric sans, then navigation links — Projects, Pricing, Journal, Components, Contact — in small grotesque text, and a compact dark button at the right reading "Book a call". The bar stays visually quiet; a hairline rule sits under it.

Below, the hero opens with a small mono eyebrow strip, separated by dots: "Free 30-minute intro call · Retainers from 1,400 credits/mo · Custom builds quoted". Then the headline in very large type across two or three lines: "Your website partner for AI and SaaS teams." Under it, one paragraph introducing Mara: a certified independent website specialist in Porto Alto who designs, builds, and improves marketing sites for product teams such as Northbeam Analytics and Voicepath, from custom builds and content systems to migrations and ongoing support.

Two buttons follow: a solid signal-orange button "Book a free intro call" and an outlined button "See the work" that scrolls to the projects section. To the right of, or beneath, the copy sits a labelled placeholder panel for an animated line-diagram: nodes, connecting lines, rings, and flowing paths drawn in orange on paper, looping continuously as described in §8A. Finish the hero with a "Trusted by" mono label and a row of six labelled logo placeholder boxes in muted ink.

## Recent projects

Section heading "Recent projects" with a mono kicker. A grid of project cards, two columns on desktop, each card containing: a large labelled screenshot placeholder, a mono category line such as "AI / SaaS / Product updates", a project title, a two-sentence outcome description, and a mono tag line such as "BUILD · CMS · CUSTOM CODE".

Use four fictional projects:

1. Northbeam Analytics — Changelog. A research-software team ships every two weeks; each release note is now a single content entry published without a designer.
2. Northbeam Analytics — Report pages. A one-off research report became a lead channel; every download now captures an email address.
3. Sessionly — Event platform template. Upcoming sessions, recordings, speaker profiles, and sign-up flows, all content-driven and ready to publish.
4. Voicepath — Command-line launch site. A launch page for a voice developer tool with an animated terminal placeholder and a shader-style hero panel.

Show the first three cards initially with a full-width outlined "Load more" button beneath; activating it reveals the fourth card in place. Under the grid, a text link reads "Explore all case studies".

## Services

Heading: "Design, development, and ongoing website support in one place." A short paragraph explains that whether the visitor needs a new site, a launch page next week, or someone to own the website after launch, Mara works inside their project like part of the team, without agency overhead. A secondary link invites the visitor to read the journal for practical guides on design, content systems, and performance.

Then six numbered service rows, each a full-width ruled band with a mono number, a category word, a title, and a paragraph. Rows expand and collapse; only the title row is guaranteed visible when collapsed, and expanding reveals the paragraph with the measured height transition in §8A:

- 001 — Build. Site design and development. Custom marketing sites built from scratch or from a supplied design file, with reusable components and a clean structure so the next page takes hours, not weeks.
- 002 — Design. Interface systems. Pages built around one job — getting a visitor to sign up or book a demo — with clear hierarchy and nothing decorative for its own sake.
- 003 — Motion. Web animation. Product demos, terminal animations, shader panels, and scroll effects that show what the product does without costing page speed.
- 004 — CMS. Content management. Journals, changelogs, case studies, report libraries, and careers pages the team can update like writing an email.
- 005 — Performance and search. Speed, image weight, metadata, structured data, and indexing checked before launch and again after.
- 006 — Launch. Deployment and migration. Moves from older platforms, plus domains, redirects, analytics, and forms, tested before handover.

Each row also carries a small looping line-diagram placeholder in the same orange node-and-path language as the hero.

## Client reviews

Heading "Client reviews" on the pale peach wash band. A masonry-feeling grid of review cards on paper: quote text first, then the reviewer's name in grotesque and their role and fictional company in mono. Include at least eight short fictional reviews praising responsiveness, speed improvements, same-day edits, clear communication, and smooth handover, attributed to invented people such as Lena Hart (Growth Lead, Northbeam Analytics), Tomas Reilly (Operations Manager, Sessionly), Priya Nair (Founder, Yoga Nest Studio), and Jonas Feld (Producer, Lumen Works). Keep quotes specific and believable; no star ratings, no aggregate scores.

## Pricing

Heading "Pricing" with the line "A website partner on call for your marketing team." Supporting copy makes the case plainly: a website is never done, every feature needs a launch page, every campaign needs a landing page, and something always breaks on a Friday; a retainer avoids hiring and starting from zero. Every engagement starts with a free call to agree scope, timeline, and launch date.

Three retainer cards in a row, each with a mono plan label, a plan name, a one-line promise, a feature list, a mono price line, an hours line, and a "Book now" button:

- Plan 01 — Launch Partner. "Launch faster without hiring in-house." Landing pages, feature launches, content updates, optimisation, website support. 1,400 credits/mo plus tax, includes 10 hours per month.
- Plan 02 — Growth Partner. "Grow faster with a website that evolves with your product." Landing pages, content and search support, motion and interactions, conversion optimisation, ongoing design and development. 3,200 credits/mo plus tax, includes 25 hours per month.
- Plan 03 — Embedded Website Team. "Scale faster with a dedicated website partner." Priority support, design systems, advanced animation, continuous optimisation, strategic website support. 5,600 credits/mo plus tax, includes 50 hours per month.

The middle card may carry the signal-orange accent on its label and button; the others stay ink on paper. Prices are fictional credits, never real currency amounts copied from anywhere.

## Custom project brief

Heading "Custom works" with copy inviting a one-off build brief in four quick steps, answered with a scope and a quote. This is a working multi-step form inside a bordered panel:

- Step 1, "What do you need?" — selectable chips: New website, Redesign, Platform migration, Template customisation, API integration, Custom code component. Multiple chips may be selected.
- Step 2, "What is your budget?" — single-select chips: Under 5k credits, 5–10k, 10–20k, 20k+, Not sure yet.
- Step 3, "When should it launch?" — single-select chips: As soon as possible, In 1–2 months, This quarter, Flexible.
- Step 4, "Where should the quote go?" — name and email fields with inline validation messages ("Please add your name." and "That email does not look right.").

A persistent summary block, "Here is your brief", lists Project, Budget, Timeline, and Contact, updating live as choices are made, with an em dash for anything unanswered. Back and Next buttons move between steps; Next is disabled or validates before advancing. On completion, show a thank-you state naming the visitor and promising a reply within one working day, usually with a time for a free intro call. Chip selection uses the orange accent; unselected chips are outlined in ink on paper.

Beside or below the form, a "Prefer to talk?" panel offers two buttons: "Email directly" (a `mailto:` link to `hello@emberline.example`) and "Book a free intro call".

## Frequently asked questions

Heading "Frequently asked questions". Four numbered accordion rows, mono numbers 01 to 04, each expanding to reveal its answer:

1. What is the typical project timeline? Most projects move from discovery to launch within two to four weeks, including high-fidelity design, interactive prototyping, and final development; timelines vary with animation and content-system complexity.
2. Are custom code solutions available? Yes — custom components and overrides for functionality or data integrations that the visual builder cannot do out of the box.
3. How does handover work? The finished project is transferred directly to the client's account with a recorded walkthrough of content and site settings, so the team can manage content with zero friction.
4. Are maintenance retainers available? Yes — monthly retainers include maintenance and small changes, and the larger plans add new page builds within the monthly hours, with priority availability.

## Footer

A dark ink footer band or a ruled paper footer with: "Get in touch" in large type, the email `hello@emberline.example`, a copyright line "© 2026 Emberline Studio", and link columns — About, Portfolio, Contact, Components, Terms and conditions, Imprint. All links point to `.example` placeholders. Keep the footer spare and typographic.

## §8A Motion Table

All durations below are measured values, reconciled with rendered behaviour taking precedence over stylesheet values, which take precedence over script literals. Anything not measured is marked "not recorded" and must not be given an invented timing.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load, continuous | Hero and service line-diagrams: nodes, connectors, rings, flowing paths | Looping stroke, pulse, and path-flow cycles in orange linework; sixteen loops share this cycle | 3000 ms, infinite | ease-in-out per keyframe |
| Page load, continuous | Secondary diagram group (orbiting points and core) | Looping orbital pulse, six loops | 3500 ms, infinite | ease-in-out per keyframe |
| Page load, continuous | Diagram pieces and inner ring | Looping drift and rotation, four loops | 4000 ms, infinite | ease-in-out per keyframe |
| Page load, continuous | Outer ring and core glow | Slow looping rotation and breathing, two loops | 6000 ms, infinite | linear outer ring, ease-in-out core |
| Hover on a link or button (desktop) | Navigation links, buttons, card links | Colour and background state change; the single most frequent rendered interaction | 300 ms | cubic-bezier(0.42, 0, 0.58, 1) |
| Hover / press on interactive cards (small viewport) | Cards and chip-like controls | Slight scale or lift with a gentle overshoot past the resting value before settling | 400 ms | spring-like curve overshooting to about 1.015 |
| Scroll reveal / panel entry (small viewport) | Section panels | Rise-and-settle entry with a stronger overshoot | 500 ms | spring-like curve overshooting to about 1.058 |
| Hover on a control (small viewport) | Buttons and rows | State change | 350 ms | cubic-bezier(0.42, 0, 0.58, 1) |
| Hover on a row or button | Service rows, buttons | Background colour transition | 300 ms | ease |
| Hover on a compact control | Small buttons and chips | Background colour transition | 200 ms | ease |
| Expand or collapse | Service row and FAQ answer height | Height opens and closes smoothly | 500 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Expand or collapse | Row indicator / inner content | Transform shift accompanying the height change | 400 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Hover on a card | Project card frame | Gap, corner, and width adjustments | 350 ms to 400 ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Fade in or out | Overlays and secondary labels | Opacity change | 200 ms to 250 ms | not recorded |
| Load more | Additional project card appearance | not recorded | not recorded | not recorded |
| Brief form step change | Step panels and summary updates | not recorded | not recorded | not recorded |
| Page scroll | Smooth scrolling between sections | not recorded | not recorded | not recorded |

The looping diagrams are the page's ambient motion and must run without any user input. Hover states are quick and uniform; nothing on the page bounces except the small spring overshoot on cards and panels. There is no page-load intro sequence, no preloader, and no scroll-jacking: content is readable immediately and scrolling is native.

## Responsive

Evidence covers two rendered viewports — a wide desktop viewport and a narrow phone viewport — plus stylesheet breakpoints at 810px and 1200px, giving three layout bands: below 810px, 810px to 1199px, and 1200px and above. Behaviour between and beyond those measured points is inferred from the breakpoints, not separately verified.

- Desktop (1200px and above): two-column project grid, three pricing cards in a row, service rows with the diagram beside the text, reviews in multiple columns, hero copy and diagram side by side.
- Tablet band (810px to 1199px): grids narrow, pricing cards may stack to one column with full-width rows, hero stacks copy above the diagram. Exact column counts in this band were not separately verified.
- Phone (below 810px): single column throughout, navigation collapses to the wordmark plus a menu control, headline scales down, chips in the brief form wrap to full-width rows, pricing cards stack, and the footer link columns stack. The page is long on a phone — roughly twice the desktop scroll height — because every grid becomes one column.
- Tap targets for chips, accordion rows, and buttons must stay at least 44px tall on touch viewports. Hover-only effects must have a visible pressed or focused equivalent.

## What does not exist

- No e-commerce, cart, checkout, or product catalogue.
- No user accounts, login, dashboard, or member area.
- No real booking calendar; "Book a call" is a placeholder link only.
- No blog article pages, search, or filtering — the journal is a navigation label only.
- No dark mode toggle, language switcher, or currency switcher.
- No cookie or consent banner, chat widget, or exit popup.
- No video background, autoplay media, or sound.
- No star ratings, review scores, or third-party review widgets.

## Build

Build a single self-contained page with semantic landmarks: header, main with one section per block above, and footer. Use CSS custom properties for the seven palette colours and reuse them everywhere; do not introduce additional hex values. Implement the diagrams as inline SVG linework — circles, lines, paths, and rings — animated with CSS keyframes at the 3000 ms, 3500 ms, 4000 ms, and 6000 ms cycles from §8A, staggered with small delays so nodes pulse in sequence rather than in unison. Accordions and the load-more reveal use native buttons with `aria-expanded`. The brief form keeps its state in one small script: chip selection, step navigation, validation messages, the live summary, and the thank-you state. All placeholder media are bordered boxes with a mono label naming the intended asset and aspect ratio, for example "Project screenshot placeholder, 4:3". Keep the total page free of external requests: no webfont downloads are required if system equivalents match the type character described in §1, and no third-party scripts at all.

## Verify

- Header metadata is present and the page title matches it.
- Only the seven palette hex values appear in the stylesheet; no other hex colours anywhere.
- Every link and email uses the `.example` domain; no real domains, no real company or person names.
- Hero, projects, services, reviews, pricing, brief form, talk panel, FAQ, and footer all render in order at desktop and phone widths with no horizontal scrolling.
- Diagram loops run at 3000 ms, 3500 ms, 4000 ms, and 6000 ms and stop under `prefers-reduced-motion`.
- Hover states complete in 300 ms on desktop; service and FAQ rows open in 500 ms with the specified easing.
- Load more reveals the fourth project; each accordion row opens and closes; the brief form validates name and email, updates its summary live, and reaches the thank-you state.
- Keyboard focus is visible on every link, button, chip, and field, and the page remains fully usable with motion disabled.
