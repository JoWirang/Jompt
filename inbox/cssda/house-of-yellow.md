---
title: Amberframe Studio
sourceUrl: https://houseofyellow.nl
siteType: Agency & Studio
author: agot
tags: video agency, pale butter, custom cursor, marquee, scroll reveals
---

# Amberframe Studio

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page creative content agency site. You work from measured values,
not impressions: every duration, delay and easing curve in this
specification was read out of the served stylesheet and script files or
captured from the rendered page, and each motion row in section 8A
carries a source label saying which. Where a behaviour could not be
observed, this specification says "not recorded" instead of inventing a
number, and you must keep that honesty in the build: implement the
recorded behaviour exactly, and treat anything marked not recorded as a
free choice that must still respect the reduced-motion rules.

## Goal

Build one long agency homepage on a near-black ground with a pale
butter-toned identity colour: a fixed header with a centred logo, a hero
that greets the visitor and plays showreel video, an about block, a
three-project showcase with view counts and delivery times, a
beyond-the-screen section with animated statistic counters, a
how-we-work section with three service rows for video, photography and
animation, and a connect footer with office details. A custom cursor
turns into a circular play button over video, marquees repeat section
labels, and almost every block rises and fades in with the same 450ms
transition and a 150ms-step delay ladder. The fictional brand is
Amberframe Studio. Every name, city, client, project and statistic in
this specification is invented; do not import real-world names from
anywhere.

## Rules

- One page, stacked content blocks, with a fixed header and a full-screen
  mobile menu overlay.
- No currency symbols and no currency codes anywhere. View counts and
  delivery times are spelled out in words or written as plain grouped
  numerals without any currency marker.
- No photographs of people. Every still, portrait or behind-the-scenes
  slot is a labelled placeholder panel; video slots are labelled
  placeholder players with a play affordance.
- Contact details use the reserved example domain, written mid-sentence,
  for example write to hello@amberframe.example for a first call, never
  as the final token of a sentence. No real telephone numbers; omit the
  number or use an obviously fictional placeholder line.
- Video never autoplays with sound. Ambient loops are muted; the overlay
  player starts only on click.
- Every animation must have a prefers-reduced-motion fallback that lands
  on the final state; marquees and floating icons stop.
- The custom cursor must never hide the native pointer for keyboard or
  touch users, and every interactive element keeps a visible focus state.

# Replica Specification

## §1 Palette and type

Measured palette, taken from the served stylesheet census. The ground is
#1d1d1b, a warm near-black, and it is also the ink colour on light
blocks. The identity colour is #f2efa3, a pale butter tone, used for
text on the dark ground, button fills, marquee labels and highlights; a
slightly deeper sibling #e8e48a and a brighter #f0eb7f appear for hover
and accent states. White is #ffffff, used on video overlays and the
consent banner. A light grey #eeeeee fills quiet panels, with #cccccc and
#333333 for borders and secondary ink on light surfaces. A muted red
#cb4444 appears sparingly for error or marker states. Grain texture sits
over the dark blocks and fades in separately from the colour layer. The
consent banner is a plain white card with #222222 text and a blue link
colour; keep it visually quiet and separate from the identity palette.

Type is a geometric sans throughout, Poppins or a metric-compatible free
substitute, sized in viewport-width units on desktop so the whole layout
scales fluidly: body text around zero point eight seven five vw, medium
text at one point one one one vw, large statements at three point one
zero three vw and three point four four eight vw, with the biggest
display lines near five point five one seven vw. Headline weight is
medium to semibold, line-height tight, near one point zero five. Labels
and bracketed counters are small, uppercase or bracket-wrapped numerals
such as an opening bracket, two digits, and a closing bracket. Buttons
are pill shaped with a label and a small circular icon; the label slides
vertically inside a masked slot on hover. The identity colour on the
dark ground is the default text pairing; dark ink on the pale butter is
the inverted pairing for buttons and selected blocks.

Motion is deliberately uniform. Two durations dominate the entire
stylesheet: 300ms for interactive state changes and 450ms for entrance
reveals, both with the default ease in most rules and ease-out where a
rule states it. Delays climb a ladder in 150ms steps — 150, 300, 450,
600, 750, 900ms — with finer 50ms steps inside staggered groups such as
project cards at 300, 350 and 400ms, menu items at zero, 100, 200 and
300ms, and logo pieces at 300, 450, 500 and 550ms. Background colour
layers crossfade over 600ms ease-out, grain over 900ms ease-out after a
300ms delay, and hero background media over 900ms. Script-side, a
scrolling library with ScrollTrigger-style triggers drives pinned and
scrubbed sequences, a smooth-scroll layer eases the page, and
page-transition fades run at 300ms. Rendered capture confirmed the
system: one hundred and seventy-seven animation events were recorded,
dominated by 300ms ease transitions on fill, colour and background, and
450ms ease transform and opacity pairs at 150, 300 and 450ms delays.

## §2 Fixed header and menu

The header bar is fixed, transparent over the hero, and transitions
height, line-height, background and colour over 300ms; its backdrop
pseudo-element fades over 300ms. Left: the main menu, four links — Home,
Made by Amberframe, Culture, How we roll — plus a Connect button. Menu
items reveal on load with transform, opacity and pointer-events over
450ms at delays of zero, 100, 200 and 300ms. Link underlines grow from
the centre: left, right, width and background transition over 300ms.
Centre: the logo, which assembles from pieces — the main mark over 450ms
at a 300ms delay, then three small logo glyphs over 450ms at 450, 500
and 550ms delays; logo paths recolour over 300ms. Right: two social
links revealing over 450ms at 600 and 700ms delays, then the buttons
block over 450ms at an 850ms delay, and the hamburger over 450ms at an
800ms delay. Rendered capture confirmed these header delays exactly:
menu items at zero, 100, 200 and 300ms, small logo pieces at 450, 500
and 550ms, social links at 600 and 700ms, buttons at 850ms, all 450ms
ease transform and opacity pairs.

The hamburger opens a full-screen menu overlay that fades over 300ms.
Inside, mobile menu links rise over 300ms at delays from 300ms climbing
in 50ms steps to 500ms, each with an underline widening over 300ms
ease-out at the same delay; footer columns inside the overlay follow
over 300ms at 750 and 800ms delays. Closing reverses with zero delays.
Hamburger bars morph over 300ms in width, transform, top and background.
The overlay footer shows a fictional office address, a contact line and
social links. A sticky round messaging button sits in a corner, fading
over 300ms, its halo scaling over 300ms ease-out; rendered capture saw
it toggle its hidden state with a 300ms opacity transition. The custom
cursor is a small disc that resizes and follows over 300ms in height,
width, top, left and opacity; over video it grows into a circular play
button whose ring of rotating labels spins over 10000ms linear
infinitely, confirmed in rendered capture as a 10000ms linear spin on
the labels element. On touch devices a responsive play button replaces
the cursor version, fading in over 450ms after a 900ms delay in the hero.

## §3 Hero

The hero block opens with a greeting headline, one word with an
exclamation mark, followed by a statement paragraph: a creative content
agency that moves at the speed of your ambition, from idea to production
and beyond, where speed meets craftsmanship. A second paragraph promises
formats that stick and stories that move, from an eight-second viral clip
to a full brand documentary, from a same-day edit to a feature-length
film. Write fictional copy in that register. The hero background is
showreel video with a colour layer and grain layer above it: the block
background transitions over 600ms ease-out, the background media fades
and settles over 900ms, the colour layer over 300ms ease-out after a
150ms delay, and the grain over 900ms ease-out after a 300ms delay;
rendered capture confirmed the 600ms ease-out background transition and
the 900ms ease-out grain fade at a 300ms delay. Left column text reveals
over 450ms with no delay, right column text and the bottom animation row
over 450ms after 900ms. A rotating badge in the centre fades over 300ms
ease-out after 150ms, its paths recolouring over 600ms ease-out. The
served markup carries thirteen video elements with multiple resolution
sources each; in the replica, use labelled placeholder players with
poster panels, muted ambient loops where a loop is wanted, and the
overlay player described in section 7 for click-to-play. Which clips
autoplay in which slots is not recorded beyond the markup presence.

## §4 About and the works

The about block asks "Who are we?" and answers with a large statement:
trusted by industry leaders not for chasing volume but for crafting
stories with intention, from cinematic video and photography to
high-end three-dimensional animation, every detail crafted from first
concept to global rollout. A closing line invites partners who want
agile thinking to talk, with a Connect button whose label repeats in a
masked vertical roll on hover. Columns reveal over 450ms at 150 and
450ms delays; buttons over 450ms at 150 and 300ms delays, layered over
their 300ms background, colour, shadow and padding hover transitions; a
decorative animation element fades over 600ms ease-out after 450ms,
confirmed in rendered capture. A marquee band repeats the word Culture
with a bracketed counter, then the works intro: every frame tells our
story too, of passion, agility and the pursuit of brilliance, a showcase
of work shaped together with partners. The marquee itself fades in over
450ms ease-out after 150ms, confirmed rendered, and its logo images fade
over 300ms ease-out on hover. The exact marquee loop speed is script
driven and not recorded; choose a steady readable drift and stop it
under reduced motion.

Three project cards follow, each with category tags, a Take a look
affordance, a fictional project title, a view count spelled out in
words, and a delivery time. Invent three: a yacht film with seven point
one million views delivered in two weeks of production plus two weeks of
post; a motorsport artist film with five point eight million views in
one week of pre-production plus two shoot days; a music campaign with
one point two million views in four days. Cards reveal over 450ms at
300, 350 and 400ms delays, confirmed in rendered capture. On hover the
card image overlay fades over 300ms ease-out, tags and the bottom button
slide over 300ms, and a divider line grows over 300ms in width, left and
right. Card media are labelled placeholder players; no real stills, no
people.

## §5 Beyond the screen and counters

A section headed "Beyond the Screen" argues that every story deserves
its perfect stage, from the tap-and-scroll of a phone to the grandeur of
a cinema screen, with a mobile-content paragraph about thumb-stopping
vertical video. Beside it, three statistic counters animate: countries,
followers and impressions, plus engagements. The served markup contains
the counter ladders as stacked values — followers climbing in steps to
twenty-one thousand, impressions to two point six million, engagements
to two hundred and ten thousand — so build odometer-style counters that
roll through intermediate values when scrolled into view. The counter
timing is script driven; script literals in the page files include
timelines with durations of one, two, three and four seconds and
power1.inOut easing repeated eighteen times, plus none-eased scrubbed
segments, which map plausibly onto these counters and pinned sequences,
but the exact element mapping is not recorded. Use a two-second
power1.inOut roll as the default and label it a free choice in code.
Floating like and heart icons drift upward through the video column on a
sway keyframe: they start at the bottom invisible, fade in by ten
percent, sway left and right by zero point six two five vw at twenty,
forty and sixty percent, return to centre at ninety percent, and exit at
ninety percent height invisible. Sixteen instances run the same keyframe
linearly and infinitely at durations of 4200, 4800, 5000, 5100, 5200,
5400, 5500, 5800, 5900, 5900, 6000, 6200, 6400, 7000, 7200 and 8000ms;
rendered capture confirmed the full set running. Their inner element
transitions transform over 300ms ease-out on hover.

## §6 How we roll and services

The how-we-work intro says the studio listens first and creates with
you, not just for you, everything internally, fast and focused, like your
own team with outsider firepower, combining strategic thinking, creative
craftsmanship and rapid execution. Columns reveal over 450ms at 150,
300, 450 and 600ms delays; a small square marker pops over 300ms after a
900ms delay in one block and after 150ms in another. A marquee repeats
the section label with a bracketed counter. Three service rows follow,
each a pinned scroll sequence: video that moves beyond the screen,
photography that captures more than moments, animation that brings ideas
into motion, each with a paragraph and placeholder media. The sticky
wrapper columns reveal over 450ms at 300, 450 and 600ms delays, icons
over 450ms after 600ms, items over 450ms after 150ms, all confirmed in
rendered capture. Script literals for these sequences include scrubbed
timelines with none easing and durations of zero point three and zero
point four seconds for state changes, power2.out for entrances, and a
bounce.out paired with power3.out at zero point nine seconds in three
near-identical files, plausibly the square markers landing; treat that
mapping as likely but not recorded. Page-transition behaviour between
routes is a 300ms opacity fade on the page container, with padding
snapping at zero duration. Smooth scrolling wraps the page; keep native
scroll usable and honour reduced motion by disabling smoothing.

## §7 Video overlay, connect and footer

Clicking a project or the hero play affordance opens a video overlay: a
full-screen player with a close indicator, a play and pause button whose
labels crossfade over 300ms ease-out with 150ms offsets in each
direction, video information fading and rising over 300ms, and a bottom
bar with a progress track whose wrapper grows over 300ms and whose dot
resizes over 300ms in top, margin, height, width and right. The overlay
backdrop gradient fades over 300ms ease-out. Implement the player with a
labelled placeholder video element, working play, pause, seek and close,
and keyboard escape to dismiss. The connect section is headed "Let's
connect" with a statement about creative partners who combine
craftsmanship, speed and impact, a Connect button with the rolling
label, and pause and play toggles for the ambient loop. Contact columns
reveal over 450ms at 450, 600 and 750ms delays after an intro at 150ms;
social links recolour over 300ms. The footer shows a fictional office
address, a contact column, a sitemap of the four main pages, a join the
movement line about shaping the future frame by frame, a copyright line,
and a cookies link. Write to hello@amberframe.example for new briefs,
keeping the address mid-sentence. A consent banner with accept, deny and
preferences choices exists in the served markup with functional,
preferences, statistics and marketing categories; reproduce a quiet
equivalent that stores the choice locally and never blocks content. A
contact form pattern also exists in the stylesheet: floating labels
transition font-size, top and opacity over 300ms, fields recolour over
300ms, and a sent state swaps form, loader and success container with
300ms fades at 300ms offsets; include it on the connect block.

## §8A Motion Table

| Trigger | Element / property | From to | Duration / delay / stagger ms | Easing | Source |
|---|---|---|---|---|---|
| Page load | Header menu items, transform opacity | offset to rest | 450 / 0, 100, 200, 300 / 100 | ease | CDP rendered |
| Page load | Logo mark and small glyphs | offset to rest | 450 / 300, 450, 500, 550 / 50 | ease | CDP rendered |
| Page load | Social links, buttons, hamburger | offset to rest | 450 / 600, 700, 850, 800 / none | ease | CDP rendered |
| Hover | Menu link underline, left right width | centre to full | 300 / 0 / none | ease | CSS measured |
| Scroll | Header bar height, background, colour | transparent to solid | 300 / 0 / none | ease | CSS measured |
| Click | Mobile menu overlay fade | hidden to shown | 300 / 0 / none | ease | CSS measured |
| Menu open | Overlay links and underlines | offset to rest | 300 / 300 to 500 / 50 | ease, ease-out | CSS measured |
| Menu open | Overlay footer columns | offset to rest | 300 / 750, 800 / 50 | ease | CSS measured |
| Pointer move | Custom cursor resize and follow | size A to size B | 300 / 0 / none | ease | CSS measured |
| Hover video | Cursor play ring labels spin | rotating | 10000 infinite | linear | CDP rendered |
| Scroll into view | Hero background colour layer | transparent to shown | 300 / 150 / none | ease-out | CSS measured |
| Scroll into view | Grain layer opacity | 0 to 1 | 900 / 300 / none | ease-out | CDP rendered |
| Scroll into view | Hero background media | offset to rest | 900 / 0 / none | ease | CDP rendered |
| Scroll into view | Hero columns and bottom row | offset to rest | 450 / 0 and 900 / none | ease | CSS measured |
| Scroll into view | Rotating badge fade, path recolour | hidden to shown | 300 after 150, 600 / none | ease-out | CDP rendered |
| Scroll into view | About columns and buttons | offset to rest | 450 / 150, 300, 450 / 150 | ease | CDP rendered |
| Scroll into view | Decorative animation fade | 0 to 1 | 600 / 450 / none | ease-out | CDP rendered |
| Scroll into view | Marquee band fade | 0 to 1 | 450 / 150 / none | ease-out | CDP rendered |
| Scroll into view | Project cards | offset to rest | 450 / 300, 350, 400 / 50 | ease | CDP rendered |
| Hover | Project tags, bottom button, divider | hidden to shown | 300 / 0 / none | ease, ease-out | CSS measured |
| Hover | Button background, colour, shadow, padding | rest to hover | 300 / 0 / none | ease | CSS measured |
| Hover | Button rolling label | first label to second | 300 / 0 / none | ease | CSS measured |
| Idle | Floating like and heart icons, sway rise | bottom to top | 4200 to 8000, sixteen instances, infinite | linear | CDP rendered |
| Scroll into view | Statistic counters roll | zero to final | 1000 to 4000 timelines | power1.inOut | JS literal |
| Scroll into view | Service sticky columns | offset to rest | 450 / 300, 450, 600 / 150 | ease | CDP rendered |
| Scroll into view | Service icons and items | offset to rest | 450 / 600 and 150 / none | ease | CDP rendered |
| Scroll | Pinned service sequences, scrub | start to end | scrubbed, none easing segments | none | JS literal |
| State change | Script state tweens | state A to B | 300 and 400 | none, power2.out | JS literal |
| Marker land | Square marker bounce, likely mapping | offset to rest | 900 | bounce.out, power3.out | JS literal |
| Route change | Page container fade | shown to hidden | 300 / 0 / none | ease | CSS measured |
| Click play | Overlay play and pause label crossfade | play to pause | 300 / 0 and 150 / none | ease-out | CSS measured |
| Hover seek | Progress bar wrapper and dot | thin to thick | 300 / 0 / none | ease | CSS measured |
| Scroll into view | Connect columns | offset to rest | 450 / 450, 600, 750 / 150 | ease | CSS measured |
| Focus and typing | Form floating label and field colours | rest to active | 300 / 0 / none | ease | CSS measured |
| Form sent | Form, loader, success swap | form to success | 300 / 300 offsets / none | ease | CSS measured |
| Idle | Sticky messaging button show and hide | hidden to shown | 300 / 0 / none | ease | CDP rendered |

Rendered capture recorded one hundred and seventy-seven animation
events on this page, with no horizontal overflow at mobile width; the
mobile headline measured about thirteen point four pixels in the
emulated viewport, which reflects the viewport-unit type scale rather
than a fixed size. The marquee loop speed, the exact counter timing
mapping, which video slots autoplay, and the pinned-sequence scrub
distances are not recorded.

## Responsive

Two main breakpoints structure the stylesheet: max-width 1080px and
max-width 580px, each with twenty-eight rule groups, plus small
adjustments at 480, 640 and 800px. Because desktop type is sized in
viewport-width units, the layout scales fluidly until the 1080px tier
restacks columns, swaps the desktop menu for the hamburger, and replaces
the custom cursor play button with the responsive touch play button. At
580px and below, project cards stack full width, counters stack, service
rows lose their pinning, and the footer columns wrap. Two
prefers-reduced-motion reduce blocks exist in the served stylesheet,
largely from embedded components; the replica must go further and
collapse the 450ms reveals, stop the marquee, the label spin and the
floating icons, and disable smooth scrolling under reduced motion,
landing every element in its final state.

## What does not exist

No light theme toggle; the dark ground with pale butter identity is the
only scheme, with inverted blocks as designed. No pricing, no rate card,
no figures with currency. No team portraits, no client logos as images,
no real project stills; all media are labelled placeholders. No blog or
journal index on this page. No account, login or checkout. No autoplay
sound anywhere. No search. The consent banner exists but must never
block reading. Anything not listed in this specification should not be
invented into the page.

## Build

Build as a componentised single page: fixed header with menu overlay,
hero, about, works, beyond-the-screen, how-we-work, services, connect
and footer blocks, a video overlay player, a custom cursor, marquees and
a consent banner. Use a free animation library with scroll triggers for
the pinned service sequences and counter rolls, a free smooth-scroll
layer, and page-transition fades at 300ms between routes if extra pages
are added. Split-text headline reveals are available in the source
through a text-splitting plugin; a free splitter or manual span wrapping
achieves the same. Icon morphing exists in the source through an SVG
morph plugin; simple path crossfades are an acceptable free substitute.
Entrance reveals are class-driven: an in-view class flips transform and
opacity, and the 450ms transition with its delay ladder does the rest,
so an IntersectionObserver adding one class per block reproduces the
system faithfully. All copy is fictional, written for Amberframe Studio,
with three fictional projects, a fictional office address and invented
statistics spelled out in words.

## Verify

Load the page and confirm the header choreography: menu items at zero to
300ms delays, logo pieces to 550ms, socials at 600 and 700ms, buttons at
850ms, all 450ms. Scroll the page and confirm every block rises over
450ms on the 150ms delay ladder, project cards at 300, 350 and 400ms,
grain fading over 900ms after 300ms. Hover video and confirm the cursor
becomes the spinning-label play ring at a 10000ms linear rotation; click
and confirm the overlay player opens, labels crossfade over 300ms, and
escape closes it. Confirm sixteen floating icons sway on their measured
durations and counters roll once when visible. Open the mobile menu at
a narrow width and confirm links stagger from 300 to 500ms. Emulate
reduced motion and confirm reveals land instantly, marquees and icons
stop, and smoothing is off. Resize through 580, 1080 and desktop widths
with no horizontal overflow. Search the built output for currency
symbols, currency codes, real company or project names and sentence-final
example addresses; all must be absent.
