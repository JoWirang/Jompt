---
title: Frame & Field — Entertainment Campaign Studio
sourceUrl: https://www.lxlcreative.co.uk
siteType: Agency & Studio
author: tole
tags: agency, entertainment, key-art, showreel, card-stack
---

# Frame & Field — Entertainment Campaign Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding a
fictional entertainment campaign studio homepage from the specification
below. Treat this document as the complete brief: every section, label,
colour role, type role, and motion behaviour you need is described here.
Build a single self-contained page with semantic HTML, modern CSS, and a
small amount of vanilla JavaScript for the image swaps, the scrolling card
stack, the testimonial rotation, the theme changes between sections, and
the menu state. Do not fetch copy, imagery, fonts, or data from anywhere
else, and do not invent sections that are not listed.

## Goal

Recreate the feeling of a nimble, design-led studio that makes complete
360-degree campaigns for film and television: key art, social assets, unit
photography, electronic press kits, editorial, and live activations, all
from one team. The page is a single long scroll with a strong rhythm of
dark and light fields. It opens on a dark, full-viewport hero where a
three-line statement sits over a stack of campaign photographs that swap
as the pointer moves. A full-bleed showreel video section follows,
carrying the studio's one-paragraph pitch with two handwritten accent
words. Then come a pinned stacked-card services section, a short origin
story with cycling images, a featured-projects deck, a light "why us"
section with three value pillars, auto-rotating testimonials, a
sister-studio band, and a dark footer with a mini showreel player and one
large call to action. The visitor should leave understanding that this
fictional studio, Frame & Field, can run a whole campaign or a single
deliverable, and that the next step is simply to get in touch.

## Rules

- Use only the fictional brand, people, projects, and copy in this
  document. Frame & Field is invented; do not substitute any real company,
  production, programme, or person, and do not link to any real external
  site.
- All contact links use the reserved `.example` suffix, for example
  `hello@frameandfield.example` and
  `https://frameandfield.example/contact`. Never use a routable domain.
- Every photograph, video, poster, and portrait is a labelled placeholder
  box: a flat or subtly graded rectangle carrying a short caption such as
  "Placeholder — campaign key art, portrait crop". Never hotlink or embed
  real imagery, and never leave an empty void without a label. The
  showreel areas are labelled placeholder panels with a play affordance,
  not real video files.
- Do not build a cookie banner, consent dialog, newsletter pop-up, chat
  widget, age gate, or any modal that blocks first paint. Nothing on this
  page asks for consent.
- Keep the palette to the measured values in §1. If a shade is not listed,
  derive it with opacity over the dark ink or the cream rather than
  introducing a new hue.
- Motion timings come only from the §8A Motion Table. Where the table says
  "not recorded", choose a restrained implementation and label it in code
  as an interpretation; never present an invented duration as measured
  fact.
- Respect `prefers-reduced-motion`: stop the hero image swap, the image
  cycle, and the testimonial auto-advance, show all revealed text
  immediately, and remove parallax and theme transitions.
- The page must work with JavaScript disabled as a readable, fully visible
  document in section order; scripting only enhances it with swaps,
  stacking, and rotation.
- Interactive elements are real links or buttons with visible focus
  states, adequate contrast on both dark and light fields, and touch
  targets of at least 44 by 44 pixels. Sound never starts on its own; the
  showreel placeholder is silent until a visitor presses play.

# Replica Specification

## §1 Palette and type

The measured palette is warm and theatrical: a near-black brown ink, a
pale butter-cream light field, and one hot orange-red brand accent, with
sky, royal blue, and deep berry held back for individual cards and the
sister-studio band. Build from exactly these values and no others:

- Warm ink `#27201d` — the dark field: hero background, showreel surround,
  services and projects sections, footer, and primary text on light
  fields. It is a brown-black, never a neutral grey-black.
- Butter cream `#fcf2bd` — the light field: the "why us", testimonials,
  and sister-studio sections, and primary text on dark fields. It reads
  as pale yellow paper, not white.
- Signal orange-red `#ff5121` — the single brand accent: primary button
  fills, heading accent words, active pagination, hover states, and the
  selection colour. Use it as a signal, never as a full section wash.
- Pale sky `#e2f2fd` — a cool card face used inside the services stack and
  as a soft panel behind imagery on light fields.
- Royal blue `#055dff` — reserved for the sister-studio identity: its
  wordmark accent, its button, and small markers in that band only.
- Deep berry `#760021` — a rich wine card face inside the services stack
  and behind one featured-project panel.
- Paper white `#ffffff` — text on the orange-red and royal-blue fills,
  and the brightest highlight inside placeholder gradients.

Tints and borders are these colours at reduced opacity: cream at 20%
opacity for hairlines on dark, ink at 20% opacity for hairlines on light,
and secondary text is the field's foreground colour at roughly 60–70%
opacity. Cards on a field are that field lightened or darkened by a small
step, never a new hue.

Typography uses three voices. Display headings are a very wide,
uppercase, tightly-tracked grotesque sans with heavy weight and short
line-height; the hero statement and section titles use this voice at
fluid sizes that scale with viewport width, the largest display line
reaching roughly ten times the base size on wide screens and section
titles roughly two-and-a-half to four-and-a-half times. Body copy,
navigation, and buttons are a clean, humanist sans in regular and medium
weights, sentence case, with generous line-height. The third voice is an
informal handwritten script used sparingly for single accent words inside
otherwise grotesque sentences — a word such as "biggest" or "great"
rendered as if annotated by hand, slightly larger than its neighbours and
in the accent colour. Small labels, eyebrows, and button text are the
body sans in semibold uppercase with wide letter-spacing. Corners are
softly rounded throughout: cards and panels use a three-quarter-rem to
one-and-a-quarter-rem radius, and buttons are fully pill-shaped. The
layout grid is twelve columns with a fluid side margin that grows from
about one-and-a-quarter rem on small screens to about three rem on wide
screens, and a consistent three-quarter-rem gutter.

## §2 Header and navigation

A fixed header sits over the page, transparent at rest, its foreground
colour flipping between cream and ink as the section beneath it changes
theme. On desktop it is a three-part bar: left links "Work" and
"Services", a centred wordmark "Frame & Field", and right links "Field
Studios", "About", and "Contact". "Work", "Services", and "Field Studios"
open large dropdown panels on hover or focus: the Work panel previews
three featured projects plus an "All work" button; the Services panel
lists the six services plus an "All services" button; the Studios panel
splits into two halves, one describing the sister studio for brands and
music with an "Explore Studios" button, the other describing the main
entertainment studio with an "Explore the Studio" button. Dropdown panels
are rounded cards that drop from the bar with a soft shadow. On small
screens the bar collapses to the wordmark and a menu button; the opened
menu is a full-screen overlay listing Work, Services (expandable to the
six services), Field Studios, About, and Contact in large display type.
Nav link labels carry a hand-drawn underline that draws itself in on
hover. A custom cursor bubble labelled "Drag" appears over draggable
areas on pointer devices; it never replaces the native cursor elsewhere
and never appears on touch.

## §3 Hero

The hero fills the viewport on the warm ink field. Behind everything is a
stack of six full-bleed campaign-photograph placeholders — labelled, for
example, "Placeholder — period-drama key art, landscape crop",
"Placeholder — baking-show poster art", "Placeholder — soldiers in an
alley, unit still", and three further production stills. One image is
visible at a time. On pointer devices the hero is divided into an
invisible three-by-two grid and moving the pointer into a new cell
hard-swaps the backdrop to that cell's photograph instantly, with no
fade, so scrubbing the pointer across the hero flicks through the six
stills like a contact sheet while the statement stays fixed. On touch
devices, where there is no pointer to scrub with, the stack instead
advances on its own every one and a half seconds. Over it, in cream wide
uppercase display type, three stacked lines read "Real craft." / "Real
people." / "Real results.", left-aligned to the grid with the third line
carrying the orange-red accent. There is no hero button and no
sub-paragraph; the statement and the imagery do all the work. A subtle
dark gradient at the foot of the hero keeps the transition into the next
section clean.

## §4 Showreel and pitch

The second section is a full-bleed showreel panel: a labelled placeholder
reading "Placeholder — studio showreel, 16:9" that fills the width and
most of the viewport height, with a small pill-shaped "Sound" toggle —
label plus a switch track and dot — anchored at its lower corner. The
toggle is off by default and nothing plays audibly without a press. As
the visitor scrolls, the panel scales or zooms gently within its frame.
Beneath or overlaid at the panel's foot is the pitch paragraph in large
cream type: "Frame & Field produces 360° creative campaigns for some of
the biggest names in entertainment. From key art to social assets, unit
photography to press kits, we make sure every asset is perfectly aligned,
consistently brilliant and delivered without fuss." The words "biggest"
and "brilliant" are set in the handwritten accent voice in orange-red,
slightly rotated, as if scribbled over the sentence.

## §5 Services card stack

Still on the dark field, a section header pairs the wide display title
"Our services" with a short paragraph — "From concept through to
delivery, we create and produce campaigns that are thoughtful,
collaborative, and built to land across every touchpoint." — and an "All
services" pill button. Below, six large rounded cards form a pinned
stack: the section pins in place while scrolling drives the pile, the
cards offset from each other by a small stepped gap so their edges read
as a deck, and one by one the top card flies up and away — rising,
scaling slightly, and rotating a few degrees in a random direction — to
reveal the next beneath. Scrubbing back up reverses the sequence. Each
card carries one service name in huge display type, a small icon, and a
full-bleed placeholder visual: "Activations", "Editorial", "Press Kits",
"Unit Photography", "Social Campaigns", and "Key Art", in that order.
Card faces rotate through the palette — berry, sky, cream, orange-red,
royal blue, and ink — with text flipping between cream and ink for
contrast, and each whole card is a link to that service. Hovering a card
lifts its visual slightly and wiggles its icon.

## §6 Origin story

A quieter dark section tells the origin in one large statement: "From a
back-room start to a busy city studio, Frame & Field is a nimble 360°
agency with the ability to work across the whole campaign, or to focus on
specific deliverables." The "360°" is set in the handwritten accent. A
smaller line follows — "Click below to learn more about our team." — and
an "About us" pill button. Beside or behind the text, two portrait
placeholder photographs of the team at work swap between each other at
scroll-progress thresholds as the section passes through the viewport,
hard-swapping in place rather than sliding.

## §7 Featured projects

The featured-work section header repeats an eyebrow "Featured", the
display title "Discover some of our favourite projects", and a "See all
work" pill button. Below, four project cards form a fanned deck rather
than a grid: the front card sits square, and each card behind it peeks
out a few pixels lower and a touch smaller, so the pile reads as a stack
of posters. A thin progress bar fills over five seconds, then the deck
advances: the front card cycles to the back, the others shuffle forward,
and the section's full-bleed background artwork wipes across to the new
front project's image with a clip edge while that image settles from a
slight zoom. Hovering or touching the deck pauses the progress bar and
spreads the cards upward into a fanned column so all four titles can be
read; leaving lets them settle back into the pile and resumes the cycle.
Each card is a tall rounded panel with a full-bleed key-art placeholder,
the project title in display type at its foot, and a small arrow icon,
and the whole card links to that project. The fictional projects are
"The Night Ferry", "Harbour Lights", "The Glass Orchard", and "Bakehouse
Lane".

## §8 Why us, testimonials, and sister studio

The field flips to butter cream. A header pairs the eyebrow "Why Frame &
Field" with the statement "Whether we're handling a single part of your
campaign or the full 360°, we bring the expertise to make it work as one
coherent whole." Three value pillars follow as expandable pill rows,
each with a label, an icon, and a short paragraph revealed when opened:
"We're collaborative" — "We invest in people. We back the teams and
creatives we work with, championing talent wherever we find it and
embracing ideas, no matter how wild…"; "We're upfront & honest" —
"Having sat on the client side, we understand the value of transparency.
Expect honest quotes, straightforward conversations, and a focus on
delivering value in everything we create."; and "We love what we do" —
"Energy counts. We bring a positive and enthusiastic presence to every
shoot, taking pride in the environments we create." One pillar is open at
a time and the open row's background fills with a soft tint.

Testimonials continue on cream: one large quote at a time beside a
portrait placeholder, auto-advancing on an eight-second cycle. The
active pagination marker is a small disc ringed by a circular progress
stroke that draws itself over the eight seconds; neighbouring markers
sit smaller and faded either side, and clicking one steps forward or
back, as do the left and right arrow keys while the section is in view.
On change, the outgoing quote's lines slide up out of their masks while
its portrait closes in a circular clip, and the incoming lines rise into
place as its portrait opens from a circle. Four fictional quotes rotate:
a talent agent praising calm under pressure, a creative director praising
organisation from pre-production to set, a producer praising
collaboration across cities, and a photographer praising being left free
to shoot each job as well as possible. Attribution is name and role in
small uppercase type beneath each quote.

The sister-studio band closes the light run: eyebrow "Field Studios",
display title "Where brands, music and culture meet.", one paragraph —
"Campaigns, events and content for brands and creatives that want to
shape culture. Built around collaboration and made with the right people
for the job." — a "Discover Field Studios" pill button in royal blue, and
one wide placeholder photograph of a brand event. Royal blue appears only
here and in the header's studios panel.

## §9 Footer

The page returns to the warm ink field for the footer. At its top sits a
mini showreel player: a wide labelled placeholder, "Placeholder — mini
showreel, 16:9", with a centred play button, a time readout showing
elapsed and total time as "00:00 / 00:00", a slim progress timeline, and
play/pause, sound, and fullscreen controls. It is silent and still until
pressed. Below it, the closing call to action in huge cream display type
reads "Got a production coming up? Let's do something great together.",
with "great" in the handwritten orange-red accent, followed by a large
pill "Get in touch" button linking to
`https://frameandfield.example/contact`. The very foot is a single quiet
row: the wordmark, a copyright line with the current year, and a
"Privacy" link to `https://frameandfield.example/privacy`, all in small
cream type at reduced opacity, separated by a hairline.

## §8A Motion Table

The site's motion language is one shared ease and a small set of
durations. The default tween is 600ms with a strong ease-out curve,
cubic-bezier(0.625, 0.05, 0, 1); a springier "jump" ease overshoots
slightly and is reserved for playful moments such as the mobile menu,
the featured-deck spread, and the sound-toggle controls. Scrolling is
smoothed, and most section motion is scroll-driven rather than timed.
Timings below are measured values; anything not measured is marked
"not recorded" and must be implemented restrainedly, never presented as
fact.

| Trigger | Element | Effect | Duration / easing |
|---|---|---|---|
| Page load | Headline and intro lines | Rise from 25% below with fade, staggered | 750ms, cubic-bezier(0.625, 0.05, 0, 1), 50ms stagger, 150ms delay |
| Pointer moves across hero (fine pointer) | Hero backdrop stack of six stills | Hard swap to the still for the pointer's cell in a 3-by-2 grid, no fade | Instant; no tween recorded |
| Time, touch devices | Hero backdrop stack | Advance to next still, hard swap | Every 1500ms after a 500ms start delay |
| Scroll past hero | Header wordmark | Fade and rise 16px out; reverse on return | 650ms, cubic-bezier(0.625, 0.05, 0, 1) |
| Hover / focus nav item (desktop) | Dropdown panel and its items | Panel opens, sibling links dim to 40% opacity | 300ms fade for dimming; panel timing not recorded |
| Scroll | Page background and header theme | Field colour animates dark to cream and back per section; header foreground flips | Default 600ms ease-out |
| Scroll through showreel section | Showreel panel | Background zooms within its frame, dark overlay and sound controls fade/slide in | Zoom is scroll-scrubbed, duration not recorded; overlay fade 750ms, controls slide 1000ms ease-out, reverse 300–500ms |
| Scroll through services | Six service cards in pinned stack | Top card flies up, scales to 1.2, rotates randomly up to about 25 degrees, revealing next; stepped 30px offsets | Scroll-scrubbed with 500ms smoothing; no fixed duration |
| Hover service card / button | Card icon, button icon | Icon wiggles between 1 and -1 degrees; button icon sprite steps across | Wiggle 300ms steps(2) infinite; sprite 450ms steps(4) infinite |
| Scroll through origin section | Two team photographs | Hard swap between images at scroll-progress thresholds | Instant; no tween recorded |
| Time, featured section in view | Featured deck and progress bar | Progress bar fills, then deck advances and background artwork clip-wipes to next project while it settles from 1.2 scale | Bar 5000ms linear; wipe and settle 1000ms, cubic-bezier(0.625, 0.05, 0, 1); card shuffle 600ms same ease |
| Hover / touch featured deck | Four project cards | Cards spread upward into a fanned column, progress pauses; reverse on leave | 600ms spring "jump" ease; reverse with default ease-out |
| Click value pillar | Pillar row | Row expands to reveal paragraph, siblings close | Not recorded |
| Time, testimonials in view | Quote, portrait, pagination ring | Ring stroke draws over the cycle, then outgoing lines rise out of masks and portrait clip closes to a circle; incoming lines rise and portrait clip opens | Cycle 8000ms linear ring; out lines 600ms power4 in-out, stagger amount 250ms; in lines 700ms power4 in-out, stagger amount 400ms; portrait clip 600–750ms power4 in-out |
| Click pagination / arrow keys | Testimonials | Step to previous or next quote with same transition | As above |
| Hover nav link | Hand-drawn underline | Stroke draws itself in | Not recorded |
| Pointer move | Custom cursor bubble | Bubble follows pointer with lag | 400ms power3 ease-out follow |
| Open mobile menu | Overlay, links | Panel height and radius animate open, links rise staggered | 600ms spring "jump" ease; links 750ms, 50ms stagger |
| Reduced motion | All of the above | Swaps, rotation, scrub, and auto-advance stop; content shown statically | Instant |


CDP re-capture additionally measured the following CSS transitions
directly (delay 0ms in every row below; anything not listed here was
not recorded by that capture):

| Viewport | Element | Effect | Duration / easing |
|---|---|---|---|
| Desktop | Nav links | Colour change on hover / theme change | 150ms and 600ms, cubic-bezier(0.65, 0, 0, 1) |
| Desktop | Button inner element | Visibility change | 200ms, ease |
| Desktop + mobile | Button wrapper | Colour change | 500ms, cubic-bezier(0.35, 1.75, 0.6, 1) |
| Desktop | Nav dropdown panel and its background | Colour / background-colour change | 150ms, cubic-bezier(0.65, 0, 0, 1) |
| Desktop + mobile | Header logo wrapper | Colour change | 150ms, cubic-bezier(0.65, 0, 0, 1) |
| Desktop + mobile | Footer small text and link | Colour change | 200ms, ease |
| Desktop + mobile | Mini-showreel dark overlay | Colour change | 1000ms, cubic-bezier(0.87, 0, 0.13, 1) |
| Mobile | Stacked service-card content | Transform settle | 500ms, cubic-bezier(0.35, 1.75, 0.6, 1); one measured pass 430.769ms, same easing |
| Mobile | Button wrapper | Transform change | 500ms, cubic-bezier(0.35, 1.75, 0.6, 1) |
| Mobile | Mobile-menu panel and its background | Colour / background-colour change | 150ms, cubic-bezier(0.65, 0, 0, 1) |
| Mobile | Content image | Transform change | 500ms, ease |

## Responsive

The layout is fluid between breakpoints rather than fixed: type, side
margins, and gutters scale continuously with viewport width using clamp
sizing, and the twelve-column grid collapses to fewer columns as width
shrinks. Measured breakpoints cluster at 991px, 767px, and 479px. Below
roughly 991px the header switches to the wordmark-plus-menu-button form
with the full-screen overlay menu, dropdown panels disappear, and
two-column headers stack. Below roughly 767px the services cards become
nearly full-width with smaller display titles, the featured deck narrows
to nearly the full column width, value-pillar rows go full width, and the
footer call to action wraps to three lines. Below roughly 479px type
reaches its floor sizes, pill buttons stretch or wrap cleanly, and the
sound toggle shrinks to its label and switch. Hover-only behaviours —
the drawn underline, the icon wiggle, the artwork scale, the "Drag"
cursor bubble — are disabled on coarse pointers, and the featured deck
spreads on touch instead of hover. The hero image swap and testimonial
rotation keep running on small screens but at the same calm pace, and
both stop under `prefers-reduced-motion`. Exact small-screen card heights
and deck snap behaviour were not fully verified; keep them proportional
to the desktop composition rather than inventing new layouts.

## What does not exist

There is no pricing table, no client-logo wall, no blog or news feed, no
search, no account or login, no newsletter form, no chat widget, and no
cookie or consent banner anywhere on the page. There are no statistics
counters, no awards shelf, and no team-member grid on the homepage; the
team lives behind the About link. The showreel has no chapters, captions
menu, or quality picker — only play, sound, time, and fullscreen
affordances in the footer mini-player. Project cards show no dates,
categories, or results metrics, only artwork and title. Nothing autoplays
with sound, and no modal interrupts the scroll.

## Build

Build one self-contained page: semantic header, main, section, and footer
elements in the order above; CSS custom properties for the seven palette
values, the three type voices, radii, and the fluid margin and gutter;
and vanilla JavaScript for the header theme flip and dropdowns, the hero
image swap, the services stack offsets, the origin image cycle, the
featured deck, the value-pillar accordion, the eight-second testimonial
rotation, and the footer mini-player placeholder controls. Use
intersection observation for section theme changes and reveal states,
sticky positioning for the card stack, and transform/opacity-only
animation so scrolling stays smooth. Every image and video area is a
labelled placeholder box with its caption visible. All links point to
`.example` addresses or in-page anchors. The page must remain fully
readable with JavaScript disabled and with reduced motion requested.

## Verify

Check that the header flips foreground colour correctly over dark and
cream sections and that all three dropdown panels open by hover, focus,
and keyboard; that the hero swaps through all six placeholders by pointer
cell without layout shift, cycles on touch, and stops under reduced
motion; that the sound toggle starts off and never produces audio
unprompted; that the six service cards stack in order with visible
stepped edges and remain fully clickable; that the featured deck advances
on its five-second progress bar, spreads on hover or touch while pausing,
and settles back on leave; that only one value pillar is open at a time;
that testimonials advance every eight seconds, pause on hover or focus,
and respond to pagination; that royal blue appears only in sister-studio
contexts; that no colour outside the seven measured values is used; that
every placeholder is labelled and every link uses a `.example` address;
and that at 390px wide nothing overlaps, the overlay menu opens and
closes, and all touch targets are at least 44 pixels.
