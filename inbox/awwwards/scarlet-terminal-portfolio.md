---
title: Scarlet Terminal — Mara Voss, Creative Director
sourceUrl: https://alaa.works/
siteType: Portfolio
author: tole
tags: portfolio, creative-director, terminal, red-accent, case-studies
---

# Scarlet Terminal — Mara Voss, Creative Director

## Role

You are a front-end developer building a single-page portfolio for a fictional creative director. Treat this specification as the complete brief: every name, client, project, award, and line of copy below is invented for the build, and all imagery is replaced by labelled placeholder boxes.

## Goal

Build a viewport-locked, chapter-based portfolio that feels like a playful operating system crossed with a terminal window. The visitor does not scroll a long document; instead, six chapters — Intro, About, Work, Talks, Recognition, and Offline — swap in place inside one full-height stage, with a persistent chapter navigation, oversized display type, a signal-red accent, and case-study rows that expand like file layers. The tone is confident, dry, and precise: short declarative sentences, monospace-flavoured micro-labels, and numbers used as decoration.

## Rules

- One page, six chapters, no routing library required; chapter switching is state, not navigation to separate documents.
- Every person, studio, client, project, and award named below is fictional. Do not substitute real brands, real people, or real award bodies.
- All media are labelled placeholder boxes with a visible caption such as `[Placeholder: case hero image]`. Never hotlink external imagery.
- Contact links use `.example` addresses only, for example `hello@maravoss.example`.
- No cookie banner, no consent dialog, no newsletter popup, no chat widget.
- Respect `prefers-reduced-motion`: chapter swaps become instant cuts and looping gradient movement stops.
- Keyboard users can reach every chapter button and case row, with a visible focus ring in the accent colour.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Signal red `#D42E20` — accent, active chapter dot, focus rings, hover states, selection colour.
- Near-black `#121212` — primary text and dark chapter backgrounds.
- Light grey `#F2F2F2` — light chapter background and panel fills.
- Paper `#FEFEFB` — card and window surfaces on light chapters.
- White `#fff` — text on dark and red surfaces.
- Mid grey `#A8A8A8` — secondary text, hairlines, inactive labels.
- Soft black `#262625` — raised panels on dark chapters.

Typography has three voices, described by character only. Body and interface text use a clean neutral grotesque sans at 16–18px with tight line-height. Display headlines use a quirky old-style display face with uneven, editorial character, sized fluidly between roughly 24px and 54px, often uppercase or tightly tracked. Micro-labels, counters, and terminal lines use a tiny pixel/bitmap-flavoured face at about 11px, uppercase, letterspaced. Corner radii are small and consistent: 8px on cards and windows, 16px on large media panels, and fully pill-shaped (999px) chapter buttons and tags.

## §2 Terminal greeting and chapter navigation

The page opens with a brief terminal-style greeting panel on the light-grey background: a small prompt line, a `Hello...` line, a fictional shell prompt such as `mara@portfolio %`, and a loading counter that runs from 0 to 100 beside a dashed progress track. It is a visual motif, not a gate — the Intro chapter is usable immediately behind/after it, and the greeting never blocks keyboard access. A fixed top bar holds the wordmark `MARA VOSS®` on the left and six pill chapter buttons — Intro, About, Work, Talks, Recognition, Offline — each followed by a small dot; the active chapter's dot and label turn signal red. On narrow screens the chapter list collapses behind a menu toggle button that opens a full-height panel of large chapter rows.

## §3 Intro chapter

The Intro is a stage of overlapping window-like panels on near-black. The largest window carries the display headline in three stacked lines: `Creative Director`, `Brand ™ & Product`, `Creative Coding`. Smaller offset windows hold a portrait placeholder box labelled `[Placeholder: portrait]`, a status chip reading `Available for select projects`, a location line `Based in a canal city, working worldwide`, and a red window with a large counter such as `100+` over the caption `industry awards (fictional)`. Windows have 8px radii, thin mid-grey hairline borders, and a tiny title bar with three dots. A `Scroll to about` button with a downward arrow sits at the bottom edge and advances to the About chapter.

## §4 About chapter

About is a light chapter: a huge display heading `I prototype ideas rather than describe them.` followed by two columns of 18px body copy. Invented copy: Mara leads brand and product work across healthcare, banking, and retail; founded the fictional studio Northlight Nine and spent ten years building it into an award-winning digital practice; judges design competitions; and judges what comes back, from a team or from a model. A row of three stat blocks closes the chapter: `10 years` running a studio, `6 chapters` on this page, `0 templates` used. A portrait placeholder box with caption sits beside the text on desktop and stacks above it on mobile.

## §5 Work chapter — layered case list

Work is the centrepiece: a stack of ten case rows styled like file layers in a design tool. Each row shows a small square icon placeholder, a display-face project name, a one-line summary, a year, and a category tag. Rows sit on paper surfaces with 8px radii and hairline borders; hovering or focusing a row lifts it, turns its name signal red, and reveals a thumbnail placeholder panel on the right. Clicking a row expands it in place to show a paragraph and three labelled media placeholders. Fictional cases, in order:

1. `Harbour Health` — branding, product strategy, and a white-label design system for a weight-care programme; concept to launch in six months.
2. `Canal Bank` — a first digital bank for an island nation: identity, mobile and web banking, design system.
3. `Velvet Retail` — flagship online store rebuilt for web and app; invented result, +40% mobile conversion.
4. `Paper Fur Project` — a cruelty-free digital collection whose proceeds fund animal welfare; brand, 3D, and web.
5. `Studio Launch` — a launch site where a logo becomes an explorable 3D world.
6. `Run Campaign` — an interactive, shoppable video for a summer sportswear line; sold out in two days.
7. `Home Appliances Flagship` — a brand site rebuilt as a digital store; invented result, 1.5× like-for-like sales.
8. `Generative Artwork` — a non-linear web artwork mixing film, 3D worlds, and machine learning for a fashion week.
9. `Heritage Bank Refresh` — five brand values turned into shapes, type, motion, and a live brand playbook.
10. `Coffee Subscription` — naming, brand, app, and website; now in 700+ fictional locations.

A `See all work` text button under the stack is decorative in this replica.

## §6 Talks chapter

Talks is a dark chapter listing speaking engagements as terminal rows: year, event name in display type, city, and a one-line topic. Four invented rows are enough, for example a 2025 keynote on `Prototyping with models`, a 2024 panel on `Brand systems that ship`, a 2023 workshop `Design direction for product teams`, and a 2022 talk `The portfolio as an operating system`. A red pill button `Book a speaker` links to `speaking@maravoss.example`.

## §7 Recognition chapter

Recognition presents awards as a grid of window panels, each with a badge placeholder box, a fictional award name such as `Pixel Laurel`, `Interface Medal`, or `Studio of the Year (fictional)`, a count, and a year range. A large red counter window repeats the `100+` motif. Below the grid, a single line notes jury service in generic terms: `Jury member for international design competitions since 2020.` No real award body is named anywhere.

## §8 Offline chapter and footer

The final chapter is a quiet sign-off on near-black: display text `Thanks for scrolling.`, a short line inviting contact, and a large red email link `hello@maravoss.example`. Under it, a footer row holds the wordmark, `© 2026 Mara Voss (fictional)`, a `Back to intro` button, and two text links labelled `LinkedIn` and `GitHub` pointing at `https://social.example/mara-voss`. The chapter name `Offline` is part of the joke: it is the contact page, styled like a machine powering down, with the pixel micro-label `connection closed` in mid grey.

## §8A Motion Table

Rendered evidence first, then measured stylesheet values; anything not observed is marked not recorded rather than estimated.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Chapter swap | Chapter panels and window layers | Transform slide/settle into place | 600ms | cubic-bezier(0.87, 0, 0.13, 1) |
| Chapter swap | Display lines and distorting spans | Transform rise with long settle | 900ms | cubic-bezier(0.25, 1, 0.5, 1) |
| Chapter swap | Same display lines | Opacity fade in | 400ms | ease |
| Hover / focus | Chapter buttons, case rows | Background and colour change | 200ms | ease |
| Hover | Case row thumbnail panel | Transform and opacity reveal | 250ms | ease / ease-out |
| Menu open (mobile) | Chapter panel | Visibility toggle with fade | 300ms | ease |
| Ambient | Gradient wash pseudo-elements | Background-position drift, looping | 2000ms and 20000ms loops | linear |
| Ambient (stylesheet) | Gradient wash variants | Background-position drift, looping | 4000ms and 8000ms loops | linear |
| Intro entrance (stylesheet) | Sliding panel | Translate from 70px with a held pause, then settle | 1600ms | cubic-bezier(0.85, 0, 0.15, 1) |
| Scroll-driven 3D | Intro windows | Parallax depth movement | not recorded | not recorded |
| Case expansion | Expanded row body | Height/opacity reveal | not recorded | not recorded |

Loader and greeting-counter animation are excluded from the genuine motion evidence above; they are a visual motif only. Reduced-motion users get instant chapter cuts with no looping gradient.

## Responsive

Two measured breakpoints govern the layout: at 820px and below, multi-column chapters stack, the chapter navigation collapses behind the menu toggle, display type steps down to its fluid minimum, and case-row thumbnail panels move below the row text instead of floating right. At 700px and below, window panels in the Intro stop overlapping and become a single vertical stack, stat blocks wrap two per row, and the footer row wraps. Touch targets for chapter buttons and case rows stay at least 44px tall. The stage remains one viewport tall at every size; chapters never create a long scrolling document, though an expanded case row may scroll internally on short screens.

## What does not exist

There is no blog, no pricing page, no shop or checkout, no login, no search, no comment system, no newsletter form, and no cookie or consent banner. Case rows expand in place; there are no separate case-study pages in this replica. No real client logos, award badges, photographs, or videos are included — every visual is a labelled placeholder box.

## Build

Build a single self-contained page with semantic landmarks: a header with the chapter navigation as real buttons, a main stage with six section chapters (only the active one visible, others `hidden`), and a footer inside the Offline chapter. Use CSS custom properties for the seven palette values, fluid `clamp()` display sizes between 24px and 54px, 8px/16px radii, and pill buttons. Implement chapter switching in a small script that toggles the active chapter, updates `aria-current` on the nav, moves focus to the chapter heading, and supports left/right arrow keys between chapters. Case rows are buttons that toggle an expanded region with `aria-expanded`. The gradient wash is a pseudo-element with a slow linear background-position loop. Keep all copy fictional and all links on `.example` addresses.

## Verify

Check that: all six chapters are reachable by mouse, touch, and keyboard; the active chapter dot is signal red and only one chapter is visible at a time; each of the ten case rows expands and collapses; the layout holds at 1440×900, 820px, 700px, and 390×844 with no horizontal scroll; chapter swaps use the 600ms/900ms/400ms timings from the motion table; reduced-motion mode removes loops and long transitions; every image area is a labelled placeholder; and no real brand, person, award body, or non-`.example` contact address appears anywhere in the page.
