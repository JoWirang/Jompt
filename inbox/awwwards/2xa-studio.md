---
title: Vector & Void — Computational Design Studio
sourceUrl: https://www.2xa.studio/
siteType: agency
author: tole
tags: [computational-design, dark-editorial, generative, portfolio, motion]
---

# Vector & Void — Computational Design Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page studio homepage as a faithful, self-contained replica. The studio
is fictional: "Vector & Void", a code-driven design practice working between
two invented cities, Northport and Solmar. Every name, project, award, and
sentence in this specification is invented placeholder copy; build exactly
what is described here and nothing borrowed from any real brand.

## Goal

Produce one long, scroll-driven homepage that feels like a running program
rather than a brochure: a full-screen intro gate, a fixed difference-blend
navigation, a field of drifting generative experiment tiles under a huge
parallax section title, a light-theme manifesto of dense essay columns, an
asymmetric selected-projects index with sticky difference-blend labels, a
tabular awards ledger, and a closing marquee/footer. Dark and light themes
alternate by section. Motion is restrained and mechanical: hover fills that
wipe horizontally, titles that travel against scroll, a stepped film-grain
overlay, and slow opacity fades. The page should read as systems, grids, and
rules made visible.

## Rules

- One page only. No routing, no backend, no forms that submit anywhere.
- All copy is the fictional copy given in this specification. Do not invent
  real companies, real award bodies, real people, or real prices.
- All media are labelled placeholder boxes (for example
  `[ Placeholder: generative tile 03 — looping particle field ]`) with the
  aspect ratios and behaviours described; never hotlink external imagery.
- Contact links use `.example` addresses only, e.g.
  `hello@vectorandvoid.example`.
- No cookie banner, consent dialog, newsletter modal, or chat widget.
- Respect `prefers-reduced-motion`: disable the grain loop, marquee drift,
  and parallax travel, leaving content fully legible and static.
- Keyboard focus must be visible on every link and button; hover-only
  effects must also trigger on `:focus-visible`.
- Timings in the motion table are measured values. Implement those numbers;
  where a row says "not recorded", choose a sensible implementation but do
  not present it as measured.

# Replica Specification

## §1 Palette and type

Measured palette (use only these seven colours plus transparent overlays of
black):

- Near-black background: `#0f0f0f`
- Off-white: `#fdfdfd`
- Light grey foreground on dark: `#cecece`
- Mid ash for dimmed text: `#858585`
- Coal for dimmed text on light: `#1a1a1a`
- Pure blue accent (sparingly, selection/links): `#0000ff`
- Signal red (rare accent only): `#d4373a`

Theme system: the page defaults to dark (grey `#cecece` text on `#0f0f0f`).
Light sections invert to near-black text on off-white `#fdfdfd`, with coal
`#1a1a1a` as the dimmed tone and ash `#858585` as the faintest tone. Dark
sections nested inside light ones invert back. Foreground, dim, dimmed, and
background are CSS variables swapped per section theme; never hard-code a
section's colours outside that variable set.

Type, by character only:

- A neutral grotesque sans (tight, even colour, no quirky terminals) for
  display titles, project names, and justified card labels.
- A monospace with a slightly technical, tabular feel for navigation, meta
  labels, table cells, buttons, and body-adjacent UI. Uppercase it for nav
  and labels.
- Type scale (root-relative, scaled down at smaller breakpoints):
  small `1rem`, standard `1.25rem`, medium `1.5625rem`, large `1.875rem`.
  Body text is the small size with line-height `1`. Section titles are
  viewport-scaled: `10vw` on desktop, `15vw` on narrow screens, line-height
  `1em`.
- Layout tokens: page padding `1rem` (`0.5rem` on small screens), grid gap
  `0.625rem` (`0.5rem` small), a 12-column grid everywhere, corner radius
  `0.25rem` on media and cards, `0.15rem` behind hover-filled text.
- Easing tokens: ease-out `cubic-bezier(0, 1, 1, 1)`, ease-out-expo
  `cubic-bezier(0, 1, 0, 1)`, ease-in `cubic-bezier(1, 0, 1, 1)`,
  ease-in-expo `cubic-bezier(1, 0, 1, 0)`, ease-in-out
  `cubic-bezier(.785, .135, .15, .86)`. The expo-out curve is the house
  easing; almost everything decelerates hard and settles.

## §2 Intro gate

On load, a fixed full-viewport overlay (`100dvh`, z-index above everything
except grain) covers the page in near-black. Centred in it, a huge wordmark
placeholder — `[ Placeholder: studio wordmark, oversized geometric
letterforms ]` — spans nearly the full padded width. Along the bottom, a
single row of large text (`1.875rem`, dropping to `1.25rem`, then `1rem` at
small widths) spreads its words edge to edge with space-between:
"Code-Driven / Design / Studio / Between / Northport / & / Solmar".
The gate is dismissed by click/tap anywhere on it (and by keyboard: it is a
button labelled "Enter site"). After dismissal it must not block scrolling,
focus, or pointer events. The exact exit choreography (fade, slide, or
split) was not recorded; implement a clean removal that reveals the hero
already in place, and do not leave a scroll lock behind.

## §3 Fixed navigation and footer rail

Navigation is fixed to the top, full width, `1rem` padding, monospace,
uppercase, medium size (`1.5625rem`), `mix-blend-mode: difference`, white
text, on the 12-column grid:

- Columns 1–2: the wordmark link "Vector & Void" (not uppercased).
- A live local-time readout for each studio city (e.g. "Northport 14:32 /
  Solmar 15:32"), updating once per minute, in the middle columns.
- Columns 10–12: right-aligned links "About", "Projects", "Contact", one
  per column.

Every nav link carries the signature hover fill (see §8A): a white block
wipes in from the left behind the text while the text flips to near-black.
Because of difference blending, the bar stays legible over both dark and
light sections without changing colour.

A matching footer rail is fixed/sticky at the bottom with the same padding:
social links (fictional labels
"Photo Feed" and "Portfolio Feed"), the email
`hello@vectorandvoid.example`, and a "Privacy" link, all with the same hover
fill. It overlays content rather than pushing it.

## §4 Hero — generative experiments field

The first scrollable section is dark. Its heading is an oversized parallax
section title (see §6 for the shared title mechanism) reading
"Generative / Code / Explorations", each word occupying a 4-column span of
the 12-column grid at `10vw`.

Beneath/behind it, a 12-column grid holds six experiment tiles, each spanning
3 columns, each a looping muted video placeholder with a deep, soft,
multi-layer drop shadow, labelled e.g.
`[ Placeholder: experiment 01 — recursive subdivision study, looping ]`.
Tiles are vertically offset from one another and translate against scroll
progress (parallax drift of up to roughly two viewport heights over the
section's travel), so the field feels like specimens floating past at
different depths. Tiles fade in over `500ms` with the house expo-out easing
when their media becomes ready (measured; see §8A). A short mono caption
under the field reads "Studio Sounds / Code-Driven Design Studio Between
Northport & Solmar" with a "(Read More)" link carrying the hover fill.

## §5 Manifesto — light essay field

A light-theme section. Its parallax title reads
"On / Computation / As / A / Way / Of / Thinking". The body is a 12-column
grid of essay columns with generous vertical padding (about `25vh` top and
bottom on desktop, `10vh` on smaller screens). Each column spans 3 columns
on wide screens, 4 at medium, 6 at small, and full width on phones. Text is
dimmed coal on off-white; the columns are dense, justified-feeling prose.
Write six short fictional essay blocks in this voice (invented copy, similar
register — systems over artefacts, process over outcome):

1. "Digital systems shape perception, labour, communication, and power.
   Computation is not a tool applied at the end of a process; it is the
   condition that structures how reality is sensed and modelled."
2. "The aim is not to aestheticise technology. The aim is to engage the
   present as it is structured today: algorithmic, dynamic, contingent, and
   incomplete."
3. "This practice prioritises systems over artefacts. It produces
   behaviours, tendencies, and transformations rather than static outcomes."
4. "What is authored is a sequence of operations and relationships, not a
   final state. Processes unfold through dependency and iteration."
5. "Logic provides the structural basis. It determines how elements relate,
   how decisions are made, and how complexity is organised."
6. "Input functions as material. Data is never neutral; it carries the
   conditions of its capture into every result it touches."

The text layer itself does not capture pointer events except on links, so
scrolling feels unobstructed; the parallax title travels behind/above it.

## §6 Shared parallax section-title mechanism

Every major section (experiments, manifesto, projects, awards, closing)
uses the same title component: an absolutely positioned, full-section layer,
flex column, vertically centred, `1rem` padding, pointer-events none. The
heading is a 12-column grid at `10vw` (`15vw` narrow), dim foreground
colour, each word in a 4-column span. As the section scrolls through the
viewport, the whole title translates vertically against scroll progress —
travel is clamped to about `60dvh`, with individual words offsetting by up
to `40dvh` — and the transform is smoothed with a `100ms` ease-out
transition (measured repeatedly during scroll; see §8A). Words therefore
drift at slightly different rates and the title appears to swim through its
section rather than sitting on it. Titles must never cause horizontal
overflow; clip them within their section.

## §7 Selected projects

A light-theme intro block carries the parallax title
"Selected / Projects" and a "View All (5)" link with hover fill. Below it, a
short studio statement in standard size: "Vector & Void is a code-driven
design studio based between Northport and Solmar, specialising in digital
product design, brand identity, interface design, and custom web
development. Form follows process. Every project is a set of conditions
released into motion."

The project list is deliberately asymmetric on the 12-column grid, repeating
a five-step rhythm (spans such as columns 1–2, then 7–10, then 1–2, and so
on), so entries alternate between narrow left columns and wide right
columns with large empty space between. Three fictional entries:

1. "(01) Pulsefield Festival" — "A modular, motion-first identity built
   around the contrast between low tech and high life: a custom pixelated
   typeface against structural grotesque clarity, generated entirely through
   code." Media: `[ Placeholder: festival identity in motion, looping ]`.
2. "(02) Café Lumen Posters" — "A poster series generated from the data of
   the music itself; frequency bands mapped to form, colour, and density.
   No two posters are the same." Media:
   `[ Placeholder: generated poster wall, portrait ]` (portrait aspect,
   roughly 2:3).
3. "(03) Voxel Harbor" — "A digital platform for a game studio working
   between voxel worlds and machine intelligence; pixel type, monochrome
   palette, glitch as texture rather than error." Media:
   `[ Placeholder: voxel world key art, 16:9 ]`.

Each entry: mono index "(0n)", grotesque title, paragraph, and a
"View project details" hover-fill link. Media sits in a rounded
(`0.25rem`) clipped frame; a subdivided "quadtree" style reveal (the image
resolving through recursive rectangular subdivisions) is the signature
treatment — implement it as a labelled placeholder effect if a real
subdivision renderer is out of scope, and say so in the placeholder label.
Project blocks fade with a `1000ms` expo-out opacity transition (measured in
CSS; see §8A). A sticky difference-blend label card may overlay the active
project: full-width, justified grotesque text at large size naming the
project, pointer-events none, hidden on small screens.

Between projects and awards, a dark interlude title reads
"Made / With / Care / And / A / Lot / Of / Code" using the same parallax
mechanism.

## §8 Awards ledger

Dark section, parallax title "Awards / & / Achievements". Below it, a
tabular ledger on the 12-column subgrid with a header row —
"Project / Organisation / Awards / Year" — followed by grouped rows. Each
row: project name (3 columns), organisation, award name, year, baseline
aligned, small vertical padding. Child rows (multiple awards for one
project) leave the project cell empty. Every cell carries the hover fill:
hovering a cell wipes a dim-foreground block in from the left and flips the
text to the background colour (`300ms` measured; see §8A).

Fictional rows (invented organisations and awards):

- Vector & Void — Northlight Design Index — Site of the Day — 2026
- (child) — Northlight Design Index — Honourable Mention — 2026
- (child) — Circuit Awards — Special Kudos — 2026
- Pulsefield Festival — Circuit Awards — Special Kudos — 2026
- Who Owns the Signal — Circuit Awards — Special Kudos — 2025
- Voxel Harbor — Northlight Design Index — Honourable Mention — 2024
- (child) — Circuit Awards — Special Kudos — 2024
- Climate Ledger — Northlight Design Index — Honourable Mention — 2023
- Atelier Renard — Northlight Design Index — Site of the Day — 2022
- (child) — Pixel Guild — Merit, Portfolios — 2022

## §9 Closing marquee and footer

A closing parallax title reads "Good / Work / Tends / To / Get / Noticed".
Then an 8vh-tall marquee band: a horizontally scrolling strip (the strip is
offset by −33.333% and loops seamlessly; keyframes translate from `0` to
`translate3d(-100%, 0, 0)`) carrying repeated grotesque text such as
"Code-Driven Design Studio Between Northport & Solmar —". The band is a
link; on hover its colours invert (dark background, light text) with a
`1000ms` expo-out transition on colour and background (measured in CSS).
The marquee loop duration was not recorded; choose a slow, constant speed
and pause it under `prefers-reduced-motion`.

The footer repeats the fixed rail content in-flow: social labels, email
`hello@vectorandvoid.example`, "Privacy", and the line "Studio Sounds /
Code-Driven Design Studio Between Northport & Solmar", all hover-fill links,
mono type, on near-black.

## §10 Film grain overlay

A fixed, pointer-events-none grain layer sits above everything: an
oversized square (viewport max dimension plus `20rem`, offset −10rem),
repeating noise texture placeholder, opacity `0.3`, `mix-blend-mode:
hard-light`, animated by a stepped keyframe loop — `2000ms`, `steps(1)`,
infinite — jumping through eleven translate/rotate positions (e.g.
`translate3d(0, 9rem, 0) rotate(0)`, `translate3d(-1rem, -4rem, 0)
rotate(90deg)`, … `translate3d(-7rem, 0, 0) rotate(360deg)`). It must never
intercept clicks or text selection, and it stops under reduced motion.

## §8A Motion Table

Measured rows only. "Rendered" rows were observed starting in a real
browser at desktop 1440×900 and mobile 390×844; "CSS" rows are values
measured in the site's stylesheet. Anything else is not recorded.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load / pointer leaves | Every hover-fill link, button, and ledger cell (`::after`) | Fill block wipes out, origin right, `scaleX(1 → 0)`, text colour restores | 300ms (some elements 400ms / 500ms / 600ms) | `cubic-bezier(0, 1, 0, 1)` per keyframe | Rendered, both viewports |
| Hover / focus | Hover-fill links, buttons, ledger cells (`::after`) | Fill block wipes in, origin left, `scaleX(0 → 1)`, text flips to background colour | 300ms (some elements 400ms / 500ms / 600ms) | `cubic-bezier(0, 1, 0, 1)` | Rendered, both viewports |
| Scroll | Parallax section titles | Vertical travel against scroll progress, clamped ≈60dvh, words offset ≈40dvh | 100ms smoothing transition on transform | `cubic-bezier(0, 1, 1, 1)` | Rendered, both viewports |
| Media ready | Experiment tiles / video placeholders | Opacity fade-in | 500ms | `cubic-bezier(0, 1, 1, 1)` | Rendered, both viewports |
| Continuous | Film-grain overlay | Stepped translate/rotate jumps through 11 keyframe positions, infinite | 2000ms loop | `steps(1)` | Rendered, both viewports |
| Scroll into view | Project entries | Opacity fade | 1000ms | `cubic-bezier(0, 1, 0, 1)` | CSS |
| Hover | Marquee band link | Colour/background inversion | 1000ms | `cubic-bezier(0, 1, 0, 1)` | CSS |
| Hover | Accordion-style header triggers | Colour change | 250ms | `cubic-bezier(0, 1, 1, 1)` | CSS |
| Reveal | Line-masked text lines | Transform settle with per-line delay variable; opacity snaps | 5000ms transform, 0ms opacity | `cubic-bezier(0, 1, 0, 1)` | CSS |
| Continuous | Marquee strip | `translate3d(0,0,0) → translate3d(-100%,0,0)` loop | not recorded | linear (assumed; not recorded) | CSS keyframes only |
| Click | Intro gate dismissal | Gate removal revealing hero | not recorded | not recorded | not recorded |
| Scroll | Experiment tile parallax drift | Vertical translation tied to section progress | not recorded (scroll-linked) | not recorded | CSS variable-driven |
| Load | Wordmark / hero entrance choreography | not recorded | not recorded | not recorded | not recorded |

Notes: hover-fill durations vary by element size/role — 300ms is the common
case, with 400ms, 500ms, and 600ms variants measured on larger elements;
assign longer durations to larger targets. No entrance animation beyond the
rows above was observed starting; do not add fade-up-on-scroll reveals to
body copy.

## Responsive

Measured breakpoints: `1512px`, `1280px`, `1024px`, `768px`, `640px`, and
`584px`. The type scale steps down as width shrinks (scale factors `0.95`,
`0.9`, `0.8`), page padding drops from `1rem` to `0.5rem`, and grid gap from
`0.625rem` to `0.5rem`. Section titles grow from `10vw` to `15vw` on narrow
screens. Manifesto columns go 3 → 4 → 6 → 12 column spans. The sticky
project label card is hidden on small screens. The intro bottom row steps
from large to standard to small type. Honest limits: exact per-breakpoint
column spans for the project list and experiment tiles, and the mobile
navigation arrangement beyond the fixed bar, were not fully verified;
implement sensible collapses (projects and tiles stacking to wider spans,
nav links remaining right-aligned and tappable at ≥44px) and keep the
difference-blend bar and grain overlay working at 390px width without
horizontal scroll.

## What does not exist

- No cookie/consent banner, no newsletter capture, no chat widget.
- No pricing, services table, team grid, blog, or case-study subpages —
  project links are placeholders (`#` or `.example` targets).
- No search, filtering, or sorting on the awards ledger.
- No light/dark toggle; theme is per-section and fixed.
- No sound, despite the "Studio Sounds" label; nothing autoplays audio.
- No real photography, video, logos, or brand assets — placeholders only.

## Build

Single static page (HTML/CSS/JS, no build step required). Structure:
grain overlay, intro gate, fixed nav, fixed footer rail, then sections in
order — experiments (dark), manifesto (light), projects intro + list
(light), interlude title (dark), awards (dark), closing title + marquee +
footer (dark). Use CSS variables for palette, type scale, padding, gap, and
easing tokens exactly as §1. Implement hover fill with an `::after` block
(`scaleX` keyframes, transform-origin left on enter, right on leave,
`forwards` fill, radius `0.15rem`, text colour flipping via a variable).
Drive parallax titles and tile drift from scroll progress with
`requestAnimationFrame` or scroll listeners writing CSS variables; keep the
`100ms` smoothing transition on titles. Clock readouts update every minute.
Intro gate: button semantics, dismiss on click/Enter/Escape, then remove
from the accessibility tree. All placeholder media are labelled boxes with
the stated aspect ratios and the deep layered shadow on experiment tiles.

## Verify

- Load at 1440×900: intro gate covers viewport; dismiss it; nav and footer
  rail visible and legible over both dark and light sections.
- Hover every nav link, footer link, and several ledger cells: fill wipes
  in from the left in ~300ms with expo-out easing, wipes out to the right
  on leave; keyboard focus shows the same effect.
- Scroll the full page: each section title travels against scroll with
  word-level offset and no horizontal overflow; experiment tiles drift and
  fade in; grain overlay animates in stepped jumps and never blocks clicks.
- Check themes alternate dark → light → light → dark with correct variable
  swaps and no hard-coded section colours.
- Resize to 390×844: titles at `15vw`, manifesto single column, padding
  `0.5rem`, no horizontal scroll, nav still usable, sticky label card gone.
- Enable `prefers-reduced-motion`: grain, marquee, and parallax stop;
  content remains complete and readable.
- Confirm no real brand names, no non-`.example` contact links, no cookie
  banner, and no external media requests.
