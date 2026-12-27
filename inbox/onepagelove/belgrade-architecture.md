---
title: Concrete Atlas — A Field Guide to Postwar Towers
sourceUrl: https://belgrade.klmln.com
siteType: Editorial & Magazine
author: tole
tags: architecture-guide, brutalism, longform-editorial, index-navigation, photo-essay
---

# Concrete Atlas — A Field Guide to Postwar Towers

## Role

You are a front-end developer building a single-page editorial field guide for a fictional independent project, Concrete Atlas. The page documents the postwar modernist and brutalist landmarks of an invented capital city, Vardena, as one long scrolling index of buildings. Every building name, architect, date, address, and paragraph in the build is fictional placeholder copy written for this specification; do not use real names, real places, or real photography. All imagery is represented by labelled grey placeholder boxes.

## Goal

Recreate the measured structure and behaviour of the reference homepage: a stark grey-and-red editorial page with a numbered index of twenty landmarks, a large stacked display title, an introduction, and a repeating sequence of building entries, each with metadata labels, a year, body text, and captioned photo placeholders separated by thin divider rules. The page should feel like a printed architectural index translated to the web — dense, typographic, and unadorned.

## Rules

- Fictional brand and copy throughout; invented city, buildings, architects, and dates only.
- Placeholder boxes for every photograph, each with a short fictional caption and a two-digit figure number.
- No cookie banner, no consent dialog, no marketing popup, and no newsletter form anywhere.
- No commerce, no pricing, no account or login UI, and no comment system.
- Links are fictional and use the .example domain only, for example https://concrete-atlas.example/index.
- Keep the palette to the measured grey ground, signal red text, black, and white; do not introduce extra hues.
- Respect prefers-reduced-motion: disable the entrance fade and any looping motion for those users.

# Replica Specification

## §1 Palette and type

Measured palette: a mid-light grey page ground (#d1d1d1) with signal-red text (#f53843), supported by plain black and plain white for placeholder boxes, rules, and reversed details. No other hues were measured in the homepage stylesheets, so describe any further colour in words rather than inventing values. Typography is a neutral grotesque sans-serif throughout: a very large stacked display title in tight lines, medium building headings paired with a large year numeral, small uppercase metadata labels, and comfortable body text at a measured base size of 24px with 32px line height on desktop. Headings and navigation share the same sans voice; weight contrast is minimal, so hierarchy comes from size, case, numbering, and red-versus-grey placement rather than bold display weights.

## §2 Index navigation

At the top sits a numbered index listing an introduction followed by twenty entries, each line prefixed with a two-digit number and the fictional building name, plus a project-information link and a language switcher rendered as short text labels with an arrow. Index entries are plain text links in red on grey. In live capture, text links fade in opacity over 160ms on hover or state change, and the index arrow rotates about 180 degrees over 160ms when the index control is activated. A burger-style index control is present for compact navigation. The index is the primary wayfinding device: selecting an entry scrolls to the matching building section, and sections carry a measured scroll margin of 24px so headings are not hidden under fixed chrome.

## §3 Hero and introduction

Below the index, the display title stacks in three short lines at very large size, followed by a one-line subtitle describing the guide as an independent survey of the city's postwar heritage, a small counter element, and the burger control. On load, once the page signals readiness, the title, subtitle, counter, and burger fade in while rising slightly, staggered in that order; exact measured timing is in §8A. The introduction follows as several paragraphs of fictional editorial copy explaining the era, the new districts, and the monumental pragmatic style, set in a measured two-column-capable grid with generous white space replaced here by grey ground and thin divider rules.

## §4 Building entry pattern

Each landmark entry repeats one pattern: a heading with the fictional building name, a large year, metadata rows labelled for architects and address with an external-link arrow, a lead photograph placeholder with a numbered caption, several paragraphs of body copy, then smaller photo placeholders with numbered captions in a grid. Thin divider rules in left, middle, and right positions separate entries and columns. Eight full entries follow this pattern on the homepage; the remaining index entries are listed in the index even where their full sections continue the same pattern. Keep captions short, factual in tone, and fictional. Placeholder boxes should be flat grey or white rectangles with the caption beneath, never decorative gradients or stock imagery.

## §5 Dividers, grids, and details

Layout is grid-based: content containers are position-relative and full height, entry grids use two equal columns on wider screens, and divider elements draw hairline rules between columns and sections. Small details include arrow glyphs on external and index links, two-digit figure numbering, uppercase labels, and the red-on-grey treatment for nearly all text. Image placeholders remain static labelled boxes in this build.

## §8A Motion Table

Evidence: rendered CDP capture in both viewports (desktop 1440×900 and mobile 390×844), counting started genuine events only and excluding canceled artifacts. Desktop produced 21 genuine started events and mobile produced 6 genuine started events (2 further mobile events were canceled and are excluded). Every duration, delay, and easing below was measured in that capture; unlisted motion is not recorded and must not be added.

| Trigger | Element | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- | --- |
| Page load | Display title | Fade in from transparent while rising 10px to rest | 600ms, delay 0ms | linear | CDP CSS animation, both viewports |
| Page load, delayed | Subtitle | Fade in from transparent while rising 10px to rest | 600ms, delay 140ms | linear | CDP CSS animation, both viewports |
| Page load, delayed | Counter | Fade in while rising 10px, settling at a muted opacity of about 0.4 | 600ms, delay 280ms | linear | CDP CSS animation, both viewports |
| Page load, delayed | Index / burger control | Fade in from transparent while rising 10px to rest | 600ms, delay 420ms | linear | CDP CSS animation, both viewports |
| Hover / state change | Text links, including light link variant and footer top link | Opacity fade, sampled between 1 and 0.7 | 160ms | cubic-bezier(0.2, 0, 0, 1) | CDP transition, desktop (17 transition events in total across links and the index arrow) |
| Click index control | Index arrow | Rotates about 180 degrees | 160ms | cubic-bezier(0.2, 0, 0, 1) | CDP transition, both viewports |
| Click index control (mobile) | Index / burger control | Opacity transition as the control settles into its open state, sampled at about 0.72 opacity and raised 6px | 160ms | cubic-bezier(0.2, 0, 0, 1) | CDP transition, mobile |
| Scroll | Building entries and photo placeholders | No scroll-triggered animation was recorded in capture; keep entries static on scroll | not recorded | not recorded | No measured CDP event |
| Click | Index jump scrolling smoothness | not recorded | not recorded | not recorded | No measured CDP event |

Never invent millisecond values beyond the measured rows above.

## Responsive

Measured breakpoints include max-width thresholds at 991px, 767px, 520px, and 479px, a min-width threshold at 768px, a combined 768px to 880px band, and a short-viewport rule at max-width 900px with max-height 600px. A hover-capable fine-pointer media query gates hover styles, and a reduced-motion query gates the entrance animation. On narrow screens the two-column entry grid collapses toward a single column, the display title scales down, and index lines wrap. The page was rendered and captured at desktop 1440×900 and mobile 390×844; it is a very long scrolling index in both viewports, and the same staggered entrance and index-arrow motion occur in each. Exact mobile spacing, title size, and tap-target dimensions beyond those captured viewports are not recorded.

## What does not exist

There is no cookie or consent banner, no account system, no search box, no map embed, no video player, no audio, no e-commerce or booking flow, no comment thread, no social feed, and no footer newsletter. There are no pricing tables, testimonials, team grids, or call-to-action buttons beyond text links and the burger control. Do not add any of these.

## Build

Build one static page with semantic sections per building, a header containing the index and language labels, the hero title block, the introduction, the repeated entry pattern, and a minimal closing line. Use CSS custom properties for the grey ground and red text, a two-column grid that collapses at the measured breakpoints, hairline divider elements, and the staggered entrance fade gated behind a ready class and the reduced-motion query, 160ms link opacity fades, and the 160ms index-arrow rotation. All copy is fictional; all links point to .example addresses; all media are labelled placeholder boxes with numbered captions.

## Verify

Check that the index lists twenty numbered entries plus the introduction, that each entry shows heading, year, architect and address labels, body copy, and numbered captioned placeholders, that the palette stays grey, red, black, and white, that the entrance fade matches the §8A timing and is disabled under reduced motion, that link opacity fades and the index-arrow rotation run at 160ms, that no banner, popup, form, or commerce element exists, and that the layout holds at desktop 1440×900 and mobile 390×844 widths.
