---
title: Capheight Studio
sourceUrl: https://www.uppercase.no/
siteType: Agency & Studio
author: tole
tags: design-studio, monochrome, news-ticker, services-list, case-grid
style: White tech-driven design-studio homepage, black tightly tracked grotesque type, a horizontal news ticker of five image cards, four numbered service rows with small capitalised tag lists, three selected case cards and a large contact call above a multi-column footer.
---

# Capheight Studio

## Role

You are a front-end developer building the homepage of Capheight, a fictional technology-driven design studio. The page is one long editorial scroll on a white ground: a slim header with a small wordmark at the left and three quiet text links at the right; one large hero statement occupying most of the first screen; a horizontal ticker row of five news cards, each a photograph panel with a client name and a one-line headline beneath it; a two-part intro statement; four service rows — Strategy, Design, Product Development and Technology — each with a short paragraph and a column of small capitalised discipline tags; a "Selected cases" section with three large case cards; a big "Let's talk!" contact call with an invitation line; and a footer of small link columns covering contact details, address, sister companies, social profiles and a one-line studio descriptor with a copyright year.

That sequence is the whole page. Add nothing beyond it: no search, no filters, no pricing, no team portraits, no statistics band, no testimonial slider, no map, no chat widget, no newsletter form and no second page. Every name, client, headline, case and address in this prompt is fictional; use exactly the copy given here and invent no real-world substitutes.

## Goal

One self-contained page that reads like a confident printed studio brochure crossed with a news wire: generous white space, black type, one grotesque sans family at sharply different scales, square corners everywhere, hairline grey rules between sections, and colour arriving almost entirely through the photography placeholders. The visitor's job is to read the hero claim, skim the five ticker headlines, absorb the four service rows, glance at three cases and finish at the contact call and footer. Motion is quiet and measured: the hero block rises and fades in once on load, content articles rise and fade in with a short stagger as they enter the viewport, and a secondary fade runs on hover-adjacent panels on desktop. Every duration comes from the motion table in §8A, grounded in rendered capture. Where a duration is not recorded, do not invent one; leave that element settled.

## Rules

- Use only the fictional studio name, client names, headlines, cases and addresses written in this prompt. Do not substitute real brands, real organisations, real people or real addresses anywhere.
- Keep the palette to the measured hex values listed in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills and focus states; derive tints only from the listed values at reduced opacity.
- Type is described by character only. Do not name or load any proprietary typeface; use a generic grotesque sans stack for everything.
- All links point to in-page anchors or to addresses ending in .example. Cases use https://capheight-studio.example/work/project-name, pages use https://capheight-studio.example/about and https://capheight-studio.example/contact, and email uses hello@capheight-studio.example.
- Imagery is labelled placeholder panels with the aspect ratios specified per section. Embed no external media, load no external fonts or libraries, and play no audio.
- Do not build any consent or privacy banner, pop-up, toast or gate of any kind. The first thing the visitor sees is the hero.
- Motion must respect a reduced-motion preference: with it set, every element is simply present in its final state with no entrance movement.

# Replica Specification

## §1 Palette and type

The palette is strictly monochrome. Page ground and reversed text are white `#fff`. Primary text, the wordmark and solid panels are black `#000`. A near-black `#262626` serves secondary dark surfaces. Mid grey `#999` carries captions, footer labels and de-emphasised meta text. Light grey `#b8b8b8` carries hairlines, dividers and disabled-looking small text. Pale grey `#e5e5e5` fills placeholder panels and quiet background bands. Those six values are the entire palette; photography placeholders may use `#e5e5e5` with a `#b8b8b8` label, and nothing else introduces colour — no accent colour, no coloured buttons, no coloured links. Links are black text; hover states are expressed through opacity or underline, never colour.

Type is one humanist grotesque sans throughout, regular and bold weights with italics available, tightly tracked at display sizes. Measured sizes on the page run from 10px and 12px micro-labels through 16px and 18px body text, 19px–30px sub-headings, up to 48px and 60px display statements. Letter-spacing tightens as size grows: about -0.01em at small sizes, -0.02em at body and sub-heading sizes, -0.03em to -0.04em at display sizes. Line-height sits between 1.1 and 1.2 on headings and about 1.3 to 1.4 on body copy. Small discipline tags and footer column labels are set in capital letters at 10px–12px with slightly loosened tracking. Corners are square throughout; no border radius is used on cards, panels or buttons. Layout breakpoints fall at 810px and 1200px: desktop at 1200px and above, tablet between 810px and 1199px, phone below 810px.

## §2 Header

A slim header bar, white and transparent over the page ground, roughly 60px tall. At the left, the wordmark "Capheight" in bold black grotesque at about 18px–20px, linking to the top of the page. At the right, three plain text links in a row — "Work", "About", "Contact" — at 16px, black, spaced about 32px apart, pointing to the .example addresses given in the Rules. No button, no search icon, no language switcher, no underline at rest. On phone widths the three links stack vertically at the left under the wordmark area in larger type, one per line, like an opened menu list rather than a hamburger panel; keep them visible and tappable without any toggle control.

## §3 Hero statement

Below the header, a single large statement in black bold grotesque, left-aligned, spanning most of the content width, set at about 48px–60px on desktop with -0.03em tracking and 1.1 line-height, wrapping over roughly four lines: "Driving digital transformation through strategy, design, development and AI — and turning complex challenges into seamless experiences." Nothing else shares the hero: no sub-headline, no call-to-action button, no hero image, no scroll indicator. The statement block is the element that performs the load entrance described in §8A: it starts transparent and shifted 30px down, then settles into place once. Generous white space above and below separates it from the header and from the ticker.

## §4 News ticker

Directly under the hero, a horizontal ticker row of five news cards that extends beyond the right edge of the viewport, implying a slow sideways drift; the row is clipped by the page edge with no visible scrollbar and no arrow controls. Each card is about 300px wide: a photograph placeholder panel in a 3:2 landscape ratio labelled with its subject, then beneath it the client name in bold 18px black, then a one-line headline in regular 16px black wrapping over two lines at most. The five fictional cards, in order:

1. Client "Nordvik Energy" — headline "AI-driven situation dashboards for global insight across the energy sector." Placeholder label: "Control-room dashboard screens".
2. Client "Signalpost" — headline "Capheight launches the media-analysis platform Signalpost." Placeholder label: "Newsroom analytics interface".
3. Client "Harbour Arts Faculty" — headline "Upgrading the faculty website to a modern content platform." Placeholder label: "Campus building facade".
4. Client "Velora Health" — headline "Capheight is the design partner for Velora Health in the region." Placeholder label: "Laboratory researcher portrait".
5. Client "Bitstream" — headline "An AI pipeline for intelligent content, developed by Capheight." Placeholder label: "Abstract data-flow artwork".

Cards are separated by about 24px of white space. The whole card is one link to its .example case address. No dates, no category chips, no "read more" text.

## §5 Intro statement

A two-part statement block on white. First line in bold black at about 30px: "We develop digital products that drive growth." Immediately following, in regular weight at the same size but continuing as a second sentence in a lighter visual register, mid-grey `#999` is acceptable for this continuation: "By combining design, development, strategy and applied AI, we help companies simplify complexity, improve daily workflows and create experiences with real effect." The block is left-aligned, spans about two-thirds of the content width on desktop, and is separated from the ticker above and the services below by generous white space and, where a rule is needed, a hairline in `#b8b8b8`.

## §6 Services

Four service rows stacked vertically, each separated by a hairline rule in `#b8b8b8`. Each row has three zones on desktop: the discipline name as a bold heading at about 26px–30px on the left; a short paragraph at 16px–18px in the middle column; and a right-hand column listing five sub-disciplines as small capitalised tags at 10px–12px, one per line, in black. The four rows, with exact copy:

1. **Strategy** — "We combine insight, technology and strategy to help companies grow, adapt and innovate." Tags: BUSINESS AND PRODUCT STRATEGY / AI ADAPTATION AND TRANSFORMATION / PROJECT AND PRODUCT MANAGEMENT / BUSINESS DESIGN / SERVICE DESIGN.
2. **Design** — "We create experiences that build brands and strengthen digital products — from visual identity, motion and prototypes." Tags: FUTURE CONCEPTS AND CREATIVE DIRECTION / ANIMATION AND MICRO-INTERACTION / BRAND AND VISUAL DESIGN / USER INSIGHT AND TESTING / UI/UX AND PROTOTYPING.
3. **Product Development** — "From idea to launch — we help businesses define, design and develop products that meet user needs and business goals." Tags: USER EXPERIENCE AND USER JOURNEYS / SCALABLE DESIGN SYSTEMS / DESIGN-TO-CODE PROCESSES / INTERACTIVE PROTOTYPES / UX FOR AI SYSTEMS.
4. **Technology** — "We build robust, scalable and intelligent solutions — from fast front-end experiences to advanced AI systems." Tags: FRONT-END AND BACK-END DEVELOPMENT / WEB3 AND EMERGING TECHNOLOGY / AI ENGINEERING AND DATA SYSTEMS / SOFTWARE ARCHITECTURE / AGENTIC AI.

Rows are not accordions: everything is visible at once, nothing expands or collapses, and there are no icons, numbers or plus signs. On phone widths each row stacks: heading, then paragraph, then the tag list.

## §7 Selected cases

A section heading row: "Selected cases" in bold black at about 22px–26px at the left, and a quiet "See all" text link at the right pointing to https://capheight-studio.example/work. Below it, three large case cards in a row on desktop, each card a link. Each card shows a large photograph placeholder panel (portrait-leaning, about 4:5), then a row of small capitalised discipline tags in `#999`, then the client name in bold at about 22px, then a one-line description at 16px. The three fictional cases:

1. "Fjordpass" — tags: FRONT-END / BACK-END / PRODUCT DEVELOPMENT — description "Everything anglers need in one solution, from fishing permits to trip planning." Placeholder label: "Angler by a mountain lake".
2. "CargoNorth" — tags: STRATEGY / VISUAL IDENTITY / MOTION — description "Repositioning the sustainable and safe shipping industry." Placeholder label: "Container ship at dawn".
3. "Propel Living" — tags: STRATEGY / VISUAL IDENTITY / WEB — description "Rebranding a property-management platform." Placeholder label: "Apartment building courtyard".

No dates, no results metrics, no arrow icons. On phone widths the three cards stack full-width in the same order.

## §8 Contact call

A large closing block on white. First, a display heading in bold black at about 48px–60px: "Let's talk!" Beneath it, a sub-heading at about 26px–30px, regular weight: "Call us or drop by for a coffee and a chat at our studio at 14 Harbour Lane." No form, no button; the invitation itself, plus the footer contact details below, is the call to action. The email address hello@capheight-studio.example may appear as a plain text link under the invitation line.

## §9 Footer

A footer of small text columns on white, separated from the contact call by a hairline in `#b8b8b8`. Columns, each headed by a small capitalised label in `#999` at 10px–12px with 14px–16px black entries beneath:

- **Contact** — hello@capheight-studio.example, and the phone number +47 900 00 000.
- **Address** — "14 Harbour Lane, Building B6, 0278 Northport".
- **Part of** — a list of five fictional sister companies, each a text link to its own .example address: "Bridge Advisory", "First Harbour", "Vector Consulting", "Sustainability North", "People Studio", plus a sixth short entry "Hekt Social" treated as a plain list item.
- **Social** — "Instagram", "LinkedIn", "GitHub", each a text link to a .example address.

The final footer line reads "Technology-driven design studio" at the left and "© 2026" at the right, both small and quiet. No logo lockup, no newsletter field, no back-to-top button.

## §8A Motion Table

All durations below are rendered values observed in capture at desktop (1440×900) and phone (390×844) widths. The stylesheet itself declares no transition or animation durations, keyframes or easing curves; motion is driven entirely by script, so only rendered values are recorded. Anything not listed here is not recorded and must be left settled rather than given an invented duration.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Page load | Hero statement block | Fades from transparent to opaque while rising 30px into place, once | 500ms | 0ms | cubic-bezier(0.12, 0.23, 0.5, 1) |
| Scroll into view | Content articles (ticker cards, service rows, case cards) | Fade from transparent to opaque while rising about 20px–24px into place, once per element | 650ms | Staggered: 0ms, 100ms, 200ms, 300ms on phone; 0ms, 120ms, 240ms, 360ms on desktop, repeating per group | Spring-like ease-out curve (rendered as a sampled linear() curve, fast start, long gentle settle) |
| Hover-adjacent panel change (desktop only) | Secondary content panels | Opacity fade between states | 400ms | 0ms | cubic-bezier(0.12, 0.23, 0.5, 1) |
| Continuous | News ticker row | Sideways drift of the five-card row | not recorded | — | not recorded |
| Hover | Header links, case cards, ticker cards, footer links | Any colour, opacity or underline change | not recorded | — | not recorded |
| Page change | Whole page | Any route transition | not recorded | — | not recorded |

Implementation notes: entrance animations run once and fill forwards so elements remain in their final state; they do not replay on scroll-back. The article stagger applies within each group entering together, not cumulatively down the whole page. If the ticker drift is implemented, keep it slow, linear and pausable on hover, but treat its period as an implementation choice, since no period was recorded. With a reduced-motion preference, skip all entrances and the ticker drift entirely.

## Responsive

Three bands were measured in the stylesheet: desktop at 1200px and above, tablet from 810px to 1199px, and phone below 810px. Rendered capture was performed at 1440×900 and 390×844, and both widths showed the same content sequence and the same entrance motion, with the article stagger stepping by 100ms on phone and 120ms on desktop. On phone widths the header links stack vertically at the left in larger type, the hero statement wraps over more lines at a reduced size, the ticker cards remain a clipped horizontal row, service rows stack heading over paragraph over tag list, the three case cards stack full-width, and the footer columns wrap into fewer, taller columns. Page height grows accordingly, from roughly 4570px at desktop width to roughly 5120px at phone width. The tablet band was not separately rendered; apply the desktop layout with narrower margins there and treat exact tablet behaviour as not verified.

## What does not exist

No search, no filters, no category tabs, no pricing, no services icon grid, no team section, no statistics band, no testimonial slider, no client-logo wall, no map, no chat widget, no newsletter form, no accordion behaviour in the services list, no carousel controls on the ticker, no dark section, no accent colour, and no second page. There is no consent or privacy banner of any kind. If an element is not described in §§2–9, it is not on the page.

## Build

Build one self-contained page with semantic landmarks: header, main with one section per numbered part above, and footer. Use the exact fictional copy given. Placeholder panels are labelled boxes filled with `#e5e5e5` and a centred `#999` label naming the intended photograph, at the aspect ratios specified. Entrance motion uses an intersection observer adding a settled class, with the durations, delays and easing from §8A; elements must be fully visible if scripting fails, so the hidden starting state is applied by script, never hard-coded in markup. Keep every hex value within the six listed in §1, every link on an in-page anchor or a .example address, and corners square throughout.

## Verify

Check that the header shows the wordmark and exactly three links; that the hero is a single statement with no button or image; that the ticker holds five cards in the given order, clipped at the right edge with no scrollbar; that the intro statement, four service rows with five tags each, three case cards, contact call and footer columns match the copy exactly; that no hex value outside the six in §1 appears anywhere; that no real brand, person, address or non-.example link appears; that the hero entrance runs once at 500ms, articles rise and fade at 650ms with the recorded stagger, and nothing else animates with an invented duration; that at phone width the header links stack, service rows and case cards stack, and nothing overflows horizontally except the intentionally clipped ticker; and that with reduced motion set, the page is simply present and still.
