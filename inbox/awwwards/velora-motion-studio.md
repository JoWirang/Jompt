---
title: Velora Motion Studio
sourceUrl: https://playinteractive.it/en/
siteType: Portfolio
author: tole
tags: portfolio, web-design, motion, agency, minimal
---

# Velora Motion Studio

## Role

You are a senior front-end developer and motion designer building a single-page portfolio for a fictional freelance web designer. You care about oversized masked typography, pinned scroll sequences, restrained colour, and transitions that feel measured rather than decorative. You build with semantic HTML, modern CSS, and a small amount of JavaScript for scroll-linked animation; no heavy framework is required.

## Goal

Recreate the structure, rhythm, and motion character of a minimalist designer portfolio homepage: a full-viewport typographic hero with a video panel, an introductory statement, large selected-work tiles, a question-led enquiry section, a pinned horizontal skills sequence with a progress counter, and a bold inverted footer. All brand names, people, projects, places, and copy in the build must be the fictional ones given below.

## Rules

- Use only the fictional brand, person, projects, and copy specified here. Do not invent additional clients, testimonials, prices, awards, or statistics.
- Use only the measured colours listed in §1. Do not add gradients, extra accent colours, or drop shadows beyond subtle hairline borders.
- Every image and video is a labelled placeholder box (for example, a grey panel reading "Project preview — placeholder"). Do not hotlink external media.
- Email and external links use `.example` addresses only, for example `hello@velora.example`.
- Respect `prefers-reduced-motion`: pinned and scrubbed sequences resolve to their end state, and long transitions are removed.
- Do not build any consent banner, marketing popup, chat widget, or newsletter modal. None of those belong in this replica.
- Keep the page usable with keyboard alone: visible focus outlines in the accent colour, logical tab order, and menu controls that are real buttons.

# Replica Specification

## §1 Palette and type

Measured palette (six colours, no others):

- Paper white `#ffffff` — page background in the light theme.
- Ink near-black `#121212` — primary text in the light theme; footer background; page background in the dark theme.
- Violet accent `#933e9e` — links and focus emphasis in the light theme; accent in both themes.
- Mid grey `#808080` — secondary text and muted labels in both themes.
- Soft lilac `#bf84c7` — link colour in the dark theme only.
- Pure black `#000000` — dark panel surfaces behind media.

Hairlines and dots are translucent versions of the ink or white (roughly 22–50% opacity), never a new hue. Corner radius on panels and tiles is a generous 1rem. The theme flips between light and dark: background and text swap between `#ffffff` and `#121212`, the footer inverts against the page, and the link colour shifts from violet to lilac in dark mode.

Typography is described by character, not by name:

- Display face: a geometric humanist sans with very heavy (900) and very light (200) weights. Headlines use the heavy weight, tight letter-spacing, and fluid sizing — the hero wordmark scales with viewport height, section headlines run from about 2.5rem up to roughly 11.5rem at the widest clamp.
- Body face: a neutral grotesque sans for paragraphs and interface text, regular weight, comfortable line-height.
- Accent face: a monospace for small labels, counters, and eyebrow text, around 0.7–0.8rem, often uppercase.

## Header and menu

A slim fixed header sits above the hero. On the left, a compact two-word wordmark for "Velora Motion" in the display face. On the right, a menu button and a light/dark theme toggle. The header hides and returns with a 400ms ease-in-out transform transition, paired with a 0ms visibility flip delayed by 400ms so it never blocks clicks while hidden.

Opening the menu reveals a full-screen panel with oversized navigation links — Home, About, Works — plus smaller legal links (Privacy, Cookies) and a language switch with two options, "EN" and "FR", as plain text buttons. Menu links are huge display type, left-aligned, each row separated by a hairline. A close button sits at the top-right of the panel. Hovering a link shifts its colour over 200ms ease-in-out. The current page link is marked as current and rendered in the accent or with a filled dot marker.

A custom cursor label follows the pointer over clickable elements on desktop: a small pill showing a short action label such as "Send an email" or "View case". It scales/fades in with a 350ms transform using cubic-bezier(0.2, 0.8, 0.2, 1) and a 200ms ease opacity fade. It never appears on touch devices.

## Hero

The hero fills the viewport and is pinned while the visitor scrolls through roughly the first one-and-a-half viewport heights. Composition:

- A small eyebrow line near the top: "Freelance web designer and front-end developer in Bramblewick" (fictional place), in monospace or small body type.
- Two enormous stacked display words forming the brand: "velora" on the first line and "motion" on the second, lowercase, heavy weight, masked so each word slides in horizontally from opposite sides — the first from the right, the second from the left.
- A rounded video panel behind/beside the type: a muted, looping, autoplaying placeholder panel labelled "Showreel — placeholder". The panel fades in first; the words slide over it.
- A tagline block that appears late in the pinned sequence: "Never Stop" / "Creating" as two large lines, revealed line by line with a short rise and fade once the brand words have slid away.

Scroll behaviour: as the visitor scrolls through the pinned hero, the two brand words slide back out in opposite directions, the video panel and the second word fade away, and then the tagline lines rise in. The whole sequence is scrubbed to scroll position, so reversing the scroll reverses the motion exactly. Before the intro completes, page scroll is locked; it unlocks the moment the intro finishes.

## Intro statement

Directly after the hero, a generous white section with a quoted headline in large display type: "What can I do for you?" Under it, one short paragraph in larger body text: "I design and build digital experiences that combine design, strategy, and technology to help your business stand out online." The section is mostly empty space; the text block sits left-of-centre with wide margins. No buttons, no cards — the restraint is the point.

## Selected works — first pair

Two large project tiles, presented one after another with alternating widths (roughly a 42% / 58% split on desktop, full-width stacked on mobile). Each tile contains:

- A small quoted eyebrow: "Selected works".
- A category heading, for example "Web Design".
- A project title in display type, for example "Harbour Pools, Garden Furniture and Accessories" for the first fictional project and "Northbeam — Web, Marketing, Communication" for the second.
- A cluster of three preview placeholder boxes in mixed aspect ratios (one tall 9/15 portrait, others wider), each labelled "Project preview — placeholder".

Preview images rest in greyscale and colourise on hover: the filter transitions over 400ms ease-in-out with a 100ms delay, and the hovered image scales up slightly (grow factor about 1.12) while its siblings shrink a touch (about 0.97), over 900ms with cubic-bezier(0.22, 0.61, 0.36, 1). The whole tile is a link; hovering shows the cursor label "View case".

## Questions section

A text-led section headed "Every project starts with a different question" followed by "What is your question?" in larger display type. Below, four question rows, each a large line of text with a left border that colourises as it enters view:

- "Does our website truly reflect who we are?"
- "How can we stand out online?"
- "Does our digital presence communicate the value of our business?"
- "What opportunities are we still leaving unexplored?"

Each row's left border transitions its colour over 500ms ease, staggered by roughly 80ms per row, so the list appears to light up in sequence while scrolling. Under the questions, a contact line: the email address `hello@velora.example` as a large link with cursor label "Send an email", and beside it "available on" plus a messaging link labelled "Message" pointing to a `.example` address. No form — the email link is the conversion.

## Selected works — second tile

One more full-width project tile in the same format as before, category "Web Development", fictional title "Motion Design, Web Animation, Parallax FX", again with three greyscale preview placeholders that colourise and scale on hover with the same 900ms easing. Placing a single tile after the questions section breaks the rhythm deliberately; keep that asymmetry.

## Skills — pinned horizontal sequence

A pinned section titled "My skills" with a counter reading "[ 1 / 4 ]" in monospace. Four skill panels travel horizontally as the visitor scrolls through a long pinned stretch (about 5000px of scroll on desktop, about 2200px on mobile):

1. "Code — Web development": custom front-end work; templates, plugins, and modules for popular content platforms; AI integrations beyond chat — APIs, agents, and automations.
2. "Interfaces — Design": from mockup to finished site; responsive, accessible interfaces; reusable design systems; lightweight animation mindful of performance.
3. "Visibility — Search optimisation": semantic structure and structured data; speed and core web vitals; content built for generative engines too.
4. "Strategy — Business consulting": site and needs analysis; platform choice and training; restyling existing sites.

Each panel pairs a huge duplicated headline (the category word repeated as a background echo) with a media placeholder box and a short bullet list. The headline ink inverts where it overlaps the media panel, so the type appears to change colour as it crosses the image edge. A thin progress line fills as the sequence advances, and the counter updates to whichever panel is centred. Panel text fades/slides in as it approaches the centre; exact per-panel timing beyond the counter and progress behaviour was not separately measured, so keep it tied to scroll progress rather than inventing timed keyframes.

## Footer

An inverted footer (near-black background in light theme, white in dark theme) with:

- A large line: "About me" and "Let's work together" as prominent links.
- The giant two-word brand repeated in display type: "velora" / "motion".
- A bottom row with "© 2026 Velora Motion", a fictional VAT-style line "VAT N. XX00000000000", a fictional phone number "+00 000 000 0000", and two messaging links labelled "Message" and "Chat", both pointing to `.example` addresses.

Footer links transition colour over 200ms ease-in-out on hover. The footer is tall and typographic; there is no newsletter field and no social icon row beyond the two text links.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" — do not invent timings for it.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Hero video panel, intro | Fade in (auto-alpha) after a short delay | 800ms, starting at 200ms | power3-out equivalent | Script literal |
| Hero brand words, intro | Slide from opposite sides into place, staggered | 1100ms, stagger 50ms, starting at 400ms | power3-out equivalent | Script literal |
| Hero brand words, pinned scroll | Slide back out in opposite directions, scrubbed to scroll | Scrubbed — no fixed ms | Linear (scrub) | Script literal |
| Hero second word + video panel, pinned scroll | Fade out partway through the scrub | Scrubbed — no fixed ms | power2-in-out equivalent | Script literal |
| Hero tagline lines, pinned scroll | Rise 40px and fade in, line by line | Scrubbed — no fixed ms | power2-out equivalent | Script literal |
| Header show/hide | Transform slide with delayed visibility flip | 400ms; visibility 0ms delayed 400ms | ease-in-out; linear | Rendered capture (desktop + mobile) |
| Question rows entering view | Left-border colour change, staggered per row | 500ms, delays stepping ~80ms | ease | Rendered capture (39 events each viewport) |
| Generic opacity fades (links, labels) | Opacity transition | 200ms | ease-in-out | Rendered capture (51 desktop events) |
| Video placeholder start | Opacity fade-in when the video starts | 600ms | ease-out | Rendered capture (4 events each viewport) |
| Cursor label pill | Transform scale/position + opacity | 350ms transform; 200ms opacity | cubic-bezier(0.2, 0.8, 0.2, 1); ease | Rendered capture (both viewports) |
| Link colour hover | Colour transition | 200ms (some with 10–50ms delay) | ease-in-out | Measured stylesheet |
| Project preview hover | Greyscale-to-colour filter | 400ms, 100ms delay | ease-in-out | Measured stylesheet |
| Project preview hover | Scale grow ~1.12 / sibling shrink ~0.97 | 900ms | cubic-bezier(0.22, 0.61, 0.36, 1) | Measured stylesheet variables |
| Menu panel open/close | Panel transform/opacity | 400ms transform; 300–400ms opacity with staged delays up to ~950ms | ease-in-out | Measured stylesheet |
| Skills horizontal travel | Panels translate with pinned scroll; counter and progress update | Scrubbed over ~5000px desktop / ~2200px mobile scroll | Linear (scrub) | Script literal |
| Skill progress fill | Linear fill tied to sequence progress | Scrubbed — no fixed ms | linear | Measured stylesheet keyframes |
| Theme toggle flip | Colour/background/border swap | 200ms | ease-in-out | Measured stylesheet |
| Preloader exit | Opacity fade then removal | 300ms | ease | Rendered capture — loader artifact, do not replicate as content |
| Page-load entrance of intro statement | — | not recorded | not recorded | Not observed |
| Footer link entrance | — | not recorded | not recorded | Not observed |

## Responsive

Breakpoints measured in the stylesheet cluster at 768px, 992px, 1200px, and 1400px. Below 768px: project tiles stack full-width, preview clusters reflow, the skills sequence pins from the top of the viewport with a shorter scroll distance (about 2200px), and hero type scales by viewport height so the two brand words still fill the screen. The cursor label is desktop-only. Both a 1440×900 desktop capture and a 390×844 mobile capture were completed successfully, so the responsive behaviour above is observed at those two sizes; intermediate tablet widths follow the breakpoint rules but were not separately captured. The menu panel becomes a single column of oversized links on mobile, and the language switch remains two plain text buttons.

## What does not exist

- No consent or cookie banner, and no marketing popup — never add one.
- No contact form, newsletter signup, or booking widget; contact is an email link plus messaging links.
- No testimonials, client logos, pricing tables, blog, or news section.
- No shopping cart, product grid, or checkout of any kind.
- No statistics counters, award badges, or partner logos.
- No sidebar, breadcrumb trail, or pagination.
- No autoplaying audio; the hero video panel is muted and decorative.

## Build

Build one static page: semantic sections for header/menu, hero, intro statement, two work tiles, questions, one work tile, skills, and footer. Implement the hero and skills pins with a scroll-animation library or hand-rolled scroll progress; either way, scrubbed motion must reverse cleanly. Lock scroll only during the brief hero intro, and skip the lock entirely under reduced motion. Theme toggle flips a `data-theme` attribute between light and dark and persists the choice. All media are labelled placeholder boxes with the aspect ratios described. Keep total custom JavaScript small: intro timeline, two pinned sequences, menu, theme, cursor label, and the skills counter/progress.

## Verify

- Hero words slide in from opposite sides on load, then slide out scrubbed while the tagline rises; scrolling back up reverses everything.
- Header hides/returns with the 400ms ease-in-out slide; menu opens to oversized links with working close button and language switch.
- Project previews are greyscale at rest, colourise over 400ms on hover, and scale with the 900ms cubic-bezier(0.22, 0.61, 0.36, 1) grow/shrink.
- Question rows light their left borders in sequence at 500ms ease with ~80ms stagger.
- Skills section pins, travels horizontally through four panels, counter reads [ 1 / 4 ] through [ 4 / 4 ], and the progress line fills.
- Cursor label appears over links on desktop with the 350ms transform; absent on touch.
- Dark theme swaps background/text, inverts the footer, and shifts links to the lilac.
- Reduced-motion mode shows all content without pins, locks, or long transitions.
- No banner, popup, form, or external media anywhere; every link is `.example` or in-page.
