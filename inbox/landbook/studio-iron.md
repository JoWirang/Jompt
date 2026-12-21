---
title: Plinth & Pin
sourceUrl: https://studio-iron.com
siteType: Shopping & Retail
author: agot
tags: curated objects, design shop, editorial commerce, product grid, independent makers
---

# Plinth & Pin

## Role

You are a senior front-end engineer and interaction designer building a
single-page, editorial e-commerce homepage for a fictional curated objects
shop. You reproduce layout, rhythm, typography, colour, and motion with
measured precision, while every brand, maker, product, place, and sentence
of copy is invented for this build. You favour plain CSS transitions,
small vanilla JavaScript state machines, and semantic HTML over heavy
frameworks. Where a measured value is given in milliseconds, pixels, or a
cubic-bezier curve, you use that exact value rather than a close guess.

## Goal

Build the complete homepage of Plinth & Pin, a fictional shop selling a
tight edit of objects, furniture, and apparel from independent makers.
The page must feel like a printed gallery catalogue that happens to sell:
white ground, black type, hairline rules, large quiet product photography
rendered here as labelled placeholder boxes, uppercase micro-labels, and
long stretches of breathing room. A visitor should be able to scan the
seasonal collection tiles, read the mission statement, browse three
product groupings, open a bag drawer, open search and account affordances,
read a maker highlight, subscribe to a newsletter, and reach a complete
footer, all on one scrolling page with a sticky header and a mobile
bottom menu.

## Rules

1. Everything is fictional. The shop is Plinth & Pin. Makers, products,
   collections, editors, and places named below are invented; do not
   substitute real names, and do not add real logos, real photographs of
   people, or real product imagery. Every image is a labelled placeholder
   box with its aspect ratio and a short caption inside it.
2. Prices, where shown, are written out in words, for example "four
   hundred and eighty" followed by the words for the currency spelled in
   full. Never use a currency symbol and never use a three-letter
   currency code.
3. Any email address or link shown in copy uses a placeholder domain and
   sits in the middle of a sentence, for example: write to
   hello@plinthandpin.example for wholesale enquiries and expect a reply
   within two working days. Never end a sentence with a placeholder
   address, and never show a telephone number.
4. No video anywhere on the page. The reference capture contains zero
   video elements; motion is CSS transitions, one marquee, one small
   bouncing glyph, lazy-image fades, and a sliding bag drawer.
5. Motion values in section 8A are measured. Each row carries a source
   label: CDP rendered, CSS measured, or JS literal. Rows marked not
   recorded must be built as static or instant states; do not invent a
   duration for them.
6. Respect prefers-reduced-motion everywhere: the marquee stops, the
   bouncing glyph rests, shimmer placeholders become flat, and every
   transition collapses to an instant state change while remaining fully
   operable.
7. The page is self-contained: one HTML file, inline styles and scripts,
   no external fonts, images, or libraries required to render. A free
   carousel or smooth-scroll library may be mentioned in comments as an
   alternative, but the build must work without it.
8. Accessibility is structural: skip link first, visible focus rings,
   aria-expanded on every toggle, aria-labels on icon buttons, alt text
   equivalents on placeholder boxes via role="img", and a bag drawer that
   traps focus while open and returns focus to its trigger on close.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheets, in order of frequency:

- Paper white #ffffff: page ground, header ground when solid, card ground.
- Ink black #000000: primary type, rules, mission band ground, buttons.
- Mist grey #ebebeb: hairline dividers, tile borders, skeleton fills.
- Pale grey #f6f6f6 and #f0f0f0: placeholder box fills, hover washes.
- Mid grey #777777: secondary type, maker names under product titles,
  sold-out labels, footer microcopy.
- Border grey #e4e4e7 and #e2e2e2: input borders, drawer edges.
- Translucent white #ffffffb3, #ffffffa6, #ffffffd9: captions and chips
  sitting over imagery.
- Translucent black #0000001a and #00000080: scrims behind the bag drawer
  and menu overlay, soft shadows.
- Signal red #bf000f and soft red #ff6568: form error text only, never
  decoration.
- Signal green #00a544: form success text only.
- The mission band inverts the pair: black #000000 ground, white #ffffff
  type. No accent colour exists anywhere else; if a state needs emphasis
  it uses black fill with white type, or an underline.

Type system:

- Primary sans: a neutral grotesque in the Albert Sans / Inter family.
  In this self-contained build use the system stack
  "Helvetica Neue", Arial, sans-serif with -0.01em letter-spacing on
  headings. Body copy 15px, line-height 1.5.
- Serif italic accent: a bookish serif used sparingly for editorial
  asides, pull words in the newsletter headline, and maker names in the
  highlight. Use Georgia, "Times New Roman", serif, italic, same size as
  surrounding sans so the contrast is texture, not scale.
- Micro-labels: 11px, uppercase, letter-spacing 0.2em, weight 500. Used
  for collection names, eyebrow labels, buttons, and footer headings.
- Product titles: 14px, weight 500, sentence case, black.
- Maker names: 13px, regular, #777777, directly under the title.
- Section headings: clamp(28px, 4vw, 44px), weight 500, letter-spacing
  -0.02em, sentence case, except the mission statement which is
  uppercase, centred, max-width 1200px, letter-spacing clamped between
  -0.04em and -0.02em.
- Newsletter headline: clamp(32px, 5vw, 56px) with selected words in
  serif italic.
- Prices and counts: tabular figures, 13px. The bag count sits in square
  brackets, for example Bag [ 0 ], with spaces inside the brackets.
- Corner radius is effectively zero: tiles, cards, buttons, and inputs
  are square-cornered. The only rounded shapes are the small toggle
  slider in the consent banner and the bouncing glyph.
- Spacing rhythm: 24px page gutters on desktop, 16px on mobile;
  80px vertical padding inside the mission band; 48px gaps in the
  marquee track; 40px column gap in the three-column menu preview row.

## §2 Skip link, header, and primary navigation

The first focusable element is a skip link, visually hidden above the
viewport, labelled "Skip to content". On focus it slides down into the
top-left corner: white ground, black 13px type, 8px 16px padding, top
transition 200ms (CSS measured; easing not stated in the declaration, so
use the default ease and label it as such in code comments).

The header is sticky at the top, full width, and begins transparent over
the hero, then turns solid white with black type once the page scrolls
or a menu opens. The background-colour and colour change transitions
over 250ms with ease (CSS measured). Layout is a twelve-column grid:
left cluster holds Search, Account, and Bag [ 0 ] as text buttons at
13px; the centred wordmark "PLINTH & PIN" in 13px uppercase
letter-spacing 0.2em sits in the middle columns; the right cluster holds
the primary navigation Shop, About, Events. On mobile the wordmark
remains centred at 13px (CDP rendered mobile check: heading size 13px,
no horizontal overflow at 390px width) and the clusters compress to
Search and Bag only, with Shop, About, Events moving into the bottom
menu described in section 9.

The wordmark itself fades: opacity transition 100ms with
cubic-bezier(0.075, 0.82, 0.165, 1) (CDP rendered and CSS measured agree
exactly). It dims while the header state changes and returns to full
opacity; it never moves or scales.

Nav links and text buttons use a hover underline that grows from left to
right: an ::after bar, 1px tall, black, scaleX from 0 to 1 with
transform-origin left, transition transform 400ms
cubic-bezier(0.22, 0.61, 0.36, 1) (CSS measured). This is the signature
easing of the page; reuse it nowhere else so it stays distinctive.

Search opens a full-width overlay panel under the header with a single
large input ("Search objects, makers, collections"), a close button,
and, once typing starts, a three-column preview row: results list,
a 5/4 aspect preview image placeholder, and a short text column, with
40px column gaps and grid-template-columns 1fr 33% 1fr when a preview is
present (CSS measured). The preview image fades in with a 250ms
opacity keyframe animation, opacity 0 to 1 (CSS measured). Menu overlay
panels fade with opacity 200ms ease-in-out and a delayed visibility
toggle: opening uses visibility 0s linear 0s, closing uses visibility 0s
linear 200ms so the fade-out is seen before the panel leaves the tab
order (CSS measured). Thumbnail hovers inside menus fade opacity over
150ms ease (CSS measured). Chevron icons rotate on expand with transform
200ms (CSS measured, easing not stated). Menu links transition all
properties over 200ms (CSS measured).

Account is a plain link to a fictional sign-in page; on this homepage it
is an affordance only and its destination behaviour is not recorded.
Bag [ 0 ] opens the bag drawer in section 9.

## §3 Hero and the seasonal collection tiles

The hero is not a headline banner; the page opens directly into commerce.
Directly under the header sits a collection heading, "Twelve Things —
Spring Edit", followed by a
grid of eight collection tiles. Each tile is a tall placeholder image
box (aspect ratio 3/4), a collection name in 11px uppercase
letter-spacing 0.2em, and a small line naming the edit it belongs to.
Two of the eight tiles carry a "Sold Out" label in #777777 above the
name. The eight fictional collections are: SALTGLAZE, PALE SIGNAL,
UNDERSTRUCTURE, DEWLINE, EMPTY ROOM, STATIC BLOOM, COLD KEEPING, and
HOLLOW. Tiles two and five are the sold-out pair. Order matters: the
sold-out tiles sit at positions two and five so the grid rhythm is
interrupted early, exactly as captured.

Tile images scale gently on hover: transform 500ms on the category tile
image (CSS measured, easing not stated; use ease-out and note the
substitution). The scale is small, 1 to 1.04, with overflow hidden on the
tile so edges never spill. Story tiles lower on the page use the same
idea at 600ms (CSS measured). Nothing else on the tile moves; the label
stays put.

Above or below the tile grid, depending on viewport, runs a marquee
strip: a single line of uppercase micro-label text, gap 48px between
repeats, padding-right 48px, translating from 0 to -50% over 40000ms
linear infinite (CSS measured). The fictional marquee text reads
"NEW OBJECTS EACH SEASON — SMALL BATCHES — MADE BY HAND —" repeated
enough times to fill twice the viewport width so the -50% loop is
seamless. Under reduced motion the marquee is static and the text is
shown once, centred.

A small decorative bouncing glyph (a simple filled circle with two horn
nubs, drawn as inline SVG, never a photograph) sits near the newsletter
or footer area: animation 900ms ease-in-out infinite, keyframes at 0%,
80%, and 100% opacity 0.4, translateY(0), scale(1); at 40% opacity 1,
translateY(-50%), scale(1.05); transform-origin bottom (CSS measured).
Under reduced motion it rests at opacity 0.7 with animation none (CSS
measured). A second decorative pair, a drifting and bobbing motif, uses
keyframes translate and rotate between -6% / -4deg and 6% / 4deg and a
vertical bob to -8%; its duration was not captured in the served CSS
excerpt, so its timing is not recorded: render it static, or omit it,
rather than inventing a duration.

## §4 Mission band

A full-bleed black band follows the tiles: background #000000, white
type, padding 80px 24px, centred. The heading reads "Dedicated to a new
era of making." in uppercase, max-width 1200px, margin auto. Beneath it,
one paragraph at 16px, line-height 1.6, max-width 760px, centred:
"Plinth & Pin exists to support work that is thoughtful, intentional and
materially honest — objects that carry the imprint of the hand, the mind
and the place from which they emerge." That sentence is the emotional
centre of the page; give it air. No button sits in the band. The band
has no entrance animation in the capture; it is simply there when
scrolled to, and any reveal timing for it is not recorded.

## §5 Product grid, gift edit, and editor's edit

The main product grid follows. Each card: placeholder image box aspect
ratio 4/5 on #f6f6f6, product title 14px, maker name 13px #777777, and
either a price written in words or a "Sold Out" label. Cards sit in a
four-column grid on desktop, two columns under 920px, with 24px gutters
and generous 48px row gaps. The fictional opening twelve are:

1. Linkmail Chair (2021) — Atelier Vantrel
2. Square Toe Rubber Mules, Chalk — Body Weather Devices, with a size
   row 37 38 39 40 41 42 43 44 shown as small bordered squares under the
   title, the selected size filled black with white type
3. Stem Vase — Hearth & Daughter
4. Samuela L — Sable Works
5. Soft Jug (2021) — Atelier Vantrel
6. Sounding Lamp Two — Rook Workshop
7. Rabbit Beast Mirror — Gary Pell
8. Rubber Table, Medium — Atelier Fennel
9. Designed Objects, Metal Chair One — C. J. Ashlar
10. Tubular Chair — Andu Masefield
11. Lattice Table, Tall — Northlight Objects
12. Open-Ended Chat Table — Rook Workshop

All maker and person names above are invented for this build. Product
titles are generic object descriptions; they describe things, not brands.

Image loading behaviour is a measured system, not decoration. Every
product image placeholder begins with a shimmer: a ::before layer
animating a linear-gradient sweep over 2100ms ease-in infinite (CSS
measured; CDP rendered confirms 2100ms linear on seventy-eight card
pseudo-elements). When the image is ready, the shimmer fades out and the
image fades in, both opacity 500ms ease-in-out (CSS measured; CDP
rendered captured fifty-four such opacity transitions, half with 0ms
delay and half with 300ms delay, so stagger the fade-in by 300ms for
cards below the first row). In this self-contained build, simulate the
load with a short timer per card so the shimmer-then-fade sequence is
visible once, then never repeats. Under reduced motion, show the final
placeholder immediately with no shimmer.

Under the grid, a centred text link "All objects" and a bordered button
"Shop all objects" (11px uppercase, letter-spacing 0.2em, 12px 20px
padding, 1px black border, transition all 200ms, CSS measured) invert
on hover: black ground, white type.

Next, the gift edit section: heading "The Plinth & Pin Gift Edit",
paragraph: "Explore a curated selection of objects chosen for their
form, character and story. Thoughtful pieces defined by material, craft
and permanence; considered gifts, made to be given and treasured." Then
a row of five cards: Arc Annex Two — Anouk Mellis, Samuel M —
Sable Works, Flare Forty — Twelve Degrees Studio, Naked Mules — Body
Weather Devices, Rubber Lamp, Small — Atelier Fennel, Hug Tray — Kian
Maghsood. Six cards; let the row scroll horizontally on mobile.

Then an editor's edit: heading "Maren's Edit" , a
shorter row reusing Stem Vase, the sold-out Linkmail Chair, Rubber
Table Medium, Hug Tray, and Axis — Anouk Mellis. Reuse is intentional;
the same object appearing in three edits is part of the reference's
catalogue logic.

## §6 Maker highlight

A two-column editorial section. Left: eyebrow "Designer Highlight" in
11px uppercase, maker name "Atelier Vantrel" as a 44px heading, then
three paragraphs of invented biography, beginning: "Founded by Ines Vantrel in
the fictional city of Porto Blanco, Atelier Vantrel works at the porous
boundary between art, design and narrative construction, creating
objects that challenge the conventions of everyday life through material
experimentation and speculative storytelling." Continue with two more
paragraphs in the same register: one on alienation, abstraction, and the
pathology of concrete; one rejecting design as autonomous sculpture in
favour of works activated through use — sat on, touched, switched on,
lived with. Keep the prose elevated and specific; do not shorten it to
marketing copy.

Right: a vertical stack or two-column grid of eight product cards from
this maker: Linkmail Chair (2021), Ballfoot Chair (2020), Linkmail
Camping Stool (2024), Institution Chair (2020), Linkmail Cobweb
Chandelier (2024), Wax Clock (2022), Wax Clock Altar (2022), Soft Jug
(2021). Years in parentheses are part of the titles. Cards reuse the
section 5 card component, shimmer, and fade timings exactly.

## §7 Newsletter and footer

Newsletter section: heading with serif-italic accents, "Be the first to
hear about new objects, collections and studio news." where the words
objects, collections, studio, and news are set in serif italic on their
own lines or inline with line breaks so the headline stacks in a narrow
column, max-width 640px. Below: an email input with 1px #e4e4e7 border,
square corners, 14px type, placeholder "Email address", and a submit
button labelled "Subscribe →" (the arrow is part of the label), black
ground, white 11px uppercase type, transition all 200ms. Under the
form, 12px #777777 consent copy: "I agree to receive marketing emails
from Plinth & Pin. You can unsubscribe at any time. View our Privacy
Policy." with Privacy Policy underlined. Error state uses #bf000f text;
success state uses #00a544 text; both appear under the input without
shifting layout (reserve 20px). Validation timing and any success
animation are not recorded; show the message instantly.

Footer: four columns on desktop. Column one, "Studio": About, Design,
Events. Column two, "Support": Shipping & Returns, Contact. Column
three, "Account": sign-in and register links. Column four, "Social":
Instagram as a text link. Headings are 11px uppercase letter-spacing
0.2em; links 13px with the 400ms cubic-bezier(0.22, 0.61, 0.36, 1)
underline. Bottom row: "© 2026 Plinth & Pin Collective Ltd. All rights
reserved." left; Terms of Service, Privacy Policy, Cookies,
Accessibility, Cookie settings right, all 12px #777777. The year is
2026. A consent banner may appear above the footer: it slides and fades
in with transform 350ms ease and opacity 350ms ease (CDP rendered and
CSS measured agree), contains a short sentence, an accept button
(transition all 200ms), and a toggle slider (transition all 200ms, knob
transition all 200ms). Dismissing it reverses the same 350ms motion.

## §8A Motion Table

Source labels: CDP rendered means captured from the rendered page;
CSS measured means read from the served stylesheet; JS literal means a
value found in the JavaScript chunks; not recorded means no measured
value exists and none may be invented. Trust order where values
conflict: CDP rendered, then CSS measured, then JS literal, then visual
impression. The CDP capture recorded 135 animation events; the first
navigation attempt failed with an empty response and the retry on the
www host succeeded, which is recorded honestly here rather than hidden.

| # | Trigger | Element / property | From → To | Duration / delay | Easing | Source | Reduced-motion fallback |
|---|---------|--------------------|-----------|------------------|--------|--------|-------------------------|
| 1 | Image ready | Product card image opacity | 0 → 1 | 500ms / 0ms first row, 300ms later rows | ease-in-out | CDP rendered + CSS measured | Instant, no fade |
| 2 | Image loading | Card shimmer ::before sweep | gradient sweep loop | 2100ms infinite | linear (CDP) / ease-in (CSS shorthand) | CDP rendered wins | Flat placeholder |
| 3 | Consent banner appears | Banner transform + opacity | translated down, 0 → resting, 1 | 350ms / 0ms | ease | CDP rendered + CSS measured | Appears instantly |
| 4 | Header state change | Wordmark opacity | 1 → dim → 1 | 100ms / 0ms | cubic-bezier(0.075, 0.82, 0.165, 1) | CDP rendered + CSS measured | Instant |
| 5 | Scroll past hero | Header background + colour | transparent → #ffffff, type to #000000 | 250ms / 0ms | ease | CSS measured | Instant |
| 6 | Hover nav / footer link | Underline ::after scaleX | 0 → 1, origin left | 400ms / 0ms | cubic-bezier(0.22, 0.61, 0.36, 1) | CSS measured | Underline appears instantly |
| 7 | Focus skip link | Skip link top | hidden above → visible | 200ms / 0ms | not stated, use ease | CSS measured | Instant |
| 8 | Open menu / search overlay | Panel opacity + visibility | 0 hidden → 1 visible | 200ms, visibility 0s delay 0s | ease-in-out | CSS measured | Instant, still focusable correctly |
| 9 | Close menu / search overlay | Panel opacity + visibility | 1 visible → 0 hidden | 200ms, visibility 0s delay 200ms | ease-in-out | CSS measured | Instant |
| 10 | Hover menu thumbnail | Thumbnail opacity | 0.6 → 1 | 150ms / 0ms | ease | CSS measured | Instant |
| 11 | Search preview appears | Preview image opacity | 0 → 1 | 250ms / 0ms | not stated (keyframe) | CSS measured | Instant |
| 12 | Expand menu section | Chevron transform rotate | 0deg → 180deg | 200ms / 0ms | not stated, use ease | CSS measured | Instant rotation |
| 13 | Hover category tile | Tile image transform scale | 1 → 1.04 | 500ms / 0ms | not stated, use ease-out | CSS measured | No scale |
| 14 | Hover story tile | Story image transform scale | 1 → 1.04 | 600ms / 0ms | not stated, use ease-out | CSS measured | No scale |
| 15 | Page idle | Marquee track translateX | 0 → -50% loop | 40000ms infinite | linear | CSS measured | Static, shown once |
| 16 | Page idle | Bouncing glyph transform + opacity | rest 0.4 → -50% / 1.05 / 1 at 40% | 900ms infinite | ease-in-out | CSS measured | Resting at opacity 0.7, no animation |
| 17 | Open bag drawer | Drawer transform translateX | 100% → 0 | 200ms / 0ms | ease-in-out | CSS measured | Instant, focus trap unchanged |
| 18 | Hover bag header button | Button underline width | 0 → full | 300ms out, 250ms on hover-in | ease-in-out | CSS measured | Instant |
| 19 | Open mobile bottom menu | Panel max-height | 0 → calc(100vh - 120px) | 500ms / 0ms | ease-in-out | CSS measured | Instant |
| 20 | Bottom menu opens | Heading + item opacity | 0 → 1 | 400ms / 400ms delay | ease | CSS measured | Instant, no delay |
| 21 | Bottom menu closes | Heading + item opacity | 1 → 0 | 200ms / 0ms | ease | CSS measured | Instant |
| 22 | Hover bordered button | Background + colour invert | white/black → black/white | 200ms / 0ms | not stated, use ease | CSS measured | Instant invert |
| 23 | Carousel slide change | Slide track transform | slide n → n+1 | not recorded | not recorded | JS literal: carousel library present, timing not captured | Instant slide change |
| 24 | Scroll reveal of sections | Section opacity / translate | not recorded | not recorded | JS literal easings exist (see below) but are unmapped | JS literal, unmapped | Content visible by default |
| 25 | Decorative drift motif | Translate / rotate keyframes | -6%/-4deg → 6%/4deg | not recorded | not recorded | CSS keyframes only | Static |

JS literal values found in the chunks, recorded separately because they
could not be mapped to specific elements: durations of 300ms (twice),
1000ms, 800ms, 450ms, and 400ms; easings cubic-bezier(0.25, 0.1, 0.35,
1), cubic-bezier(0.4, 0, 0.1, 1), and cubic-bezier(0.32, 0.72, 0, 1);
spring stiffness values 220, 100, 500, and 550 with stagger-children
support, indicating a spring-based motion library; a carousel library
with a 1000ms linear preloader spin; a smooth-scroll library; and
IntersectionObserver usage in four places. Because none of these could
be tied to a named element with confidence, they are listed here for the
builder's awareness and must not be assigned to rows 23 to 25 as if
measured. If the builder chooses to add a scroll reveal, the honest
choice is to label it as an addition, use 450ms with
cubic-bezier(0.25, 0.1, 0.35, 1), and keep content visible when
JavaScript is off. Free alternatives if a library is wanted: Motion
(the free successor to the spring library detected) for springs, Swiper
for the carousel, Lenis for smooth scroll; all three are optional and
the page must work without them.

## §9 Bag drawer, bottom menu, and overlays

Bag drawer: fixed right panel, width min(420px, 100vw), full height,
white ground, 1px left border #e4e4e7, over a #00000080 scrim. Header
row: "Bag [ 0 ]" left, "Close" button right; the close button underline
animates width 300ms ease-in-out, 250ms on hover-in (CSS measured).
Body, empty state: "Your bag is empty" centred at 16px, and a bordered
"Continue shopping" button that closes the drawer. A "Loading…" state
exists in the capture for bag contents; show it briefly when the drawer
first opens with items, with the ellipsis character. Drawer motion:
transform translateX 100% to 0 over 200ms ease-in-out (CSS measured).
Cart item thumbnails reuse the shimmer and 500ms fade system. Focus is
trapped; Escape closes; scrim click closes; focus returns to the Bag
button.

Mobile bottom menu: a fixed bottom bar with a frosted panel
(backdrop-filter blur 18px, translucent light gradient ground) that
expands upward: max-height 0 to calc(100vh - 120px) over 500ms
ease-in-out, margin-bottom 8px when open, overflow-y auto, scrollbar
hidden (CSS measured). Inside, a heading and menu items fade from
opacity 0 to 1 over 400ms ease with a 400ms delay once open; on close
they fade out over 200ms ease with no delay (CSS measured). Items are
centred, uppercase micro-labels: Shop, About, Events, Search, Account.
The panel is pointer-events none while closed.

Search and menu overlays follow section 2 timings. No modal, tooltip,
tab set, accordion, theme toggle, or language switcher was confirmed on
the homepage; do not add any.

## Responsive

Breakpoints measured in the stylesheet: max-width 1200px, 1024px,
920px (the main structural break, used five times), 919px, 720px, plus
min-width 920px, 40rem, 48rem, 80rem, and 96rem utility tiers, and a
hover:hover guard so tile scale and underline growth only apply where
hover exists. Behaviour: above 920px, four-column product grid, full
header clusters, four-column footer, maker highlight two columns. At or
below 920px: two-column product grid, header compresses to Search,
wordmark, Bag; primary nav moves to the bottom menu; maker highlight
stacks with biography first; gift and editor rows scroll horizontally
with snap. At or below 720px: collection tiles two columns, newsletter
headline stacks fully, footer two columns, mission padding reduces to
56px 20px. At 390px wide there must be no horizontal overflow (CDP
rendered check passed) and the wordmark remains 13px centred. Touch
targets are at least 44px tall in the bottom menu and drawer. Images
are placeholder boxes, so aspect ratios hold layout with zero shift.

## What does not exist

No video, no autoplay media, no hero headline banner, no price symbols
or currency codes, no telephone numbers, no real photographs, no people
photography, no testimonials, no ratings or review stars, no countdown
timers, no pop-up discount modal, no chat widget, no cookie wall
blocking content (only the dismissible consent banner), no dark mode
toggle, no language switcher, no breadcrumb on the homepage, no
pagination (the grid ends with the All objects link), and no footer
newsletter duplicate. If a component is not described above, it was not
in the capture and must not be invented.

## Build

One self-contained HTML file. Semantic landmarks: header, nav, main,
section per numbered part with aria-labelledby, footer, and an aside for
the bag drawer with role="dialog" and aria-modal="true". CSS custom
properties for the palette hexes in section 1; do not introduce other
colours. Placeholder boxes: divs with role="img", aria-label describing
the fictional object, background #f6f6f6, centred 11px uppercase caption,
and the shimmer ::before layer. JavaScript: small state machines for
header solid state on scroll, search overlay, bag drawer with focus
trap, bottom menu, consent banner, size selector, newsletter validation
with the red and green message colours, and the simulated image-load
timers that trigger the 500ms fades with the 300ms stagger for later
rows. All copy fictional as specified; prices in words; the single
placeholder email sits mid-sentence as shown in the Rules. Write to
hello@plinthandpin.example for wholesale enquiries and expect a reply
within two working days — that sentence, placed in the footer support
column, is the model for any contact copy.

## Verify

Check before delivery: header fences present and tags on one line;
every hex in section 1 used and no extra colours; wordmark fade 100ms
cubic-bezier(0.075, 0.82, 0.165, 1); underline 400ms
cubic-bezier(0.22, 0.61, 0.36, 1); shimmer 2100ms with 500ms ease-in-out
fades and 300ms stagger; marquee 40000ms linear translating to -50%;
glyph 900ms ease-in-out with the 40% keyframe; drawer 200ms ease-in-out;
bottom menu 500ms ease-in-out with 400ms delayed item fade; consent
banner 350ms ease; reduced-motion pass with keyboard only; 390px width
with no horizontal overflow; bag drawer focus trap and Escape; sold-out
tiles at positions two and five; size row 37 to 44; prices in words with
no symbols; placeholder email mid-sentence; zero video elements; and no
real names anywhere outside the sourceUrl header line.
