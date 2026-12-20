---
title: Fern Hollow — A Creative Practice in the Woods
sourceUrl: https://www.shirakaba.studio
siteType: Agency & Studio
author: agot
tags: creative studio, forest mode, collage homepage, giant wordmark, page transitions
---

# Fern Hollow — A Creative Practice in the Woods

## Role

You are a senior front-end engineer rebuilding the homepage of a
fictional small creative studio that works from a house in the
woods. The reference is a single, almost wordless screen: a giant
full-width wordmark, one centred tagline, a scattered collage of
thirteen cut-out objects from past projects, and a bottom bar that
carries a theme switch, the navigation and a colophon. Everything
below is measured — hex values, clamp() type scales, percentage
collage coordinates, millisecond timings and easing curves — so the
rebuild can match the composition and motion closely while every
name, object and sentence stays invented.

## Goal

Build one viewport-height homepage (it may grow slightly taller on
small screens) on a black background with paper-white text. The
studio wordmark spans the full width at the top. Under it, a centred
tagline reads "A creative practice © ∞" in a large fluid size. The
middle of the screen is a collage stage: thirteen project artefacts
(a cap, a wooden house, a race car, a snack bag, a sticker, a coffee
cup, a key tag, a magazine, a tobacco pack, a small parcel, a phone,
an ice-cream cup, a business card) absolutely positioned by
percentage coordinates, each lifting and tilting slightly on hover.
The bottom bar holds a "Forest Mode ♫" switch on the left, an email
link plus five navigation pills in the middle, and a two-line
colophon on the right. Flipping Forest Mode turns the foreground
vivid green, swaps the wordmark for a forest-textured variant with
a WebGL dither effect that reacts to the mouse, and starts ambient
woodland audio chosen by time of day. Navigating to a sibling page
fades the stage out and the next page's stage in, with the bottom
bar sliding down and back up when the page theme changes.

## Rules

- Fictional content only: the studio is "Fern Hollow"; the collage
  objects, email address and colophon are the invented ones below.
  Never reintroduce a real studio, client, product or place name.
- No prices, no currency symbols or codes. Counts that read as
  amounts are written as words.
- The contact address uses the reserved example domain and sits
  mid-sentence in prose, for example: write to
  hello@fernhollow.example for new work. The bottom-bar link itself
  shows the same address as its label.
- Collage imagery is labelled placeholder artwork: flat cut-out
  style illustrations with transparent backgrounds and descriptive
  alt text. The magazine cover shows an abstract portrait
  placeholder, never a photograph of a real person.
- Forest Mode is a switch (`role="switch"`, `aria-checked`), not a
  checkbox; its state persists across visits and is applied before
  first paint to avoid a flash.
- Audio never autoplays: it starts only from the Forest Mode switch
  gesture, and stops when the mode is switched off.
- Motion values come from section 8A. Where the table says "not
  recorded", use a restrained default and comment the gap.

# Replica Specification

## §1 Palette and type

Colour tokens:

- `--color-paper: #f1f1f1` — foreground on the home page.
- `--color-ink: #151411` — foreground on light sibling pages.
- `--color-black: #000000` — home background; text on highlighted
  navigation pills.
- `--color-forest: #0ac001` — Forest Mode foreground on home;
  background on sibling pages when Forest Mode is on.
- `--color-terracotta: #bd7d5d` — ethos-page background.
- `--color-sky: #8cbdde` — studio-page background.
- `--color-red: #e83d2e` — press-page background.
- `--color-magenta: #ff41d9` — ethos navigation highlight.
- Home accents: toggle border `#09ab00`, toggle knob `#ff282b`,
  navigation highlight `#39ff14`. Ethos: border `#0098ff`, knob
  `#ff169a`, highlight `--color-magenta`. Studio: border `#09ab00`,
  knob `#ff282b`, highlight `#f2ff3d`. Press: border `#0098ff`,
  knob `#09ab00`, highlight `#0098ff`.
- Switch track resting background `#e5e5e5`, hover `#ffffff`.

The page root carries `data-page` (home, ethos, studio, press) and
`data-phase` (initial, entering, leaving) attributes; `--bg` and
`--fg` resolve from the page token pair, and the root transitions
`background-color` and `color` over 350ms when they change. Forest
Mode sets `data-forest="on"` on the html element: on home only the
foreground becomes `--color-forest`; on sibling pages the
background becomes `--color-forest`.

Typography. Two families: a premium grotesque sans for interface
text (substitute a free grotesque such as "Inter" or "Archivo",
weights regular through black) and a slightly quirky serif-flavoured
display sans for the tagline and large text (substitute a free
display face with similar warmth). Type scale, measured:

- Tagline: `font-size: clamp(0.8rem, 3.1vw, 4.25rem);
  line-height: 1.2; letter-spacing: -0.01em; font-weight: 400`,
  centred.
- Display (sibling headlines): `clamp(2.5rem, 4.75vw, 5.125rem)`,
  line-height `0.95`, letter-spacing `-0.04em`.
- Large body: `clamp(1.625rem, 2.43vw, 2.625rem)`, line-height
  `1.05`, letter-spacing `-0.03em`.
- Navigation: `clamp(0.8125rem, calc(0.4375rem + 0.405vw), 1rem)`,
  line-height `1.2`, letter-spacing `0.02em`, weight semibold,
  uppercase.
- Small: `1rem`, line-height `1.2`, letter-spacing `-0.01em`.
- Blurb: `1rem`, line-height `1.3125`, weight medium, normal case
  with the studio name uppercased inside it.

Spacing: gutter `10px` on small screens, `16px` from the medium
breakpoint up; grid gap `10px`; touch target minimum `44px`.
Easing tokens: `--ease-out-strong: cubic-bezier(0.23, 1, 0.32, 1)`;
`--ease-in-out-strong: cubic-bezier(0.77, 0, 0.175, 1)`;
`--ease-spring: cubic-bezier(0.3, 1.3, 0.6, 1)`; press duration
`140ms`; default transition duration `250ms` with
`cubic-bezier(0.4, 0, 0.2, 1)` timing where the `ease` keyword is
not stated. Border radius is nearly absent: navigation pills
`2px`, switch track and knob fully round.

## §2 Page shell and wordmark header

The shell is `display: flex; flex-direction: column; min-height:
100dvh; background: var(--bg); color: var(--fg)`. A skip link
("Skip to content") is visually hidden until focus, then fixed at
`left: 1rem; top: 1rem; z-index: 50` with foreground background,
background-coloured text, `padding: 0.5rem 1rem`, small medium
type. Focus outlines are `2px solid` current colour with
`outline-offset: 3px`.

The header (stage-logo) pads `padding-top: clamp(0.75rem, 1.75vw,
2.5rem)` and the gutter horizontally (`8px` on mobile). Inside, a
home link contains a visually hidden studio name and a relative
block holding four stacked wordmark layers, all full width:

- Standard wordmark: inline SVG, viewBox `0 0 1631 229`,
  `fill: currentColor`, the letters drawn as one bold custom
  wordmark reading "FERN HOLLOW" (draw simple bold letterforms; do
  not trace any real logo).
- Forest wordmark: an image layer absolutely positioned at
  `top: -9.7%; left: -0.96%; width: 102.62%`, aspect ratio
  `1675/284`, opacity zero by default.
- Dither layer: same geometry, `image-rendering: pixelated`,
  masked by the forest wordmark shape, opacity zero; a WebGL
  canvas renders an ordered Bayer-eight dither of the wordmark
  whose density dips around the mouse position.
- Stroke layer: same geometry, an outlined echo of the wordmark
  built from repeated offset masks, opacity zero.

All four layers transition opacity over 350ms. In Forest Mode the
standard layer fades to zero and the forest and dither layers fade
in; when the dither canvas is active it replaces the flat forest
layer, and the stroke layer appears above it. The dither runs only
on the home page, only with Forest Mode on, only on hover-capable
devices, only while the tab is visible, and never under
reduced-motion. Exact shader parameters beyond the Bayer-eight
ordered dither, three opacity steps and a mouse-strength dip were
not recorded; implement that description and comment the rest.

Below the wordmark, the main region (stage-content, `flex: 1`,
display font family) holds the centred tagline with
`margin-top: clamp(1rem, 3.4vw, 4.5rem)`, then the collage. A
one-line blurb — "FERN HOLLOW is a creative practice in the
woods." with the name uppercased — appears in the bottom bar on
smaller screens and is hidden on the home page at and below the
large breakpoint in the bar (it is `lg:hidden` in the reference
markup while a home-specific rule also hides it under 1024px;
implement: visible only below the large breakpoint on sibling
pages, hidden on home).

## §3 Collage stage

The collage container is `flex: auto; margin-top: clamp(0.5rem,
1.2vw, 1.5rem); padding-bottom: clamp(2rem, 3.5vw, 5rem);
pointer-events: none`. The stage inside is `position: relative;
width: 100%; aspect-ratio: 1728/694`. Each of the thirteen items
is a list item `position: absolute; left: var(--x); top: var(--y);
width: var(--w); pointer-events: auto`, image `width: 100%;
height: auto`. On mobile (max-width 767px) the stage aspect becomes
`402/622`, the collage margins become `margin-top: 1rem;
padding-bottom: 2.75rem`, and items use mobile coordinates
`--mx/--my/--mw`.

Measured coordinates (desktop x/y/width, then mobile x/y/width, all
percent of stage), with invented objects:

| Object placeholder | x | y | w | mx | my | mw |
|---|---|---|---|---|---|---|
| Black cap embroidered "Business" | 82.581 | 15.13 | 15.37 | 67.811 | 55.225 | 29.878 |
| Wooden house among trees | 15.972 | 54.035 | 31.276 | 34.415 | 30.696 | 60.801 |
| White race car, number eighty-one | 50.463 | 64.121 | 26.039 | 10.535 | 83.492 | 50.619 |
| Pink snack bag | 78.009 | 53.458 | 14.497 | 64.361 | 76.859 | 28.182 |
| Holographic sticker, three figures | 61.285 | 29.539 | 11.399 | 22.348 | 62.513 | 22.159 |
| Paper coffee cup | 46.181 | 33.573 | 13.869 | 4.54 | 46.932 | 26.96 |
| Red house-shaped key tag | 3.067 | 56.772 | 10.935 | 9.361 | 31.413 | 21.259 |
| Salon magazine, volume one | 29.688 | 3.026 | 19.204 | 57.883 | 1.783 | 37.333 |
| Open cigarette-style pack, orange hand | 71.412 | -1.297 | 9.705 | 44.629 | 52.788 | 18.868 |
| Small black parcel | 53.067 | 14.553 | 9.005 | 3.983 | 78.659 | 17.505 |
| Phone showing illustrated map | 3.646 | 0.432 | 11.276 | 7.306 | 0.013 | 21.92 |
| Café cup with ice-cream scoop | 14.236 | 32.565 | 11.094 | 31.015 | 17.605 | 21.567 |
| Letterpress business card | 17.477 | 4.467 | 13.35 | 34.174 | 2.045 | 25.95 |

Items overlap freely; DOM order is the stacking order (cap first,
business card last in the reference order — keep the table order).
Hovering an item transforms its image to `translateY(-2%)
rotate(-1.5deg) scale(1.03)` over 300ms with
`cubic-bezier(0.2, 0.8, 0.2, 1)`. Items are not links on the
homepage; the hover lift is the only interaction. Alt text
describes each object in the pattern "Object name, a short visual
description".

## §4 Bottom bar: switch, navigation, colophon

The footer (stage-bar) is `position: relative; z-index: 10;
display: grid; padding: clamp(1.75rem, 2.3vw, 3rem) gutter
clamp(1.375rem, 1.5vw, 1.75rem)` at large widths with columns
`minmax(0, 418fr) auto minmax(0, 520fr)` and `align-items: end`;
below large it stacks, top padding `0.75rem`, type `0.875rem` on
mobile. All bar text is navigation size, semibold, uppercase,
except the blurb.

Left cell: the Forest Mode switch — an inline-flex button, gap
`0.8em`, letter-spacing `0.02em`, uppercase, minimum height `24px`
(`44px` touch height below large). The track is `width: 51px;
height: 20px; border-radius: 999px; border: 1px solid
var(--toggle-border); background: #e5e5e5; position: relative`.
The knob is a `12px` circle, `position: absolute; left: 4px; top:
50%`, translated up half its height, background `var(--toggle-knob)`.
Label text "Forest Mode" followed by a decorative musical-note
glyph. Behaviour: the switch scales to `0.97` while pressed over
140ms ease-out-strong; the track background transitions over 250ms
ease and whitens on hover; the knob translates over 240ms
ease-spring and scales over 140ms ease-out-strong — resting at
translate-x zero, `3px` on hover, `29px` when Forest Mode is on,
`26px` when on and hovered, and scaling to `1.25` while pressed.
Toggling sets or removes `data-forest="on"` on html, persists the
choice in local storage, updates `aria-checked`, and starts or
stops the ambient audio: three loops chosen by local hour —
morning from five, day from eleven, night from eighteen — each
loudness-normalised (measured targets roughly fifty-three,
forty-four and thirty-six LUFS below full scale respectively; in
practice set gentle gains and comment the approximation), crossfaded
through a Web Audio gain stage with a silent unlock loop for mobile
browsers. Exact fade durations were not recorded; use a two-second
fade and comment it.

Middle cell: primary navigation. First the email link, then a
wrapping flex list — Home (current page), Ethos, Studio, House
(external, arrow glyph ↗, screen-reader note "opens in a new
tab"), Press, Social (external, same arrow treatment). Gaps:
`0.25rem` row, `clamp(1.25rem, 2.4vw, 3rem)` column. Each link is a
pill: `border-radius: 2px; padding: 0.5em 0.6em 0.4em; margin:
-0.5em -0.6em -0.4em` (so the highlight hugs the text without
shifting layout), with an invisible expanded hit area
(`inset: -0.5rem -0.4rem`, growing to `-0.75rem -0.5rem` on
mobile). Hover and current-page pills fill with
`var(--nav-highlight)` and, on home, text turns black. Pressed
pills scale to `0.985`. Background, colour and transform transition
over 250ms ease. The external arrow transitions colour over 250ms
ease.

Right cell: colophon, right-aligned at large widths — "Northwoods
(MI)" on one line (invent a region; do not use a real state
abbreviation pairing from the reference), then "© Fern Hollow ∞.
All rights reserved." with `margin-bottom: 0.45em` on the first
line at large widths.

## §5 Page transitions and sibling pages

Only the homepage is built in full, but its transition system must
exist so navigation feels right: implement Ethos, Studio and Press
as minimal themed placeholder pages (background and foreground from
section 1, one display headline, the same bottom bar) so transitions
can be exercised. The system: clicking an internal link sets phase
to leaving — stage-logo and stage-content fade to opacity zero over
400ms ease; if the destination theme differs, they wait with a
350ms transition delay while the bottom bar slides down
`translateY(100%)` and fades over 500ms ease-in-out-strong with
350ms delay — then navigation occurs after 400ms. The entering page
runs stage-enter (opacity zero to one) over 500ms ease-out-strong,
logo delay 60ms, content and bar delay 240ms; when the theme
changed, the bar instead transitions opacity 400ms ease and
transform 500ms ease-out-strong with 240ms delay, sliding back up.
First load (initial phase) runs stage-enter over 600ms
ease-out-strong, logo delay zero, content and bar delay 250ms —
confirmed in rendered capture at 600ms with delays zero and 250ms.
Under reduced motion, navigation is immediate and all durations
collapse (see section 8A). Smooth scrolling uses a Lenis-style
lerp (library defaults: lerp 0.1, sync-touch lerp 0.075, smooth
wheel on, touch sync off); the homepage barely scrolls, but the
sibling placeholders may. A scroll-reveal utility also exists in
the system — hidden state `opacity: 0; transform:
translateY(20px)`, shown state transitioning both over 800ms
`cubic-bezier(0.215, 0.61, 0.355, 1)` — and an ethos word cascade
rising 20px over 800ms with the same easing, delay `350ms + index
× 80ms` (340ms when entering). Use both on the ethos placeholder.

## §8A Motion Table

| Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| First load | Wordmark header opacity | 0 → 1 | 600ms, delay 0 | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered + CSS |
| First load | Content and bottom bar opacity | 0 → 1 | 600ms, delay 250ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered + CSS |
| Route enter | Wordmark header opacity | 0 → 1 | 500ms, delay 60ms | cubic-bezier(0.23, 1, 0.32, 1) | CSS measured |
| Route enter | Content / bar opacity | 0 → 1 | 500ms, delay 240ms | cubic-bezier(0.23, 1, 0.32, 1) | CSS measured |
| Route leave | Logo / content opacity | 1 → 0 (350ms delay if theme changes) | 400ms | ease | CSS measured |
| Route leave, theme change | Bottom bar opacity + transform | 1 → 0, translateY(0) → translateY(100%) | 400ms / 500ms, delay 350ms | ease / cubic-bezier(0.77, 0, 0.175, 1) | CSS measured |
| Route enter, theme change | Bottom bar opacity + transform | 0 → 1, translateY(100%) → 0 | 400ms / 500ms, delay 240ms | ease / cubic-bezier(0.23, 1, 0.32, 1) | CSS measured |
| Route leave | Navigation timing | click → route push | 400ms wait (immediate if reduced motion) | n/a | JS literal |
| Theme or Forest Mode change | Page background / colour | token pair → token pair | 350ms | not recorded (default) | CSS measured |
| Forest Mode toggle | Wordmark layers opacity | standard 1 → 0; forest/dither/stroke 0 → 1 | 350ms | not recorded (default) | CSS measured |
| Forest Mode toggle | Switch knob translate | 0 → 29px (hover 3px / 26px) | 240ms | cubic-bezier(0.3, 1.3, 0.6, 1) | CSS measured |
| Press switch | Switch scale; knob scale | 1 → 0.97; 1 → 1.25 | 140ms | cubic-bezier(0.23, 1, 0.32, 1) | CSS measured |
| Hover switch | Track background | #e5e5e5 → #ffffff | 250ms | ease | CSS measured |
| Hover collage item | Item image transform | none → translateY(-2%) rotate(-1.5deg) scale(1.03) | 300ms | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| Hover / current nav pill | Pill background, colour | transparent → highlight, text → black on home | 250ms | ease | CSS measured |
| Press nav pill | Pill transform | scale(1) → scale(0.985) | 250ms | ease | CSS measured |
| Scroll reveal | Revealed element opacity + transform | 0 / translateY(20px) → 1 / none | 800ms | cubic-bezier(0.215, 0.61, 0.355, 1) | CSS measured |
| Ethos cascade | Word / body opacity + transform | 0 / translateY(20px) → 1 / none | 800ms, delay 350ms + 80ms per index (340ms base entering) | cubic-bezier(0.215, 0.61, 0.355, 1) | CSS measured |
| Mouse move, Forest Mode, home | Dither wordmark density | Bayer-eight dither, dip near cursor | continuous, parameters not recorded | n/a | JS literal |
| Forest Mode on | Ambient audio | silent → morning/day/night loop by hour | fade not recorded | n/a | JS literal |
| Scroll | Page scroll smoothing | native → lerped | lerp 0.1, touch lerp 0.075 | n/a | JS literal (library defaults) |

Libraries: a component framework with file routing (or vanilla
with a tiny router), Tailwind-style utilities or hand-written CSS
with the tokens above, Lenis (free) for smooth scroll, Web Audio
for ambience, raw WebGL for the dither. No animation library is
required; every timed motion above is CSS.

Reduced motion is fully implemented in the reference and must be
kept: under `prefers-reduced-motion: reduce`, every transition and
animation duration collapses to 0.01ms with iteration count one —
except page background/colour and wordmark layer opacity, which
keep 200ms so theme changes remain perceptible — route navigation
becomes immediate, the dither canvas never starts, and smooth
scroll respects the preference.

## Responsive

Breakpoints measured: 40rem, 48rem, 64rem, 80rem, 96rem (Tailwind
scale), plus max-width 1023px and 767px rules. Below 64rem the
bottom bar stacks: blurb (sibling pages) max-width `17rem`,
navigation becomes a grid with `margin-top: 2.5rem`, link gaps
`clamp(0.5rem, 23.8vw - 4.86rem, 1.125rem)`, switch touch height
`44px`. At and below 767px: header horizontal padding `8px`;
tagline and display sizes switch to mobile clamps (display
`clamp(1.875rem, 9.5vw, 2.5rem)`, large `clamp(1.125rem, 4.65vw,
1.625rem)`, intro `clamp(1.75rem, 8.2vw, 2.0625rem)` line-height
one, contact `clamp(1.125rem, 5.5vw, 1.375rem)`); collage stage
aspect `402/622` with mobile coordinates from section 3; bar type
`0.875rem`. Rendered mobile capture at 390px wide showed no
horizontal overflow; page height about one thousand forty-five
pixels, so the screen scrolls slightly on phones — that is
acceptable and expected.

## What does not exist

No hero paragraph, no services list, no client-logo wall, no
project index or case-study links from the collage, no contact
form, no newsletter signup, no pricing, no team section, no blog,
no search, no language switcher, no cookie banner, no back-to-top
button, no sticky header (the wordmark scrolls away), no footer
beyond the bottom bar, and no video anywhere on the page. The
House and Social links leave the site; do not build destinations
for them. Sibling pages exist only as themed placeholders for the
transition system.

## Build

Semantic shell: skip link, header with the wordmark link (visually
hidden name plus aria-hidden layers), main with tagline and collage
list, footer bottom bar with switch, nav and colophon. Apply the
persisted Forest Mode attribute in a blocking inline script before
first paint. Collage items are list items with inline custom
properties from the coordinate table. The dither is a canvas masked
to the wordmark shape, sized to the header, device-pixel-ratio
aware, paused when hidden or when Forest Mode is off. Audio uses
three local loop placeholders (generated woodland ambience) behind
a gain node; the switch gesture unlocks the context. Keep the
whole homepage self-contained with local placeholder assets.

## Verify

Check at 1728px, 1280px, 1024px, 768px, 390px widths: no
horizontal overflow; wordmark spans the gutter width; tagline
centred at the clamp size; collage items sit at the table
coordinates on both desktop and mobile stages and lift/tilt on
hover over 300ms; first load fades logo then content/bar at 600ms
with 250ms delay; Forest Mode turns foreground green, crossfades
wordmark layers over 350ms, knob springs 29px over 240ms, dither
reacts to the mouse, audio starts only after the switch gesture
and stops on toggle off, state survives reload without a flash;
nav pills highlight on hover and current page, press scale works,
external arrows and screen-reader notes present; navigating to a
sibling page fades out over 400ms, bar slides on theme change,
entering page staggers 60ms/240ms; reduced-motion emulation
collapses motion to near-instant while theme colour still
transitions at 200ms, and navigation is immediate; keyboard focus
visible on skip link, wordmark link, switch and pills; switch
announces checked state correctly.
