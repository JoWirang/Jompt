---
title: Pellaro
sourceUrl: https://molamil.com
siteType: Agency & Studio
author: agot
tags: merger announcement, physics playground, three slides, matter-js, playful shapes
---

# Pellaro

## Role

You are a senior front-end engineer rebuilding a small, playful agency
announcement microsite as a single self-contained page. You work from measured
values, not impressions: every duration, easing curve, colour, size, and
physics constant in this specification was read from the served stylesheet,
the served script bundle, or a rendered animation capture of the reference
page. Where a behaviour could not be observed, this specification says "not
recorded" and you must not invent a value for it.

## Goal

Build a full-viewport, three-slide announcement page for a fictional design
studio, Pellaro, which is joining a larger fictional consultancy, Arclight.
The page has no scrolling document, no navigation bar, and no footer. Instead,
three centred text slides advance one at a time over a live two-dimensional
physics playground: dozens of soft, colourful geometric bodies tumble, stack,
and drift behind and in front of the words, react to the visitor's pointer,
slowly change their shapes and inner patterns on their own, and finally burst
apart when the last slide arrives. A hidden score game rewards bumping one
special body with the pointer body fifty times.

The page must feel like a toy, not a brochure: calm, large, underlined serif
headlines on white, springy physics, one repeated soft easing curve.

## Rules

- One page, three slides, one physics canvas layer, one score readout. Do not
  add a header, footer, menu, form, cookie banner, or any extra section.
- All copy is the fictional copy given in this specification, verbatim. Do not
  add client names, city names, prices, dates, or contact details.
- The two outbound buttons on the final slide link to
  https://pellaro.example/archive and https://arclight.example/home
  respectively, opening in a new tab. No other external links exist.
- No photographs and no people. The only imagery is two fictional wordmark
  placeholders and one cross symbol on the final slide, drawn as inline SVG
  text or simple shapes.
- No video anywhere: no video element, no background video, no animated image
  files. All motion is CSS transitions plus the physics simulation.
- Use the exact hex colours, pixel sizes, millisecond timings, and easing
  curve stated here. The single easing curve for every CSS transition on the
  page is cubic-bezier(0.075, 0.82, 0.165, 1); do not substitute ease,
  ease-out, or a spring library curve for any CSS transition.
- Physics constants are part of the design. Copy the densities, friction,
  restitution, forces, and body counts formula exactly as specified; tuning
  them "to feel better" is a defect.
- Text is not selectable anywhere on the page, and the page itself never
  scrolls. The slide column may scroll internally if content overflows a
  short viewport.
- Respect prefers-reduced-motion per the Responsive section; the reference
  records no such rules, so the fallback is this rebuild's requirement.
- Dependency-light: a 2D rigid-body engine (the reference embeds
  Matter.js; use the same MIT-licensed library from a CDN, or Planck.js)
  plus hand-written DOM code. No animation or carousel framework.

# Replica Specification

## §1 Palette and type

Colours, all measured from the stylesheet:

- Ink navy, used for all text, the arrow strokes, and the score:
  #22235b.
- Page background: #ffffff.
- Link and button base colour before the navy override: #333333 (in practice
  the navy wins on the body, so visible text is navy).
- Shape theme colours, six rotating palettes of three layers each (outer
  shape, first inner layer, second inner layer):
  - Theme 0: outer #1600ff, inner one #a2e2fe, inner two #fb7155.
  - Theme 1: outer #fee335, inner one #fb7155, inner two #ffdce8.
  - Theme 2: outer #fb7155, inner one #fee335, inner two #1600ff.
  - Theme 3: outer #fb7155, inner one #ffdce8, inner two #1600ff.
  - Theme 4: outer #ffdce8, inner one #fb7155, inner two #fee335.
  - Theme 5: outer #a2e2fe, inner one #1600ff, inner two #fb7155.
- Button disc colours: pale sky #a2e2fe for the first button in a row, coral
  #fb7155 for the second button on the final slide (the "orange" variant).
- The physics canvas itself is transparent; bodies are DOM elements, not
  canvas drawings, so the canvas layer shows nothing but still exists as the
  engine render surface at pixel ratio 0.5.

Typography:

- Headlines use a transitional serif stack (a licensed serif in the
  reference; use "Times New Roman", Times, "Bookman Old Style", serif as the
  free fallback stack), weight 500, line-height 1.4, letter-spacing -0.01em,
  and a permanent underline. The underline is part of the look: every
  headline is underlined at rest, not on hover.
- Body copy, buttons, and labels use a neutral grotesque sans stack (Verdana,
  Geneva, sans-serif as the free fallback), weight 400.
- The root font size is 62.5 percent, so 1rem equals 10px at default browser
  settings. All rem values below assume that.
- Headline size: 3rem (30px) below a 375px viewport width; fluid between
  375px and 768px via calc(3rem + (3500vw - 13125px) / 393); fixed 6.5rem
  (65px) and centre-aligned at 768px and wider. A rendered capture at a
  390px-wide viewport measured the headline at 31.3359px, which matches the
  fluid formula.
- Paragraph size: 1.5rem (15px), line-height 1.8, margin-top 1em; fluid
  between 375px and 768px via calc(1.5rem + (260vw - 975px) / 393);
  1.76rem (17.6px) and centre-aligned at 768px and wider.
- Button label size: 1.6rem (16px), line-height 1; fluid between 375px and
  768px via calc(1.6rem + (160vw - 600px) / 393); 1.76rem at 768px and
  wider; white-space nowrap.
- Score size mirrors the headline scale: 3rem, the same fluid formula, and
  6.5rem at 768px and wider; the emoji inside it is 0.85em.

## §2 Page shell and layering

The document is a fixed stage. Both html and body are position fixed, width
and height 100 percent, background #ffffff, colour #22235b, overflow-x
hidden, and user-select none with the important flag. The body margin and
padding are zero.

Inside the body sits one wrapper, position relative, width and height 100
percent, display flex, justify-content center, box-sizing border-box. The
wrapper holds three layers:

1. A touch area: position absolute, top 0, width and height 100 percent,
   z-index 0. It exists to receive forwarded touch events for the physics
   pointer constraint on touch devices.
2. The slide column: position relative, width 100 percent, max-width 740px,
   height 100 percent, z-index 2, overflow-y auto. Slides stack absolutely
   inside it.
3. The playground: a figure element, position fixed, left 0, top 0, width
   and height 100 percent, z-index 10, pointer-events none, overflow
   hidden. The physics canvas and every shape body live here, above the
   words. Because pointer-events is none on the layer but auto on each body
   element, shapes never block the buttons, yet the pointer constraint still
   tracks movement over the whole window.

No other chrome exists. The score readout belongs to slide one only (§6).

## §3 Slide one: the tease

The first slide is a section with class "slide". Like every slide it is
position absolute, display none until shown, flex-direction column,
justify-content center, min-height 100 percent, width 100 percent, padding
0 40px, and pointer-events none; only its button re-enables pointer events
while the slide is active.

Its content block contains, in order:

- Headline: "We're no longer just Pellaro" (use a typographic apostrophe).
- A buttons row (see §7) holding one button labelled "Tell me more!".
  Activating it advances to slide two.

Below the content, still inside the slide, sits the score figure: a
sunglasses emoji span followed by an empty number span. It is positioned
absolute, bottom 40px, colour #22235b, opacity 0 at rest, with a 500ms
opacity transition on the standard curve. At 768px and wider it is centred
with left 50 percent and translateX(-50 percent). It only becomes visible
when the score game is won (§6), and it fades out again when the slide is
completed.

Entrance choreography for slide one: on load the slide receives the display
class immediately; after an 800ms delay it receives the active class, and its
content transitions from opacity 0, translate3d(0, 20%, 0) scale(0.8) to
opacity 1, translateZ(0) over 1500ms on cubic-bezier(0.075, 0.82, 0.165, 1).
A rendered capture confirms exactly two 1500ms transitions on the content
element, one for opacity and one for transform, both on that curve, delay 0.
The physics bodies are already tumbling while the words rise and settle.

## §4 Slide two: the announcement

The second slide carries the classes "slide collider" (the collider class has
no stylesheet rules; it is a semantic marker only). Its content is:

- Headline: "Pellaro is joining Arclight".
- One button labelled "What is Arclight?". Activating it advances to
  slide three.

Arriving on slide two triggers the "Start" physics event (§8): the ceiling
wall is removed so bodies can rain and drift upward out of the top, every
body's gravity flag is switched on, the pointer body doubles in size on
non-mobile devices, and after 750ms five extra shape-mutation loops start,
so the playground visibly becomes busier while the visitor reads the news.

The slide itself appears with the display class at once, then receives the
active class after a 2000ms delay (slides two and three use 2000ms; only
slide one uses 800ms). Its content then runs the same 1500ms opacity and
transform entrance from translate3d(0, 20%, 0) scale(0.8). Meanwhile the
previous slide is marked completed: its content fades to opacity 0 over
1000ms with a 1000ms delay on the standard curve, its button slides to
translate3d(100px, 0, 0) and opacity 0 with pointer-events none, its score
fades to opacity 0, and after 2000ms the completed slide loses the display
class entirely. The overlap is intentional: the old words linger, fading,
while the new slide waits its two seconds, then rises.

## §5 Slide three: the explanation and exits

The third slide also carries "slide collider". Its content is, in order:

- A logo row: a flex row, width 100 percent, height 3.5rem below 375px,
  fluid between 375px and 768px via the same calc(3.5rem + (3500vw -
  13125px) / 393) formula, and 7rem tall with justify-content center at
  768px and wider; margin-bottom 3em. It holds three images with height 100
  percent and width auto: the Pellaro wordmark placeholder, a cross symbol
  at 40 percent height, translateY(75 percent), horizontal padding 20px,
  and the Arclight wordmark placeholder at 60 percent height,
  translateY(50 percent). The staggered baselines make the row feel
  hand-placed rather than aligned. Alt text: "Pellaro logo", "A cross
  symbolising that Pellaro is merging with Arclight", and "Arclight logo".
  Draw the wordmarks as simple navy SVG text; do not fetch real logos.
- Headline: "A consultancy for everything that's next".
- Paragraph, verbatim: "For years, we've been designing creative solutions
  for emerging technologies. Now, we've been presented with a unique
  possibility to do this at a much larger scale than we'd thought possible.
  To collaborate with the best people on designing everything that is next.
  That's why we're joining Arclight, a global consultancy merging strategy,
  design and technology."
- A buttons row with two link-buttons: "Visit the old studio site" with the
  pale sky disc, linking to https://pellaro.example/archive in a new tab,
  and "Visit Arclight" with the coral disc, linking to
  https://arclight.example/home in a new tab.

Arriving on slide three triggers the "Explode" event (§8): side walls and
floor are removed, gravity flags switch off, and every body receives a
magnitude-10 impulse, so the playground bursts outward and the stage empties
through the culling bounds behind the closing message. There is no way back.

## §6 The score game

One special body, created at the exact centre of the viewport (position
fractions 0.5, 0.5) with the largest size index, carries the role "point".
The pointer body (role "cursor", §8) colliding with it is the game: on every
collision-end event where one body is the cursor and the other is the point,
the score increments by one and the number span inside the score figure is
updated. If instead the point body ends a collision with the floor body
(role "ground"), the score resets to zero. When the score reaches 50 or
more, the score figure gains the show class and fades to opacity 1 over
500ms; below 50 the class is removed and it fades back out. The readout is
the sunglasses emoji plus the number, for example the emoji followed by 50.
Nothing else happens at fifty: no message, no confetti, no slide change.
Once slide three removes the floor, the reset can no longer occur. The game
is deliberately undocumented on the page; add no instructions for it.

## §7 Buttons

Buttons are the only interactive text elements. Each button is position
relative, height 45px, padding-left 45px, display flex, flex-direction
column, justify-content center, cursor pointer, outline none, transparent
background, and a 500ms transition of transform and opacity on the standard
curve, with will-change transform and opacity. The first button in a row has
margin-bottom 20px and padding-right 40px. The buttons row is display flex,
flex-wrap wrap, padding-top 1.5em; at 768px and wider it uses
justify-content space-evenly (a space-between declaration precedes it and is
overridden).

Each button contains a figure disc and a label span:

- The disc: position absolute, left 0, top 0, width and height 45px,
  border-radius 50 percent, background #a2e2fe (or #fb7155 for the coral
  variant), transition transform 500ms on the standard curve.
- The arrow inside the disc: position absolute, width 23px, height 1px,
  background #22235b, left 100 percent, top 50 percent, transform
  translate(-35%, -50%), transition transform 500ms on the standard curve.
  Its tail is a pseudo-element 1px wide and 14px tall at the left end,
  translateY(-50 percent); its head is a CSS triangle at the right end with
  border-width 5px 0 5px 10px, the left border coloured #22235b and the
  others transparent, transform translate(10%, -50%). The arrow therefore
  sticks out of the disc to the right, pointing at the label.
- The label: position relative, display block, padding-left 30px, weight
  400, line-height 1, nowrap, sized as in §1.

Hover, measured: disc to translateX(-10 percent), arrow to
translate(15%, -50%), both 500ms — the disc pulls left while the arrow shoots
right. No colour, underline, or scale change. Focus and active states are
not recorded; any focus style you add is your addition. Buttons accept
pointer events only while their slide is active (§4).

## §8 Physics playground

Engine setup. Create the engine with world gravity y set to 0; gravity is
applied manually per body (below). Create the renderer into the playground
figure with width and height equal to the window inner size, pixelRatio 0.5,
wireframes false, background transparent. Run the engine with its default
runner. The renderer canvas is styled width and height 100 percent with the
important flag.

Bodies. Shape sizes come from a size ladder chosen by viewport width: below
500px the ladder is 50, 50, 60, 80, 110; otherwise 60, 80, 120, 160, 200.
The number of ambient bodies is floor(innerWidth × innerHeight / (largest
size squared)) — for a 1440×900 window that is floor(1296000 / 40000) = 32
bodies; for a 390×844 phone, floor(329160 / 12100) = 27 bodies. Each ambient
body gets a random theme (0–5), a random shape from the four-shape list
(square, circle, one-side, pokeball), a random state (0–2), a random size
index, a random position across the viewport, a random angle, and a spawn
offset of minus 1.5 viewport heights in y, so the first bodies rain in from
above the stage. Its gravity flag starts false. One extra point body spawns
at the centre with the largest size (§6). One cursor body, a circle of
radius 50, density 0.2, friction 0.85, frictionAir 0.00001, restitution
0.5, collision category 1, starts at the origin and is dragged by the
pointer constraint.

Shape geometry. Circle shapes are true circles of radius size/2. Other
shapes are squares of side size with chamfered corners; the chamfer radius
per corner is a percentage of size: square 2,2,2,2; rounded-corners
20,20,20,20; one-side 96,2,2,2; two-sides-opposite 75,2,75,2;
two-sides-next 50,50,2,2; three-sides 50,50,2,50; pokeball 50,50,50,50.
Only square, circle, one-side, and pokeball are in the random rotation, but
the stylesheet and chamfer table define all seven shapes; implement all
seven so the mutation loop can be extended, and use the four in rotation.
Shared body options: density 0.1, friction 0.85, frictionAir 0.00001,
restitution 0.5, collision category 1.

DOM mirror. Every body has a DOM node: a div with class "body", draggable
false, data-theme and data-state attributes, and the shape class, containing
one div with class "shape". The body node is position absolute at top 0 left
0, width and height 200px, pointer-events auto. On every engine beforeUpdate
tick, each node is positioned with transform translate3d(x − 100px, y −
100px, 0) rotate(angle in degrees) scale(0.005 × size), using the node's
measured bounding width (200px) halved, and visibility set to visible. The
shape child fills the node; its two pseudo-elements are the inner layers,
centred with translate(-50%, -50%) and scaled by state: state 0 keeps both
at scale 0.001 (invisible), state 1 scales the first inner layer to 0.5,
state 2 scales the first to 0.65 and the second to 0.3. Pokeball is the
exception: its first inner layer is a half-disc, border-radius 0 0 200px
200px, height 100px, transform translate(-50%) scale(1). Shape classes set
border-radius on the shape and both layers: square 2 percent;
rounded-corners 20 percent; circle 50 percent; one-side 96% 2% 2% 2% with
the shape translated (-7%, -7%) and inner transform-origin 100% 100%;
two-sides-opposite 75% 2% 75% 2%; two-sides-next 50% 50% 2% 2% with the
shape translated translateY(-5%) and inner origin 50% 70%; three-sides
50% 50% 2% 50% with the shape translated (2.5%, -2.5%) and inner origin
100% 100%; pokeball 50 percent. Every shape property — border-radius,
transform, transform-origin, and inner-layer height — transitions over
500ms on cubic-bezier(0.075, 0.82, 0.165, 1). A rendered capture recorded 73
animation events on load and idle, all of them 500ms transitions of exactly
these properties on that curve, plus the two 1500ms content transitions;
that is the expected fingerprint of a correct build.

Manual gravity and culling. On each beforeUpdate tick, every body whose
gravity flag is on receives force.y += 0.002 × mass. Bodies beyond the
extended bounds — y greater than 1.2 × innerHeight, y less than −2 ×
innerHeight, x greater than 2 × innerWidth, or x less than −1 × innerWidth
— are removed from the world and from the body list. Note the asymmetry:
bodies may drift far above the stage before culling, which is what lets the
slide-two ceiling removal read as shapes floating away upward.

Walls. Four static rectangles: floor (role "ground", 100×200, density 1,
friction 0.1, frictionAir 0.00001, restitution 1), ceiling (100×200), left
wall (200×100), right wall (200×100). A throttled resize handler (250ms
throttle) sizes the canvas to the window and repositions and rescales the
walls: floor centred at (innerWidth/2, innerHeight + 100) scaled to span
the width; ceiling at (innerWidth/2, −100); left wall at (−100,
−innerHeight/2) scaled to three times the height; right wall at
(innerWidth + 100, −innerHeight/2), likewise. The handler also runs once at
startup.

Pointer interaction. A mouse constraint is created on the document body, or
on the touch area element if the device reports touch support. A separate
constraint ties the cursor body to the mouse position with length 0 and a
stiffness option misspelled in the reference bundle, so the engine default
stiffness applies; reproduce the effective behaviour, not the typo. Touch events
on the slide column and playground are intercepted in the capture phase,
cloned, and re-dispatched to the touch area, so dragging shapes works even
though the playground layer ignores pointer events. On touch start and on
mouse entering the body, the cursor body's collision mask is set to 1 (it
collides); on touch end and mouse leaving, the mask is set to 2 (it passes
through everything). Touch handling also requests fullscreen on the body if
fullscreen is enabled and none is active. On mobile devices the body gains a
"locked" class; no stylesheet rules for that class were recorded, so treat
it as a marker only.

Mutation loop. A self-rescheduling timer picks a random body that is
currently within the vertical viewport bounds, waits a random delay between
500ms and 3000ms, then either (with probability 0.65) changes that body's
shape to a different random shape from the four-shape list — swapping the
physics body for a new one at the same position, preserving angle, velocity,
role, size, and gravity flag, applying a small upward force of −0.025 × mass
unless the explode event has happened, and cross-fading the DOM class over
two animation frames — or (probability 0.35) steps its data-state up or down
by one within 0–2, so inner layers grow or shrink over the 500ms shape
transition. The loop then reschedules itself. One loop runs from startup;
slide two adds five more loops after 750ms with delay ranges 500–8000,
500–6000, 500–3000, 500–8000, and 500–6000ms, for six concurrent loops.

Slide physics events. Slide two fires "Start": remove the ceiling body and
clear its reference; on non-mobile devices scale the cursor body by 2×2;
after 750ms start the five extra mutation loops; set every body's gravity
flag on. Slide three fires "Explode": remove the left wall, right wall, and
floor, clearing their references; set a flag that suppresses the mutation
loop's upward force; set every body's gravity flag off; then on the next
animation frame apply to each body a force of magnitude 10, with force.x =
10 × cos(a) and force.y = 10 × sin(a), where a is atan of the vertical
offset to the centre divided by the horizontal offset to the centre,
converted to degrees before the cosine and sine are taken — reproduce the
formula as written, including the degree conversion, because it produces
the reference burst pattern.

## §8A Motion Table

Every row names its trigger, element and property, from-to values, duration,
delay or stagger, easing, and the source of the values. "CSS measured" means
read from the served stylesheet; "JS literal" means read from the served
script bundle; "CDP rendered" means observed in the rendered animation
capture; "not recorded" means the behaviour exists but its timing was not
observed and must not be invented.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Source |
|---|---------|--------------------|-----------|----------------------------|--------|--------|
| 1 | Page load | Slide 1 content, opacity + transform | opacity 0, translate3d(0,20%,0) scale(0.8) → opacity 1, translateZ(0) | 1500ms, delay 800ms before active class | cubic-bezier(0.075,0.82,0.165,1) | CSS measured + JS literal + CDP rendered |
| 2 | Advance to slide 2 or 3 | Incoming slide content, opacity + transform | opacity 0, translate3d(0,20%,0) scale(0.8) → opacity 1, translateZ(0) | 1500ms, delay 2000ms before active class | cubic-bezier(0.075,0.82,0.165,1) | CSS measured + JS literal |
| 3 | Advance | Outgoing slide content, opacity | opacity 1 → 0 | 1000ms, delay 1000ms; display removed at 2000ms | cubic-bezier(0.075,0.82,0.165,1) | CSS measured + JS literal |
| 4 | Advance | Outgoing slide button, transform + opacity | translate3d(0,0,0), opacity 1 → translate3d(100px,0,0), opacity 0, pointer-events none | 500ms, no delay | cubic-bezier(0.075,0.82,0.165,1) | CSS measured |
| 5 | Button hover | Disc figure, transform | translateX(0) → translateX(-10%) | 500ms | cubic-bezier(0.075,0.82,0.165,1) | CSS measured |
| 6 | Button hover | Arrow, transform | translate(-35%,-50%) → translate(15%,-50%) | 500ms | cubic-bezier(0.075,0.82,0.165,1) | CSS measured |
| 7 | Mutation loop shape change | Shape + inner layers, border-radius, transform, transform-origin, height | old shape radii/origin → new shape radii/origin | 500ms, loop delay random 500–3000ms (extra loops up to 8000ms) | cubic-bezier(0.075,0.82,0.165,1) | CSS measured + JS literal + CDP rendered (73 events, all 500ms) |
| 8 | Mutation loop state change | Inner layer 1 scale; inner layer 2 scale | state 0: 0.001/0.001 → state 1: 0.5/0.001 → state 2: 0.65/0.3 | 500ms | cubic-bezier(0.075,0.82,0.165,1) | CSS measured + CDP rendered |
| 9 | Score reaches 50 | Score figure, opacity | 0 → 1 (and back below 50) | 500ms | cubic-bezier(0.075,0.82,0.165,1) | CSS measured + JS literal |
| 10 | Slide completed | Score figure, opacity | 1 → 0 | 500ms | cubic-bezier(0.075,0.82,0.165,1) | CSS measured |
| 11 | Continuous | Each physics body node, transform | translate3d + rotate + scale updated every engine tick | per-frame, no CSS duration | physics integration, no easing | JS literal |
| 12 | Spawn | Ambient bodies | y offset −1.5 viewport heights, random angle → rain into stage under manual gravity once enabled | not recorded as a timed tween | physics integration | JS literal |
| 13 | Pointer drag | Cursor body via constraint, length 0, default stiffness | follows pointer, collides when mask 1, passes through when mask 2 | per-frame | physics constraint | JS literal |
| 14 | Arrive slide 2 ("Start") | Ceiling wall removed; cursor body scale; gravity flags on; five mutation loops added | scale 1 → 2 (non-mobile); loops start after 750ms | 750ms delay for loops; rest immediate | none (instant) | JS literal |
| 15 | Arrive slide 3 ("Explode") | Walls and floor removed; every body force | force magnitude 10 at computed angle, gravity flags off | next animation frame after arrival | none (impulse) | JS literal |
| 16 | Window resize | Canvas size, wall positions and scales | old bounds → new bounds | throttled at 250ms | none | JS literal |
| 17 | Touch start / move | Fullscreen request; touch forwarding to touch area | windowed → fullscreen if enabled | immediate | none | JS literal |

No keyframe animations exist anywhere in the stylesheet; there are zero
@keyframes rules. Every timed motion is a transition on the one curve, and
everything else is physics. If your build contains a keyframe animation, it
is wrong.

## Responsive

Breakpoints measured in the stylesheet: 375px and 768px for type and layout,
and a 500px width check in the script for the shape size ladder.

- Below 375px: headline 30px left-aligned, paragraph 15px left-aligned,
  button label 16px, logo row 35px tall left-aligned, score 30px at bottom
  40px left-aligned within the slide padding. Slide padding is 0 40px at
  every width, and the slide column caps at 740px, so on wide screens the
  words occupy a centred column while shapes use the full viewport.
- 375px to 767px: fluid type via the calc formulas in §1; alignment stays
  left. The rendered capture at 390×844 measured headline 31.3359px, body
  scroll height 844px, scroll width equal to inner width 390px — no
  horizontal overflow.
- 768px and wider: headline 65px centred, paragraph 17.6px centred, button
  label 17.6px, buttons row space-evenly, logo row 70px tall centred, score
  65px centred via left 50 percent and translateX(-50 percent).
- Below 500px viewport width the shape ladder is 50, 50, 60, 80, 110 and
  the body count formula divides by 110 squared; at 500px and wider the
  ladder is 60, 80, 120, 160, 200 dividing by 200 squared. The ladder is
  chosen once at load; resizing does not re-ladder existing bodies, it only
  resizes the canvas and walls (250ms throttle).
- The viewport meta sets maximum-scale 1.0 and user-scalable no in the
  reference. Reproduce the layout behaviour but do not disable zoom in your
  build; that is an accessibility correction, not a measured value.
- Reduced motion: the reference records no prefers-reduced-motion rules.
  In this rebuild, when the visitor prefers reduced motion, present all
  three slides' text statically in order, skip the physics playground and
  mutation loops entirely, remove the 800ms and 2000ms entrance delays, and
  set every transition duration to 0ms. The announcement must remain fully
  readable with no motion at all.

## What does not exist

- No navigation, header, footer, menu, or logo lockup outside slide three.
- No scrolling page, no scroll-triggered reveals, no parallax, no sticky
  elements; the document is fixed and the only scrollable region is the
  slide column on short viewports.
- No forms, inputs, search, newsletter, contact details, or email address.
- No video, no audio, no photographs, no people, no client list, no case
  studies, no portfolio grid, no team section, no prices, no dates.
- No previous-slide control, no progress indicator, no keyboard slide
  navigation recorded; keyboard behaviour beyond native button activation
  is not recorded.
- No keyframe animations, no loading spinner, no intro loader; bodies rain
  in while slide one fades up, and that is the whole entrance.
- No dark mode, no theme toggle; the six shape palettes rotate randomly,
  not by user choice.
- No cookie banner, modal, tooltip, accordion, tab set, or carousel.
- The score game has no instructions, no win message, and no reward beyond
  the emoji readout appearing at fifty.
- No source maps are published for the stylesheet or script bundle.

## Build

Build a single HTML file with embedded CSS and JavaScript, plus the physics
engine from a CDN. Structure:

1. Head: charset, viewport, title "Pellaro", description meta summarising
   the announcement in fictional words, the stylesheet implementing §1, §2,
   §5, §7 exactly, including the fluid calc formulas and the 375px and
   768px media queries. Set html font-size 62.5 percent and border-box
   sizing inherited by all elements and pseudo-elements.
2. Body: wrapper containing the touch area div, the slide column with three
   slide sections (the second and third also carrying the collider marker
   class), and the playground figure. Slide one contains the score figure
   after its content. Buttons on slides one and two call the advance
   function with the target slide index; slide three buttons are anchors
   with target blank.
3. Script order: feature detection for touch and mobile (a tiny hand-rolled
   check is fine; the reference used a detection library, but only its
   touch and mobile flags matter), the physics engine, then the application
   code: constants (size ladder, shape list, body options), engine and
   renderer creation, wall and body creation, DOM node creation, the
   beforeUpdate mirror and culling loop, the collision score handler, the
   pointer constraint and touch forwarding, the mutation loop, the resize
   handler, the slide state machine with its 800ms and 2000ms activation
   delays and 2000ms display removal, the Start and Explode events, and
   finally startup: initialise, run the engine, bind resize, position
   walls, start mirroring, start one mutation loop, show slide one.
4. Expose a tiny global API object with nextSlide and gotoSlide functions,
   mirroring the reference, so the buttons and any test harness can drive
   the slides. Advancing past slide three is not recorded behaviour; guard
   the index so it cannot exceed the last slide.
5. Keep the random elements random: theme, shape, state, size, position,
   and angle per body, and mutation timing and choice. Do not seed the
   random generator; every visit should differ. The counts and formulas,
   however, are fixed.
6. Keep renderer pixel ratio 0.5 and the will-change hints named in §7
   and §8; bodies are DOM elements, so the soft canvas is invisible.

## Verify

Check the finished page against these measurable criteria:

- Load: slide one content starts at opacity 0, scaled 0.8, shifted down 20
  percent; at 800ms the active class lands; by 2300ms the headline is fully
  opaque at rest. A rendered animation capture shows two 1500ms transitions
  (opacity, transform) on the content element, easing
  cubic-bezier(0.075, 0.82, 0.165, 1), delay 0.
- Idle: mutation transitions fire continuously, each 500ms on the same
  curve; expect dozens of events and zero keyframe animations.
- Advance: clicking "Tell me more!" marks slide one completed (content
  fades over 1000ms after a 1000ms delay, button slides 100px right and
  fades, display removed at 2000ms), slide two displays immediately and
  activates at 2000ms with the 1500ms entrance, the ceiling is gone, shapes
  drift up and out, the cursor body is twice its size on desktop, and after
  750ms shape mutations become visibly more frequent (six loops total).
- Advance again: slide three shows the logo row with the cross at 40
  percent height and the second wordmark at 60 percent height, both offset
  downward; walls and floor vanish; every body bursts outward with the
  magnitude-10 impulse and the stage slowly empties through the culling
  bounds; both exit buttons work and open new tabs.
- Buttons: hover pulls the disc left 10 percent and shoots the arrow from
  translate(-35%, -50%) to translate(15%, -50%), 500ms, no colour change.
- Score: bump the centre point body with the pointer fifty times without
  letting it end a collision on the floor; the sunglasses emoji and the
  number 50 fade in at bottom 40px over 500ms. Let it land on the floor and
  the count resets to zero and the readout hides.
- Counts: at 1440×900 there are 32 ambient bodies plus the point body plus
  the cursor body; at 390×844 there are 27 ambient bodies. Sizes come only
  from the correct ladder for the width.
- Responsive: at 390px wide the headline measures about 31.34px with no
  horizontal overflow; at 768px and wider the headline is 65px centred, the
  paragraph 17.6px centred, the logo row 70px, and the score centred. At
  320px the headline is 30px and the slide padding remains 40px per side.
- Palette: sampled shape colours come only from #1600ff, #a2e2fe, #fb7155,
  #fee335, #ffdce8, with text and arrows #22235b on #ffffff. No other hues.
- Absence checks: no scrollbar on the document, no selectable text, no
  video element, no keyframes in the stylesheet, no extra sections, and
  with prefers-reduced-motion emulated, all three slides' text is readable
  statically with no physics and no entrance delays.
