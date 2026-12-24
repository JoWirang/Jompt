---
title: Kindred Static — Artist and Talent Services
sourceUrl: https://www.friendsofthenew.com/
siteType: Music, Film & Entertainment
author: agot
tags: music-roster, artist-grid, dot-grid, marquee-name, playlist-player
---

# Kindred Static — Artist and Talent Services

## Role

You are a senior front-end engineer building a single-page roster site for
Kindred Static, a fictional artist and talent services company that represents
a small roster of recording artists. You work from this specification alone.
Every artist name, release title, company name, and line of copy in this
document is invented for the build, and you must keep it that way: do not
substitute real performers, real labels, real streaming services, or real
venues anywhere in the finished site. Portraits are supplied by you as clearly
labelled placeholder artwork, never as photographs of real people.

## Goal

Build a quiet, gallery-like home page on a warm off-white ground. A fixed
header carries three section links and, on a second row, a comma-separated
list of the six roster artists. Behind the content, a full-page grid of tiny
black dots marks out the column structure like graph paper. The main area is
an irregular mosaic of artist portrait tiles in several sizes and proportions,
greyscale and multiply-blended at rest, returning to colour on hover. Along
the bottom, a huge serif wordmark for the company fills the width; when the
pointer rests on an artist name or tile, the wordmark is replaced by that
artist name set at the same enormous size, scrolling sideways as a marquee if
it is too wide to fit. A footer strip carries a one-line description of the
company, a newsletter link, and four social links. A small playlist player can
open in the top-right corner. The mood is editorial and restrained: one
background colour, black type, hairline rules, and a single blinking hover
effect as the signature interaction.

## Rules

1. One page only. Section links, artist names, tiles, and footer links are
   presentational anchors that point at in-page fragments or at placeholder
   addresses on the reserved example domain, written mid-sentence or
   mid-attribute so that no address ever ends a sentence.
2. No real artist, label, company, platform, or place name may appear in text,
   alt text, file names, class names, comments, or metadata. Use only the
   fictional names given in this specification.
3. Every portrait is a labelled placeholder: a generated abstract composition
   or duotone shape study with alt text such as "Placeholder portrait for
   Maren Vale", never a photograph of a person.
4. Prices, fees, and ticket costs never appear. If a number is needed, write
   it as a count, a year, or a measurement, never as money.
5. Motion must respect a reduced-motion preference: the blinking hover effect
   and the marquee stop, fades become instant, and every name remains fully
   readable without scrolling sideways.
6. The page must remain readable with JavaScript disabled: the loader overlay
   must not trap content, the wordmark must show, and all six artists must be
   listed in the header.
7. Keyboard focus must be visible on every link and tile, and focusing an
   artist name must trigger the same giant-name display as hovering it.
8. Do not add sections that are not specified here: no tour-date table, no
   merchandise shop, no biography text blocks, no press quotes, and no cookie
   banner.

# Replica Specification

## §1 Palette and type

The palette is almost monochrome. The ground is a warm off-white `#f4f4ef`,
used for the page background, the loader, the playlist panel, and the fade
gradient above the footer wordmark. Type and dots are black `#000000`. White
`#ffffff` appears only as the text colour of a text selection, which inverts
to white on a near-black selection background, and inside placeholder artwork.
A mid grey `#bbb` is the pressed-state colour for links on touch devices, and
a darker grey `#949494` appears in secondary player chrome. Hairlines are
black at full strength, one pixel wide. There is no accent colour in the
interface at all; colour enters only through the portrait placeholders when a
tile is hovered and its greyscale filter lifts. Keep it that way: any button,
badge, or highlight that needs emphasis uses inversion, weight, or the
blinking effect, never a new hue.

Two type families carry the design. The interface sans is a neutral grotesque
used for the header, footer, menu, and player, with Helvetica and Arial as
fallbacks; a free grotesque substitute from a public font library is
acceptable. The display serif is a high-contrast old-style serif used only for
the giant wordmark and artist names, with Times as the fallback; a free
old-style serif substitute is acceptable. The root font size is ten pixels, so
one rem equals ten pixels, and the body text size is also ten pixels with a
line height of one point four, which makes the header and footer text small
and precise against the enormous display type. On very wide screens the body
size steps up: eleven pixels between fourteen hundred and forty-one and
sixteen hundred and eighty pixels wide, twelve pixels between sixteen hundred
and eighty-one and nineteen hundred and twenty, and fourteen pixels above
nineteen hundred and twenty. At or below five hundred pixels wide the root
size drops to eight pixels while the body size rises to twelve pixels, so
small text stays legible on phones. The giant display name is sized in
viewport width: fourteen point six six six percent of the viewport width, with
a line height of nought point seven two and letter spacing of minus three
hundredths of an em, never wrapping. At or below eight hundred and twelve
pixels it is fourteen point one percent of the viewport width. Discretionary
ligatures are enabled, text is antialiased, scrollbars are hidden in every
engine, and the tap highlight is transparent.

The layout grid is column-based and changes with width. A custom property sets
the column count: twelve by default, sixteen above nineteen hundred and
twenty pixels, fourteen between sixteen hundred and eighty-one and nineteen
hundred and twenty, ten at or below one thousand and twenty-five, eight at or
below eight hundred and twelve, six at or below seven hundred and sixty-eight,
and four at or below five hundred. A companion property is always the column
count plus one, used for the dot grid so dots land on every column boundary.
One column unit is the viewport width minus four rem, divided by the column
count; nearly every tile size and offset in this document is expressed in
those units.

## §2 Loader and opening sequence

A loader panel covers the page on arrival: fixed, full viewport width, full
height, off-white `#f4f4ef`, stacked above the content but below the footer
wordmark once the sequence begins. The opening sequence is choreographed in
stages and must be implemented with the same timings. First, the footer is
hidden and given a transition class, and the header links and navigation are
given a hidden class that sets their opacity to zero. After a fifteen-hundred-
millisecond delay, the loader stacking order is set so the footer can rise
above it, and the footer fades in over five hundred milliseconds. One thousand
milliseconds later the footer fill becomes black, its height becomes one
hundred percent, and its opacity is pinned at one, with the fill and height
changes transitioning over one thousand milliseconds. After a further five
hundred milliseconds the transition class is removed, and the header items are
revealed one at a time on a one-hundred-and-fifty-millisecond interval, each
item fading from transparent to opaque over five hundred milliseconds with a
linear curve as its hidden class is removed. When the last header item is
visible, a one-thousand-millisecond pause follows, the loader fades out over
five hundred milliseconds and is removed from display, the navigation is
revealed, and the page leaves its animated state. On narrow screens of five
hundred pixels or below, and on touch devices, the sequence is shortened: the
animated state is removed immediately and the loader fades out after five
hundred milliseconds. A mobile intro wordmark may show on small touch screens
and fade out after two thousand milliseconds. Under reduced motion, or with
JavaScript disabled, none of this runs and the finished page is simply
present. In live testing this sequence produced a clear signature: header
opacity transitions of five hundred milliseconds linear, a footer fill and
height transition of one thousand milliseconds, and a background-colour
transition of one thousand milliseconds, all before any pointer interaction.

## §3 Header and artist index

The header is fixed to the top of the viewport, full width, with padding of
two rem minus nought point seven em at the top, two rem on each side, and five
rem at the bottom, laid out as a grid over the column structure. It ignores
pointer events as a whole; its links receive them individually. The first row
holds three section links in order: Artists, Releases, and About. Artists is
the current section and carries an active state. Each section link has one rem
of left padding and a marker made of two concentric circles at its left edge,
vertically centred: an outer ring ten pixels across with a one-pixel border,
and an inner dot two pixels across. The active link shows the ring filled in
the manner of a radio button. On hover, on desktop, the ring border thickens
to four pixels and fills with the off-white ground colour, and the inner dot
border also becomes off-white, so the marker reads as a punched hole. On touch
devices the same treatment applies to the pressed state, and pressed links
turn grey `#bbb`.

The second row of the header is the artist index: a navigation element one rem
padded on the left, spanning the full grid width, containing the six artist
names as inline links separated by commas and spaces, reading "Maren Vale,
Juno Hart, North Fielding, Theo Lark, Nora Wren, Edda Vale" with a comma after
each name except the last. These links are the primary hover targets for the
giant-name display. On desktop, hovering any link that is not a static section
link and not a button starts the signature blinking animation: opacity holds
at one for the first forty-nine percent of a five-hundred-millisecond cycle,
drops to zero at fifty percent, and stays at zero until the cycle repeats,
linear and infinite, so the hovered name strobes like a faulty neon sign. In
live testing, hovering the six artist names and then the footer links produced
twelve blinker animation starts, each five hundred milliseconds, linear,
infinite. The blink must stop the instant the pointer leaves, and it must
never run under reduced motion or on touch devices, where the pressed grey
state is used instead.

A separate menu control exists for small screens. It is a grid row containing
the word "Menu" in uppercase with a two-pixel dot before it, plus a row of
two-pixel dots marking the columns. Activating it toggles the word to "Close",
marks the menu, header, and content as active, and locks the content against
touch scrolling while open. When the menu is active its background clears, its
dots fade to transparent, the control moves to the fourth column aligned to
the end, the header becomes a grid again, and the footer shows the wordmark
rather than any artist name. Resizing the window while the menu is open closes
it and restores the word "Menu". On desktop widths the menu control is hidden
and the header is always visible; at or below the small breakpoint the header
is hidden until the menu opens it, and the header dots and navigation are
hidden with it.

## §4 Dot grid

Behind the tiles, a dot grid covers the whole page: absolutely positioned at
the top left, full viewport width, full height, with top padding of one column
unit plus two rem and two rem on the other sides, laid out as a grid whose
columns repeat the column count plus one times at one column unit each, with
rows of one column unit, scrolling internally if needed, stacked below the
tiles and header, and ignoring pointer events. Each cell contains a single
two-pixel black dot with fully rounded corners, offset by minus one pixel up
and left so it sits exactly on the grid intersection. The header and menu
carry their own short rows of the same two-pixel dots, aligned to the same
columns, with the last few dots hidden at narrower widths so the row never
overflows: the last two hide at one breakpoint, then the last four, six,
eight, and ten as width decreases. The dots are decoration for assistive
technology and must be hidden from it. Their purpose is rhythm: every tile
edge, header link, and footer column should feel snapped to the same invisible
graph paper.

## §5 Artist tile mosaic

The main area is a grid over the column structure holding six artist tiles,
one per artist, each tile containing two stacked placeholder portraits, a
primary and a secondary, so the mosaic feels dense even though the roster is
small. In the reference composition there are twelve portrait images across
the six tiles. Tiles come in size classes. A standard tile spans two columns
with a height of two column units. A small tile is half the width of its span
with a height of one column unit; a small horizontal tile is three quarters
width, and a small vertical tile is one and a half column units tall. A
standard horizontal tile that is neither small nor square is one and a half
column units tall, and a standard vertical tile is three quarters width. A big
tile spans three columns: big square is three column units tall, big
horizontal is two column units tall with one column unit of bottom margin, and
big vertical is two thirds width and three column units tall. Every tile is
pushed to the right of its grid area with an automatic left margin, which
creates the staggered, off-centre rhythm. The six tiles in order use these
classes: small square horizontal, square vertical, small square horizontal,
square square, small square vertical, and big vertical, followed by the
remaining small and square variations for the second portrait in each tile, so
no two neighbouring tiles share the same proportion.

Each portrait fills its tile width and inherits the tile height, with
object-fit cover, block display, and user selection disabled. Images carry a
filter transition of three hundred milliseconds ease-out. At rest on desktop,
a tile that is not hovered is greyscale at full strength and multiply-blended
into the off-white ground, so the mosaic reads as a printed contact sheet. On
hover, the filter lifts and the placeholder artwork shows its colour. On touch
devices the same greyscale treatment applies to tiles that are not pressed.
Lazy loading is part of the design: portraits start with a ten-pixel blur
filter, and when a portrait approaches the viewport an intersection observer
waits two hundred milliseconds, swaps in the full-size placeholder source, and
removes the lazy class, so the blur resolves through the same three-hundred-
millisecond filter transition. In live testing, twelve image filter
transitions of three hundred milliseconds ease-out were recorded as the tiles
resolved. Each tile is a link to that artist fragment, carries the artist name
as its hover data, and focusing it triggers the giant-name display exactly as
hovering the header name does. Alt text names the placeholder and the artist,
for example "Placeholder portrait for Juno Hart".

## §6 Giant name and footer

The footer is the visual anchor. Its wordmark is a full-width vector
placeholder with one point five rem of side padding, two rem on wider screens,
sitting above a footer strip. The giant name element is a heading, full
viewport width, in the display serif at fourteen point six six six percent of
the viewport width, line height nought point seven two, letter spacing minus
three hundredths of an em, no wrapping, user selection disabled, and hidden by
default on this page. Its first span is indented by one point five rem, two
rem on small screens.

When the pointer rests on an artist name in the header or on an artist tile,
three things happen together: the footer wordmark hides, the giant heading
shows with that artist name as its text, and the footer strip stays in place.
If the name at full size is wider than the window, the heading becomes a
marquee: it switches to a two-column grid, the name is duplicated into a
second span, each span gets nought point four character widths of right
padding, and both spans animate sideways from no offset to minus one hundred
percent of their width over twenty seconds, linear, infinite, so the name
scrolls seamlessly. When the pointer leaves, the wordmark returns, the heading
hides, its text clears, and the duplicate span is removed. On small touch
screens the same display is driven by scrolling instead of hovering: an
intersection observer with a root margin of minus fifty percent top and bottom
watches the tiles, and whichever artist crosses the vertical centre of the
screen lends their name to the giant heading, with the marquee applied when
the name overflows. Near the bottom of the page on those screens, the wordmark
returns and the heading clears.

Below the wordmark, the footer strip is a grid over the column structure with
two rem of side padding. A paragraph spanning six columns reads "Kindred
Static, artist and talent services by Northlight Collective", naming the
fictional parent company. A link column spanning three columns holds the
newsletter link. A social column spanning three columns holds four links in a
three-column inner grid: "Tape Deck", "Photo Stream", "Video Channel", and
"Sound Board", each pointing at a placeholder profile on the reserved example
domain. At narrower widths the paragraph span grows to eight, then seven, then
five columns, and the link columns shrink accordingly. On phones the footer
becomes a sticky block: the wordmark or giant name sticks to the bottom of the
viewport with generous top padding of a quarter of the viewport width plus one
rem, over a gradient that fades from transparent at thirty percent to the
off-white ground at ninety percent, and the strip below it becomes a single
column with two-rem gaps on the solid ground colour. In landscape phones the
menu, header, and giant heading hide and only the fixed footer wordmark shows,
as a polite request to rotate the device. The newsletter link, where an
address is shown, uses the reserved example domain in the middle of a
sentence, for example writing to roster@kindredstatic.example for booking
enquiries about the roster.

## §7 Playlist player

A playlist player can open from the footer or header on desktop. Its wrapper
is fixed two rem from the top and right edges, hidden by default, stacked
above the content, with user selection disabled. The panel is two column units
wide, three at narrower widths, with a minimum height of one column unit, a
maximum height of two column units, a one-pixel black border, and the off-
white ground. Inside, a scrolling track list holds rows with one rem of side
padding, each row a single-line, non-wrapping, overflow-hidden line of track
title and artist, with a pointer cursor. Hovering a track row, the close
control, or the track close label starts the same five-hundred-millisecond
linear infinite blinker used in the header. The active track row ignores
pointer events, its title span gains two rem of right padding, and if the
title overflows it marquees over ten seconds linear infinite, pausing when
the player is paused. A close label sits at the top right of the active row
over a leftward fade gradient from the ground colour. Below the list, a
controls bar with a top hairline holds a play toggle, a progress track, and a
time readout in a five-character, flexible, five-character grid with one rem
gaps and padding. The progress input is a one-pixel bordered track with a
one-pixel black thumb, sixteen pixels tall in effect, with a grab cursor that
becomes grabbing while dragged. Control buttons are uppercase with a line
height of one. Track titles are fictional, for example "Glass Orchard" by
Maren Vale and "Static Bloom" by Juno Hart, and the audio itself is a silent
or generated placeholder tone; no real recording is embedded. On touch devices
the playlist is removed entirely.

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
| 1 | Page load, desktop | Footer, opacity fade in | Hidden → visible | 500 / 1500 / none | swing | None; footer fixed in composition | jQuery fade; free alternative is WAAPI opacity keyframes | Footer present immediately | JS-literal |
| 2 | Opening sequence | Footer, fill and height | Inherited fill and auto height → black fill, full height | 1000 / about 3000 / none | ease | None | CSS transition via class change; free alternative is the same CSS | Final state applied instantly | CDP rendered |
| 3 | Opening sequence | Header links and navigation, opacity | Hidden at opacity zero → opaque, one item at a time | 500 each / about 3500 / 150 interval | linear | None | Script interval removing a class; free alternative is WAAPI with per-item delay | All items visible immediately | CDP rendered |
| 4 | Opening sequence end | Loader, opacity fade out | Covering → transparent, then display none | 500 / 1000 after last header item / none | swing | None | jQuery fade; free alternative is WAAPI | Loader absent | JS-literal |
| 5 | Page load, small or touch | Loader, opacity fade out | Covering → transparent | 400 default / 500 / none | swing | None | jQuery fade; free alternative is WAAPI | Loader absent | JS-literal |
| 6 | Hover on non-static link, desktop | Link, opacity blink | Opaque for forty-nine percent, transparent from fifty percent, repeating | 500 cycle / 0 / none, infinite | linear | None | CSS keyframes; free alternative is the same CSS keyframes | No blink; link stays opaque with underline | CDP rendered |
| 7 | Hover on menu dots, playlist rows, close controls | Dots and labels, opacity blink | Same blink cycle as links | 500 cycle / 0 / none, infinite | linear | None | CSS keyframes; free alternative is the same CSS | No blink | CSS-measured |
| 8 | Portrait enters viewport | Portrait image, filter blur | Blur ten pixels → blur zero, source swapped at two hundred milliseconds | 300 / 200 / per image | ease-out | Intersection observer as the page scrolls | CSS filter transition; free alternative is the same CSS | No blur at any point | CDP rendered |
| 9 | Hover or focus on tile | Tile portrait, filter and blend | Greyscale full, multiply blend → colour, normal blend | 300 / 0 / none | ease-out | None | CSS filter transition; free alternative is the same CSS | Colour shown without transition | CSS-measured |
| 10 | Hover on artist name or tile | Giant heading, display and text | Wordmark shown → artist name shown at display size | Instant swap / 0 / none | none | None on desktop; centre-crossing observer on small touch screens | Script class and text swap; free alternative is the same script | Name shown statically, scaled to fit | JS-literal |
| 11 | Artist name wider than window | Giant heading spans, horizontal translate | No offset → minus one hundred percent, duplicated span follows | 20000 loop / 0 / two spans | linear | Sideways only; page scroll unaffected | CSS keyframes; free alternative is the same CSS | No marquee; name wraps or shrinks to fit | CSS-measured |
| 12 | Active track title overflows | Playlist track span, horizontal translate | No offset → minus one hundred percent | 10000 loop / 0 / none, pauses when player paused | linear | Inside panel only | CSS keyframes; free alternative is the same CSS | Title truncated with ellipsis | CSS-measured |
| 13 | Menu toggle, small screens | Menu dots, opacity; control position | Dots opaque → transparent; control moves to fourth column | Instant class change / 0 / none | none | Content locked against touch scroll while open | Script class toggle; free alternative is the same script | Instant, same end state | JS-literal |
| 14 | Read more toggle, where present | Extra content panel, height slide | Collapsed → expanded, and reverse on close | Medium speed, about 400 / 0 / none | easeInOutQuint | Page scroll position preserved | jQuery slide with easing plugin; free alternative is WAAPI height keyframes | Instant expand and collapse | JS-literal |
| 15 | Slide change on about-style panels, where present | Panel wrap, top offset | Current slide → next slide at minus one hundred percent top | Slow speed, about 600 / 0 / none | easeInOutQuint | Wheel, arrow keys, or swipe; page scroll captured | jQuery animate with easing plugin; free alternative is WAAPI transform keyframes | Instant slide swap | JS-literal |
| 16 | Player controls appear | Player control bar, opacity | Transparent → opaque | 300 / 0 / none | ease-out | None | CSS transition; free alternative is the same CSS | Instant | CSS-measured |
| 17 | Video overlay border state | Overlay frame, opacity and left border colour | Resting → hover state | 200 opacity, 300 border / 0 / none | ease-out | None | CSS transition; free alternative is the same CSS | Instant | CSS-measured |

Two measured details deserve emphasis. First, the blink is the only fast,
repeating motion in the interface, and it is deliberately harsh: a hard cut at
the midpoint of a five-hundred-millisecond cycle with no fade, which is why it
must be disabled under reduced motion and never applied to large areas.
Second, everything else is slow or instant. Fades run five hundred to one
thousand milliseconds, the marquee takes a full twenty seconds to cross, and
the giant-name swap itself has no transition at all, so the name simply
replaces the wordmark. Script constants behind the table include the
fifteen-hundred-millisecond opening delay, the one-hundred-and-fifty-
millisecond header reveal interval, the two-hundred-millisecond lazy-image
delay, and fast fades of about two hundred milliseconds inside the player.

## Responsive

Above nineteen hundred and twenty pixels the grid has sixteen columns and the
body text is fourteen pixels. Between sixteen hundred and eighty-one and
nineteen hundred and twenty there are fourteen columns and twelve-pixel body
text. Between fourteen hundred and forty-one and sixteen hundred and eighty
the body text is eleven pixels on twelve columns. At or below one thousand
and twenty-five pixels the grid drops to ten columns and the playlist panel
widens to three column units. At or below eight hundred and twelve pixels there
are eight columns, the giant name is fourteen point one percent of the
viewport width with a two-rem first-span indent, and tiles grow: a standard
tile is three column units tall spanning three columns, small tiles are two
column units tall, and horizontal and vertical proportions adjust to match. At
or below seven hundred and sixty-eight pixels there are six columns. At or
below five hundred pixels there are four columns, the root size is eight
pixels, body text is twelve pixels, the header hides behind the menu control,
tiles span the full four columns with heights of three column units or the
full content width, the footer becomes sticky with its gradient fade, and the
giant name is driven by scroll position rather than hover. The dot grid, tile
mosaic, and footer columns must stay snapped to the same column unit at every
width, and there must be no horizontal overflow at three hundred and ninety
pixels wide: the giant name is clipped by its container, the marquee spans are
the only elements allowed to exceed the width, and they are overflow-hidden.

## What does not exist

There is no biography, discography, or release list on the home page, even
though the header names a releases section. There are no tour dates, no ticket
links, and no venue names. There is no merchandise, no shop, and no price of
any kind. There are no press quotes, no follower counts, no streaming numbers,
and no social proof badges. There is no search field, no newsletter form with
input fields on the page itself, only a newsletter link, and no cookie banner.
There is no hero photograph, no video background, and no colour accent in the
interface. The roster is exactly six fictional artists, the footer names
exactly one fictional parent company, and the four social links use the
fictional platform names given above; nothing real may be substituted for any
of them.

## Build

Build with semantic HTML, modern CSS, and a small amount of JavaScript, or
with a component framework if preferred; the specification is framework
agnostic. Structure the page as a loader, a menu control, a header with section
links and the artist index, a dot grid, a main mosaic of six artist tiles, a
footer with wordmark, giant heading, and link strip, and a playlist wrapper.
Define the palette as custom properties on the root: off-white ground, black,
white, pressed grey, and secondary grey, using the exact hex values from the
palette section. Implement the column system with the column-count custom
property and its plus-one companion, switching at the breakpoints given, and
express tile sizes in column units computed from the viewport width minus
four rem. Use CSS grid for the header, dot grid, mosaic, and footer strip.

For motion, plain CSS keyframes and transitions plus a small script cover
everything; a free alternative for every library behaviour is named in the
motion table. Implement the opening sequence as timed class changes with the
stage delays given, the blink as a two-step opacity keyframe animation, the
marquee as duplicated spans translating to minus one hundred percent, the
lazy portraits with an intersection observer and a two-hundred-millisecond
delay, and the giant-name swap as a hover, focus, and scroll-observer driven
text and class change. Detect touch versus desktop once, add the corresponding
class to the root element, and gate hover effects, the playlist, and the
opening sequence on it. Placeholder portraits should be generated abstract
compositions in muted colour, labelled in alt text, in two sizes per tile so
the lazy swap has something to resolve to.

## Verify

Check the finished page against this list before calling it done. The loader
sequence runs in stages: footer fades in over five hundred milliseconds after
the fifteen-hundred-millisecond delay, header items appear one at a time on a
one-hundred-and-fifty-millisecond interval with five-hundred-millisecond
linear fades, and the loader fades out last. Hovering an artist name starts
the five-hundred-millisecond linear blink and shows that name at giant size in
place of the wordmark; a name wider than the window marquees over twenty
seconds. Tiles rest greyscale and multiply-blended, colour on hover through a
three-hundred-millisecond ease-out filter transition, and lazy portraits
resolve from a ten-pixel blur. The dot grid aligns with tile edges and header
columns at twelve, ten, eight, six, and four column widths. The footer strip
shows the company line, newsletter link, and four fictional social links. The
playlist opens in the top-right, blinks its hovered rows, and marquees an
overflowing active title over ten seconds. At five hundred pixels and below,
the menu control governs the header, the footer sticks with its gradient, and
scrolling drives the giant name, with no horizontal overflow at three hundred
and ninety pixels wide. With reduced motion enabled, the blink and marquees
stop and every name is readable at rest. With JavaScript disabled, the loader
does not trap the page and all six artists are listed. Finally, search the
built files for any real artist, label, platform, or place name, for any money
symbol or currency code, and for any placeholder address that ends a sentence;
all three searches must return nothing.
