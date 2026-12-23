---
title: Marlow Vex
sourceUrl: https://kieran-clarke.com/
siteType: Portfolio
author: tole
tags: portfolio, stunt, film, motorcycle, dark
---

# Marlow Vex

## Role

You are a front-end builder recreating a single-page portfolio for a fictional precision rider, stunt coordinator, filmmaker and camera-vehicle designer. Build the page described below as a self-contained, responsive site with fictional copy and labelled media placeholders.

## Goal

Recreate the structure, visual rhythm and motion character of a dark, oversized-type film-industry portfolio: a full-height hero, a racing-to-film biography, awards, a film-credit index, five numbered services with swapping imagery, four bespoke vehicle projects, and a large contact footer. The result should feel like a poster that scrolls — huge uppercase headlines, thin rules, small mono-like labels, and full-bleed photographic placeholders.

## Rules

- All names, film titles, project names and copy are fictional; invent equivalents in the same spirit and never copy real credits.
- Media are labelled placeholder boxes (for example `[Placeholder: rider portrait, 4:5]`) with descriptive alt text; do not hotlink external images or video.
- Links use `.example` addresses only, for example `hello@marlowvex.example` and `https://social.example/marlowvex`.
- No consent or cookie banner is built, and no loader, spinner or intro gate blocks the page.
- Colours come only from the measured palette in §1; do not introduce extra hues.
- Type is a neutral grotesque sans described by character only; do not name or load a proprietary typeface.
- Motion durations and easings come only from the §8A table; anything marked "not recorded" must not be given an invented timing.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum: near-black `#020202` for the dominant ground and text on light bands, off-white `#f1f1f1` for primary text on dark and for light section grounds, mid grey `#6f6f6f` for secondary grounds and muted labels, acid lime `#c6fb50` used sparingly as the single accent (small markers, active states, hover fills), light grey `#ddd` for hairline rules on dark, dark grey `#393939` for panel fills and image-placeholder grounds, and warm stone `#dfdad5` for one quiet editorial band. Most of the page alternates near-black and off-white; lime never covers large areas.

Typography is one uppercase grotesque sans throughout, tight letter-spacing around -0.025em, line-height near 1 for display lines and about 0.8 for the largest numerals. The base size is fluid (roughly 1vw on desktop) so display type scales with the viewport: hero and section headlines run 5.5em–8em, secondary headings 3.5em–4em, body copy about 1em–1.25em, and labels, nav items and metadata 0.8em–0.85em. Corners are square almost everywhere (radius 0); only pill buttons and circular badges use a fully rounded radius. Layout is a full-width grid with narrow side margins, hairline dividers between rows, and generous vertical padding so each section reads as its own poster panel.

## §2 Header and menu

A fixed top bar carries the fictional wordmark at left, a live local-time readout in the centre (greeting, hours, a blinking colon, minutes, and a timezone label in small uppercase), and a "menu" toggle at right. Opening the menu reveals a full-screen overlay listing five destinations — projects, films, services, about, contact — each as a very large uppercase word with a one-line descriptor beneath it, plus social links and the same clock readout. A "close" control returns to the page. A separate "let's collaborate" pill button opens a contact panel with first name, last name and email fields (required fields marked), a submit button, and success and error message states. The exact overlay entrance timing is not recorded.

## §3 Hero

The hero fills the viewport on near-black. An oversized stacked headline introduces the fictional rider in three or four lines at 6em–8em, for example "AWARD-WINNING PRECISION RIDER / STUNT COORDINATOR, FILMMAKER, PRODUCER" followed by a second statement about a former championship racing career. A full-bleed photographic placeholder of a rider at speed sits behind or below the type, a copyright year sits in a corner, and a small "scroll down" cue anchors the bottom edge. Keep the composition mostly type: the headline is the image.

## §4 Biography and accolades

A light off-white band tells the story in large uppercase paragraphs: born into a racing family, competing from childhood, national titles, then a bold move into film stunt work alongside racing. Rival names and dates are fictional. Below, an "Accolades" block lists three award rows with counts (for example x1, x2, x1) in the lime accent, award names in large type, and hairline rules between rows. A giant year or numeral at 8em can punctuate the section edge.

## §5 Film credits

A dark section headed "film credits" with a large count numeral presents a horizontal slider of fictional productions. Each slide is a poster placeholder (2:3) with the fictional title and the rider's role beneath it (stunt performer, stunt driver, stunts), titles duplicated as a subtle echo line. Slides advance one at a time with a wide gap; on desktop about six are visible, fewer on smaller screens (see Responsive). An "explore more" link with a plus-count badge (for example +15) closes the section. Do not use real film titles.

## §6 Services

Five numbered services are listed as full-width rows — 01 action and creative design, 02 direction, 03 stunt coordination, 04 visual imagery, 05 sound and edit — each row a large uppercase label with its index numeral. Hovering or focusing a row swaps a sticky image panel beside the list to that service's placeholder image; this image change is the section's signature interaction (timing in §8A). A short paragraph summarises the combined skill set, and an "all services" link follows. On touch devices the image panel sits above the list and updates on tap, or each row carries its own thumbnail.

## §7 Projects and footer

A "backstage" projects section presents four bespoke vehicle builds as alternating image/text rows: an electric camera bike, a hero motorcycle pair built for a fictional blockbuster, an off-road camera bike, and concept designs from sketch to finished machine. Each row has a wide photographic placeholder, a title at 3.5em–4em, and two or three lines of description. Alternate rows swap image and text sides on desktop. The footer returns to near-black with a huge "get the conversation started" headline, a "get in touch" pill, quick links, social links, policy links, the `.example` contact email, a design credit line for a fictional designer, and a copyright year. A scrolling marquee strip of large words may run above the footer.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Load, continuous | Marquee track | Horizontal loop of large words | 17000ms, looping | linear | Rendered in both viewports |
| Load, continuous | Clock colon | Blink on/off | 1100ms, looping | linear with an ease keyframe at 50% | Rendered on desktop; not observed on mobile |
| Hover / focus on a service row | Service image panel | Image swaps with a transform transition | 600ms | ease-out | Rendered repeatedly on desktop |
| Hover on a nav/menu link | Split characters, two stacked copies | Odd/even characters roll vertically in opposite directions | 700ms | power2.out | Script literal; not separately rendered |
| Page scroll | Whole page | Smooth-scroll easing | 1200ms | exponential-out curve | Script literal |
| Drag / advance credits slider | Credit slides | Slide transition; rewind to start | 550ms; rewind 800ms | not recorded | Script literal |
| Hover on links and buttons | Link/button surfaces | Colour and background transitions | 450ms | ease | Stylesheet measurement |
| Wheel inside the contact panel | Panel scroll position | Animated scroll | 500ms | not recorded | Script literal |
| Scroll into view | Section headlines and rows | Reveal entrances | not recorded | not recorded | Not observed; do not invent |
| Menu open/close | Full-screen overlay | Entrance/exit | not recorded | not recorded | Not observed; do not invent |

Loader, spinner and consent-related transition artifacts were excluded from this evidence and must not be recreated. Repeated identical rendered events (for example many service-image hovers) count as one behaviour above.

## Responsive

Breakpoints measured in the stylesheet are 991px, 767px and 479px. Above 991px: fluid 1vw base type, six credit slides visible, alternating project rows, sticky service image. At or below 991px: three credit slides, tighter gaps, display type steps down. At or below 767px: one credit slide, project rows stack image-over-text, the service image moves above the list, and the header clock may hide. At or below 479px: single-column everything, smallest label sizes, menu words scale to fit width without wrapping awkwardly. Both a 1440x900 desktop and a 390x844 mobile viewport were observed; the marquee ran in both, while the clock blink and service-image hover were rendered on desktop only, so mobile equivalents are specified from structure, not from observed motion.

## What does not exist

No consent banner, no preloader or percentage counter, no intro gate, no pricing, no shop or cart, no blog, no search, no account or login, no newsletter form, no chat widget, and no light/dark theme toggle. There are no real film titles, real award bodies named as endorsements, or real contact details anywhere in the build.

## Build

Build one page with semantic sections in the order above: header/menu overlay, hero, biography/accolades, film credits slider, services with swapping image, projects, marquee, footer, and the collaborate contact panel. Use CSS custom properties for the seven palette values, fluid type with clamp-like scaling anchored to the measured em steps, and square corners except pill controls. Implement the marquee and blink as CSS keyframe animations at the table timings, the service image swap as a 600ms ease-out transform transition, the character-roll link hover at 700ms, and smooth scrolling plus the credits slider with the script-literal timings. Respect prefers-reduced-motion by pausing the marquee and blink and removing smooth scrolling. All media are labelled placeholder boxes with aspect ratios preserved.

## Verify

Check that: the page has no horizontal scroll at 1440px or 390px; the hero headline fits without clipping; the menu opens, closes and lists five destinations; the clock colon blinks at 1100ms on desktop; the marquee loops seamlessly at 17000ms; hovering each service row swaps the image in 600ms ease-out; the credits slider advances one slide at a time and shows six, three, then one slide across the breakpoints; only the seven palette hex values appear; every link and email uses `.example`; no real names, film titles or brand words appear; and no consent banner or loader is present.
