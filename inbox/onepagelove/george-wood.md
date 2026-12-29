---
title: Milo Hart — Product Designer Portfolio
sourceUrl: https://www.georgewood.me
siteType: Portfolio
author: tole
tags: portfolio, bento-grid, product-designer, playful, customisable
---

# Milo Hart — Product Designer Portfolio

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page personal portfolio as a faithful, self-contained replica. The page
belongs to a fictional product designer, Milo Hart. Every name, employer,
client, testimonial and link in your build is invented placeholder content in
the spirit of the original; do not reproduce any real person's identity,
employer, clients or contact details.

## Goal

Recreate a one-page bento-grid portfolio whose entire surface is one saturated
colour field divided into hairline-bordered tiles. The visitor reads a short
introduction, glances at small live-feeling tiles (last played track, home
city), follows contact links, scans a selected-work list with awards, and
reads rotating testimonials. The signature idea is that the visitor can
redesign the page themselves: a row of colour swatches recolours the whole
site instantly, and a "More controls" panel opens a deeper customisation
drawer (custom colour, typeface, noise, sliders, randomise, reset) whose
settings persist. The build must feel like a toy that is also a serious
portfolio: crisp typography, small animated line icons, staggered tile
entrances, and a fine film-grain overlay above everything.

## Rules

- One page only. No routing, no separate project pages, no blog, no form.
- All copy is fictional. Contact links point to `hello@milo-hart.example` and
  `https://social.example/milo-hart` style `.example` destinations only.
- Media is represented by clearly labelled placeholder boxes (for example
  "Avatar placeholder", "Album artwork placeholder", "Project preview
  placeholder"). Never hotlink or invent real imagery.
- No cookie banner, consent dialog, newsletter popup, chat widget, loader
  splash screen or age gate of any kind.
- Recolouring must be genuinely functional: choosing a swatch changes the
  background colour token for every tile, the text colour flips for contrast
  where needed, and borders, icons and the grain overlay follow.
- Motion timings come only from the Motion Table in §8A. Where a timing is
  marked "not recorded", pick a tasteful value and do not claim it was
  measured.
- Respect `prefers-reduced-motion`: entrance and looping icon animations are
  disabled or reduced to opacity-only fades for visitors who request it.
- Everything must work with a keyboard: swatches, quote arrows, the control
  panel toggle and sliders are real buttons/inputs with visible focus rings
  and accessible labels such as "Set background to …", "Previous quote",
  "Next quote" and "Toggle control panel".

# Replica Specification

## §1 Palette and type

The default theme is a single electric-blue field with white text. Measured
colour values (the only hex values to use) are:

- Primary field blue: #0038FF — the default background of every tile and the
  page itself; also the browser theme colour.
- Text on colour: #FFFFFF — body text, headings, icons and hairline borders
  at reduced opacity on the default theme.
- Ink black: #000000 — the black swatch theme and text on light themes.
- Signal red: #E50000 — one of the preset swatches; also cycles through the
  animated paintbrush tip.
- Amber orange: #E28C00 — preset swatch; second step of the brush-tip cycle.
- Vivid green: #06CA1D — preset swatch; third step of the brush-tip cycle.
- Magenta: #CA06CA — preset swatch; fourth step of the brush-tip cycle.

One further preset swatch is a bright teal described in words only; when it is
selected the field becomes teal with white text. Borders are the text colour
at roughly twenty percent opacity, so the grid hairlines stay visible on every
theme. A translucent white "glass" treatment (soft fill, sheen and edge
highlight derived from the current field and text colours) is used for the
swatches, the control panel surface and floating preview cards; implement it
with colour mixing from the two theme tokens rather than fixed colours, so it
re-tints automatically when the theme changes.

Typography uses three voices, all described generically — do not ship or name
any proprietary typeface:

- Display voice: a characterful grotesque with slightly condensed, expressive
  letterforms for the designer's name and tile headings. Tight letter
  spacing, sentence case, large sizes that scale with the tile.
- Body voice: a neutral humanist sans for paragraphs and list rows, regular
  weight, comfortable line height around 1.5.
- Label voice: a monospace for eyebrow labels, counters, award notes and
  control-panel text, usually small (about 12px), sometimes uppercase with
  slight tracking.

The control panel offers several alternative typeface pairings (display, body
and mono voices swap together). Ship at least three pairings using system or
openly licensed stacks described in words — for example a grotesque pairing, a
narrow grotesque pairing and a typewriter-mono pairing — and apply the choice
through CSS variables so the whole page re-typesets instantly. Type sizes:
name roughly clamp(2.5rem, 6vw, 4.5rem); tile headings about 1.25–1.5rem;
body 1rem; labels 0.75rem. Paragraphs in the intro tile are large for body
text, around 1.125–1.25rem, because the tile is wide.

## §2 Overall layout and the bento grid

The page is a full-bleed grid with no outer margin and no centred container:
tiles butt against each other and against the viewport edges, separated only
by 1px hairlines in the translucent border colour. A fixed, pointer-events
none film-grain layer sits above the whole page at low opacity (about twenty
percent) using an inline SVG noise texture; its strength is adjustable from
the control panel. Behind the tiles a very soft colour-drift wash (a wide
multi-stop gradient masked to fade out toward the top) slowly pans across the
field; it must never reduce text legibility.

Grid structure: two columns on small screens, four columns on large screens
(1024px and up). Tile padding is generous and tokenised — about 20px
horizontal / 28px vertical on mobile, 24px horizontal from small screens, and
32px both ways on large screens. There is no page header bar in the usual
sense: a zero-height sticky header exists only as an anchor, and the first
tile itself carries the identity. The reading order of tiles is:

1. Intro tile — spans both columns on mobile; on desktop spans two columns
   and two rows, making it the dominant block at top-left.
2. Last played tile — one column, minimum height about 240px (288px on very
   wide screens).
3. Home city tile — one column, same minimum height, overflow hidden.
4. Say hello (contact) tile — full width on mobile, one column from small
   screens up.
5. Make it yours (customise) tile — full width on mobile, one column from
   small screens up, overflow hidden.
6. Selected work tile — spans two columns (half the desktop grid).
7. Kind words (testimonials) tile — spans two columns.

On desktop the four-column arrangement places the intro at top-left with the
last-played and city tiles stacked to its right in the first row band, contact
and customise beneath them, then selected work and testimonials side by side
as two half-width tiles below. Each tile is a flex column; most have a small
eyebrow label row at the top (mono label plus a tiny animated line icon on the
right) and content pushed toward the bottom, giving the grid a calm,
bottom-aligned rhythm. When a tile scrolls into view its border hairlines draw
themselves in (see §8A) and its children rise in with a per-tile stagger.

## §3 Intro tile

Content, top to bottom: a round avatar placeholder (small, about 48px) beside
or above the name; the name "Milo Hart" in the display voice, split so the
first and last name can animate word by word; the role line "Product Designer
at Northloop" (fictional employer) in a slightly smaller display size; then
three short paragraphs of fictional biography. The first paragraph explains
that Milo works on platform extensibility — helping developers and users
extend a product with apps and integrations. The second notes fifteen-plus
years in agencies specialising in commerce platforms and campaign-building
tools for brands. The third is the human note: a consistent focus on the
people actually using the thing, and a habit of noticing small details that
are easy to overlook but end up mattering. Individual words in the paragraphs
are wrapped so they can blur-and-rise in sequence on first view; a small
waving-hand line icon near the name waves on a loop, and a beating-heart icon
may punctuate the final paragraph. Keep the copy warm, plain-spoken and
British in flavour without copying any real text. Links inside the biography
(the employer name) are underlined subtly and open `.example` destinations.

## §4 Last played and home city tiles

The last-played tile has the mono eyebrow "Last played" with a small
on-air/live dot icon that gently pulses. Below, an album-artwork placeholder
box with a vinyl disc peeking out from behind its top edge: on entrance the
disc slides out from behind the sleeve, and while a track is "playing" the
disc rotates continuously. Under the artwork, show a fictional track title
and artist in two lines, plus a tiny equaliser-style status word such as
"Listening to" when active. Hovering the artwork tilts and slightly scales it
(a few degrees of counter-rotation). All track data is invented; do not call
any real music service.

The home-city tile shows the eyebrow city label "Northbridge, UK" (fictional
city) with a radar/pin line icon whose rings expand and fade on a loop, like
a location pulse. The tile background may carry a faint oversized line-art
map or skyline placeholder drawn with strokes in the border colour, clipped
by the tile's overflow. A small live-feeling detail such as local time or a
weather word ("Partly cloudy") can sit at the bottom in mono type; if you
show a clock, update it once per second from the visitor's clock and label it
clearly as local time. Keep both tiles quiet: they are texture and
personality, not information the visitor must act on.

Optional extra tiles exist in the design system — a clock tile and a
recently-watched films tile with poster placeholders — which the control
panel can swap into the grid. If you implement them, they follow the same
eyebrow-plus-icon pattern and the same entrance stagger; they are not part of
the default seven-tile layout.

## §5 Say hello contact tile

Eyebrow: "Say hello" with a small cursor-click line icon whose arrow presses
and emits a ring on a loop, hinting that the rows below are clickable. The
tile body is a vertical stack of three large link rows — "Email ↗",
"Professional network ↗" and "Social ↗" — each row separated by a hairline, set in the display
or body voice at a size clearly larger than body text. The whole row is the
link. On hover, the row's text shifts slightly, the arrow nudges diagonally,
and the row background takes a faint glass tint; the exact hover timing is in
§8A where recorded, otherwise keep it snappy and subtle. Email points to a
`.example` mailto, the social rows to `.example` profile URLs, all opening in
a new tab with appropriate rel attributes. There is no contact form anywhere
on the page.

## §6 Make it yours tile and the control panel

Eyebrow: "Make it yours". Heading copy in the spirit of "Redesign my site. I
won't take it personally." — playful permission to play. Below it, a row (or
compact grid) of square glass swatch buttons, one per preset theme: blue,
black, white, red, amber, green, teal and magenta, using the measured values
from §1 (teal in words only). Each swatch shows its colour as a glossy
rounded square, pops in with a stagger on first view, and carries the
accessible label "Set background to …". Clicking a swatch recolours the entire
page immediately — background token, text token, borders, glass surfaces,
icons and grain all follow — and the active swatch is marked with a ring or
check. A small animated paintbrush icon beside the heading dabs on a loop
while its tip cycles through red, amber, green and magenta.

Beneath the swatches, a "More controls" button (with a sliders icon) toggles
the control panel: a glass-surfaced drawer fixed to the right edge on desktop
(full height) and to the bottom on mobile, labelled for assistive technology
as "Toggle control panel". The panel contains, in small mono type:

- A custom colour picker: a saturation/brightness square with a hue slider
  beneath it, plus a close control for the picker. Picking any colour sets
  the field colour and auto-selects a readable text colour.
- A typeface selector switching the three-voice pairing described in §1.
- Sliders for grain/noise strength and for the colour-drift wash intensity,
  using slim tracks with round thumbs in the text colour.
- Toggles such as a custom cursor trail and a gloss/glass finish.
- "Randomise settings" and "Reset settings" buttons. Randomise picks a
  coherent random theme, typeface and slider values; reset returns to the
  default blue theme and default type.
- A brief "Settings saved" confirmation appears when choices persist.

Settings persist in local storage and are restored on reload. The panel
slides/fades in and out; its exact transition timing is listed in §8A only
where recorded. Closing the panel returns focus to the "More controls"
button. The panel never traps the visitor: Escape closes it, and the page
behind remains visible around it so colour changes can be judged live.

## §7 Selected work tile

Eyebrow: "Selected work". Below, a list of seven fictional projects, each row
separated by a hairline. The first three are live projects with an award note
and a "View site ↗" link; the remaining four are archived and shown muted with
the word "Archived" instead of a link. Invent project names in the spirit of
a lighting brand, a heritage clothing label, a small design studio, a
publisher, a gallery, a national sports team and a charity campaign — for
example "Hale Lighting", "Bracken & Co.", "Somewhere Studio", "Fern &
Fable", "White Room Gallery", "Team Northbridge" and "Aid Concert 30" — with
award notes such as "Design Awards ×4", "Design Awards ×3" and "Honourable
Mention". Rows are large text, name left, award note in mono, link or archived
label right. On desktop, hovering a live row summons a floating preview card
that follows the cursor: a glass-edged placeholder box labelled with the
project name, tilted very slightly, pointer-events none, appearing and
disappearing with a short fade/scale. On touch devices there is no hover
preview; rows simply act as links. Archived rows are not links and do not
show previews.

## §8 Kind words testimonial tile

Eyebrow: "Kind words". The tile shows one testimonial at a time from a set of
four fictional quotes: a former agency founder praising Milo as a design
leader with a warm, supportive management style; a staff design engineer
praising shared understanding of the codebase and polish on UI and motion; a
senior front-end engineer praising seamless collaboration and working
prototypes; and a director of digital and commerce praising positivity and a
dry sense of humour. Each quote is set in readable body text with the
attribution — invented name and role — beneath it. Quotes auto-advance on a
timer with a thin progress bar that fills across the tile (see §8A for the
measured duration), cross-fading between quotes; "Previous quote" and "Next
quote" arrow buttons and a mono counter in the form "01 / 04" sit in a footer
row. Manual navigation resets the timer. Pause auto-advance on hover and when
the tile is off-screen or the tab is hidden. A small eye icon near the eyebrow
blinks and glances side to side on a loop, reinforcing the "kind words being
read" idea. Keep quote length honest: the first quote is long, the others
medium; the tile height should accommodate the longest without jumping, using
a stacked grid so quotes overlay in the same cell.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet
values, then script literals, then live impression. Anything not observed is
marked "not recorded" rather than invented.

| # | Trigger | Element | Effect | Duration / easing | Evidence |
|---|---------|---------|--------|-------------------|----------|
| 1 | Page load / tile enters view | Each tile's children | Rise 8px and fade in, staggered by tile order (delays step by 100ms per tile: 0, 100, 200 … 600ms) | 500ms, cubic-bezier(0.25, 1, 0.5, 1), both fill | Measured stylesheet + inline per-tile delays |
| 2 | Tile enters view | Tile border hairlines | Grid lines draw in (background-size grows from 1px × 0 / 0 × 1px to full) | 1000ms, cubic-bezier(0.65, 0, 0.25, 1), backwards fill | Measured stylesheet |
| 3 | Tile enters view | Headings and paragraph words (.blur-in) | Fade in from 8px blur, rising 0.15em, per-word delay | 800ms, cubic-bezier(0.2, 0.7, 0.2, 1), backwards fill | Measured stylesheet |
| 4 | Tile enters view | Swatches and small badges (.pop-in) | Scale from 0.85 with fade | 600ms, cubic-bezier(0.2, 0.7, 0.2, 1), backwards fill | Measured stylesheet |
| 5 | Continuous | Colour-drift wash behind tiles | Gradient background-position pans 0% → 100% and back, masked fade at top | 12000ms ease-in-out, infinite alternate | Measured stylesheet |
| 6 | Continuous, only while a track is live | On-air dot in last-played eyebrow | Opacity dips to 0.5 with a soft glow at midpoint | 2400ms ease-in-out, infinite | Measured stylesheet (live state not rendered during capture) |
| 7 | Continuous | Radar rings in city tile | Scale 0.3 → 1 while fading 0.9 → 0 | 2800ms, cubic-bezier(0.2, 0.6, 0.4, 1), infinite | Measured stylesheet |
| 8 | Continuous | Waving-hand icon | Rotates through 16°, −8°, 14°, −4° early in the cycle, rests after 30% | 4000ms ease-in-out, infinite | Measured stylesheet |
| 9 | Continuous | Paintbrush icon | Dabs: rotates to −10° and shifts (−1px, 1px) at midpoint | 3000ms ease-in-out, infinite | Measured stylesheet |
| 10 | Continuous | Paintbrush tip fill | Steps through red, amber, green, magenta fills | 12000ms step-end, infinite | Measured stylesheet |
| 11 | Continuous | Cursor-click arrow icon | Presses down: scale to 0.82 at 46% of cycle | 3200ms ease-in-out, infinite | Measured stylesheet |
| 12 | Continuous | Cursor-click ring | Ring scales 0.2 → 1, fading out | 3200ms ease-out, infinite | Measured stylesheet |
| 13 | Continuous | Beating-heart icon | Double-beat scale 1.22 / 0.96 / 1.16 in first 40% | 2400ms ease-in-out, infinite | Measured stylesheet |
| 14 | Continuous | Eye icon eyelid | Blinks (scaleY to 0.1) twice per cycle | 5000ms ease-in-out, infinite | Measured stylesheet |
| 15 | Continuous | Eye icon pupil | Glances −2.5px, then +2.5px, returns to centre | 5000ms ease-in-out, infinite | Measured stylesheet |
| 16 | Tile enters view | Vinyl disc behind album sleeve | Slides out from behind the artwork to a 36px offset, delayed 500ms after tile delay | 700ms, cubic-bezier(0.2, 0.8, 0.2, 1), backwards fill | Measured stylesheet |
| 17 | While playing | Vinyl disc | Rotates 360° continuously | 1800ms linear, infinite | Measured stylesheet (playing state not rendered during capture) |
| 18 | Testimonial auto-advance | Quote progress bar | ScaleX 0 → 1 across the tile, then quote changes | 8000ms linear, forwards | Measured stylesheet |
| 19 | Hover | Album artwork | Tilts −3° and scales to 1.05 | 300ms (transform transition) | Measured stylesheet class |
| 20 | Quote change | Quote panels | Cross-fade opacity between stacked quotes | 300ms | Measured stylesheet class |
| 21 | Hover | Swatch buttons | Opacity dips to 0.8 | not recorded | Live impression |
| 22 | Click | Swatch / custom colour | Whole-page recolour via theme tokens, wrapped in a view transition; themed surfaces also transition background/colour over 400ms | 550ms view transition (script literal, confirmed in rendered capture); 400ms background-color transition | Rendered capture + script literal + measured stylesheet |
| 23 | Click | "More controls" | Control panel drawer slides/fades in from right (desktop) or bottom (mobile) | not recorded | Live impression |
| 24 | Hover (desktop) | Selected-work rows | Floating preview card follows cursor, fades/scales in | Opacity 300ms, filter 300ms, transform 400ms, cubic-bezier(0.32, 0.72, 0, 1) for transform | Rendered capture + measured stylesheet |
| 25 | Scroll | Tiles entering viewport | Entrance animations fire once when tile becomes visible (intersection observer) | Threshold not recorded | Script literal |
| 26 | Continuous | Film-grain overlay | Static grain by default; animated noise speed adjustable in panel | Default speed 0; animated rate not recorded | Measured stylesheet variable |
| 27 | Reduced motion | All of the above | Entrance/loop animations disabled under prefers-reduced-motion | n/a | Measured stylesheet media query |

Rendered capture at desktop (1440×900) and mobile (390×844) sizes confirmed the entrance stagger, word-by-word blur-in, border draw, swatch pop-in, looping label icons, vinyl slide-out, eight-second quote timer and the swatch recolour transition, with the same animation set on both sizes. No consent, popup, loader or spinner motion was observed or is to be reproduced.

## Responsive

- Large screens (1024px and up): four-column grid; intro spans two columns
  and two rows; selected work and kind words each span two columns side by
  side; control panel is a right-hand drawer; work-row hover previews active
  on fine pointers.
- Small-to-medium screens (640–1023px): two-column grid; intro spans both
  columns; last-played and city tiles sit side by side; contact and
  customise tiles each take one column; work and testimonials span both
  columns stacked.
- Mobile (below 640px, verified at 390×844): two columns remain for the
  small tiles, but contact and customise tiles go full width; tile padding
  tightens to about 20px horizontal / 28px vertical; the control panel
  becomes a bottom sheet; hover previews and cursor effects are disabled on
  touch; link rows and swatches keep comfortable tap targets (at least
  44px). The name and role lines wrap gracefully without hyphenation, and no
  horizontal scrolling occurs at any width.
- Very wide screens (1280px and up): small tiles grow taller (minimum height
  about 288px) and tile padding reaches 32px; the grid still bleeds to the
  viewport edges rather than centring.

## What does not exist

- No navigation bar, menu, footer, sitemap or secondary pages.
- No contact form, newsletter signup, booking flow or checkout.
- No project case-study pages; work rows link out (to `.example` addresses)
  or are marked archived.
- No photographs of real people, real album art or real client work — only
  labelled placeholders.
- No cookie/consent banner, popup, chat widget, splash loader or age gate.
- No blog, articles, pricing, services list or FAQ section.
- No dark-mode toggle as such — theming is the swatch/custom-colour system.
- No social feed embeds and no real music, weather or location API calls;
  live-feeling details are simulated with fictional data.

## Build

Build a single self-contained page (one HTML file with embedded CSS and
JavaScript is ideal; a small component framework is acceptable if the output
remains one page). Implement theming with CSS custom properties for field
colour, text colour, border colour, glass tints, grain opacity, drift
intensity and the three font voices; every tile, icon and control reads from
those tokens so a swatch click re-skins the page in one state change. Use an
intersection observer to add a "seen" state per tile, triggering the border
draw, child rise, word blur-in and pop-in animations with the per-tile
stagger from §8A. Draw all icons as inline SVG line art in currentColor:
waving hand, heart, eye with separate eyelid/pupil groups, radar pin,
on-air dot, paintbrush with a separately filled tip, cursor arrow with ring,
sliders, and quote arrows. The grain overlay is a fixed SVG-noise layer with
pointer-events none. The testimonial rotator uses an 8000ms timer synchronised
with the progress-bar animation, pauses on hover/off-screen/hidden tab, and
resets on manual navigation. The work preview card follows the pointer with
requestAnimationFrame smoothing on fine-pointer devices only. Persist theme,
typeface and slider settings to local storage, restore them before first
paint to avoid a flash of the default theme, and show the "Settings saved"
confirmation briefly after changes. Honour prefers-reduced-motion in both CSS
and the rotator (no auto-advance). Keep all interactive elements as native
buttons/inputs with the accessible labels named in §5–§8.

## Verify

- Load at 1440×900 and 390×844: seven tiles in the order given, hairline
  grid bleeding to the edges, no horizontal scroll, grain visible but subtle.
- Entrance: tiles stagger in by 100ms steps, borders draw, words blur-rise,
  swatches pop; nothing animates twice on re-scroll.
- Click every swatch including white and black: whole page recolours, text
  stays readable, borders and glass surfaces follow, active swatch is marked.
- Open "More controls": pick a custom colour, change typeface, move the
  grain and drift sliders, randomise, reset; reload and confirm settings
  persist; close with Escape and confirm focus returns to the toggle.
- Testimonials auto-advance at about eight seconds with the progress bar in
  sync; arrows and the 01 / 04 counter agree; hover pauses rotation.
- Hover work rows on desktop: preview placeholder follows the cursor; archived
  rows show no preview and are not links. Contact rows show hover shift and
  point only to `.example` destinations.
- Keyboard-only pass: every control reachable with a visible focus ring, in a
  logical order. Reduced-motion pass: loops and entrances are stilled and
  quotes do not auto-advance.
- Confirm no real names, brands, emails or imagery appear anywhere, and that
  the only hex values in the build are the seven measured values in §1.
