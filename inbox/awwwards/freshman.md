---
title: Rookline Pictures — Creative Production Company
sourceUrl: https://freshman.tv/
siteType: Agency & Studio
author: agot
tags: production-company, video-slider, dark-hero, custom-cursor, page-transition
---

# Rookline Pictures — Creative Production Company

## Role

You are a senior front-end engineer and motion designer building a single-page
marketing site for Rookline Pictures, a fictional creative production company
that makes short commercial films with directors, agencies, and brands. You
work from this specification alone. Every name, client, project title, place,
and line of copy in this document is invented for the build, and you must keep
it that way: do not substitute real companies, real people, real campaigns, or
real locations anywhere in the finished site. Media is supplied by you as
clearly labelled placeholder material, never as copied footage, stills, logos,
or artwork from any existing production.

## Goal

Build one immersive, viewport-locked home page that behaves like a showreel
cover. A full-bleed muted background film sits behind an oversized wordmark, a
short company description, a row of working values, and a bracketed slogan.
Along the bottom edge, an endless horizontal strip of small project cards
drifts sideways, each card carrying a sixteen-by-nine thumbnail placeholder, a
bold client name, and a lighter campaign subtitle. A fixed header offers a
small brand mark on the left and a menu button on the right. A custom circular
cursor follows the pointer and changes state over interactive areas. The whole
composition must feel cinematic, precise, and quiet: near-black ground, white
type, one signal-red accent reserved for the opening wipe, and motion that is
slow, eased, and deliberate rather than bouncy or playful.

## Rules

1. One page only. Navigation items, project cards, and footer links are
   presentational anchors that point at in-page fragments or at placeholder
   addresses on the reserved example domain, written mid-sentence or
   mid-attribute so that no address ever ends a sentence.
2. No real brand, person, place, client, or campaign name may appear in text,
   alt text, file names, class names, comments, or metadata. Use only the
   fictional names given in this specification.
3. Every film and image is a labelled placeholder: a muted looping gradient or
   generated abstract clip for the hero, and generated still frames with a
   visible caption such as "Placeholder frame one" for project thumbnails.
4. Prices, budgets, and fees never appear. If a number is needed, write it as
   a count, a year, or a measurement, never as money.
5. Motion must respect a reduced-motion preference: stop the drifting strip,
   stop the background film, remove blur reveals, and make every transition
   effectively instant while keeping all content visible.
6. The page must remain fully readable with JavaScript disabled except for the
   opening wipe, which must never trap content behind it.
7. Keyboard focus must be visible on the menu button, every project card, and
   every footer link, using a two-pixel outline in the off-white colour with a
   three-pixel offset.
8. Do not add sections that are not specified here: no pricing table, no
   testimonial carousel, no blog grid, no contact form, no map, and no cookie
   banner.

# Replica Specification

## §1 Palette and type

The palette is deliberately narrow. The ground is near-black `#101010`, used
for the page background, the hero background layer, and the darkest text on
light surfaces. Primary type on the dark ground is white `#ffffff`. A warm
off-white `#f3f1e7` is used for the dashed rule above the project strip and for
small secondary marks. A muted warm grey `#a4a49c` is used for tertiary labels
and inactive states. The single accent is signal red `#ff2936`, used only for
the opening wipe panel and, very sparingly, for a hover underline or a small
index numeral. Two supporting tints appear in placeholder artwork only: a deep
teal `#264b48` and a pale rose `#f5e1e2`; keep them inside the placeholder
frames so the interface itself stays black, white, off-white, grey, and red.
Pure black `#000000` is used behind the page before the hero paints, so the
first frame is never white.

Three type families carry the design, and each has a free alternative with a
similar voice. The display serif is a light, high-contrast editorial serif
used at weight two hundred for the header, the company description, and card
subtitles; a free substitute such as a light optical-size serif from a public
font library is acceptable. The grotesque sans is used at weight seven hundred
for project titles and at weight four hundred for the values row, with tight
letter spacing of minus three hundredths of an em; a free neo-grotesque
substitute is acceptable. The hand-drawn display face is used for the menu
label, the bracketed slogan, and small side labels, giving the page its one
informal note; a free marker-style display substitute is acceptable, used
only at small sizes and never for body copy. A monospace fallback is used for
the year mark and for any index numerals.

Sizing is fluid and driven by the viewport width. The root font size equals
one fourteen-hundred-and-fortieth of the viewport width on wide screens, one
eight-hundredth of the viewport width at or below twelve hundred pixels, and
one three-hundred-and-seventy-fifth of the viewport width at or below four
hundred and eighty pixels. In practice this means one rem equals one pixel on
a fourteen-forty-pixel-wide canvas, and every measurement in this document is
given in those design pixels. Body copy sits between twelve and twenty design
pixels. The header text is sixteen design pixels on a sixteen-pixel line. The
company description is twenty design pixels on a twenty-five-pixel line,
dropping to sixteen on twenty on small screens. Project titles are sixteen
design pixels on a fourteen-pixel line, and subtitles are sixteen on sixteen.
The values row is fourteen design pixels on a twelve-pixel line, dropping to
twelve on ten on small screens. The slogan and side labels are fourteen design
pixels on a twelve-pixel line. Uppercase is applied to the header, the values
row, and project card text; the description and slogan keep sentence case and
title case respectively.

## §2 Page frame and opening wipe

The page is exactly one viewport tall on desktop, with overflow hidden, so
the composition reads as a poster rather than a scrolling document. The root
element is one hundred percent wide and one hundred small-viewport-height
units tall, with the near-black background and white text. Every direct child
sits above the background layer. Before anything else paints, an opening wipe
panel covers the screen: fixed, full width, full dynamic viewport height,
signal red `#ff2936`, stacked above everything else, and clipped with an
inset clip path that starts at zero on all four sides. Inside the wipe, a
sequence of seventeen full-bleed placeholder frames steps through rapidly,
each frame visible for roughly one seventeenth of a seventeen-hundred-
millisecond loop with a stepped timing function, like a flip book of stills
from the reel. On narrow screens the frames scale to four hundred percent so
the subject stays large. The wipe then leaves by animating its clip path and
transform over eleven hundred and fifty milliseconds with a strong ease curve,
cubic-bezier with control points nought point seven seven, zero, nought point
one seven five, one, revealing the hero underneath. A companion panel animation
runs nine hundred and thirty-five milliseconds on the same curve after a five
hundred millisecond delay. The wipe must be removed from the accessibility
tree once finished, must never block pointer events after it leaves, and must
be skipped entirely under reduced motion or when JavaScript is unavailable.

## §3 Fixed header

The header is fixed to the top of the viewport, full width, stacked above the
hero but below the wipe, and laid out as a space-between flex row with padding
of twenty-two design pixels at the top, twenty-one on the right, twenty at the
bottom, and twenty on the left, tightening to eighteen vertical and twelve
horizontal on small screens. The header itself ignores pointer events; only
its interactive children receive them, so the hero remains draggable beneath
the empty middle of the bar. Its colour is a theme variable that transitions
over six hundred milliseconds with the default ease whenever the background
film changes brightness, and any inline vector mark inherits the current
colour as its fill.

On the left sits the brand mark: a wordmark placeholder one hundred and nine
design pixels wide and twenty tall, or a compact icon thirty-eight wide and
twenty-eight tall where space is tight. On the right sits the menu button, a
flex row with a seven-pixel gap, vertically centred. Its first element is a
plus sign rendered in the hand-drawn face at seventeen design pixels inside a
twenty-pixel-tall box, and its label reads "Menu" in uppercase editorial serif
at sixteen design pixels. A thin animated line sits centred behind the button,
one hundred and forty percent of the button width, translated back by half its
own width and height, drawn as an unfilled stroke; it draws itself in when the
button is hovered or focused. The button wrapper animates in on load over three
hundred milliseconds with a cubic-bezier curve of nought point two five, nought
point one, nought point three five, one. Activating the button opens a menu
overlay listing six destinations in order: Home, Work, Directors, About, News,
and Contact, with a small "(you are here)" note beside the current item, a
count of thirty-six projects and eleven directors shown as quiet numerals, and
privacy and terms links at the foot. The overlay is a state of this page, not
a separate document, and closing it returns focus to the menu button.

## §4 Hero background film

Behind everything, an absolutely positioned background layer fills the
viewport width and dynamic height with the near-black ground. Inside it, a
muted, looping, autoplaying placeholder film covers the whole layer with
object-fit cover, centred, at eighty percent opacity, ignoring pointer events
and promoted to its own composited layer. The film cross-fades between project
reels: each change animates the layer opacity over six hundred milliseconds
with an ease-in-out curve, and in testing this cross-fade fired five times
during load and pointer movement as different project previews took over the
background. Hovering or focusing a project card in the bottom strip swaps the
background film to that project preview, again with the six-hundred-
millisecond ease-in-out fade, and moving away returns to the default reel.
Provide three placeholder renditions of each preview, a large one for desktop,
a medium one for tablet widths, and a small one for phones, chosen by viewport
width so a phone never downloads the desktop file. Poster frames are labelled
placeholder stills in the deep teal and pale rose tints. Under reduced motion
the film is paused on its poster and background swaps become instant cuts.

## §5 Central composition

The central block is absolutely positioned with its top at half the viewport
height minus forty-five design pixels, translated up by half its own height,
full width, with horizontal padding of twenty design pixels. It is a twelve-
column grid with twelve-pixel column gaps. On small screens it becomes a
four-column grid with twelve-pixel side padding and its top moves to half the
viewport plus five design pixels.

The first row holds a small brand label in the editorial serif at sixteen
design pixels on a twenty-pixel line, with four pixels of vertical padding per
line and a forty-pixel bottom margin. The second row, spanning columns two to
twelve, holds the oversized wordmark: a centred flex column whose vector
placeholder is full width up to a maximum of one thousand and eighty-eight
design pixels, with five pixels of vertical padding and an eight-pixel bottom
margin. On small screens the wordmark spans all four columns, caps at three
hundred and twenty-eight design pixels wide, and loses its vertical padding.
The wordmark is the page heading for assistive technology, with visually
hidden text naming the company, since the visible mark is artwork.

Below the wordmark, two elements share the third row. The company description
sits centred in columns five to nine, editorial serif, twenty design pixels,
weight two hundred, and reads: "Rookline Pictures is an award-winning
production company that creates high-impact content that is impossible to
ignore." On small screens it moves to the fourth row, spans all columns, drops
to sixteen design pixels, gains ten pixels of side padding, and takes twenty
pixels of top margin and forty of bottom margin. The values row spans columns
two to twelve in the same row band, uppercase grotesque at fourteen design
pixels, with an inner flex row capped at one thousand and eighty-eight design
pixels that spreads four values edge to edge with forty-two pixels of right
padding: "Live action", "Animation", "Post production", and "Sound". On small
screens the values row spans all columns at twelve design pixels with twelve
pixels of right padding.

The bracketed slogan sits in the fourth row, centred, in the hand-drawn face
at fourteen design pixels, reading "[Craft Always Wins]", with twenty pixels
of top margin on desktop and none on small screens. Optional side labels may
sit at the vertical centre, twenty design pixels from the left and right
edges, translated up by half their height, in the same hand-drawn face; on
small screens they become static rows in the grid flow. A cities row may sit
in the fourth row band as a centred flex row with twelve-pixel gaps and four
pixels of vertical padding, naming two fictional studio cities, "Port Sable"
and "Lake Verano", separated by a small diamond mark. The brand label, the
description, the values row, and the slogan all start in a fade-and-blur
reveal state, fully transparent and blurred, and settle to full opacity with
zero blur once the wipe has left; the resting state defined in the stylesheet
is opacity one and blur zero, so content is never hidden if the reveal script
fails.

At the very bottom, above the project strip, a footer line is centred with an
eight-pixel gap, twenty-three design pixels from the bottom edge, aligned to
the baseline. Its first item is a small capitalised hand-drawn label and its
last item is an editorial-serif line at sixteen design pixels. The year mark,
reading as the current year followed by a copyright sign, sits in this zone in
monospace. Keep this line quiet: it is a signature, not a call to action.

## §6 Project strip

The project strip is absolutely positioned sixty-three design pixels from the
bottom of the viewport, fifty-eight on small screens, full width, overflow
hidden, with touch action disabled so dragging it never scrolls the page. A
one-pixel dashed rule runs across its top: a repeating linear gradient of
off-white for the first half of each eight-pixel tile and transparent for the
second half, sized eight pixels by one pixel, repeated horizontally along the
bottom of its box, at sixty percent opacity.

Inside, slides sit in a non-wrapping inline flex row that can be dragged
horizontally with pointer capture. A hidden ghost copy of the slide set is
absolutely positioned at the top left, fully transparent and visibility
hidden, used only to measure the loop width. The visible set contains the ten
projects twice in sequence, twenty cards in total, so the strip can loop
seamlessly: when the scroll offset passes one full set width, it wraps by
exactly that width with no visible jump. The strip drifts slowly on its own
when idle, pauses while dragged or while a card is hovered or focused, and
resumes after a short idle delay. Each slide shrinks never, ignores pointer
events at the slide level, and re-enables them on its inner anchor, and text
selection is disabled across the strip. While dragging, anchors are prevented
from activating so a drag never becomes a click.

Each card is two hundred and ninety-eight design pixels wide, two hundred and
fifty-eight on small screens, full height of the strip, with padding of eight
pixels top and bottom and twelve on the right. Inside, a flex row with a
twelve-pixel gap holds the thumbnail and the text block, and all children
ignore pointer events so the anchor receives the whole interaction. The
thumbnail is sixty design pixels tall, sixteen-by-nine aspect ratio, background
image centred and covering, promoted to its own layer, and labelled as a
placeholder frame. The text block is a full-width flex column with four pixels
of top padding and a four-pixel gap, uppercase. The title is grotesque bold at
sixteen design pixels on a fourteen-pixel line, clamped to one line with an
ellipsis. The subtitle is editorial serif light at sixteen on sixteen, clamped
to two lines. An animated line overlay may sit above the card, offset thirty
design pixels from the left, full width and height, drawing on hover.

The ten fictional projects, in order, are: "Northwind Rail" with subtitle
"All Aboard"; "Velvet Cartel" with subtitle "Ten Years of Colour"; "Harbour
Lights" with subtitle "The Long Table"; "Paperplane Bank" with subtitle "Side
Hustles, Sorted"; "Copperline Mobile" with subtitle "We Are the Signal";
"Fieldstone Trust" with subtitle "A Bold Invitation"; "Alder Motors" with
subtitle "Let Us Make a Difference"; "Summit Outerwear" with subtitle "Happy
Campers"; "Kite Electric" with subtitle "Lightning Bugs"; and "The Marble
Foxes" with subtitle "Live at the Glasshouse". Each card links to a fragment
named for its project, and hovering or focusing a card swaps the hero
background to that project preview as described in the hero section.

## §7 Custom cursor

A custom cursor replaces the native pointer on fine-pointer devices. It is a
small circle that follows the pointer with a slight lag, scaling up over
interactive elements, with a text label inside it that appears over project
cards, reading "View" in uppercase at a small size. In testing, the circle
animated over two hundred milliseconds with an ease-out curve when entering an
interactive zone, over one hundred milliseconds ease-out when settling, and
the label animated over one hundred milliseconds ease-out as it appeared and
disappeared. The cursor must never trap clicks: it ignores pointer events
entirely. On touch devices and under reduced motion it is not rendered, and
the native cursor remains available everywhere as a fallback if the script
fails.

## §8A Motion Table

Each row names the trigger, the element and property, the from and to states,
the duration, delay, and stagger in milliseconds, the easing, the scroll
behaviour, the library used plus a free alternative, and the reduced-motion
fallback. The source label records how the value was established: CDP rendered
means the value was observed in a live browser capture of the reference
behaviour, CSS-measured means the value was read from the stylesheet, and
JS-literal means the value was read from script constants. Where sources
disagree, CDP rendered wins over CSS-measured, which wins over JS-literal.

| # | Trigger | Element / property | From → To | Duration / delay / stagger (ms) | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Opening wipe panel, clip path and transform | Full red cover → clipped away upward | 1150 / 0 / none | cubic-bezier(0.77, 0, 0.175, 1) | Page is viewport-locked; no scroll | Motion library WAAPI; free alternative is the Web Animations API directly | Skip the wipe; show hero immediately | CDP rendered |
| 2 | Page load | Wipe companion panel, transform | Resting → offset exit | 935 / 500 / none | cubic-bezier(0.77, 0, 0.175, 1) | None | Motion library WAAPI; free alternative is WAAPI | Skipped with the wipe | CDP rendered |
| 3 | Page load | Wipe frame sequence, opacity per frame | Visible → hidden at five point eight eight percent of loop | 1700 loop / 0 / seventeen frames stepped | steps(1) | None | CSS keyframes; free alternative is a stepped sprite with WAAPI | Static first frame, then removed | CSS-measured |
| 4 | Load, card hover, card focus | Hero background layer, opacity | Previous reel → next reel cross-fade | 600 / 0 / none | ease-in-out | None; background is fixed | Motion library WAAPI; free alternative is WAAPI opacity keyframes | Instant cut, film paused on poster | CDP rendered |
| 5 | Page load | Header wrapper, opacity and translate | Hidden and offset → resting | 300 / 0 / none | cubic-bezier(0.25, 0.1, 0.35, 1) | Fixed header; no scroll response | Motion library WAAPI; free alternative is WAAPI | Appears instantly | CDP rendered |
| 6 | Background brightness change | Header, colour | Dark text → light text or reverse | 600 / 0 / none | ease | None | CSS transition; free alternative is the same CSS transition | Instant colour change | CSS-measured |
| 7 | Pointer enters interactive zone | Cursor circle, scale | Resting size → enlarged | 200 / 0 / none | ease-out | Follows pointer; no scroll tie | Motion library WAAPI; free alternative is WAAPI | Cursor not rendered | CDP rendered |
| 8 | Pointer settles or leaves zone | Cursor circle, scale | Enlarged → resting | 100 / 0 / none | ease-out | Follows pointer | Motion library WAAPI; free alternative is WAAPI | Cursor not rendered | CDP rendered |
| 9 | Pointer over project card | Cursor label, opacity and scale | Hidden → "View" visible | 100 / 0 / none | ease-out | Follows pointer | Motion library WAAPI; free alternative is WAAPI | Label not rendered; card keeps focus outline | CDP rendered |
| 10 | Page load after wipe | Brand label, description, values, slogan; opacity and blur filter | Transparent and blurred → opacity one, blur zero | 600 / staggered by element / 50 per element | ease-in-out | None | Motion library WAAPI; free alternative is WAAPI with filter keyframes | Visible immediately, no blur | JS-literal |
| 11 | Idle | Project strip, horizontal translate | Continuous slow drift → seamless wrap at one set width | Continuous / resumes after 1200 idle / none | linear | Draggable horizontally; page itself does not scroll | Custom requestAnimationFrame loop; free alternative is a CSS marquee animation | Strip static; cards reachable by keyboard | JS-literal |
| 12 | Drag on strip | Project strip, horizontal translate | Follows pointer with momentum → eased settle | Pointer-bound / 0 / none | ease-out on release | Horizontal only; touch action disabled | Custom pointer handling; free alternative is native overflow scrolling with snap | Drag still works; no momentum | JS-literal |
| 13 | Hover or focus on menu button and cards | Animated line, stroke draw | Undrawn → drawn across | 300 / 0 / none | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition on background position or stroke offset; free alternative is the same CSS | Line appears instantly | CSS-measured |
| 14 | Accordion or expandable row toggle | Expandable panel, max-height | Collapsed → expanded | 300 / 0 / none | cubic-bezier(0.165, 0.84, 0.44, 1) | None | CSS transition; free alternative is the same CSS | Instant expand | CSS-measured |
| 15 | Hover on thumbnail or icon | Thumbnail, transform | Resting → slight scale or shift | 300 / 0 / none | ease | None | CSS transition; free alternative is the same CSS | No transform | CSS-measured |
| 16 | Menu open and close | Menu overlay, opacity and clip | Hidden → visible, and reverse | 450 / 0 / items stagger 35 | ease-out | Overlay fixed; page locked behind | Motion library WAAPI; free alternative is WAAPI | Instant show and hide | JS-literal |
| 17 | Route or overlay change | Transition root, opacity | Visible → covered → revealed | 650 to 935 / 0 / none | cubic-bezier(0.77, 0, 0.175, 1) | None | Motion library WAAPI; free alternative is WAAPI | Instant swap | JS-literal |

Two measured details deserve emphasis. First, the header colour transition
and the hero cross-fade share the six-hundred-millisecond family, which is
what makes the page feel calm: nothing in the interface, apart from the
cursor, moves faster than three hundred milliseconds. Second, the cursor is
the only element allowed one-hundred-millisecond responses, because it must
feel attached to the hand; everything else eases over three hundred
milliseconds or more. Stagger values in script constants include a
thirty-five-millisecond child stagger for menu items, a fifty-millisecond
stagger delay for reveal groups, and a twenty-millisecond fine stagger for
character-level splits where they are used. A three-hundred-and-fifty-
millisecond default duration and a six-hundred-millisecond hero duration
appear as script defaults, with a nine-hundred-and-thirty-five-millisecond
long duration reserved for full-screen wipes.

## Responsive

At or below twelve hundred pixels wide, the root font size switches to one
eight-hundredth of the viewport width, so the whole composition scales down
proportionally rather than reflowing. At or below one thousand and twenty-four
pixels, secondary side elements begin to hide. At or below seven hundred and
sixty-seven pixels, the central grid tightens. At or below four hundred and
eighty pixels, the root font size switches to one three-hundred-and-seventy-
fifth of the viewport width, the central grid becomes four columns with twelve-
pixel side padding, the wordmark caps at three hundred and twenty-eight design
pixels, the description drops to sixteen design pixels and moves below the
values row, the header padding tightens to eighteen by twelve, project cards
narrow to two hundred and fifty-eight design pixels, the strip sits fifty-
eight design pixels from the bottom, and the wipe frames scale to four hundred
percent. The strip remains draggable by touch with touch action disabled on
the strip itself, while the page behind it never scrolls. On a three-hundred-
and-ninety-pixel-wide phone there must be no horizontal overflow: the strip is
clipped by its overflow-hidden container, the wordmark fits its column span,
and the header button stays inside the padding. Hover-only behaviours, the
custom cursor and the background swap on hover, are disabled on coarse
pointers; tapping a card follows its link, and the background keeps the
default reel.

## What does not exist

There is no pricing, no rate card, and no budget figure anywhere. There is no
contact form, no newsletter form on the home page itself, no map, and no
address block. There are no testimonials, no client logo wall beyond the
project card titles, no awards list, and no statistics counters. There is no
blog, news grid, or article card on the home page, even though the menu names
a news destination. There is no search field, no language switcher in the
visible header beyond a possible small text toggle, no theme toggle, and no
cookie banner. There is no scrollable content below the fold: the page is one
viewport tall, and anything that looks like a footer is the quiet signature
line described above. There are no real client names, no real director names,
no real city names, and no real campaign titles; the ten projects, four
values, two cities, and the slogan are the complete fictional inventory.

## Build

Build with semantic HTML, modern CSS, and a small amount of JavaScript, or
with a component framework if preferred; the specification is framework
agnostic. Structure the page as a header, a main region containing the
background layer, the central grid, and the project strip, and the signature
line. Define the palette as custom properties on the root: near-black, white,
off-white, warm grey, signal red, deep teal, and pale rose, using the exact
hex values from the palette section. Implement the fluid root font size with
the three viewport-width formulas and the two breakpoints at twelve hundred
and four hundred and eighty pixels. Use CSS grid for the central composition
with the column spans given, flexbox for the header, values row, and cards,
and absolute positioning for the background, strip, and signature line.

For motion, prefer the Web Animations API or a small motion library that
compiles down to it; a free alternative for every library behaviour is named
in the motion table. Implement the wipe as a fixed red panel with a stepped
frame sequence and a clip-path exit, the hero cross-fade as an opacity
animation on the background layer, the reveal as opacity and blur keyframes,
and the cursor as a pointer-following element animated with WAAPI scale and
label opacity. Implement the strip as a duplicated slide set with a measured
loop width, a requestAnimationFrame drift, pointer-capture dragging with
momentum, and click suppression after a drag. Serve placeholder media in three
sizes and pick by viewport width. Contact details, where shown in the menu
overlay, use the reserved example domain in the middle of a sentence, for
example writing to the studio at hello@rooklinepictures.example for new
business enquiries, and social links point at placeholder profiles on the same
reserved domain.

## Verify

Check the finished page against this list before calling it done. The opening
wipe is red, steps through its frames, leaves over eleven hundred and fifty
milliseconds on the specified curve, and never blocks the page afterwards. The
hero film covers the viewport at eighty percent opacity and cross-fades over
six hundred milliseconds ease-in-out when a project card is hovered or focused.
The header is fixed, ignores pointer events except on its children, and its
colour transitions over six hundred milliseconds. The central grid matches the
column spans, the wordmark caps at one thousand and eighty-eight design
pixels, and the description, values, and slogan read exactly as specified. The
strip shows twenty cards, loops without a jump, drifts when idle, drags with
momentum, and never triggers a card link after a drag. The cursor enlarges
over two hundred milliseconds, settles over one hundred, and shows its label
over cards. At four hundred and eighty pixels and below, the layout matches
the small-screen rules with no horizontal overflow at three hundred and ninety
pixels wide. With reduced motion enabled, the wipe, drift, film, blur, and
cursor are all disabled and every word remains readable. With JavaScript
disabled, the full composition is visible and no red panel covers it. Finally,
search the built files for any real company, person, place, or campaign name,
for any money symbol or currency code, and for any placeholder address that
ends a sentence; all three searches must return nothing.
