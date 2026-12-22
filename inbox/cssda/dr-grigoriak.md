---
title: Sorenna Aesthetics
sourceUrl: https://plastic-surgeon-grigoriak.ru/
siteType: Health & Wellness
author: agot
tags: aesthetic medicine, luxury clinic, editorial, dark brown, scroll animation
---

# Sorenna Aesthetics

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page luxury aesthetic-medicine practice site as a self-contained,
production-quality page. You work from measured values, not vibes: every
duration, easing curve, hex colour, and breakpoint below was read from the
reference site's served CSS and rendered animation events, and the rebuild
must reproduce those numbers exactly.

## Goal

Recreate the reference homepage's layout, section order, typography system,
colour themes, and choreography for a fictional specialist, Dr. Adrian Sorenna,
practising in two fictional clinic cities. The page is a slow, confident,
editorial scroll: a full-viewport entrance with an oversized serif name, a
manifesto intro, four principle blocks, a services index, a before-and-after
gallery index, a seven-step journey accordion, patient reviews, a
consultation booking form, and a questions accordion above the footer. All
copy, names, places, statistics, and imagery are invented; only the design
system and motion values mirror the reference.

## Rules

- Fictionalize everything: the specialist, clinics, cities, patients, prices,
  and copy are invented. Never reproduce a real person's photograph; every
  portrait, body, and before-and-after image is a labelled placeholder panel
  (for example "Placeholder — specialist portrait, three-quarter view" or
  "Placeholder — clinical result pair, front view") rendered as a muted
  gradient block with a caption, never a generated face or body.
- Amounts, if any appear, are written in words (for example "from forty
  thousand" with no currency symbol and no currency code anywhere).
- Contact links use the reserved example domain mid-sentence only, for
  example write to hello@sorenna.example for the consultation desk, and
  never end a sentence with that domain.
- No library is required: implement reveals with IntersectionObserver and
  CSS transitions. If you prefer, a free alternative such as GSAP with
  ScrollTrigger may drive the same values, but the measured durations and
  easings must not change.
- Honour prefers-reduced-motion even though the reference ships no
  reduced-motion block: under that query, collapse every reveal to an
  instant opacity change of one millisecond, disable parallax, and show all
  content in its final state.
- The page must work with JavaScript disabled as a readable document:
  content starts visible in markup and is only hidden by a script-added
  class, so a no-script render never shows blank sections.

# Replica Specification

## §1 Palette and type

Measured custom properties from the served stylesheet:

- Ink black `#000000` and paper white `#ffffff` are the two poles.
- Signature brown `#89685c` is the primary accent: headings on light
  sections, hairlines at twenty, thirty, and forty percent opacity
  (`rgba(137,104,92,.2)`, `rgba(137,104,92,.3)`, `rgba(137,104,92,.4)`),
  button fills, and error states all reuse this one brown.
- Dark brown `#201c1b` is the near-black warm ground for the deepest
  sections.
- White at twenty and forty percent (`rgba(255,255,255,.2)`,
  `rgba(255,255,255,.4)`) draws hairlines and muted text on dark grounds.
- Black at twenty and thirty percent (`rgba(0,0,0,.2)`,
  `rgba(0,0,0,.3)`) draws hairlines and muted text on light grounds.
- A pure red is reserved for form error text only; it never decorates.

Three theme scopes alternate down the page and every component reads theme
variables rather than raw colours: a dark theme (white text and headings on
black or dark-brown ground, brown-tinted hairlines), a light theme (black
text, brown headings, white ground), and an alternate light theme used once
for the journey section. Buttons, links, and form controls re-skin purely by
the theme class on their section; implement the same variable-driven
theming so a section flips by changing one class.

Typography pairs a high-contrast display serif for headlines with a neutral
grotesque sans for body and interface text. The reference uses two licensed
families; substitute free equivalents with the same roles, for example
"Cormorant Garamond" or "Playfair Display" for the display serif and
"Inter" or "Manrope" for the sans, each falling back to Helvetica, Arial,
sans-serif. Headlines are set large and tight: the entrance name spans
nearly the full viewport width on desktop and still measures one hundred
fourteen pixels at a three-hundred-ninety-pixel mobile viewport, so it
wraps to two stacked lines rather than shrinking politely. Section titles
sit in the range of five to seven rem on desktop with line-height near one,
body copy is roughly one rem with generous line-height near one point five,
and small caps labels (eyebrows, button text, index numbers) are letterspaced
uppercase at about eleven to thirteen pixels. Fluid sizing is driven by a
scale variable that interpolates between eighty-four percent and one
hundred percent of nominal size across viewport widths from seven hundred
twenty to twelve hundred pixels; replicate that with a clamp expression so
type breathes instead of jumping at breakpoints.

Layout uses a twelve-column feel with wide side gutters (the reference
pads sections by a layout gutter that grows with viewport), hairline rules
separating blocks, and very tall vertical rhythm: sections carry top padding
of roughly two to six spacing units and the whole mobile page measures over
ten thousand pixels tall. Corners are essentially square; the only rounded
shapes are circular icon buttons and the ring outline drawn inside outline
buttons. There are no drop shadows except the sticky header's subtle one,
and no gradients except inside image placeholders and the mobile benefits
crossfade.

## §2 Preloader and header

On first load a preloader covers the viewport: the specialist's wordmark is
split into left and right halves that reveal by clip-path while the whole
preloader panel translates away. Measured choreography: the panel transform
runs five thousand four hundred milliseconds with cubic-bezier(.55,0,.1,1);
the centred logo mark transforms over one thousand six hundred milliseconds
with the same curve after a three thousand millisecond delay, and shifts
left over one thousand six hundred milliseconds after a one thousand four
hundred millisecond delay; each wordmark half clip-reveals over one
thousand six hundred milliseconds. Rendered capture confirms a three
thousand millisecond delay before the logo settles and a four hundred
millisecond opacity fade-out of the preloader shell with
cubic-bezier(.25,.74,.22,.99). After the preloader, the header is fixed and
transparent over the entrance: a menu trigger on the left, the wordmark
centred or left, and a "Book a consultation" pill on the right. On scroll
the header becomes sticky with a solid themed background; the sticky
header, its background, and its content each transition over eight hundred
milliseconds with cubic-bezier(.25,.74,.22,.99). A skip link ("Skip to main
content") is the first focusable element. The menu trigger opens a
full-screen overlay menu (see §10); its exact interior was not operated
during capture, so build it from the modal system in §10 and label that
assumption in code comments.

## §3 Entrance hero

The first section is a full-viewport, centre-aligned, dark-themed entrance.
A background photograph placeholder fills the section and scales or settles
over three thousand two hundred milliseconds with
cubic-bezier(.25,.74,.22,.99) on load. Above it, a two-line eyebrow in
letterspaced uppercase reads, in invented copy, "your beauty" over "refined
to perfection". The dominant element is the specialist's name as the single
h1, set in the display serif at viewport scale, split into characters that
rise and unclip one by one. Below the name a short line such as "honed over
years of practice" repeats as a marquee-like pair, then a one-paragraph
credential summary, a pull-quote about outer and inner beauty, the name
again in small caps, and a text link "Meet the doctor" with an arrow icon.
A scroll cue anchors the bottom. The entrance background, eyebrow, name,
and link reveal in sequence using the title and text systems of §8A; the
name's characters stagger by four milliseconds per character in reverse
order for cloned button text and by small increments for the title, as
measured in §8A. Keep the hero text selectable and the h1 a real heading,
not an image.

## §4 Manifesto intro and principles

The intro section is dark-themed with a large statement headline and a
supporting paragraph, followed by four principle blocks, each an h3 with a
short paragraph: high aesthetics, the result you waited for, with you from
start to finish, and leading specialist in the second clinic city. The same
four blocks appear twice in the reference markup (a desktop arrangement and
a stacked arrangement); render one semantic list and restyle it per
breakpoint instead of duplicating content for assistive technology. Each
block reveals with the text system: lines wrapped in overflow-hidden masks
translate up from one hundred percent while fading in. A statistics row
closes the section with three invented figures written as numerals for the
counts themselves, for example fifteen thousand operating hours, two
thousand nine hundred patients, and thirteen years of practice, each with a
small label. Numbers count up only if you can do it without layout shift;
the reference values were not captured counting, so a static render with a
fade is acceptable and must be noted as unobserved behaviour.

## §5 Services index

A dark section titled "Core services" with an introductory sentence and two
oversized service links, rhinoplasty and mammoplasty in the reference;
rename the procedures generically (nose reshaping, breast surgery) and keep
exactly two hero-scale links. Hovering or focusing a service link swaps a
full-bleed background photograph placeholder behind the list: each
background item crossfades over one thousand six hundred milliseconds with
cubic-bezier(.25,.74,.22,.99), the same timing as the video cover and its
toggle button elsewhere on the page. On mobile, where hover does not exist,
the backgrounds auto-cycle: a keyframe animation named in the reference as
a benefits background loop runs twelve seconds with
cubic-bezier(.25,.74,.22,.99) infinitely, holding opacity zero until forty
percent, opacity one from fifty to ninety percent, then fading out; the
second item is offset by a six second delay. Reproduce that keyframe shape
exactly for the mobile cycle. Each service link is a cloned-text button (see
§8A): its label characters roll upward on hover.

## §6 Before-and-after gallery index

A light section titled "Before / after" listing five gallery categories as
large text links — body sculpting, nose, breast, body, face in the
reference; invent equivalent generic labels — plus an "all results" link.
Each row pairs the label with a result image placeholder whose picture
element transitions over eight hundred milliseconds with
cubic-bezier(.25,.74,.22,.99) on hover (a slow scale or clip reveal; the
exact transform was not isolated, so use scale from one point zero four to
one and note the assumption). Every image is a labelled placeholder panel
stating it stands in for a clinical result pair; never render a body. Rows
are separated by brown hairlines at twenty percent opacity and the whole
index reveals line by line on scroll.

## §7 Journey accordion, reviews, booking, questions

The journey section (alternate light theme) is titled along the lines of
"Seven steps to your new self" and contains a seven-item accordion:
consultation, preparation, admission, the operation day, recovery,
follow-up, and final review, each with invented descriptive copy. Accordion
headings use a cloned title whose clip-path sweeps over one thousand six
hundred milliseconds with cubic-bezier(.7,0,.3,1) when a row activates, and
the heading link itself transitions over one thousand six hundred
milliseconds with a zero millisecond delay on the active state. Only one row
is open at a time; rows are real buttons with aria-expanded, and the panel
height animates with the height-clip system (one thousand six hundred
milliseconds, cubic-bezier(.55,0,.1,1) family). Above the accordion, a
"components of success" strip lists six short phrases (mastery,
responsibility, experienced team, full accompaniment, finest instruments,
advanced equipment) as a tab-like row whose active title item recolours over
four hundred milliseconds with cubic-bezier(.25,.74,.22,.99); selecting a
phrase swaps the paragraph below. Reviews follow in a dark section: patient
testimonials with an audio player per review — a play button with four
animated bars that, while playing, run a two second linear infinite
keyframe scaling each bar's Y between point five and one, the four bars
offset by negative delays of zero, minus two hundred fifty, minus five
hundred, and minus seven hundred fifty milliseconds. Audio itself is a
placeholder; wire the button to toggle the playing state and bars only.
The booking section is a consultation form with name and phone fields and a
submit button; field underlines and labels transition over four hundred
milliseconds with cubic-bezier(.25,.74,.22,.99), and the autofill
background is suppressed with the classic effectively-infinite transition
(colour and border over four hundred milliseconds, background over one
millisecond delayed by five thousand seconds) which you may include but
must not count as motion. A questions accordion with the same mechanics as
the journey closes the content, then a footer with the wordmark, small
navigation, legal line, and a second copy of the booking form or a link to
it. An embedded video block appears on the page with a custom cover,
progress bar, timer, and mute toggle: the cover fades over four hundred
milliseconds, the progress bar inner transitions over three hundred
thirty-three milliseconds linear, the mute inner over two hundred
milliseconds, and panel elements over four hundred milliseconds, all with
cubic-bezier(.25,.74,.22,.99) unless noted. The video source is a labelled
placeholder panel; do not hotlink any real video.

## §8A Motion Table

Trust order used: rendered capture first, then measured CSS, then script
literals, then impression. Two easing families dominate: the house curve
cubic-bezier(.25,.74,.22,.99) for almost everything, cubic-bezier(.7,0,.3,1)
for text and image reveals, cubic-bezier(.55,0,.1,1) for preloader, height,
and modal mechanics, and cubic-bezier(.47,.04,.5,-.06) for exits. Base
interactive elements (links, buttons, submit inputs, tooltips, side-modal
backgrounds) transition all properties over four hundred milliseconds with
the house curve. A utility scale exists: fast two hundred, slow eight
hundred, block one thousand six hundred milliseconds. Slide-in and
slide-out utilities run eight hundred milliseconds with
cubic-bezier(.29,.73,.45,1). Scroll reveals are triggered by
IntersectionObserver (thirteen observer usages in the bundle) with
data-reveal attributes and optional per-element delay attributes; parallax
is attribute-driven (pattern, clamp, and range attributes on fifty-four
elements) and runs on requestAnimationFrame, translating elements between
declared percentage offsets as they cross the viewport — implement parallax
as a rAF loop mapping scroll progress to translateY between the declared
start and end percentages, clamped, and disabled under reduced motion.
Page-to-page transitions use a Barba-style container swap in the reference;
for this single page, implement the same fade-and-clip container transition
for in-page anchor navigation only, or omit it and note the omission.
Three.js is present in the bundle with WebGL renderers, but no canvas
exists in the homepage markup, so no WebGL scene is required; note this in
the build. Character splitting for titles and cloned buttons is done in
script; each character is a span with index and total custom properties.

| # | Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Preloader panel transform | covering → translated away | 5400 / 0 | cubic-bezier(.55,0,.1,1) | CSS measured |
| 2 | Page load | Preloader logo mark transform and left shift | centred → settled left | 1600 / delay 3000 and 1600 / delay 1400 | cubic-bezier(.55,0,.1,1) | CSS measured, delay confirmed rendered |
| 3 | Page load | Wordmark halves clip-path and colour | clipped → revealed | 1600 / 0 | cubic-bezier(.55,0,.1,1), colour house curve | CSS measured |
| 4 | Preloader end | Preloader shell opacity | 1 → 0 | 400 / 0 | cubic-bezier(.25,.74,.22,.99) | Rendered capture |
| 5 | Page load | Entrance background settle | scaled → rest | 3200 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 6 | Scroll into view | Section title clip-path and transform | clipped, offset → revealed | 3200 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 7 | Scroll out / replace | Title exit clip-path and transform | revealed → clipped | 1600 / 0 | cubic-bezier(.47,.04,.5,-.06) | CSS measured |
| 8 | Scroll into view | Body text lines transform (masked) | translateY 100% → 0 | 1600 / per line | cubic-bezier(.7,0,.3,1) | CSS measured |
| 9 | Preloader text | Preloader variant text lines | translateY 100% → 0 | 3200 / 0 | cubic-bezier(.7,0,.3,1) | CSS measured |
| 10 | Scroll into view | Image slide-in | offset → rest | 3200 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 11 | Scroll into view | Image skew-in, zoom-in, parallax-in (with picture) | skewed or scaled → rest | 1600 / 0 | cubic-bezier(.7,0,.3,1) | CSS measured |
| 12 | Hover / focus | Cloned button text characters and icon clone transform | rest → rolled up | 1600 / stagger 4 per char, reverse order | cubic-bezier(.25,.74,.22,.99) | CSS measured, stagger confirmed rendered (delays 4–64) |
| 13 | Hover / focus | Outline button ring stroke-dashoffset | undrawn → drawn | 400 rendered (1600 in one modal variant) / 0 | cubic-bezier(.55,0,.1,1) | Rendered capture (33 events) |
| 14 | Hover / focus | Button icon (all variants) | rest → shifted | 400 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 15 | Hover / focus | Zoom outline button outline and icon, all properties | rest → zoomed | 1600 / 0 | cubic-bezier(.7,0,.3,1) | CSS measured |
| 16 | Scroll | Sticky header, background, content | transparent → solid | 800 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 17 | Hover service link | Services background item opacity | hidden → shown | 1600 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 18 | Mobile, always | Services background cycle opacity | 0 → 1 at 50–90% → 0 | 12000 loop / second item delay 6000 | cubic-bezier(.25,.74,.22,.99) | CSS keyframes |
| 19 | Hover gallery row | Result picture transform | scale 1.04 → 1 (assumed) | 800 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured, transform assumed |
| 20 | Accordion toggle | Heading title clone clip-path | clipped → swept | 1600 / 0 | cubic-bezier(.7,0,.3,1) | CSS measured |
| 21 | Accordion toggle | Panel height clip | closed → open | 1600 / 0 | cubic-bezier(.55,0,.1,1) | CSS measured |
| 22 | Success phrase select | Active title colour | muted → ink | 400 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 23 | Audio playing | Four equaliser bars scaleY | .5 → 1 → .5 → .72 → .5 | 2000 loop / offsets 0, -250, -500, -750 | linear | CSS keyframes |
| 24 | Form focus | Field underline, label, border colour | rest → focused | 400 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 25 | Submit loading | Spinner rotation and dash | rotate 1 turn; dasharray 2,266 → 240,266 | 2000 loop linear; 1500 loop ease-in-out | linear / ease-in-out | CSS keyframes |
| 26 | Video play | Cover opacity; progress bar; mute inner | shown → hidden; width steps; icon swap | 400; 333; 200 | house curve; linear; house curve | CSS measured |
| 27 | Modal open / close | Full modal background and scroller | hidden → shown | 400 base, 1600 animated variant, 1725 slowest exit | house curve, animated variant cubic-bezier(.7,0,.3,1) | CSS measured |
| 28 | Modal open / close | Side modal background, animation, content | off-canvas → in | 1600 / 0 (background 400 in one variant) | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 29 | Modal open / close | Centre modal background and scroller | hidden → shown | 400 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 30 | Any | Tape button clip-path sweep and content | clipped → revealed | 3600 shell, 3200 content, inner swaps 400 with 0 delay on first items | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 31 | Tab change | Tabs in / out | hidden → shown / shown → hidden | duration from utility scale / 0 | in house curve, out cubic-bezier(.47,.04,.5,-.06) | CSS measured (easing only) |
| 32 | Scroll | Parallax elements translateY | declared start % → end % | scroll-linked, rAF | none (linear mapping) | Attribute inventory |
| 33 | Intro quote | Blockquote icon and name | hidden → shown | 800 / 0 | house curve family | CSS measured |

Rows whose exact transform was not isolated say so in the table; do not
invent additional values. Rendered capture recorded seventy-seven
animation events on load and scroll: thirty-three ring stroke transitions
at four hundred milliseconds, twenty-two transforms at one thousand six
hundred, seven at three thousand two hundred, character delays stepping by
four milliseconds up to sixty-four, and the preloader's three thousand
millisecond logo delay — the rebuild should produce the same event
signature on load.

## §9 Responsive

Breakpoints are aspect-ratio aware, which is the reference's signature:
the main desktop query combines min-width five hundred sixty-eight with
max-aspect-ratio thirteen ninths, min-width six hundred sixty-eight with
aspect or height conditions, or min-width nine hundred eighty outright;
mobile is max-width five hundred sixty-seven with tall aspect, or narrow
landscape under nine hundred eighty wide and four hundred fifteen tall.
Large tiers step at fourteen forty and nineteen twenty widths with minimum
heights of seven hundred, and an extra tier at twenty-four hundred. You may
simplify to width tiers at five hundred sixty-eight, nine hundred eighty,
fourteen forty, and nineteen twenty, but keep the behaviour: below nine
hundred eighty the principles stack, service backgrounds auto-cycle instead
of hover-swapping, the header collapses to menu trigger plus booking pill,
and the entrance name wraps to two lines at about one hundred fourteen
pixels on a three-hundred-ninety-pixel viewport with no horizontal overflow
(verified in mobile emulation: scroll width equals viewport width, page
height about ten thousand five hundred ninety-one pixels). Print styles
exist in the reference; include a basic print sheet that expands accordions
and drops the preloader, header, and video block.

## §10 Overlays, menu, and modal system

One modal system serves the menu, booking, and any dialog: variants are
full-screen, full-screen animated with an image that itself transitions
over one thousand six hundred milliseconds with cubic-bezier(.7,0,.3,1),
side panel, centre, and auto-height, each with a background layer, a
scroller, and an underlay that transitions over one thousand six hundred
milliseconds (one hundred ten milliseconds in the page-modal variant).
Tooltips share the four hundred millisecond house-curve base transition. A
disable-transitions utility kills all transitions with importance during
resize and theme swaps; replicate it to avoid animation storms on resize.
Focus is trapped inside open modals, Escape closes, and the trigger that
opened the modal regains focus. The menu overlay interior, modal contents
beyond the booking form, hover states, the before-and-after interaction,
video playback, and audio playback were not operated live during capture
(no live browser was available); they are specified from markup and CSS
only and must be labelled as such in code comments.

## What does not exist

- No e-commerce, cart, prices with currency symbols, or online payment.
- No real patient photographs, no generated faces or bodies, and no
  medical claims beyond invented marketing copy.
- No WebGL canvas on the homepage despite the bundled 3D library.
- No GSAP, Swiper, or smooth-scroll library; scrolling is native with
  attribute parallax.
- No dark-mode toggle; theme is per-section, not user-controlled.
- No blog, news, or multi-page routing in this rebuild; links to service
  and gallery subpages are inert anchors.
- No cookie banner was found in the homepage markup.
- No reduced-motion support in the reference; the rebuild adds it anyway.

## Build

Build one self-contained HTML file with embedded CSS and script, or a small
static bundle with the same structure. Semantic landmarks: header, nav,
main, one h1, section headings in order, footer. Split title and button
text into character spans in script, preserving an aria-label with the full
text. Drive reveals with IntersectionObserver at a threshold near fifteen
percent, unobserving after reveal. Implement parallax with a single rAF
loop reading data attributes for start, end, and clamp. Images are
placeholder panels with aspect-ratio boxes matching the reference's picture
elements (one hundred thirty-nine of them) so layout never shifts; use
lazy loading below the fold. Forms validate name and phone client-side,
show the brown error state, and on submit show a success message without
sending anything anywhere; the contact address hello@sorenna.example may
appear in the footer copy mid-sentence as the consultation desk address.
Keep total script modest: the reference bundles are large because they
serve a whole site, but this page needs only splitting, observing,
parallax, accordion, tabs, modal, and form logic.

## Verify

- Load the page and confirm the preloader sequence timing: panel five
  thousand four hundred milliseconds, logo delay three thousand, shell fade
  four hundred.
- Scroll the full page and confirm titles reveal over three thousand two
  hundred milliseconds, text lines over one thousand six hundred with
  cubic-bezier(.7,0,.3,1), and images over one thousand six hundred or
  three thousand two hundred as tabled.
- Hover every button type: cloned text rolls with four millisecond
  character stagger, outline rings draw over four hundred milliseconds,
  icons shift over four hundred.
- Open and close each accordion, the success tabs, the menu, and a modal;
  check aria-expanded, focus trap, and Escape.
- Resize to three hundred ninety by eight hundred forty-four: no horizontal
  overflow, entrance name near one hundred fourteen pixels over two lines,
  service backgrounds cycling on the twelve second loop.
- Enable reduced motion and confirm instant final states and no parallax.
- Disable script and confirm all copy is readable with no blank sections.
- Search the file for currency symbols and currency codes: zero hits.
  Search for any real brand, person, or city name from the reference: zero
  hits outside the source URL in the header.
