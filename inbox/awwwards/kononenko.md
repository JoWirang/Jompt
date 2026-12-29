---
title: Velaform Architectural Bureau — Systematic Clarity
sourceUrl: https://kononenkogroup.com
siteType: Agency & Studio
author: tole
tags: architecture, portfolio, editorial, monochrome, studio
---

# Velaform Architectural Bureau — Systematic Clarity

## Role

You are a senior front-end engineer and editorial designer rebuilding, from scratch, the public homepage of a fictional architecture bureau. You work with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for scroll reveals, a fixed difference-blend header, a full-screen menu overlay, and hover states on project rows. You do not use a page builder, a theme, or stock component kits; the layout is a bespoke editorial grid in which very large serif display type, hairline rules, small uppercase labels, and full-bleed architectural photography carry the entire identity. Every image is a labelled placeholder box, never a real photograph, and every name, address, award, and project in the copy is fictional.

## Goal

Produce a single-page studio homepage that feels like a printed architecture monograph brought to the browser: a white preloader wordmark, a fixed header that inverts over photography, a full-viewport hero image with a three-line bureau name and a short positioning statement, a services introduction with two capability columns, an awards-and-publications ledger, a long offices index, two process essays, a selected-projects index of eight rows with areas and visit links, a numbered principles strip, a people-and-process statistics block, a closing client statement, and a dense multi-column footer. The page must read as quiet, precise, and confident — black, white, and mid-grey only, with motion that is slow, eased, and architectural rather than playful.

## Rules

- Fictional copy only. The bureau name, founder, projects, awards, publications, offices, addresses, licence numbers, phone, and email in this specification are invented; do not substitute any real studio, person, or place.
- Contact details use `.example` addresses only, for example `studio@velaform.example`. Never use a real domain or a real mailbox.
- Media is always a labelled placeholder box with a visible caption such as "Placeholder — hero facade photograph, dusk". Do not hotlink, embed, or imitate real photography, and do not draw fake photographs with gradients pretending to be buildings.
- No cookie banner, consent bar, newsletter popup, chat widget, or age gate is built, in any language, even as a decorative element.
- Colour is restricted to the measured palette in §1. Do not introduce an accent colour, brand tint, or coloured hover state; inversion from white to black is the only emphatic state change.
- Type is described by character only. Use a high-contrast serif for display lines and a neutral grotesque sans for labels and body copy, loaded as webfonts with swap behaviour; do not name or ship a proprietary typeface.
- Motion timings come only from the Motion Table in §8A. Where the table says "not recorded", choose a restrained equivalent and do not present an invented duration as measured fact in code comments or documentation.
- The header must remain legible over both white sections and dark photography without a solid background bar.
- Project rows, award rows, and office rows are real lists with real links or buttons, keyboard-focusable, with a visible focus state that does not rely on colour alone.
- Respect `prefers-reduced-motion`: reveals become instant, the offices index stops drifting, and no content is hidden waiting for an animation that will never run.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, taken from the homepage's own stylesheets:

- Ink black `#000` — text on light ground, project-row hover ground, progress hairline, menu overlay ground.
- Paper white `#fff` — page ground, text on photography and on inverted rows, preloader ground.
- Mid grey `#929292` — secondary captions, capability column text, muted metadata.
- Hairline grey `#eee` — the lightest rules and dividers between ledger rows.
- Border grey `#ccc` — stronger dividers, placeholder box borders, disabled-looking metadata.
- Panel grey `#e2e2e2` — placeholder media fill and quiet panel backgrounds.
- Wash grey `#f8f8f8` — near-white section wash where a breath of separation is needed without a rule.

No other hex values are permitted. Shadows, if any, are black at low opacity; overlays on photography are black at low opacity so white type stays readable.

Typography by character: display lines use an elegant, high-contrast serif with fine hairlines, generous cap height, and tight line-height near 1.0, set very large — the bureau name in the header and footer is a three-line stack, and section statements run to several lines at display size. Labels, navigation, metadata, and body copy use a plain grotesque sans-serif at small sizes with slight letter-spacing on uppercase labels. Numerals in statistics and project areas use the sans with tabular figures where available. The whole page scales from a fluid root size tied to viewport width, so rem-based spacing and type grow proportionally on wide screens and shrink on narrow ones; below the mobile breakpoint the root scale steps up so type stays legible on phones. Body copy is never justified; ragged-right, short measure, generous line-height.

Layout grid: a twelve-column editorial grid with wide side padding on desktop (roughly thirty units of the fluid scale) and narrower padding on mobile. Sections are separated by large vertical whitespace rather than coloured bands. Hairline rules top most ledger-style blocks. Content frequently starts at column five or six, leaving the left columns empty as a deliberate margin, while display statements span wider.

## §2 Preloader and fixed header

On first load a full-screen white preloader covers the viewport: the bureau name stacked on three lines — "Velaform / Architectural / Bureau" — in the serif display face, anchored toward the lower-left with generous padding, plus a small counter or progress indication. It is a brief, calm hold, then it lifts away to reveal the hero; it never blocks content if scripts fail, and it does not reappear on in-page navigation. A thin black scroll-progress hairline, four pixels tall, sits at the very top of the viewport, scaling horizontally from the left as the page scrolls.

The fixed header sits above everything, transparent, with white type in difference blend mode so it inverts automatically over white sections and dark photographs. Left: the three-line bureau wordmark, each line masked in an overflow-hidden wrapper so lines can rise into place. Right: a horizontal navigation list — Index, Work, About, Contact — each label in a masked wrapper with a small comma-like separator rhythm, plus a menu button that opens a full-screen black overlay. Header padding is generous on desktop and roughly halves on mobile. When the overlay menu is open, blend mode switches off so the header reads plainly white on black. Navigation labels slide vertically on hover, the outgoing label rising as a duplicate rises beneath it.

## §3 Hero

The hero is exactly one viewport tall (using dynamic viewport height on mobile so browser chrome does not crop it), filled edge to edge by a single architectural photograph placeholder — labelled "Placeholder — completed cultural building, stone facade at dusk" — with white type over it. Bottom-aligned inside wide padding: a large serif statement, "Systematic Clarity & Creativity", set across a measure of about seven hundred fluid units, and beside or beneath it two short capability columns in small sans: one on sustainability strategy, material efficiency, passive systems, energy modelling, and lifecycle analysis; the other on concept, facade and planning solutions, sketch project, working documentation, and visualisations. On mobile the hero content stacks in a column with a clear gap, statement first, columns after. A scroll hint may sit at the lower edge but must not bounce or pulse.

## §4 Services introduction

A white section with very large top margin on desktop, reduced on mobile. Centred near the top: a small label, "Services", with a short centred paragraph beneath — "From architectural vision to final drawings — including facades, layouts, sketches, documentation, and immersive visualisations." Below, two widely separated columns: the left carries a serif statement, "An architecture bureau rooted in precision and emotion."; the right carries a grey sans paragraph explaining a deep understanding of context, function, and timeless form, shaping environments that feel effortless and refined, from urban masterplans to boutique interiors. On mobile the columns stack, centred text for the intro, left-aligned or centred consistently for the pair, with much tighter gaps.

## §5 Wide image band and studio facts

A full-width image band, tall on desktop (roughly nine hundred sixty fluid units) and short on mobile (roughly two hundred fifty), holding one wide placeholder — "Placeholder — interior atrium with daylight from above" — with a slow parallax drift as it passes through the viewport; the image inside is slightly taller than its frame so the drift never exposes an edge. Adjacent studio facts sit in the editorial grid: "Founded / 2011" and "Founder / Mara Vela", set as label-and-value pairs with hairlines, the value in serif. These facts introduce the ledger sections that follow and must not be styled as cards.

## §6 Achievement ledger — awards and publications

A ledger section headed "Achievement", split into two sub-ledgers. "Awards" lists entries as hairline-separated rows: award name and year in sans, placing and category beneath or beside in grey — for example a 2025 design award, first place for public building architecture; a 2023 competition first place for a garden-ring housing scheme, listed twice as separate category wins; and a closing summary row, "Over 80+ awards in global competitions". "Publications" mirrors the structure: magazine-style titles with issue numbers and years, article headlines in grey, and a closing row, "Over 20+ publications in the last year". Rows are text only, no logos, no badges, no thumbnails. On mobile each row becomes a two-column grid — title left, detail right — with tighter padding. Hovering a ledger row may invert it to black with white text, matching the project index behaviour, but the row must remain readable at rest in black on white.

## §7 Offices index

A long, quiet index of office locations presented as repeated label blocks: a role label ("Head office", "Corporate headquarters", "Main headquarters", "Central office", "Administrative office", "Executive office"), a city and country line, and a fictional street address. Around fourteen entries cycle through invented European cities and street names; every address is fictional and none resembles a real bureau's address. The index reads as a typographic field rather than a directory: small sans, grey secondary lines, hairlines between entries, arranged in columns on desktop and a single column on mobile. If the index drifts or marquees slowly on desktop, it must pause on hover and under reduced-motion, and every entry must remain reachable by keyboard and readable without motion. No map, no pins, no flags.

## §8 Process essays

Two essay blocks, each pairing a serif heading with a grey sans paragraph in the offset editorial grid, the paragraph indented on desktop and less so on mobile. First, "From Sketch to Strategy": early-stage ideas distilled into precise frameworks, balancing intuition, analysis, and clarity; the longer text describes beginning with sketches, diagrams, and raw outlines, testing the logic of space and the rhythm of circulation, every line a question and an answer, evolving through dialogue between architects and developers into a grounded strategic direction. Second, "Precision in Development": the idea taking architectural clarity, working out layout, volume, and facades, creating structural logic, preparing drawings, models, and approvals until the concept becomes a coherent architectural system. Between or beside the essays, a supporting placeholder image — "Placeholder — hand sketch and massing model on studio table" — keeps the section from becoming a wall of text. Headings reveal line by line on scroll; paragraphs fade and rise gently.

## §9 Selected projects index

Headed "Selected Projects" with a count, "(8+)", the index lists eight fictional projects as full-width hairline rows. Each row: project name in serif or large sans, area in square metres as tabular metadata, and a "Visit" link at the right edge. Fictional rows, in order: "Aldermere Private House — 611 m²", "Millbrook Private Park — 1,360 m²", "Brickmakers' Residential — 8,200 m²", "Northfield Kinetics Hall — 3,345 m²", "Vision Mansion — 991 m²", "Stone Ornament Hotel — 58,079 m²", "Corner Plot House — 435 m²", "Harbourline Offices — 16,488 m²". A "See All" link closes the list. On desktop the name, area, and visit columns align on a shared grid starting around column six, leaving the left margin empty; a faint oversized index numeral or project initial may sit behind each row at very low opacity, clipped by the row. Hover inverts the entire row to black ground with white text — the single most emphatic interaction on the page — and the inversion must be instant enough to feel like a switch, not a fade through grey. On mobile rows become a compact grid with the visit link pinned right and smaller padding. Each row is one link target; focus shows the same inversion plus an outline.

## §10 Principles strip

A short, confident strip pairing two serif statements — "Refined & Bold Essential" and "Simplicity & Clarity of Approach" — with a row of eight numerals, 01 through 08, in small sans, suggesting a numbered set of working principles without printing all eight essays. The numerals sit on a hairline, evenly spaced on desktop, wrapping or compressing gracefully on mobile. This strip is a breath between the project index and the statistics; keep it mostly empty space.

## §11 People, process, and statistics

Headed "People & Process" with the line "A studio shaped by clarity, trust, and a collective pursuit of thoughtful design." Supporting grey paragraphs cover a design approach grounded in passive strategies, material logic, and environmental responsibility, and lifecycle-focused architecture with efficient systems and long-term value. Four statistics stand in a row on desktop, two-by-two or stacked on mobile: "15+ Years of experience", "490+ Completed projects", "45+ Professionals on the team", "40K Total area covered", plus the founding fact "2011 Year of Foundation". Numerals are large serif; labels are small grey sans beneath. Counters may count up once when scrolled into view; under reduced-motion they show final values immediately, and the final values are present in the HTML regardless of scripting.

## §12 Closing statement and footer

A closing display statement in serif across several lines: "The World's Most Ambitious Brands Choose to Work With Us" — set as typography, not as a logo wall; no client logos appear anywhere. The footer is black or white with a hairline top — keep it monochrome — and repeats the three-line bureau wordmark at display size. Columns: "Navigation" (Index, About, Work, Team, Contact, Order design), "Media" (Behance-style portfolio, Pinterest-style boards, Telegram-style channel, WhatsApp-style messaging — label them generically as Portfolio, Boards, Channel, Messages with `.example` links), "Phone" and "Email" with fictional details (`studio@velaform.example`, a clearly fictional phone number), "Address" with two fictional studio addresses, "Hours" (Monday to Friday 10:00–19:00, Saturday to Sunday 12:00–17:00), and a legal row: "All rights reserved", fictional licence numbers, "Visual Design" and "Development" credits with invented names, "Legal documents", and "© 2026". Footer links use the same masked vertical-slide hover as the header. Nothing in the footer is a form; there is no newsletter signup.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then live impression. Durations below are measured from the homepage's own stylesheets unless marked "not recorded". The dominant easing is a strong ease-out cubic-bezier, `cubic-bezier(.17,.84,.44,1)`, used for nearly every transform transition; a plain `ease` appears only on opacity and width micro-transitions. No CSS keyframe animations are defined in the homepage stylesheets, so looping motion, if any, is script-driven and its period is not recorded.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Fixed header, show/hide on scroll | translateY slide, blend mode change | 600ms | cubic-bezier(.17,.84,.44,1) | measured CSS |
| Header wordmark lines, load | masked line rise (translateY) | 500ms | cubic-bezier(.17,.84,.44,1) | measured CSS |
| Navigation labels, hover | masked vertical label swap | 300ms | cubic-bezier(.17,.84,.44,1) | measured CSS |
| Menu overlay, open/close | opacity and clip-path reveal | 300ms | ease / cubic-bezier(.17,.84,.44,1) | measured CSS |
| Scroll progress hairline | scaleX from left, scroll-linked | not recorded | linear, scroll-driven | live impression |
| Preloader exit | panel lift / fade revealing hero | not recorded | not recorded | live impression |
| Hero statement lines, load | masked line rise with stagger | 1109ms transform, 300ms opacity | cubic-bezier(.17,.84,.44,1) | measured CSS |
| Section headings, scroll into view | masked line rise | 1109ms | cubic-bezier(.17,.84,.44,1) | measured CSS |
| Body paragraphs, scroll into view | fade and rise | 300ms opacity | cubic-bezier(.17,.84,.44,1) | measured CSS |
| Wide image band, scroll | parallax drift of inner image | not recorded | scroll-driven | live impression |
| Project row, hover | invert to black ground, white text | 300ms colour/background | cubic-bezier(.17,.84,.44,1) | measured CSS |
| Ledger row, hover | invert to black ground, white text | 300ms | cubic-bezier(.17,.84,.44,1) | measured CSS |
| Link underline / arrow, hover | width grow with fade | 400ms width, 400ms opacity | ease | measured CSS |
| Generic fade elements | opacity only | 300ms | ease | measured CSS |
| Offices index drift | slow continuous translation | not recorded | not recorded | live impression |
| Statistics counters | count up once in view | not recorded | not recorded | live impression |
| Footer wordmark lines, scroll into view | masked line rise | 600ms | cubic-bezier(.17,.84,.44,1) | measured CSS |
| Delayed reveal variant | transform with 300ms delay | 600ms after 300ms delay | cubic-bezier(.17,.84,.44,1) | measured CSS |

Rules for implementation: reveals run once, never re-hide on scroll-up; masked lines start translated below their overflow-hidden wrapper and settle at zero; nothing bounces, overshoots, rotates, or scales up from small; hover inversions never pass through a coloured intermediate. Loader, spinner, and consent-related artifacts are excluded from this table and must not be rebuilt as features.

## Responsive

Two layout regimes, switching at a single breakpoint just below 768px. Desktop (verified at 1440×900): fluid root scale, wide side padding, twelve-column editorial grid with content offset to the right columns, hero statement and capability columns side by side, services columns widely separated, tall image band, project rows on a shared multi-column grid, statistics in one row, dense multi-column footer. Mobile (verified at 390×844): root scale steps up for legibility, padding roughly halves, every multi-column block stacks, hero uses dynamic viewport height, image band shortens dramatically, ledger and project rows become compact two-column grids with the action pinned right, statistics wrap, footer columns stack with the wordmark still three lines. Intermediate widths between the two verified sizes were not separately verified; the fluid root scale and single breakpoint are expected to interpolate, but do not claim tablet-specific layouts. Touch targets for navigation, visit links, and footer links stay at least 44px tall on mobile even where the visual label is small.

## What does not exist

No cookie or consent banner. No newsletter form, contact form, or booking widget. No client logo wall. No map or embedded video. No pricing, shop, cart, or account system. No search. No blog feed or article cards on the homepage. No social feed embeds. No chat bubble. No coloured accent, gradient brand panel, or drop-shadow card system. No carousel with arrows or dots; the offices index and project list are static lists, not sliders. No testimonials slider. No team member photo grid on the homepage — people are represented by statistics and text only. If a feature is not described in this specification, it does not exist on the page; do not add it to fill space.

## Build

Build one static page with semantic landmarks: header, main with labelled sections, footer. Use CSS custom properties for the seven palette values and the shared easing curve. Implement masked line reveals with overflow-hidden wrappers and a small IntersectionObserver script adding a visible class once per element; implement the header blend mode with `mix-blend-mode: difference` and white text; implement the menu overlay as a fixed black panel toggled by the menu button with focus trapping and Escape to close; implement the scroll progress hairline with a passive scroll listener writing a scaleX transform. Placeholder media are figure elements with the panel-grey fill, border-grey outline, and a visible caption naming the intended photograph. All copy is fictional as specified; all links are in-page anchors or `.example` addresses. The page must be fully readable with JavaScript disabled: preloader absent, all lines visible, statistics at final values, menu content reachable from the footer navigation.

## Verify

Check at 1440×900 and 390×844: header inverts over hero and over white sections; hero fills exactly one viewport with statement and both capability columns visible; services, ledger, offices, essays, project index, principles, statistics, closing statement, and footer appear in order with hairlines and no cards; project row hover and keyboard focus invert fully to black; menu overlay opens, traps focus, and closes with Escape; scroll progress hairline tracks reading position; reveals run once with the measured durations and easing from §8A and are instant under reduced-motion; no horizontal scrollbar at either size; no cookie banner, form, logo wall, map, or coloured element anywhere; every email and external link uses `.example`; every image is a labelled placeholder; the only hex values in the stylesheet are the seven in §1.
