# Monograph Studio — Curated Reference Library (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet archival directories: condensed stamp-like type, numbered annotations and a scroll-driven gallery wheel.

## Goal
Build a 1:1 replica of Monograph Studio (MSL®), a fictional library of 20 creative references. One `index.html` with hash views for Index, Library and About. English copy verbatim.

## Rules
- Copy text exactly. Keep "V.01", "(2026)" and the tally "(2) Books", "(2) Albums", "(9) Videos", "(3) Playlist", "(2) Films & documentaries".
- The second statement stops at "From long-form…"; do not complete it.
- Only item 01 has recorded details; do not invent the other nineteen.
- The library is a wheel gallery that turns with scroll, never a static grid or pagination.
- Do not draw covers or photos: each is a labelled image placeholder.
- Published colours are #000000 and #FFFFFF; the home field is a sage grey-green described in words. Generic fonts; no external requests.

---

# Replica Specification

## §1 Identity
Monograph Studio (MSL®) — https://monographstudio.example. SOTD 10 November 2026, 7.44/10; DEV Award 7.57/10. By Dimas Aryo and Jonah Bell.

## §2 Header
Top-left interlocked mark and "Monograph Studio®" on two lines. Top-right "Index" (underlined when active), "Library²⁰", "About".

## §3 Preloader
Full sage-grey screen; widely spaced letters "M S L" converge. No percentage.

## §4 Index
A pinned field where a black geometric shape morphs and scales with scroll, then:
- "(1)" "MSL® is a curated library of creative references, built from work that has proven its value through time."
- Giant "MSL®" with "/ V.01" and "(2026)".
- The tally.
- "(2)" "The library spans a range of formats, including interviews, films, books, and music. From long-form…"
- "M/S".
A white pill "Enter Library →" appears in the middle of the field on scroll (no hover change). Clicking runs a black page transition.

## §5 Library
Black. Filters "ALL", "BOOKS", "ALBUMS", "VIDEOS", "PLAYLIST", "FILMS & DOCS"; controls "RANDOMISE", "INDEX", "SORT BY [RANDOM]", "List". Tilted cards on a large wheel that rotates only while scrolling, with a counter 1–20.

## §6 List view
Giant uppercase list of 20 entries: Orson Vale, Kit Marlow, Bright Star Series, Quiet Engine, Aldo Renn, Mirobe, Edmund Lask, Perry Lowell, Hazy Cinema, Rho Carter, Doodlewise, The Snowdrifts, OFA, Martin Hale, Simmer Soul, Teddy Rowe, Outline, Le Matelot Sol, Maker Minds, plus one unrecorded slot. Hovering a row turns it white and swaps the big headline and bottom-right cover ("4 Quiet Engine / Collected Room Tones 85-92 / 1992"). Which format each slot has was not recorded; the filter assignment is illustrative and matches the tally.

## §7 Detail panel
A white panel slides down over the blurred wheel. Item 01: "Orson Vale: 'Everything I Do References Something Greater than Myself'", "IN COLLECTION: 01", "COLOUR: Black", "FORMAT: Video", "YEAR: 2017", "DURATION: 1hr 10m", "Watch →", "CLOSE". Other items: "[Reference not recorded in observation]".

## §8 About and footer
About: "[About page content not recorded in observation]". Footer letters react to the pointer; footer text was not recorded.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Converging preloader letters | load | verified |
| 2 | Pinned black shape morph | scroll | verified |
| 3 | Paragraphs fade and slide in | scroll | verified |
| 4 | "Enter Library" pill appears | scroll | verified |
| 5 | Black page transition | click | verified |
| 6 | Wheel rotates, counter runs | scroll | verified |
| 7 | List row highlight and cover swap | hover | verified |
| 8 | Detail panel slides down | click | verified |
| 9 | Footer letter play, re-order animation | mouse, click | unverified |

With `prefers-reduced-motion`: no preloader or transition; panel appears without sliding.

## Responsive
Only desktop was observed. On narrow screens wrap the filter bar and shrink the wheel without horizontal page scroll.

## What Does Not Exist
Forms, search, cart, account, cookie banner, newsletter, language or theme toggle, audio, video player, back-to-top, pagination.

## Build
One `index.html`, inline CSS and JS, hash views, wheel made of absolutely positioned cards.

## Verify
- Tally totals 20; wheel turns only on scroll; list hover swaps headline and cover.
- No external requests.
