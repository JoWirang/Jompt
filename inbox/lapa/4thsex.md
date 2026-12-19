---
title: "Noir Frequency — Album Launch One-Pager"
sourceUrl: https://4thsex.com/
siteType: Music, Film & Entertainment
author: agot
tags: music, album-launch, marquee, collage, one-pager
---

# Noir Frequency — Album Launch One-Pager

## Role

You are a front-end engineer rebuilding a single-page artist site for a
fictional electronic music producer and fashion-adjacent creative label
called Noir Frequency. Every name, title, date, count, address, and link in
this specification is invented. Build the page from this document alone;
do not fetch the reference, do not reuse its copy, artwork, photography, or
wordmarks, and do not hotlink any real asset. Where the reference shows
people, merchandise, or album artwork, use labelled neutral placeholders
(flat colour blocks, abstract gradients, line patterns) with descriptive
alt text. Keep the presentation tasteful and gallery-like: this is a
poster wall for a record release, not a shop and not a social feed.

## Goal

Produce one long scrolling page that announces a new album in the first
viewport, then walks through a short manifesto, an event or release
feature, a biography, a latest-release panel with catalogue counts, and a
contact footer with oversized mail links. The visual character is loud
poster typography over dense collage imagery, hard colour-blocked
sections, a fixed logo at the lower left, a fixed sound toggle at the
lower right, and one easing curve used almost everywhere. Motion is
restrained but constant: a slow marquee, a hue-rotating image wash, a
stepped sprite on the sound button, parallax image drift tied to scroll,
and hover transforms on covers, arrows, and the logo. Nothing on the page
sells anything; there are no prices, no cart, no form, and no account
wall. Success means the page reads as one continuous printed poster that
happens to scroll.

## Rules

- Single page, no routing. Internal anchors only for the logo (back to
  top); every other link is a placeholder mail or external link on an
  example domain, written mid-sentence such as booking at
  noir-frequency.example so no address is ever the last token of a line.
- No real photography of people. Every image slot is a labelled
  placeholder panel with an aspect ratio, a flat or gradient fill drawn
  from the palette below, and alt text describing the intended subject in
  generic terms (for example "Placeholder: crowd silhouettes under stage
  light").
- No audio file ships with the build. The sound toggle is a visual
  control that flips its own pressed state and sprite row; it must not
  autoplay anything, and it must announce its state to assistive tech.
- One easing curve dominates: cubic-bezier(0.165, 0.84, 0.44, 1). Reuse it
  for every transform, opacity, colour, and filter transition unless a
  row in section 8A says otherwise. Linear easing is reserved for loops.
- Oversized type may bleed past the right edge of the viewport by design,
  but the page must never scroll horizontally; clip overflow on the root.
- Colour is set per section through three custom properties (background,
  text, letters) so each band can invert without new classes.
- Respect prefers-reduced-motion even though the reference ships no such
  fallback: stop the marquee, hue rotation, sprite, and parallax, and
  render every entrance in its final state. This is a build requirement,
  recorded honestly as an addition in the closing sections.
- Keep the DOM semantic: one h1, section landmarks with aria-labels, real
  buttons for toggles, real anchors for links, visible focus rings in the
  section text colour offset by three pixels.

# Replica Specification

## §1 Palette and type

Measured palette, reused as the fictional palette:

- Signal yellow #ffd600 for the hero headline on a white #ffffff band.
- Safety orange #ff4900, with near variants #ff5100, #ff6200, and #ff3100
  for later bands; treat #ff4900 as the canonical orange.
- Warm amber #ffce00 paired with the deepest orange band.
- Ink black #0b0b0b and pure black #000000 for text and dark bands.
- Mid greys #9d9d9d and #cacaca for quieter bands, light grey #f2f2f2 for
  hairlines and placeholder fills, mid grey #a0a0a0 and #444444 for
  secondary text, and a translucent black #00000040 for overlays.
- Section colour pairs measured from inline custom properties, to be
  reused in order: white background with yellow text; orange #ff4900
  background with ink #0b0b0b text; grey #9d9d9d background with orange
  text; black background with orange #ff5100 text and black letters;
  light grey #cacaca background with orange #ff6200 text; deep orange
  #ff3100 background with amber #ffce00 text. The hero collage itself is
  imagery, so no single hero background hex is claimed; the placeholder
  collage should sit on a deep desaturated blue-grey gradient of your own
  choosing behind the yellow headline, clearly a placeholder treatment.

Type: a condensed grotesque display face for headlines (fallback stack
Helvetica, Arial, sans-serif), a neutral grotesque for body copy, and a
monospace for catalogue counts and small labels. Measured sizes to reuse:
hero headline clamp(12.5rem, 22vw, 28.75rem) for the vertical letters
treatment and up to clamp(12.75rem, 55vw, 56.25rem) for the largest
display line; section display lines clamp(5rem, 7.5vw, 8.75rem) and
clamp(2rem, 38vw, 13.5rem); sub-display clamp(1.5rem, 14vw, 4rem);
body copy 1.125rem with 1rem and 1.25rem variants; small labels at
eighty percent of body size. Line height on display type is tight, near
0.9, uppercase, letter-spacing slightly negative. Body copy is sentence
case with generous line height near 1.5. Border radius is essentially
absent: square corners everywhere except circular badges at one hundred
percent radius and one six-pixel radius on small chips.

## §2 Fixed chrome: logo and sound toggle

Two fixed controls float above every section with a stacking order of one
hundred. Lower left: the wordmark as inline SVG text or styled letters,
width min(120px, 26vw) on small screens and clamp(96px, 10vw, 132px) on
wide screens, linking to the top anchor. The mark sits in a shallow
three-dimensional scene: perspective 350px, rotateY driven by a custom
property that eases toward the pointer or scroll position, translateY at
two percent, transform origin at fifty percent, transition transform
600ms with the house easing. Hovering produces no colour change; the
motion is the feedback. Lower right: the sound toggle, a square-ish
button forty-eight pixels wide on small screens and seventy-two pixels on
wide screens, height at eighty-eight percent of its width, transparent
background, no border. Inside it, a sprite strip of five frames animates
background-position from zero to one hundred twenty-five percent in
400ms using steps(5), looping forever; toggling switches the sprite row
through a custom property and flips aria-pressed. Both controls keep a
margin from the viewport edges equal to the page side margin, and both
remain reachable by keyboard in DOM order before the main content ends.

## §3 Hero: collage, headline, mirrored strip

The first viewport is a full-bleed collage panel. A background layer
starts at opacity zero and scale 1.1, then settles to opacity one and
scale 1 when it becomes visible: opacity over 1500ms, transform over
2500ms, both with the house easing and no delay. The collage image
inside drifts with scroll through a parallax custom property,
translateY(var) with a 400ms transform transition smoothing each update,
so the picture lags the scroll slightly. Compose the collage from
labelled placeholder tiles of mixed sizes: one large central tile, small
tiles carrying abstract shapes (a hazard stripe block, a red sign block, a
card-shaped block, a cap-shaped silhouette block), and thin text
fragments set in monospace. No faces, no bodies, no readable real-world
brand marks; invented fragment words only.

Over the collage sits the single h1, an invented announcement in the same
shouting register, for example: MY NEW ALBUM "GLASS HARBOR" IS OUT
TONIGHT. SET IT LOUD, DANCE TILL MORNING. Set it in signal yellow
#ffd600 at the largest display clamp, uppercase, allowed to overflow the
right edge and be clipped. A second, mirrored copy of part of the line
runs beneath the hero, flipped vertically and partially cropped, as a
graphic echo rather than readable text; mark it aria-hidden. Vertical
letters down one side spell the fictional short mark, each letter a span
transitioning transform over 400ms with the house easing as scroll
progress changes, six letters observed moving together in capture. There
is no subheading, no paragraph, and no call-to-action button in the hero;
the fixed sound toggle is the only control.

## §4 Marquee announcement strip

Directly under the hero, and repeated once more lower on the page, a
full-width strip carries a repeating announcement in monospace or
condensed type: NEW MUSIC ALERT + MY NEW ALBUM "GLASS HARBOR" IS OUT
TONIGHT, separated by plus signs, duplicated enough times to fill twice
the viewport width. The track translates from a start custom property to
an end custom property over 45000ms, linear, infinite; two identical
tracks run so the loop is seamless. The strip inverts against its
neighbouring band (yellow text on black, or black text on yellow) and
never pauses on hover in the reference; keep it running, but stop it
under reduced motion and provide the same announcement as visually hidden
static text. Height is roughly two lines of body type with tight padding;
the text must not wrap.

## §5 Event feature band

A colour-blocked band (grey #9d9d9d background, orange text, or the deep
orange and amber pairing) presents one event or release-night feature.
Layout: a tall image panel on one side (height near two hundred viewport
width units on small screens, natural height on wide screens, image
cropped to cover with object-position at fifty percent horizontal and
zero vertical, parallax drift through the same custom property with a
400ms smoothing transition) and a text column on the other. The image
panel carries a pseudo-element wash whose filter hue-rotates a full turn
over 10000ms, linear, infinite, so the placeholder slowly cycles colour.
Text column contents, all invented: a kicker naming the fictional
collective and a guest, a date range written in words and numerals
without any price, a venue line naming a fictional hall and city, a
line-up list of invented performer names separated by commas, and doors
times. A text link labelled SEE EVENT DETAILS points at an example
domain mid-sentence in the surrounding copy. No ticket price, no booking
widget, no countdown timer exists here.

## §6 Biography band

A quieter band (light grey #cacaca background, orange #ff6200 text, or
white with ink text) holds the biography. Opening line set large,
uppercase, in the sub-display clamp: an invented one-sentence identity
statement naming the fictional artist as a producer, composer, and
creative director working between two invented cities. Follow with two or
three paragraphs of invented prose covering a decade of underground club
and street-fashion work, a free teaching programme for young producers
run for two years, and a collective that treats the dance floor as a safe
room for self-invention. Keep the tone earnest and manifesto-like, keep
every proper noun invented, and keep paragraphs to a readable measure
near sixty characters on wide screens even though the band is full width.
No portrait photograph; if an image is needed, use a labelled placeholder
tile of a studio desk drawn as flat shapes. This band has no buttons.

## §7 Latest release and catalogue counts

A black band with orange #ff5100 text presents the latest release. Left:
the album cover as a square placeholder tile, grayscale by default, with
a multiply-blend colour wash pseudo-element in the band background colour
above it. On hover or focus-within, the cover filter transitions to full
colour over 400ms and the wash opacity fades over 400ms, both with the
house easing. Right: a small heading LATEST RELEASE, the invented album
title in display type, a line naming the fictional imprint, a line saying
the record is available on streaming platforms worldwide, and a SEE ALL
MUSIC link to an example domain placed mid-sentence. Beneath, a catalogue
strip in monospace lists invented counts in the same rhythm as the
reference: three albums, three extended plays, one hundred singles,
written as numerals with uppercase labels, separated by wide gaps. A
second smaller heading repeats the latest-release label above the strip.
Counts are decorative text, not links.

## §8 Contact footer

The final band is the loudest: deep orange #ff3100 background, amber
#ffce00 text, or the inverse. Two oversized mail links, CONTACT and
BOOKING, set at clamp(5rem, 7.5vw, 8.75rem), each with an arrow glyph
beside it. The arrow starts rotated ninety degrees and, on wide screens,
slides along a custom-property offset with a 600ms house-easing transform
transition; the link colour transitions over 600ms as well. Both links
point to invented mailboxes described mid-sentence, such as writing to
booking at noir-frequency.example for live dates, and the visible text
stays CONTACT and BOOKING. A row of two-letter social abbreviations
follows (for example IG, SP, YT, BC as plain text links to example
domains), transitioning colour and background over 250ms. A wide banner
line names two invented side projects as giant text links, and a credit
line in small type reads WEBSITE BY an invented studio name, with a second
invented programme name beside it. No postal address, no phone number, no
form, no newsletter field.

## §8A Motion Table

| Trigger | Element / property | From to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|
| Load, background becomes visible | Hero background opacity and transform | opacity 0, scale 1.1 to opacity 1, scale 1 | 1500 opacity, 2500 transform, delay 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP rendered and CSS measured |
| Scroll | Hero collage image transform | translateY parallax offset updates continuously | 400 smoothing per update, delay 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |
| Scroll | Vertical hero letters transform | letter spans shift with scroll progress, six moving together | 400, delay 0, stagger not recorded | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP rendered |
| Always | Marquee track transform | translateX start property to end property, two tracks | 45000 loop, delay 0 | linear | CDP rendered and inline custom property |
| Always | Sound sprite background-position | 0 to 125 percent across five frames | 400 loop, delay 0 | steps(5) | CDP rendered and CSS measured |
| Always | Event image wash filter | hue-rotate 0 to one full turn | 10000 loop, delay 0 | linear | CDP rendered and CSS measured |
| Always, hidden state | Television static pseudo-element background-position | 0 0 to 100 percent 100 percent | 200 loop, delay 0 | steps(5, end) | CDP rendered; element absent from static shell, captured live |
| State change | Television panel web animation | panel state flip, two events | 0 and 1000, delay 0 | linear | CDP rendered |
| Hover or focus | Album cover filter and wash opacity | grayscale with wash to colour without wash | 400 and 400, delay 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |
| Hover | Cube arrow transform | perspective 400px, rotateY 0 to translateX 100 percent rotateY 90deg | 600, delay 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |
| Hover | Cube arrow icon colour and transform | colour swap with the cube turn | 600 and 600, delay 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |
| Hover | Footer mail link colour and arrow transform | colour shift, arrow slides on its offset property | 600 and 600, delay 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |
| Pointer or scroll | Logo mark transform | perspective 350px rotateY property, translateY 2 percent | 600, delay 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP rendered, seven events |
| Hover | Content images transform | slight scale or shift on image tiles | 400, delay 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP rendered, ten events |
| Hover | Social abbreviation links colour and background | colour and background swap | 250, delay 0 | not stated in CSS | CSS measured |
| Hover | See-all-music link colour | colour shift | 200, delay 0 | not stated in CSS | CSS measured |
| Scroll | Event and contact image parallax | translateY property updates | 400 smoothing, delay 0 | cubic-bezier(0.165, 0.84, 0.44, 1) | CSS measured |

Capture summary behind this table: thirty-two rendered animation events
were recorded in one session, grouped as ten image transform transitions
at 400ms, seven logo transform transitions at 600ms, six letter
transitions at 400ms, two marquee loops at 45000ms, and single events for
the sprite, hue rotation, hero background opacity and transform,
television static, and two television panel web animations. JavaScript
grep found a smooth-scroll library and a motion library in the bundles,
with spring stiffness values of one hundred, five hundred, and five
hundred fifty and ease arrays [0.4, 0, 0.1, 1] and [0.25, 0.1, 0.35, 1]
present as library literals; none of those literals could be mapped to a
specific visible element, so they are recorded here and not assigned to
any row. No source maps were present in any fetched chunk. The served
HTML contains no video element and one canvas element whose role was not
determined; do not invent a video hero.

## Responsive

Breakpoints measured in the stylesheet: 550px, 768px, 992px, 1200px, and
1440px, mostly min-width queries, plus one hover-capable query gating
hover transforms. Below 768px the layout is a single column: hero
headline still bleeds and clips, vertical letters shrink toward the
12.5rem floor of their clamp, the event image panel is very tall, footer
mail links stack, and the sound button is forty-eight pixels. At 768px
and above, two-column grids appear for the event, release, and contact
bands, the logo width follows its clamp, and the sound button grows to
seventy-two pixels. At 992px the footer arrow switches from rotated to
sliding behaviour and the contact grid gains its wide column template. In
mobile emulation at 390 by 844, the h1 computed to about 20.6px in the
capture harness because the display clamp is viewport-driven and the
harness measured a nested element; treat that number as a harness
artefact, not a design token, and instead guarantee no horizontal
overflow, which the capture confirmed. Touch targets for the two fixed
controls stay at least forty-four pixels in both dimensions.

## What does not exist

No shop, cart, checkout, price, ticket widget, countdown, newsletter
form, contact form, search, account, login, language switcher, theme
toggle, cookie banner in the static shell, pricing page, or secondary
route. No video element in the served HTML. No reduced-motion fallback in
the reference stylesheet; the build adds one as a requirement, which is a
deliberate deviation to record, not a measured feature. The sound toggle
behaviour beyond its sprite and pressed state was not exercised in live
observation, so no audio behaviour is specified beyond silence by
default. One linked television subdomain did not resolve during
observation; the build replaces it with an invented side-project link and
claims nothing about its content. The exact final word of the reference
headline was ambiguous between extraction and screenshot; the fictional
headline above is invented anyway, so nothing depends on resolving it.

## Build

Build as a single static page with semantic HTML, one stylesheet using
custom properties for the section colour pairs and the house easing, and
a small script for four jobs: toggling the sound button state and sprite
row, updating parallax custom properties on scroll through
requestAnimationFrame with passive listeners, easing the logo rotateY
property toward pointer position, and adding the visible class to the
hero background on load. A smooth-scroll library is optional; if used,
choose a free one and disable it under reduced motion. No framework is
required; if the team prefers one, a component framework with scoped
styles matches the reference structure, but the output must remain one
page with the same landmarks. Placeholder tiles are divs with role img
and aria-labels, or inline SVG patterns; never load external imagery.
Fonts: use a free condensed grotesque and a free monospace from a public
font host, with Helvetica and Arial fallbacks, and font-display swap.
Keep total JavaScript small enough that the marquee and sprite run even
if the script fails, since both are pure CSS loops.

## Verify

Check the finished page against this list. One h1 only, headline clipped
without horizontal scroll at 390px, 768px, and 1440px widths. Marquee
loops seamlessly at forty-five seconds and stops under reduced motion.
Hero background fades and settles over one and a half and two and a half
seconds. Sound sprite steps through five frames in four hundred
milliseconds and the toggle flips aria-pressed without playing audio.
Cover tile colourises on hover and on keyboard focus within four hundred
milliseconds. Footer arrows slide over six hundred milliseconds. Logo
tilts smoothly and returns to rest. Every link points to an example
domain or the top anchor, every image is a labelled placeholder, no
price or currency appears anywhere, and the page works with JavaScript
disabled except for parallax and the logo tilt. Run an accessibility
pass for focus visibility, colour contrast of yellow on the collage
placeholder, and reduced-motion behaviour, and record any deviation from
this specification in the delivery note rather than silently changing
values.
