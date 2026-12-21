---
title: Fracture & Form Studio
sourceUrl: https://studiobruch.com
siteType: Agency & Studio
author: agot
tags: branding studio, editorial grid, news ticker, pinned scroll, theme wheel
---

# Fracture & Form Studio

## Role

You are a senior front-end engineer and motion designer rebuilding the
homepage of a fictional branding studio called Fracture & Form. Work from
measured values: every duration, easing curve, hex colour, breakpoint, and
scroll trigger below was read from the reference site's served HTML, CSS,
and JavaScript bundle, and cross-checked against rendered animation events
captured over the Chrome DevTools Protocol. Reproduce those numbers
exactly. Invent every name, project, sentence, and image; nothing from the
reference brand may survive except the structure and the motion.

Capture status, stated plainly: the CDP capture succeeded and recorded 76
rendered animation events on the reference homepage, including the
32000ms linear news-ticker marquee, 150ms colour transitions, 300ms ease
carousel transforms, and a 500ms ease-in-out bottom bar. No live visual
observation pass was available for this build, so anything that only a
human eye could confirm is labelled unobserved where it matters. Where
sources disagree, trust order is CDP rendered first, then CSS measured,
then JS literal.

## Goal

Recreate a one-page studio homepage with this exact rhythm: a thin
scrolling news ticker pinned to the very top, a compact header row, a
huge two-word hero statement with a rotating theme wheel, an introductory
manifesto block, then three project chapters (hospitality, products,
craft), each chapter holding a headline, a short paragraph, and a
horizontally scrolling project carousel with arrow controls. Between the
first and second chapters sits an interviews strip. The page closes with
a quarterly newsletter band and a spare footer. Six of the project cards
carry autoplaying muted looping video instead of stills; the served HTML
contains six video elements, all autoplay, muted, loop, and playsinline,
with a square crop swapped in on mobile for the lead film. In the rebuild
every film and photograph becomes a labelled placeholder panel that keeps
the same aspect ratio, the same hover scale, and the same caption layout.

The personality is editorial and slightly playful: near-black ink on pale
grey, a slab serif for labels and pills, a grotesque sans for headlines,
one accent colour at a time chosen from a six-colour theme set, and a
wheel control that spins a full turn with an elastic ease while the whole
page accent cycles to the next colour. Corners are square everywhere
except pills and circular badges; the measured border-radius census is
dominated by zero, with 9999px reserved for pills.

## Rules

- Fictionalise everything: studio name, project names, client names,
  interviewees, email address, and phone number. The contact email in the
  rebuild is hello@fractureform.example and it must appear mid-sentence,
  never as the final token of a sentence.
- No photographs or films of real people, places, or products. Use
  labelled placeholder panels with a caption line naming what would sit
  there, for example "Placeholder: hotel exterior film, square crop on
  mobile".
- No prices, fees, or currency anywhere; the reference page carries none.
- Keep the measured motion numbers verbatim. Do not round 180ms to 200ms,
  do not soften the elastic wheel ease, and do not replace the 32000ms
  ticker period with a rounder figure.
- Honour prefers-reduced-motion: the reference stylesheet ships one
  reduced-motion block that stops the ticker track outright, and the
  rebuild must extend that courtesy to every reveal, float, and spin.
- The page must work with JavaScript disabled as a readable document:
  headlines, project names, and captions in source order, ticker text
  present once, carousels scrollable by native overflow as a fallback.

# Replica Specification

## §1 Palette and type

Measured palette, hex exact. Ink: #212121. Page grey: #D8D8D8. Pale
surface: #ECECEC. Mid grey for secondary text: #919191. Hairline greys:
#CDCDCD, #DDDDDD, #EEEEEE. The six theme accents, cycled by the wheel:
grey #D8D8D8, orange #F46626, magenta-purple #B52C97, red #EE3439, green
#2CB555, and yellow #FFCC00. A translucent ink, #212121 at thirty-nine
percent opacity, is used for muted meta text. The sticky fade gradient
over project meta runs from #D8D8D8 at ninety percent opacity through
#D8D8D8 at seventy percent at the forty percent stop to fully
transparent.

Type system, measured from the served CSS custom properties. Sans:
"GT Standard" with a plain sans-serif fallback; in the rebuild substitute
a neutral grotesque of similar weight range and keep the family name out
of the copy. Slab: "ABC Daily Slab" with a serif fallback, used for
labels, pills, and small uppercase meta; substitute any sturdy slab
serif. Mono: the system mono stack, used sparingly. The fluid size scale
is clamp-based and must be reproduced as written: 16 to 18px, 16 to 20px,
18 to 20px, 18 to 22px, 18 to 24px, 24 to 30px, 26 to 30px, 24 to 32px,
26 to 32px, 20 to 36px, 24 to 36px, 30 to 36px, 30 to 40px, 24 to 48px,
28 to 44px, 34 to 44px, 28 to 50px, 40 to 50px, 50 to 86px, 50 to 100px,
50 to 110px, and the hero step 47 to 130px. Small text is 14px, base is
16px, large is 24px. Headline letter-spacing tightens to minus two
percent on slab labels. Line-height on pills is one, exactly.

Layout grid: a full-width column system with 16px page padding on small
screens rising to a 20-to-40px fluid gutter on large screens. The header
block is white, spans the full width, and on large screens sits in the
second column of the top row with 4 to 18px horizontal padding, 4px top
padding, and 6px bottom padding. Breakpoints measured in the stylesheet:
640px, 768px, 1024px, 1280px, and 1536px, expressed in rem in the source
as 40, 48, 64, 80, and 96rem, plus a 781px ceiling for one legacy block.
Hover styles are gated behind a hover-capable media query in four places;
keep that gate so touch devices never stick in a hover state.

## §2 News ticker

A full-width strip at the very top of the page carries a looping marquee
of short news items: award notes, new project announcements, and studio
asides, each item a link. The track is a flex row, width max-content,
items stretched, gap 12px on small screens and 24px from the small
breakpoint up. Two identical loop groups sit side by side, each shrink
zero, so the wrap is seamless. The animation is a keyframed marquee
running 32000ms linear infinite, driven by a custom property whose
measured value is 32 seconds; will-change transform is set on the track.
Hovering the strip, or focusing within it, pauses the animation through
animation-play-state paused; that pause is part of the specification,
not a nicety. The ticker measures its own height and loop width in
JavaScript and publishes them as custom properties on the root element,
with a 2px spacing value; the hero height calculation subtracts the
ticker height, so the strip must report its height before first paint
settles. Under prefers-reduced-motion reduce, the track animation is
none and the transform is none: the strip becomes a static row. In the
rebuild, write eight fictional news items, keep the duplication, and
keep the 32000ms period even if the item count differs slightly. The CDP
capture rendered this animation exactly once at 32000ms linear, which is
the value to trust.

## §3 Header and menu

Below the ticker, the header row holds the studio wordmark on the left, a
single-letter monogram badge, and navigation links labelled Work, Studio,
and Contact, plus a phone number, two social links, and a language switch
with two options. A Menu button opens the full navigation overlay. The
served HTML repeats the contact block inside the overlay: phone, social
handles, email, and a copyright line, then the language switch again.
Link colour transitions are 150ms with the house curve
cubic-bezier(0.4, 0, 0.2, 1), the framework default; the CDP capture
recorded fourteen such colour transitions on ticker and header links and
three more on footer links, all 150ms, delay zero. Hover colour on plain
links goes to the current theme accent; on accent-background elements it
inverts to black text on grey. The overlay open and close choreography
was not observed live and no dedicated duration was isolated in the
bundle, so build it with the measured defaults: opacity and transform at
500ms ease-in-out, matching the one fixed bottom bar the capture did
record at 500ms cubic-bezier(0.4, 0, 0.2, 1). Label that choice as an
inference in code comments, not as a measured fact. A fixed bottom bar,
white, full width, z-index twenty, overflow hidden, 4px vertical padding,
slides with a 500ms ease-in-out transform transition; the capture
recorded it twice. It carries the newsletter prompt on scroll; its exact
trigger threshold is unobserved, so reveal it after the hero leaves the
viewport and hide it again near the footer.

## §4 Hero and theme wheel

The hero fills the first viewport minus the ticker: on small screens its
height is one hundred small-viewport units minus 96px minus the ticker
height. The statement is two stacked words at the 47-to-130px fluid step,
followed by a founding line, a manifesto paragraph of two sentences, a
second shorter paragraph, and a Studio link. Beside the statement sits
the theme wheel: a circular control the visitor can spin. Each activation
rotates the wheel by a further 360 degrees over 2500ms with the ease
elastic.inOut(1, 0.75), measured as a JS literal in the bundle, and
advances the page accent to the next colour in the six-colour order
grey, orange, purple, red, green, yellow, wrapping back to grey. A guard
prevents overlapping spins: while a spin tween is active, further clicks
do nothing. The wheel also auto-cycles on a 60000ms interval declared in
the markup. Accent colour is published as a CSS custom property so pills,
hover states, and headline highlights recolour together; their colour
transitions run 150ms cubic-bezier(0.4, 0, 0.2, 1), which the capture
recorded seventeen times on pill elements for background-color and
seventeen times for color. Floating decorative wraps around the hero
reveal on scroll into view: from opacity zero, twenty pixels down, and
scale 0.95 on wide screens, to full opacity over 600ms power2.out with
an 80ms per-item stagger offset, or 500ms power2.out with a 60ms stagger
on the simpler branch. After revealing, each wrap drifts forever on a
yoyo timeline: duration randomised between 2600ms and 4800ms, horizontal
drift six to twelve pixels, vertical drift four to nine pixels, ease
power1.inOut, second leg at eighty-two percent of the first duration
toward the opposite offset. Randomised values are the specification;
seed them per element at runtime exactly as the bundle does. Under
reduced motion, wraps appear in place with no drift and the wheel
changes colour without rotating.

## §5 Project chapters and carousels

Three chapters share one anatomy. A kicker line reads "Projects with a
focus on", then a large headline split across lines with pipe separators
in the source, then a two-sentence paragraph, then the carousel. Chapter
one is hospitality with seven projects; chapter two is products with five
projects; chapter three is craft with five projects. Each project card
holds a media panel, the project name, a one-line tagline, and a pill
link labelled More that sits centred over the media, invisible until
hover or focus, then fades in. The pill is slab serif, uppercase, 16 to
18px, line-height one, letter-spacing minus two percent, padding 6px
vertical and 14px horizontal, fully rounded, accent background, black
text; on its own hover it inverts to black background and grey text. Its
opacity, background-color, and color transitions are each 150ms
cubic-bezier(0.4, 0, 0.2, 1) with zero delay, rendered seventeen times
in the capture for the centred variant and three times for the inline
variant. Card media scales to 1.05 on group hover with the framework
default transition, 150ms cubic-bezier(0.4, 0, 0.2, 1); six cards use
autoplaying muted looping film panels instead of stills, and the lead
film swaps to a square crop on mobile through a conditional source.
Placeholder panels keep the scale behaviour and carry a caption naming
the missing film or photograph.

The carousel is a swipeable slider, one and a half slides visible
(slidesPerView 1.55), centred active slide, 48px space between slides,
transition speed 500ms, grab cursor enabled, slide progress watched, and
clicking a side slide moves to it. Those parameters are JS literals from
the bundle. Arrow buttons, a left and a right chevron, sit under each
carousel. The CDP capture rendered ten wrapper transform transitions at
300ms ease, which is the slider library default surfacing during
initialisation and resize; the configured 500ms speed governs user
navigation, and both numbers belong in the build: initialise at the
library default, then apply the 500ms configuration. One chapter uses a
pinned horizontal scroll instead of a free carousel on wide screens: the
section pins for one hundred percent of extra scroll length, anticipate
pin enabled, scrub true, and two rows translate in opposite horizontal
directions with ease none, distance computed from row width minus
viewport. That pinned scrub is a JS literal from the bundle; its exact
chapter assignment was not observed live, so apply it to the first
chapter and note the inference. Project meta at the top of a card fades
under a sticky gradient: opacity transition 180ms, sticky at top zero,
height 32px, negative bottom margin 32px, pointer events none. The 180ms
value is CSS measured and must not be rounded.

## §6 Interviews strip

Between chapter one and chapter two, an interviews strip repeats three
story cards twice for a looping feel. A heading reads "Interviews" and
"Stories" with a full stop, then a line about bold decisions, then cards
each holding a Read pill, a project name, the word "with", and a person
name. People become fictional names with role labels, and any portrait
becomes a labelled placeholder; never render a face. The strip scrolls
horizontally with the same 500ms slider configuration as the project
carousels, or as a native overflow row if the slider is omitted; the
served markup duplicates the three cards, so keep the duplication and
mark the second set aria-hidden. Card link colour transitions are the
measured 150ms house curve. No dedicated interview animation was
isolated in CSS, JS, or the capture, so no extra motion may be invented
here beyond the shared reveal defaults in §8A.

## §7 Newsletter and footer

A newsletter band invites a quarterly subscription: one line of copy, an
email field labelled Email address, and a Join button with a full stop.
Submission handling, success copy, and error copy were not observed; the
bundle contains a generic form helper with a fallback error message, so
build inline validation with an error line under the field and a success
swap of the band content, both using the 500ms ease-in-out default, and
label the behaviour as inferred. The footer is spare: copyright line with
the studio name, Mail, Instagram, and LinkedIn links, imprint and privacy
links, and the two-option language switch. Footer link colour transitions
are 150ms cubic-bezier(0.4, 0, 0.2, 1), recorded three times in the
capture. A pulse animation exists in the stylesheet at 2000ms
cubic-bezier(0.4, 0, 0.6, 1) infinite, applied to one decorative icon
that is hidden on medium and small screens; the capture rendered it once
at 2000ms linear, and the rendered value wins, so use 2000ms linear
infinite for that icon. A shake keyframe at 500ms ease-out exists in the
theme for form errors; wire it to the newsletter error state. Contact
details in the rebuild are fictional: write to the studio inbox at
hello@fractureform.example for a reply, and use an invented phone number or omit
the number entirely.

## §8A Motion Table

Every row names its source. CDP rendered beats CSS measured beats JS
literal. Capture outcome for this page: success, 76 rendered animation
events, mobile emulation showed no headline element and reported
horizontal overflow true, which the rebuild must not reproduce.

| # | Element and trigger | Property, from to | Duration | Delay or stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | News ticker track, page load, loops forever | transform, 0 to minus one loop width | 32000ms | none | linear | CDP rendered, 1 event; CSS measured custom property 32s |
| 2 | News ticker, hover or focus within | animation-play-state to paused | instant | none | none | CSS measured |
| 3 | News ticker, reduced motion | animation none, transform none | instant | none | none | CSS measured, the one reduce block |
| 4 | Header and ticker links, hover | color to theme accent | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered, 14 events |
| 5 | Project pill, card hover or focus | opacity 0 to 1, centred over media | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered, 17 plus 3 events |
| 6 | Project pill, own hover | background-color to black, color to grey | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered, 17 plus 17 events |
| 7 | Card media, group hover | transform scale 1 to 1.05 | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS measured framework default; class present in markup |
| 8 | Carousel wrapper, initialisation and resize | transform between slides | 300ms | 0ms | ease | CDP rendered, 10 events |
| 9 | Carousel, arrow, drag, or side-slide click | transform, 1.55 slides visible, 48px gaps, centred | 500ms | none | library default | JS literal configuration |
| 10 | Fixed bottom bar, scroll threshold | transform slide in and out | 500ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CDP rendered, 2 events |
| 11 | Decorative icon, always, hidden below large | opacity pulse | 2000ms | none | linear | CDP rendered, 1 event; CSS declared a bezier, rendered wins |
| 12 | Theme wheel, click or 60000ms auto-cycle | rotation plus 360 degrees, accent advances | 2500ms | 60000ms interval | elastic.inOut(1, 0.75) | JS literal; markup interval attribute |
| 13 | Hero floating wraps, scroll into view, wide | opacity 0 to 1, y 20px to base, scale 0.95 to 1 | 600ms | 80ms per item | power2.out | JS literal |
| 14 | Hero floating wraps, scroll into view, simple branch | opacity 0 to 1, y 20px to 0 | 500ms | 60ms stagger | power2.out | JS literal |
| 15 | Hero floating wraps, after reveal, forever | x and y drift, yoyo, randomised 6 to 12px and 4 to 9px | 2600 to 4800ms random | none | power1.inOut | JS literal |
| 16 | Fade-in blocks, scroll trigger at top 80 percent | opacity 0 to 1 | 800ms | none | power2.out | JS literal |
| 17 | Staggered fade children, scroll trigger at top 80 percent | opacity 0 to 1, y 10px to 0 | 600ms | 150ms stagger | power2.out | JS literal |
| 18 | Pinned chapter rows, scroll scrub | x in opposite directions, pin for 100 percent extra scroll | scroll-linked | none | none | JS literal |
| 19 | Project meta sticky fade, scroll | opacity under gradient | 180ms | none | default ease | CSS measured |
| 20 | Newsletter error shake | translateX keyframes | 500ms | none | ease-out | CSS measured theme variable |
| 21 | Menu overlay open and close | opacity and transform | 500ms | none | ease-in-out | Unobserved; inferred from row 10, label as inference |

Libraries, verified from the bundle rather than assumed: a GSAP-style
tween engine with a scroll-trigger plugin drives rows 12 to 18, a
Swiper-style slider drives rows 8 and 9, and an Alpine-style reactive
store holds the theme state. Free alternatives that satisfy the same
numbers: the Web Animations API with an IntersectionObserver for reveals,
CSS scroll-driven animations for the pinned scrub, and a native
scroll-snap row with 500ms programmatic scrolling for the carousels.
Whichever stack is chosen, the durations, easings, staggers, and trigger
positions in the table are the contract. Reduced-motion fallback: ticker
static, wheel recolours without spinning, wraps and fades appear in
place, pinned scrub becomes a normal stacked chapter, carousels keep
native scrolling, and the pulse icon stops.

## Responsive

Breakpoints at 640px, 768px, 1024px, 1280px, and 1536px. Below 1024px
the header block moves to the second row, full width, 16px padding, and
its height is the small-viewport height minus 96px minus the ticker
height; on large screens it is a compact row with 4 to 18px horizontal
padding. Hero type follows the clamp scale down to the 47px floor.
Carousel slides stay at 1.55 visible with 48px gaps in the measured
configuration at every width; if a narrower setting is introduced for
phones, label it an inference, because no mobile slider configuration
was isolated. The lead film swaps to a square crop on mobile. The
decorative pulse icon hides on medium and small screens. Ticker gaps
shrink from 24px to 12px below the small breakpoint. The CDP mobile
emulation at 390 by 844 reported horizontal overflow on the reference;
the rebuild must show none, with the ticker track clipped by its strip
and carousel overflow contained. Touch targets for arrows, pills, and
the wheel stay at least 44px.

## What does not exist

No prices, shop, cart, or checkout. No blog index, team grid, client logo
wall, awards table, or case-study body copy on the homepage; project
cards link out and nothing more is specified here. No search, no account
system, no cookie banner behaviour was isolated, and no video controls:
films autoplay muted and loop with no play button. No dark mode; the
theme wheel changes accent colour only. No preloader was measured. The
menu overlay choreography, newsletter success copy, bottom-bar trigger
threshold, and the exact chapter carrying the pinned scrub are
unobserved and must be labelled as inferences wherever the build commits
to them.

## Build

Build one self-contained page. Structure in order: ticker strip, header,
hero with wheel, manifesto, chapter one, interviews, chapter two,
chapter three, newsletter band, footer, fixed bottom bar, menu overlay.
Publish the accent as a root custom property and the ticker height as a
root custom property measured at runtime. Implement the motion table
row by row with the named sources kept in code comments. Placeholder
panels carry visible captions and the same aspect ratios as the media
they replace: landscape for project cards, square for the mobile lead
film, portrait for interview cards. All copy is fictional and written for
Fracture & Form; project names are invented hotels, products, and
workshops with one-line taglines in the same register as the reference.
The contact line reads: write to hello@fractureform.example and the
studio replies within two working days. That sentence shape, address
mid-sentence, is required wherever the address appears.

## Verify

Check the ticker period is 32000ms linear and pauses on hover and focus.
Spin the wheel and confirm 2500ms elastic rotation, accent order grey,
orange, purple, red, green, yellow, and no overlapping spins. Hover a
project card and confirm the pill fades in at 150ms and media scales to
1.05. Drive each carousel by arrow, drag, and side-slide click at the
500ms configured speed with 1.55 slides visible and 48px gaps. Scroll
the pinned chapter and confirm opposite row translation with ease none.
Confirm reveals at top 80 percent: 800ms fade, 600ms staggered fade with
150ms stagger, hero wraps at 600ms with 80ms offsets then randomised
drift. Emulate 390 by 844 and confirm no horizontal overflow, square
lead film, and 12px ticker gaps. Enable reduced motion and confirm the
ticker is static, the wheel does not rotate, and nothing drifts. Search
the finished file for the reference brand roots, real project names, and
real person names; the count outside the source link must be zero.
