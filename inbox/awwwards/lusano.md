---
title: Marquet House — Heirloom Furniture, Made to Keep
sourceUrl: https://www.lusano.com/
siteType: Shopping & Retail
author: agot
tags: furniture, gallery, panning-canvas, serif, minimal
---

# Marquet House — Heirloom Furniture, Made to Keep

## Role

You are a senior front-end engineer and interaction designer rebuilding the
homepage of a small heirloom furniture house. The page is not a conventional
scrolling shop front; it is a quiet gallery surface. A field of product
photographs pans beneath a fixed serif interface, filters narrow the field by
room, a zoom control scales the whole arrangement, and a theme toggle crosses
the entire page between warm off-white and deep brown over a slow, deliberate
eight hundred milliseconds. Every colour, size, duration and easing below is a
requirement. Values labelled CDP were observed rendered in a real browser;
values labelled CSS were measured in the stylesheet; values labelled JS were
read from script literals. Reproduce labelled values exactly.

## Goal

Build the complete homepage of Marquet House, a fictional furniture house
making dining and coffee tables, chairs, beds, sofas, storage and collectible
objects with heirloom-quality craftsmanship. The first screen is the gallery
itself: a panning canvas of product placeholders arranged like pieces on a
studio floor, a top bar with wordmark, numbered navigation, a live clock and
a city label, a short statement paragraph, room filters reading All, Sleep,
Live, Eat and Work separated by slashes, and a bracketed zoom control with
plus and minus buttons and a percentage readout. Selecting a filter fades the
non-matching pieces away and re-settles the field; zooming scales the field
between steps; dragging pans it. A custom crosshair cursor with a text label
follows the pointer. Behind the gallery sit the product index in grid and
list presentations, product detail overlays with variant and enquiry controls,
and about and lifestyle sections reached from the navigation. The result is
one self-contained page, fully responsive, with the motion system in section
8A implemented exactly as tabled.

## Rules

- Fictional content only. The house is Marquet House; product names, the city
  label and all copy are invented for this build. Use the fictional city name
  Alderport wherever a place is needed.
- No prices are shown on the homepage gallery. If a detail overlay needs a
  price line, write the amount in words and never use currency symbols or
  codes.
- All product imagery is labelled placeholder boxes with the intended piece
  written inside, for example "Placeholder: walnut lounge chair, three-quarter
  view". There is no video element and no three-dimensional viewer.
- Links use the reserved example domain, for example
  studio@marquet.example as the contact address, and no link may sit at the
  end of a sentence followed directly by a full stop.
- One serif family carries the whole interface. Do not introduce a sans-serif
  for buttons, labels or navigation; the restraint is the brand.
- Motion values come from section 8A only. In particular the theme crossfade
  is 800 milliseconds everywhere it applies; do not shorten it to a snappier
  value, and do not add bounce to the gallery settling.
- Honour prefers-reduced-motion even though the reference stylesheet declares
  no reduced-motion rules: pans, zooms and theme changes become instant, and
  pieces that start transparent start visible.
- The gallery must remain operable by keyboard: filters, zoom and navigation
  are real buttons, and every product placeholder is reachable and labelled.

# Replica Specification

## §1 Palette and type

The palette is a five-step brown scale on warm off-white, measured as custom
properties. Off-white: #F7F4EF, the light theme ground. Deep brown: #4A2214,
the dark theme ground and the light theme foreground. The scale continues
#6F402D, #88583C, #BC9B7C and #D7C6B3, used for secondary text, hairlines,
placeholder backing and hover states in descending strength. Pure white
#FFFFFF appears inside image placeholders and the small blue #007AFF appears
once in a browser-default focus or link treatment; neither is a brand colour
and neither should spread. Pure black #000000 is reserved for shadow. There
is no accent colour in the usual sense: emphasis is achieved by swapping the
theme pair. The theme tokens are foreground, background, and their inverses,
each resolving to either #4A2214 or #F7F4EF depending on the active theme, and
every themed property transitions between the two states over 800
milliseconds, which is why the whole page appears to breathe when the toggle
is pressed.

Type is a single serif family in the EB Garamond manner, used at weight 400
throughout, with italic reserved for counts and asides. The root size makes
1rem equal 10 pixels in effect, and the measured ladder is small and calm:
1.2rem, effectively 12 pixels, is the dominant interface size, used for
navigation, filters, the clock, buttons and labels, with line height 1.3;
1.4rem for slightly larger labels and the statement paragraph; 1.6rem for
lead text; 2rem for subheads; and 3.6rem, 4.8rem and 5rem for the few display
moments in about and product detail headings. Nothing on the homepage gallery
is set larger than 1.4rem except product names inside overlays; the calm
smallness of the type against the large product field is the core of the
design and must not be "improved" into bigger headlines.

Geometry tokens: page gutter 1.5rem on small screens and 2.1rem on large;
section spacing 12rem rising to 26rem on large screens for the content pages
behind the gallery; line width 0.05em for underline strokes; border radius
0.5rem where rounding exists at all, since most edges are square; product
portrait aspect ratio about 0.908 and landscape about 1.487; product detail
columns of 25vw, 36vw and 19vw for left, centre and right at desktop, with
5.7rem of top padding for the detail interface. The single breakpoint that
matters is 967 pixels, used throughout the stylesheet; below it the layout
recomposes for touch, above it the full gallery chrome appears.

## §2 Loading state and first paint

The page opens behind a loading state: a percentage counter in serif, starting
at 00 percent, counting upward as product imagery arrives, with the gallery
held at near-zero opacity — the stylesheet sets the gallery container to
opacity 0.0001 with a background-colour transition of 800 milliseconds — until
the field is ready, when it fades in as a whole. In the rendered capture the
readout settled at 50 percent alongside the zoom control, and product images
were recorded fading in at 300 milliseconds each as they loaded, eight such
image transitions in one session. Build the loader as a simple percentage in
the lower area of the screen, counting real placeholder readiness or a timed
simulation, then fade the gallery in; never leave the page blank if loading
stalls, and remove the counter once the field is interactive. The loader is
chrome, not content: it carries no brand message and no spinner graphic. A
skip-to-main-content link is the first focusable element.

## §3 Top bar, navigation and clock

The top bar is fixed and transparent, its background layer transitioning
background colour and opacity over 800 milliseconds as themes and scroll
states change. Left: the wordmark, a serif logotype about 5.5rem wide on
desktop and 4.1rem on mobile, its fill and colour transitioning over 800
milliseconds with the theme. Centre or right: numbered navigation in 1.2rem
serif — Home (01), Products (03), About (04) and Lifestyle, with the active
label crossfading against its incoming replacement, both labels stacked in
the same grid cell and transitioning colour over 800 milliseconds. A toggle
button with hamburger and close icons, each 1rem wide and stacked in one grid
cell, opens the full navigation on smaller screens; the icons transition
colour over 800 milliseconds with the theme. The dropdown that the toggle
reveals carries its own small logo mark at 1rem, also crossfading over 800
milliseconds.

At the right of the bar, a live clock shows the local time in 1.2rem serif
with 1rem gaps between its parts, beside the city label Alderport, both in
the theme foreground and transitioning colour over 800 milliseconds. The
clock updates once a minute and is decorative: mark it aria-hidden and never
let it shift layout. Below the bar on the left, the statement paragraph sits
in 1.4rem serif at a narrow measure: two or three calm sentences about
artistry meeting heirloom-quality craftsmanship, pieces made to be kept,
repaired and handed down. Keep the paragraph short enough that the product
field remains the subject of the screen.

## §4 The panning product field

The gallery field fills the viewport beneath the chrome. Fifteen or so product
placeholders of mixed portrait and landscape aspect are arranged in a loose
constellation, larger than the viewport, so the field can pan. Dragging with
the pointer, or scrolling with the wheel, moves the whole constellation with
inertia: the script layer uses an animation library in the GSAP family with
power3 and power4 easings, durations clustered at 0.4, 0.6, 0.8, 1.0 and 1.2
seconds, and staggers of 0.05 and 0.1 seconds when pieces settle in groups.
Pieces enter with a blur-in keyframe and opacity fades; individual images fade
from transparent over 300 milliseconds when their placeholder resolves, which
the capture recorded directly. Each piece carries a number and title caption
beneath it in the grid presentation, the caption starting transparent and
appearing as the piece settles, its colour transitioning over 800
milliseconds with the theme.

The fictional opening constellation, in order, is: a bedside table for Sleep;
an armless chaise for Live; a lounge chair for Live; a second lounge chair in
a different timber for Live; a bed for Sleep; a bench for Sleep; a dining
table for Eat; a dining chair for Eat; a counter stool for Eat; a desk for
Work; a mirror for Live; a coffee table for Live; a pair of cocktail tables
for Live; and a bookshelf for Work. Give each a distinct invented name in the
same quiet register, for example Corin, Alden, Wexley, Hallow, Fenner, Ostara,
Marlow, Tamsin, Bexley, Rowan, Ivo, Calloway, Petrel and Sorrel, paired with
the piece type. Captions show the number, the name and the category. No prices,
no badges, no sale language anywhere in the field.

## §5 Filters and zoom

The filter row sits in the lower or upper chrome as a single serif line:
All / Sleep / Live / Eat / Work, slashes included as literal separators, each
word a real button at 1.2rem. Resting filters sit at 20 percent opacity; the
active filter is fully opaque. Opacity transitions run 250 milliseconds, and
the capture recorded ten such transitions across a full cycle of filter
clicks, two per change as the old and new active states cross. Selecting a
category fades non-matching pieces out and re-settles the matching ones with
the group stagger; selecting All restores the full constellation. A small
count of matching pieces may appear in italic serif beside the row, its colour
transitioning over 800 milliseconds with the theme. Filter buttons must expose
their pressed state to assistive technology and remain reachable in tab order
after the navigation.

The zoom control is bracketed literally: an opening bracket, a plus button, a
vertical bar, a minus button and a closing bracket, all in serif, with a
percentage readout beside it that settled at 50 percent in the capture. Plus
and minus step the field scale up and down; the scale animates with the same
power3 family easing over about 0.8 seconds from the script literals, and the
readout counts to the new percentage. Zooming keeps the centre of the field
anchored, panning limits tighten as scale falls, and at the smallest step the
whole constellation should nearly fit the viewport. The control is part of
the gallery chrome layer that starts transparent and non-interactive, then
fades in once the field is ready, its colour transitioning over 800
milliseconds with the theme.

## §6 Custom cursor

The native cursor is replaced on fine pointers by a crosshair: two thin
sticks crossing at the pointer, coloured with the theme foreground and
transitioning colour over 400 milliseconds — the capture recorded exactly
this 400 millisecond colour transition on the crosshair sticks when the theme
context changed, twice in one session. Beneath the crosshair, a text label in
1.2rem serif sits translated 105 percent down inside an overflow mask and
slides up to name the action under the pointer: view over a product, drag over
empty field, open over navigation. The label swaps by sliding out and in
rather than crossfading. On touch devices and under reduced motion the
crosshair and label are removed and the native cursor returns; no information
may exist only in the cursor label.

## §7 Product index: grid and list

Behind the gallery, the Products destination presents the same collection in
two switchable presentations. The grid view lays pieces in columns with the
portrait and landscape aspect tokens, image containers transitioning opacity
over 250 milliseconds on hover and filter changes, backed by a per-piece
background colour from the brown scale, and number-and-title captions below
each image at 0.9rem top margin with 2rem gaps. The list view presents tall
rows whose image containers use preserved three-dimensional transforms with
1000 pixel perspective and hidden backfaces, so rows can tilt and flip as the
pointer passes; the transition boxes between presentations fade over 250
milliseconds. A fixed toggle cluster at 5rem from the top and one page gutter
from the right switches presentations and filters, starting transparent and
non-interactive until the view is ready, its colour transitioning over 800
milliseconds with the theme; its buttons carry an underline that fades in over
800 milliseconds. Images everywhere fade in over 300 milliseconds when loaded,
starting from transparent, unless a disable-loaded state forces them visible
with no transition.

## §8 Product detail overlay

Selecting a piece opens a detail overlay composed of three columns at desktop:
a left column of 25vw holding detail images that crossfade over 300
milliseconds, with a small down arrow fading in over 600 milliseconds to
signal more imagery; a centre column of 36vw holding the large image; and a
right column of 19vw holding the information table. The table lists the piece
name in display serif, its category, materials, dimensions and finish variants
as a list whose items rest at 40 percent opacity, the selected variant at full
opacity, transitioning over 250 milliseconds. An enquire button carries a
hover wash: an inverted-theme layer at 10 percent opacity translated 105
percent down that slides up over the button on hover. A line button variant
exists for secondary actions: its label starts translated 120 percent down
and transparent inside a mask, rising into place, while an underline of 0.05em
height starts translated minus 105 percent and scaled to zero from the left,
sweeping in beneath the label. A zoom image layer can cover the viewport at
the highest gallery z-index with pointer events disabled, its background
colour transitioning over 300 milliseconds as it engages. The next-piece
preview image crossfades over 300 milliseconds at the overlay edge. Closing
the overlay returns to the field exactly as it was left, filter and zoom
preserved.

## §9 About and lifestyle

The About destination opens with a hero in the same serif register: a large
statement at 3.6rem to 5rem, a category list whose items rest dimmed and
brighten over 250 milliseconds on hover, and long-form paragraphs about the
workshop, timber sourcing and repair promise at 1.4rem to 1.6rem with section
spacing of 12rem to 26rem between blocks. The Lifestyle destination is an
editorial stream of room scenes as labelled placeholders with captions. Both
destinations keep the top bar, clock, theme and cursor behaviour of the
gallery, and both crossfade with the theme over 800 milliseconds. A footer
closes content pages with the wordmark, the address studio@marquet.example,
and quiet links to products, about and lifestyle. No newsletter form, no
social wall and no promotional banner appears anywhere.

## §8A Motion Table

Library column: the reference script layer uses an animation library in the
GSAP family with scroll and smoothing helpers and a carousel component for
detail imagery; the free alternative for every row is CSS transitions plus
requestAnimationFrame-driven transforms, which is sufficient. Reduced motion
fallback for every row: instant state change, transparent content shown,
panning and zoom applied without animation.

| # | Trigger | Element / property | From to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Filter select | Filter buttons, opacity | 0.2 to 1 and 1 to 0.2 | 250ms | ease | none | CSS; free: same | CDP |
| 2 | Theme context change | Crosshair sticks, colour | foreground to inverted foreground | 400ms | ease | none | CSS; free: same | CDP |
| 3 | Image load | Product images, opacity | 0 to 1 | 300ms each | ease | none | CSS; free: same | CDP |
| 4 | Theme toggle | Gallery ground, background colour | #F7F4EF to #4A2214 or reverse | 800ms | ease | none | CSS; free: same | CSS |
| 5 | Theme toggle | Wordmark, icons, labels, clock, captions, colour and fill | theme pair swap | 800ms | ease | none | CSS; free: same | CSS |
| 6 | Gallery ready | Gallery container, opacity | 0.0001 to 1 | 800ms background cross included | ease | none | CSS; free: same | CSS |
| 7 | Grid hover or filter | Grid image containers, opacity | 1 to dimmed or reverse | 250ms | ease | none | CSS; free: same | CSS |
| 8 | Presentation switch | Transition boxes, opacity | 0 to 1 | 250ms | ease | none | CSS; free: same | CSS |
| 9 | Variant select | Variant list items, opacity | 0.4 to 1 | 250ms | ease | none | CSS; free: same | CSS |
| 10 | Detail image change | Detail and next-piece images, opacity | 0.00001 to 1 | 300ms | ease | none | CSS; free: same | CSS |
| 11 | Detail open | Down arrow, opacity | 0 to 1 | 600ms | ease | none | CSS; free: same | CSS |
| 12 | Zoom image engage | Zoom layer, background colour | transparent to themed | 300ms | ease | none | CSS; free: same | CSS |
| 13 | Field entry | Product pieces, blur and opacity | blurred transparent to sharp opaque | 800ms to 1200ms, stagger 50ms to 100ms | power3 out | none | GSAP family; free: CSS keyframes | JS |
| 14 | Drag or wheel pan | Field container, transform | current offset to target offset with inertia | 600ms to 1200ms | power3 and power4 out | wheel and drag driven | GSAP family; free: requestAnimationFrame lerp | JS |
| 15 | Zoom step | Field container, scale; readout count | current step to next step | about 800ms | power3 in-out | none | GSAP family; free: CSS transform transition | JS |
| 16 | Filter select | Non-matching pieces, opacity and scale | opaque to faded out; matching re-settle | 400ms to 800ms, stagger 50ms to 100ms | power4 out | none | GSAP family; free: CSS transitions | JS |
| 17 | Cursor label change | Label, translateY inside mask | 105 percent to 0 | about 400ms | power3 out | follows pointer | GSAP family; free: CSS transition | JS |
| 18 | Line button hover | Label translateY; underline translateX and scaleX | 120 percent and minus 105 percent scaled 0, to rest | about 600ms | power4 out | none | GSAP family; free: CSS transitions | JS |
| 19 | Enquire hover | Hover wash, translateY | 105 percent to 0 | about 400ms | power3 out | none | CSS; free: same | CSS |
| 20 | About category hover | Category items, opacity | dimmed to full | 250ms | ease | none | CSS; free: same | CSS |
| 21 | Carousel loading | Carousel preloader, rotation | 0 to 360 degrees loop | 1000ms infinite | linear | none | Carousel component; free: CSS keyframes | CSS |

## Responsive

At and below 967 pixels the chrome recomposes: the wordmark shrinks to 4.1rem,
numbered navigation collapses behind the toggle button and its dropdown, the
clock and city label may hide, the statement paragraph narrows or moves below
the filter row, and the filter and zoom controls anchor to the bottom of the
viewport within thumb reach. The product field pans by touch drag with the
same inertia, pieces render at smaller scale so more of the constellation is
visible, and captions stay at 1.2rem. The product index grid drops to two
columns, then one; the detail overlay stacks its three columns into a single
scrolling column with the information table after the imagery. Page gutter
falls to 1.5rem and section spacing to 12rem. The capture confirmed no
horizontal overflow at 390 pixels wide and no conventional headline element on
the gallery, which is correct: the field itself is the headline. Touch targets
for filters, zoom and toggle stay at least 40 pixels in their smallest
dimension even though the visible type is small.

## What does not exist

There is no video, no audio, no three-dimensional viewer, no augmented
reality preview, no basket or checkout on the homepage, no prices in the
gallery, no sale badges, no search box, no account system, no newsletter
form, no chat widget, no cookie banner in the gallery chrome, no map, and no
conventional hero headline or call-to-action button. The statement paragraph
and the product field carry the first screen alone. Anything not described
above should not be invented; empty off-white or brown space around the pieces
is part of the design.

## Build

Build one self-contained page with the gallery as the primary view and the
index, detail, about and lifestyle states as layered views sharing the top
bar. Define the brown scale, theme pair, gutters and aspect ratios as custom
properties once; theme switching flips the token values and lets the 800
millisecond transitions do the work, so no component may hard-code a theme
colour. Implement the field as a single transformed container holding
absolutely positioned pieces, with pointer drag, wheel and touch handlers
feeding one inertia loop; clamp pan offsets to the field bounds at the current
scale. Filters toggle piece visibility classes and re-run the settle stagger.
Zoom steps are discrete and update the percentage readout. Placeholder boxes
carry visible labels, the correct aspect ratios and per-piece backing colours
from the brown scale, so layout is final before photography exists. The clock
uses the visitor local time, updates each minute, and is hidden from
assistive technology. All interactive elements are native buttons with visible
focus states that survive both themes.

## Verify

Toggle the theme and confirm every surface, label, icon and caption crosses in
800 milliseconds with no element snapping. Click through All, Sleep, Live, Eat
and Work and confirm filter opacity crosses in 250 milliseconds while
non-matching pieces fade and the field re-settles. Step zoom plus and minus
and confirm the readout counts and the field centre stays anchored. Drag the
field and confirm inertia without pieces detaching from their captions. Move
the pointer across pieces, empty field and navigation and confirm the
crosshair label names each action, then confirm the native cursor returns on
touch. Open a product, switch variants, hover the enquire button, and close
back to the preserved filter and zoom. Check 390 pixels wide for overflow and
thumb-reachable controls. Enable reduced motion and confirm instant theme,
filter and zoom changes with all pieces visible. Finally, search the build
for currency symbols, real product names and non-example contact addresses;
all three searches must return nothing.
