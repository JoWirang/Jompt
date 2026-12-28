---
title: Mossbrick Studio — Independent Brand Studio for Places
sourceUrl: https://wearefred.co.uk/
siteType: Agency & Studio
author: agot
tags: brand studio, placemaking, dark hero, showreel, menu overlay
---

# Mossbrick Studio — Independent Brand Studio for Places

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-screen studio homepage as a faithful, self-contained replica. You
work from measured values, not from taste: every colour, size, duration,
delay and easing in this specification was either rendered in a real
browser and recorded through the Chrome DevTools Protocol Animation
domain, measured in the served stylesheet, or read as a literal in the
served script. Where those sources disagree, the rendered value wins and
the disagreement is recorded in the motion table. Build the page so a
visitor who has never seen the reference still feels the same thing in
the first three seconds: a black field, a small blocky wordmark assembling
itself piece by piece, one quiet column of pale copy on the left, a film
frame waiting on the right, and a single word, Menu, holding the whole
navigation behind it.

## Goal

Produce one HTML page (plus its stylesheet and script, or a single file
with clearly separated style and script blocks) that reproduces the
reference homepage: a full-viewport black stage at 100dvh with hidden
overflow, a fixed header row carrying a block-letter brand mark at the
left and a Menu button at the right, a narrow hero copy column anchored
around the vertical middle of the screen, a showreel frame with a poster
placeholder and an explicit play label, a page-transition overlay made of
five vertical panels with the assembling mark centred on it, a custom
cursor orb that pulses over interactive surfaces, and a full-height menu
overlay that slides in from the right over a pale green field. All copy,
names, places and contact details are fictional. All photography and
film are labelled placeholder boxes. Nothing on the page may load from a
third-party host at runtime.

## Rules

- Fictionalise everything: the studio is Mossbrick Studio, its town is
  the invented Millharbour, its clients and projects are invented, and
  the only email address anywhere is hello@mossbrick.example, which must
  never sit at the end of a sentence followed by a full stop.
- No currency symbols or currency codes anywhere; if a fee or budget must
  be mentioned, write the amount in words.
- No telephone numbers, no real postal addresses, no real people.
- Media is placeholder only: every image or film area is a labelled box
  stating its role, aspect ratio and intended subject, for example
  "Placeholder: showreel poster, 16:9, aerial view of a new harbour
  quarter at dusk". Never hotlink, never embed an external player, and
  never autoplay sound.
- The showreel is click-to-load by design: before a click there is only a
  poster placeholder and a text label; after a click, swap in a second
  placeholder box labelled as the loaded film with native-looking
  controls drawn in markup. Do not fetch a real video file.
- Motion values are contractual. Use the exact millisecond durations,
  delays, staggers and cubic-bezier curves in section 8A. Do not round
  190ms to 200ms, do not substitute a generic ease-out for
  cubic-bezier(0.22, 1, 0.36, 1), and do not add entrance motion to
  elements the table leaves still.
- Respect prefers-reduced-motion: reduce. The reference stylesheet
  carries nineteen reduced-motion blocks; the replica must disable the
  intro assembly, the cursor pulse, the panel slide and every reveal
  under that query, landing directly on final states.
- Keyboard and focus behaviour are part of the replica, not polish: a
  skip link is the first focusable element, the Menu button exposes
  aria-expanded and aria-controls, the showreel trigger is a real button
  with a descriptive aria-label, and focus is visible on the black field
  with a two-pixel pale outline offset by three pixels.
- Keep the page honest about what does not exist, per the dedicated
  section near the end. Do not invent a footer, a client logo wall, a
  testimonial carousel or a newsletter form to fill space; the reference
  homepage is deliberately one screen.

# Replica Specification

## §1 Palette and type

Palette, measured from the served stylesheet custom properties and
declarations. Use these exact hex values; alpha variants are written as
eight-digit hex where the reference uses them.

- Stage black: #000000, the homepage background and hero field.
- Ink black: #101010, used for text on pale surfaces and pill buttons.
- Deep studio green: #013b13, the brand block colour, menu footer field
  and dark text accent. This is the single most repeated brand colour in
  the stylesheet after black and white.
- Pale studio green: #dcedcd, the light menu field and soft highlight.
- Paper green-white background: #eef1e7, the light-page background token.
- Surface: #f7f8f3, card and panel surface on light pages.
- Light grey column: #f3f3f3, the third-column background token.
- Text on light: #101712, with muted text #101712b8, hairline border
  #1017121f and strong border #1017123d.
- Accent green: #32684a, links and small accents on light surfaces.
- Ink token: #0d1310, near-black green for headings on light.
- Periwinkle menu variant: #cdd1fd, an alternate menu field colour.
- Oxblood menu footer variant: #590002, paired with the periwinkle.
- White at full strength #ffffff, and the working whites actually used
  on the black stage: #ffffffeb for primary copy, #ffffffd1 for
  breadcrumb and secondary copy, #ffffff80 for muted labels, #ffffff52
  for hairline rules on black, #ffffff14 for faint fills.
- Black alphas on light: #000000cc for menu ink on pale green,
  #000000a6, #00000080, #00000033 for rules, #00000014 and #00000005
  for washes.

The homepage itself is almost entirely #000000 with #ffffffeb copy and
#013b13 reserved for the mark blocks and menu; resist adding a gradient.
The black is flat, edge to edge, with no vignette and no noise texture.

Type. Two families only. The display face is a serif used for the hero
title, card titles and large labels; in the replica, load a free serif
with tight, slightly condensed proportions (for example Fraunces or
Newsreader from a public font host, or a local serif stack if the build
must be offline) and refer to it through a --font-display custom
property with a serif fallback. The text face is a neutral grotesque
sans used for body copy, meta labels and the Menu button; refer to it
through --font-sans with system-ui and sans-serif fallbacks. Never mix
in a third family for numbers or labels.

Measured type scale, from the stylesheet type tokens:

- Hero title, desktop: 34px font size, 37px line height, letter spacing
  about -1px, set in the display serif, width locked to 318px inside a
  321px copy column. It reads as a short paragraph of large serif, not
  as a poster headline; four to six lines is correct.
- Hero title, tablet (641px to 1024px): 30px on 32px line height.
- Hero title, mobile (640px and below): 26px on 28px line height. A
  rendered mobile pass at 390px wide measured the h1 at exactly 26px
  with no horizontal overflow, so treat 26px as rendered truth.
- Lead text: 34px on 37px desktop, 22px on 26px mobile, letter spacing
  -1px.
- Section label: 34px on 37px desktop, 22px on 26px mobile, letter
  spacing -1px.
- Body text: 12.5px on 21px line height desktop, 10px on 19px mobile.
  This is intentionally small; do not inflate it to 16px.
- Card title: 28px on 30px, letter spacing -1px, display serif.
- Card support text: 11.5px on 16px.
- Meta label: 10px on 19px, weight 700, sans.
- Meta value: 11px on 16px, sans.
- Page-hero variant (inner pages, for completeness): clamp(3rem, 9vw,
  7rem) on 0.92 line height, maximum width 12ch. The homepage does not
  use this size; do not promote the home title to it.

Layout tokens, measured: mobile gutter 15px, tablet gutter 28px, small
desktop gutter 37px, desktop gutter 52px; desktop rail width 484px,
which is also the desktop menu width; content pane maximum 1280px;
contained media width 544px; divider weight 0.5px; hero copy column
321px with title width 318px; gap between hero title and body 25px
desktop and 20px in the home variant, 18px on tablet; gap between body
and hero footer 23px; home desktop content anchor at 50dvh, meaning the
copy column is centred against the middle of the viewport rather than
pinned to the top; rail top padding on mobile 128px, bottom padding
58px; overlay header height when stacked 112px with the brand top at
47px and the toggle top at 53px.

Easing tokens, measured: --ease-io is cubic-bezier(0.22, 1, 0.36, 1),
the workhorse curve for panels, overlays and reveals; --ease-soft is
cubic-bezier(0.25, 0.46, 0.45, 0.94), used for small fades and the
registered-mark fade; the pill call-to-action curve is
cubic-bezier(0.7, 0, 0.3, 1) at 400ms. Keep these three curves distinct;
the page's character comes from the contrast between the long soft
landing of the first and the symmetrical snap of the third.

## §2 Stage and page shell

The root element is a section-like container with min-height 100dvh,
background #000000, colour #ffffffeb, position relative and overflow
hidden. There is no page scroll on the homepage at desktop size: the
whole composition, header, copy column and showreel frame, fits one
viewport, and the recorded capture scrolled ten steps of 900px without
revealing further homepage sections, which is consistent with a
single-screen stage. Set html and body margin to zero, background
#000000 so overscroll never flashes white, and scroll behaviour smooth
for in-page anchors only.

Layer order, back to front: hero media placeholder (full-bleed, behind
everything, object-fit cover, object-position 64% 50% so the subject
sits right of centre), copy section at z-index 2, showreel cluster,
fixed header, cursor orb, menu overlay, page-transition overlay. The
transition overlay starts covering the screen and leaves; it must never
trap pointer events after it has gone, so set pointer-events none and
visibility hidden once its exit completes.

A skip link reading "Skip to main content" is visually hidden until
focused, then appears at the top left on a #013b13 field with white
12.5px text and 10px by 14px padding, linking to the main landmark id.

## §3 Header and brand mark

The header is fixed to the top, full width, with the desktop gutter of
52px on each side (37px on small desktop, 28px tablet, 15px mobile).
Left: the brand mark, a blocky geometric wordmark built from nine
rectangular blocks and eight letter masks in the reference; in the
replica, draw the fictional Mossbrick mark as inline SVG: a row of
solid rectangles of varying widths in #013b13 on light surfaces and
#ffffff on the black stage, with the letters M O S S B R I C K knocked
out as masks, total height about 28px desktop and 22px mobile, wrapped
in a link with aria-label "Mossbrick Studio home". The mark is not a
text wordmark; do not set the studio name in a font and call it the
logo. The block-and-mask construction matters because the intro
animation assembles exactly those pieces.

Right: a Menu button, text only, reading "Menu", sans, about 12.5px,
colour #ffffffeb on black, with a small two-line icon beside the word
that morphs to a close cross when the overlay is open. The button has
no border, no pill background and no shadow in its resting state. Its
hit area is at least 44px tall. Between brand and Menu there is empty
black; there is no inline navigation row, no telephone number and no
call-to-action pill in the header. That emptiness is the design.

Two header variants exist in the reference, a desktop header shown above
1024px and a responsive header at and below 1024px, with the inactive
variant display none. Reproduce that switch at the 1025px breakpoint
rather than reflowing one header.

## §4 Hero copy column

The copy column sits left, starting at the desktop gutter of 52px,
width 321px, vertically anchored so its optical centre meets 50dvh.
It contains, top to bottom: the hero title in display serif at 34px on
37px, width 318px, colour #ffffffeb; a 25px gap; one body paragraph in
sans at 12.5px on 21px, colour #ffffffeb at reduced opacity (the
reference body rule uses opacity 0.76 over the column colour), width
321px; a 23px gap; and a small meta row if needed. Fictional copy,
matching the reference's structure and length but not its words:

Title: "An independent studio for brand, digital and place-making in the
built environment." That is the shape to keep: one sentence, lower-case
energy after the first word, no exclamation, no superlative. An equally
valid fictional alternative is "We make brands for streets, squares and
the people who will live on them." Pick one and keep it under about
ninety characters so it wraps to four or five lines at 318px.

Body: two sentences, about forty words, naming the fictional client
types: "We partner with developers, housebuilders and place-makers to
build distinctive brands, create digital experiences and bring new
neighbourhoods to life, from first sketch to final signage." Keep the
body visibly smaller and quieter than the title; the contrast between
34px serif and 12.5px sans is the hierarchy.

The title reveal is a scroll-heading reveal in the reference: lines rise
and fade as they enter. On the homepage it plays once on load after the
intro overlay leaves. Implement per-line spans with overflow hidden
wrappers if line splitting is available, otherwise a single block rise;
timing is in the motion table. Do not add a kicker, eyebrow label,
badge or scroll indicator above or below the column; none exists.

## §5 Showreel frame

Right of the copy column, occupying roughly the right third to right
half of the stage depending on viewport, sits the showreel cluster: a
frame stack with a poster placeholder, a reveal curtain panel over it,
a text label under or over the frame reading "[PLAY SHOWREEL]" in
bracketed capitals, and a full-frame button trigger. The bracketed
label is a distinctive detail; keep the square brackets and the
capitals, at meta size around 10px to 11px, letter spacing slightly
wide, colour #ffffffd1.

The poster placeholder is a 16:9 box labelled "Placeholder: showreel
poster, 16:9, aerial film still of a fictional harbour quarter, cranes
and new brick blocks at dusk", filled with a flat deep green #013b13 to
black duotone panel so the stage stays dark. Sizes in the reference run
from 100vw at and below 1024px to about 34vw above it; the mobile
variant is zoomable media, meaning a tap can enlarge it, so on small
screens give the frame full content width with the label beneath.

Interaction contract: the trigger button carries aria-label "Click to
view showreel. Playing loads an external film." and aria-expanded false.
On activation, the curtain wipes away, the poster placeholder is
replaced by a film placeholder box labelled "Placeholder: showreel film
loaded, ninety seconds, studio work montage" with drawn play, pause and
progress controls, aria-expanded becomes true, and focus moves to the
film region heading. A second control labelled "Open showreel video
controls" appears only in the loaded state. Escape returns to the
poster state and restores focus to the trigger. No real media file, no
external embed, no autoplay with sound at any point.

Hover behaviour on fine pointers: the frame scales its inner media
slightly and the cursor orb pulses over it (see section 7). The frame
itself does not translate, tilt or cast a shadow.

## §6 Page-transition overlay and intro assembly

On first load, a transition overlay covers the stage: five equal
vertical panels side by side, each one fifth of the viewport width,
full height, in deep green #013b13, with the brand mark centred above
them. The mark assembles in three beats, all recorded rendered in the
browser: nine blocks pop in with a scale overshoot, eight letter masks
fade on, then a small registered-style detail fades in, after which the
panels slide away and the stage is revealed. The exact rendered
sequence is in the motion table; the short version is blocks at 190ms
each staggered 48ms apart starting at 0ms, letters at 150ms each
staggered 58ms apart starting at 300ms, the whole assembly finishing
around 914ms, panels leaving on the 720ms overlay curve.

Build the mark from individual elements, one per block and one per
letter mask, each with its own animation delay set inline or through a
custom property, so the stagger is real and inspectable. The block
keyframe is: 0% opacity 0 and scale 0.72, 70% opacity 1 and scale
1.035, 100% opacity 1 and scale 1, transform origin centre. The letter
keyframe is opacity 0 to opacity 1 only. Note the rendered easing
disagreement recorded in section 8A: the stylesheet declares the
--ease-io curve for these animations, but the browser reported linear
timing for every one of the thirty-six rendered intro events, so the
replica should use linear for the block pop and letter fade to match
what a visitor actually sees, and keep cubic-bezier(0.22, 1, 0.36, 1)
for the panel exit where the stylesheet transition governs.

After the assembly, panels translate up and out in sequence on the
overlay timing of 720ms cubic-bezier(0.22, 1, 0.36, 1), the overlay is
removed from the accessibility tree, and the hero title reveal begins.
On repeat in-session navigation the same overlay is the page transition:
panels in, mark assembles faster or not at all, panels out. For this
single-page replica, implement the load sequence and expose a function
that replays it, wired to the brand link, so the transition can be
inspected without a router.

Under reduced motion, none of this plays: no overlay, mark present at
final state, hero copy visible immediately.

## §7 Cursor orb and menu overlay

Custom cursor: a small circular orb follows the pointer on fine-pointer
devices only, hidden by default with opacity 0, fading in when the
pointer is over the stage, and scaling with a pulse over interactive
surfaces such as the showreel frame and links. The pulse keyframe is
scale 1 at 0% and 100%, scale 1.18 at 50%, duration 1400ms,
ease-in-out, infinite, and it runs only while hovering a link surface;
it is not an idle animation. The orb is pointer-events none, sits above
content and below the menu overlay, and disappears entirely under
hover none or pointer coarse media, where the native cursor and touch
targets take over. Never hide the native cursor without the orb being
present and functional; if the script fails, the page must remain fully
usable with a normal pointer.

Menu overlay: activating Menu opens a full-height panel from the right,
width 484px on desktop (the rail width token), full width on mobile,
field colour pale studio green #dcedcd with ink #000000cc, and a footer
strip in deep green #013b13 with white text. Alternate colourways exist
in the stylesheet, periwinkle #cdd1fd with oxblood #590002 footer, and
deep green field with white ink; pick the pale green way for the
replica and note the variants as tokens, do not cycle colours per open.
Panel motion uses the panel transition token: 320ms in one variant and
280ms in another, both cubic-bezier(0.22, 1, 0.36, 1); use 320ms for
the slide and background colour, matching the primary token. Overlay
-level motion, where the whole overlay fades or shifts, uses 720ms on
the same curve for transform and opacity, with inner elements following
at 520ms transform and 220ms opacity on the soft curve.

Menu content, fictional: a vertical list of large display-serif links,
Work, Studio, Thoughts, Contact, each about 34px on 37px with letter
spacing -1px, separated by 0.5px hairlines in #1017121f, then a meta
block with the fictional studio address in Millharbour, the email
hello@mossbrick.example shown as a link, and a short line about new
business enquiries. Links rise and fade in with a short stagger when the
panel opens. The close control is the same Menu button, now reading
Close with the icon morphed to a cross, aria-expanded true. Escape
closes, focus returns to the button, and body scroll stays locked while
open. The overlay must not be reachable by keyboard when closed:
visibility hidden plus inert or equivalent.

Pill call to action, used inside the menu and any light surface: a
fully rounded pill, background and colour swapping on hover over 400ms
cubic-bezier(0.7, 0, 0.3, 1) for both transform and colour, resting
state transparent or white with #101010 text, hover state white field
with deep green #013b13 text on dark, or #101712 field with #eef1e7
text on light. Keep the 400ms symmetrical curve; it is deliberately
slower than the 180ms to 220ms micro-transitions elsewhere.

## §8 Supporting patterns from the stylesheet

These patterns belong to inner pages in the reference but share the
homepage system; implement them as reusable classes so the replica reads
as one system, without adding them as homepage sections.

Work and thoughts rails: horizontal rails of cards on light surfaces
#eef1e7 and #f7f8f3, card titles in display serif 28px on 30px, support
text 11.5px on 16px, meta labels 10px weight 700. Filter rail and card
entrance keyframes translate from 24px and 16px respectively with
opacity 0 to 1 over 420ms cubic-bezier(0.22, 1, 0.36, 1), fill both.
Thought card title reveal rises 18px and fades to opacity 0.95, not 1,
over 640ms on the same curve; preserve that 0.95 endpoint, it is a
measured quirk. Breadcrumbs sit at top offset 93px desktop, colour
#ffffffd1 on dark and #000000cc on light, with muted dividers.

Micro-interactions, measured across the stylesheet: colour transitions
at 220ms cubic-bezier(0.22, 1, 0.36, 1); transform at 220ms
cubic-bezier(0.25, 0.46, 0.45, 0.94); opacity fades at 180ms, 220ms,
260ms, 420ms and 720ms depending on element rank; small utility fades
at 60ms linear, 80ms, 90ms linear with a 120ms transform, 150ms paired
opacity and transform, and 180ms triples of opacity, transform and
filter. Image and media zooms run long: transform 900ms
cubic-bezier(0.22, 1, 0.36, 1), sometimes paired with opacity 520ms or
240ms. A left-position slide runs 720ms on the io curve. Route loading
uses a background-position sweep from 120% to -120% over 1400ms
ease-in-out infinite; that is a loading artefact, excluded from the
genuine motion count, and the replica should not reproduce a loading
skeleton on the homepage.

## §8A Motion Table

Sources are labelled per row. CDP-rendered means the event was recorded
from the browser Animation domain during capture: thirty-eight events
were recorded in total, of which two were consent-banner artefacts (a
400ms fade-in and a 400ms slide-left on a consent module) and are
excluded from the genuine count and from this replica entirely, leaving
thirty-six genuine rendered events, all in the intro mark assembly,
recorded across the desktop and mobile passes. CSS-measured means the
value was read from the served stylesheet. JS-literal would mean a
duration or easing literal in served script; the script grep found no
meaningful duration, ease-array or stagger literals for page motion
(only zero values inside framework code), so no row relies on JS
literals and all sequencing is CSS-driven. Library note for every row:
the reference uses plain CSS animations and transitions with a
framework router; the free alternative is the same plain CSS, or the
Web Animations API where a script-driven replay is wanted. No animation
library is required. Reduced-motion fallback for every row: animation
and transition none, final state applied immediately, overlay skipped.

Row 1, intro blocks. Trigger: page load, overlay present. Element and
property: nine brand-mark block rectangles, opacity and transform
scale. From to: opacity 0 scale 0.72, through opacity 1 scale 1.035 at
70%, to opacity 1 scale 1. Duration 190ms each, delays 0, 48, 96, 144,
192, 240, 288, 336 and 384ms, stagger 48ms. Easing: rendered linear per
CDP; stylesheet declares cubic-bezier(0.22, 1, 0.36, 1) through a
custom property with a 170ms fallback duration, but the rendered
duration was 190ms and rendered easing linear, so build 190ms linear.
Scroll behaviour: none, load sequence. Source: CDP-rendered, eighteen
events across two passes.

Row 2, intro letters. Trigger: page load, overlapping row 1. Element
and property: eight letter masks, opacity. From to: 0 to 1. Duration
150ms each, delays 300, 358, 416, 474, 532, 590, 648 and 706ms, stagger
58ms, last letter finishing at 856ms. Easing: rendered linear; declared
cubic-bezier(0.22, 1, 0.36, 1) with a 140ms fallback, rendered 150ms.
Scroll behaviour: none. Source: CDP-rendered, sixteen events across two
passes, plus the registered detail below.

Row 3, registered detail. Trigger: page load, after letters. Element
and property: small registered-style mark detail, opacity. From to: 0
to 1. Duration 240ms, easing cubic-bezier(0.25, 0.46, 0.45, 0.94),
delay set so it lands after the last letter, about 760ms. The
stylesheet fallback is 360ms; the token value is 240ms, use 240ms.
Source: CSS-measured.

Row 4, overlay panels exit. Trigger: intro assembly complete, about
914ms after load. Element and property: five vertical panels, transform
translateY. From to: 0 to -100%. Duration 720ms, easing
cubic-bezier(0.22, 1, 0.36, 1), small per-panel stagger of about 40ms
is acceptable if kept inside the 720ms envelope. Scroll behaviour:
none. Source: CSS-measured overlay tokens.

Row 5, hero title reveal. Trigger: overlay exit begins, or intersection
on inner pages. Element and property: title lines, opacity and
transform translateY. From to: opacity 0 translateY 18px to opacity 1
translateY 0, per line with about 60ms stagger. Duration 640ms, easing
cubic-bezier(0.22, 1, 0.36, 1). Source: CSS-measured, same family as
the card title reveal.

Row 6, hero body and label fade. Trigger: after title. Element and
property: body paragraph and showreel label, opacity. From to: 0 to
final (body 0.76, label 1). Duration 420ms, easing
cubic-bezier(0.22, 1, 0.36, 1), delay about 120ms after title start.
Source: CSS-measured.

Row 7, showreel curtain. Trigger: frame enters or showreel activated.
Element and property: reveal curtain over poster, transform. From to:
covering the frame to translated fully off it. Duration 900ms transform
with opacity 520ms, easing cubic-bezier(0.22, 1, 0.36, 1). Scroll
behaviour: once only. Source: CSS-measured long media transitions.

Row 8, showreel media hover zoom. Trigger: hover on fine pointer.
Element and property: poster placeholder inner, transform scale. From
to: 1 to about 1.04. Duration 900ms, easing
cubic-bezier(0.22, 1, 0.36, 1). Source: CSS-measured.

Row 9, cursor orb pulse. Trigger: pointer over link or media surface.
Element and property: orb, transform scale. From to: 1 to 1.18 at 50%
to 1, duration 1400ms, ease-in-out, infinite while hovering. Orb fade
in and out is opacity 180ms. Source: CSS-measured keyframes.

Row 10, menu panel slide. Trigger: Menu button activation. Element and
property: overlay panel, transform translateX and background colour.
From to: translateX 100% to 0. Duration 320ms, easing
cubic-bezier(0.22, 1, 0.36, 1). Inner links fade and rise 16px over
420ms on the same curve with about 40ms stagger. Source: CSS-measured
panel token.

Row 11, overlay-level fade. Trigger: menu or transition overlay state
change. Element and property: overlay container, opacity and transform.
Duration 720ms both, easing cubic-bezier(0.22, 1, 0.36, 1); inner
elements transform 520ms, opacity 220ms on
cubic-bezier(0.25, 0.46, 0.45, 0.94). Source: CSS-measured.

Row 12, pill call to action. Trigger: hover and focus. Element and
property: pill background, colour and transform. Duration 400ms, easing
cubic-bezier(0.7, 0, 0.3, 1). Source: CSS-measured tokens.

Row 13, header and link micro-transitions. Trigger: hover and focus.
Element and property: colour 220ms cubic-bezier(0.22, 1, 0.36, 1);
transform 220ms cubic-bezier(0.25, 0.46, 0.45, 0.94); opacity 180ms to
220ms. Source: CSS-measured, the most repeated values in the sheet.

Row 14, rail entrances (supporting pattern). Trigger: filter change or
scroll into view. Element and property: rail container translateX 24px
to 0 and cards 16px to 0, opacity 0 to 1, duration 420ms, easing
cubic-bezier(0.22, 1, 0.36, 1), fill both. Card title reveal
translateY 18px, opacity to 0.95, 640ms. Source: CSS-measured
keyframes.

Excluded artefacts, recorded for honesty: two consent-banner events at
400ms, a route-loading background sweep at 1400ms ease-in-out infinite,
and any spinner, skeleton or player chrome. None of these count toward
the thirty-six genuine events and none are replicated.

## Responsive

Breakpoints measured in the stylesheet: 380px, 640px, 641px, 720px,
900px and 901px, 1024px and 1025px, 1199px and 1200px, 1279px and
1280px, 1400px and 1440px, plus hover and pointer queries and nineteen
prefers-reduced-motion blocks. The structural switch is 1025px: at and
above it, desktop header, copy column left at 52px gutter (37px between
1025px and 1279px), showreel frame about 34vw on the right, menu panel
484px. At and below 1024px, responsive header, gutter 28px tablet and
15px mobile, showreel at 100vw content width stacked below or behind
the copy, hero title 30px tablet and 26px mobile, body 10px on 19px,
rail top padding 128px and bottom padding 58px on mobile, stacked
overlay header height 112px with brand top 47px and toggle top 53px.

At 390px by 844px the rendered pass measured h1 26px, scroll width
equal to inner width, no horizontal overflow; the replica must pass the
same check. The copy column width 321px fits inside a 390px viewport
with 15px gutters and room to spare; do not let the showreel label or
the bracketed text wrap awkwardly or overflow. Between 641px and
1024px the home variant stacks on tablet, title 30px on 32px, title to
body gap 18px. Above 1440px, keep gutters at 52px and let the black
field grow; do not stretch the 321px column or cap the stage at 1280px,
the pane maximum applies to inner-page content, not the home stage.

Touch: cursor orb off, Menu and showreel targets at least 44px, no
hover-dependent content. Landscape phones at 640px wide and 820px tall
and below have a dedicated query in the reference; ensure the copy
column and label still fit without overlap there, allowing the stage to
scroll if height is genuinely insufficient rather than clipping text.

## What does not exist

No footer on the homepage. No client logo wall, no testimonial, no
statistics band, no services grid, no team grid, no newsletter form, no
search, no language switcher, no cookie banner in the replica (the
reference consent module is an excluded artefact, never replicated), no
chat widget, no back-to-top button, no scroll progress bar, no social
icon row in the header, no inline navigation links beside Menu, no
hero call-to-action button under the body copy, no scroll indicator, no
background video autoplay, no gradient mesh, no grain overlay, no
marquee. If a stakeholder asks for any of these, the answer is that the
reference homepage does not have it and the replica keeps the stage
empty on purpose. Inner-page patterns in section 8 exist as classes
only; they are not homepage sections.

## Build

Build as semantic HTML: header, nav landmark for the menu overlay, main
with the copy column as an h1 and paragraph, showreel as a figure with
figcaption label and button trigger, overlay as a div with aria-hidden
managed by script. Custom properties on :root carry the palette, type
and easing tokens from section 1 with the same names where practical:
--ease-io, --ease-soft, --color-background, --color-surface,
--color-text, --color-accent, --layout-gutter-desktop and friends, so
the system is inspectable. The mark is inline SVG with individually
classed block and letter elements and per-element delay custom
properties. Script responsibilities, in order: run or skip the intro
based on reduced-motion and a session flag, remove the overlay after
exit, wire Menu open and close with focus management and Escape, wire
showreel load and unload states, drive the cursor orb with
requestAnimationFrame lerp on fine pointers only, and replay the
transition when the brand link is activated. No framework is required;
if one is used, it must not change rendered timings. Fonts: free serif
and grotesque from a public host with display swap, or local stacks;
the layout must not shift when fonts arrive, so reserve the 318px title
width and fixed line heights from first paint.

Placeholder boxes share one component: dashed or hairline border in
#ffffff52 on dark and #1017123d on light, flat fill, centred label text
at 11px, role img with an aria-label describing the intended media.
Every placeholder states subject and aspect ratio in its label.

## Verify

Check, in a real browser, at 1920 by 1000 and 390 by 844: intro blocks
pop at 190ms with 48ms stagger and visible 1.035 overshoot, letters
fade at 150ms with 58ms stagger starting near 300ms, panels leave on
the 720ms io curve, hero title measures 34px desktop and 26px mobile,
copy column is 321px wide at a 52px desktop gutter, stage is flat
#000000 with #ffffffeb copy, Menu opens a 484px pale green #dcedcd
panel in 320ms and closes with Escape returning focus, showreel label
keeps its square brackets and only swaps placeholders on click, cursor
orb pulses to scale 1.18 over 1400ms only over interactive surfaces and
never on touch, reduced-motion emulation shows final states instantly
with no overlay, keyboard tab order is skip link, brand, Menu, showreel
trigger, no horizontal overflow at 390px, and a text search of the
finished files finds no real brand names, no currency symbols or codes,
no telephone numbers, and the fictional email hello@mossbrick.example
only in non-sentence-final positions. Record any deviation from the
motion table with its reason rather than silently rounding values.
