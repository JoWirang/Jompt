---
title: Northmere Estates — Building Tomorrow
sourceUrl: https://hubtown.co.in
siteType: Real Estate & Architecture
author: tole
tags: real-estate, chapter-slideshow, dark-blue, intro-loader, editorial
---

# Northmere Estates — Building Tomorrow

## Role

You are a front-end developer building a one-page immersive homepage for Northmere Estates, a fictional property developer with four decades of fictional work across homes, workplaces and technology parks. The page is not a scrolling brochure: it is a full-viewport chapter slideshow. One chapter fills the screen at a time, each with a short label, a very large stacked headline, one paragraph and, on some chapters, a single call to action. A fixed header, a district tally, previous/next controls and a sound toggle frame the stage.

In order, the experience contains: an introductory loading screen with a percentage counter and a geometric letter-mark that draws itself; a fixed header with the wordmark at the left and About, Projects, Careers, Contact, News, Login and Menu controls; six chapters labelled Vision, Invention, Partnership, Craft, Purpose and Legacy; a tally of fictional project counts by district; Prev. and Next controls; a Sound Off toggle; and a Chat with us link. The linked destinations exist as labelled links only in this build — the single page being built is this chapter stage.

Every name, district, count and statement in this prompt is fictional and invented for the build. Do not substitute any real company, city, district or project anywhere.

## Goal

One self-contained page that feels like a dark architectural drawing come to life: a near-black navy ground, pale periwinkle type and linework, hairline rules, small uppercase mono labels with wide tracking, and enormous light-weight grotesque headlines stacked in short lines. Motion is measured and deliberate: the letter-mark cells and strokes animate over 1000 ms with 0 ms or 67 ms delays, a desktop pointer follower fades over 500 ms, progress bars grow in width over 1000 ms, and small interface colour changes run at 150 ms to 330 ms, all detailed in §8A. Where a duration is not recorded, do not invent one. All imagery is labelled placeholder panels, never embedded media. Load nothing external and play no audio by default.

## Rules

- Use only the fictional company name, chapter copy, district names and counts written in this prompt.
- Keep the palette to the four measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills. Tints are those same colours at reduced opacity.
- Type is described by character only. Do not name or load any proprietary font; use a generic grotesque sans-serif stack for headlines and body, and a generic monospace stack for labels, tallies and controls.
- Motion must follow §8A, whose timings come from rendered capture in both viewports and measured stylesheet values. Anything not listed is not recorded and must rest settled — no invented fades, slides, parallax or reveals.
- The introduction must never trap the visitor: it completes on its own, a click or key press dismisses it, and with scripting disabled the first chapter is simply present and readable with no overlay covering it.
- Respect reduced-motion preferences: skip the introduction, show the first chapter settled at once, and remove all transitions and the pointer follower.
- All links point to in-page anchors or to addresses ending in .example. The contact address, where one is needed, is hello@northmere-estates.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: aerial photograph of a fictional residential tower at dusk".
- No banner, popup, newsletter prompt, award badge or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind. The Chat with us item is a plain text link, not a widget.
- Keep the district counts consistent everywhere they repeat: 09, 12, 18 and 06 projects.

# Replica Specification

## §1 Palette and type

Measured palette, four values only:

- Pale periwinkle `#d5e0ff` — primary type, linework, rules, progress fills and placeholder strokes on the dark ground; also used at low opacity for hairlines and veils.
- Near-black navy `#020a19` — page ground, header ground and text on pale fills.
- Deep cobalt `#052261` — secondary panel and placeholder fill behind pale linework.
- Cool grey `#9ca3af` — muted secondary text only, used sparingly.

Type character: headlines are a light-weight grotesque sans-serif, very large, tight leading around 0.9 to 1.0, stacked in two to four short lines, sentence case with the occasional emphasised word in bold. Body copy is the same grotesque family at regular weight, small, leading about 1.2. Labels, tallies, navigation and controls are a monospace face, uppercase, roughly 11–12 px, with wide letter tracking. Chapter labels and district tallies use the mono face; the wordmark is built from geometric letterforms rather than set type.

## §2 Introductory loader

A fixed full-viewport overlay on the near-black navy ground. At its centre, a geometric letter-mark assembled from rectangular cells, drawn strokes and one triangle forms the fictional initials; beside or beneath it, a percentage counter climbs from 0% toward 100%, with small mono captions reading "Loading content", then "100% Loaded" and "Ready to Explore". The mark's cells scale and its strokes draw as specified in §8A. When loading completes — or on any click or key press — the overlay leaves and the first chapter is revealed. The loader is decorative: it must never block reading, and it is absent entirely under reduced motion or with scripting disabled.

## §3 Fixed header

A fixed header row over the stage: geometric wordmark at the left; at the right, mono uppercase links About, Projects, Careers, Contact and News, then Login and Menu buttons. On narrow screens the link row collapses so that Login and Menu remain. Menu opens a simple full-screen overlay listing the same five links plus the contact address; choosing a link or pressing Escape closes it. The overlay's open and close timing is not recorded, so it appears and disappears without invented animation. Header items change colour on hover using the measured interface transition in §8A.

## §4 Chapter stage

The stage fills the viewport below the header. Exactly one chapter is visible at a time. Each chapter has: a small mono uppercase label; a huge stacked headline; one short paragraph in a narrow column; and, where listed, one underlined mono call to action. Behind the type sits a full-bleed labelled placeholder panel (aerial or architectural photograph) veiled in near-black navy at high opacity so the pale type stays legible, with thin periwinkle hairlines and small square markers suggesting a drawing grid. The six chapters, with fictional copy:

1. Vision — "We build / the future / of city living". Paragraph: "For over forty years, Northmere Estates has shaped fictional neighbourhoods of homes, workplaces and technology parks, from first sketch to finished street." Call to action: "Explore our projects".
2. Invention — "We lead / the way in / development". Paragraph: "We look at a site through a different lens: instead of seeing what is, we see what could be, and each day we seek better ways to design, build and gather communities." Call to action: "Work with us".
3. Partnership — "We work / with a network / of experts". Paragraph: "We are not only developers. We are inventors, architects, engineers, designers, planners, safety specialists and artists, all coming together to shape the future with you."
4. Craft — "To build what / others / can / only imagine". Paragraph: "We work with specialists from all over the world, because there is always something to learn. We aim higher, dream bigger and create better. Always." Call to action: "Discover our vision".
5. Purpose — "Shape / the land / with purpose". Paragraph: "In a changing world of limited resources, building well is not enough; we build with vision, intention and purpose. We build to last."
6. Legacy — "And define / tomorrow's landscape". Paragraph: "Join us as we continue to shape tomorrow, creating enduring communities, lasting experiences and places of exceptional value." Call to action: "Explore our projects".

Chapter changes are driven by the Prev. and Next controls and by keyboard arrows; whether chapters also auto-advance or respond to scroll and swipe is not recorded, so do not add auto-advance, and keep any swipe support instant and unanimated. The transition between chapters is not recorded — swap chapters without inventing a slide or fade duration. A row of thin progress bars, one per chapter, shows position; the active bar's fill grows in width as measured in §8A.

## §5 District tally

A quiet mono tally, placed along one edge of the stage, listing fictional districts with two-digit counts: "09 PROJECTS — Northmere Central", "12 PROJECTS — Old Harbour", "18 PROJECTS — Western Fringe", "06 PROJECTS — Lakeside". Counts use tabular numerals. The tally is informational only; its items may be links to the projects anchor, with the measured hover colour transition.

## §6 Footer controls

Along the bottom edge: a Sound Off toggle at the left (it toggles its label between Sound Off and Sound On but plays nothing in this build), Prev. and Next controls for the chapters, and a Chat with us text link pointing to the .example contact address. All are mono uppercase, small, pale on dark, with hairline separators. On desktop a small fixed pointer follower — a pale square outline that trails the cursor — fades in and out as measured in §8A; it is hidden on touch devices and under reduced motion, and it never intercepts clicks.

## §8A Motion Table

Timings below are rendered-capture values first, then measured stylesheet values. Anything not listed is not recorded.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Introduction plays | Letter-mark rectangular cells | Scale from collapsed to full cell | 1000 ms | 0 ms or 67 ms | cubic-bezier(0.2, 0, 0, 1) in stylesheet; rendered as linear |
| Introduction plays | Letter-mark strokes | Stroke draw-on | 1000 ms | 0 ms or 67 ms | cubic-bezier(0.2, 0, 0, 1) in stylesheet; rendered as linear |
| Introduction plays | Letter-mark triangle | Grow into place | 1000 ms | 67 ms | cubic-bezier(0.2, 0, 0, 1) in stylesheet; rendered as linear |
| Introduction plays | Letter-mark letter group | Appear | 0 ms | 0 ms | linear |
| Pointer moves (desktop) | Fixed pointer follower | Opacity fade | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Chapter position changes (mobile capture) | Full-stage overlay linework | Opacity change | 100 ms | 0 ms | ease |
| Chapter position changes | Progress bar fills | Width growth | 1000 ms | 0 ms | cubic-bezier(0, 0, 0.2, 1) |
| Hover / state change | Links and buttons | Colour and background-colour change | 300 ms | 0 ms | not recorded |
| Hover / state change | Small interface elements | Opacity change | 330 ms | 0 ms | linear |
| Hover / state change | Default interface transition | Measured stylesheet value | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Prev. / Next / arrows | Chapter swap | One chapter replaces another | not recorded | not recorded | not recorded |
| Menu button | Menu overlay | Open and close | not recorded | not recorded | not recorded |
| Sound toggle | Toggle label | Label swap | not recorded | not recorded | not recorded |

## Responsive

Verified at two viewports only: 1440×900 desktop and 390×844 mobile. At desktop size the header shows the full link row, the tally sits along the stage edge, headlines stack in short lines at very large size, and the pointer follower is present. At mobile size the header keeps the wordmark, Login and Menu; headlines remain stacked and large relative to the width; the tally and footer controls compress into the bottom edge; and the progress bars remain visible. Behaviour at intermediate widths was not verified — interpolate sensibly with fluid type and the same single-chapter stage, and do not claim a specific breakpoint behaviour beyond collapsing the header links before they collide. The stage must never scroll horizontally at either verified size.

## What does not exist

- No scrolling article, project listing grid, project detail pages, search, filters or map.
- No prices, floor plans, enquiry forms, booking flow or account area beyond the inert Login label.
- No consent or cookie banner, popup, newsletter prompt, award badge or chat widget.
- No embedded photographs, video, audio, maps or external fonts — labelled placeholder panels only.
- No auto-advancing slideshow timing, parallax, scroll-jacking or invented chapter transition.
- No real company, city, district, project or person anywhere in the build.

## Build

Build one self-contained page with inline styles and script, no external requests. Structure: loader overlay; fixed header; menu overlay; main stage holding six chapter articles (only one visible, the rest hidden from assistive technology as well as sight); district tally; footer controls; progress bars; desktop pointer follower. Chapters are real headings in document order so the page reads sensibly with scripting disabled, in which case all six chapters stack vertically and the loader and follower are absent. Prev. and Next wrap around from last to first and first to last. Arrow keys move between chapters when focus is not in a form field. Every control is a real button or link with a visible focus outline in pale periwinkle. Placeholder panels are cobalt-filled boxes with periwinkle hairline borders and a centred mono label.

## Verify

- Loader completes or dismisses on click/key, never traps, and is absent with scripting disabled or reduced motion.
- Letter-mark cells, strokes and triangle run at 1000 ms with only 0 ms or 67 ms delays; pointer follower fades at 500 ms on desktop only; progress fills grow at 1000 ms; no other animation durations appear anywhere.
- Exactly one chapter visible at a time; Prev./Next and arrow keys cycle through all six and wrap; progress bars match position.
- Palette contains only the four measured hex values; no proprietary font is named or loaded; all links are anchors or .example addresses.
- At 1440×900 and 390×844 there is no horizontal scroll, header controls remain reachable, and the tally counts read 09, 12, 18 and 06.
- No consent banner, popup, chat widget, embedded media or real-world name appears anywhere.
