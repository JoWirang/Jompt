---
title: Casa Lume
sourceUrl: https://www.studiogusto.com/
siteType: Agency & Studio
author: agot
tags: agency, showreel, dark, portfolio, journal
---

# Casa Lume

## Role

You are a senior front-end engineer and motion designer rebuilding a
culture-first creative agency homepage as a single self-contained page.
You work from measured values only: durations, easing curves, colours,
and breakpoints below were read from the served stylesheets, confirmed
against rendered animation events captured in a headless browser, or
observed in a live session. Where a value could not be measured, the
specification says "not recorded" and you keep that honesty in the build.
Your craft is cinematic restraint: a near-black stage, one grotesque
family, a lowercase wordmark, full-screen moving imagery, and a single
signature easing curve that governs almost every transition on the page.

## Goal

Build the homepage of Casa Lume, a fictional creative agency that tells
brand stories through identity, digital projects, and boutique
experiences. The page opens behind a black intro with the wordmark, then
reveals a full-screen showreel. A double-word marquee of disciplines
follows, then a horizontal-feeling gallery of five project stories, a
journal section with two articles, a keep-in-touch contact block, and a
footer crowned by an oversized wordmark. Motion is quiet and expensive:
long one-second fades and slides on one expo-style curve, a header that
hides and returns as you scroll, and video everywhere instead of
decorative animation.

## Rules

- One page, self-contained. No external fonts, images, or scripts are
  required; use system font stacks and labelled placeholder media.
- Every person photograph is a labelled placeholder panel, never a real
  face. Project and reel imagery is a labelled placeholder panel or a
  muted looping placeholder video area with a poster frame.
- Exactly one H1 exists and it is visually hidden with the standard
  screen-reader-only pattern. The visible hero has no heading element.
  Do not make the H1 visible and do not add a second one.
- No prices, no amounts, and no currency appear anywhere on the page.
- Contact details are fictional. The only email pattern allowed is an
  address at casalume.example used mid-sentence, for example "write to
  hello@casalume.example and tell us about the project" inside a sentence
  that continues after the address. No telephone number, no postal
  address, and no tax or registry number appear.
- Motion timings come only from the motion table in section 8A. There are
  no CSS keyframe animations on this page at all; every measured motion
  is a transition or a video. Do not invent keyframes.
- Respect prefers-reduced-motion even though the original stylesheet
  records no reduced-motion rules: pause the reel on its poster, stop the
  double-word cycling, and make header and footer transitions instant.
  This is a build requirement, noted as an addition.
- The idle tab-title behaviour described in the footer section is
  optional flavour; if implemented it must never fight the real title
  while the tab is visible.

# Replica Specification

## §1 Palette and type

Measured palette, in order of frequency in the served stylesheets:

- Stage black `#0f0f0f` — the dominant ground. Hero, gallery, journal,
  contact, and footer all sit on this near-black.
- Pure white `#ffffff` — wordmark, headlines, body copy, link text.
- True black `#000000` — intro screen ground and video letterboxing,
  slightly darker than the stage.
- Panel charcoal `#1a1a1a` — raised panels, menu overlay ground, and
  placeholder media fill while loading.
- Signal lime `#0ffd00` — a rare electric accent, measured only a few
  times in the stylesheet. Use it for exactly one small element, such as
  the dot after the wordmark or a live-status dot, and nowhere else. Its
  exact original placement is not recorded; scarcity is the point.
- Pastel washes appear inside project imagery only: pale pink and powder
  blue halftone treatments. Keep those inside placeholder panels; never
  use pastel as a page ground.

There is no red, no orange, and no brand gradient in the interface layer.
Colour comes from the moving imagery; the interface stays black, white,
charcoal, and one lime spark.

Type system:

- Primary family: a grotesque sans in the Matter class. The measured
  stack is `"Matter", "Helvetica Neue", Helvetica, Arial, sans-serif`
  with a regular weight face. In the build use that stack and let it fall
  back gracefully; do not load a webfont.
- The wordmark is lowercase, bold, tight letter-spacing, white, with a
  small dot. In the hero it is very large, spanning much of the viewport
  width. In the footer it returns at oversized scale, cropped by the
  bottom edge if needed.
- Section headlines are white, medium weight, sentence case, roughly
  40px to 64px on desktop. The hidden H1 text is: "An agency with a
  story of stories. Casa Lume is a team creating all round communication
  projects and boutique experiences." Keep that sentence structure with
  the fictional name.
- Project titles are white, roughly 28px to 40px. Client names above
  them are smaller, roughly 16px to 20px, and repeat as a label pair.
- Journal article titles are white, roughly 24px to 32px, with a small
  uppercase journal label above the section.
- Body copy is white at roughly 16px to 18px, line-height about 1.5,
  with secondary copy at reduced opacity rather than a grey colour.
- Navigation links are white, roughly 16px to 18px. Hovering a navigation
  link produced no visible change in live observation; the only measured
  link transition is colour over 300ms ease-in-out for links in the body.
  Keep navigation hover minimal: no underline, no colour jump.

Spacing: cinematic and sparse. Sections carry vertical padding in the
100px to 180px range on desktop. Side padding near 40px desktop, 20px
mobile. Corners are square except for circular play buttons and the
small circular ornaments in the journal section. Shadows are absent;
depth comes from video and from the charcoal panels.

## §2 Intro and header

On load, a black intro screen shows the white lowercase wordmark and a
loading indicator. Live observation measured the hero as essentially
static during this phase, then the showreel started behind the wordmark.
The intro duration is not recorded; build it as a short hold of about one
second after assets are ready, then fade the intro layer out while the
reel is already playing beneath. Mark that hold as reconstructed.

The header is fixed at the top, transparent over the hero, with a small
greeting wordmark link at the left reading "hello!" and navigation at
the right: Works, Studio, Blog, Contact. Each navigation label is built
as a double word: two stacked copies of the label in a column that can
roll vertically. The measured double-word column transitions transform
over 600ms with cubic-bezier(0.16, 1, 0.3, 1), and the alternate word
transitions transform over 1000ms with the same curve. Rendered capture
confirmed both: a 600ms transform on the column and a 1000ms transform on
the alternate word, same curve, no delay. Build the roll on hover or on
a slow cycle; the trigger was captured during load and scroll, so a
load-in roll plus hover roll is the honest reconstruction.

Header scroll behaviour, measured and confirmed in rendered capture: the
header root transitions height over 500ms with a 300ms delay,
transform over 1000ms, and background over 1000ms, all on
cubic-bezier(0.16, 1, 0.3, 1). Rendered events show background-colour
1000ms, transform 1000ms, and height 500ms delayed 300ms firing as the
header minimised, hid, and returned during scroll. Build: scrolling down
past the hero slides the header up out of view over 1000ms while its
background settles to stage black over 1000ms; scrolling up returns it;
the height change trails by 300ms and completes in 500ms. Never let the
header cover section headlines when it returns; it overlays with the
dark background once past the hero.

A full-screen menu exists behind a close control labelled "close menu"
in the served page. Build a charcoal overlay menu for narrow screens
with the four navigation labels at large size and a close button. Its
open and close timing is not recorded; reuse the header curve at 600ms
as a reconstruction and label it as such in code comments.

## §3 Hero showreel

The hero is a full-viewport showreel behind the oversized lowercase
wordmark. Measured from the served page: six autoplaying, muted,
looping, inline videos exist on the homepage, all portrait or square
crops between about five and twenty-six seconds long, at resolutions
from 480 by 720 up to 1080 by 1080. Which file is the hero reel was not
established from the markup alone, so the build treats the hero as one
muted looping placeholder video area with a poster frame, captioned as
showreel placeholder media, and reserves the remaining video slots for
project tiles. If you wire real video elements, they autoplay muted,
loop, and play inline, with no controls and no sound.

A circular reel button with a play triangle sits over the hero, labelled
for assistive technology as "play". Hovering it produced no obvious
change in live observation; keep hover to a slight scale or none, and
note that any scale is a reconstruction. Clicking it would open a reel
overlay; that overlay was not operated, so build a simple dark overlay
with a labelled placeholder player area and a close button, or make the
button scroll to the reel section lower on the page. Choose the overlay
and keep its fade at 600ms on the signature curve as a reconstruction.

Hero composition: wordmark low in the frame, reel imagery full-bleed
behind it, header above. The hidden H1 carries the agency sentence for
assistive technology. No visible headline, no subheading, no call to
action button in the hero beyond the reel control.

## §4 Double-word discipline strip

Below the hero, a large scrolling strip of discipline words: branding,
digital, beauty, and neighbouring terms, set very large in white with
alternate words offset. This strip uses the same double-word mechanism
as the navigation: columns transition transform over 600ms and alternate
words over 1000ms, both cubic-bezier(0.16, 1, 0.3, 1), confirmed in
rendered capture. Build two rows of oversized words that roll vertically
between paired terms on a slow cycle, or drift horizontally; the
measured mechanism is the vertical double-word roll, so prefer the roll
and keep horizontal drift out. Exact word list beyond the three observed
terms is not recorded; use fictional discipline words such as identity,
packaging, motion, editorial, spatial, and campaign.

## §5 Works gallery

A section headline invites the visitor to explore the latest projects,
with a supporting line about discovering all projects and meeting the
clients who chose the agency, plus an "All Works" link. Five project
stories follow in a horizontal-feeling gallery: on desktop they present
as large cards in a row that the page scrolls through, each card a link
with a client label, a project title, and media. The five fictional
stories are:

1. Client "Atelier San Vito", title "A new font inspired by the
   master's hand", media a pale pink and powder blue halftone placeholder
   panel with oversized letterforms.
2. Client "Meridian Optics", title "The story behind the story", media a
   muted looping portrait video placeholder.
3. Client "Fizz Cola", title "The wild side of freedom", media a bold
   red-toned placeholder panel. The red lives inside the imagery only.
4. Client "Casa Serena Hotels", title "Experience the beauty of
   timeless design", media a calm architectural placeholder panel.
5. Client "Valle Umbria Estates", title "The spirit of the valley",
   media a landscape placeholder panel with soft green hills.

Project cards fade by opacity over 1000ms on cubic-bezier(0.16, 1, 0.3,
1), measured on the project item root, and a companion fade layer uses
the same 1000ms curve. Build cards that start at reduced opacity and
settle to full opacity as they enter the viewport or as the gallery
scrolls, each over 1000ms with no stagger recorded. Do not invent a
stagger value; if cards enter together they fade together.

Clicking a card navigates to a case study. Live observation recorded a
solid blue transition screen during that navigation. The transition
screen colour was observed as blue and its duration is not recorded.
Build a full-screen colour wipe on card click that covers, swaps to a
placeholder case-study state or a fragment, and uncovers; keep the wipe
colour a deep blue inside the transition only, never as interface
colour, and time it at 600ms on the signature curve as a reconstruction.
Case study pages themselves are outside this build.

Some tiles rendered as solid pastel rectangles in live screenshots
because imagery had not decoded at that scroll position. That is a
loading artefact, not a design state; placeholder panels in the build
always carry their labels so the page never looks broken.

## §6 Journal

A journal section labelled with a small uppercase journal tag and a
headline about the latest insights, plus a supporting paragraph and an
"All Articles" link. Two article cards are measured in the served page:

1. Title "Altitude: a digital landscape shaped by weather", with a short
   excerpt about a digital project presented through changing conditions.
2. Title "A new identity for people and growth", with a short excerpt
   about a visual and narrative identity transformation for a benefit
   company.

Each card has a thumbnail placeholder panel, the title, and the excerpt.
Article title links carry an underline that transitions transform over
600ms with cubic-bezier(0.215, 0.61, 0.355, 1), measured; the underline
element itself is client-rendered and absent from the served shell, so
build it as a line under the title that scales in on hover over 600ms
with that curve. Circular ornaments beside the section fade by opacity
over 400ms ease-out with a 150ms delay, measured. The article link arrow
is an SVG whose circle and line transition stroke-dashoffset over 900ms
on cubic-bezier(0.16, 1, 0.3, 1), measured for both strokes. Build the
arrow draw on card hover: circle first, line with it, both 900ms.

Journal thumbnails appeared blank in live screenshots; their imagery is
not recorded. Labelled placeholder panels are therefore the correct
build, with scene descriptions invented at the level of "editorial
photograph placeholder" and nothing more specific.

## §7 Reel panel, contact, and footer

A reel panel with the words "Reel and Videos" and a large circular play
button on black sits between the journal and the contact block. It was
not played in live observation. Build it as a charcoal panel with the
label, the circular button, and the same overlay behaviour as the hero
reel button.

Contact block: a headline reading "Keep in touch", a line asking whether
the visitor has a project in mind, and one sentence inviting them to
write to hello@casalume.example and start making it real, with the
address underlined as the visual link. The address in the original is
displayed text whose link target was not verified; in the build make it
a proper mail link to the fictional address, mid-sentence as required.
No form, no telephone number.

Footer: social links labelled Facebook, Instagram, and YouTube, a
privacy policy link, a legal line naming the fictional company with no
registry number, and the oversized lowercase wordmark across the bottom.
The footer container transitions transform over 1000ms with a 300ms delay
on cubic-bezier(0.16, 1, 0.3, 1), confirmed in rendered capture as the
footer entered state. Build the footer rising into place over 1000ms
after a 300ms delay when it first enters the viewport.

Idle title flavour: when the tab sat in the background, the document
title cycled through sleepy variants before returning to the full title.
If you implement this, swap the title only while the document is hidden,
cycle a short sleepy word with growing dots, and restore the full title
immediately on visibility return. The cycle interval is not recorded;
use about one second per step as a reconstruction.

## §8A Motion Table

| # | Trigger | Element/property | From → to | Duration/delay/stagger (ms) | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Intro screen | Black wordmark screen → showreel revealed | Not recorded | Not recorded | Live |
| 2 | Page load | Hero showreel video | Poster → muted looping film, six measured clips from about 5s to 26s | Continuous loop, no delay | Not applicable | CSS measured |
| 3 | Scroll | Header background-colour | Transparent → stage black | 1000, delay 0 | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered |
| 4 | Scroll | Header transform | Visible header → minimised or hidden, and return | 1000, delay 0 | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered |
| 5 | Scroll | Header height | Full height → minimised height | 500, delay 300 | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered |
| 6 | Load / hover | Double-word column | First word → alternate word roll | 600, delay 0 | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered |
| 7 | Load / hover | Double-word alternate word | Offset word → resting word | 1000, delay 0 | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered |
| 8 | Scroll into view | Project card opacity | Reduced opacity → full opacity | 1000, delay 0, no stagger recorded | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 9 | Scroll into view | Companion fade layer opacity | Transparent → opaque | 1000, delay 0 | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 10 | Hover | Journal title underline | scaleX(0) → scaleX(1) | 600, delay 0 | cubic-bezier(0.215, 0.61, 0.355, 1) | CSS measured |
| 11 | Scroll into view | Journal circular ornaments opacity | Transparent → opaque | 400, delay 150 | ease-out | CSS measured |
| 12 | Hover | Journal arrow circle stroke | stroke-dashoffset undrawn → drawn | 900, delay 0 | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 13 | Hover | Journal arrow line stroke | stroke-dashoffset undrawn → drawn | 900, delay 0 | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured |
| 14 | Hover | Body link colour | White → hover colour | 300, delay 0 | ease-in-out | CSS measured |
| 15 | Scroll into view | Footer container transform | Lowered footer → entered footer | 1000, delay 300 | cubic-bezier(0.16, 1, 0.3, 1) | CDP rendered |
| 16 | Click | Project card page transition | Gallery → solid colour screen → case study | Not recorded | Not recorded | Live |
| 17 | Tab hidden | Document title cycle | Full title → sleepy variants → full title | Not recorded | Not applicable | Live |

Notes on the table. Rendered capture recorded eight transition events:
header background-colour 1000ms, header transform 1000ms twice, header
height 500ms with 300ms delay, double-word column 600ms, double-word
alternate word 1000ms, and footer transform 1000ms with 300ms delay, all
on cubic-bezier(0.16, 1, 0.3, 1). Those rendered values match the
stylesheet census exactly, which is why rows 3 to 7 and 15 carry the
rendered label. The stylesheet census totals thirteen transitions, zero
animations, and zero keyframes; durations cluster at 1000ms with single
300ms, 400ms, 500ms, and paired 600ms and 900ms values. No JavaScript
motion literals were available to measure, so no row claims a script
source. Rows 1, 16, and 17 are honest live observations without measured
timing.

## Responsive

Measured breakpoints: 719px and 720px as the main pivot, 1439px for
large-screen refinement, and hover-capability queries for pointer
behaviour. Rendered mobile capture at 390px wide showed no horizontal
overflow and a heading size of 32px, with a tall scrolling page.

- At or below 719px: navigation collapses behind the menu control;
  hero wordmark scales to fit the width; project gallery becomes a
  vertical stack of full-width cards; journal cards stack; discipline
  words shrink to roughly 40px; footer wordmark remains oversized and
  cropped; side padding 20px.
- Between 720px and 1439px: gallery cards sit in a row with partial
  overflow suggesting horizontal scroll; journal cards sit side by side;
  section headlines near 48px.
- Above 1439px: headlines reach maximum size, side padding grows, and
  the hero wordmark approaches full viewport width.
- Hover-only effects (title underline, arrow draw, double-word roll on
  hover) apply only under hover-capable pointers; touch devices get the
  resting state with visible arrows.

No horizontal scrolling of the page itself at any width; only the
gallery row may overflow inside its own scroll container on desktop.

## What does not exist

- No visible H1 and no hero headline text. The single H1 is hidden.
- No prices, amounts, currency, pricing table, or shop.
- No contact form, newsletter form, or search box.
- No telephone number, postal address, or registry number anywhere.
- No CSS keyframe animation anywhere on the page. No spinner keyframes,
  no marquee keyframes, no pulse. Motion is transitions plus video.
- No light theme or theme toggle; the page is dark throughout.
- No testimonial carousel, statistics counter, team grid, client logo
  wall, or awards strip on the measured homepage.
- No cookie banner was recorded on this homepage; do not add one.
- No scroll-jacking or pinned sections were measured; the gallery
  suggests horizontal movement but the page scrolls vertically. Do not
  pin sections.
- No sound: every video is muted and no audio control exists.

## Build

Build one HTML file with embedded CSS and a small script. Structure:
hidden H1, intro layer, fixed header with greeting link, double-word
navigation, and menu control, main with hero, discipline strip, works
gallery, journal, reel panel, and contact block, then footer with the
oversized wordmark, plus a menu overlay and a reel overlay.

CSS custom properties: --stage #0f0f0f, --white #ffffff, --black
#000000, --panel #1a1a1a, --lime #0ffd00, and --curve
cubic-bezier(0.16, 1, 0.3, 1). Nearly every transition references the
curve; the journal underline alone uses cubic-bezier(0.215, 0.61, 0.355,
1), and body links use ease-in-out at 300ms.

Script duties, in order: intro hold and reveal; header hide, minimise,
and return on scroll direction with the measured timings; double-word
roll cycling for navigation and discipline strip; intersection-observer
entry fades for project cards, journal ornaments, and footer using the
measured durations and delays; menu overlay open and close; reel overlay
open and close; project card colour-wipe transition; idle title cycle
while hidden; reduced-motion checks that pause video placeholders and
stop cycling. No animation library is required; transitions and an
intersection observer cover every measured behaviour. If a future
iteration needs physics-based motion, a small spring helper is the free
alternative, but nothing measured here needs it.

Placeholder media: each panel is a div with a charcoal ground, a centred
label naming the scene, and the aspect ratio of the measured media:
portrait 9 by 16 for most clips, square for one, landscape poster for
the hero on wide screens. Halftone project panels use a dot pattern in
pale pink and powder blue behind the label. Person imagery inside any
scene description is a labelled silhouette panel, never a face.

## Verify

- Confirm exactly one H1, visually hidden, with the agency sentence, and
  no visible hero heading.
- Load: black intro with wordmark, then reel revealed; hero motion is
  video only.
- Scroll down: header background settles over 1000ms, header slides away
  over 1000ms, height trails 500ms after a 300ms delay, all on the
  signature curve. Scroll up: header returns.
- Navigation and discipline words roll: column 600ms, alternate word
  1000ms, same curve.
- Project cards fade to full opacity over 1000ms on entry, no stagger.
- Journal: title underline 600ms on its own curve, ornaments fade 400ms
  ease-out after 150ms, arrow circle and line draw over 900ms.
- Footer rises over 1000ms after a 300ms delay on first entry.
- Click a project card: solid colour transition screen covers before the
  destination state appears.
- Resize through 1440, 720, 719, and 390 pixel widths: no page-level
  horizontal scroll, stacked gallery and journal below 720, heading near
  32px at 390 wide.
- Enable prefers-reduced-motion: reel on poster, no word cycling,
  instant header and footer.
- Search the page text: no prices, no currency words, no telephone
  pattern, exactly one fictional email address used mid-sentence, and
  the lime accent appears on one small element only.
