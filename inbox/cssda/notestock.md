---
title: Inkstock Atlas — A Card Grid for Curious Notes
sourceUrl: https://scrapbox.io/techstock/
siteType: Tech & SaaS
author: agot
tags: wiki, card-grid, dark-theme, knowledge-base, marquee
---

# Inkstock Atlas — A Card Grid for Curious Notes

## Role

You are a front-end engineer building a single-page replica of a personal
knowledge-base project home: a dark, card-grid wiki where every note is a
tile in a masonry-style wall, a slim top bar carries the project name,
search and view controls, and a status strip at the bottom counts the
pages. The original is a client-rendered app shell (an empty container in
the served HTML, everything painted by script after data loads), so build
it as a small client-rendered page with local fictional data — no backend,
no accounts, no network calls. All names, notes and copy below are
fictional placeholders; media are labelled placeholder blocks, never real
photographs.

## Goal

Recreate the feeling of a heavily customised personal wiki: near-black
background, dense white note cards with thumbnail headers, pinned notes
first, a scrolling marquee inside long card titles, subtle parallax and
leave-behind motion as the wall scrolls, a rolling page counter in the
status bar, and micro-transitions on hover. The page must read as a
working tool, not a marketing site: search field, sort menu, card/list
toggle, stream button and a guest menu are all present and operable, even
though the data is local.

## Rules

- Fictional brand only: the project is Inkstock Atlas, the workspace
  owner is a fictional keeper named Ren Alder. No real product, platform
  or person names anywhere.
- Every note title, excerpt, tag and count is invented placeholder copy.
- Media are labelled placeholder panels (for example "Placeholder
  thumbnail — harbour sketch") with flat colour fills, never hotlinked
  images and never photographs of people.
- Contact details, if shown, use an address at inkstock.example followed
  by more words in the same sentence, never sentence-final.
- No prices, no currency symbols, no phone numbers.
- Motion values are measured, not guessed: use the exact durations and
  easings in the motion table, and label each row with its source.
- Honour prefers-reduced-motion everywhere (see the table).
- The build is self-contained: one page, local data array, no external
  fonts or libraries required at runtime (system fallbacks are fine).

# Replica Specification

## §1 Palette and type

Measured palette (CSS-measured from the served stylesheets, CDP-confirmed
for the page background):

- Page background: #000000 (rendered body background, CDP) over the app
  shell grey #dcdde0 before custom styles apply.
- Card surface: #ffffff with a 2px bottom shadow in rgba(0, 0, 0, 0.23).
- Card title ink: #444444; body ink #333333; muted meta #6d6d6d.
- Link blue: #3d72f5, hover/deep blue #396bdd, soft blue #5e8af7,
  pale blue #6e8af3, violet link accent #8159c3, indigo code ink #342d9c.
- Accent red for empty links: #fd7373, soft red #fb7476, deep red
  #cf554d. Success green #41b059. Warning ink #8a6d3b on #fcf8e3.
- Hairlines and fills: #edeeee, #e2e2e2, #e5e5e5, #d9d9d9, #f2f2f3,
  #f5f5f5, #fefefe. Navbar ink on dark: #ffffff; deep slate #363c49 and
  #294252 for chrome details; teal-grey #5c96b6 for secondary marks.
- Focus ring blue: #66afe9 with the classic soft shadow.

Type: the rendered stack is a humanist sans first ("Instrument Sans"
style), then Japanese gothic fallbacks (YuGothic, "Hiragino Kaku Gothic
ProN"), then sans-serif; the shell stylesheet also loads an open-sans /
roboto pairing. In the replica use a locally available humanist sans
stack with the same fallbacks named, 14px base, card titles 15px to 17px
semibold, excerpts 12px to 13px at 1.5 line height, meta labels 11px
uppercase with 0.04em tracking. Monospace accents (code chips, counts)
use a Monaco/Courier-style stack at 12px.

## §2 App shell and loading state

The served document is a shell: a dedicated container, an app container,
and a hidden summary list. On first paint the visitor sees a navbar
skeleton on the shell grey #dcdde0; only after data arrives does the
black custom theme and the card wall appear. Reproduce this honestly:
render the skeleton bar first (56px tall, grey), then swap in the real
chrome and grid after a short local delay of about 600ms with the data
already in memory. Do not fake a long network wait; the point is the
two-stage paint. A small spinner may appear in the status bar while
"loading" (2000ms linear rotation, CSS-measured) and must disappear once
cards render; it is a loading artefact, not content motion.

## §3 Top bar

A fixed slim navbar, roughly 50px tall, dark on black, containing from
left to right: a brand block (small square glyph placeholder plus the
project name Inkstock Atlas and a caret), a centred search form with a
magnifier button, and a right menu cluster with a stream/activity button
and a guest menu toggle. On narrow screens the search collapses to a
magnifier toggle. The brand dropdown and guest menu open as white panels
with 150ms ease-in-out border/shadow transitions on their fields
(CSS-measured form-control timing). Search filters the local card array
by title and excerpt as the visitor types; clearing restores the wall.
The stream button toggles a simple activity panel listing the most
recently edited fictional notes.

## §4 Toolbar row

Under the navbar, a quiet toolbar: left, a quick-launch hint chip; right,
two small tool buttons — card/list view toggle and a sort menu (Card,
Modified, Created, Title). The active sort is marked selected in the
dropdown. Switching to list view reflows the same data into full-width
rows; switching back restores the grid. Sort by modified reorders by the
fictional edited timestamps. These controls are real buttons with
aria-pressed / aria-expanded states.

## §5 Card wall

The core of the page: a responsive grid of note cards, page height in
capture was about 4907px at 1920 by 1000 with well over a hundred cards.
Each card is white, slightly rounded, with:

- an optional thumbnail header (labelled placeholder panel, flat colour
  from the palette, 16:9-ish crop) for image notes;
- a header row with a small round author icon placeholder and, for
  pinned notes, a pin marker; pinned cards sort first and carry a
  distinct pinned header treatment;
- a title that, when too long for one line, becomes a slow marquee
  (10000ms linear, CDP-measured) scrolling the overflow text;
- an excerpt block with two to five lines, inline page-link chips in
  link blue, hashtag chips, and occasional code chips in indigo;
- a footer meta line with edited time and link counts.

Hovering a card lifts its shadow and shifts title colour over 180ms ease
(CDP-measured on titles) while the thumbnail icon filter eases over
220ms cubic-bezier(0.16, 1, 0.3, 1). Cards entering the viewport run a
short detect/parallax pair (100ms linear nominal, scroll-driven in
effect, CDP-measured on 154 cards) and cards leaving run an 80ms linear
leave animation (CDP-measured on 182 cards). Implement these with an
IntersectionObserver adding classes; keep the nominal durations exact.

Seed the wall with at least 48 fictional notes mixing: pinned essays,
film and music notes, technique notes, photo placeholders, link lists,
and question notes. Titles are invented (for example "The Simplest
Explanation Wins", "Standard Frame Sizes", "Dreams on Screen", "A Garden
of Words, Revisited", "Weathering Miniatures", "Radio Exercises at
Dawn"). Excerpts are two or three invented sentences each. Never copy
real note text.

## §6 Status bar

A fixed bottom status strip shows the page count as a rolling counter:
digits roll to the total over 1000ms linear after a 300ms delay
(CDP-measured count-roll on the status item), beside a label such as
"pages" and the current sort mode. The strip is dark, 28px to 32px tall,
11px monospace. Under reduced motion the final number appears instantly.

## §7 Drawers, menus and dialogs (CSS-measured states)

The stylesheet carries a full app chrome beyond the home wall; implement
the states that a visitor can reach from this page and label the rest as
measured-but-untriggered in the motion table:

- Side drawer: slides from translateX(-100%) to translateX(0%) with a
  backdrop fading opacity 0 to 0.7 (open) and 0.7 to 0 (close);
  keyframes measured, duration not stated in the captured declarations —
  use 300ms ease-out and label it an implementation choice.
- Page enter/leave: opacity 0 and translateY(5px) to opacity 1 and
  translateY(0), and the reverse; keyframes measured, wire to card
  click opening a note overlay.
- Note overlay: clicking a card opens a reading panel with the full
  fictional note, related-note chips, and a close button; opening uses
  the page-enter keyframes, closing page-leave.
- Highlight blink: a 2px left border in #3d72f5 blinking against
  transparent for unread/updated lines; use sparingly on the activity
  panel.
- Attention wiggle: a status icon rotating 10deg / -10deg over 5000ms
  linear infinite (CSS-measured) — include only behind a toggle, off by
  default, and never under reduced motion.

## §8A Motion Table

Sources are labelled per row: CDP means rendered capture in a headless
browser (load, scroll steps, hover moves, mobile pass), CSS means
measured in served stylesheets, JS means literals found in served
scripts. CDP outranks CSS, which outranks JS. No live visual browser
session was available; states that capture could not trigger are
labelled CSS/JS-measured, not observed.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---------|--------------------|-----------|----------------------------|--------|------------------|----------------------------|----------------|--------|
| 1 | Cards enter viewport while scrolling | Card wrapper, parallax offset | offset → rest | 100ms nominal, scroll-driven | linear | Fires per card on entry, 154 events captured | IntersectionObserver + CSS animation; free alternative: same, no library needed | No offset, cards at rest | CDP |
| 2 | Cards leave viewport | Card, leave fade/shift | rest → leave state | 80ms | linear | Per card on exit, 182 events captured (image, plain and pinned variants) | IntersectionObserver + CSS; free alternative identical | Instant state change | CDP |
| 3 | Header detect on scroll | Card header | undetected → detected | 100ms nominal | linear | 77 events captured during scroll steps | IntersectionObserver; free alternative identical | No animation | CDP |
| 4 | Long card title overflow | Title text, marquee translateX | start → scrolled loop | 10000ms, infinite | linear | Runs regardless of scroll once rendered | CSS keyframes; free alternative identical | Static truncated title with ellipsis | CDP |
| 5 | Page load, status bar | Page counter digits, roll | 0 → total | 1000ms, delay 300ms | linear | Once, after grid renders | CSS keyframes or WAAPI; free alternative identical | Final number instantly | CDP |
| 6 | Card hover | Title colour and background | ink #444444 → link blue family | 180ms | ease | Hover only | CSS transition; free alternative identical | Colour change instant | CDP |
| 7 | Card hover | Thumbnail icon filter and custom props --ts-z/--ts-o/--ts-k | rest → hover values | 220ms (60ms on press) | cubic-bezier(0.16, 1, 0.3, 1) | Hover only | CSS transition on custom properties; free alternative: transition filter only | Instant | CDP |
| 8 | Card hover | Card transform | rest → slight lift | 350ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) | Hover only | CSS transition; free alternative identical | No lift | CDP |
| 9 | Excerpt state change | Description borders, colour, --fs and --lh custom props | rest → active | borders/colour 200ms; --fs/--lh 300ms | ease; cubic-bezier(0.2, 0.7, 0.2, 1) | On hover/focus of card | CSS transitions; free alternative identical | Instant | CDP |
| 10 | Form focus | Search and menu inputs, border-color and box-shadow | rest → focus ring #66afe9 | 150ms | ease-in-out | None | CSS transition (16 declarations measured) | Instant ring | CSS |
| 11 | Button and chip hover | Background colour | rest → hover | 100ms to 300ms by component (200ms most common) | ease (default) | None | CSS transition | Instant | CSS |
| 12 | Drawer open/close | Drawer translateX, backdrop opacity | -100% → 0%; 0 → 0.7 (reverse on close) | 300ms chosen; keyframes measured, duration not stated | ease-out chosen | None; body scroll locked while open | CSS keyframes; free alternative identical | Instant show/hide | CSS-measured, untriggered |
| 13 | Note open/close | Reading panel opacity + translateY | 0 / 5px → 1 / 0 (reverse on close) | 250ms chosen; keyframes measured | ease chosen | Panel scrolls independently | CSS keyframes; free alternative identical | Instant | CSS-measured, untriggered |
| 14 | Updated line marker | 2px left border blink | #3d72f5 → transparent, keyframed 0/25/75/100% vs 26/74% | 1000ms chosen; keyframes measured | linear chosen | None | CSS keyframes | Static border | CSS-measured, untriggered |
| 15 | Status attention icon | Rotation wiggle 10deg / -10deg at 2-12% marks | 0deg → 10deg → -10deg → 0deg | 5000ms infinite | linear | None; off by default in replica | CSS keyframes | Never runs | CSS |
| 16 | Loading | Spinner rotation 0deg → 359deg | rotating | 2000ms infinite | linear | Until grid renders | CSS keyframes | Static label "Loading" | CDP (artefact, excluded from genuine count) |
| 17 | Icon spin utility | Rotation 0deg → 1turn | rotating | 2000ms linear infinite; stepped variant 1000ms steps(8) | linear / steps(8) | None | CSS keyframes | Static icon | CSS |
| 18 | Backdrop/menu fade | Opacity | 0 → 1 | 150ms to 500ms by component (opacity 0.15s linear, 0.2s, 0.4s, 0.5s measured) | linear / ease | None | CSS transition | Instant | CSS |

JS-measured notes: the served bundle leans on requestAnimationFrame
(35 references) and IntersectionObserver (5 references) with almost no
duration literals (one duration:0), consistent with scroll-driven CSS
doing the visible work. No video element, no mp4/webm reference and no
iframe exist in the served HTML; a video string inside the bundle is
library code, not page media.

## Responsive

Breakpoints measured in CSS: 1200px, 992px/991px, 768px/767px,
640px/639px, 480px. Grid columns step down from five or six across on
wide screens to four, three, two, and finally one column with full-width
cards on phones. The navbar search collapses behind a magnifier toggle
at the small breakpoint; the toolbar wraps; the status bar stays fixed
and truncates its label. Mobile capture at 390 by 844 showed no
horizontal overflow. Touch targets for tool buttons stay at least 40px.
Card excerpts clamp to fewer lines on phones so the wall remains
scannable, and the marquee title still runs unless reduced motion is on.

## What does not exist

- No marketing hero, no pricing, no testimonials, no footer sitemap.
- No real account system: the guest menu is a local panel only.
- No video, audio player, canvas scene or WebGL anywhere on the page.
- No comments, likes or social feed; the stream panel is a local list.
- No light theme toggle in the captured home view; the wall is dark.
- No pagination controls; the wall scrolls as one long grid.
- No cookie banner or consent wall in the captured render.

## Build

Single self-contained page: semantic header/nav/main/footer, a local
data array of fictional notes, render functions for grid and list modes,
IntersectionObserver for enter/leave/detect classes, CSS keyframes for
marquee, count-roll, drawer, backdrop and page enter/leave, and small
vanilla script for search filtering, sorting, menus and the note
overlay. No framework is required; if one is preferred, any component
framework with the same class hooks is acceptable, but the motion values
must stay exactly as tabled. Keep placeholder media as labelled divs
with palette fills and aspect-ratio boxes so layout never shifts.
Write to the fictional keeper at keeper@inkstock.example for the demo
data set if a contact line is needed in the guest menu.

## Verify

- Skeleton bar paints first, then black theme and grid swap in.
- At least 48 cards render, pinned first, no horizontal overflow at
  1920, 1024, 768 and 390 widths.
- Scrolling the wall triggers enter/leave classes per card; long titles
  marquee at 10000ms linear; the counter rolls once over 1000ms after a
  300ms delay.
- Hover timings match the table (180ms title, 220ms icon, 350ms lift).
- Search filters, sort reorders, list/grid toggle reflows, drawer and
  note overlay open and close with the measured keyframes.
- With prefers-reduced-motion emulated, marquee, wiggle, spinner and
  roll are all still, and every state change is instant.
- No real names, no external requests, no currency symbols, no phone
  numbers anywhere in the finished page.

## Appendix — data shape and interaction details

Seed data shape per note: an identifier, a title, an excerpt of two or
three invented sentences, an optional thumbnail label with a palette
fill, a pinned flag, an edited timestamp, a list of hashtag chips, a
list of linked note titles, and a body of three to six short paragraphs
for the reading overlay. Mix the wall deliberately: roughly one pinned
note in eight, image notes about a third of the wall, the rest text
cards with visible link chips, so the grid rhythm matches a real
accumulated notebook rather than a uniform demo. A few titles should be
long enough to trigger the 10000ms marquee, a few excerpts should carry
code chips in indigo #342d9c, and at least two notes should be question
notes with a large question mark motif in the thumbnail placeholder.

Search behaviour in detail: typing filters on title, excerpt and
hashtags, case-insensitive, updating the wall and the status counter
together; the counter rolls to the filtered total with the same 1000ms
linear roll after a 300ms delay, and an empty result shows a single
quiet card reading that no notes match, with a clear-search button.
Sort modes: Card (pinned first, then most recently edited), Modified,
Created and Title; the toolbar button label always shows the active
mode. List view keeps the same order and data, rendering each note as a
full-width row with thumbnail left, title and excerpt centre, meta
right; the enter/leave/detect classes and their 100ms/80ms timings
apply identically. Keyboard support: slash focuses search, escape closes
menus, drawer and overlay in that order, arrow keys move a visible focus
ring between cards, and enter opens the focused note. Focus rings use
the measured #66afe9 outline with the 150ms ease-in-out transition.
The activity panel lists the eight most recently edited fictional notes
with relative times in words ("two hours ago", "yesterday") and the
highlight-blink left border on the newest entry only. The guest menu
shows the fictional keeper name, a short line about the notebook, the
contact address keeper@inkstock.example for demo correspondence, and
disabled-looking entries for settings that do nothing beyond a tooltip,
so the chrome reads complete without pretending to be a real service.
