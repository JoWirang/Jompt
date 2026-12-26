---
title: Ishara Venn — Multidisciplinary Designer for Brands, Spaces and Stories
sourceUrl: https://www.nivedhanirmal.com/
siteType: Portfolio
author: agot
tags: portfolio, multidisciplinary designer, brand identity, editorial layout, motion design
---

# Ishara Venn — Multidisciplinary Designer for Brands, Spaces and Stories

## Role

You are a senior front-end engineer and motion designer rebuilding a one-page
personal portfolio homepage from a measured specification. You write semantic
HTML, modern CSS and a small amount of vanilla JavaScript, or the equivalent
in a component framework, with no build-time dependency on a page builder.
Every number in this specification was measured from the served markup, the
served style rules, the served script bundles, or a headless rendered-motion
capture, and each motion row in section 8A is labelled with its source. Where
a state could not be triggered in capture, the specification says so plainly
instead of inventing a value.

## Goal

Build a warm, cream-coloured portfolio homepage for a fictional
multidisciplinary designer, Ishara Venn, who designs brands, physical spaces
and visual stories. The page must feel like a printed studio broadsheet that
happens to move: oversized serif-and-sans display type, bracketed mono-style
navigation labels, a lettered index of three disciplines, a grid of five
project cards with image and video placeholders, a founder-facing call to
action, and a very large footer greeting. The whole page is one scroll of
roughly four thousand two hundred pixels at a nineteen-twenty desktop width,
with no horizontal overflow at a three-hundred-ninety pixel mobile width.

## Rules

- Use only the fictional name, fictional project names and fictional copy in
  this specification. Do not introduce any real person, studio, client,
  product or place name anywhere in the build, including asset file names,
  class names, comments and alt text.
- Every image is a labelled placeholder block that states what kind of image
  belongs there, for example "Placeholder: editorial photograph of a printed
  brand guideline spread on a cream table". Never reproduce a photograph of a
  real person, and never hot-link an external image or video file.
- The one moving-media slot is a labelled video placeholder: a muted,
  looping, inline clip with a poster frame, described in words, with playback
  controls omitted and a reduced-motion still fallback.
- Write all prices, counts and amounts in words if any are needed; this page
  needs none, so include no currency symbol and no currency code anywhere.
- Contact details, if shown, use an address on the reserved example domain
  and never sit at the end of a sentence.
- Motion must match section 8A: trigger, element and property, from-to
  values, duration, delay and stagger in milliseconds, and easing. Respect
  the reduced-motion preference by removing entrance translation, the long
  linear rotation and the hover spring, leaving instant state changes.
- Keep the layout usable with JavaScript disabled: content starts visible in
  the no-script state, and entrance offsets are applied by script only.
- Accuracy is labelled, never absolute: rendered-capture values outrank
  declared style values, which outrank script literals, which outrank visual
  impression. Untriggered states are marked as measured from code only.

# Replica Specification

## §1 Palette and type

The palette is a warm paper cream with one strong blue, one signal yellow and
near-black ink. Measured values, used exactly:

- Page background cream: #FEFCF4, also declared as rgb(254, 252, 244).
- Primary blue: #2D6DC4, also declared as rgb(45, 109, 196). Used for the
  small square logo mark, selected index letters, link hover states and one
  full-bleed accent panel behind the call to action.
- Signal yellow: #FAD13B, declared as rgb(250, 209, 59). Used sparingly for
  sticker-like badges and the availability pill dot.
- Ink: #000000 at full opacity for display type and body copy.
- Pure white: #FFFFFF for card surfaces that sit on the cream ground.
- Muted grey: #9BA1A5 for secondary labels, captions and footer meta text.
- Card image wash, top stop: #FEFFFE; bottom stop: #DEE0DC, a vertical
  gradient behind two of the project placeholders.
- Card image wash, alternate direction: #F1F2F0 at the top to #FEFFFE at the
  bottom, used behind the remaining project placeholders.

There is no dark theme toggle. A colour-scheme media query exists in the
served styles, but the rendered page is cream in both capture passes, so
build the cream theme only and note the query as unimplemented decoration.

Typography pairs a characterful serif for display words with a neutral grotesque
for interface text and a mono face for bracketed labels. The served families
are a commercial serif and a commercial grotesque; substitute freely licensed
equivalents with the same roles and do not embed the commercial files:

- Display serif, regular and book weights: the words "Multidisciplinary" and
  "designer" in the hero, and the footer greeting. Set tight, letter-spacing
  minus zero point zero four em, line-height near one.
- Grotesque sans, regular and semibold: navigation, body copy, card titles
  and buttons. Body size sixteen pixels, small labels fourteen pixels, micro
  labels twelve pixels, caption labels ten pixels.
- Mono face: the bracketed navigation labels, the lettered discipline index
  and footer meta rows, uppercase, letter-spacing slightly positive.
- Handwriting accent face: one short handwritten annotation near the hero
  badge, rotated a few degrees, used once only. A script display face is
  declared in the served styles for the same decorative role; pick one.

Measured type scale at desktop width: hero display words between sixty-six
and ninety-five pixels depending on breakpoint variant, section statement
thirty-two pixels, card titles twenty-four to twenty-eight pixels, body
eighteen pixels for the partnering statement, interface text fourteen pixels,
micro labels ten to twelve pixels. The hero words scale with viewport width
between breakpoints rather than jumping at a single size.

## §2 Top navigation bar

A slim fixed-height bar sits at the top of the cream page, full width, with
three zones. Left: a small blue square logo mark, roughly twenty-four pixels,
followed by nothing else; the mark is a plain filled square in #2D6DC4 with
slightly rounded corners, acting as the home link. Centre and right: three
bracketed mono labels in uppercase, reading "[ ABOUT ]", "[ WORK ]" and
"[ PLAY ]", each a link to a sub-page or to the work grid anchor. Far right: a
pill button reading "WORK WITH ME" in uppercase grotesque, ink text on white
with a one-pixel ink border, fully rounded ends, padding near ten pixels
vertical and eighteen pixels horizontal.

Each bracketed label is a rolling label: the text is duplicated inside an
overflow-hidden mask, and on hover the stack translates upward by one line
height so the duplicate rolls into view. The measured hover spring for this
family of micro-interactions is three hundred milliseconds with a spring
curve that overshoots slightly past one before settling; see section 8A.
The current-page label keeps an ink underline offset of four pixels. The bar
has no background blur, no shadow and no border-bottom in the resting state;
it simply sits on the cream ground and scrolls away with the page, because
the measured document scrolls the full four thousand two hundred pixels with
the bar included in normal flow at the top. On narrow screens the bracketed
labels shrink to twelve pixels and the pill keeps its label on one line.

## §3 Hero statement and discipline index

The hero occupies the first viewport. Two enormous lines read
"Multidisciplinary" and "designer", the first in the display serif, the
second indented toward the right and also in serif, so the pair reads as one
broken sentence across the width. Between and around the lines sit three
supporting elements:

- An availability badge near the first line: a small yellow dot in #FAD13B
  beside the words "Taking up projects" in fourteen-pixel grotesque, inside a
  white pill with a hairline border.
- A supporting sentence under the second line, eighteen pixels, maximum
  width near five hundred and twenty pixels, reading in this fictional build:
  "Designing for the future of technology, lifestyle and experience with
  Studio Northlight, a creative design practice." The studio name is
  fictional and appears once.
- A lettered index of three disciplines, stacked as three rows, each row a
  mono letter, a discipline word and a hairline rule: "A Brands",
  "B Spaces", "C Stories". The letters sit in blue #2D6DC4, the words in ink
  serif at twenty-four to thirty-two pixels, and each row is a link-shaped
  hover target that shifts the word right by eight pixels on hover.

Behind or beside the type sits one large media panel, roughly sixteen by ten,
holding the labelled video placeholder: a muted looping inline clip of studio
work in motion, poster frame shown first, object-fit cover, no controls, no
audio track. The same clip slot is repeated across breakpoint variants in the
served markup, six video elements in total pointing at one asset; build one
responsive slot instead. A circular rotating badge overlaps the panel corner:
a ring of small uppercase text around a downward arrow, turning with the long
ten-second linear animation measured in capture. Two sticker-like shapes,
scaled to one half and rotated forty-six degrees in their resting transform,
decorate the hero edges in blue and yellow; they are simple geometric SVG
shapes drawn inline, not images.

The hero entrance is a staggered rise: four elements start transparent and
translated down by one hundred, one hundred and twenty or one hundred and
sixty pixels depending on the element, then settle to rest over four hundred
to six hundred milliseconds with one-hundred-millisecond stagger steps. Exact
values are in section 8A. Eleven elements across the page carry this
appear-on-load treatment, each with an initial opacity of zero in markup and
a script-driven reveal; with scripting disabled they must remain visible.

## §4 Work grid

Below the hero, an anchor target holds the work grid: five project cards in a
two-column masonry-feeling layout at desktop width, alternating tall and wide
cards, generous gaps near thirty-two pixels, on the cream ground. Each card
is a link to a fictional case-study page and contains:

- A media placeholder area with the vertical gradient wash from section 1,
  labelled with the kind of image that belongs there, for example
  "Placeholder: phone mockups of a checkout flow on a blue background".
- A title in grotesque semibold, twenty-four pixels.
- A one-line descriptor in fourteen-pixel muted grey #9BA1A5.
- A small mono index label such as "01 / BRAND" in twelve pixels.

The five fictional projects, in order: "Paperless Launch", an editorial
identity for a no-code tooling conference; "Morning Crumb", a cafe brand and
packaging system; "First Sketch", a journal about learning design in public;
"Bean Counter", a playful finance app for small roasters; "Harbour Pay", a
checkout experience for a payments startup. None of these names refers to a
real product. On hover, the card media scales to one point zero four inside
its overflow-hidden frame and the title gains a blue underline; the measured
script duration family for these hovers is four hundred milliseconds with the
signature easing cubic-bezier(0.44, 0, 0.56, 1). Cards below the fold reveal
on scroll with the same rise-and-fade treatment as the hero, triggered when
they enter the viewport; those scroll reveals were measured from script
literals and initial transforms, not all of them fired during capture, and
section 8A labels them accordingly.

## §5 Partnering statement and call to action

A wide statement section follows the grid. One sentence in thirty-two-pixel
serif, maximum width near nine hundred pixels, reads in this fictional build:
"Partnering with ambitious founders to design everything needed to move fast,
look credible and grow revenue." A blue accent panel in #2D6DC4 sits behind
or beside the statement, and a pill button reading "GET TALKING" in uppercase
grotesque links to the contact page, with a circular arrow button beside it:
a forty-eight-pixel circle, hairline ink border, diagonal arrow glyph, which
rotates forty-five degrees on hover over three hundred milliseconds. A short
handwritten annotation in the accent face points at the button. This section
contains no form, no pricing and no testimonial; the only action is the
contact link.

## §6 Footer greeting and meta rows

The footer is the loudest part of the page. The word "HELLO" appears in
display serif at a size that spans most of the viewport width, followed by
the question "build together?" in serif italic at a similar scale, the two
lines stacked with tight leading. Below, a meta row in twelve-pixel mono
uppercase reads the fictional name and year on the left, for example
"ISHARA VENN — 2025", and four social links on the right labelled "EMAIL",
"LINKEDIN", "TWITTER" and "INSTAGRAM", plus a fifth portfolio-network link
labelled "BEHANCE" in one breakpoint variant. Each social label is a rolling
label with the same hover treatment as the navigation. The email link points
to a fictional address on the reserved example domain, written inline in the
href only, never as sentence-final text. The footer ground stays cream
#FEFCF4; there is no dark footer band, no newsletter field and no sitemap
column layout.

## §7 Smooth scrolling and page behaviour

The served bundles include a smooth-scroll library in the Lenis family and a
motion library in the Motion family; eleven appear-on-load elements and
several while-in-view reveals are declared in script. Reproduce the feel with
either library or with native equivalents: wheel scrolling is eased with a
short lerp so the page glides rather than stepping, anchor jumps to the work
grid animate over roughly eight hundred milliseconds, and scroll-triggered
reveals fire once when an element crosses the lower fifth of the viewport.
Keyboard scrolling, find-in-page and reduced-motion settings must bypass the
smoothing entirely. The document height measured in capture is four thousand
two hundred and five pixels at desktop width and three thousand seven
hundred and eighty-one pixels at mobile width; your build should land in the
same neighbourhood with the same section order, not necessarily to the pixel.

## §8A Motion Table

Source labels: CDP means measured in the headless rendered-motion capture,
CSS means declared in served styles or inline style attributes, JS means a
literal in the served script bundles. Rendered values are listed first where
they exist; declared easing is noted when it differs.

| Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero line one, opacity and translateY | opacity 0, translateY 120px → opacity 1, translateY 0 | 500 / delay 100 | cubic-bezier(0.44, 0, 0.56, 1) | CDP |
| Page load | Hero line two, opacity and translateY | opacity 0, translateY 160px → opacity 1, translateY 0 | 500 / delay 200 | cubic-bezier(0.44, 0, 0.56, 1) | CDP |
| Page load | Availability badge and supporting sentence, opacity and translateY | opacity 0, translateY 100px → opacity 1, translateY 0 | 600 / delay 300 | cubic-bezier(0.44, 0, 0.56, 1) | CDP |
| Page load | Discipline index block, opacity and translateY | opacity 0, translateY 100px → opacity 1, translateY 0 | 400 / delay 100 | cubic-bezier(0.44, 0, 0.56, 1) | CDP |
| Page load | Rotating circular badge, rotation | rotate 0deg → rotate 360deg, one long turn | 10000 / delay 0 | linear | CDP |
| Hover | Rolling nav and footer labels, translateY inside mask | translateY 0 → translateY minus one line height | 300 / delay 0 | spring curve overshooting to about 1.015 before settling at 1 | CDP |
| Scroll into view | Work cards, opacity and translateY | opacity 0, translateY 100px to 160px → opacity 1, translateY 0 | 400 to 600 / stagger 100 | cubic-bezier(0.44, 0, 0.56, 1) | JS |
| Hover | Work card media, scale | scale 1 → scale 1.04 | 400 / delay 0 | cubic-bezier(0.44, 0, 0.56, 1) | JS |
| Hover | Discipline index word, translateX | translateX 0 → translateX 8px | 400 / delay 0 | cubic-bezier(0.44, 0, 0.56, 1) | JS |
| Hover | Circular arrow button, rotation | rotate 0deg → rotate 45deg | 300 / delay 0 | cubic-bezier(0.25, 0.1, 0.35, 1) | JS |
| Page load | Sticker shapes, scale and rotation settle | scale 0.5, rotate 46deg → scale 1, rotate 8deg | 450 / delay 200 | cubic-bezier(0.59, 0.25, 0.12, 1.17) | JS, resting transform CSS |
| Anchor click | Smooth scroll to work grid | current scroll → grid top | 800 / delay 0 | cubic-bezier(0.4, 0, 0.1, 1) | JS |
| Scroll | Whole-page smooth-scroll lerp | native wheel step → eased glide | continuous, lerp near 0.1 per frame | linear interpolation | JS |
| Page load | Handwritten annotation, opacity and rotation | opacity 0, rotate minus 6deg → opacity 1, rotate minus 3deg | 700 / delay 1200 | cubic-bezier(0.27, 0, 0.51, 1) | JS |

Honest caveats for this table: the first capture variant, waiting for full
load, timed out at sixty seconds; the domcontentloaded variant and the
interact variant both succeeded and produced the CDP rows above, eleven
events in the interact pass of which five are genuine entrance or rotation
animations, one is the hover spring, and the rest are zero-duration resets
that do not count as motion. No live browser was used; hover states beyond
the rolling labels and scroll reveals below the fold are measured from code,
not observed. The ten-second linear rotation fired once with one iteration
in capture; whether it loops in a real browser could not be confirmed, so
build it as a slow continuous rotation and note the uncertainty. The
signature easing cubic-bezier(0.44, 0, 0.56, 1) appears fifteen times in the
script bundles, matching the rendered capture exactly, so it is safe to use
as the house easing. A free alternative to the motion library is the Web
Animations API, which is what the rendered capture actually recorded; a free
alternative to the smooth-scroll library is native scroll behaviour with the
reduced-motion guard.

## Responsive

Served breakpoints are exact: one thousand four hundred and forty pixels and
above; one thousand two hundred to one thousand four hundred and thirty-nine;
eight hundred and ten to one thousand one hundred and ninety-nine; and eight
hundred and nine pixels and below. The markup ships separate breakpoint
variants of several sections, which is why some text appears three times in
the served document; build one responsive layout instead. At eight hundred
and ten to one thousand one hundred and ninety-nine pixels the hero words
step down toward sixty-six pixels, the work grid keeps two columns with
narrower gaps, and the discipline index moves below the supporting sentence.
At eight hundred and nine pixels and below, the navigation keeps the logo
mark, the three bracketed labels at twelve pixels and the pill; the hero
words stack full-width near fifty-four pixels; the work grid becomes one
column; the footer greeting scales to viewport width; and the social links
wrap onto two lines. The mobile capture pass at three hundred and ninety by
eight hundred and forty-four pixels showed no horizontal overflow, scroll
width equal to viewport width, and a document height of three thousand seven
hundred and eighty-one pixels. Touch targets for nav labels and social links
must stay at least forty-four pixels tall even though the text is small.

## What does not exist

No pricing table, no rates, no currency amount anywhere. No contact form on
the homepage; contact is a link only. No testimonial carousel, no client logo
wall, no awards list, no blog index, no newsletter signup, no search, no
cart, no login, no cookie banner in the captured passes, and no dark-mode
toggle despite the colour-scheme query in the styles. No heading elements
are used for the hero words in the served markup; use a real top-level
heading in the rebuild for accessibility, styled identically. No alt text is
present on served images; every placeholder in the rebuild carries a written
label instead. There is no second video, no audio, and no canvas or WebGL
scene; the only moving media is the one muted looping clip slot.

## Build

Build a single static page: semantic header, content region and footer; one stylesheet
with the palette as custom properties named by role, never by any real brand;
one script that applies entrance offsets, observes scroll reveals, wires the
rolling-label hovers and initialises smooth scrolling with a reduced-motion
guard. Draw the logo square, sticker shapes, rotating badge ring text and
arrow glyphs as inline SVG. Keep every placeholder labelled in visible text
or in an accessible name. Fonts: load freely licensed serif, grotesque, mono
and handwriting faces with font-display swap, and do not embed commercial
font files. Total script should stay small enough to read in one sitting;
the measured behaviour needs no framework, though a component framework
equivalent is acceptable if the rendered result and motion table match.

## Verify

Check the build against this list before calling it done. One: the fictional
name and fictional project names appear, and no real person, studio, client
or product name appears anywhere outside this specification, including file
names and comments. Two: palette hex values match section 1 exactly and the
cream background renders as rgb(254, 252, 244). Three: hero entrance runs
four hundred to six hundred milliseconds with one-hundred-millisecond stagger
steps and cubic-bezier(0.44, 0, 0.56, 1). Four: the rotating badge turns
slowly and stops under reduced motion. Five: rolling labels roll on hover
and on keyboard focus. Six: at three hundred and ninety pixels wide there is
no horizontal overflow and the work grid is one column. Seven: with
JavaScript disabled all text is visible and every link still works. Eight:
the video slot is a labelled placeholder with a poster description and a
still fallback, and no external media is hot-linked. Nine: no currency
symbol or code appears anywhere in the page. Ten: document height at desktop
width is in the neighbourhood of four thousand two hundred pixels with the
same section order: navigation, hero, discipline index, work grid,
partnering statement, footer greeting.
