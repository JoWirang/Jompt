---
title: Maren Vale — A Quiet Index of Work and Writing
sourceUrl: https://joshpuckett.me
siteType: Portfolio
author: tole
tags: personal-portfolio, text-first, project-index, writing-list, scroll-tunnel
---

# Maren Vale — A Quiet Index of Work and Writing

## Role

You are a front-end developer building a single-page personal portfolio for a fictional designer, Maren Vale. The page is an exercise in restraint: one narrow centred column of text, a short biography written as flowing paragraphs with inline links, a list of fourteen projects, a list of three essays, and then — far below, after an enormous scroll — a full-screen canvas tunnel the visitor flies through by continuing to scroll. Everything above the tunnel is typography; there is no hero image, no navigation bar, no card grid, and no footer menu.

In live order the page contains: a handle heading that links outward; a short hairline rule; three biography paragraphs, the third of which is interactive (hovering one of three role words mutes and blurs everything around it); a "Projects" heading with hairline rule and fourteen full-width link rows, the first carrying a small floating preview stack at its right edge; a "Writing" heading with hairline rule and three link rows; and finally the tunnel section, a sticky full-viewport canvas stage inside a scroll region roughly seventeen thousand pixels tall beyond one viewport height. All names, companies, projects, and essays in this prompt are invented and must be used exactly as written. Outbound links point to fictional addresses under the `.example` domain only.

## Goal

One self-contained page that reads like a well-set letter and ends like a fairground ride. The reading portion is near-monochrome: an off-white ground, near-black ink, mid-grey secondary text, and colour appearing only when a biography link is hovered, when it takes on that company's own hue. Rows respond to hover with a soft grey wash and rounded corners. The tunnel at the end inverts the mood completely — a dark, deep, image-tiled tube the scroll position flies through and back out of. Motion in the reading portion is small and quick (150 ms colour and opacity transitions, a 250 ms blur-and-fade for the role interaction, spring-like 300 ms and 700 ms movements in the floating preview stack); the tunnel's motion is scroll-driven and continuous. Load nothing external, play no audio, and add no consent banner, popup, or loader of any kind.

## Rules

- Use only the fictional person, companies, projects, essays, and copy written in this prompt. Never substitute real people, real companies, or real products anywhere, and keep every outbound link on a `.example` address.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. The per-company hover hues in the biography are the one exception: give each inline company link its own single saturated hover colour via a custom property, chosen freely, used for text colour on hover only.
- Type is described by character only. Do not name or load any proprietary font; use a friendly humanist sans stack for the whole reading column.
- Motion must follow §8A. Timings there come from rendered capture and measured stylesheet values; anything not listed is not recorded and must rest settled — no invented reveals, parallax, or page transitions in the reading portion.
- The tunnel is a labelled placeholder experience: build it with canvas or CSS 3D using labelled placeholder tiles, never real photography, video, or logos.
- Respect `prefers-reduced-motion` and `prefers-color-scheme: dark` as described in §1 and Responsive.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only: ground `#fafafa`, ink `#0a0a0a`, secondary text `#525252`, muted text `#737373`, hairline rule `#d4d4d4`, row hover wash `#f5f5f5`, and dark-mode surface `#262626`. In dark colour scheme the ground and ink swap (ground `#0a0a0a`, ink `#fafafa`), secondary text lightens to a pale grey, and the row hover wash becomes `#262626` at half strength. The tunnel stage keeps the page ground behind its canvas; its tiles and rim light are rendered artwork, not palette colours, and are built from the placeholder tiles described in §5.

Type: one friendly humanist sans throughout the reading column, regular weight around 420 for body text, semibold 600 for the handle heading and the two section headings, both set at 24 px. Body copy is default size with relaxed line height (1.625). Project and essay titles are medium weight; their one-line descriptions sit directly beneath in secondary grey. No display face, no serif, no monospace in the reading portion. Links in the biography are ink-coloured with no underline at rest.

Layout constants: the column is centred, maximum width 740 px, full viewport height minimum, padded 48 px on all sides on small screens and 96 px at medium widths and up. Hairline rules are 48 px wide, 1 px tall, fully rounded ends, with 24 px vertical margin. Sections begin 72 px below the previous block. Link rows bleed 16 px beyond the text column on both sides so their hover wash extends past the text edge; project rows have 14 px vertical and 16 px horizontal padding, essay rows 12 px vertical, all with 12 px corner radius.

## §2 Header and biography

The header opens with the handle `@marenvale` as the page's single top-level heading, semibold at 24 px, linking to `https://social.example/marenvale`. On hover the whole handle fades to 60 percent opacity. A hairline rule follows.

Three biography paragraphs in secondary grey with relaxed leading, each separated by 24 px. Inline company names are ink-coloured links. Fictional copy, used verbatim in structure:

Paragraph one: "Co-founder of Lumenfield, a design practice partnering with select early-stage founders, and Glyphworks, a tool for creating visual languages. Previously, I co-founded Northstudy, an apprenticeship based studio that helped over a hundred designers kickstart their careers in technology."

Paragraph two: "Before that, I led teams at Harborbank, Paperstack, and Couponry."

Paragraph three is the interactive one: "I've been fortunate to collaborate as a designer, advisor, and investor across companies including Vectorbase, Checkmark, Club Lane, Equalis, Framely, Modula, Rendery, Skyway Nine, Sydepath, Tialia, Truepath, Vantico, Virely, and many more." The three role words — designer, advisor, investor — are plain spans, not links. Each company link carries its own hover hue; at rest every link is plain ink.

Role interaction: hovering a role word activates the paragraph. The filler text, the other two role words, and every company link not associated with the hovered role fade to muted grey at 50 percent opacity with a 2 px blur. The hovered role word and its associated company links stay full ink, and those links still take their company hue on direct hover. Moving the pointer away restores everything. Colour changes run 150 ms; the blur, opacity, and filler colour settle over 250 ms ease-out. Which companies belong to which role is the builder's choice, but each role must highlight a distinct subset and at least one company must remain unhighlighted under every role.

## §3 Projects index

A "Projects" heading (semibold, 24 px), hairline rule, then fourteen link rows in one column with no gaps and no dividers. Each row: a medium-weight title on its own line, a one-line secondary-grey description beneath, the whole row a single link with rounded corners and a soft grey hover wash. The first row additionally carries a floating preview stack at its right edge: a small cluster of overlapping labelled placeholder tiles (about 112 px wide, 156 px at small widths and up, 78 px tall) that tilts and shifts as the pointer moves across the row, with a soft drop shadow. The remaining thirteen rows are text only.

Fictional entries, in order: "Interface Atelier — A working library for those committed to designing with uncommon care."; "Alto — Your friendly neighbourhood font."; "Atlas Type Founders Co. — A fully interactive recreation of an 1896 collective specimen book."; "Middle Vale — A highly detailed and accurate map of an invented valley."; "Autumn Lamp — A limited drop of one-of-one lamps, each sculpted by you."; "Letters of Longing — An archive of love letters, gathered in hopes of bringing the practice back."; "Dialbox — A floating control panel for real-time parameter tweaking."; "Pica — Better font management for desktop systems."; "Locale — Preview every locally available font family directly in the browser."; "Pasito — A tiny, fully themeable, dependency-free fluid stepper component."; "Bloom — A pull-down menu for the web, inspired by mobile systems."; "Miss My Counter — A retro background ambience synthesiser."; "Design Strategies — A deck of strategies to help you get unblocked."; "FONT 31756 — A hidden icon font found inside an old desktop system." Each row links to a `.example` address or a same-page fragment; no row opens a dialog, and there are no thumbnails, tags, dates, or arrow icons in the list.

## §4 Writing index

A "Writing" heading, hairline rule, then three link rows in the same style as §3 with slightly tighter vertical padding and a 4 px gap between rows. Fictional entries: "Seamless Backgrounds on Mobile Browsers — Making your websites not suck."; "On Being an Elder — Responsibilities of those who have been around."; "Melt Effect — Melting any element with a single vector filter." No dates, reading times, excerpts beyond the one line, or subscribe form anywhere.

## §5 The tunnel footer

After the writing list, with no heading, label, or invitation text visible in the reading column, the page continues into a scroll region whose height is one viewport plus roughly 17,000 px. Inside it, a stage exactly one viewport tall sticks to the top of the screen and holds a full-bleed canvas. Scrolling through the region flies the camera into a deep cylindrical tunnel whose walls are tiled with small rectangular placeholder tiles in columns and rows, narrowing to a throat, then back out again as scrolling continues; sideways scroll or drag spins the tunnel, and a single round placeholder object near the centre can be squished or spun by pointer. A thin fixed light band at the top edge of the viewport glows as the camera passes the tunnel mouth, flipping direction between entering and leaving. Horizontal page overflow is clipped throughout. The exact tile artwork, camera path, and physics are not recorded beyond this behaviour; build a convincing scroll-driven tunnel from labelled placeholder tiles (for example "Tile A1", "Tile B2") with no real imagery, text, or logos on the tiles. Keyboard and touch scrolling must drive the same flight, and the reading column above must remain fully usable without ever entering the tunnel.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Hover on/off | Handle heading link | Opacity to 60 percent and back | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Hover on/off | Biography company link | Text colour to that company's hue and back | 150 ms | ease | Rendered capture |
| Hover on/off | Project and essay rows | Background wash in and out | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) | Rendered capture |
| Pointer move across first project row | Floating preview stack container | Spring-like settle of the whole stack | 700 ms | Spring curve with slight overshoot (sampled easing, peak about 1.025) | Rendered capture |
| Pointer move across first project row | Individual preview tiles | Spring-like repositioning of each tile | 300 ms | Smooth sampled ease-out curve, no overshoot | Rendered capture |
| Hover a role word | Filler text, other roles, unassociated links | Colour to muted, opacity to 50 percent, blur to 2 px | 250 ms | ease-out | Measured stylesheet |
| Hover a role word | Role word and associated links | Colour held at full ink | 150 ms | ease | Measured stylesheet |
| Scroll through tunnel region | Tunnel camera | Fly in, through the throat, and back out; sideways input spins | not recorded | not recorded | Live behaviour, scroll-driven |
| Entering/leaving tunnel mouth | Fixed top light band | Glow band fades and flips gradient direction | not recorded | not recorded | Measured stylesheet (static states only) |
| Page load | Whole reading column | No entrance animation observed | not recorded | not recorded | Rendered capture (none fired) |

Zero-duration bookkeeping animations fired by the preview stack are excluded from this table as non-visual. No loader, spinner, popup, or consent element exists on the page, and none was observed.

## Responsive

Desktop capture was completed at 1440 by 900; the mobile capture pass did not complete, so narrow-screen behaviour below is taken from measured stylesheet rules and markup classes, not from a rendered mobile pass, and is labelled accordingly. The column is fluid up to 740 px with 48 px padding, rising to 96 px padding at medium widths (768 px and up). The floating preview stack widens from 112 px to 156 px at small widths (640 px and up). Biography, project, and writing rows are single-column at every width; nothing reflows into a grid. Hover effects have no touch equivalent recorded; rows remain plain links on touch. The tunnel stage is one viewport tall at any size, and its scroll region keeps the same approximate extra height. Dark colour scheme follows the system setting with no manual toggle. Under `prefers-reduced-motion`, decorative looping effects are removed and transitions are suppressed where the stylesheet declares it; the tunnel flight itself under reduced motion is not recorded, so provide a static tunnel frame with normal scrolling in that case.

## What does not exist

No navigation bar, menu, logo, avatar, portrait, or hero image. No about page, contact form, email link, newsletter signup, social icon row, or footer text. No search, filtering, tags, dates, or pagination in either index. No cards, borders, shadows, or dividers in the reading column beyond the three hairline rules and the preview stack's drop shadow. No cookie banner, consent dialog, popup, loader, spinner, toast, or dialog anywhere. No audio, no autoplaying video in the reading portion, and no text inside the tunnel.

## Build

Build one self-contained page with inline styles and scripts, no external assets, fonts, or libraries required beyond generic system stacks. Structure: a centred main column (header with handle, rule, three biography paragraphs; projects section; writing section) followed by the tunnel section with its sticky canvas stage and fixed light band. Implement the role interaction with hover state on the third paragraph, the preview stack with pointer-tracked spring transforms matching §8A durations, and the tunnel with canvas or CSS 3D driven by scroll progress through its tall region. Keep every fictional name and line of copy exactly as written above, every link on `.example`, and the palette to the seven measured values plus per-company hover hues.

## Verify

Check at desktop size: column centred at 740 px maximum; handle fades on hover in 150 ms; each biography link takes its own hue on hover in 150 ms; hovering each role word blurs and mutes the rest of the paragraph over 250 ms while its companies stay sharp; all fourteen project rows and three essay rows wash grey on hover in 150 ms with the wash bleeding past the text edge; the first row's preview stack settles in about 700 ms with tiles following in about 300 ms; scrolling past the writing list enters the sticky tunnel and flies through and back out over the long scroll region with no horizontal scrollbar. Check dark scheme swaps ground and ink, reduced motion removes decorative loops, and no banner, popup, loader, or real-world name appears anywhere on the page. Known limitation: mobile rendered capture did not complete, so verify narrow widths against the Responsive section rather than treating them as capture-confirmed.
