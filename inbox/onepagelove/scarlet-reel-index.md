---
title: Scarlet Reel Index
sourceUrl: https://verygoodfilms.co/
siteType: Art, Culture & Media
author: tole
tags: film-catalogue, editorial-index, accordion, minimal, red-on-white
---

# Scarlet Reel Index

## Role
You are a front-end builder recreating a stark, editorial one-page film catalogue. The whole page is a single typographic index: no hero image, no cards, no shadows, no rounded corners. One saturated red ink on a white ground does all the work.

## Goal
Build a single scrolling page where a visitor scans a long alphabetical table of recommended films, sorts it by title, year, director, country or genre, and expands any row in place to read a personal note about that film, see a still, and find where to watch it or play a trailer. A small boxed panel in the header offers a social link, a recommendation link, and an email sign-up for further recommendations.

## Rules
- Use only the measured colours listed in §1; do not add greys, gradients or a second accent.
- Every name, title, person, place and piece of copy below is fictional; keep it that way and invent further rows in the same spirit rather than using real film titles or real people.
- Media are labelled placeholder boxes only, in a 16:9 ratio, with a caption naming what belongs there.
- Square corners everywhere; hairline red rules instead of boxes and shadows.
- No pop-up, no sticky navigation bar, no footer sitemap.
- Email and external links use .example addresses only, for example hello@scarletreel.example and https://social.scarletreel.example/.

## Replica Specification

## §1 Palette and type
- Ink and accent, used for all text, rules, borders and hover fills: #d02d00.
- Ground: #fff. Hover states invert to white text on #d02d00.
- Typeface character: a plain grotesque sans-serif at regular weight throughout, tight letter-spacing on the masthead (about -0.04em), line-height about 1.4 for body text. No bold display face, no serif, no italics for emphasis.
- Sizes: body and table text 0.9375rem; smaller notes 0.8125rem; intro paragraph about 1.25rem rising to 1.375rem on wider screens; masthead 2.5rem rising to 4.0625rem.
- Borders are 0.0625rem hairlines, with a slightly heavier 0.125rem rule under the table header. Border radius is 0.

## §2 Header
At the top left, the masthead "Scarlet Reel Index" in large red type. Beneath it a short intro paragraph in the larger size, for example: "An online catalogue of films worth your evening, kept by two friends who argue about endings. Sharing recommendations since 2021." Follow it with two quiet text links, "Read more about us >" and a credit line such as "Site by Mara Venn Studio." To the right of the intro on desktop (below it on mobile) sits a bordered rectangular panel, about 24rem wide and 4.125rem tall, split by hairlines: a left column about 9.5rem wide divided horizontally into "Social" and "Recommend a film", and a right area holding a sign-up toggle labelled "Yes, sign me up" with a small empty square checkbox outline before the words "I would like film recommendations delivered direct to my inbox". Activating the toggle reveals an email field with the placeholder "Email Address" and a solid red submit bar reading "Yes, sign me up for film recommendations to my inbox". The two left-column links invert to white on red on hover.

## §3 Catalogue header and sorting
Below the header, the word "Catalogue" and a column-header row ruled above and below, with five sortable column labels: Title, Year, Director, Country, Genre. Each label carries a small arrow glyph to its left, faint at rest and fully opaque on hover; the active sort shows an up arrow for ascending or a down arrow for descending, and clicking a label re-sorts the whole list by that column, toggling direction on a second click. On narrow screens the column header is replaced by a single select control labelled "Sort via: Title" with the five options "Sort via: Title", "Sort via: Year", "Sort via: Director", "Sort via: Country" and "Sort via: Genre".

## §4 Film rows
The catalogue is a long list of about one hundred rows, each separated by a hairline red rule. A closed row is a single line on desktop with five columns aligned to the header: title, year, director, country, genre, all in the same red 0.9375rem type, with a plus sign formed from two hairlines at the far right. Invent rows such as: "The Glass Harbour — 1987 — Ines Alda — Portugal — Drama"; "Paper Moon Diner — 2004 — Tomas Reilly — Ireland — Comedy"; "Winter Apiary — 2016 — Sana Iqbal — Canada — Documentary"; "The Last Projectionist of Brine Street — 1979 — Otto Lindqvist — Sweden — Drama"; "A Field Guide to Vanishing — 2021 — Priya Nair — India — Romance"; "Copper and Salt — 1995 — Lucía Ferrer — Spain — Thriller". Continue inventing in this pattern until the list feels archival, roughly one hundred entries, initially sorted by title. Titles may wrap or truncate gracefully; year, country and genre stay short.

## §5 Expanded film detail
Clicking a row expands it in place as an accordion and the plus sign rotates into a minus. Inside, a two-part layout: on the left a 16:9 labelled placeholder box captioned "Film still placeholder", and on the right a text column with headed blocks in this order: "Synopsis:" followed by a warm, personal paragraph of three to six sentences written as a friend recommending the film; "Watch if you like:" followed by a short comma-separated list of moods and motifs; "Recommended by:" followed by a first name such as Mara or June; "Watch it on:" followed by invented service names separated by plus signs, for example "Northlight Play + Reelbox + Cinema Fern". Beneath the text, an outlined button labelled "Watch trailer" with a hairline red border and white ground, inverting to white on red on hover. Only the expanded content is visible; closing the row collapses it back to one line. Several rows may be opened in sequence, each expanding independently.

## §6 Trailer overlay
Activating "Watch trailer" opens a full-screen overlay: a translucent white wash over the page with a centred 16:9 labelled placeholder box captioned "Trailer player placeholder" and a close control made of two crossed red hairlines in a corner. Closing returns to the catalogue at the same scroll position with the row still expanded.

## §7 Page ending
The list simply ends after the last row's hairline. There is no pagination, no load-more button, no newsletter footer and no colophon block; the header panel is the only sign-up mechanism.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Full-screen white cover | Fades out after a short hold, then is removed from view; this is a loading cover, not content motion | 250ms fade after 250ms delay | linear |
| Scroll into view | Film still placeholder image | Opacity fades in as each still loads | 400ms | ease |
| Hover | Social / Recommend a film links | Text and background colours swap between red-on-white and white-on-red | 250ms | ease |
| Hover | Sort column label | Arrow glyph opacity rises from faint to full | 250ms | ease |
| Hover | Inline text link underline | Underline opacity change | 250ms | ease |
| Click row | Accordion body | Height expands to fit the detail, then inner content fades in; closing fades content out first, then collapses height | 400ms height, then 250ms fade | ease-in cubic for height, linear for fade |
| Click row | Plus/minus icon hairlines | One hairline rotates so the plus becomes a minus, and back on close | 250ms | ease |
| Hover | Watch trailer button and form submit | Background and text colours invert | 250ms | ease |
| Open / close | Trailer overlay | Opacity fades in and out with visibility switching at the ends | 400ms | ease |
| Sort change | Whole list | Rows reorder; any reordering animation is not recorded | not recorded | not recorded |
| Sign-up toggle | Email form reveal | Reveal motion is not recorded | not recorded | not recorded |

No looping animation, parallax, marquee or scroll-jacking was observed. Durations above are measured values; anything not measured is marked not recorded rather than estimated.

## Responsive
Breakpoints in the measured styles fall at about 27em, 47.5rem, 60rem, 80rem and 100rem. On wide screens the five table columns sit on one line, the header panel sits beside the intro, and the expanded detail places the still beside the text with increasing right padding on the image column. On narrow screens the masthead shrinks to 2.5rem, the header panel stacks full-width below the intro, the column-header row is replaced by the "Sort via:" select, and each row's fields stack or compress so the title leads, with the detail still above its text. Observation covered one desktop and one mobile viewport; behaviour at intermediate widths is inferred from the breakpoint structure, not directly verified.

## What does not exist
No hero image or video, no search box, no genre filter chips, no ratings or stars, no poster grid, no card layout, no dark mode, no sticky header, no pagination, no comments, no account or login, no pricing, and no footer navigation. Do not add any of these.

## Build
Build one self-contained page with semantic markup: a header, a main catalogue section using a list or table-like structure with button-like row triggers carrying aria-expanded, and a dialog-style overlay for the trailer placeholder. Sorting and accordion behaviour are plain client-side scripting over the row data; keep the data as a simple array so one hundred invented entries are easy to generate and re-sort. Lazy-fade each still placeholder in as it approaches the viewport. Keep everything in the two measured colours and the single grotesque type style.

## Verify
Check that: the page is red text on white with no other accent colour; the header panel's two links and the trailer button invert on hover over 250ms; sorting by each of the five columns works and the arrow shows direction; the mobile select sorts identically; a row expands with a 400ms height motion followed by a 250ms content fade and collapses in reverse order; the plus becomes a minus; stills fade in over 400ms on scroll; the trailer overlay fades over 400ms and closes back to the same scroll position; corners are square and rules are hairlines throughout; and no banner, footer, search or card grid appears anywhere.
