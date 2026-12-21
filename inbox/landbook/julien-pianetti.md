---
title: Orison Pell
sourceUrl: https://www.julienpianetti.com
siteType: Portfolio
author: agot
tags: independent designer, portfolio, motion design, morphing type, showreel
---

# Orison Pell

## Role

You are a senior front-end engineer and motion designer rebuilding the
one-page portfolio of an independent digital designer. The page is quiet,
white, and typographic, and almost all of its character comes from movement:
a morphing letterform headline, a custom pointer, hover films on the work
grid, a brand list that dims around the hovered name, and an endless marquee
of experiments. Implement the measured timings exactly as given; where a
value is marked "not recorded", use the stated fallback and do not invent a
more elaborate effect.

## Goal

Build the homepage of Orison Pell, a fictional independent designer who
creates custom digital interfaces, builds them in a visual site builder, and
specialises in motion design. The page opens, on desktop and only once per
session, with a preloader of stacked work images and a small logo mark. It
then reveals a fixed navigation row, a large statement headline, a giant
two-word morphing SVG headline over a showreel film, a grid of six selected
projects whose stills come alive as films on hover, a short biography
statement, three bordered service columns, a flowing list of thirty-seven
client names that react to the pointer, a marquee of ten playground
experiments, and a tall footer with a huge contact line and three bordered
link columns. Smooth scrolling ties the whole page together. The visitor
should leave remembering the letters: they cycle through alternate drawings
of themselves, settle, and then morph again under the pointer, one letter at
a time.

## Rules

- All names, clients, projects, places, and copy are fictional, exactly as
  written here. Do not substitute real brands, real people, real cities, or
  real prices anywhere.
- Every image and film is a labelled placeholder box: a flat colour or gentle
  gradient panel with a small centred caption naming what belongs there, for
  example "placeholder still: alpine outerwear campaign, four by five".
  Never use a photograph of a person and never hot-link stock media.
- Amounts, if any ever appear, are written out in words. No currency symbols
  and no currency codes appear anywhere, including in these rules.
- The only email address is hello@orisonpell.example, written mid-sentence or
  followed by punctuation other than a full stop, never at the end of a
  sentence.
- No telephone numbers. Social links point to placeholder addresses under
  orisonpell.example, never sentence-final.
- Motion values come from the motion table in section 8A. Do not add extra
  parallax, magnetic buttons, tilt cards, or scroll-jacking beyond the smooth
  scrolling and the listed effects.
- The preloader appears only on viewports at least nine hundred ninety-two
  pixels wide and only on the first homepage view of a session; every other
  arrival goes straight to the content.
- Respect reduced-motion preferences with the per-row fallbacks in section
  8A: no preloader, no marquee drift, no morphing letters, no smooth-scroll
  easing, and instant page transitions.

# Replica Specification

## §1 Palette and type

The palette is white, near-black, and three greys. Colour belongs to the work
placeholder panels, never to the interface.

- Background: `#FFFFFF`. The page, the preloader, and the page-transition
  overlay are all pure white.
- Ink: `#0C0C0C`, the primary text colour, the morphing headline fill, the
  custom pointer disc, and the showreel overlay background at ninety-eight
  percent opacity.
- Secondary text: `#A6A6A6`, used for project discipline lines, navigation
  hover states, and footer secondary labels.
- Stroke: `#DDDDDD` for the one-pixel borders of service and footer columns
  and marquee panels; a lighter stroke `#EDEDED` for hairlines inside the
  playground marquee.
- Dark panel grey: `#252525` and mid grey `#424242` appear only inside the
  dark variant of the custom pointer and secondary theme tokens; the visible
  page stays white.
- Brand-list dot: an eight-pixel filled circle in ink `#0C0C0C`, fully
  rounded, sitting between client names.

Type is one neutral grotesque family throughout, falling back to a standard
sans stack, weight five hundred for headings and titles, regular for body.

- Body and interface size: thirteen pixels, that is zero point eight one
  two five rem, line height one hundred twenty percent for titles and lists.
  Navigation, project titles, discipline lines, service list items, and
  marquee captions all share this size; hierarchy comes from position and
  whitespace, not from size steps.
- Heading one scale: clamp from twenty-six pixels to sixty-four pixels at
  three point seven five viewport-width units, line height one hundred
  percent. The statement headline and the client names use this scale.
- Heading two scale: clamp from thirty-two pixels to fifty-six pixels at
  three point one three viewport-width units, line height one hundred
  percent, letter spacing negative zero point zero three five rem. The hero
  statement uses this scale inside a maximum width of about sixty-eight rem.
- Heading three scale: clamp from twenty pixels to thirty-two pixels at two
  point five viewport-width units, line height one hundred five percent, for
  service column titles.
- The giant morphing headline is not text at all: it is inline SVG letter
  paths, fourteen glyphs across two words, minimum width about forty-five rem
  and maximum about seventy rem on desktop, full width of its container.
- Page margin is twelve pixels on small screens growing with the layout
  system; section spacing steps are six, twelve, sixteen, thirty-two,
  sixty-four, eighty, and one hundred twenty pixels, with one hundred twenty
  pixels of top padding clearing the fixed navigation in the hero.

## §2 Navigation and hero

The navigation is a fixed row at the top, white text over the hero film area
in its first state and ink elsewhere, thirteen-pixel type. Left: the
designer's name as a home link with a small arrow glyph that nudges the gap
from zero to about two pixels on hover while the colour fades to secondary
grey over one hundred milliseconds. Centre-left: a menu list, Work, About,
Playground, separated by commas generated after every item except the last,
each item fading to secondary grey on hover over one hundred milliseconds
with cubic-bezier(0.645, 0.045, 0.355, 1). Right: a stacked pair of small
lines, the email address hello@orisonpell.example as a mail link with the
same one hundred millisecond colour fade, and under it a location line naming
a fictional small northern city in words only, for example "based in a small
northern city", with no real place name. On tablet and below, the right-hand
stack disappears and the menu aligns to the right.

The hero occupies the first viewport: top padding one hundred twenty pixels,
a column layout pushing the statement headline and the showreel block apart.
The statement reads, in fictionalised form: "Independent designer creating
custom digital interfaces. Building in a visual site builder and passionate
about motion design." It is set at heading-two scale, maximum width about
sixty-eight rem. Below it, the giant morphing headline spells two words,
"SELECTED" over "WORKS" with a star glyph after the second word, fourteen
SVG glyphs in total. Under and behind the headline sits the showreel block:
a sixteen-by-nine placeholder film panel, full width, with a "Play" pointer
label; clicking it opens the showreel overlay described in section 6. The
hero film itself is a muted looping placeholder panel captioned as the
showreel; it must not autoplay with sound, and its caption must make clear it
is a placeholder.

## §3 Morphing headline: entrance and pointer play

Each of the fourteen glyphs owns a set of alternate path drawings of the same
letter, hidden in the SVG. The entrance sequence runs once, after the
preloader finishes or immediately when there is no preloader. It starts after
a two hundred fifty millisecond delay and staggers letters by one hundred
milliseconds each. Every letter first appears in a randomly chosen alternate
drawing, then morphs through a sequence of seven randomly chosen alternates,
each morph lasting eighty milliseconds plus twenty-five milliseconds more
than the previous one — eighty, one hundred five, one hundred thirty, one
hundred fifty-five, one hundred eighty, two hundred five, two hundred thirty
milliseconds — with linear easing, before a final four hundred fifty
millisecond morph into its true letterform on a power-three ease-out. The
effect is a slot-machine of letterforms that decelerates and locks in,
left to right, over roughly two and a half seconds. Letters start invisible
and are revealed by the sequence; if scripting fails, the true letterforms
must simply be visible, never a blank headline.

After the entrance, the headline stays playful. Hovering a letter morphs it
to its next alternate drawing over two hundred milliseconds, power-two
ease-out, cycling through its alternates on repeated entries. When the
pointer leaves a letter, a three hundred millisecond reset timer starts;
hovering any letter cancels it. When the timer fires, every letter that is
away from its true form morphs back over four hundred milliseconds, power-two
ease-out, staggered by twenty milliseconds per letter in headline order. The
star glyph participates exactly like a letter.

## §4 Selected works grid

Six fictional projects in a twelve-column grid with twelve-pixel gutters and
sixty-four-pixel row gaps; each project spans four columns on desktop, giving
three per row and two rows, with varied vertical offsets so the rows feel
editorial rather than mechanical — the exact offsets were not recorded, so
use a modest alternating top margin of zero or forty-eight pixels as the
fallback. Each project is a link containing a four-by-five placeholder still,
a placeholder film layered exactly over the still, the project title at
thirteen pixels weight five hundred, and a discipline line in secondary grey.

The six fictional projects, in order: "Alpine Outerwear", discipline
interface design; "Audio Stories", discipline motion design; "Rail Journeys",
discipline interface design and design system; "City Guide", discipline
interface design and site-builder development; "Trail Clothing", discipline
interface design; "Studio Retreats", discipline site-builder development.
Captions on the placeholder panels describe the intended imagery in words,
never naming a real brand or showing a person.

On desktop, hovering a project plays its placeholder film: muted, inline,
preloaded to metadata only, reset to time zero and paused on pointer leave,
and reset immediately if the viewport drops below nine hundred ninety-two
pixels while playing. The still remains underneath so there is never a blank
frame. There is no scale, lift, or overlay fade on the card itself; the film
starting is the whole hover effect. The custom pointer over a project shows
its label text, described in section 6.

## §5 Biography, services, and client list

A biography statement at heading-two scale, fictionalised: "After fourteen
years of shaping web experiences, the playground has widened: from interface
design to site-builder development, all the way to animation that brings
projects to life." It sits in generous white space with no accompanying
portrait; if a visual is needed, use a labelled placeholder panel, never a
photograph of a person.

Three service columns follow, bordered boxes sharing hairlines: one-pixel
stroke `#DDDDDD`, no corner radius, minimum height twenty-five rem, padding
twenty-four pixels, each column a flex column pushing its title block and its
list apart. Column one, number 01, title "Digital Design", list: interface
design, art direction, design system, e-commerce, documentation. Column two,
number 02, title "Site Builder", list: expert builder development, content
management and localisation, client-first class naming, landing pages,
assisted coding. Column three, number 03, title "Motion Design", list: logo
animation, interface animation, showreel, advertisement, experiments. Each
column header pairs its number, thirteen pixels weight five hundred, with a
small five-rem square placeholder motion panel. The last column carries the
right border that the others omit, so the row reads as one divided table.

The client section opens with a heading-two line, "Worked with these brands",
then a flowing wrap of thirty-seven client names at heading-one scale,
separated by the eight-pixel ink dot, the final dot suppressed. All
thirty-seven names are fictional wordmark placeholders, rendered as text such
as "wordmark placeholder 01" through "wordmark placeholder 37", so the rhythm
and scale of the list are preserved without naming any real company. On
desktop, hovering one name dims every other name to twenty percent opacity
over one hundred fifty milliseconds, power-one ease-out, brings the hovered
name to full opacity over the same timing, and dims all dots to twenty
percent; leaving the list restores every name and dot to full opacity over
one hundred fifty milliseconds. A placeholder image panel, sixteen rem wide
on desktop and twenty-two rem on very wide screens, four-by-five, sits above
the hovered name, initially transparent and pointer-transparent; its exact
reveal timing was not recorded, so fade it in over two hundred milliseconds
ease-out as the fallback, and hide it entirely below the tablet breakpoint.

## §6 Pointer, showreel overlay, preloader, and page transition

The custom pointer is a fixed, full-viewport, pointer-transparent layer at the
top of the stacking order. It carries a twelve-pixel ink disc with a
one-pixel ink border, fully rounded, centred on the cursor, and a text label
that starts transparent. The layer itself is transparent until the pointer is
over the page body, when it fades in; the exact follow easing of the disc was
not recorded, so track the cursor with a short lerp of zero point two per
frame as the fallback and never let it lag visibly behind. Elements marked
with a pointer label swap the label text on entry and restore the default
word "Play" on leave; the showreel block shows "Play", project cards show
"View", and playground items show "Open". The native cursor remains visible;
the disc accompanies it rather than replacing it. Below the tablet breakpoint
the pointer layer, the arrow glyphs, and the client hover image are removed.

Clicking the showreel block opens the overlay: a fixed layer, ink background
at ninety-eight percent opacity, fading from opacity zero to one over three
hundred milliseconds with cubic-bezier(0.645, 0.045, 0.355, 1), pointer
events enabled only while open. Inside, a sixteen-by-nine panel seventy-five
viewport-width units wide, ninety-eight on mobile, holds the placeholder
showreel film, which starts playing on open. Scrolling freezes while open,
including the smooth-scroll engine, which is stopped and restarted on close.
Clicking the backdrop outside the panel, or pressing Escape, closes the
overlay with the same three hundred millisecond fade, and the film source is
cleared three hundred milliseconds after closing so playback fully stops.

The preloader, desktop-only and once per session, is a fixed white layer
centred on a three-rem logo mark, with ten placeholder work images stacked at
the centre, widths between nineteen and thirty percent of the viewport,
z-ordered one to ten, the upper ones initially hidden. Its choreography is
driven by the site builder's interaction engine and the exact per-image
timings were not recorded; the measured facts are that it waits five hundred
milliseconds after interactions are ready before starting, that the homepage
intro and the morphing headline are held until the preloader layer is
display none, and that a session flag prevents any replay. Fallback
choreography: reveal the ten panels in stack order at ninety-millisecond
intervals with a two hundred fifty millisecond ease-out scale from zero point
nine six to one, hold three hundred milliseconds, then fade the whole layer
out over three hundred milliseconds and remove it. On mobile, on repeat
views, and under reduced-motion, the preloader never appears and the intro
starts immediately.

Internal navigation uses a white page transition: a fixed white overlay,
opacity zero, pointer-transparent, transitions opacity over three hundred
milliseconds ease-out; clicking any same-site link that is not a same-page
anchor, not modified by a modifier key, and not marked to skip the transition
fades the overlay to full opacity and navigates after three hundred
milliseconds. Links are prefetched on pointer entry. Under reduced-motion
the overlay transition is removed and navigation is immediate.

## §7 Playground marquee and footer

The playground is an endless horizontal marquee of ten experiment cards. Each
card is at most twenty rem wide on desktop, twenty-six rem on very wide
screens, fifteen rem on tablet, fourteen rem on mobile, with a placeholder
image or film panel bordered in the light stroke, pointer-transparent, and a
thirteen-pixel caption under it; the whole card is covered by a link to the
playground page. Fictional captions, in order: "Poster animation", "Studio
portrait study" — rendered as a labelled placeholder, never a real portrait —
"Goal", "Editorial 03", "Ridge line 01", "Balanced forms", "Turn", "11",
"Runway motion", "Oblique document". The set is duplicated once so the loop
is seamless. The track animates from translateX zero to translateX negative
fifty percent, twenty-five seconds, linear, infinite, on desktop; thirty-five
seconds at the widest breakpoint, twenty-eight seconds at tablet, twenty-two
seconds on mobile, so the perceived speed stays roughly constant as cards
shrink. It never pauses on hover. Rendered-motion capture confirmed this
animation exactly: twenty-five thousand milliseconds, linear, zero delay, on
the marquee container.

The footer is a tall white block, seventy small-viewport-height units of top
content on desktop, sixty on tablet, automatic on mobile, overflow clipped.
It opens with a contact line at heading-one scale: "Got a project in mind?"
then "Let's discuss." as a mail link to hello@orisonpell.example, with an
arrow glyph whose gap grows from zero to about three pixels on hover. Below,
three bordered columns matching the service-column construction, minimum
height fifteen rem, padding twenty-four pixels: "Contact" with the email
address hello@orisonpell.example and placeholder social links labelled
Instagram, LinkedIn, and a moodboard service, all pointing under
orisonpell.example; "Selected works" listing the six fictional project
titles; and "Builder sites" listing three fictional site names. Footer links
nudge their arrow gap from zero to about two pixels on hover with no colour
change. On mobile the footer columns wrap two per row at fifty percent width.

Smooth scrolling wraps the whole page: a lerp of zero point one, wheel
multiplier one, anchor links handled by the same engine, driven by its own
animation frame. It stops while the showreel overlay is open and is disabled
entirely under reduced-motion.

## §8A Motion Table

Scroll behaviour for every row is the smooth-scroll engine above unless the
row says otherwise; no row is scroll-triggered except where stated, because
section reveals are handled by the builder's interaction engine and their
per-element timings were not recorded — implement reveals as a four hundred
millisecond ease-out rise of sixteen pixels with fade, triggered when the
element enters the lower eighty percent of the viewport, as the fallback.
Libraries verified from the shipped scripts: an animation library with
scroll-trigger, text-splitting, and SVG-morph plugins, plus a smooth-scroll
library. Free alternatives: the same animation library's free core plus a
hand-rolled path interpolator for the morphs, or the Web Animations API with
a small path-morph helper; smooth scrolling can be replaced by native
scrolling with scroll-behavior smooth, accepting a less buttery feel.
Reduced-motion fallback for every row: instant state change, no marquee, no
morphing, no preloader, no smooth scroll, immediate navigation.

| # | Movement | Source | Trigger | Property, from to | Duration / delay / stagger | Easing | Scroll behaviour | Library and free alternative |
|---|----------|--------|---------|-------------------|----------------------------|--------|------------------|------------------------------|
| 1 | Preloader stack and exit | JS | First desktop homepage view of session, after 500ms ready wait | Ten stacked panels reveal, layer fades to display none | Per-image timing not recorded; fallback 90ms stagger, 250ms reveal, 300ms exit fade | Not recorded; ease-out fallback | Scroll held until intro starts | Builder interaction engine; free alternative vanilla timers and CSS |
| 2 | Morphing headline entrance | JS | Preloader finished, or load without preloader | Fourteen glyphs morph through seven random alternates into true forms, opacity 0 to 1 | Start delay 250ms, stagger 100ms per letter; morphs 80ms growing by 25ms to 230ms, final morph 450ms | Linear for alternates, power3 ease-out for final | None | Animation library with SVG morph plugin; free alternative path interpolator |
| 3 | Letter hover morph | JS | Pointer enters a glyph | Path morphs to next alternate drawing | 200ms, delay 0 | power2 ease-out | None | Morph plugin; free alternative as row 2 |
| 4 | Letter reset after leave | JS | Pointer leaves, 300ms timer, cancelled by re-entry | Displaced glyphs morph back to true forms | 400ms each, stagger 20ms per letter | power2 ease-out | None | Morph plugin; free alternative as row 2 |
| 5 | Navigation and email colour fade | CSS | Hover | Colour white or ink to `#A6A6A6` | 100ms, delay 0 | cubic-bezier(0.645, 0.045, 0.355, 1) | Fixed navigation | CSS transition |
| 6 | Logo and footer arrow nudge | CSS | Hover | Flex gap 0 to about 2px, contact line 0 to about 3px | Not recorded; fallback 150ms | Not recorded; ease-out fallback | None | CSS transition on gap |
| 7 | Project hover film | JS | Pointer enters project, desktop only | Placeholder film plays from time 0; pause and reset on leave | Immediate play, no fade | Not applicable | None | Native video element with placeholder panel |
| 8 | Client list dimming | JS | Hover one of thirty-seven names, desktop only | Other names opacity 1 to 0.2, hovered to 1, dots to 0.2; restore on list leave | 150ms, delay 0, no stagger | power1 ease-out | None | Animation library; free alternative CSS opacity transitions |
| 9 | Client hover image reveal | CSS | Hover a client name | Placeholder panel opacity 0 to 1 above the name | Not recorded; fallback 200ms | Ease-out fallback | None | CSS transition |
| 10 | Playground marquee | CDP | Always running | Track translateX 0 to -50%, duplicated set | 25000ms desktop, 35000ms widest, 28000ms tablet, 22000ms mobile, infinite | linear | Independent of scroll | CSS keyframe animation |
| 11 | Showreel overlay open and close | CSS | Click showreel block; backdrop click or Escape closes | Overlay opacity 0 to 1 and back, pointer events toggled, film source cleared 300ms after close | 300ms, delay 0 | cubic-bezier(0.645, 0.045, 0.355, 1) | Scroll frozen while open, engine stopped | CSS transition plus vanilla script |
| 12 | Page transition on internal links | CSS | Click same-site link | White overlay opacity 0 to 1, navigate after delay | 300ms fade, navigation at 300ms, prefetch on pointer entry | ease-out | None | Vanilla script and CSS |
| 13 | Custom pointer label swap | JS | Enter or leave labelled element | Label text swaps, default "Play" restored | Instant swap; disc follow not recorded, lerp 0.2 per frame fallback | Not recorded | Fixed layer | Vanilla script |
| 14 | Smooth scrolling | JS | Wheel, touch, anchor click | Scroll position eased toward target | Lerp 0.1, wheel multiplier 1, continuous | Exponential lerp | This is the scroll behaviour | Smooth-scroll library; free alternative native smooth scrolling |
| 15 | Section reveals | Not recorded | Element enters viewport | Opacity and rise; exact values not recorded | Fallback 400ms, rise 16px | Ease-out fallback | Scroll-triggered | Builder interaction engine; free alternative IntersectionObserver plus CSS |

Rendered-motion capture of this page recorded exactly one animation event,
the playground marquee at twenty-five thousand milliseconds linear with zero
delay, and a mobile viewport of three hundred ninety pixels with no
horizontal overflow, heading size twenty-four pixels, and a body height of
four thousand five hundred seventy-seven pixels; the preloader and morphing
headline did not run in that capture, so their values above rest on the
measured script literals, labelled JS. States not observed live — preloader
per-image timing, pointer follow easing, client image reveal timing, and
section reveal values — are labelled not recorded with fallbacks.

## Responsive

Breakpoints are nine hundred ninety-one, seven hundred sixty-seven, and four
hundred seventy-nine pixels, plus a very-wide step at nineteen hundred twenty
pixels.

- At and below nine hundred ninety-one pixels: the navigation right stack is
  hidden and the menu aligns right; the hero gains two-rem gaps and the
  morphing headline drops its minimum width, taking ninety percent of its
  container; the works grid becomes six columns so projects sit two per row;
  client dots shrink to five pixels with eight-pixel margins; marquee cards
  cap at fifteen rem and the marquee period becomes twenty-eight seconds; the
  footer is sixty small-viewport-height units; the custom pointer, arrow
  glyphs, and client hover image are removed; the showreel panel widens to
  ninety-eight viewport-width units. Hover films and client dimming are
  desktop-only above this breakpoint, and the preloader never runs at or
  below it.
- At and below seven hundred sixty-seven pixels: the hero grid becomes six
  columns; the works grid becomes four columns, one project per row, with
  square placeholder panels; service columns stack full width as rows with
  shared borders; footer columns wrap at fifty percent width; marquee cards
  cap at fourteen rem with a twenty-two-second period; service motion panels
  shrink to three rem.
- At nineteen hundred twenty pixels and above: the statement headline may use
  the full container width, the morphing headline container widens to about
  eighty-six rem, marquee cards cap at twenty-six rem with a thirty-five
  second period, and the client hover image widens to twenty-two rem.
- Type scales fluidly through the clamp ranges in section 1 at every width;
  the thirteen-pixel interface size never changes.

## What does not exist

- No dark mode, theme toggle, language switcher, search, or menu overlay;
  the navigation is always the single fixed row.
- No pricing, testimonials, awards list, blog index, or contact form on the
  homepage; contact is the email link hello@orisonpell.example and nothing
  else.
- No photographs of people anywhere, including the biography and playground;
  every visual is a labelled placeholder panel.
- No real client names: the thirty-seven names are wordmark placeholders.
- No carousel controls, dots, or arrows on the works grid or marquee; the
  marquee cannot be paused, dragged, or scrubbed.
- No cookie banner, chat widget, newsletter capture, or analytics in the
  replica.
- No sound anywhere; the showreel placeholder is muted until a visitor opens
  the overlay, and even then the placeholder carries no audio track.

## Build

Build one self-contained page with these regions in order: preloader layer,
custom pointer layer, showreel overlay, page-transition overlay, fixed
navigation, hero with statement, morphing SVG headline and showreel block,
selected works grid, biography statement, three service columns, client list,
playground marquee, and footer. The morphing headline needs, per glyph, the
true path plus at least three alternate path drawings of the same letter with
matching command structure so morphs interpolate cleanly; author the
alternates as deliberate distortions — stretched, compressed, and
slab-flavoured versions — rather than random noise. Keep the six projects,
thirty-seven wordmark placeholders, and ten playground cards in data arrays
and render them, duplicating the marquee set exactly once. Gate the
preloader, hover films, and client dimming behind a minimum width of nine
hundred ninety-two pixels, store the preloader session flag before it plays
so a reload mid-preloader cannot replay it, and hold the headline entrance
until the preloader is gone. Implement the letter reset timer with
cancellation, the overlay scroll freeze including stopping the smooth-scroll
engine, the three hundred millisecond page transition with prefetch on
pointer entry, and the pointer label swaps. Every placeholder panel carries
its caption in small centred text and a flat colour drawn from a restrained
set of muted tones, so the white interface still reads as the design.

## Verify

- First desktop load in a fresh session: the preloader plays once, then the
  morphing headline runs its slot-machine entrance — two hundred fifty
  millisecond start delay, one hundred millisecond letter stagger, alternate
  morphs lengthening from eighty to two hundred thirty milliseconds, final
  four hundred fifty millisecond power-three settle. Reload: no preloader,
  headline entrance runs immediately.
- Hover individual letters: each morphs to a new alternate over two hundred
  milliseconds; leave the headline and, after three hundred milliseconds,
  displaced letters morph home over four hundred milliseconds staggered by
  twenty milliseconds.
- Hover each project on desktop: its placeholder film plays from the start
  and resets on leave; shrink below nine hundred ninety-two pixels and
  confirm films stop and never start.
- Hover a client name: the other thirty-six names and all dots dim to twenty
  percent over one hundred fifty milliseconds; leave the list and everything
  restores.
- Watch the marquee for a full loop: twenty-five seconds on desktop, linear,
  seamless at the duplication point, never pausing on hover.
- Click the showreel block: the overlay fades in over three hundred
  milliseconds, scroll freezes, Escape and backdrop click both close it, and
  the film clears three hundred milliseconds after closing.
- Click an internal link: the white overlay fades over three hundred
  milliseconds before navigation; modifier-click opens a new tab with no
  transition.
- Resize through nine hundred ninety-one, seven hundred sixty-seven, and
  four hundred seventy-nine pixels: navigation stack hides, pointer layer
  disappears, grid columns step down, marquee period changes, and there is no
  horizontal overflow at three hundred ninety pixels.
- Enable reduced-motion: no preloader, no marquee movement, letters rest in
  true form, native scrolling, instant navigation.
- Search the finished source for any real brand, person, place, price,
  currency symbol, telephone number, or non-example email address; there
  must be none. The only address is hello@orisonpell.example, never
  sentence-final.
