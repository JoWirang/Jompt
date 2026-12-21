---
title: Aava Retreat
sourceUrl: https://www.eharetreat.com/
siteType: Travel & Hotels
author: agot
tags: wellness retreat, island, editorial, video hero, carousel
---

# Aava Retreat

## Role

You are a senior front-end engineer and motion designer rebuilding the
homepage of a fictional island wellness retreat. Work from measured values
only: the palette, type scale, grid, breakpoints, durations, easing curves
and spring constants below were captured from the reference
implementation's served HTML, CSS and JavaScript chunks, then re-skinned
with an invented brand, an invented island and invented copy. Rendered
animation capture succeeded on the reference and confirmed several values
in the browser; every motion row is labelled with the evidence it actually
has, and behaviour that could not be observed is named as not recorded
rather than guessed.

## Goal

Build one long, quiet, editorial scrolling page for "Aava Retreat", a
fictional wellness retreat on a fictional northern island called Saari.
The page should feel like a printed architecture magazine that happens to
move: warm beige grounds, near-black ink, hairline borders, small
uppercase labels with wide tracking, large light headlines, full-bleed
photography and muted looping video, a month-picker reservation strip, a
spaces carousel, press quotations and a newsletter footer. Motion is
slow and soft: colour fades at one hundred and fifty milliseconds, media
fades at five hundred, a carousel that glides for eight hundred, and
spring-driven panels. Nothing bounces, nothing spins for decoration, and
white space does most of the talking.

## Rules

- Fictionalise everything: the retreat name, island, press titles,
  programme names and copy are invented; never substitute a real hotel,
  a real island, a real magazine or a real booking service.
- No prices anywhere. Reservation months are shown as words and years
  only; never add currency symbols, currency codes or nightly rates.
- Any email shown in the interface uses a reserved example domain placed
  mid-sentence, for example "write to stay@aavaretreat.example for the
  seasonal letter" followed by more words, never as the final token of a
  sentence.
- No photographs of real people. Every image and video is a labelled
  placeholder panel describing the intended shot, such as "aerial view of
  low timber buildings between pine forest and grey sea".
- Video is decorative only: muted, looping, inline, no controls, each
  with a poster frame and a still fallback for slow connections.
- Honour reduced-motion preferences globally. The reference stylesheet
  contains no reduced-motion block at all; this rebuild must fix that
  omission rather than copy it.
- Keep the page self-contained: one HTML file, system font fallbacks
  named in the type section, no external requests required to render.

# Replica Specification

## §1 Palette and type

Measured colour tokens, used exactly as written:

- Off-black ink `#2d2c30` — primary text, dark panels, footer ground.
- Dark grey `#564e4f` — secondary text on light grounds, dark button
  borders.
- Mid grey `#827779` — hover colour for footer and nav links, muted
  captions.
- Mid grey two `#978a8b` — softer muted text, hairlines on dark.
- Light grey `#c2b9ba` — button borders, input borders, dividers.
- Light grey two `#ded5ce` — list dividers in the availability panel.
- Beige `#e9e2dc` — main page ground, light button fill, text on dark.
- Light beige `#efe9e3` — raised panels, menu panel variant.
- White `#ffffff` — input hover and focus borders, small highlights.
- Deep green `#2a4b38` — sparing accent, one panel variant in the menu.
- Soft orange `#d88061` — sparing accent, never for body text.
- Black at fifty percent, written as a fifty-percent off-black overlay,
  for the flyout scrim and hero image grading. Hero media also carries a
  two-layer black gradient: a flat twenty-percent wash plus a vertical
  gradient from twenty-percent black at the top to transparent at the
  halfway point.

Type is two families. The display family is a humanist sans used for
headlines and body copy, weights three hundred and four hundred only.
The label family is a lighter, slightly hand-drawn sans at weight two
hundred to four hundred, used for uppercase labels, buttons and small
headings. In this rebuild, substitute any quiet humanist sans for the
display family and any light geometric sans for the label family; do not
embed or hotlink a commercial font file.

Measured type scale, base size first and large-screen size second. The
large sizes apply from the widest breakpoint defined in the responsive
section:

- Heading extra large: thirty-eight pixels over forty-four line height,
  rising to fifty-six over fifty-six. Weight four hundred.
- Heading large: twenty-eight over thirty-four, rising to thirty-six
  over forty-six.
- Heading medium: twenty-two over twenty-eight, rising to twenty-eight
  over thirty-six.
- Sub-heading extra large, label family, not uppercase: twenty-four over
  thirty-four, rising to thirty-two over forty-six.
- Sub-heading large: eighteen over twenty-four, rising to twenty-four
  over thirty.
- Sub-heading medium, uppercase: fifteen over twenty-two, rising to
  eighteen over twenty-six.
- Sub-heading small, uppercase, letter-spacing nought point seven five
  pixels: twelve over eighteen, rising to fifteen over twenty-three.
  This is the workhorse label for nav, footer links and card captions.
- Sub-heading extra small, uppercase, letter-spacing nought point six
  pixels: ten over fifteen, rising to twelve over twenty. Button text.
- Body large, display family: twenty over twenty-eight, rising to
  twenty-four over thirty-four.
- Body medium: sixteen over twenty-four, rising to eighteen over
  twenty-six.
- Body small: thirteen over nineteen, rising to fifteen over twenty-three.
- Header wordmark links: eleven pixels, bold, uppercase, letter-spacing
  one point one pixels, rising to thirteen pixels with one point three
  pixels tracking on small screens and up.

Buttons are rectangular with a three-pixel corner radius, one-pixel
light-grey border, sixteen pixels horizontal padding, twelve vertical,
uppercase label-family text at ten pixels with nought point six pixels
tracking, no wrapping. The default button fills beige with twelve-pixel
extra-light text. The light variant keeps a transparent fill, light-grey
border and beige text for use over photography. The dark variant fills
off-black with a dark-grey border and beige text. The link variant drops
the border and padding, underlines, and sits twelve pixels below its
paragraph on mobile and twenty on desktop. Carousel arrow buttons are
forty-by-forty pixel beige squares with off-black glyphs; the disabled
state fades border and glyph colour over three hundred milliseconds.

Layout grid: a centred container capped at two thousand eight hundred
pixels, side padding twenty-four pixels on mobile, forty from the small
breakpoint, sixty from the extra-large breakpoint. Inside, an eight
column grid on mobile with sixteen-pixel column gaps and forty-pixel row
gaps, twelve columns from the small breakpoint with eighty-pixel row
gaps, and twenty-four columns from extra-large with thirty-two-pixel
column gaps. Vertical rhythm tokens double at large screens: medium
spacing twelve then twenty pixels, large twenty then forty, extra large
forty then eighty, double-extra-large eighty then one hundred and sixty,
triple-extra-large one hundred and twenty then two hundred and forty.
Sections breathe with the triple token at the bottom.

## §2 Header and full-screen menu

The header is a slim bar over the hero: wordmark centred or left
depending on scroll state, a "Book now" link and a "Contact" link in the
eleven-pixel bold uppercase style, and a menu button with the accessible
label "Open menu". Header link colour transitions run one hundred and
fifty milliseconds with the curve cubic-bezier(0.4, 0, 0.2, 1); rendered
capture confirmed nine such colour transitions firing on load as the
header settled over the hero. On scroll the header state flips once the
page passes eighty pixels going down and flips back above forty pixels
coming up; the two header layers cross-fade over one thousand
milliseconds with the same cubic-bezier(0.4, 0, 0.2, 1) curve, the second
layer delayed fifty milliseconds behind the first. Those thresholds and
timings are JavaScript literals from the reference bundle.

The menu button icon is two horizontal bars, thirty pixels wide and two
tall, sixteen pixels apart. Opening morphs it to a close cross: the
whole icon fades and scales from nought point eight to one over three
hundred milliseconds while the bars slide in from minus ten and plus ten
pixels horizontally over the same three hundred milliseconds. The close
icon rotates from minus forty-five degrees to zero and fades in over two
hundred milliseconds with cubic-bezier(0.4, 0, 0.2, 1), exiting to plus
forty-five degrees.

The menu itself is a fixed full-viewport beige panel. It fades in over
three hundred milliseconds with cubic-bezier(0.4, 0, 0.2, 1) before its
children start, and fades out over one thousand milliseconds after its
children finish. Inside, two half-width columns on large screens: the
left half centres a vertical nav list, entering from twenty pixels left
and transparent over five hundred milliseconds with
cubic-bezier(0, 0.2, 0.2, 1), exiting over two hundred and fifty
milliseconds with cubic-bezier(0.2, 0, 1, 0.3). The right half is a media
panel entering from twenty pixels right with the same five hundred and
two hundred and fifty millisecond pair; its background colour swaps
between off-black, dark grey, light grey and light beige as the hovered
nav item changes, cross-fading in one hundred and fifty milliseconds
with the plain ease keyword. On mobile the media half is hidden and the
nav fills the panel. Nav items are large display-family links; a small
caption under the active item animates its bottom margin from twenty-four
to sixteen pixels and fades in over two hundred milliseconds, exiting in
one hundred. Menu destinations, all fictionalised labels: The Island,
Wellbeing, Culinary, Stay, Retreats, Seasons, Sustainability, Story,
How to get here, Contact, Careers, Journal, Press.

## §3 Hero

The hero is a full-viewport media block. A muted looping inline video
fills the frame with object-cover, starting at opacity zero and fading
to full over five hundred milliseconds with the ease-in-out keyword once
it can play; rendered capture confirmed this five-hundred-millisecond
ease-in-out fade on three separate video elements across the page. A
poster image of low buildings between forest and sea sits under the
video, graded with the twenty-percent black wash and top gradient from
the palette section. Over it, centred, the single level-one heading in
heading-extra-large beige: "Slow wellness, rooted in pine and sea."
Above or below it, a small uppercase label reading "Now welcoming
reservations". A page-level fade wraps the whole route: opacity zero to
one over six hundred milliseconds with cubic-bezier(0.4, 0, 0.2, 1) on
entry and exit; rendered capture confirmed one six-hundred-millisecond
animation with exactly that curve on an unclassed wrapper.

## §4 Reservation month strip

Directly under the hero, a centred prompt asks "When would you like to
go?" in sub-heading-medium uppercase. Below it, a wrapping row of twelve
toggle buttons, one per month from December of the current year through
November of the next, each labelled with the month name and year in
words and digits, for example "December 2026". Toggles use the standard
button style; the selected state fills off-black with beige text, and
colour changes ride the one-hundred-and-fifty-millisecond default
transition. Selecting months reveals an availability panel: the container
height animates to auto over three hundred milliseconds ease-in-out, the
"Available retreats:" line fades in while rising ten pixels over three
hundred milliseconds after a one-hundred-millisecond delay, and each
result row fades in rising twenty pixels over three hundred milliseconds
staggered by one hundred milliseconds per row. Rows are divided by
light-grey-two hairlines with a hairline top and bottom, each row a link
with the retreat name left and an arrow right, sixteen pixels vertical
padding. With no months selected the panel is absent, not empty. Exact
result content is fictional: three invented retreat names with invented
season words, no prices, no dates beyond month names.

## §5 Introduction statement

A centred narrow column, spanning eight of eight columns on mobile, six
of twelve from small, six of twenty-four from extra-large, starting at
the second column. One body-large paragraph: "Fully immersed in the
quiet beauty and untouched wilderness of Saari Island, you will embark
on a slow journey towards an uplifted and awakened state of being."
Beneath it a short sign-off line in sub-heading style: "This is Aava."
Media in the following sections starts scaled to one point one and
translated down four percent, settling as it scrolls into view; the
exact scroll-linked curve was not recorded, so implement it as a
scroll-driven transform tied to viewport progress with no timed
duration, and label it as such in code comments. Three image panels on
the page start at scale one point zero five instead; keep both values.

## §6 Island and wellbeing two-column blocks

Two alternating two-column media-and-text blocks. Each pairs a tall
image or video panel with a text column: a heading-large title, one
body-medium paragraph, and an underlined link-variant button reading
"Discover more". First block title "The island", copy explaining that
Saari sits inside a fictional northern archipelago biosphere reserve, a
rare sanctuary of unspoilt nature far from the industrial world. Second
block title "Wellbeing", copy describing immersive retreats that
harmonise personal wellbeing with the natural rhythms of the island.
Between or after them, a full-width emphasis statement in
sub-heading-extra-large, centred: "Our approach embraces sustainable and
meaningful experiences that foster vitality, longevity and personal
growth, leaving a lasting positive impact on our guests and the world
around us." Emphasis blocks with background media fade opacity over
three hundred milliseconds ease-out, a measured stylesheet rule. One
block carries the second looping video, fading in over five hundred
milliseconds ease-in-out like the hero.

## §7 Spaces carousel

Heading-large title "Aava spaces" with a body-medium paragraph about
serene guest rooms and inviting common areas designed with understated
elegance. Below, a horizontal carousel of three large cards labelled
"Shared spaces", "Wellness" and "Suites", each a full-bleed image panel
with the label beneath in sub-heading-small uppercase and the whole card
a link. Card widths are measured: seventy-five percent of the viewport
minus twenty-eight pixels on mobile, one third minus thirty-seven point
three pixels from the small breakpoint, one third minus sixty-one point
three pixels from extra-large, with sixteen-pixel gaps and twenty-four
pixels of trailing offset so the next card peeks. The carousel track
transitions transform over eight hundred milliseconds with
cubic-bezier(0.05, 0.6, 0.15, 1), forced important in the stylesheet;
rendered capture confirmed exactly one eight-hundred-millisecond
transform transition with that curve on the track element. The whole
carousel enters from four hundred pixels right, sliding to rest over
one thousand six hundred milliseconds with cubic-bezier(0.1, 0.4, 0.12, 1)
the first time it enters the viewport, and never repeats. Previous and
next arrow buttons carry the accessible labels "Previous slide" and
"Next slide"; the previous button starts disabled at the first position.
Dragging is enabled; looping is not. Card images scale to one point zero
seven on hover with a spring of stiffness one hundred and twenty and
damping twenty, while a pointer-parallax layer offsets the image by up
to ten pixels each way through springs of stiffness fifty, damping
twenty, mass nought point five. The shared motion configuration is
stiffness eighty, damping fifty, mass nought point five, vertical range
four pixels, resting scale one point one, and a smooth-scroll lerp of
nought point two.

## §8 Retreats statement and large media

Heading-large title "Aava retreats", a paragraph about thoughtfully
designed journeys of renewal blending the rhythms of the island's
seasons with practices that nurture mind, body and spirit, and a dark
"Book now" button. Then a full-bleed large media block, the third
looping video, square-ish crop, fading in over five hundred milliseconds
ease-in-out. Below it the emphasis statement repeats twice in the
reference, word for word; preserve that duplication exactly rather than
tidying it away: "With an emphasis on balance and longevity, Aava
retreats invite guests to recalibrate, release and rediscover
themselves in a serene, supportive environment. Every element is
crafted to inspire transformation that extends far beyond the time spent
on the island." Both instances use the centred narrow column.

## §9 Press quotations

Three press cards in a row on desktop, stacked on mobile. Each card: a
fictional masthead wordmark as a labelled placeholder, one quoted
paragraph in body-medium, and an underlined "Read more" link. Invented
mastheads such as "The Slow Traveller", "Northern Journal" and "Harbour
Review". Quotations praise the fictional retreat in general terms: five
seasonal retreats inspired by an old island belief in listening to the
land; a beacon of northern wellness opening next summer; a place of
absolute quiet among ancient forest. No real publication names, no real
journalists, no links to real articles; links point to a reserved
example domain placed mid-sentence in the surrounding copy if a URL must
be shown at all.

## §10 Newsletter and footer

A dark off-black band with a photographic background panel, heading
"Sign up for Aava news" in heading-medium beige, and an email form: one
email input, placeholder "Email", transparent fill, light-grey border,
three-pixel left radius, sixteen pixels horizontal and twelve vertical
padding, thirteen-pixel display text rising to fifteen on extra-large,
beige placeholder text, border turning white on hover and focus over
the one-hundred-and-fifty-millisecond colour transition, focus outline
removed in favour of the border change. A honeypot text field named
"website" sits in the form with tabindex minus one and autocomplete off;
keep it invisible and out of the tab order. The submit button reads
"Subscribe". No success or error state was observed; implement a quiet
inline confirmation line and label it as invented behaviour in code.

The footer is off-black with beige text. Two link columns in
sub-heading-small uppercase with nought point six pixels tracking,
hovering to mid grey over one hundred and fifty milliseconds: The
Island, Wellness, Culinary, Stay, Retreats, Seasons, Sustainability,
Story, How to get here; then Contact, Careers, Journal, Press, Cookies
Policy, Terms and Conditions, Privacy Policy. A large wordmark and a
small legal line close the page. No address, no phone number, no social
icons were recorded; do not invent a street address.

## §8A Motion Table

Source labels: CDP means rendered capture confirmed the value in the
browser; CSS means measured in the served stylesheet; JS means a literal
in the served JavaScript bundle. Durations are milliseconds.

| # | Element and trigger | Property, from to | Duration | Delay or stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page wrapper, route entry and exit | opacity 0 to 1 | 600 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CDP and JS |
| 2 | Header links, load and hover | colour to mid grey | 150 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CDP and CSS |
| 3 | Header layers, scroll past 80px down or 40px up | opacity cross-fade, two layers | 1000 | second layer 50 | cubic-bezier(0.4, 0, 0.2, 1) | JS |
| 4 | Menu icon bars, open and close | slide from minus 10px and plus 10px to 0, scale 0.8 to 1, opacity | 300 | 0 | not stated | JS |
| 5 | Close icon, menu toggle | rotate minus 45deg to 0, opacity; exit to plus 45deg | 200 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | JS |
| 6 | Menu panel, open | opacity 0 to 1, before children | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | JS |
| 7 | Menu panel, close | opacity 1 to 0, after children | 1000 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | JS |
| 8 | Menu nav column, open and close | x minus 20px to 0, opacity | 500 in, 250 out | 0 | cubic-bezier(0, 0.2, 0.2, 1) in, cubic-bezier(0.2, 0, 1, 0.3) out | JS |
| 9 | Menu media column, open and close | x plus 20px to 0, opacity | 500 in, 250 out | 0 | same pair as row 8 | JS |
| 10 | Menu media background, nav hover | background-colour swap | 150 | 0 | ease | JS |
| 11 | Menu caption, item active | margin-bottom 24px to 16px, opacity | 200 in, 100 out | 0 | not stated | JS |
| 12 | Hero video, can play | opacity 0 to 1 | 500 | 0 | ease-in-out | CDP and JS |
| 13 | Section videos, can play | opacity 0 to 1 | 500 | 0 | ease-in-out | CDP and JS |
| 14 | Month toggles, select | colour and background swap | 150 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| 15 | Availability panel, months chosen | height 0 to auto, opacity | 300 | 0 | ease-in-out | JS |
| 16 | Availability heading, panel open | y minus 10px to 0, opacity | 300 | 100 | not stated | JS |
| 17 | Availability rows, panel open | y 20px to 0, opacity | 300 | stagger 100 per row | not stated | JS |
| 18 | Emphasis block with background media | opacity | 300 | 0 | ease-out | CSS |
| 19 | Carousel entrance, first in view | x 400px to 0 | 1600 | 0 | cubic-bezier(0.1, 0.4, 0.12, 1) | JS |
| 20 | Carousel track, slide change and drag settle | transform | 800 | 0 | cubic-bezier(0.05, 0.6, 0.15, 1) | CDP and CSS |
| 21 | Carousel arrows, disabled state | border and glyph colour | 300 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CDP and CSS |
| 22 | Card image, hover | scale to 1.07, spring | spring | 0 | stiffness 120, damping 20 | JS |
| 23 | Card image, pointer move | translate up to 10px each axis, spring | spring | 0 | stiffness 50, damping 20, mass 0.5 | JS |
| 24 | Flyout scrim, open and close | opacity 0 to 1 over off-black at 50 percent | 400 | 0 | not stated | JS |
| 25 | Flyout panel, open and close | x 100 percent to 0, spring, max width 575px | spring | 0 | stiffness 180, damping 30, mass 1 | JS |
| 26 | Accordion panel, toggle | height 0 to auto, opacity, spring | spring | 0 | stiffness 180, damping 30, mass 1 | JS |
| 27 | Buttons, links, inputs, hover and focus | colour, background, border | 150 | 0 | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| 28 | Media panels, scroll into view | scale 1.1 and translateY 4 percent settling; three panels scale 1.05 | not recorded | 0 | not recorded | CSS inline start values only |
| 29 | Smooth scrolling, whole page | lerped scroll, factor 0.2 | continuous | none | not applicable | JS |
| 30 | Loading spinner, media preload | rotate 0 to 360deg, infinite | 1000 | 0 | linear | CSS, loader row not counted as page motion |

Rows one, two, twelve, thirteen, twenty and twenty-one are confirmed by
rendered capture: twenty animation events in total, comprising nine
one-hundred-and-fifty-millisecond colour transitions, three
five-hundred-millisecond ease-in-out video fades, one
six-hundred-millisecond wrapper fade, one eight-hundred-millisecond
carousel transform and five three-hundred-millisecond arrow colour
transitions, plus one zero-duration artefact. Everything else rests on
stylesheet measurement or bundle literals and is labelled so. The
scroll-linked media settle in row twenty-eight has measured start values
but no recorded curve; do not invent one.

Reduced-motion fallback, added by this rebuild because the reference has
none: under a reduced-motion preference, disable smooth scrolling,
remove the carousel entrance slide and card parallax, set every
transition and animation duration to one millisecond, keep opacity
changes instant, and show video poster frames instead of autoplaying
video. Content must remain fully reachable with motion removed.

## Responsive

Breakpoints measured in the stylesheet: small at six hundred pixels,
medium at seven hundred and sixty-eight, large at one thousand, extra
large at one thousand two hundred, double extra large at one thousand
five hundred and thirty-six, plus very wide steps at one thousand nine
hundred and twenty, two thousand four hundred and two thousand eight
hundred. The grid moves from eight to twelve columns at small and to
twenty-four at extra large; side padding moves twenty-four to forty to
sixty pixels at small and extra large. Type steps up at extra large as
listed in the palette and type section. The menu media half appears
only from large up. Carousel cards move from seventy-five percent width
to one-third width at small. Rendered mobile emulation at three hundred
and ninety by eight hundred and forty-four pixels showed the level-one
heading at thirty-eight pixels with no horizontal overflow; match that.
Hover styles are gated behind a hover-capable media query in the
reference; keep that gating so touch devices do not stick in hover
states. Below six hundred pixels a dedicated max-width rule exists;
stack press cards and footer columns there.

## What does not exist

No prices, no booking form beyond the month toggles, no room rates, no
testimonial star ratings, no map, no address, no phone number, no
social icons, no cookie banner observed, no language switcher, no
search, no account login, no dark-mode toggle despite a colour-scheme
utility existing in the stylesheet, and no reduced-motion handling in
the reference. The flyout and accordion in rows twenty-four to
twenty-six exist in the bundle but their homepage triggers were not
observed; build them as reusable components wired to the reservation
strip only if needed, and do not invent extra homepage sections for
them. Do not add a chat widget, a countdown, or a pop-up offer.

## Build

Build a single self-contained page with semantic landmarks: header, nav,
main, sections with labelled headings, footer. Use CSS custom properties
for every palette token and the motion values in the table. Implement
the carousel with native scroll snapping or a small transform track;
either is acceptable if the eight-hundred-millisecond
cubic-bezier(0.05, 0.6, 0.15, 1) settle and card widths match. A free
alternative to the reference stack is plain CSS transitions plus the Web
Animations API for the menu and availability sequences, and a tiny
spring integrator for rows twenty-two, twenty-three, twenty-five and
twenty-six; a free smooth-scroll library may be used but must respect
the reduced-motion fallback. Intersection observation for reveals uses
thresholds nought, nought point one, nought point five and one with a
root margin of fifty pixels top and minus fifty bottom, matching the
bundle literals. All media is labelled placeholder panels with aspect
ratios preserved; videos are muted, looping, inline, with posters.

## Verify

Check at three hundred and ninety, seven hundred and sixty-eight, one
thousand two hundred and one thousand nine hundred and twenty pixel
widths: no horizontal overflow, heading sizes match the scale, carousel
shows a peek of the next card, menu opens and closes with the timed
sequence, month toggles reveal staggered rows, videos fade in at five
hundred milliseconds and never show controls, footer links hover to mid
grey, the honeypot field is unreachable by keyboard, and reduced-motion
mode removes sliding and autoplay while keeping every word readable.
Confirm no currency symbols, no real place or publication names, and
that the duplicated emphasis paragraph appears exactly twice.
