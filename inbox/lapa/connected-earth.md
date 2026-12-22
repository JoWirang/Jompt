---
title: Sonara Atlas — The World, Recorded by Ear
sourceUrl: https://www.connected.earth/
siteType: Art, Culture & Media
author: agot
tags: field recording archive, sound map, globe hero, audio player dock, editorial index
---

# Sonara Atlas — The World, Recorded by Ear

## Role

You are a senior front-end engineer and motion designer building a single-page home for a fictional participatory sound archive: strangers around the world contribute short field recordings — rain on a roof, a night train, a market at dawn — and visitors explore them on a globe, in an editorial index, and through two radio modes that never play the same sequence twice. You care about exact measured motion values, honest labelling of evidence, oversized quiet typography on a pale ground, and an interface that feels like a printed atlas crossed with a broadcast console. Nothing on the page should feel like a social network: no profiles, no follower counts, no vanity metrics.

## Goal

Build one self-contained page recreating the reference structure and behaviour: a slim top bar with the archive name, a two-line belief statement, and three text actions; a full-viewport hero where a dotted globe is ringed by small playable recording cards and one enormous two-word headline; an explore statement with a live-count strip; a tonight feature line with one word washed in a slowly panning gradient; a filterable numbered index of thirty recordings; a giant two-word footer display with the same gradient wash; a manifesto section in four short chapters; and a fixed bottom broadcast dock with play, mode tabs, a record action, and a chain builder. All copy, names, places, counts, and links are invented for the fictional brand in the title. Every photograph, map, waveform, and avatar appears as a labelled placeholder box; audio is simulated with timers and animated level bars, never with real sound files.

## Rules

- Invent every word of visible copy. Do not reuse any real brand name, archive name, slogan, recording title, place pairing, statistic, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every photograph, globe texture, waveform, logo mark, and icon. A placeholder states what belongs there, for example a dotted globe placeholder, and keeps the aspect ratio, radius, and border treatment specified below.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence, for example a hello address at the example domain followed by more words. Write amounts and counts in words or plain numerals with no currency symbol and no currency code anywhere.
- Motion values in section 8A are measured, not decorative guesses. Implement durations in milliseconds, delays, and easing curves as written. Rows labelled CSS-measured or JS-measured were read from served code rather than triggered in a rendered session, so implement them faithfully without inventing extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML, CSS, and JavaScript plus rendered capture sessions that loaded the page at desktop and phone sizes, scrolled it, hovered its controls, and recorded the animations the browser actually started. There was no freehand live browsing session. The entrance choreography, the ring of hero cards, the gradient pans, and the dock transitions were recorded rendered; the record dialog, the chain arranger, and the about overlay are described from code and labelled accordingly. One capture run returned an empty shell because the archive data had not arrived, so treat every count and title below as illustrative structure, not as a live catalogue.
- Reduced motion is a first-class requirement. Every animated row in section 8A names its reduced-motion fallback, and the global rule in the Responsive section applies on top of each row.
- Keep the page self-contained: one HTML document, inline or bundled styles and scripts, no external asset files, no tracking, no analytics, and no network calls at runtime. Fonts may be loaded from a public font service or substituted with the free alternatives named in section 1.
- Audio honesty is part of the design. Play buttons toggle a simulated playing state with a progress bar and elapsed timer; they never request microphone access, never upload anything, and the record action opens an invented dialog that explains the fictional flow in words only.

# Replica Specification

## §1 Palette and type

The page sits on a pale warm grey ground with near-black ink, one burnt-orange record accent, and a family of muted landscape tones used inside the recording cards. Use these exact values:

- Paper ground: #EEEEEE, the page background behind every section.
- Pale card wash: #F4F1EC, raised panels, the dock surface, and placeholder grounds.
- Ink: #1A1A1A, the giant headline and primary text.
- Warm ink: #1C1917, body copy and index rows.
- Soft ink: #1E1E1E, the manifesto chapters and feature line.
- Stone line: #C8C3BC and #C9C3BB, hairline dividers, card borders, and the dotted globe points at rest.
- Mid grey: #D9D9D9 and #DEDDDE, disabled controls and skeleton placeholders.
- Record orange: #C85A2A, the record dot, the live indicator, and the single warm accent; use it sparingly, never for body text.
- Landscape tones for card placeholders: moss #524F32, pine #325233, fern #425232, bark #524832, sage wash #C8D5BB, slate blue #2A4754 and #2C4852, deep forest #2B3A2B and #2D3D2A, dusk blue #2E4651, and warm charcoal #3A3432. Each recording card takes one tone as its ground with white or ink text chosen for contrast.
- Gradient wash for the feature word and footer display: a wide multi-stop gradient built from the landscape tones above, clipped to the text, sized at two hundred percent width so the pan in section 8A has room to travel.

Typography pairs a humanist grotesque for display and body with a mono for labels, counts, and durations. Free alternatives with the same feel are Inter or Public Sans for the grotesque and IBM Plex Mono or Space Mono for the mono. The hero headline is enormous and quiet: about 263px at a 1920px viewport, weight 400 to 500, line height near 0.95, letter spacing slightly negative, set as two words on one line that scales fluidly with viewport width using a clamp. The footer display is about 220px on desktop, split across two stacked words. The tonight feature line is about 80px, weight 400, line height 1.1, with one gradient-washed word inside it. Section statements are about 28px, weight 400, line height 1.35, capped near forty characters per line. Manifesto chapter headings are about 32px with 32px body copy at line height 1.4. Index rows use 15px to 17px mono for the number, title, place, category, and duration, uppercase with widened tracking for titles. Eyebrows and dock labels are 11px to 12px mono, uppercase, letter spacing about 0.12em. Antialiased font smoothing is applied globally.

Spacing is editorial and wide. The side gutter is 32px on desktop and 20px on mobile. Sections breathe with 120px to 180px of vertical padding on desktop and 64px to 96px on mobile. Corners split by role: recording cards and hero tiles use a 16px radius, panels and the dock use 12px to 20px, pills and filter chips are fully round, and index rows are square with hairline rules between them. Depth comes from tone changes and hairlines rather than shadows; the dock and dialogs carry one soft shadow each. The dotted globe is drawn with points on a sphere projection, not an image: latitude and longitude dots in stone line, with brighter dots where recordings live.

## §2 Top bar

A slim bar sits at the top of the hero, full width, transparent over the paper ground. The left side carries the fictional archive name in 15px grotesque, weight 500. Beside it, two short belief lines stack in 13px text: a first line about language dividing people and a second line about sound joining them, invented in that spirit. The right side carries three plain text actions stacked or in a row depending on width: About, Record, and Chain, each 14px, weight 500, with a colour transition on hover specified in section 8A. About opens the manifesto overlay described in section 9, Record opens the record dialog, and Chain scrolls to the chain builder in the dock. On mobile the belief lines move below the name and the three actions become a single row of pills.

## §3 Globe hero

The hero fills the first viewport. At its centre sits the dotted globe placeholder, roughly 720px across on desktop, slowly rotating so its bright recording dots drift across the disc; rotation is a continuous transform driven by script, and pausing it is part of the reduced-motion fallback. Around the globe, a ring of about sixteen small recording cards is arranged in an ellipse, each card 120px to 160px wide with a 16px radius, one landscape tone as its ground, a country label in 10px mono uppercase, and a round play button that fades in on hover or focus. Cards enter with the springy transform transition in section 8A, staggered in 45ms steps, and their opacity and filter settle over 200ms. The giant two-word headline overlaps the lower third of the globe, ink on paper, with a mono eyebrow above it naming the fictional archive and a field-recording strapline, and an Explore pill below it that scrolls to the index. Country labels around the ring repeat a handful of invented pairings so the ring feels populated without claiming a real catalogue. The whole entrance is choreographed: brand blur-in first, globe scaling up from 0.88, header lines fading, headline rising last, all timed in section 8A.

## §4 Explore statement and tonight feature

Below the hero, a statement section pairs one 28px paragraph inviting visitors to listen to sounds shared by strangers or add one of their own, with a live strip in mono: a pulsing record-orange dot, the word Live, a recordings count, and a countries count, all invented numerals. A tonight feature follows: a mono eyebrow naming the evening slot, then the 80px feature line, a single sentence about the loudest or quietest place in the fictional archive, with the place name washed in the panning gradient. A Discover eyebrow introduces the index. Everything in this section reveals with the fade-up animation in section 8A, staggered by 30ms steps as it scrolls into view.

## §5 Recording index

The index is the heart of the page. A filter row carries five pills — All, Nature, Ambience, Industry, and Chains — with the active pill filled ink and its label paper; switching filters re-runs the fade-up reveal on the visible rows. Below, thirty invented recordings list in descending number order, each row a hairline-ruled grid: a three-digit mono number, an uppercase title, a place and country pairing, a category, a duration in minutes and seconds, and a small round play button. Rows are 56px to 64px tall on desktop; hovering a row washes it pale and reveals the play button, and pressing play marks the row as now playing, fills its button record orange, and starts the simulated progress in the dock. On mobile each row stacks title over place, with number and duration pinned to the corners. Counts, durations, and titles are invented; keep the descending-number rhythm and the category mix believable.

## §6 Footer display and manifesto

After the index, a closing statement in 28px grotesque sits above the giant two-word footer display, each word on its own line at about 220px, gradient-washed with the nine-second pan and a matching hue drift from section 8A. A mono legal line follows: a copyright line with an invented year and studio credit. The manifesto section then presents four chapters, each with a mono eyebrow, a 32px heading, and two short paragraphs: why the archive exists, the living archive idea, the two radio modes, and a different kind of network. The chapters read as a quiet essay, maximum measure near sixty characters, with generous space between them, and they reveal with the same fade-up stagger as the statement section. The About action in the top bar scrolls here or opens the same text as an overlay; pick one behaviour and keep it consistent.

## §7 Broadcast dock and chain builder

A fixed dock floats above the bottom edge, centred, paper-washed with a 20px radius and one soft shadow, never covering the footer legal line because the page reserves bottom padding for it. From left to right: a Broadcast label with a pulsing live dot, a round play button, the now-playing title and place in mono, an elapsed timer, two mode tabs labelled Broadcast and Ambient whose active tab carries a slowly panning gradient ground, an effects label, a Record moment button with the record-orange dot, and a Chains counter. Ambient mode renames the play prompt to an invitation to begin an ambient drift and swaps the tab pan to its mobile-named twin on narrow screens. The chain builder lives in a panel above the dock: an instruction line saying to add five or more sounds to build a journey, a horizontal strip of selected recording chips, a selected counter in mono, and an Arrange action that stays disabled until five chips are chosen. Adding a recording from the index appends a chip with the dock-in rise from section 8A. On mobile the dock compresses to play, title, and tabs, with record and chain moving into a second row.

## §8A Motion specification

Trust order for this table: rendered capture first, then served CSS, then served JavaScript literals. Durations are milliseconds. Every row names its trigger and its reduced-motion fallback; the global rule in the Responsive section applies on top. Where capture tooling reported a linear easing for a keyframed animation whose stylesheet declares a curve, the stylesheet curve is specified and the capture value is noted.

| # | Element and movement | Timing | Easing | Trigger | Evidence | Reduced motion |
|---|---|---|---|---|---|---|
| 1 | Brand mark blur-in: opacity 0 to 1, blur 16px to 0 | 700ms, delay 0 | ease-out family; capture reported linear | Page load | CDP-rendered | Appear instantly, no blur |
| 2 | Globe appear: opacity 0 to 1, scale 0.88 to 1 | 800ms, delay 800ms | cubic-bezier(0.22, 1, 0.36, 1) | Page load | CDP-rendered and JS-measured | Appear at final scale |
| 3 | Header lines fade in, four lines staggered | 600ms each, delays 400ms, 480ms, 1900ms, 2000ms, 2100ms | ease-out family; capture reported linear | Page load | CDP-rendered | All lines visible at once |
| 4 | Hero headline rise and fade | 900ms, delay 2200ms | ease-out family; capture reported linear | Page load, after globe | CDP-rendered | Headline present from load |
| 5 | Hero ring cards transform settle, springy overshoot | 520ms, stagger delays 0, 45ms, 90ms, 135ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Page load and ring re-layout | CDP-rendered | Cards placed without travel |
| 6 | Hero ring cards opacity and filter settle | 200ms each | ease | Page load, hover, now-playing change | CDP-rendered | Instant state change |
| 7 | Card play button fade | 200ms | ease | Hover or keyboard focus on a card | CDP-rendered | Button always visible |
| 8 | Fade-up reveal: opacity 0 to 1, translateY 8px to 0 | 300ms, stagger delays 0 to 200ms in 30ms steps | cubic-bezier(0.4, 0, 0.2, 1) via the standard ease token; capture reported linear | Scroll into view, filter change | CDP-rendered and CSS-measured | Content visible, no rise |
| 9 | Gradient pan on feature word and footer display: background-position 0 to 100 percent and back | 9000ms, infinite | ease in stylesheet; capture reported linear | Always running | CDP-rendered and JS-measured | Static gradient at midpoint |
| 10 | Hue drift on footer display and icons | 9000ms, infinite | linear | Always running | CDP-rendered | No hue movement |
| 11 | Mode tab gradient pan in dock | 18000ms, infinite | linear | Always running | CDP-rendered | Static tab ground |
| 12 | Live dot pulse: scale 1 to 1.5 and back | 2600ms, infinite | linear | Always running | CDP-rendered | Dot static at scale 1 |
| 13 | Record dot pulse: opacity 1 to 0.6, scale 1 to 1.5 | 2000ms, infinite | linear | Always running | CDP-rendered and CSS-measured | Dot static, full opacity |
| 14 | Globe dot bounce on the active recording point: scale 1, 1.2, 0.95, 1.05, 1 | 400ms | ease-out family; capture reported linear | A recording starts playing | CDP-rendered and CSS-measured | Dot highlighted without bounce |
| 15 | Top bar action colour change | 180ms | ease | Hover or focus | CDP-rendered | Instant colour change |
| 16 | Dock panel width and margin settle | 320ms | cubic-bezier(0.22, 1, 0.36, 1) | Mode switch, chain panel open | CDP-rendered | Panel snaps to final size |
| 17 | Side panel slide: transform and opacity | 420ms | cubic-bezier(0.4, 0, 0.2, 1) | About or record panel open and close | CDP-rendered | Panel appears without slide |
| 18 | Chip and pill corner, padding, and ground settle | 150ms | ease | Filter switch, chip add | CDP-rendered | Instant state change |
| 19 | Breathe scale on the record button ring: scale 1 to 1.25 | CSS-measured loop; implement at 2400ms | ease-in-out | Record dialog open | CSS-measured | Ring static |
| 20 | Progress fill width 0 to 100 percent across a playing recording | Matches the invented duration | linear | Play pressed | CSS-measured | Timer text only, no fill motion |
| 21 | Ticker scroll for an overflowing now-playing title: translateX 0 to minus 50 percent | JS-measured loop; implement at 12000ms | linear | Title wider than dock | JS-measured | Title truncated with ellipsis |
| 22 | Dock chip rise: opacity 0 to 1, translateY 12px to 0 | JS-measured; implement at 320ms | cubic-bezier(0.22, 1, 0.36, 1) | Recording added to chain | JS-measured | Chip appears in place |
| 23 | Ambient and broadcast panel fade-up: translateY 24px to 0 | JS-measured; implement at 450ms | cubic-bezier(0.22, 1, 0.36, 1) | Mode switch | JS-measured | Panel content swaps instantly |
| 24 | Node tooltip rise: opacity 0 to 1, translateY 6px to 0 | JS-measured; implement at 200ms | ease-out | Hover a bright globe dot | JS-measured | Tooltip appears in place |
| 25 | Toast notice fade in and out | 300ms in, 200ms out | ease | Chain arranged, recording added | JS-measured | Notice appears and clears instantly |
| 26 | Accordion height open and close in the about overlay | 200ms | ease-out | Chapter toggle | CSS-measured | Chapters toggle instantly |
| 27 | Caret blink in the record dialog title field | 1250ms, infinite | ease-out | Field focused | CSS-measured | Steady caret |

Rows 1 to 18 were recorded in rendered capture sessions at desktop and phone sizes; the ring-card transitions fired hundreds of times as the ring re-laid out, which is expected behaviour for this design, not a defect to reproduce literally — implement the settle once per card per layout change. Rows 19 to 27 are labelled CSS-measured or JS-measured and were read from served code. No video element exists anywhere on the page; all motion is CSS, script-driven transforms, and the dotted globe projection.

## §9 Dialogs, menus, and states

The record dialog is a centred panel over a dimmed page: a mono eyebrow, a heading inviting a contribution, a title field with the blinking caret from row 27, a place field, a category choice among the four index categories, a large round record button with the breathing ring from row 19, and a note in plain words that the fictional build records nothing. Closing returns focus to the Record action. The chain arranger is the dock panel from section 7 grown taller: selected chips can be removed, the counter updates, and Arrange becomes enabled at five chips and shows a toast from row 25. The about overlay, if chosen over scrolling, reuses the manifesto chapters with accordion toggles from row 26. Empty states matter: a filter with no recordings shows one quiet mono line, and a chain with no chips shows the instruction line alone. Loading state: while the fictional catalogue is simulated as arriving, show stone-grey skeleton rows; if it never arrives, the hero and manifesto still render and the index shows the empty line — the page must never be a blank shell.

## Responsive behaviour

At 1920px the hero headline measures about 263px and the page scrolls about 6400px with the dock fixed. At 390px by 844px there is no horizontal overflow, the headline scales down fluidly, the ring of cards becomes a horizontal scroll strip under the globe, the index rows stack, the footer display wraps to two lines at about 84px, and the dock compresses as described in section 7. Breakpoints: below 1024px the manifesto measure widens and the tonight line drops to about 48px; below 640px the top bar stacks, filter pills scroll horizontally, and the chain panel becomes a bottom sheet. Touch targets stay at least 44px. Global reduced-motion rule: when the visitor prefers reduced motion, disable the globe rotation, the gradient pans, the hue drift, and every pulse; entrance choreography collapses to final states; reveals become instant; the dock and dialogs appear without travel. Focus states are always visible: a two-pixel ink outline offset by two pixels, never removed.

## What does not exist

There is no video anywhere on the page, no photograph of a person, no profile, avatar, follower count, like button, comment thread, or algorithmic feed. There is no map tile layer and no satellite imagery; the globe is dots only. There is no pricing, checkout, account creation, password field, or download button. There is no real audio file, microphone prompt, or upload in the fictional build. There is no dark mode toggle; the paper ground is the only theme. There is no search box; discovery is the filter pills and the globe alone.

## Build order

First the paper ground, type scale, and palette tokens, including the landscape tones and gradient. Then the top bar and hero with the dotted globe projection and ring layout, because the entrance choreography depends on their geometry. Then the statement, tonight feature, and index with filters and simulated playback state. Then the footer display and manifesto. Then the dock, chain builder, dialogs, and toasts. Motion last but measured: implement section 8A row by row, entrance choreography before ambient loops, and wire the reduced-motion rule before calling any row done.

## Verify

Load the page and confirm the entrance order: brand, globe, header lines, headline, ring cards settling with the springy curve. Hover a ring card and an index row and confirm the play buttons fade over 200ms. Switch every filter and confirm rows re-reveal with the 30ms stagger. Press play in three places and confirm one shared now-playing state, the dock timer, and the globe dot bounce. Add five recordings to the chain and confirm Arrange enables. Open and close the record dialog and about overlay with keyboard only and confirm focus returns. Resize to 390px wide and confirm no horizontal overflow and a usable dock. Enable reduced motion and confirm the globe, gradients, and pulses are still and every section is readable. Search the built page for the reference address, any real brand or recording name, any currency symbol or code, and any non-example email domain; all searches must come back empty.
