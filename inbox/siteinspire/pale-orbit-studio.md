---
title: Pale Orbit Studio
sourceUrl: https://wearebright.studio/
siteType: Agency & Studio
author: tole
tags: digital studio, split screen, project carousel, drag interface, editorial portfolio
---

# Pale Orbit Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding a
fictional digital studio homepage as a single self-contained page. Work from
this specification alone. Every brand, person, client, project, place, award
and line of copy below is invented for the replica; do not substitute any real
studio, client or campaign.

## Goal

Build the homepage of Pale Orbit, a small fictional digital studio based in
the invented harbour town of Port Sable. The page is a split-screen
experience: a pale editorial column on the left carries the studio story,
services, awards and an oversized wordmark, while a black project column on
the right carries a draggable, vertically scrolling carousel of case-study
thumbnails. A narrow drag bar on the seam between the two columns lets the
visitor widen or narrow the split. Opening a project expands a dark case-study
overlay; "Start a project" and "Careers" slide in full-height form drawers
from the left. The whole page should feel like a printed annual report that
happens to move: hairline rules, uppercase micro-labels, huge grotesque
lettering, and restrained, precisely timed motion.

## Rules

- One page, no routing library required; drawers and the case overlay are
  in-page states.
- Use only the seven measured colours listed in §1. Pure black and pure white
  may be described and used as plain black and white where the specification
  says so; do not introduce any other hex value anywhere.
- Type is described by character only. Do not load or name any proprietary
  typeface; pick freely available grotesque and serif faces that match the
  described character.
- All imagery is a labelled placeholder box (for example "Placeholder:
  project cover, harbour at dusk, 4:3"). No external images, no stock URLs,
  no embedded third-party media.
- The only links are in-page anchors and fictional addresses on the .example
  domain, such as hello@pale-orbit.example. Never link to a real site.
- No cookie banner, consent bar, newsletter pop-up or chat widget of any
  kind. Nothing on the page asks for tracking consent.
- No invented motion timings: use exactly the durations in §8A. Where §8A
  says "not recorded", choose a calm default and do not present it as
  measured.
- Keep corners essentially square. The only radii in the measured design are
  1px on a small marker rectangle and 5px on a minor bottom edge; do not
  round cards, buttons or inputs.
- Text selection may be disabled on the carousel and drag bar only; body copy
  in the left column stays selectable for accessibility.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as written:

- Ink near-black `#0f0f0f` — primary text on pale ground, the oversized
  wordmark, hairline rules in form areas, the small start-a-project marker.
- Warm paper `#f7f7f2` — the left editorial column ground, pale text on the
  black project column, the wipe panel behind the "See work" label.
- Soft chalk `#fcfbf5` — case-study titles inside the dark overlay.
- Pale stone `#e1e1d1` — the contact drawer ground and its select dropdown.
- Dusty lilac `#e0dce5` — the careers drawer ground.
- Signal coral `#f77c68` — form validation errors only: error text, error
  input borders. Nowhere else.
- Muted olive `#5a563c` — the translucent hover wash over the left and right
  columns when the pointer rests on a column edge.

Pure black is the page ground behind everything, the intro overlay, the
project carousel mask and the drag bar; pure white appears sparingly for
close glyphs and small labels on black. A mid grey, described in words only,
is used for the oversized vertical navigation ghost text behind the project
column. No gradients except a barely-there fade at the top of the select
dropdown into the pale stone ground, and the darkening wash over video
placeholders.

Type character. The workhorse is a neutral grotesque sans with tight,
even colour, used at weight 400 for body and labels and 500–700 for
headings and the wordmark. Micro-labels are 14px on a 15.31px line height,
uppercase, letter-spacing about 0.77px. Body copy sits around 20–26px.
Section leads reach about 51px. The form drawer title is about 132px with
-1px letter-spacing, weight 500, line height 1. The oversized wordmark is
set at a nominal 393px, weight 700, uppercase, letter-spacing -0.05em, line
height about 1.46 in its container, scaled to fill its column width — treat
it as fluid display type that always spans the column, never as fixed 393px
text on small screens. A contrasting old-style serif with soft bracketed
serifs is reserved for case-study titles at about 32px, letter-spacing
0.2px, line height 1.2, and for the large form submit label at about 40px.
A third, lighter grotesque cut may be used for the rotating prompt line in
the header. Fluid sizing: several display sizes interpolate with viewport
width between the breakpoints in the Responsive section; the vertical ghost
navigation text is sized at 6vw, uppercase, weight 500, line height 1.5.

Layout grid. An 18-column fluid grid with narrow gutters. The left column
content is inset by roughly one column on desktop; the awards list occupies
about eight columns offset by one. Hairlines are 1px solid ink or black.
Vertical rhythm is generous: about 80px above the services strip, 60px under
centred section titles, 25px under each award row, 120px of breathing room
at the foot of the left column before the split seam resumes.

## Intro overlay

On first load a fixed, full-viewport pure-black overlay covers everything,
centring the studio wordmark in warm paper, uppercase, weight 700, fluid
display size, positioned dead centre of the viewport. It is a brief title
card, not a loading spinner: no percentage, no progress bar, no "loading"
text. After the page is ready the overlay leaves and the split screen is
revealed, with header elements, the intro paragraph and the drag bar
settling in as a staggered group (the three intro groups are: header and
intro text first, then secondary labels, then the drag bar). The exact
overlay exit duration was not recorded; keep it under a second and do not
block interaction once it has gone. The overlay must never reappear on
drawer open, project open or resize, and it must be removed from the
accessibility tree once hidden.

## Header strip

Above the left column sits a slim header row on the warm paper ground,
divided from the content by a 1px hairline. Left: a small square marker
rectangle, 7px wide by 10px tall, ink near-black, 1px radius, followed by
the uppercase micro-label "Start a project" as a button that opens the
contact drawer. Next to it, on wider screens only, a rotating prompt line in
the lighter grotesque cut cycles through playful fictional invitations such
as "Let's chart a course!", "Let's build a lighthouse!", "Let's tune the
tide!", "Let's map the shallows!" — one at a time, replacing the previous
line. Right side of the header: the contact address
hello@pale-orbit.example as an uppercase micro-label link, and a "Careers"
button that opens the careers drawer. Every header link carries an animated
underline: a 1px ink rule that grows from the left on hover and exits to the
right on leave, 300ms each way (see §8A). On mobile the rotating prompt is
hidden and the header compresses to the marker, "Start a project", and
"Careers".

## Left editorial column

The left column is a warm paper panel that scrolls independently of the
project column on desktop. Its first block is the studio introduction: a
short paragraph in body size stating that the fictional studio crafts digital
presence for cultural institutions, independent publishers and small brands,
working from Port Sable for clients in invented places such as the Isle of
Maren and the city of Vesskar. A second, smaller paragraph follows with
practical detail: founded in an invented year, a team of nine, working in
three languages. Both paragraphs are left-aligned, ragged right, no
hyphenation.

Below the introduction, a centred uppercase section title "Who we are" with
60px of space beneath it, then a lead paragraph at about 51px, left-aligned,
summarising the studio's approach in two or three sentences of invented copy.
A following body paragraph expands on process: research, art direction,
interface design, development and sound, in that order.

## Services strip

A full-width strip inside the left column, about 80px below the preceding
block, headed by an uppercase micro-label "What we do". Beneath it, a
horizontally auto-scrolling marquee of service names separated by small
markers: "Creative ideas", "Art direction", "Web design", "Web
development", "Sound design", "Video editing", "Multimedia guides". The
marquee loops continuously, can be dragged by pointer or touch, and pauses
its auto-motion while dragged, resuming afterwards. Items are body-size,
uppercase, ink on paper, on one line with generous spacing; the strip is
clipped at the column edges with no visible scrollbar. The marquee speed is
a slow constant drift; its exact measured speed was not recorded, so choose
a calm pace and keep it identical in both directions of drag release.

## Awards list

A centred uppercase section title "Awards", then a list of fictional award
rows, each row topped by a 1px black hairline, set in 14px uppercase
micro-label type with 25px of padding below the text. Each row has three
parts: an invented award name (for example "Harbour Design Prize — Site of
the Day"), the fictional project it was given for, and an invented year.
Six to eight rows. Rows are links to the corresponding case overlay where a
matching project exists; hovering a row triggers the same 300ms underline
grow-and-exit as the header links. No logos, no trophy icons, no badges —
text and hairlines only.

## Oversized wordmark and footer

Near the foot of the left column the wordmark "PALE ORBIT" is set as fluid
display type spanning the full content width, ink near-black on warm paper,
uppercase, weight 700, letter-spacing -0.05em. It may be rendered as inline
SVG letterforms or as text scaled with viewport units; either way it must
touch both column edges and never wrap. Below it, the footer row: left, a
copyright micro-label "© Pale Orbit Studio 2026"; centre, a "Cookie policy"
text link to an in-page anchor (a plain text page state is acceptable; the
link itself is just a label, and no consent banner exists anywhere);
right, the contact address hello@pale-orbit.example again and a "Careers"
button. Footer items use the animated underline on hover. The left column
ends with about 120px of empty paper before the seam.

## Right project column and drag bar

The right column is pure black and holds the project carousel: a vertical
stack of case-study thumbnails, each a labelled placeholder box in 4:3 or
16:10 with the fictional project title beneath it in uppercase micro-label
type, warm paper coloured, centred, with 15px of space above the title.
Behind the stack, oversized vertical ghost text at 6vw, uppercase, mid grey,
spells the current section word and changes as the carousel moves. The stack
scrolls vertically with momentum; the centred project is enlarged to about
1.25 scale at full opacity while neighbours sit at reduced opacity, and
moving between projects animates scale and opacity over 500–600ms (see §8A).
Hovering a thumbnail fades the others toward 30 percent opacity over 250ms
while the hovered one stays full. A top and bottom black mask fade the stack
into the column edges. Each thumbnail is a button that opens that project's
case overlay.

On the seam between the columns stands the drag bar: a 60px-wide invisible
grab zone translated 30px over the seam, containing an 18px-wide black rail
at its right edge. Inside the rail, two vertical 2px warm-paper bars, 70px
tall, sit near the top, and a black cover panel loops over them on a 10
second cycle (see §8A), so the bars appear to be wiped away and revealed.
Near the bottom of the rail, a rotated micro-label reads "Drag" reading
bottom-to-top, warm paper on black. The cursor is a grab hand over the zone
and grabbing while dragging. Dragging horizontally resizes the split: the
left column can grow to dominate or shrink to a sliver, and the right column
takes the remainder; releasing leaves the split where it was dropped, with a
short momentum settle. Clicking the bar without dragging toggles between a
wide-left and wide-right preset. On touch devices a wider 90px variant of
the bar is used; below 1024px the mobile bar is hidden and the layout stacks
instead (see Responsive).

While the pointer rests on either column, a translucent muted-olive wash
fades in over that column's edge zone; it is pointer-transparent and never
blocks clicks. Its fade duration was not recorded separately from the
general 250ms opacity transition; use that.

## Project case overlay

Opening a project expands a dark overlay over the project column (and, on
narrow screens, the whole viewport). At its top, the project title in the
old-style serif at about 32px, soft chalk coloured, followed by a lead
paragraph in warm paper. A metadata table lists Role, Client, Year and
Recognition as uppercase micro-labels with values beside them, separated by
hairlines; a "See live" link points to a fictional .example address. Below,
a centred micro-label "Scroll to read case study" with 1px letter-spacing,
then a vertical sequence of labelled placeholder image boxes in alternating
widths — full width, then a row of three narrow boxes, then full width —
with short captions. A video placeholder may appear with a mute toggle: a
small uppercase label that cross-fades and shifts 10px vertically over 200ms
when toggled, and a dark wash at 75 percent black over the placeholder on
hover revealing the toggle. A close glyph in pure white, 20px, with 26px of
padding, sits at the top right and returns to the carousel, restoring the
previous split and scroll position. Placeholder images fade and settle from
a slight scale to rest over 500ms as they load or enter.

## Contact drawer

"Start a project" slides a full-height drawer in from the left over the
page, pale stone ground, maximum width the viewport minus 25px, internally
scrollable, with a black close glyph at the top right. The drawer title is
"Start a project" at about 132px, weight 500, -1px letter-spacing, with
140px of space below it. A subheading at 40px introduces the form. Fields,
grouped under uppercase micro-label headings "Contact info" and "Project
info": first name, last name, email, type of project (a custom select whose
dropdown is pale stone with a 1px ink border, the focused item inverted to
warm paper text on ink), project deadline, and a project description
textarea. Inputs are transparent with only a bottom hairline, body-size
text, square corners. Required fields are marked with an asterisk. On
submit with errors, the offending inputs and their messages turn signal
coral, with messages such as "This field is required." and "Email is
incorrect" in 14px light type. The submit button is the old-style serif at
40px with 1px letter-spacing, full width, with a pale stone overlay panel
behind the label that scales horizontally on hover over 300ms. Form fields
fade in with a stagger of 80ms between fields, each fade 400ms, when the
drawer opens. A successful submit replaces the form with a confirmation:
"SENT", "Thank you for your message!", "We tend to respond within two
business days." and a Close button. The drawer slide duration itself was
not recorded; use a calm ease and state nothing about it being measured.

## Careers drawer

"Careers" opens the same drawer shell on the dusty lilac ground. Title
"Careers" at the same display size, a short invented paragraph about the
fictional studio looking for curious collaborators, then a "Current
openings" micro-label heading and a list of invented roles — for example
"Interaction Designer", "Creative Developer", "Producer" — each row a
hairline-topped line with the role name left and an "Apply" link right,
pointing to careers@pale-orbit.example. Rows use the animated underline on
hover. If there are no openings in a given build, the list area shows one
line of invented copy inviting speculative applications to the same
.example address; never show a real job board link.

## §8A Motion Table

Rendered capture evidence (desktop 1440x900 and mobile 390x844, scroll, hover
and non-anchor click passes): on desktop the drag-bar cover loop was running
at 10000ms, infinite, with keyframe easings cubic-bezier(1, 0, 0, 1) at the
0%, 22%, 42%, 60% and 100% stops, and its sampled transform moved between
translateY(80px) and translateY(-5px) across the cycle, matching the
stylesheet stops. On mobile the two "See work" wipe loops were running
together at 10000ms, infinite, same keyframe easing at the same stops. A
500ms ease-out opacity transition on a custom scrollbar track was also
observed on both viewports; that is a scrollbar artifact, excluded from the
genuine motion count and not part of the design to replicate. No other
rendered animations started during the capture window, so script-driven
motion below rests on measured script literals, and anything beyond that is
not recorded.

Measured CSS transitions (homepage stylesheet only): opacity 250ms ease-out;
height 150ms ease-out; all-properties 150ms ease-out on small controls.

Measured CSS keyframe loops, each 10000ms, infinite, timing function
cubic-bezier(1, 0, 0, 1): the drag-bar cover wipes vertically — translateY
100% at 0%, -5px at 22%, held to 42%, -100% at 60%, held to 100%; the "See
work" wipe panel slides horizontally — translateX -120% at 0%, 0 at 22%,
held to 42%, 120% at 60%, held to 100% — with a companion panel running
-100% to 0 to 100% on the same stops. A width pulse keyframe (100% to 0 to
100%) exists for the start-a-project rule; its duration was not recorded in
the stylesheet and must not be invented.

Measured script timings (duration literals in the page script, converted to
milliseconds): header and footer underline grow and exit 300ms,
power1.inOut easing; border redraw on section links 800ms in, 400ms out,
power1.inOut; project thumbnail hover fade 250ms, power3.in for the dimming
thumbnails; disabled-project settle 350ms, power2.out; carousel centre
project scale and opacity 600ms, neighbours 500ms, power3.out family; form
field fade-in 400ms with 80ms stagger, power1.inOut; submit overlay scale
300ms, power1.inOut; video placeholder fade and settle 500ms; mute label
cross-fade 200ms out and 200ms in with a 10px vertical shift, power1.in then
power1.out; image placeholder fade and settle 500ms, power1.out; sound
toggle hover opacity 300ms, power3.out; column preset change 1000ms,
power1.inOut. Easing names above are the script's own curve names; reproduce
their character (gentle quadratic/cubic ease-outs and in-outs) with any
equivalent curve.

Not recorded, do not invent: intro overlay exit duration; drawer slide
duration; services marquee drift speed; rotating prompt cycle interval;
drag momentum decay; ghost-text change timing. Choose calm defaults for
these and never describe them as measured.

## Responsive

Measured breakpoints in the stylesheet: 1680px, 1200px, 1024px, 992px,
768px, 576px, 376px and 375px, with the heaviest rule sets at 1680px,
1024px, 768px and 376px. Desktop above 1024px: the split screen with
independent column scrolling and the drag bar. At and below 1024px the
mobile drag bar is hidden, the columns stack — introduction and wordmark
first, project stack below — and the page scrolls as one document. At and
below 768px micro-labels stay 14px, the lead paragraph steps down from
51px, the form title steps down from 132px, and the awards list spans the
full width. At and below 576px header items compress and the rotating
prompt is hidden. At 376px and 375px the wordmark and form title take their
smallest fluid sizes and drawer padding tightens. Tablet behaviour between
769px and 1024px is breakpoint-inferred from the stylesheet rules, not
directly observed; state that honestly in any build notes. Both desktop (1440x900) and mobile (390x844) rendered captures succeeded, so the stacked mobile layout and the mobile "See work" wipe are observed, not inferred.

## What does not exist

No cookie or consent banner, no tracking notice, no newsletter pop-up, no
chat widget, no search box, no blog, no pricing table, no testimonial
carousel, no client logo wall, no map, no social feed embed, no
back-to-top button, no pagination, no language switcher, no dark-mode
toggle (the design is already split pale and black), no rounded cards, no
drop shadows except the faintest drawer edge, no gradients beyond the two
noted fades, and no real client, award, person or place names anywhere.

## Build

Build one self-contained page with semantic landmarks: header, main with two
column regions, footer inside the left column, dialogs or equivalent
accessible overlays for the case study and both drawers, with focus trapped
while open and Escape closing the topmost layer. Implement the split with a
draggable divider using pointer events, keyboard-adjustable with arrow keys
when focused, with sensible minimum column widths. The carousel uses native
scroll with scroll-snap assistance plus transform and opacity driven by
scroll position; do not hijack the wheel. The marquee is a duplicated list
translated in a loop, draggable, pausing on hover and on focus within.
Respect prefers-reduced-motion by disabling the marquee drift, the 10 second
wipe loops and the intro overlay animation, showing content immediately.
All placeholder boxes carry visible labels and descriptive alt-equivalent
text. Forms validate on submit and on blur, announce errors politely, and
never send data anywhere; the confirmation state is local only.

## Verify

Check, in order: the intro overlay appears once and leaves; the split drags
smoothly, click toggles presets, and keyboard arrows move the divider; the
carousel centres projects at 1.25 scale with neighbours dimmed, and hover
dims non-hovered thumbnails over 250ms; the drag-bar wipe and "See work"
wipe each complete a 10 second loop with the recorded stops; header, footer
and award underlines grow and exit in 300ms; the services marquee drifts,
drags and resumes; a project opens the case overlay and closing restores
scroll position; both drawers slide in, fields stagger in at 80ms
intervals, validation errors show in signal coral, and a valid submit shows
the confirmation; at 1024px and below the layout stacks with no drag bar;
at 390px wide nothing overlaps, the wordmark spans its column without
wrapping, and the form title fits; with reduced motion enabled, loops and
drift stop; and a text search of the built page finds no real brand, client
or place names, no external URLs, and no hex values beyond the seven in §1.
