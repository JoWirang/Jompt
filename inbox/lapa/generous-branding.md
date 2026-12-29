---
title: Atelier Verve — The Mark at Heart
sourceUrl: https://generousbranding.com
siteType: Agency & Studio
author: tole
tags: agency, portfolio, hero-slider, marquee, editorial
---

# Atelier Verve — The Mark at Heart

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page agency homepage as a faithful, self-contained replica. You work
from this specification only: every colour, size, duration and easing below
was measured from the reference homepage's own markup, its linked and
component stylesheets, its script literals.
Where a value could not be observed it is marked "not recorded" — never
invent a replacement number, and never smooth over a gap with a plausible
guess. Copy, names and contact details in this specification are fictional
stand-ins that preserve the reference's structure, length and tone; keep
them fictional in the build.

## Goal

Recreate the homepage of a Paris identity-and-space design studio: a fixed
minimal header over a full-viewport auto-playing project slider, a large
manifesto statement with inline pictograms, an oversized scrolling "WORK"
marquee above an asymmetric grid of ten project cards, and a black footer
whose client names scroll in three huge marquee rows above the contact
columns. The page must feel like the reference: stark black and white,
hairline-light typography at enormous sizes, one restrained orange accent,
media everywhere, and motion that is slow, eased and continuous rather
than snappy. A visitor should be able to watch the hero cycle through nine
projects, scroll through the manifesto as its lines resolve one by one,
browse the work grid with hover image cycling, and reach the contact
details in the footer — all on one page, with no other routes required.

## Rules

- One page only. Navigation and card links point at fictional
  `https://atelier-verve.example/…` addresses; the contact address is
  `hello@atelier-verve.example`. Never use a real domain or a real inbox.
- No cookie banner, consent dialog, privacy pop-up or newsletter modal of
  any kind, in any language. The reference carries one; it is deliberately
  excluded from this replica.
- No proprietary typeface names and no web-font downloads of a named
  commercial face. Use a light/regular geometric-humanist sans stack that
  matches the described metrics.
- Colours: use only the seven measured hex values listed in §1 plus
  black/white alpha overlays described in words. Do not add new hues.
- All photography and video are labelled placeholder boxes (see each
  section): a flat mid-grey block with a centred caption naming the shot,
  its crop and its aspect ratio. No external image URLs, no stock photos,
  no generated imagery.
- Motion timings come from §8A only. Anything marked "not recorded" gets
  a static end-state or a plainly-labelled approximation in code comments,
  never a fabricated millisecond figure presented as measured.
- Respect `prefers-reduced-motion`: pause the marquees, the slider
  auto-advance and the rotating scroll cue, and show manifesto lines and
  cards in their final state.
- Keep the page usable with JavaScript disabled as far as reasonable:
  first hero slide visible, manifesto text readable, all ten cards and
  footer columns present in document order.

# Replica Specification

## §1 Palette and type

Measured palette (the only hex values permitted in the build):

- Paper white `#fff` — page background, hero text, footer text.
- Ink black `#000` — text, hero backdrop, footer background, header marks
  once the header leaves the hero.
- Soft black `#141414` — near-black panel tone.
- Pale grey `#ececec` — card cover placeholder ground behind media.
- Mid grey `#767676` — secondary text: card descriptions, footer column
  titles, hairline icon strokes at rest.
- Signal orange `#ea5b0c` — the single brand accent: the arrow pictogram
  in the manifesto, footer link icon strokes on hover. Use it nowhere
  else; its rarity is the point.
- Mist grey `#f0f0f0` — faint surface tint.

Everything else is black or white at partial opacity, described in words:
a black scrim at roughly one-third opacity over hero media (about half
opacity on small screens), white pagination pills at just over half
opacity with a full-white progress fill, a near-opaque white veil that
wipes off manifesto lines, and manifesto lines already scrolled past
fading to a barely-visible tint. A small custom-cursor dot is white, with
a cyan-tinted twin pointer on hover over interactive elements; keep that
cyan as a named colour keyword, not a new hex.

Type system — one sans family in exactly two weights, light (300) and
regular (400), used for both display and text. Headings are regular
weight with very tight leading (about 0.95) and near-zero letter-spacing;
body text carries a slight positive tracking of about 0.04em and a
comfortable 1.46 line-height. The root size steps down with viewport:
24px on wide screens, 20px in the middle range, 18px on small screens,
so every rem-based size below scales with it. Display sizes are extreme:
the hero slide title is about 5.83rem light, the manifesto runs at about
3rem, the "WORK" marquee word is about 20.25rem uppercase on wide
screens (stepping down through roughly 15.8rem and 11rem), and footer
client names sit near 5.75rem. Card titles are modest by contrast, about
1.33rem, with descriptions near 0.83rem in mid grey. Buttons are small
uppercase labels (about 0.79rem, 0.1em tracking) inside a hairline pill
outline. Layout container: maximum width 80rem with a 4rem side offset
on desktop, narrowing to 2.5rem; section spacing is ample, around
4.17rem between major blocks, more around the work grid.

## §2 Header and overlay navigation

A fixed header, 138px tall at rest, spans the viewport width above all
content. Left: the studio wordmark as a masked sprite about 155px wide
(140px below 1280px viewport, 124px on phones), rendered white while the
header sits over the dark hero. Right, on desktop: four text links —
Work, Vision, The Studio, Contact — in white over the hero, plus a small
copyright line. When the visitor scrolls past the hero the header
compacts to 58px and every mark flips from white to black; the height
change animates over 600ms with a long ease-out curve
(cubic-bezier(0.19, 1, 0.22, 1)), and the logo shifts up within the
shorter bar on the same timing. At and below 987px the inline links
disappear and a 48px hamburger toggle appears at the right edge: two
24px bars, 3px thick, 5px apart, which scale away horizontally while a
pair of diagonal bars scales in to form a close cross, each stroke
animating over 500ms with a hard in-out curve (cubic-bezier(1, 0, 0, 1)).
Opening the menu reveals a full-screen overlay panel (background and
link choreography: not recorded beyond the header colour flip to black
marks on a light ground) containing the same four links at large size
and the copyright line; the header bar itself drops to 80px at this
breakpoint and 56px on phones. Links are fictional
`https://atelier-verve.example/work`, `/vision`, `/studio` and
`/contact`. The header never gains a background fill or shadow in its
desktop states — colour flip and compaction are the only signals.

## §3 Hero project slider

The first viewport is a full-height (100svh) black stage holding nine
project slides, one visible at a time, auto-advancing in a loop. Each
slide is a full-bleed media layer — a cover-cropped photograph or a
muted, looping, inline auto-playing video (four of the nine slides carry
video over a poster still) — under a black scrim at roughly one-third
opacity so white text stays legible. Bottom-left, aligned to the
container offset, sits the slide copy: a light-weight title near
5.83rem (4.44rem at ≤987px, 3.33rem on phones) with words masked for a
rise-in reveal, and beneath it a one- or two-line light description at
about 1.08rem, capped near 30em wide. The whole slide is a link to the
project. Fictional slide set, preserving the reference's mix of sectors
and title/description lengths:

1. "A new iconic identity for the pre-loved fashion house" — video slide.
2. "Atelier Partagé — Workspaces for sharing more, working better."
3. "Atelier Partagé #2 — Gare de l'Est + Paris."
4. "Maison Saaj — Quai de Valmy, Paris."
5. "Newton Workspaces — Flexible offices for companies in motion."
6. "An academy of excellence training the new master gardeners" — video.
7. "Curiosità — Italian flavours & fine groceries" — video.
8. "Calicea — The bubble of well-being, repositioned through design."
9. "Durance Provençale — Skin, body and hand care that hums with the
   Provençal art of living."

Under the copy, a pagination row of nine 10px white dots with 14px gaps;
the active dot stretches into a 48px pill at just over half opacity and
fills left-to-right with full white over the slide's dwell time, acting
as a progress bar. Hovering an inactive dot widens it to 16px and
brightens it. Dot width animates over 400ms with cubic-bezier(1, 0, 0, 1);
the fill sweeps over the measured 3500ms slide dwell (see §8A row 9). Clicking a dot jumps to that
slide. Bottom-right sits a circular "scroll" cue: ring text rotating
continuously (20s linear, infinite) around a down arrow that loops a
1.5s drop-and-return; the ring hides at ≤987px. As the visitor scrolls
away, the hero inner layer parallaxes down at one-fifth of scroll
progress while the slides fade out faster than the scroll and the copy,
pagination and cue drift up — implement with a single progress variable
driving translate and opacity exactly as described; the precise scroll
length over which progress runs is not recorded. Slide-change
choreography beyond the measured pieces (outgoing slide pointer-events
off, incoming stacked above, a 100ms delayed opacity snap in the
stylesheet) is script-driven: title words and description fade/translate
with `will-change` hints, exact durations not recorded.

Media placeholders: nine full-bleed boxes labelled e.g. "[Hero media 1 —
fashion campaign film, 16:9 cover]" through "[Hero media 9 — packaging
still life, 4:3 cover]", each dark enough that white copy reads over it.

## §4 Manifesto

Below the hero, a statement section at about 3rem (2.5rem below 1530px,
2.25rem below 987px). First a large display title rendered as artwork —
build it as styled text: "The Mark at Heart©" — spanning roughly
12.5em of the container. Then the manifesto copy, pushed to the right
half of the container (content column capped near 14.6em, left margin
auto; full width on phones), split into short lines that resolve one by
one as they cross the viewport centre:

"The mark at the heart of strategy, identity and design. For us it is
the combination of every marker that makes the heart of the mark beat.
Making experience a signature, and generating a great deal of emotion."

Inline pictograms punctuate the lines at cap-height scale: a heart, a
disc, a square, a location pin, a copyright mark and an orange arrow,
each roughly 0.85em square, the heart slightly wider than tall. Line
states are measured: an upcoming line sits shifted left by a tenth of
its width under a near-opaque white veil; the current line is fully
opaque with the veil wiped away to the right; a line already passed
fades to a barely-visible tint. Transitions run 1000–1200ms with strong
ease-out curves (cubic-bezier(0.86, 0, 0.07, 1) for the line,
cubic-bezier(0.645, 0.045, 0.355, 1) for the veil). Pictograms pop from
about 0.4 scale to full size over 400ms with a back-out overshoot curve
(cubic-bezier(0.68, -0.55, 0.265, 1.55)) after a 200ms delay; the arrow
pictogram additionally draws its strokes (dash-offset over 500ms,
delayed 500ms). Under the copy, a pill-outline button "Our vision" with
a small right arrow, uppercase letterspaced label, hairline black
border, fully rounded; on hover the fill sweeps and label and arrow
invert to white (sweep timing: colour transition follows the global
600ms ease; exact fill mechanics not recorded). The button links to
`https://atelier-verve.example/vision`.

## §5 Featured work — marquee and project grid

The work section opens with a giant uppercase marquee word, "WORK",
repeated with a small disc separator after each instance, sliding
continuously leftwards: keyframes from translateX(-10%) to
translateX(-110%), linear, infinite, 12s per loop as set inline on the
reference. The word is clipped by its own line box (height about
0.86em, overflow hidden); on first entering the viewport each repeated
instance rises from 83% below its mask to rest over 1200ms with
cubic-bezier(0.23, 1, 0.32, 1), successive instances delayed by 100ms
steps. Size steps: about 20.25rem wide screens, 15.83rem below 1530px,
back up in rem terms at ≤987px where the root size has shrunk, and
about 11rem-equivalent on phones — always one word taller than the
viewport is wide, bleeding off both edges.

Beneath it, ten project cards in a wrapping flex row, space-between,
deliberately uneven: card widths follow a twelve-column grid rhythm in
the sequence extra-large, large, medium, small, small, small, small,
large, medium, small, with staggered top margins (about 5.21rem between
rows on desktop) and occasional one- or two-column left/right offsets so
the grid feels editorial rather than tabular. Each card: a 4:3 cover
(cover box reserves height with 75% top padding) holding two to four
stacked images; on hover the cover cycles through its images — incoming
image slides/fades over 800ms with cubic-bezier(0.645, 0.045, 0.355, 1)
for transform and 200ms linear for opacity — while a black overlay at
rest-transparent can flash at 100ms linear. Images carry a gentle
scroll parallax (amplitude −1 in the reference's units; exact pixel
travel not recorded). Below the cover, the project title at about
1.33rem with a small circular arrow badge that is hidden until hover on
mouse devices (always visible on touch), then a one-to-three-line
description at about 0.83rem in mid grey, text column capped near
18.25rem. Fictional card set, same order and size rhythm:

1. (XL) Maison Seconde — "A refreshed, more iconic identity for a
   premium vintage fashion house turning second-hand into a fashion and
   cultural experience."
2. (L) Atelier Partagé — "Born of a merger, a major shared-workspace
   player with some forty sites across three countries."
3. (M) Newton Workspaces — "Inventing a new brand territory for
   collaborative workspaces, and staging its promise in its places."
4. (S) Parc Zoologique de Valmont — "Waking the sleeping beauty:
   restoring a safari pioneer and enriching immersive nature
   experiences."
5. (S) Comet Meetings — "A new mark for a new offer in shared
   workspaces, its promise clearly defined and staged."
6. (S) CEB Conseil — "Modernising through identity."
7. (S) Centra Maison — "From an opportunistic merchants' group to a
   bold retail brand."
8. (L) AdVigne — "Accompanying the world leader in terroir wines into
   its new image."
9. (M) Club Français du Vin — "Imagining and designing a unique
   experience venue for France's first pure-player wine merchant."
10. (S) Extia Conseil — "Workspaces in tune with the company's DNA,
    designed for celebration, recruitment and the pleasure of working
    together."

Each cover is a labelled placeholder box, e.g. "[Project cover 1 —
fashion storefront, 4:3]" with its alternate hover frames labelled
"[Project cover 1, frame 2 — poster wall, 4:3]" and so on. Cards link to
`https://atelier-verve.example/work/<fictional-slug>`.

## §6 Footer

A black footer, white text at about 0.83rem/1.5 (16px on small screens).
Its top half is three rows of scrolling client names at about 5.75rem
(4.75rem below 1280px, 4rem below 987px), each row an endless linear
marquee translating −100% of its repeated content; row one runs forward
with a per-letter duration factor of 1s, row two runs in reverse at 3s,
row three forward at 2s, each multiplied by the row's letter count
(35, 69 and 50 in the reference) so longer rows move at a comparable
speed. Names are fictional stand-ins in the same spirit: row one
"AdVigne · Calicea · Comet · Durance", row two "Extia · Kilo Shop ·
Lumière Paris · Newton Workspaces · Les Fermes de Gally", row three
"Tailor Corner · Revol · Vignobles du Rhône · Wellpharma" — separated by
small pictograms or discs, bleeding off both edges, ample vertical
padding (about 5.21rem) around the block.

Below, contact columns inside the container: the four-item menu (Work,
Vision, The Studio, Contact) with small arrow glyphs; a large email
link `hello@atelier-verve.example` broken across two lines with an
animated underline sweep; "Follow us" with Instagram and LinkedIn links
(pointing at `https://atelier-verve.example/social/instagram` and
`…/linkedin`); "Address — 12 Rue des Lilas, 75004 Paris" linking to a
fictional map address; "Telephone — +33 1 00 00 00 00"; and a legal row:
Legal notice, Cookie settings, Credits. Footer link arrows nudge 3px
right (or rotate 45° for external arrows) over 70ms linear on hover,
and their strokes turn signal orange on hover from mid grey at rest,
also 70ms linear. "Credits" opens an overlay panel listing Art
direction — Atelier Verve; Design — Waaark Studio (fictional); 
Development — Incredibles Studio (fictional), with a Close control;
overlay timing is measured in §8A rows 30–31. A second scroll cue (rotating
ring, arrow pointing up, 10s rotation paused until in view, arrow loop
1.5s reverse) sits in the footer for return-to-top. The very bottom
carries "© Atelier Verve" and the current year.

## §7 Cursor, loader and scrollbar

On mouse devices the native cursor is augmented by a custom follower: an
8px white dot that scales to twice its size over interactive elements,
a cyan-tinted twin pointer in the hover state, a faint trail, and
inertial lag (inertia factor 0.25 in the reference's units) so the dot
glides behind the pointer. Project cards switch the cursor to a
labelled state (exact label not recorded). During page transitions a
full-screen loader shows: black and white mask layers, the destination
title at display size, and a 10rem hairline progress bar whose fill
sweeps scaleX 0→1→0 with flipping transform-origin over 2000ms,
cubic-bezier(1, 0, 0, 1), delayed 500ms, looping while visible; the bar
itself scales in over 500ms on the same curve. A slim custom scrollbar
replaces the native one on desktop. All three are progressive
enhancement: none may block content if script fails, and the loader must
never trap the visitor on first paint — if in doubt, omit the loader
rather than fake it.

## §8A Motion Table

Rendered-capture evidence (desktop 1440×900 and mobile 390×844): every
duration, delay and easing below was measured from animation/transition
events observed in the rendered page. Loader and consent-banner events
were excluded from this table. "Not recorded" means the value was not
observed in the capture and must not be invented.

| # | Trigger | Element | Effect | Duration | Delay | Easing | Evidence |
|---|---------|---------|--------|----------|-------|--------|----------|
| 1 | Scroll past hero | Header bar + header background | Height compaction (138px → 58px) and background transform, marks flip white → black | 600ms | 0ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP desktop + mobile |
| 2 | Header state change | Header / text links | Colour transition | 450ms | 0ms | cubic-bezier(0.19, 1, 0.22, 1) | CDP desktop |
| 3 | Hover | Text links, icon paths, arrow glyphs | Colour / stroke / transform nudge | 70ms | 0ms | linear | CDP desktop + mobile |
| 4 | Menu reveal | Navigation menu items | Transform + opacity reveal | desktop 1000ms transform / 600ms opacity; mobile 800ms transform / 200ms opacity | desktop 0ms; mobile 0ms transform / 400ms opacity | desktop cubic-bezier(0.19, 1, 0.22, 1) / linear; mobile cubic-bezier(0.755, 0.05, 0.855, 0.06) / linear | CDP desktop + mobile |
| 5 | Header state change | Wordmark sprite | Mask-position step through sprite frames | 1600ms | 0ms | steps(49) | CDP desktop + mobile |
| 6 | Auto-advance | Hero slide inner layer | Transform shift on slide change | 200ms | 0ms | cubic-bezier(0.215, 0.61, 0.355, 1) | CDP mobile |
| 7 | Auto-advance | Hero slide inner layer | Background-colour change on slide change | 100ms | 0ms | linear | CDP desktop + mobile |
| 8 | Auto-advance | Pagination active pill | Width 10px → 48px | 400ms | 0ms | cubic-bezier(1, 0, 0, 1) | CDP desktop + mobile |
| 9 | Auto-advance | Pagination progress fill | Fill sweeps left → right over the slide dwell | 3500ms | 0ms | linear | CDP desktop + mobile |
| 10 | Media load | Hero video | Opacity 0 → 1 when ready | 70ms | 0ms | linear | CDP desktop |
| 11 | Continuous | Scroll cue ring text | Rotate, infinite (desktop; ring hidden on small screens) | 20000ms | 0ms | linear | CDP desktop |
| 12 | Continuous | Footer scroll cue ring | Rotate, paused until in view | 10000ms | 0ms | linear | CDP desktop |
| 13 | Scroll into centre | Manifesto line | Transform shift into place | 1000ms | 0ms | cubic-bezier(0.86, 0, 0.07, 1) | CDP desktop + mobile |
| 14 | Scroll into centre | Manifesto line | Opacity resolve; passed lines fade to faint tint | 1200ms | 0ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP desktop + mobile |
| 15 | Scroll into centre | Manifesto line veil (pseudo-element) | White veil transform wipe, origin right | 1200ms | 0ms | cubic-bezier(0.645, 0.045, 0.355, 1) | CDP desktop + mobile |
| 16 | Hover / state change | Pseudo-element overlay | Transform sweep | 200ms | 0ms | cubic-bezier(0.645, 0.045, 0.355, 1) | CDP desktop |
| 17 | Scroll into view | Manifesto / body text blocks | Transform rise + opacity fade | 400ms transform / 200ms opacity | 0ms | cubic-bezier(0.215, 0.61, 0.355, 1) / linear | CDP desktop + mobile |
| 18 | Line activation | Manifesto pictograms (heart, disc) | Scale pop into place | 400ms | 200ms | cubic-bezier(0.68, -0.55, 0.265, 1.55) | CDP desktop + mobile |
| 19 | Line activation | Manifesto pictograms (disc / heart, second state) | Transform settle with overshoot | disc 500ms / heart 400ms | disc 500ms / heart 600ms | cubic-bezier(0.175, 0.885, 0.32, 1.275) | CDP desktop + mobile |
| 20 | Line activation | Arrow pictogram strokes | Stroke draw (dash-offset) | 500ms | 500ms | cubic-bezier(0.215, 0.61, 0.355, 1) | CDP desktop + mobile |
| 21 | Line activation | Icon strokes | Stroke draw (dash-offset), undelayed variant | 500ms | 0ms | cubic-bezier(0.55, 0.055, 0.675, 0.19) | CDP desktop + mobile |
| 22 | Reveal | Pictogram SVG groups | Transform + opacity, staggered | 1400ms transform / 100ms opacity | 350–500ms | cubic-bezier(0.215, 0.61, 0.355, 1) / linear | CDP desktop |
| 23 | Scroll into view | "WORK" marquee instances | Rise from mask, staggered by instance | 1200ms | 0ms, 100ms, 200ms, 300ms, 400ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP desktop + mobile |
| 24 | Continuous | "WORK" marquee | TranslateX loop, infinite | 12000ms | 0ms | linear | CDP desktop + mobile |
| 25 | Hover / cycle | Project card cover images | Frame cycle transform | 800ms | 0ms | cubic-bezier(0.645, 0.045, 0.355, 1) | CDP mobile |
| 26 | Hover / load | Project card cover images | Image opacity fade | 200ms | 0ms | linear | CDP mobile |
| 27 | Scroll into view | Project card cover images | Slow transform settle (reveal / parallax) | 3000ms | 0ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP mobile |
| 28 | Hover | Card / link right-arrow glyph | Transform slide | 500ms | 0ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP mobile |
| 29 | Continuous | Footer client marquee rows | TranslateX loop, infinite; middle row reversed | 35000ms / 207000ms (reverse) / 100000ms | 0ms | linear | CDP desktop + mobile |
| 30 | Credits open | Credits overlay panel | Opacity fade in (desktop); background-colour fade (mobile) | 300ms opacity / 400ms background-colour | 350ms / 0ms | ease-in-out / linear | CDP desktop + mobile |
| 31 | Credits open | Credits list items | Transform + opacity, staggered | desktop 200ms transform / 100ms opacity; mobile 800ms transform | desktop 0–140ms transform / 100–240ms opacity; mobile 100–240ms | cubic-bezier(0.55, 0.055, 0.675, 0.19) / linear | CDP desktop + mobile |
| 32 | Scroll | Custom scrollbar thumb | Scale change | 200ms | 0ms | cubic-bezier(0.215, 0.61, 0.355, 1) | CDP desktop + mobile |
| 33 | Mouse move / hover | Custom cursor graphic | Slide loop, paused until active | 2750ms | 500ms | linear | CDP desktop + mobile |

Not recorded in the capture (do not invent values for these): the
hamburger-to-cross morph timing, the exact hero title-word rise
duration separate from rows 6–7, the card arrow-badge fade separate
from rows 3 and 28, the scroll-parallax pixel travel, and the
page-transition loader timing. Give those a static end-state or a
plainly-labelled approximation in code comments.

## Responsive

Breakpoints measured in the homepage stylesheets, most-used first:
987px (the main tablet switch), the paired 767px-landscape / 576px
phone switch, 767px, 1280px, 1530px, 1680px, and min-width 1920px for
very wide screens. Behaviour by range:

- Wide (>1530px): root 24px, container offset 4rem, hero title
  5.83rem, marquee word 20.25rem, header 138px with 155px logo.
- Mid (1280–1530px): manifesto 2.5rem, marquee 15.83rem, logo 140px,
  footer marquee names 4.75rem, work-grid margins tighten.
- Tablet (≤987px): header 80px, hamburger replaces inline nav, hero
  title 4.44rem with copy padded right for the pagination, scroll-cue
  ring hidden, cards widen to roughly half the grid with re-staggered
  offsets (second card centred, several cards pushed down by two
  columns), footer names 4rem.
- Phone (≤576px, or ≤767px landscape): header 56px, logo 124px, hero
  still 100svh with a heavier scrim (about half opacity) and title
  3.33rem, manifesto content full width, cards full grid width stacked
  with two-column top gaps, footer text 16px and marquee block on a
  slightly lifted black panel. Touch devices show card arrow badges
  permanently and never see the custom cursor.

Verify at 1440×900 and 390×844 at minimum; the hero must fill the first
viewport exactly at both, with copy, pagination and (desktop) scroll cue
inside it.

## What does not exist

- No cookie/consent banner or preferences dialog (deliberately excluded).
- No newsletter signup, pop-up, chat widget or promotional modal.
- No search, filter, sort or category tabs on the work grid.
- No pricing, services list, team grid, testimonials or statistics band
  on this homepage — it is slider, manifesto, work, footer only.
- No blog/news section, no social feed embed, no map embed.
- No form of any kind; contact is email, phone and address links only.
- No dark/light mode toggle; black and white zones are fixed by section.
- No breadcrumbs, pagination of articles, or back-to-top button other
  than the footer scroll cue.
- No real client names, real photography, real email or real address —
  every proper noun in the build is fictional.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, one
script; a small framework is acceptable but unnecessary). Structure:
fixed header with overlay nav; main containing hero slider section,
manifesto section, featured-work section (marquee heading plus card
grid); black footer with marquee rows, contact columns and credits
overlay; cursor, loader and scrollbar as enhancement layers. Implement
the slider with a timer, dot navigation, pause on hover/focus and on
reduced motion, and aria-live off (decorative rotation) with each slide
a real link. Drive hero parallax and manifesto line states from scroll
position (IntersectionObserver plus a progress variable is enough);
drive marquees with CSS keyframes and duplicated content. Card hover
cycling swaps the active cover frame on an interval while hovered and
resets on leave. All media are labelled placeholder boxes with the
aspect ratios stated; keep alt text describing the intended shot. Use
only the §1 hex values, the described alpha overlays, and a
light/regular sans stack. Fictional links use the `.example` domain
throughout.

## Verify

- Header: white marks over hero, compacts 138px → 58px and flips to
  black after the hero, 600ms ease; hamburger and overlay work at
  ≤987px with the bar-to-cross morph.
- Hero: nine slides auto-advance and loop, dots stretch to a 48px pill
  with a filling progress bar, inactive dot hover widens to 16px, copy
  sits bottom-left inside the first viewport at 1440×900 and 390×844,
  scroll cue rotates on desktop and its ring hides on tablet/phone.
- Manifesto: lines resolve in sequence at viewport centre, passed lines
  fade to a faint tint, pictograms pop with overshoot, orange arrow
  draws, pill button inverts on hover.
- Work: "WORK" marquee loops seamlessly at 12s with disc separators and
  rises from its mask on entry; ten cards follow the XL/L/M/S rhythm,
  covers cycle frames on hover over 800ms, arrow badges appear on hover
  (always on touch), descriptions stay mid grey.
- Footer: three client-name rows scroll (middle row reversed) at the
  stated per-letter rates, contact columns complete, email is the
  fictional `.example` address, credits overlay opens and closes,
  footer arrows nudge and turn orange on hover.
- Global: only the seven §1 hex values appear; no consent banner; no
  real brand, client or domain names anywhere; reduced-motion pauses
  slider, marquees and cue; page remains coherent with script disabled;
  no console errors; keyboard focus is visible on every link, dot and
  button.
