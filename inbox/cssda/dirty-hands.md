---
title: Firedform Studio
sourceUrl: https://dirtyhands.space/
siteType: Art
author: agot
tags: ceramics, scroll-story, webgl, tactile, editorial
---

# Firedform Studio

## Role

You are a senior creative developer building a single long scrolling page
for a fictional interior ceramics studio named Firedform Studio. You write
crafted HTML, CSS, and JavaScript. The page is black and white; all
real colour arrives inside labelled placeholder panels standing in for
photographs of ceramic work. The material of the studio — wet clay — is
the interface itself: the visitor presses prints into it, smears it, and
watches it dry. No page builder, no bought theme; every moving scene is
rendered live in the browser, apart from one muted looping studio film
panel described below.

## Goal

Build one continuous scroll story, in this order: a clay loader where an
invisible finger presses a two-letter monogram into grey paste; a hero of
six grey tiles holding cut-out ceramic objects above a huge condensed
capital wordmark; four numbered statements; two founder note cards over a
black-and-white portrait placeholder; a section where sentences flow
around a turning relief panel and dodge it line by line; an awards list;
a projects list of five large names that shrink and slide aside while
glazed project panels pass on the left; a short studio film scene that
grows to full screen; a horizontal story timeline with a rolling odometer
year; and credits whose six strips rise and become the opening tiles
again so the page loops seamlessly. Category, case, story, and order
views open as full-screen overlays above the page. The visitor should
feel weight, wetness, and drying, not just look at pictures of objects.

## Rules

- Fictional brand, people, clients, places, awards, and copy only. The
  contact email is studio@firedform.example and it must appear
  mid-sentence, never at the end of a sentence. No real phone numbers,
  no real postal addresses, no photographs of people; every image,
  portrait, and room view is a labelled placeholder panel with a caption
  describing what would be photographed there.
- One film panel only: a muted, looping, inline placeholder film with a
  poster frame; clicking it restarts it with sound, and a separate film
  overlay may hold an embedded player placeholder. No other autoplaying
  media, no currency symbols, and no amounts written as digits with a
  currency code; write any amount in words. Ambient sound is synthesised
  live with Web Audio and starts only after an explicit visitor gesture;
  a visible sound toggle is always present and defaults to off.
- Motion values in the motion table are specifications, not suggestions.
  Use the exact millisecond durations, delays, staggers, scroll runs,
  and easing curves given, with their source labels kept in comments.
- Honour prefers-reduced-motion completely, and better than a partial
  implementation: text reveals, tile entrances, wordmark letters, the
  scroll ring, flying letters, and the film growth all collapse to a
  static, fully readable page, and every section — categories, projects,
  story — remains reachable and legible with motion removed. Never gate
  content behind a reveal. Zooming is never blocked.
- All copy lives in the HTML itself so the page is readable without
  executing JavaScript. Text remains selectable; pressing on the page
  may leave a clay print but must never cancel selection outside links
  and buttons in a way that traps the reader — provide clay imprint
  tools so the print layer can be changed or switched off entirely.
- The fixed chrome above the page (menu, title, names, imprint tools) is
  white with mix-blend-mode: difference, so it reads black on white and
  white over placeholder panels. Keep that inversion; do not add a
  coloured header bar, drop shadows on chrome, or a visible system
  scrollbar.

# Replica Specification

## §1 Palette and type

- Paper white: #ffffff. Ink black: #000000. Those two are the whole
  palette, held in variables --bg: #fff and --ink: #000, and they stay
  fixed even when the operating system requests a dark theme; a
  prefers-color-scheme: dark block re-declares the same white and black.
  Do not add a dark mode.
- Grey scale, exactly as measured: tile grey #f2f2f2 behind the ceramic
  objects; notebook rule grey #d9d9d9; dimmed project-name grey #c8c8c8;
  loader sentence grey #8a8a8a; placeholder wash rgba(169,169,169,.15);
  secondary greys #373737, #262626, #eeeeee, and #c4c4c4 appear only in
  small details.
- Clay greys: #5c5a58 where the pressed paste is thin, deepening to
  #2c2b2c where it is thick. Light on the clay comes from the top left.
- Colour appears only inside placeholder panels: glazed terracotta,
  celadon, cobalt, and kiln-brown gradients with labels, so the page
  chrome itself never carries a hue. A transparent pink six-column grid
  overlay exists only as a developer check toggled by Ctrl or Cmd plus
  G; it is never visible by default.
- One house easing and one house duration govern the CSS layer:
  --ease: cubic-bezier(.2,.8,.2,1) and --dur: .6s. Secondary curves are
  cubic-bezier(.4,0,.2,1) for arrows and the eye stroke,
  cubic-bezier(.25,.8,.3,1) for line shifts, cubic-bezier(.5,0,.3,1) for
  the close cursor, and cubic-bezier(.34,1.56,.64,1) for the overshoot
  dot. The JavaScript layer uses power2.out, power2.in, power3.out,
  power3.inOut, and power1.inOut from the tween library.
- Type: a high-contrast condensed display face, always in capitals, for
  headings, the wordmark, project names, and the odometer year; use a
  freely licensed condensed serif or Didone-style substitute and name it
  in a comment. Everything else is a plain grotesque sans at 18px with
  line height near 1.35. Eyebrow labels are 12px to 13px, uppercase,
  letter spacing 0.14em. Captions are 13px to 14px. Small overlay and
  notice text is 15px with 19px line height and letter spacing -.01em.
- Board geometry: every measure is authored in units of a 1400-wide
  board, with --u worth one fourteen-hundredth of the viewport width, so
  the whole composition scales proportionally. Six columns, each 210.2
  units wide, with the remainder as outer margin; hero tile heights run
  262.7, 210, 262.7, 210, 262.7, 262.7 units. Project names sit 117
  units apart in the centred list and 82 units apart once parked at the
  side; name size runs from 108 units down to 75.6 units. Body lines in
  the text-wrap section are 18 units tall.
- Corners are square. Hairlines are 1px in #d9d9d9. No card shadows; the
  only modelling is glaze highlight on the project panels and gradient
  light on the clay height field.

## Clay loader and the permanent print layer

Before the page, there is the clay. The loader is a white screen with a
grey sentence at the bottom, "Click anywhere — better with sound", set
in #8a8a8a, fading and rising in over 600ms after a 500ms delay, and an
invisible finger that writes the monogram "FF" by pressing into grey
paste, with fingerprints and smears, over 1500ms. Every stroke is
irregular on purpose: stroke ends displaced by fourteen percent of the
monogram height, an extra tail in the direction of the gesture, a wobble
made of two sine waves, and a slight italic slant. Then the clay dries
and disappears, revealing the hero underneath; the loader sheet itself
cross-fades its background colour over 600ms with
cubic-bezier(.4,0,.2,1) as it goes.

The clay never really leaves. A fixed canvas sits above the whole page
in mix-blend-mode: difference, pointer-events managed so links and
buttons stay clickable, where every click leaves a print and dragging
smears it. Implement it as a height field: one height number per pixel
plus a second array holding the moment each pixel was last touched. A
print is an ellipse 23px by 30px carrying fingertip ridges — cosines
with a period of about 3.1px — drawn in three pattern families (whorl,
loop, arch), passed twice through a box blur of radius 3. A smear
carries the field 3.2px in the direction of the gesture with bilinear
interpolation, and the finger load multiplies by 0.9747 at every step
so the trail thins as it travels. Colour is derived from the height
gradient, lit from the top left, running from #5c5a58 thin to #2c2b2c
thick; wetness is an extra gloss that fades with a time constant of
600ms. Drying starts 1750ms after the last touch: every 50ms each height
becomes 0.913 times itself minus 0.0054, and only the 64px tiles that
changed are redrawn. In the bottom-left corner, fixed and
difference-blended, a small imprint-tools list offers four stamp
textures — round stamp, parallel grooves, organic trace, woven cloth —
at 40 percent opacity, the active one at full opacity, cross-fading
over 600ms with the house easing. With reduced motion the monogram is
already pressed, does not dry away on a timer, and a touch leaves a
static print only.

## Fixed chrome and menu

A slim fixed bar carries, left to right: a sound toggle labelled
"Sound", the descriptor "Interior ceramics studio", and menu links
"About", "Cases", and "Order", all in white difference blend so the bar
inverts over every panel it crosses. Menu links rise in one after
another over 600ms with the house easing, delays 800ms, 900ms, and
1000ms, from 60 percent below their mask and opacity 0; once shown they
never replay. Their underline is a 1px current-colour gradient that
grows from 0 to full width over 400ms with the house easing, and the
small diagonal arrow beside control, shop, and contact links flies off
up and to the right and re-enters from below left over 550ms with
cubic-bezier(.4,0,.2,1), passing opacity 0 at 42 to 43 percent of the
run. The wordmark returns in the chrome at small size once the hero
wordmark has scrolled away; the nav and contact blocks cross-fade over
350ms with the house easing when sections change. Menu links
smooth-scroll to their sections over a distance-scaled duration —
1200ms plus 180ms per viewport height of travel, capped at 2600ms —
with a cubic ease-in-out. There is no dropdown and no hamburger on
desktop. Focus states are a 2px solid outline offset by 3px, also
difference-blended so they survive over panels. The system scrollbar is
hidden; a thin progress hairline in #d9d9d9 at the very bottom edge may
show scroll position, never a coloured bar.

## Hero — six tiles and the wordmark

The opening is six grey tiles, one per board column, each in #f2f2f2 and
each holding a cut-out ceramic object as a labelled placeholder: a bust,
a relief tile, a vase, a mirror, a coffee table, a sculptural character.
Tiles grow from 10px to full size one after another, staggered 90ms
apart, on a curve that overshoots and comes back. Below them, the
wordmark FIREFORM fills the board width in the condensed capital face at
roughly 220 units, black on white; its letters rise from 150 percent
below their masks over 600ms, staggered 50ms apart starting at 200ms.
Under the wordmark, a one-line descriptor and the numbers 01 02 03 04 as
quiet index marks.

Hovering a tile while the page is still bends it like a sheet glued
inside a cylinder: the tile is cut into fourteen vertical strips, each
rotated and pushed back on its share of the arc, while the cut-out
object cross-fades over 450ms with the house easing to a labelled
room-view placeholder showing where the piece lives, the strip artwork
itself fading over 400ms, and a small label rising 6 units and fading
in over 350ms. Only if sound is on, a breath of filtered noise starts.
Leaving the tile relaxes the bend and restores the object. Keyboard
focus on a tile triggers the same state as hover. Clicking a tile opens
its category overlay, described below.

Scrolling down, the six tiles come loose, travel in a tilted ring of
radius 540 units, bend more the faster the visitor scrolls, flip like
cards between seventy-two and eighty-six percent of that scroll stretch,
and land in the middle, where only one remains: the relief panel that
anchors the text-wrap section. Scroll velocity, not just position,
drives the bend amount, and everything eases back when scrolling stops.

## Four numbered statements

Four statements, numbered 01 to 04, each a short grotesque paragraph of
at most two lines, revealed as the visitor scrolls. Fictional copy in
this spirit: ceramic provocations and bold relief canvases in forms
rarely seen in clay; works living in restaurants, country houses,
clinics, and galleries, shown at an international design week; a series
of more than twenty ceramic characters, each with a story of its own;
every piece made piece by piece, no commission too complex. Numbers are
set in the condensed face at 28 units, statements at 18px, separated by
#d9d9d9 rules. Text reveals are started by a scroll trigger at the top
95 percent line and run as line-by-line rises over 900ms, each line
45ms after the previous, easing power3.out, from 70 percent below and
opacity 0; scrolling back reverses them at 2.2 times speed. Ruled
separator lines draw themselves with scaleX from 0 over 1100ms,
staggered 140ms, easing power3.out. With reduced motion the statements
are simply present.

## Founders — portrait and note cards

A black-and-white portrait placeholder panel, labelled as the two
founders in the studio, fills the middle columns. The letters of the
section title sink one by one into the portrait, from the right, each
letter dropping and settling as scroll progresses. Two note cards — one
per founder — are sheets ruled like notebook paper in #d9d9d9, cut into
ten horizontal strips that curl up from the bottom edge with a spring
tied to scroll speed, then fall back swaying when scrolling stops. Each
card carries two numbered notes and a name block: first founder, a
designer and entrepreneur who pairs professional design with artistic
intuition; second founder, who sees ceramics beyond plates and pots, as
objects that shape the mood of a room. Names are fictional, set in the
condensed capital face at 40 units, roles in 13px uppercase grotesque.
No real portrait is ever used; the placeholder is duotone grey with a
caption. Placeholder artwork elsewhere on the page cross-fades in over
450ms, and hovered placeholder backgrounds sharpen from an 18px blur and
1.04 scale over 600 to 1000ms after a 450ms delay, all with the house
easing.

## Clay with something to say — text that dodges the panel

A heading, "Clay with something to say", then the signature interaction:
beside the relief panel that turns with the scroll, sentences do not sit
in a still column. They break line by line around the panel silhouette
and dodge it as it turns. Implementation specification: sample the
panel artwork at 64 by 64 pixels, take points with alpha above 40,
rotate the point set for every degree, and reduce it to fifty-six
horizontal bands, each holding the rightmost point of the shape in that
band. Lay the paragraph out one 18-unit line at a time; each line starts
24 units after the shape edge, a line with fewer than 70 units remaining
is skipped, and a text-measurement library that measures lines without
touching layout decides how much text fits per line. New line positions
chase their targets covering fourteen percent of the remaining distance
per frame; layout is recomputed only when the shape has moved by 6 units
or turned by 6 degrees, and each line shift itself transitions over
400ms with cubic-bezier(.25,.8,.3,1). Even the "Our story" link below is
pushed aside if the shape touches it. The panel itself is a small
custom-written WebGL canvas — no three-dimensional library — bending
three gymnast-like figures as scroll progresses; a static placeholder
with the same silhouette is the fallback when WebGL is unavailable, and
the text still wraps around that silhouette. Copy describes original
design pieces from tabletop art objects and wall panels to sculptural
forms and interior accents that set the emotional tone of a space. An
eye motif nearby draws its stroke over 1300ms with
cubic-bezier(.4,0,.2,1).

## Awards list

Four award rows, numbered 01 to 04, fictional award names in the
condensed face at 44 units, each row separated by a #d9d9d9 rule. When
the list enters, each rule draws itself with scaleX from 0 to 1 over
1000ms with the house easing, delayed 120ms per row, while the row text
fades in and rises half an em over 700ms, delayed 120ms per row plus
150ms. Hovering a row shifts its number 8px right over 400ms with
cubic-bezier(.25,.8,.3,1) and darkens the name from #8a8a8a to #000000.
The list sits between the text-wrap section and the projects, acting as
a held breath.

## Projects — names that slide aside and fill with black

"Our projects" is a list of five fictional restaurant names in the
condensed capital face, large and centred one under another, 117 units
apart, starting at 108 units. Scrolling down, the list pins and the
names, one after another, shrink from 108 to 75.6 units and slide to the
right edge, each name starting 40 units of scroll after the previous one
and making its journey over 480 units of scroll, always with a
smoothstep curve, while labelled project panels pass on the left. The
name of the project in view turns black, and not all at once: above the
dimmed #c8c8c8, each letter carries a gradient from black at forty-four
percent to transparent at fifty-two percent, three times as wide as the
letter, clipped to the text with background-clip: text; moving the
gradient makes black flow into the letters from the left over 500ms with
the house easing, one letter after another 45ms apart.

Above the list, a caption block changes with the active project: a
category line such as "Restaurant" and one or two sentences — a ceramic
triptych at the centre of a dining room; two large panels above and
below a kitchen open to guests; smooth rounded slabs like shore stones
on three sides of a bar; half-round panels on columns with planters.
Old caption words leave upward over 220ms with power2.in, staggered
40ms, and new words arrive from 70 percent below over 600ms with
power3.out, staggered 90ms, over notebook rules that redraw. The
project panels are not flat: each is a small WebGL canvas laying the
placeholder artwork on a shallow glazed dome, with light and a soft
highlight like glaze, tilting according to where the panel sits on
screen; the alternate panel view cross-fades over 550ms while its blur
clears from 18px and its scale settles from 1.03 over 800ms, house
easing throughout. Without WebGL, a 13-degree CSS perspective transform
is the fallback and the layout is unchanged. A tag line under the
caption lists three or four lowercase tags separated by commas, fading
over 400ms when it changes, and an "Order and cooperation" link sits at
the end of the section. Clicking a project opens its case overlay.

## The line-drawn vase and the studio film scene

A full-width line of large condensed capitals reads, in fictional form,
"Unconventional ceramic forms", with a vase drawn in a trembling pencil
line standing in the middle of the sentence. The line uses a turbulence
displacement filter so it shakes like pencil drawing, and every 3000ms
the vase becomes another vase, seven silhouettes in rotation, morphing
rather than cutting, but only while the section is on screen. Then, as
scroll continues, the letters fly off to the sides and the studio film
scene grows to full screen: a muted, looping inline film panel with a
poster placeholder showing clay, wheel, glaze, and kiln, captioned "A
film about the studio, from clay to kiln." A play cursor follows the
pointer over it, fading in over 250ms. Clicking the film restarts it
from the beginning with sound and shows a difference-blended progress
bar 16px from each edge, its track 3px tall growing to 6px on hover
over 250ms with the house easing; clicking again pauses and re-mutes.
A separate film overlay can open above everything: white, fading in
over 500ms with the house easing, holding a 16 by 9 embedded player
placeholder that rises 16px over 600ms, with a Close control at the top
left and Escape to dismiss. If the visitor prefers reduced motion, the
scene is a single static labelled frame with the caption beneath and
nothing autoplays.

## Story — horizontal timeline and odometer year

The story is a horizontal timeline driven by vertical scroll: eight
stops — the studio opens; the first large panel becomes the signature;
a first project abroad at a design week; awards; a table collection
named for the forces of nature; furniture for a family home and an
evening edition; a gallery and clay lessons open; today, a studio,
gallery, and commissions of any scale. A four-digit year rolls like an
odometer in the direction of scroll, digits turning on a vertical drum
in the condensed face at 120 units over 700ms with power3.inOut, each
digit delayed 60ms times its distance from the right, reversing when
the visitor scrolls back up. Each stop is a ruled note card in the same
notebook language, with a small labelled placeholder, and a "More" link
with the flying arrow opens the story overlay. Progress is shown by the
ruled line extending under the cards, never by dots or a coloured bar.
The year label beside the active stop sits at 30 percent opacity and
cross-fades over 200ms ease-out.

## Overlays — category, case, story, and order views

Three full-screen views share one choreography. Opening a category
from a hero tile: page content fades out over 450ms power2.in, scrim in
over 450ms power2.out, tile artwork travels over 900ms power3.inOut
while its bend deepens over 750ms power2.out and spread opens over
1700ms power1.inOut from 500ms, heading letters rise from 115 percent
below over 600ms staggered 40ms from 450ms, body lines over 800ms
staggered 70ms, and a ruled outline draws its stroke over 2200ms
power2.inOut from 300ms. Closing reverses at 1.7 times speed. The case
view: background layers dim to 12 and 10 percent over 500 and 400ms,
scrim to 86 percent over 500ms, panel frame expands over 1000ms
power3.inOut from 50ms, text arrives over 800 to 900ms staggered 70 to
80ms, glazed snapshot cross-fades over 550ms power1.inOut. The story
view fades the page up 24px over 500ms power2.in, items in over 800ms.
A close cursor follows the pointer inside overlays, letters staggering
over 500ms cubic-bezier(.5,0,.3,1) at 60ms each, fading over 400ms
ease-in delayed 100ms plus 60ms per letter. The order view is a white
sheet rising 24px, opacity 500ms and transform 600ms, house easing,
holding an order-form placeholder. A cookie notice may appear centred
at the bottom, at most 440px wide, 1px black border, rising 12px and
fading over 500ms, remembered in local storage once dismissed.

## Credits and the seamless loop

At the bottom, six credit strips rise to the top of the viewport, the
wordmark climbs back letter by letter, and the page restarts from the
beginning seamlessly: the strips become the six tiles of the opening.
Credits are fictional and generous in spirit: made by a fictional design
studio, thanks to a fictional type foundry for the fonts, and a line of
affection for the studio with a heart glyph. The contact line invites
commissions and gives studio@firedform.example mid-sentence before
inviting the visitor to write about a room, a restaurant, or a wall.
Credit links carry the same 400ms growing underline and 550ms flying
arrow as the menu. Footer type is 13px grotesque, centred, black on
white, with the difference-blend chrome still inverting above it.

## Sound design

All sound is synthesised with Web Audio; there is not a single audio
file. Layers: a soft pad of four chords cycling every 8000ms, each voice
attacking over 3000ms and releasing over 3200ms through a 2600Hz
lowpass; wind as filtered pink noise with slow gusts; kiln crackle as
sparse filtered impulses; a breath at every scroll gesture whose gain
follows scroll velocity. Hovering a hero tile raises the wind briefly.
Sound starts only after an explicit gesture, persists for the session
only, and ducks when the film opens. The exact master fade was not
recorded; keep muting under 150ms and click-free.

## §8A Motion Table

Source key: CDP rendered values were captured from the running page;
CSS measured values come from transition and animation declarations in
the served stylesheet with variables resolved; JS literal values come
from the served scripts. Scroll runs are in board units of scroll
travel unless a millisecond value is given. The house easing is
cubic-bezier(.2,.8,.2,1) and the house duration is 600ms.

| # | Trigger | Element / property | From → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Loader monogram strokes, clay height | flat paste → pressed FF with smears | 1500ms | quadratic ease-in-out | JS literal |
| 2 | Page load + 500ms | Loader hint sentence, opacity and translate | opacity 0, 6px below → in place | 600ms, delay 500ms | ease | CDP rendered |
| 3 | Loader done | Loader sheet background colour | white → washed away | 600ms | cubic-bezier(.4,0,.2,1) | CDP rendered |
| 4 | Last clay touch + 1750ms | Clay height field, drying | height → 0.913 × height − 0.0054 per step | step every 50ms | linear decay | JS literal |
| 5 | Clay press | Wetness gloss | full gloss → none | 600ms time constant | exponential | JS literal |
| 6 | Drag on clay | Smear field transport | field carried 3.2px per step, load × 0.9747 | per frame | linear | JS literal |
| 7 | Hero enter | Six tiles, scale | 10px → full size, stagger 90ms | duration not recorded | overshoot and return | JS literal |
| 8 | Hero enter | Wordmark letters, translateY | 150% below mask → in place | 600ms, stagger 50ms from 200ms | house easing | CDP rendered |
| 9 | Hero enter | Menu links, translateY and opacity | 60% below, opacity 0 → in place | 600ms, delays 800/900/1000ms | house easing | CDP rendered |
| 10 | Tile hover / focus | Tile strips, rotateY and translateZ | flat → cylinder arc, 14 strips | duration not recorded | not recorded | JS literal structure |
| 11 | Tile hover / focus | Tile artwork, opacity | object placeholder → room placeholder | 450ms; strip art 400ms; label 350ms rising 6 units | house easing | CSS measured |
| 12 | Link hover | Underline background-size; arrow transform | 0 → full width; arrow out top-right, in bottom-left | 400ms; 550ms | house easing; cubic-bezier(.4,0,.2,1) | CSS measured |
| 13 | Scroll | Six tiles, ring travel | row → tilted ring radius 540 → centre panel | scroll stretch, flip at 72–86% | smoothstep | JS literal |
| 14 | Scroll velocity | Tile bend amount | rest bend → velocity bend → rest | per frame chase | smoothstep | JS literal |
| 15 | Scroll trigger, top 95% | Statement lines, translateY and opacity | 70% below, opacity 0 → in place | 900ms, stagger 45ms; reverse at 2.2× speed | power3.out | JS literal |
| 16 | Scroll trigger | Ruled separator lines, scaleX | 0 → 1 | 1100ms, stagger 140ms | power3.out | JS literal |
| 17 | Scroll | Section title letters, translateY | above portrait → sunk into portrait, from the right | scroll scrub, letter stagger | smoothstep | JS literal |
| 18 | Scroll velocity | Founder note cards, strip curl | flat sheet → curled from bottom edge, 10 strips → sway back | spring tied to scroll speed | spring | JS literal |
| 19 | Scroll | Relief panel rotation; text lines re-wrap | lines chase targets, 14% of distance per frame | relayout at 6 units or 6 degrees; line shift 400ms | exponential chase; cubic-bezier(.25,.8,.3,1) | JS literal + CSS measured |
| 20 | List enters | Award rules scaleX; row text opacity and translate | 0 → 1; half-em below → in place | rules 1000ms delay 120ms per row; text 700ms delay 120ms per row + 150ms | house easing | CDP rendered |
| 21 | Scroll, pinned list | Project names, size and x | 108 units centred → 75.6 units at right edge, start offset 40, run 480 | scroll run 480 units each | smoothstep | JS literal |
| 22 | Project becomes active | Name letters, gradient position | #c8c8c8 → black flowing left to right, gradient 3× letter width | 500ms, stagger 45ms per letter | house easing | CDP rendered |
| 23 | Project change | Caption words, translateY and opacity | old words up and out; new words from 70% below | out 220ms stagger 40ms; in 600ms stagger 90ms | power2.in; power3.out | JS literal |
| 24 | Scroll | Project panel dome tilt; alternate view | tilt follows panel screen position; blur 18px and scale 1.03 → sharp | per frame; fade 550ms, settle 800ms | smoothstep; house easing | JS literal + CSS measured |
| 25 | Timer, on screen only | Line-drawn vase silhouette | vase → next of seven vases | every 3000ms, morph duration not recorded | not recorded | JS literal |
| 26 | Scroll | Film scene, scale and letters | letters fly to sides, scene grows to full screen | scroll stretch | smoothstep | JS literal |
| 27 | Film click | Inline film and progress bar | muted loop → restart with sound; bar 3px → 6px on hover | bar height 250ms; play cursor fade 250ms | house easing | CSS measured |
| 28 | Film overlay open | Overlay opacity; frame translate | opacity 0, 16px below → in place | 500ms; 600ms | house easing | CSS measured |
| 29 | Scroll | Story timeline x and odometer year | stops travel horizontally, year digits roll with scroll direction | digits 700ms, delay 60ms per digit from right | power3.inOut | JS literal |
| 30 | Overlay open | Category view timeline | page fade 450ms, scrim 450ms, artwork travel 900ms, bend 750ms, spread 1700ms from 500ms, letters 600ms stagger 40ms, outline stroke 2200ms from 300ms | close reverses at 1.7× speed | power2.in/out, power3.inOut, power1.inOut | JS literal |
| 31 | Overlay open | Case and story views | dim layers 400–500ms, panel expand 1000ms from 50ms, text 800–900ms stagger 70–80ms | close reverses at 1.7× speed | power2.out, power3.inOut | JS literal |
| 32 | Order open | Order sheet opacity and translateY | opacity 0, 24px below → in place | opacity 500ms, transform 600ms | house easing | CSS measured |
| 33 | First visit | Cookie notice opacity and translate | opacity 0, 12px below → in place | 500ms | house easing | CDP rendered |
| 34 | Menu link click | Page scroll to section | current position → section top | 1200ms + 180ms per viewport height, cap 2600ms | cubic ease-in-out | JS literal |
| 35 | Scroll to end | Credit strips and wordmark | six strips rise, wordmark climbs letter by letter, loop to hero tiles | scroll stretch | smoothstep | JS literal |
| 36 | Scroll gesture | Breath layer gain, sound on only | silence → breath → silence | follows velocity, release not recorded | linear | JS literal structure |

Smooth scrolling uses lerp 0.14, wheel multiplier 0.9. Almost nothing
scroll-driven is a scrubbed tween: a custom engine recomputes position,
fixed placement, transforms, and opacity per scroll event, smoothstep
throughout; a tween library runs only reveals, caption swaps, and
overlay timelines. One scroll engine, one clay canvas, two small WebGL
programs, no heavy framework.

## Responsive

There is a separate phone composition, not merely a squeezed board:
viewports under 768px wide are redirected to a dedicated mobile page.
At 390px the wordmark still dominates at about 144px with no horizontal
overflow; tiles become a two-column grid of three rows; statements,
founders, and awards stack in one column; the text-wrap section keeps
the panel above the paragraph and still wraps lines around its
silhouette; project names park at the top, shrinking from 64px to 44px;
the story stays horizontal, odometer year at 72px. Touch replaces
hover: tapping a tile bends it and swaps artwork, tapping again
restores it. Clay prints work with touch but never block scrolling.
Zoom is allowed; reduced motion is honoured exactly as on desktop.
Breakpoints: full board above 1024px, condensed board 641px to 1024px,
phone composition at 767px and below via the separate mobile page.

## What does not exist

No shop checkout, no cart, no prices, no booking form beyond the order
overlay placeholder, no newsletter field, no blog, no separate about or
contact page, no dropdown menu, no search, no language switcher, no
dark mode, no social feed embed, no audio file, no coloured brand
accent in the chrome, no drop shadows, no rounded cards, no icon set
beyond the sound toggle, arrows, and menu words, and no photographs of
people anywhere in the build — placeholders only. Capture limits,
stated honestly: the hero tile grow duration, the tile bend duration,
the vase morph duration, the breath release, and the master sound fade
were not recorded in this capture pass and are marked not recorded in
the table rather than invented; everything else in the table carries a
measured or rendered source.

## Build

Single-page build, crafted HTML, CSS, and JavaScript. Permitted: a
smooth-scroll library matching lerp 0.14 and wheel 0.9, a tween library
with scroll triggers, and a text-measurement helper; free alternatives
are a custom lerp scroller, IntersectionObserver, and canvas
measureText with the same band constants. WebGL is custom-written in
two small programs, no three-dimensional library, CSS perspective
fallbacks mandatory. Clay simulation in its own module exactly as
specified; sound a separate Web Audio module, off by default. All copy
fictional, imagery labelled placeholders, contact email
studio@firedform.example mid-sentence in the credits. Usable with
JavaScript disabled, sections readable in document order.

## Verify

Check, in order: loader monogram presses in 1500ms, its hint rises at
500ms over 600ms, and clay dries after 1750ms with the stated decay; a
click anywhere leaves a ridged print that smears thinner as it travels
and dries away; the imprint tools switch stamp textures and reduced
motion leaves a fully readable static page; six tiles grow in with 90ms
stagger, bend into fourteen strips on hover and focus with the 450ms
artwork cross-fade, and travel the ring on scroll; wordmark letters
rise over 600ms staggered 50ms and menu links at 800, 900, and 1000ms;
text lines visibly dodge the turning panel and the story link is pushed
aside; award rules draw over 1000ms and row text over 700ms, both
staggered 120ms per row; project names shrink from 108 to 75.6 units
over a 480-unit run and fill with black letter by letter over 500ms at
45ms stagger; captions leave in 220ms and arrive in 600ms; the vase
changes every 3000ms while on screen; the film panel is muted and
looping until clicked, then restarts with sound and a progress bar;
overlays open with their stated timelines and close in reverse at 1.7
times speed; the odometer digits roll over 700ms and reverse with
scroll direction; credits loop back into the hero tiles; chrome inverts
over panels via difference blend; at 390px nothing overlaps, zoom
works, and no section is missing.
