---
title: Roundel Festival — Ideas Made to Circulate
sourceUrl: https://www.superlocaldesign.com/en
siteType: Art, Culture & Media
author: agot
tags: festival, design, lineup, schedule, marquee
---

# Roundel Festival — Ideas Made to Circulate

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single, very long festival page for a fictional international design
festival called Roundel Festival. Work from this specification only. Every
brand, person, studio, venue, city, date, price, and line of copy below is
invented for the rebuild; keep the invented names exactly as written and
introduce no real festival, speaker, studio, sponsor, publication, or place
anywhere in the page, the code comments, the metadata, or the asset file
names. The page language is English throughout.

## Goal

Ship one self-contained, responsive page that sells six days of talks,
workshops, and gatherings: a pill-shaped navigation, a silver hero with a
huge statement and two counter-scrolling marquees, a lineup of twenty-two
invented speakers and studios, a day-by-day schedule across six days, a
partners strip, three workshop packs with prices written in words, a playful
mint-your-coin widget that lets a visitor personalise a festival coin, and a
credit-heavy footer. The visual character is industrial silver with warm
gold and cool ice glows breathing behind the hero, black pill buttons, and
oversized condensed type. Motion is constant but slow: marquees that take
over a minute and a half to loop, glows that breathe over twenty-plus
seconds, a field of small dots fading in with staggered delays, and snappy
overshooting pill interactions.

## Rules

- One page only. Navigation pills jump to the lineup, schedule, packs, and
  coin sections by anchor; every other link is a labelled placeholder
  pointing at a fragment, never at a real site.
- All imagery is a labelled placeholder box with a dashed outline, a neutral
  fill, and a caption naming what the image would show, for example a box
  labelled speaker portrait placeholder. Never hotlink, embed, or imitate a
  real photograph, logo, poster, or screenshot. The coin is drawn with CSS
  and canvas shapes, never with a real coin image.
- Prices are always written out in words, for example five thousand six
  hundred pesos, with no currency symbols and no abbreviated currency codes
  anywhere in visible copy, alt text, or code comments.
- The only email address shown is hello@roundelfestival.example and it must
  never sit at the end of a sentence followed by a full stop; place it
  mid-sentence or on its own line in the contact block.
- Speaker names, session titles, venues, and times are invented content;
  keep the counts exact: twenty-two lineup entries, six schedule days,
  three packs, and the pack arithmetic consistent in words.
- Respect prefers-reduced-motion everywhere: the stylesheet carries many
  reduced-motion overrides, and every animation and transition in the motion
  table has a fallback that lands the element in its final state and stops
  marquees and glows entirely.
- Semantic landmarks throughout: one header, one main, labelled sections,
  one footer, and the festival name with its year as the single top-level
  heading inside the hero kicker area.
- Keyboard focus must be visible on every pill, link, and coin control,
  using a two-pixel outline offset by three pixels, and hover states must
  have focus-visible equivalents, including the arrow dot that draws itself
  in on hover.

# Replica Specification

## §1 Palette and type

The ground is industrial silver #BCBCBB, used as the page background from
top to bottom. Ink is a warm near-black #1A1302 for text and pill fills.
Pure black #000000 and pure white #FFFFFF appear inside pills, cards, and
placeholder boxes. Warm gold #FFB948 and ice blue #97EBFF are the two glow
colours behind the hero, rendered as large soft radial gradients whose
geometry breathes. Violet #DD8DFF is the default coin colour in the mint
widget and the accent for selected states. A signal orange #FF661A appears
sparingly for the mint call to action and small markers. Mid greys #999999,
#777777, and #666666 carry secondary text, hairlines, and disabled states,
and a pale border grey #E5E7EB separates schedule rows. A deep brown-gold
#846108 is used for small text on gold so contrast holds.

Type pairs a condensed display face for the statement, lineup names, and
day headings with a neutral grotesque for body text and a monospace for
times, kickers, and metadata; substitute free equivalents with similar
proportions. The hero kicker scales fluidly to a maximum of seventy-two
pixels using a viewport-relative formula, the hero body sits at twenty-four
pixels on smaller screens and thirty-two on larger, with a maximum measure
of forty-four rem, negative three percent letter spacing, semibold weight,
and a line height of one point fifteen. Body weight overall is bold-leaning:
the page sets a seven hundred base weight with font synthesis disabled, so
choose a family with a true bold. Pill labels use a dedicated pill text
size that animates on the active navigation state. Statement type is set at
a line height of zero point ninety-five so stacked lines nearly touch.
Schedule times are monospace, tabular, and never wrap.

## §2 Header navigation

The header is a row of black pill buttons floating over the silver ground:
a logo pill carrying the festival wordmark with a looping inner marquee
strip, then lineup, schedule, and packs pills, and a mint pill at the right
in signal orange labelled mint your coin. On load, once the intro state is
set, each pill drops in from above, translating from minus two hundred
fifty percent of its height to rest over seven hundred milliseconds. The
active pill grows its font size with a slight overshoot while its
background and text colours cross-fade, so navigation state feels elastic
rather than binary. Pills never wrap to a second line on desktop; on narrow
screens the row scrolls horizontally with the mint pill kept visible. The
logo pill's inner strip loops horizontally over six seconds linear,
translating to minus fifty percent, and pauses under reduced motion.

## §3 Hero, statement, and marquees

The hero opens with a kicker line naming the festival and year, Roundel
Festival 2027, whose words rise into place from one hundred eighteen
percent below their line box over eight hundred milliseconds, clipped by an
overflow-hidden wrapper so they appear to surface. The statement reads The
best ideas are made to circulate, set huge in the display face across
stacked lines. Beneath it, the dates fourteen to nineteen September 2027
and a supporting paragraph: where design is put into circulation, six days
of talks, workshops, and gatherings to share knowledge, build new
connections, and keep growing design culture, the third edition of an
international design festival. Behind everything, two radial glows breathe:
an ice glow over twenty-two seconds and a gold glow over twenty-six
seconds, each easing in and out while its gradient centre and radii drift
through three keyframe stops. Two marquee tracks run in opposite
directions, each translating to minus fifty percent linear and looping,
the forward track over ninety-eight thousand eight hundred milliseconds
and the reverse track over one hundred twenty-two thousand two hundred
milliseconds, carrying repeated festival name and date fragments separated
by dot markers. A field of one hundred sixty-six small marker dots fades in
across the hero and section heads, each dot transitioning opacity over
eighty milliseconds linear with its own delay, the delays stepping by
roughly thirteen milliseconds so the field shimmers in rather than
switching on.

## §4 Lineup

The lineup section is headed Lineup with the festival name and dates
repeated as a kicker. Twenty-two invented entries are listed as large
display-face names in a flowing index, mixing studios and individuals:
Northlight Assembly, Casa Baja Studio, River Data Collective, Facundo
Reyes, Bruma Workshop, Trio Lighting, Unknot Studio, Carolina Mendez, Isho
Print Club, Reset Type Foundry, Mora Vidal, Vento Architecture, Slant
Systems, Pedro Lacroix, Gina Ferrer, Ale Pinto, Mariale Arce, Poli Vera,
Lucia Serrano, Polyform, Amda North, Eloisa Brandt, and one further entry
to reach twenty-two exactly, for example Aliso Studio. Each name is a
placeholder link. On hover or focus the name colour shifts over one hundred
sixty milliseconds and a marker before the name fades and scales in, opacity
over one hundred eighty milliseconds and transform over two hundred eighty
milliseconds with a gentle overshoot. Names wrap as a dense typographic
block rather than a card grid; no portraits appear in the lineup itself,
only type, dots, and rhythm.

## §5 Schedule

The schedule section is headed Schedule 2027 and lists six days, Monday the
fourteenth through Saturday the nineteenth of September, each day headed by
its date numeral, weekday name, and a spaced-out letter rendering of the
weekday. Each session row carries a monospace time, a kind label such as
workshop, talk, open studio, or opening toast, an invented title, the
invented speaker or studio, an invented venue, and sign up and venue
placeholder links noting that they open in a new tab. Monday holds one
afternoon workshop on light in exhibition design. Tuesday holds the same
workshop repeated plus an evening opening toast marked by invitation only.
Wednesday holds a morning workshop on craft as manifesto, an afternoon
expressive typography workshop, an afternoon editorial redesign workshop,
and an evening open studio on small worlds. Thursday holds a typographic
cross-stitch workshop, a free online session on the world beyond numbers, a
stop-motion world-building workshop, and an evening open studio. Friday
holds a creative process laboratory, a session on space as story, a prompt
to creative system workshop, and a free evening open studio on reading an
era through data. Saturday is talk day in a single auditorium: the human
and the machine, connecting nodes, an investigation into territory and
industry, craft and technology, beyond walls, the value of personal
projects, and design, disruption, and change, running from early afternoon
to late evening. Rows reveal on scroll with the fade described in the
motion table, and each row's arrow dot draws in on hover or focus within
the card.

## §6 Partners, packs, and prices in words

A partners and sponsors strip follows the schedule: a row of labelled
placeholder boxes for partner logos, evenly spaced, monochrome, with no
real marks. The packs section offers three cards. The two-workshop pack:
pick two official workshops and build your own path, access to two
workshops, priced at five thousand six hundred pesos reduced from seven
thousand, saving one thousand four hundred, each workshop costing two
thousand eight hundred. The three-workshop pack: join three official
workshops for a fuller week, eight thousand four hundred reduced from ten
thousand five hundred, saving two thousand one hundred, each workshop two
thousand eight hundred. The three-workshop pack plus talks adds auditorium
access, eight thousand six hundred reduced from ten thousand eight hundred,
saving two thousand two hundred. Each card ends with a get the pack pill
button. Prices are always words, the reduced-from price is struck through,
and the saving line sits beneath in smaller type. Cards lift their preview
image on hover as described in the motion table.

## §7 Mint your coin widget

The mint section invites the visitor to personalise a festival coin. A
canvas renders the coin in the selected colour, defaulting to violet
#DD8DFF, with colour swatch pills, a magnification slider for cropping an uploaded
placeholder portrait, and metadata pills that pop in with an overshoot when
the coin state changes. Opening the widget fades a veil over the page over
eight hundred milliseconds linear while the modal sheet slides in over
eight hundred milliseconds with a soft ease. Swatch selection animates a
ring and shadow over two hundred twenty milliseconds. Menu items and colour
dots pop in over four hundred milliseconds with an overshoot, staggered by
their order, and the colour menu exits over one hundred eighty milliseconds
after a one hundred sixty millisecond delay. A heartbeat pulse on the mint
call to action is excluded from the genuine motion count as a loader-like
artefact and must not be replicated as an infinite pulse; the button rests
still. The widget is fully keyboard operable, closes on escape, and returns
focus to the mint pill.

## §8 Contact and footer

A contact block invites project and collaboration enquiries, or just a
hello, and shows hello@roundelfestival.example on its own line, never
sentence-final. Footer credits list invented roles: original identity by an
invented designer, ephemeral identity for the year by an invented studio,
display and thermal typefaces by an invented foundry, and web design and
development by an invented team. A press row lists invented publication
names as placeholder links. Footer links carry an underline that grows by
background size over two hundred sixty milliseconds with a soft overshoot
curve. The footer closes on silver with ink text, small monospace metadata,
and no social icons beyond labelled placeholder links.

## §8A Motion Table

Trust order for every value below: CDP rendered first, then CSS measured,
then JS literal. Where the rendered easing differs from the declared
easing, both are given and the rendered value governs the rebuild; several
intro animations declare an overshooting cubic bezier but rendered as
linear in capture, so build them linear unless matching the declared curve
is explicitly preferred, and note the discrepancy in code comments. Library
column names the original approach and a free alternative; nearly every row
is plain CSS, so the free alternative is the same CSS with no dependency,
or a small intersection observer for scroll triggers. JS chunks contained
no meaningful duration or easing-array literals for page motion beyond a
single stagger value, so timing lives in CSS.

| # | Trigger | Element and property | From to | Duration ms | Delay ms | Stagger ms | Easing rendered / declared | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Intro state set | Header pills, translate | 0 minus 250 percent to 0 | 700 | 0 | per pill order | linear / cubic-bezier(0.22, 0.9, 0.28, 1) | Once on load | CSS keyframes; free alternative identical CSS | Pills at rest immediately | CDP rendered |
| 2 | Intro state set | Hero kicker words, translate | 0 118 percent to 0 | 800 | 0 | per word | linear / cubic-bezier(0.22, 0.9, 0.28, 1) | Once on load, clipped rise | CSS keyframes; free alternative identical CSS | Words at rest immediately | CDP rendered |
| 3 | Ambient | Forward marquee track, transform | 0 to minus 50 percent | 98800 | 0 | 0 | linear / linear | Loops forever | CSS keyframes; free alternative identical CSS | Static track | CDP rendered |
| 4 | Ambient | Reverse marquee track, transform | 0 to minus 50 percent | 122200 | 0 | 0 | linear / linear | Loops forever, opposite direction | CSS keyframes; free alternative identical CSS | Static track | CDP rendered |
| 5 | Ambient | Ice glow gradient geometry | centre and radii drift, three stops | 22000 | 0 | 0 | linear / ease-in-out | Loops forever behind hero | CSS keyframes on custom properties; free alternative identical CSS | Static glow | CDP rendered |
| 6 | Ambient | Gold glow gradient geometry | centre and radii drift, three stops | 26000 | 0 | 0 | linear / ease-in-out | Loops forever behind hero | CSS keyframes on custom properties; free alternative identical CSS | Static glow | CDP rendered |
| 7 | Ambient | Logo pill inner strip, transform | 0 to minus 50 percent | 6000 | 0 | 0 | linear / linear | Loops forever | CSS keyframes; free alternative identical CSS | Static strip | CDP rendered |
| 8 | Section arrival | Marker dots, opacity | 0 to 1 | 80 | 0 to about 1100 | about 13 per dot, 166 dots | linear / linear | Once as each field enters | CSS transition; free alternative intersection observer setting delays | All dots visible immediately | CDP rendered |
| 9 | Scroll into view | Reveal blocks, opacity | 0 to 1 | 700 | 0 | 0 | ease / not stated, defaults ease | Once on entry | CSS transition; free alternative class toggle | Visible immediately | CSS measured |
| 10 | Scroll into view | Experience enter blocks, opacity and transform | faded and offset to rest | 500 opacity, 660 transform | 0 | 0 | ease / cubic-bezier(0.34, 1.3, 0.48, 1) for transform | Once on entry | CSS transition; free alternative class toggle | At rest immediately | CSS measured |
| 11 | Hover or focus | Lineup name, colour | ink to accent | 160 | 0 | 0 | ease / not stated | Pointer and keyboard | CSS transition; free alternative identical CSS | Instant colour | CSS measured |
| 12 | Hover or focus | Lineup name marker, opacity and transform | hidden scaled down to shown | 180 opacity, 280 transform | 0 | 0 | ease / cubic-bezier(0.2, 0.9, 0.25, 1.1) for transform | Pointer and keyboard | CSS transition; free alternative identical CSS | Instant marker | CSS measured |
| 13 | Navigation state | Active pill, font size and colours | resting to enlarged | 340 font size, 220 colours | 0 | 0 | cubic-bezier(0.34, 1.3, 0.48, 1) / same | On section change | CSS transition; free alternative identical CSS | Instant size and colour | CSS measured |
| 14 | Hover or focus | Footer link underline, background size | 0 to full width | 260 | 0 | 0 | cubic-bezier(0.3, 0.9, 0.3, 1) / same | Pointer and keyboard | CSS transition; free alternative identical CSS | Full underline instantly | CSS measured |
| 15 | Hover or focus | Arrow dot in cards and pills, transform scale | 0 to 1 | 160 | 0 | 0 | ease-out / ease-out | Pointer and keyboard, backwards fill | CSS keyframes; free alternative identical CSS | Dot shown at scale 1 | CSS measured |
| 16 | Open coin widget | Veil, opacity | 0 to 1 | 800 | 0 | 0 | linear / linear | Modal open and close | CSS transition; free alternative identical CSS | Instant veil | CSS measured |
| 17 | Open coin widget | Modal sheet, transform | offset to rest | 800 | 0 | 0 | cubic-bezier(0.44, 0.14, 0.28, 1) / same | Modal open and close | CSS transition; free alternative identical CSS | Sheet at rest instantly | CSS measured |
| 18 | Hover | Pack preview, transform and opacity | resting to lifted | 420 transform, 200 opacity | 0 | 0 | cubic-bezier(0.16, 1.16, 0.3, 1) / same, opacity ease-out | Pointer only | CSS transition; free alternative identical CSS | No lift | CSS measured |
| 19 | Hover | Pack preview image, transform | resting to magnified | 600 | 60 | 0 | cubic-bezier(0.22, 1, 0.36, 1) / same | Pointer only, after row 18 | CSS transition; free alternative identical CSS | No magnification | CSS measured |
| 20 | Select swatch | Coin colour ring, transform and shadow | resting to selected | 220 | 0 | 0 | cubic-bezier(0.22, 1, 0.36, 1) / same, shadow ease-out | On selection | CSS transition; free alternative identical CSS | Instant ring | CSS measured |
| 21 | Open coin menu | Menu items and colour dots, opacity and transform | faded, lowered, scaled 0.55 to rest | 400 | 0 | per item order | cubic-bezier(0.16, 1.16, 0.3, 1) / same | On menu open, backwards fill | CSS keyframes; free alternative identical CSS | Items at rest instantly | CSS measured |
| 22 | Close colour menu | Colour menu, opacity and transform | shown to faded scaled 0.8 | 180 | 160 | 0 | ease-in / ease-in | On menu close, forwards fill | CSS keyframes; free alternative identical CSS | Instant removal | CSS measured |
| 23 | Coin state change | Metadata pills, opacity and transform | faded offset to rest | 200 opacity, 340 transform | 0 | 0 | ease / cubic-bezier(0.2, 0.9, 0.25, 1.05) for transform | On state change | CSS transition; free alternative identical CSS | At rest instantly | CSS measured |
| 24 | Adjust magnification | Coin crop slider thumb, transform | resting to enlarged | 200 | 0 | 0 | cubic-bezier(0.22, 1, 0.36, 1) / same | While dragging | CSS transition; free alternative native slider | Instant thumb | CSS measured |
| 25 | State change | Coin canvas and photo, opacity | 0 to 1 | 400 canvas, 600 photo | 0 | 0 | ease / not stated | On coin update | CSS transition; free alternative identical CSS | Instant swap | CSS measured |

Notes on capture: capture used the document-content-loaded variant with a
stepped scroll, producing one hundred seventy-eight genuine animation
events: five pill drops, two kicker rises, two marquees, two breathing
glows, one logo loop, and one hundred sixty-six marker-dot opacity
transitions. A heartbeat pulse and a loading-dot animation exist in the
stylesheet as loader-like artefacts and are excluded from the genuine count
and from the rebuild. No video element, media source, or moving-image file
exists in the served markup or scripts, and no source maps were referenced.

## Responsive

Breakpoints layer at forty, forty-eight, and sixty-four rem, with wider
adjustments at ninety and one hundred twenty em and a compact layout below
fifty-three point seventy-five em. The hero body steps from twenty-four to
thirty-two pixels, the kicker formula keeps the statement proportional, and
the lineup index reflows as a typographic block at every width. Schedule
rows move from a multi-column grid with time, title, venue, and links to a
stacked layout with the time above the title on phones. Pack cards run
three across on desktop and stack on mobile with full-width buttons.
Navigation pills scroll horizontally on narrow screens without wrapping.
On a three hundred ninety by eight hundred forty-four viewport the page
shows no horizontal overflow beyond the intentional pill scroll, the
festival heading sits near sixteen pixels in its kicker form, and the
document remains a single long scroll of roughly seventeen thousand six
hundred pixels. The coin modal becomes a bottom sheet on phones.

## What does not exist

There is no video, no audio player, no carousel, no map, no search box, no
account or login flow, no checkout, no real ticket purchase, no countdown
timer, no cookie banner to replicate, and no working sign-up backend; sign
up, venue, press, and pack links are placeholders. There are no speaker
portraits in the lineup, no sponsor logos beyond labelled placeholder
boxes, no social feed embeds, and no infinite heartbeat pulse on the mint
button. Nothing on the page autoplays sound, and no price ever appears as
digits with a currency symbol.

## Build

Build as a single static page with semantic HTML, one stylesheet using the
palette and type tokens from section one, and a small script for the intro
state, intersection observer reveals and dot fields, active-pill tracking,
and the coin widget canvas with its colour, magnification, and metadata states. Use
labelled placeholder boxes for every portrait, partner logo, and preview
image. Keep all names, dates, venues, and prices invented as specified,
prices in words, and the single example email address away from sentence
ends. Ship no framework requirement; a component framework is acceptable
only if the rendered output, timings, and reduced-motion behaviour match
this specification exactly.

## Verify

Check the header fields, then read the page top to bottom confirming
twenty-two lineup entries, six schedule days, three packs with consistent
arithmetic in words, and the invented dates. Confirm no currency symbol or
abbreviated currency code appears anywhere, the example email is never
sentence-final, and no real festival, speaker, studio, sponsor, venue, or
place is named. Trigger every motion row: pills dropping over seven hundred
milliseconds, kicker words rising over eight hundred, marquees looping at
ninety-eight thousand eight hundred and one hundred twenty-two thousand two
hundred milliseconds, glows breathing at twenty-two and twenty-six seconds,
one hundred sixty-six dots fading over eighty milliseconds with roughly
thirteen millisecond stagger steps, and the coin widget veil and sheet at
eight hundred milliseconds. Toggle reduced motion and confirm marquees and
glows stop and every element rests in its final state. Resize to three
hundred ninety pixels wide and confirm stacked schedule rows and packs with
no unintended horizontal scroll. Tab through the page and confirm visible
focus, hover-equivalent arrow dots, and a fully keyboard-operable coin
widget that returns focus on close.
