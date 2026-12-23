---
title: Born Makers Studio
sourceUrl: https://madeinhaus.com/
siteType: Agency & Studio
author: tole
tags: agency, portfolio, editorial, motion, carousel
---

# Born Makers Studio

## Role

You are a front-end developer building a single-page agency homepage with oversized editorial typography, masked line reveals, hover-driven italic wordplay, a featured-work carousel, a scrolling client-logo strip, and a dense multi-column footer. Build it as one self-contained page with semantic landmarks and no external assets.

## Goal

Recreate the structure, rhythm, and motion character of a bold creative-studio homepage for the fictional studio "Born Makers Studio": a fixed-feeling header, a giant two-line hero statement, a manifesto block, four featured projects, a logo marquee, a partnerships call to action, and a footer listing fictional offices and social links. All copy, names, places, and contact details below are invented placeholders.

## Rules

- Use only the fictional copy supplied here; never substitute real brand names, real client names, real cities, or real contact details.
- Every photograph, video, and logo is a labelled placeholder box (for example "Placeholder: campaign film still, 16:9") with a flat fill from the palette; do not hotlink or generate imagery.
- Links use `.example` addresses only, such as `hello@born-makers.example` and `https://born-makers.example/work`.
- Do not add a cookie banner, consent dialog, newsletter modal, chat widget, pricing table, blog grid, or testimonial slider; none of those belong on this page.
- Respect `prefers-reduced-motion`: disable line reveals, marquees, and hover italics, and show all content in its final state.
- Keep text selectable and keyboard focus visible even where hover effects are decorative.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum: near-black ink `#212121`, warm off-white page ground `#f3f3ef`, pale grey panel `#efefef`, mid grey rule `#dddbd9`, signal orange accent `#ff8743`, acid yellow highlight `#efff82`, and electric blue accent `#2376f2`. The page ground shifts subtly between off-white and pale grey as sections pass, with the ink colour staying constant; orange, yellow, and blue appear only as small accents, hover fills, and placeholder tints, never as large backgrounds. Typography is character-only, with no named typefaces: a heavy grotesque display face set very tight for headlines (viewport-scaled, roughly 11vw–24vw for the largest lines, uppercase or sentence case with compressed line-height near 0.9), a neutral grotesque for body copy at about 1.6rem–2.2rem on a 62.5% root size, a monospace for small labels and counters, and a light italic serif reserved for single accent words inside headlines and for the hover state of navigation links. Small labels are uppercase, letter-spaced, and around 1.2rem–1.4rem. Corner radii are mostly small (about 0.2rem–0.4rem), with media cards rounding more strongly on hover and pill buttons fully rounded.

## §2 Header and navigation

A slim header, about 72px tall on small screens and scaling with viewport width on large ones, carries a compact wordmark on the left and five text links — Work, Studio, Partnerships, Careers, Contact — centred or right-aligned on desktop. Each nav label sits inside an overflow-hidden mask so its italic serif twin can roll into place on hover. On mobile the links collapse behind a plain "Menu" text button at the top right; opening it reveals a full-height panel with the same five links set very large, plus contact details, office list, and social links stacked beneath. The header fades and rises in on load, link by link with a short stagger. A thin progress-like underline or colour shift may mark the current section, but no dropdown menus exist.

## §3 Hero

The hero fills the first viewport. A small monospace eyebrow reads "Makers of things for screens" above two enormous stacked lines: "Born" and "Makers", or equivalently "Maker of things worldwide" split across two lines, each line masked and rising into view on load. A right-aligned footnote paragraph states: "High-impact digital experiences and high-output production services from the fictional city of Port Sable." A vertical or corner tag shows the studio handle `@bornmakers` in monospace. Behind or below the type sits one wide placeholder media panel labelled "Placeholder: showreel montage, 21:9" with slightly rounded corners. Pointer movement over the hero may nudge the media panel a few pixels; the exact parallax amount was not recorded, so keep it subtle or omit it.

## §4 Manifesto and statement lines

Below the hero, a large statement paragraph reads: "We are a Port Sable-born team helping brands tell stories and build business through design, motion and technology." Two further oversized lines follow, each with one italic serif accent word: "We exist to challenge the mundane and monotonous" and "We push limits to create unexpected experiences." Lines reveal word-by-word or line-by-line from masks as they enter the viewport. A text-scramble effect cycles characters briefly before settling on words such as "design", "motion", and "technology" when they first appear; the scramble duration per word was not recorded. A simple text link, "About the studio", with an arrow glyph, closes the section.

## §5 Featured work carousel

A "Featured work" heading rises in, followed by a horizontal carousel of four project cards. Each card is a large placeholder media box (labelled, for example, "Placeholder: immersive destination campaign, 4:3") with a title beneath such as "A New Entertainment Destination", a category line such as "Harbourfront Experience", and a "Learn more" link. A counter in monospace shows position as "1 / 4" and updates as the carousel moves; prev/next arrow buttons sit at the section edge. Cards scale their media slightly and increase corner radius on hover. The carousel auto-advances slowly and can be dragged; exact auto-scroll speed was not recorded, so use a gentle continuous drift that pauses on hover, focus, or drag. Above the cards, a small heading reads "Our latest binge".

## §6 Logo strip and partnerships

A continuous marquee row of fictional client wordmarks — plain text placeholders such as "Northwind", "Alder & Co", "Velvetine", "Orbital", "Kiteframe", and "Mossbank" — scrolls horizontally in a loop, duplicated for seamless wrapping, in muted grey that darkens on hover. Below it, a partnerships block carries the heading "From one-off websites and applications to long-term production partnerships, our commitment is to elevate. Let's build!" followed by two pill buttons: "Our partnerships" and "Our work". A final oversized line, "The good stuff", acts as a bridge into the footer, set at display size with one italic accent word.

## §7 Footer

The footer is a dense grid on the off-white ground with a top rule. Columns list: contact (fictional phone `+1 555 010 2468` and `hello@born-makers.example`), offices (Port Sable, North Quay, Lake Verra, Solmar City, Eastmere, and Brindle Bay — all fictional), site links (Work, Studio, Partnerships, Careers, Contact), and social links (professional-network, community, photo-sharing, and short-post labels pointing to `.example` addresses). A bottom row carries "© 2026 Born Makers Studio. All rights reserved." and a "Privacy policy" link. Footer links use the same italic roll-over hover as the header. No newsletter form, map, or address block beyond the office names appears.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Whole page | Transition wipe / fade in | 900 ms | ease-out-quint character |
| Page load | Header links | Fade and rise, staggered | 1000 ms, delays 0–700 ms | ease-out-cubic character |
| Page load / scroll into view | Hero and statement lines | Masked line rise with fade | 600 ms | ease-out-cubic character |
| Scroll into view | Animated text lines | Fade and rise into place | 1000 ms | ease-out-cubic character |
| Scroll into view | Featured-work heading | Rise into place after a delay | 1000 ms, 500 ms delay | ease-out-quint character |
| Hover on / off | Nav and footer link labels | Roman-to-italic character roll | 500 ms | linear per-keyframe |
| Hover | Link text colour | Colour transition | 1000 ms | ease-out-cubic character |
| Section change | Page background | Background colour shift | 200 ms | ease-in-out |
| Hover | Icon / logo fill | Fill colour transition | 150 ms | ease-in-out |
| Load / reveal | Media placeholders | Opacity fade in | 500 ms | not recorded |
| Hover | Small controls | Opacity change | 300 ms | linear |
| Menu open / close | Mobile menu panel width | Width transition | 300 ms | ease-out-quad character |
| Hover | Button label | Small translate nudge | 200 ms | ease character |
| Scroll | Carousel and long web animations | Continuous drift / scroll-linked motion | variable, roughly 1600–5900 ms observed per cycle | linear |
| First appearance | Scramble words | Character scramble settling to final word | not recorded | not recorded |
| Pointer move | Hero media | Parallax nudge | not recorded | not recorded |

## Responsive

Breakpoints measured at 744px, 1024px, 1280px, and 1920px, with hover-only enhancements gated behind hover-capable pointers. Below 744px the layout uses a four-column grid with 24px margins, the header collapses to wordmark plus "Menu" button, hero type scales by viewport width, carousel cards take nearly full width, and footer columns stack. From 744px the grid widens to eight columns, and from 1280px to twelve columns with 80px margins and 40px gaps; display type keeps scaling with viewport width up to the 1920px tier. Observation covered one desktop viewport (1440×900) and one mobile viewport (390×844); intermediate widths and the exact menu-open animation were not directly observed, so interpolate conservatively using the breakpoints above.

## What does not exist

No cookie or consent banner, no newsletter signup, no pricing, no blog or news list, no testimonials, no team grid, no search, no language switcher, no chat widget, no video autoplay with sound, and no e-commerce elements. Do not invent client logos, awards badges, statistics counters, or case-study detail pages; the homepage ends at the footer.

## Build

Build one page with semantic `header`, `main`, `section`, and `footer` landmarks, CSS custom properties for the seven palette colours and the easing characters, masked line-reveal spans for headlines, a draggable carousel with a live counter, a duplicated-content marquee, and the mobile menu panel. Use placeholder boxes with visible labels for all media and text wordmarks for logos. Keep JavaScript small: intersection observers for reveals, carousel drag/auto-drift, scramble-once words, menu toggle, and background colour shift per section.

## Verify

Check that: the hero lines reveal on load; header links roll to italic on hover within about half a second; statement lines reveal on scroll; the carousel counter updates and drag works; the logo marquee loops seamlessly and pauses on hover or focus; the mobile menu opens and closes at 390px width; the layout holds at 744px, 1024px, 1280px, and 1920px; reduced-motion shows everything statically; every link points to a `.example` address; and no real brand, place, or contact detail appears anywhere on the page.
