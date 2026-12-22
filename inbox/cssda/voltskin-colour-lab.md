---
title: Voltskin Colour Lab
sourceUrl: https://explore.auravinyl.com
siteType: Shopping & Retail
author: tole
tags: car wrap, colour explorer, configurator, dark interface, catalogue
---

# Voltskin Colour Lab

## Role

You are a front-end developer building a single-screen, app-like product
configurator for a fictional vehicle-wrap film brand. The whole experience is
one full-viewport tool, not a scrolling marketing page: a large stage showing
a car in a studio scene, a colour catalogue panel beside it, and a small set
of floating controls. Everything the visitor does — browsing hundreds of film
colours, previewing a colour on the car, switching scenes, checking the time
of day, opening photos — happens inside this one screen without page
navigation.

## Goal

Recreate the feel of a professional wrap-film colour explorer: a near-black,
technical, instrument-panel interface where the car and the film colours carry
all of the colour, and the chrome around them stays monochrome except for one
acid-yellow signal accent. The visitor should be able to scan a large colour
library quickly, search and filter it, select a colour and see it applied to
the stage car, collapse the catalogue into a slim rail, open a photo gallery
for the selected finish, and start a "try it on your own car" flow. On a
phone the same tool becomes a full-screen stage with a bottom control bar and
a slide-over colour drawer.

## Rules

- One screen only. The layout is exactly the viewport height; the page itself
  never scrolls. Only inner panels (the colour grid, popovers, the gallery)
  scroll internally.
- Fictional content throughout: invent the brand, colour names, collection
  names, car model names, prices and copy. Do not use any real brand, model
  or product names.
- The car stage and every photograph are labelled placeholder boxes (for
  example "Placeholder: studio car, three-quarter front view") with a flat
  fill that changes to the selected colour family. No external images.
- Colour swatches are flat colour fills with a subtle texture label; each
  tile is a square placeholder, never a photographic asset.
- No cookie banner, consent bar, newsletter pop-up or marketing modal of any
  kind.
- Square corners almost everywhere. Pills are reserved for the search field
  and small floating buttons; panels, tiles, cards and drawers are sharp
  rectangles with hairline borders.
- Motion is functional and short: fades and slides measured in the motion
  table below. Respect prefers-reduced-motion by removing transitions and
  looping cues entirely.
- Contact details, if shown at all, use .example addresses only, for example
  studio@voltskin.example.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Page and stage background: #0a0a0a
- Raised panel background (drawer, popovers, mobile bar): #161616
- Primary text: #f5f5f5
- Secondary text and muted labels: #a3a3a3
- Hairline borders and dividers: #262626
- Signal accent (selected states, key labels, primary button, logo mark):
  #e3fc02
- Danger / error accent, used sparingly: #ff5a4f

Everything else is derived from these: floating controls sit on a slightly
translucent version of the raised panel colour with a 16px backdrop blur and
a faint light border; the stage has a soft top-and-bottom dark gradient
shade so floating labels stay readable over the car placeholder. Film
swatches themselves are the only other colours on screen and come from the
fictional catalogue data, not from the interface palette.

Typography is two voices. A grotesque sans with tight, slightly condensed
proportions carries headings, colour names and buttons, mostly at weight 700
to 800. A monospace carries the technical layer: counts, codes, keyboard
hints, small labels and metadata. The interface text is small and dense —
body text around 13px to 16px, labels and metadata at 10px to 12px — and
small labels are very often uppercase with wide letter-spacing (around
0.12em), weight 800, sometimes in the signal accent. Large display type is
deliberately absent; the biggest text is a colour name on a card at roughly
18px to 28px. Numbers (colour counts, prices, codes) should use tabular
figures so columns of metadata line up.

## §2 Overall shell and stage

The shell is a full-viewport grid: a fixed-width catalogue drawer on the
left (about 420px wide, narrowing to about 360px at intermediate widths) and
the stage filling the rest. The stage is a placeholder scene: a large car
silhouette placeholder centred in a studio environment placeholder, with the
selected film colour washed over the car body area. A soft dark gradient
shade darkens the top and bottom edges of the stage. The stage itself does
not scroll and does not accept text selection; dragging on it is reserved
for rotating or panning the view (in the replica, a drag may simply shift
the placeholder slightly — the exact 3D behaviour is not recorded).

On first load there is a brief loading state: a thin progress bar in the
signal accent on black, then the interface enters. Chrome elements fade and
rise into place in a staggered entrance (see motion table); the stage hint
appears after the entrance. A centred stage hint — a short line of text such
as "Drag to look around" — fades in over the stage, gently pulses its
colour between primary and muted text on a slow loop, and fades away once
the visitor interacts. Do not replicate any third-party loading branding;
the progress bar and a simple fictional wordmark are enough.

## §3 Catalogue drawer

The drawer is a raised-panel column with a hairline right border, containing
from top to bottom:

1. A header row: fictional wordmark on the left, a small square icon button
   (collapse) on the right. Labels in the header are 10px to 12px uppercase
   mono or heavy sans.
2. A pill-shaped search field, about 40px tall, dark sunken fill, hairline
   border that brightens on focus. Inside it: a small uppercase signal-
   coloured key label on the left (for example "FIND"), the text input with
   a muted placeholder such as "Search 800+ colours", and a tiny bordered
   keyboard-hint chip on the right.
3. A row of hue filter chips: small 19px square swatches in a tight row
   with 3px gaps, each a flat hue fill with a faint border; the active chip
   gets a 2px signal-accent outline offset by 1px. Beside them, collection
   filter controls (for example "All finishes", "Gloss", "Matte", "Satin",
   "Colour-shift") as small text buttons or a compact menu.
4. The colour grid: a scrolling grid of square tiles. Each tile is a square
   swatch placeholder (flat fill, slight scale-up of the inner fill on
   hover) with the colour name and a mono code beneath or overlaid, in
   11px to 13px text. The selected tile carries a 2px signal-accent inset
   border. Tiles stagger in with a small per-tile delay when the drawer
   opens or the filter changes. The grid scrolls internally with a thin,
   unobtrusive scrollbar.
5. A footer strip with a count in mono type (for example "831 colours") and
   a small link such as "Order a sample book" pointing to a .example
   address.

The drawer can collapse into a slim rail about 84px wide: the full panel
fades and slides away while a vertical rail fades in, showing the logo mark
(a signal-coloured square glyph), a column of small square colour tiles for
recently viewed or featured colours, and icon buttons. Rail tiles start
slightly offset to the left and transparent, then settle in. Expanding
reverses the exchange. The two states cross-fade; they never both show at
full opacity.

## §4 Floating toolbar and scene controls

Top-right of the stage floats a toolbar row with 6px gaps, sitting above the
stage shade:

- A segmented scene switch (for example "Studio" / "Street" / "Garage") in
  a translucent blurred pill or rectangle; the active segment is filled or
  signal-coloured text.
- A time-of-day control attached to the scene switch: opening it reveals a
  vertical track (roughly 72px to 176px tall depending on viewport height)
  with tick marks and a draggable handle, labelled with mono times, letting
  the visitor sweep the stage lighting from morning to night. In the
  replica, moving it shifts the stage placeholder's brightness and the
  shade gradient.
- A car-model button showing the current fictional model name with a
  chevron; it opens a menu (about 260px wide, max-height about 520px,
  internally scrolling) grouping fictional models by body type, each row a
  name plus a small mono tag. Selecting a model swaps the stage placeholder
  label.
- A "Try it on your car" button, about 36px tall, translucent blurred
  background, 12px bold text, with a small pulsing dot or "NEW" tag. The
  dot pulses on a slow loop (opacity and scale). Clicking opens the try-on
  panel described below.

All floating controls share the same material: translucent raised-panel
fill, 16px backdrop blur, faint light hairline border, deep soft shadow,
square or near-square corners. Hover states brighten the border or shift
text to the signal accent over the standard fast duration.

## §5 Colour card and detail

Selecting a colour updates a detail card anchored near the bottom of the
stage (or at the foot of the drawer on narrow screens). The card shows: the
colour name in 18px to 28px heavy sans with tight letter-spacing, its mono
code and finish (for example "VK-214 · Satin"), a short fictional
description line in secondary text, a price line such as "From £1,450
fitted" (fictional), and two actions — a primary signal-filled button
("Order samples") with near-black text, and a secondary outline button
("Find an installer"). A "Photos" button with a count (for example "Photos
5") opens the gallery. The card is a floating panel with the same blurred
material as the toolbar; when the colour changes, its text cross-fades
quickly rather than sliding.

## §6 Photo gallery

The gallery is a full-screen overlay above everything: a near-opaque black
backdrop (slightly more transparent on mobile), a large central photo
placeholder, and a strip or column of thumbnails. Opening it animates the
main photo in from the thumbnail's position — it starts translated toward
the thumbnail, scaled down to about a fifth of its size, rotates a few
degrees mid-flight (about 3 degrees at 30% of the journey) and settles
square; thumbnails fade and slide in from their own offset with a slight
rotation. Closing reverses the flight back toward the thumbnail while
fading. A close button and prev/next arrows sit in the corners as small
square icon buttons; a mono counter (for example "2 / 5") sits at the
bottom. Keyboard arrows and Escape work. The gallery never scrolls the page
behind it.

## §7 Try-on panel and lead form

The try-on panel is a popover about 340px wide anchored under the toolbar
(top-right, offset about 58px from the top), raised-panel fill, hairline
border, deep shadow, internally scrolling if needed. It explains the
fictional upload flow in two or three short lines, shows a dashed drop zone
placeholder ("Drop a photo of your car"), and a primary button. The drop
zone border brightens on drag-over. A subtle sheen sweeps across the
primary button or panel header on a slow infinite loop. Submitting opens a
simple lead form dialog: name, email (placeholder ending in .example),
postcode or city, and a consent-free submit button — no marketing checkbox
wall. Errors use the danger accent with a short message under the field.
Success swaps the dialog content to a confirmation line and a mono
reference code. A small toast confirms actions such as "Sample pack added"
at the bottom of the screen, fading in and out.

## §8A Motion Table

Timings below are measured values. Rendered capture confirmed the mobile
stage hint, drawer, tray and drop-zone transitions and the loading progress
bar; desktop rendered capture recorded no animation events (the page
context was replaced during load), so desktop-only rows rest on measured
stylesheet values. Anything not measured is marked not recorded; do not
invent durations for it.

| Element / trigger | Effect | Duration | Easing | Notes |
| --- | --- | --- | --- | --- |
| Loading progress bar | Width grows in steps | 300ms per step | ease-out | Loader only; excluded from genuine interface motion count |
| Shell entrance (toolbar, hint, dock items) | Fade in while rising from an offset | 900ms | cubic-bezier(0.16, 1, 0.3, 1) | Staggered: base delay about 1100ms plus about 90ms per item |
| Stage hint appear | Opacity 0 to 1 | 400ms | cubic-bezier(0.4, 0, 0.2, 1) | Confirmed in rendered capture |
| Stage hint dismiss | Opacity 1 to 0, then visibility flips after 600ms | 600ms | linear | Confirmed in rendered capture |
| Stage hint text cue | Colour pulses primary to muted and back | 5600ms loop | cubic-bezier(0.4, 0, 0.2, 1) | Infinite; two spans offset by half a cycle |
| Drawer full panel collapse | Opacity and slide, 60ms delay on fade | 320ms fade / 520ms slide | standard / cubic-bezier(0.16, 1, 0.3, 1) | Desktop rail exchange |
| Rail appear | Opacity fade in | 180ms | cubic-bezier(0.4, 0, 0.2, 1) | Rail tiles offset -18px, settle over 140ms |
| Colour tiles stagger in | Opacity and rise, per-tile delay 90ms + index × 34ms | 360ms fade / 560ms rise | standard / ease-out curve | When drawer opens |
| Colour tile inner fill hover | Scale from 1.35 resting crop | 400ms | cubic-bezier(0.16, 1, 0.3, 1) | Hover-capable devices only |
| Mobile tray / drawer slide | Transform slide, stacking order flips after | 420ms | cubic-bezier(0.16, 1, 0.3, 1) | Confirmed in rendered capture |
| Mobile hint tray | Transform slide | 700ms | cubic-bezier(0.16, 1, 0.3, 1) | Confirmed in rendered capture |
| Popovers (try-on, menus, time-of-day) | Opacity fade, visibility flips after | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | The standard fast duration used across the interface |
| Buttons and links hover | Background, border and text colour | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | |
| Drop zone drag-over | Border colour brightens | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | Confirmed in rendered capture |
| Gallery open, main photo | Flies from thumbnail: translate, scale from about 0.2, rotate 3deg at 30% | 400ms | cubic-bezier(0.215, 0.61, 0.355, 1) | |
| Gallery open, thumbnails | Fade and slide from offset, rotate 6deg to 0, scale 0.4 to 1 | 340ms | cubic-bezier(0.215, 0.61, 0.355, 1) | Opacity full by 18% |
| Gallery backdrop fade in | Opacity | 240ms | cubic-bezier(0.4, 0, 0.2, 1) | |
| Gallery close, main photo | Flies back to thumbnail, rotate 3deg at 55%, fades near the end | 380ms, 30ms delay | cubic-bezier(0.645, 0.045, 0.355, 1) | Fade curve is stepped, mostly late |
| Gallery close, backdrop | Opacity to 0, 80ms delay | 300ms | cubic-bezier(0.4, 0, 0.2, 1) | |
| Try-on button dot | Pulse opacity 1 to 0.45, scale 1 to 0.7 | 1200ms loop | cubic-bezier(0.4, 0, 0.2, 1) | Infinite |
| Try-on sheen | Background position sweep | 1800ms loop | cubic-bezier(0.4, 0, 0.2, 1) | Infinite |
| Search field focus | Border colour brightens | not recorded | not recorded | State change observed in styles; no separate timing measured |
| Stage drag / rotate | Car view moves | not recorded | not recorded | Canvas behaviour; do not invent |
| Colour change on stage | Film colour cross-fades on car | not recorded | not recorded | A 650ms angled "squeegee" wipe variable exists in styles; whether it drives this change is not recorded |

Reduced motion: at prefers-reduced-motion, transitions and the looping cue,
pulse and sheen animations are removed; state changes become instant.

## Responsive

The measured breakpoints are 1179px, 900px, 560px and 359px, plus
hover-capable versus touch variants.

- Above 1179px: full layout — 420px drawer, stage beside it, toolbar
  top-right, detail card floating over the stage.
- 901px to 1179px: drawer narrows to about 360px; everything else holds.
  This range is breakpoint-inferred from stylesheet values; rendered
  capture covered desktop 1440px and mobile 390px only, and the desktop
  capture recorded no animation events, so mid-width behaviour is inferred,
  not observed.
- 900px and below: the stage goes full-screen and the drawer becomes a
  full-screen slide-over (hidden by default, sliding in over 420ms when
  "View all colours" is tapped). A bottom mobile bar appears, about 150px
  tall plus safe-area inset: a tab row ("View all colours" with the colour
  count and a chevron, "Photos" with its count), then a row of three
  actions (primary signal button plus two outline buttons). The toolbar
  stretches across the top with the scene switch first. The try-on popover
  becomes a near-full-width sheet inset 10px from each side.
- 560px to 900px: the mobile bar content is centred in a 640px column.
- 560px and below: menus and popovers inset tighter (10px), car menu
  max-height shrinks.
- 359px and below: smallest labels and paddings tighten further; nothing
  may overflow horizontally.

Touch targets are at least about 44px where the layout allows. Safe-area
insets are respected on all edges in the mobile layout.

## What does not exist

- No scrolling marketing page, hero section, footer sitemap or blog.
- No cookie or consent banner, and no newsletter pop-up.
- No account system, login, basket or checkout; ordering is a lead form and
  sample request only.
- No real car photography, real film swatch photography or brand logos —
  labelled placeholders only.
- No light theme; the interface is dark at every width.
- No rounded cards or soft shadows on panels; corners are square and
  separation comes from hairlines and the one deep floating shadow.
- No autoplay video or sound.

## Build

Build a single-page app with a component structure mirroring the regions
above: shell, stage, drawer with search, hue chips and colour grid, rail,
toolbar with scene switch, time-of-day and car menu, colour card, gallery
overlay, try-on popover, lead form dialog and toast. Seed it with a
fictional catalogue of at least 120 colours across four finishes so search,
hue filtering and the count feel real; generate swatch fills procedurally
from hue, saturation and lightness values stored per colour. State is small:
selected colour, drawer open or railed, scene, time of day, car model,
gallery open and index, try-on open. Keep the stage as a labelled
placeholder whose body fill follows the selected colour. Implement the
motion table exactly, including the gallery flight using measured thumbnail
positions, and gate all of it behind prefers-reduced-motion. Keyboard:
search focus shortcut, arrow keys in the grid and gallery, Escape closes
the topmost layer. All links point to .example addresses.

## Verify

- At 1440px wide, the drawer, stage, toolbar and colour card are all
  visible without page scroll; collapsing the drawer swaps to the 84px rail
  with the cross-fade timings in the table.
- Selecting a tile moves the signal inset border, updates the card name,
  code and price, and recolours the stage placeholder.
- Search filters the grid and the mono count updates; hue chips filter by
  family and show the signal outline on the active chip.
- The gallery opens with the photo flying from its thumbnail (400ms) and
  closes flying back (380ms); counter and arrows work; Escape closes.
- At 390px wide, the stage is full-screen, the bottom bar shows the colour
  tab, photos tab and three actions, and the drawer slides over the stage
  in 420ms.
- Stage hint fades in at 400ms, pulses on the 5600ms loop, and dismisses
  over 600ms after first interaction.
- With prefers-reduced-motion enabled, no looping or sliding animation
  plays and every state change is instant.
- No real brand names, no external images, no consent banner, and only the
  seven palette values above appear in interface chrome.
