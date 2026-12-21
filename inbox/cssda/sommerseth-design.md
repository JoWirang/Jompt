---
title: Fjord Pixel Atelier
sourceUrl: https://sommersethdesign.no
siteType: Agency & Studio
author: agot
tags: design studio, pixel aesthetic, portfolio, spring motion, stepped animation
---

# Fjord Pixel Atelier

## Role

You are a senior front-end engineer rebuilding a small design studio
homepage whose whole personality is pixels: a dark pixel-canvas hero, a
floating pill menu, stepped clip-path reveals, springy overshoot easing,
and dotted display type. Reproduce the layout, colour, type, and every
motion value below exactly, using only the invented studio, projects,
clients, and copy given here. One self-contained page, semantic HTML, one
embedded stylesheet, and vanilla JavaScript with an IntersectionObserver
for reveals and a small canvas routine for the hero. A smooth-scroll
library is optional; native scrolling with the same reveal timings is an
acceptable equivalent.

## Goal

Build the Fjord Pixel Atelier homepage: a full-viewport dark hero with a
pixelated canvas, giant two-line headline, coordinates and pixel counter,
and a scroll cue; a floating centred pill menu that expands into a drop
panel; an about section with a paper card and facts; a six-item services
list with a filling highlight; a three-step process; six project tiles; two
own-app cards; a client list; and a footer revealed from behind the main
column. Every reveal is stepped or spring-eased, never a plain fade, and a
reduced-motion mode removes all of it.

## Rules

- Invented content only: the studio, town, people, projects, apps, and
  clients below are fictional sample material.
- No photographs of people. Portraits and project media are labelled
  placeholder plates; the one portrait plate can be hidden by its toggle.
- The contact address is hello@fjordpixel.example placed mid-sentence,
  never at the end of a sentence. No real phone number and no real street
  address appears anywhere; the footer shows an invented town and invented
  coordinates only.
- Amounts, if any are added, are written in words with no currency symbol
  and no currency code.
- Motion is exactly the stepped, spring, and type-ease system in section
  8A. Do not substitute generic ease-out fades.
- A data-motion reduce attribute on the root, set from the operating system
  preference or the menu theme control, disables every animation and
  transition listed, with end states applied instantly.
- Keyboard focus is visible on every link and button, and hover effects
  have focus-visible equivalents everywhere.

## Replica Specification

## §1 Palette and type

Colour tokens: page background #f2f2f0, surface #ffffff, text #0e0e0e,
soft text #3a3a3a, muted text #6e6e6e, hairline #dbdbd7, accent blue
#1458e4, on-accent #ffffff, dim #c4c4bf, hero ink #0e0e0e with hero text
#f2f2f0, tile backing #161616, secondary greys #2a2a2a, #3a3a3a, #8a8a8a,
#c8c8c6, and warm paper #f4f4ee. Two rare accents appear once each: signal
yellow #f5f26b and signal red #ec3013, reserved for the pixel counter and
the heart mark. Dark mode inverts through the same tokens: background
#0e0e0e, text #f2f2f0, lines #2c2c2c.

Type: a grotesque sans in the Geist family for text and headings, its mono
companion for labels, counters, and coordinates, a dotted display face in
the Doto family for pixel numerals, and a heavy grotesque in the Archivo
Black family for the largest display words. Fallbacks are system sans and
ui-monospace. H1 is clamp(3rem, 1.7rem plus 5.33vw, 6.5rem), weight 800,
line height 0.98, letter spacing minus 0.02em. H2 is clamp(2.5rem,
1.3875rem plus 4.57vw, 5.5rem) on the same leading. Section eyebrows are
mono, 12 pixels, letter spacing 0.12em, uppercase. Body copy is 17 pixels
on 1.55 line height; card copy is 15 pixels. Page padding token is 1rem,
rising to 2.5rem at 64rem and wider. At 100rem and wider the root font size
scales as min(100vw, 233.333vh) divided by 100, so the whole layout grows
proportionally on very large screens. Corners are mostly square; radius
appears only at 0.625rem, 1rem, and 1.5rem on cards and the pill menu at
999 pixels. The pixel dot token is clamp(0.5rem, 0.4071rem plus 0.381vw,
0.75rem).

The two shared easings, used everywhere: type ease is
cubic-bezier(0.2, 0.7, 0.1, 1); spring ease is a sampled spring curve,
linear(0, 0.025, 0.093, 0.19, 0.306, 0.432, 0.559, 0.682, 0.794, 0.892,
0.976, 1.043, 1.094, 1.13, 1.152, 1.162, 1.162, 1.154, 1.141, 1.123,
1.103, 1.082, 1.062, 1.043, 1.025, 1.01, 0.998, 0.989, 0.981, 0.977,
0.974, 0.973, 0.974, 0.976, 0.978, 0.982, 0.985, 0.988, 0.992, 0.994, 1),
overshooting to 1.162 before settling, with cubic-bezier(0.3, 1.5, 0.5, 1)
as the fallback where linear easing is unsupported.

## §2 Floating pill menu and wordmark

A fixed pill menu floats centred at top 1rem, z-index 40, height 3.25rem,
width 30.75rem capped at calc(100vw minus 2rem), dark #0e0e0e with white
text, radius 999 pixels. It enters from translate(-50 percent, -5.25rem)
hidden to translate(-50 percent, 0) visible: transform over 240
milliseconds steps(6), width over 520 milliseconds spring, translate over
360 milliseconds spring, visibility delayed 240 milliseconds on the way
out and 0 milliseconds on the way in. Inside: the wordmark at left, links
Projects, Services, Apps, Blog, Contact, and a Start a project button. A
blinking block cursor after the wordmark animates opacity to 0 at the 50
percent keyframe, 1000 milliseconds step-end infinite.

The wordmark letters are individual elements. At rest each letter is
opacity 0, translated minus 0.9375rem, transitioning transform 120
milliseconds ease-in and opacity 90 milliseconds linear with a delay of
letter index times 6 milliseconds. On hover or focus of the logo the
letters arrive: opacity 1, transform none, transform over 520 milliseconds
spring and opacity over 80 milliseconds linear, delay letter index times
16 milliseconds, so the name types itself in with a spring settle and
collapses faster than it opens. Under reduced motion only a 120
millisecond linear opacity change remains and letters never translate.

Menu buttons are springy: transform transitions over 360 milliseconds
spring, and the active press state removes the transition and jumps to
translate(3px, 3px), a hard pixel nudge. The small square glyph inside a
button flies on hover: a 680 millisecond keyframe animation that moves the
glyph out along a diagonal with cubic-bezier(0.5, 0, 0.9, 0.5), teleports
it to the opposite corner at 28 percent with step-end timing, then springs
it home with the spring ease. Link rows use the same fly at 600
milliseconds. The underline on text links grows background-size over 200
milliseconds steps(5, end), a five-step pixel underline.

On narrow screens the pill becomes full width, calc(100vw minus 2rem), and
its drop panel expands with grid-template-rows over 320 milliseconds type
ease. Panel links, the call-to-action, and the theme row rise in with a
480 millisecond spring keyframe from opacity 0 and translateY(10px), delay
90 milliseconds plus index times 35 milliseconds. The menu icon strokes
transition transform over 320 milliseconds spring. A light and dark mode
switch in the panel slides with transform over 560 milliseconds spring.

## §3 Hero

Full viewport height, min-height 100svh, background #0e0e0e, text #f2f2f0,
overflow hidden, position relative. A canvas fills the hero with
image-rendering pixelated, drawing a coarse pixel field that reacts to the
pointer; over it a dot grid overlay of two repeating linear gradients,
2 pixel dots on a 6 pixel grid, pointer-events none. Small pixel-mark
canvases, 344 by 344, appear as decorative glyphs.

Top row inside the hero: eyebrow PIXELS FOR BREAKFAST with a trailing
underscore cursor, and a THIS IS US toggle with a minus sign in parentheses
and the label Hide the picture, which hides the portrait plate. The
portrait plate is a labelled placeholder, captioned with the invented first
name Sanna. The H1 reads Small studio. Pixels for breakfast. across three
lines with the full stops in accent blue, each line masked and rising:
line units transition transform over 800 milliseconds type ease with delay
line index times 70 milliseconds on desktop and times 35 milliseconds on
small screens, from translateY(110 percent) inside an overflow-hidden line
box to translateY(0). Under the headline, one sentence: We design logos
and editorial work, and build websites on modern platforms. We finish what
we start, no nonsense.

Bottom row: invented coordinates 59.66 degrees north, 10.63 degrees east
in mono; a pixel counter reading 84 of 168 PIXELS with a sub-counter 00 of
168; four glyph links labelled with a greater-than sign Projects, a hash
Services, a pilcrow Blog, and an at sign Contact; and a SCROLL cue with a
down arrow whose glyph flies on hover at 600 milliseconds and also ticks
periodically. A heart glyph beats beside the studio note: keyframes scale
1.1667 at 0 and 4.5 percent, back to scale 1 at 2, 6.5, and 100 percent,
6000 milliseconds step-end infinite, a double-thump every six seconds.

## §4 About

Eyebrow row: 02, em dash, ABOUT on the left; invented town BRATTVIK with
the same coordinates in the middle; a copyright span 2007 to 2026 on the
right. H2: A small full stack design studio, with big hearts, the word
hearts followed by the beating heart glyph. A paper card, background
#f4f4ee, radius 1.5rem, padding 2rem, holds eyebrow WHO WE ARE and the
paragraph: We design logos and editorial work, and build websites on
modern platforms. The same two, sometimes more, heads from the first
sketch to the last pixel. A facts row under it: Since 2007; Brattvik;
Platform Partner; Motion Expert. A canvas edge strip decorates the card
bottom.

Section heads, rows, cards, and fact blocks reveal on scroll through an
IntersectionObserver adding an in-view class: opacity over 700 milliseconds
type ease and transform over 900 milliseconds type ease, from opacity 0 and
a 24 pixel rise to opacity 1 and no offset, with an optional per-element
delay variable. Split headings reveal word by word: each word span
transitions transform over 800 milliseconds type ease, delay word index
times 45 milliseconds, rising from inside its mask. Elements already in
view on load reveal with no transition at all, so nothing flashes.

## §5 Services

Eyebrow 03, em dash, SERVICES, with the sentence Design and development sit
at the same table. What gets designed is what gets delivered. Six service
rows, each a full-width line with a huge title, a full stop, and one
sentence: Graphic design and layout, print, magazines, advertisements, and
presentations that are tidy and easy to read. Visual identities, logo,
colours, type, and guidelines gathered in an identity built for everyday
use. Web design, interface, experience, and prototyping, websites and apps
designed and tested as clickable prototypes before anything is built. Web
development, built on a headless content platform, fast, accessible, and
easy to update yourself. Illustration, own illustrations and icons that
give the identity something no one else has. Animation and editing,
animated film, logo animation, and editing for the web and social media.

Hovering or focusing a row, or scrolling it into the active band, fills a
highlight behind the title: a clip-path inset animation from inset(-3em
100 percent -3em 0) to inset(-3em 0), 280 milliseconds steps(7, end),
seven visible pixel steps. Leaving drains it the other way, inset(-3em 0)
to inset(-3em 0 -3em 100 percent), 200 milliseconds steps(5, end). The
row information block that appears with the fill rises from opacity 0 and
translateY(0.5rem) to opacity 1 and no offset, 360 milliseconds
steps(4, end).

## §6 Process

H2 From sketch to pixel, eyebrow HOW WE WORK, sentence Three steps, the
same two heads all the way. Three step columns: STEP 01 We get to know you,
who you are, what you need, and what actually needs solving. STEP 02 We
design, identity, pages, and screens fully designed before anything is
built. STEP 03 We build and launch, we build what we have designed and
follow up afterwards. When the section enters view, each step column top
rule scales in with transform over 400 milliseconds steps(8, end), delay
200 milliseconds plus step index times 120 milliseconds, and the column
content fades opacity over 240 milliseconds steps(3, end), delay 500
milliseconds plus step index times 120 milliseconds, so rules draw first
in eight pixel steps, then text arrives in three.

## §7 Projects, apps, and clients

Eyebrow 04, em dash, PROJECTS. H2 Recent projects we are extra proud of,
with a small OF MANY note and a down arrow. Six project tiles in an
asymmetric grid, each a dark #161616 plate, height 20rem on mobile and a
per-tile height variable on desktop, overflow hidden, with a labelled
placeholder media area, an index numeral, a category line, a title, and one
sentence. Invented tiles: 01, web platform, Studio Quill, an
award-winning design agency with a new website; 03, enterprise website,
Deepwater Systems, experts on the ocean space with a lightning-fast site;
05, web platform, Beacon Supply, a modern lighting supplier; 02, animation
and film, Harbour Sound, a creative collaboration that became a film; 04,
website and identity, Pineframe Stores, a building supplies chain with a
refreshed visual identity; 06, graphic design and illustration, Telecom
Campaign, an internal campaign for better mobile productivity. A See more
projects link with a parenthesised count ends the section.

Tile media reveals on scroll in pixel steps: the image clip-path goes from
inset(100 percent 0 0) to inset(0) over 480 milliseconds steps(6), with
transform over 600 milliseconds type ease; a caption plate follows,
clip-path inset(0 100 percent 0 0) to inset(0), 240 milliseconds
steps(4, end), delay 420 milliseconds. Tiles already visible on load use
the same values as keyframe animations. On hover the media scales to 1.04:
transform over 560 milliseconds spring on the way in, 420 milliseconds
cubic-bezier(0.22, 1, 0.36, 1) on the way out. A plus badge in the tile
corner swaps its glyph: the first glyph exits translateX(150 percent) over
170 milliseconds cubic-bezier(0.5, 0, 0.9, 0.5), the second enters from
translateX(-150 percent) to 0 over 430 milliseconds spring with a 170
millisecond delay; at rest the return is 420 milliseconds spring with a
120 millisecond delay against a 160 millisecond ease-in exit. A hover
preview plate fades opacity over 120 milliseconds linear.

Eyebrow 05, em dash, APPS. H2 We make our own apps too. Two app cards:
TaskPixels, time, tasks, chat, and quotes for small studios, status one out
and one on the way, coming soon with a waiting list open; and Bean Counter,
every bean, dialed in, an espresso log for home baristas, out now on the
two app stores. App media uses the same hover scale as tiles, 560
milliseconds spring in, 420 milliseconds cubic-bezier(0.22, 1, 0.36, 1)
out, to scale(1.04). A See the apps link follows.

Client strip: heading SOME OF OUR CLIENTS with a .06 index, then twelve
invented client names in a ruled list, each row link transitioning padding
over 160 milliseconds on hover so the name nudges right: Quill Telecom,
Pineframe, Deepwater, Harbour Control, Beacon Supply, Studio Quill,
Swim Federation, Brattvik Municipality, Fjell Municipality, Supporters
Club North, Council Assistant, and The Bathhouse. A badge element reveals
with clip-path over 360 milliseconds steps(6, end) while its image fades
opacity over 200 milliseconds steps(3, end).

## §8 Footer reveal

The main column has margin-bottom 100vh and sits above a fixed footer, so
scrolling past the clients uncovers the footer from behind the page. Footer
content: studio name with copyright 2007 to 2026, a BACK TO TOP link with
an up arrow whose glyph flies 600 milliseconds on hover, eyebrow SAY
HELLO, the address hello@fjordpixel.example written mid-sentence as in
write to hello@fjordpixel.example and tell us about the project, an
invented town line Brattvik, on the fjord with the invented coordinates, links
Projects, Services, Apps, Blog, and small links to two social profiles and
a Privacy page. Page changes use a pixel veil view transition: the new
page is masked by an 8 by 8 checkerboard pixel mask animating over 360
milliseconds step-end with a 250 millisecond delay, while the old page has
no animation; a zoom variant disables the veil.

## §8A Motion Table

Sources: CDP means rendered animation events captured from the running
page during load and scroll; CSS means measured in the served stylesheet;
JS means verified in the served script chunks. Where CDP and CSS agree,
both are named.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | pill menu transform | translate(-50%, -5.25rem) to translate(-50%, 0) | 240ms, delay 0ms | steps(6) | CSS, CDP |
| 2 | Page load | pill menu width | narrow to 30.75rem | 520ms, delay 0ms | spring linear curve | CSS, CDP |
| 3 | Page load | pill menu translate | offset to settled | 360ms, delay 0ms | spring | CSS |
| 4 | Always | menu cursor opacity keyframe | opacity 1 to 0 at 50% | 1000ms infinite, delay 0ms | step-end | CSS, CDP |
| 5 | Always | heart scale keyframe | scale 1 to 1.1667 double thump | 6000ms infinite, delay 0ms | step-end | CSS, CDP |
| 6 | Hover logo | wordmark letters transform, opacity | translateX(-0.9375rem), opacity 0 to none, opacity 1 | 520ms transform, 80ms opacity, stagger index times 16ms | spring, linear | CSS |
| 7 | Leave logo | wordmark letters transform, opacity | settled to collapsed | 120ms transform, 90ms opacity, stagger index times 6ms | ease-in, linear | CSS, CDP |
| 8 | Hover button | button transform | rest to lifted | 360ms, delay 0ms | spring | CSS |
| 9 | Press button | button transform | to translate(3px, 3px), no transition | 0ms | none | CSS |
| 10 | Hover button glyph | glyph fly keyframe | out diagonal, teleport, spring home | 680ms, delay 0ms | cubic-bezier(0.5, 0, 0.9, 0.5) then step-end then spring | CSS |
| 11 | Hover link row | row glyph fly keyframe | out, teleport, spring home | 600ms, delay 0ms | same three-phase | CSS |
| 12 | Hover text link | underline background-size | 0 to full width | 200ms, delay 0ms | steps(5, end) | CSS |
| 13 | Open menu panel | drop grid-template-rows | 0fr to 1fr | 320ms, delay 0ms | cubic-bezier(0.2, 0.7, 0.1, 1) | CSS |
| 14 | Open menu panel | panel links rise keyframe | opacity 0, translateY(10px) to opacity 1, none | 480ms, delay 90ms plus index times 35ms | spring | CSS |
| 15 | Toggle theme switch | switch transform | left to right | 560ms, delay 0ms | spring | CSS |
| 16 | Load, hero lines | headline line units transform | translateY(110%) to 0 | 800ms, stagger line times 70ms, 35ms on small screens | cubic-bezier(0.2, 0.7, 0.1, 1) | CSS, CDP |
| 17 | Scroll into view | section blocks opacity, transform | opacity 0, rise 24px to opacity 1, none | 700ms opacity, 900ms transform, delay 0 to 140ms by element | cubic-bezier(0.2, 0.7, 0.1, 1) | CSS, CDP |
| 18 | Scroll into view | split heading words transform | masked below to settled | 800ms, stagger word times 45ms | cubic-bezier(0.2, 0.7, 0.1, 1) | CSS, CDP |
| 19 | Hover service row | title fill clip-path keyframe | inset(-3em 100% -3em 0) to inset(-3em 0) | 280ms, delay 0ms | steps(7, end) | CSS |
| 20 | Leave service row | title fill drain keyframe | inset(-3em 0) to inset(-3em 0 -3em 100%) | 200ms, delay 0ms | steps(5, end) | CSS |
| 21 | Activate service row | info block opacity, transform keyframe | opacity 0, translateY(0.5rem) to opacity 1, none | 360ms, delay 0ms | steps(4, end) | CSS |
| 22 | Process in view | step rule transform | scaleX(0) to scaleX(1) | 400ms, delay 200ms plus index times 120ms | steps(8, end) | CSS |
| 23 | Process in view | step content opacity | 0 to 1 | 240ms, delay 500ms plus index times 120ms | steps(3, end) | CSS |
| 24 | Tile in view | tile image clip-path, transform | inset(100% 0 0) to inset(0) | 480ms clip, 600ms transform, delay 0ms | steps(6), type ease | CSS |
| 25 | Tile in view | caption plate clip-path | inset(0 100% 0 0) to inset(0) | 240ms, delay 420ms | steps(4, end) | CSS |
| 26 | Hover tile or app | media transform | scale(1) to scale(1.04) | 560ms in, delay 0ms | spring | CSS |
| 27 | Leave tile or app | media transform | scale(1.04) to scale(1) | 420ms, delay 0ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS |
| 28 | Hover tile badge | first glyph transform | 0 to translateX(150%) | 170ms, delay 0ms | cubic-bezier(0.5, 0, 0.9, 0.5) | CSS |
| 29 | Hover tile badge | second glyph transform | translateX(-150%) to 0 | 430ms, delay 170ms | spring | CSS |
| 30 | Leave tile badge | glyph return transform | swapped to rest | 420ms delay 120ms, exit 160ms | spring, ease-in | CSS |
| 31 | Hover project row | preview plate opacity | 0 to 1 | 120ms, delay 0ms | linear | CSS |
| 32 | Hover client row | row padding | rest to nudged right | 160ms, delay 0ms | ease, unspecified in source | CSS |
| 33 | Badge in view | badge clip-path, image opacity | clipped to open, opacity 0 to 1 | 360ms clip, 200ms opacity, delay 0ms | steps(6, end), steps(3, end) | CSS |
| 34 | Page navigation | pixel veil mask keyframe | checkerboard mask to clear | 360ms, delay 250ms | step-end | CSS |
| 35 | Load, page top | top block lines rise keyframe | translateY(calc(100% plus 0.35em)) to none | 800ms, stagger line times 70ms | cubic-bezier(0.2, 0.7, 0.1, 1) | CSS |
| 36 | Load, page top | top block siblings fade keyframe | opacity 0.001 to 1 | 700ms, delay 250ms | cubic-bezier(0.2, 0.7, 0.1, 1) | CSS |

Library note: script chunks contain a Lenis smooth-scroll implementation
and nineteen IntersectionObserver usages; there is no GSAP, no
ScrollTrigger, and no spring physics library, because the spring is the
sampled linear easing above. Free alternative: implement reveals with
IntersectionObserver and native scrolling, which reproduces every timing
here; if smooth scrolling is wanted, the open-source Lenis package is the
matching choice. The hero pixel canvas is hand-written 2D canvas, not
WebGL.

Reduced motion: with data-motion set to reduce, every animation is removed
and transitions on buttons, switches, glyphs, the pill menu, underlines,
headline lines, tiles, badges, and reveal blocks are removed, with final
states applied immediately, including opacity 1 on process content and no
transform on media. The heart and cursor stop. Keep the content fully
visible in that mode; nothing may remain hidden waiting for a reveal.

Scroll behaviour: smooth scrolling through Lenis when enabled, respecting
reduced motion by falling back to native scroll; reveals fire once when
elements enter the viewport; the footer is uncovered by the 100vh bottom
margin on the main column rather than by any scroll-linked transform.

## Responsive

Breakpoints: 64rem (1024 pixels) is the main divide, with 47.99rem,
63.999rem, 79.999rem, 89.999rem, and 100rem adjustments, plus hover-none
and hover-hover queries. At 64rem and wider the page padding token rises
from 1rem to 2.5rem, the pill menu is 30.75rem wide, project tiles use
their per-tile heights in the asymmetric grid, and services rows show the
fill highlight on hover. Below 64rem the pill menu spans calc(100vw minus
2rem), navigation moves into the drop panel, headline line stagger drops
from 70 to 35 milliseconds per line, tiles are 20rem tall in one column,
process steps stack, and the client list stays one column. Rendered mobile
check at 390 by 844: H1 computes to 48 pixels with no horizontal overflow.
Hover-only effects, including the wordmark letters, tile scale, and service
fill, must also trigger on focus-visible and must not hide content on
touch devices, where hover is none.

## What does not exist

No video element and no background video anywhere. No carousel, no
auto-playing slideshow, no marquee, no parallax layers, no WebGL scene, no
cursor follower, no preloader percentage, no cookie banner on the homepage,
no newsletter form, no pricing table, no testimonial slider, and no chat
widget. The only infinite animations are the six-second heart beat and the
one-second menu cursor blink. There is no GSAP and no scroll-jacking
beyond optional smooth scrolling.

## Build

One HTML file. Head: charset, viewport, title Fjord Pixel Atelier,
description meta, and the embedded stylesheet with the colour, padding,
dot, spring, and type-ease tokens from section 1. Fonts: a Geist-like
grotesque and mono, a dotted display face, and a heavy grotesque, each with
system fallbacks and display swap. Body order: skip link, fixed pill menu
with wordmark letters as individual elements, main column containing hero
with canvas and dot overlay, about, services, process, projects, apps,
clients, then the fixed footer behind the main column. JavaScript at the
end of body: hero pixel canvas sized to the hero with pixelated rendering
and pointer response, pixel counter, hide-picture toggle, menu open and
close with the drop panel, theme and motion preference handling writing
data-theme and data-motion attributes, IntersectionObserver adding the
in-view class with per-element delay variables, service row fill and drain
classes on hover, focus, and active band, split-heading word wrapping, and
optional Lenis smooth scroll disabled under reduced motion. Split headline
lines and heading words in markup or script so stagger indices are explicit
custom properties.

## Verify

Check at 1920 by 1000, 1280, 1024, 768, and 390 by 844: no horizontal
overflow, H1 near 48 pixels at the mobile size, pill menu centred and
inside the viewport. Reload and watch the pill menu drop in six steps over
240 milliseconds while its width springs over 520 milliseconds; confirm the
cursor blinks each second and the heart double-thumps every six seconds.
Hover the wordmark and confirm letters spring in at 16 millisecond stagger
and collapse at 6 millisecond stagger. Scroll slowly and confirm section
blocks rise with 700 millisecond opacity and 900 millisecond transform in
type ease, split words stagger at 45 milliseconds, tiles clip open in six
steps with the caption plate 420 milliseconds later, and process rules
draw in eight steps before content fades in three. Hover a service row and
count seven fill steps in 280 milliseconds and five drain steps in 200
milliseconds. Hover a tile and confirm media scale 1.04 with the badge
glyph swap timing. Scroll to the end and confirm the footer is uncovered
by the main column. Enable reduced motion and confirm the heart, cursor,
reveals, fills, and scales are all gone with content fully visible. Tab
through the page and confirm focus-visible mirrors every hover effect.
