---
title: Tessellara Studio
sourceUrl: https://meraia.it
siteType: Agency & Studio
author: agot
tags: immersive, scroll-story, 3d, editorial, one-of-one
---

# Tessellara Studio

## Role

You are a senior creative developer building a single-page immersive studio
site for a fictional creative studio named Tessellara Studio. You write
hand-rolled HTML, CSS, and JavaScript with no page builder, no bought theme,
and no video anywhere on the page. Every scene is rendered live in the
browser while the visitor scrolls.

## Goal

Build one long scrolling page that reads like a directed story rather than a
brochure: a loading curtain, a hero with two reaching hands (one human, one
robotic) drawn as labelled placeholder artwork, three featured one-of-one
works, a four-part manifesto, an about passage, five services, a five-step
method, a star-field finale, a contact form, and a dawn footer with counted
statistics. The visitor should feel they crossed through the site, not that
they looked at it.

## Rules

- Fictional brand, people, clients, places, and copy only. The contact email
  is hello@tessellara.example and it must appear mid-sentence, never at the
  end of a sentence. No real phone numbers, no real postal addresses, no
  photographs of people; every image is a labelled placeholder panel.
- No video element, no autoplaying media, no currency symbols, and no amounts
  written as digits with a currency code; write any amount in words.
- All motion values below are measured specifications, not suggestions. Use
  the exact millisecond durations, delays, staggers, and easing curves given
  in the motion table.
- Honour prefers-reduced-motion and an on-page "stop the animations" reading
  preference: both collapse every animation and transition named below to
  none, and content must remain fully readable with motion removed.
- Keep every word of copy in the HTML itself so the page is readable by
  search engines and answer engines without executing JavaScript.
- Do not use a CSS framework utility layer for the motion system; author the
  keyframes by hand. A smooth-scroll library is permitted (see Build).

# Replica Specification

## §1 Palette and type

- Paper: #f4efe6. Ivory panel: #f4eee3. Warm cream card: #f4e7d2.
- Ink: #253036. Deep ink panel: #1b2327. Darker slate: #253036 at 78 percent
  opacity for secondary text, written as rgba(37, 48, 54, 0.78).
- Signal red: #c8102e. Sanguine sketch red: #a35641. Terracotta: #e08f72 and
  #e69274, deepened to #c9704f for small text on paper.
- Amber light: #ffb469, bright orange #ff8a1f, deep orange #e8791a, soft
  gold #ffb347, pale lamplight #fff1d6, muted brass #e2bd73.
- Night sky: #020411. Pure white #ffffff and near-white #fffdf8 are reserved
  for the finale and footer dawn.
- Typeface: Manrope with system-ui and sans-serif fallbacks, one family for
  everything; weight and size carry the hierarchy. The H1 is
  clamp(44px, 5vw, 84px), 40px at the first mobile breakpoint, and 36px at
  390px viewport width. Eyebrow labels are 12px to 13px, uppercase, letter
  spacing 0.18em to 0.22em. Body copy is 17px to 19px with line height 1.55.
  Section headings run 40px to 64px on desktop. Roman numerals I, II, III,
  and IV label the works and the manifesto parts.
- Corners are mostly square; work frames and cards use a 2px to 6px radius.
  Hairlines are 1px in ink at 14 percent opacity. Shadows are warm and soft:
  0 24px 60px rgba(27, 35, 39, 0.18) under lifted work frames.

## Loading curtain

On first load a full-viewport curtain covers the page. It carries the
wordmark, a counter that climbs from zero to one hundred percent, a revision
line in the form "Revision 01 of 1071" with the second number fictionalised
in your build, and the line "The others you will never see." A wave line
slides continuously behind the counter. When loading completes, the curtain
splits into two halves that slide apart horizontally over 1100ms with
cubic-bezier(0.7, 0, 0.2, 1), the inner meta lines fade over 450ms ease, the
counter block fades and shifts over 450ms ease with a 400ms ease-out
transform, and the whole curtain fades out over 600ms ease after a 100ms
delay, then visibility flips to hidden at 750ms. A thin progress bar fills
with a 750ms cubic-bezier(0.7, 0, 0.2, 1) transform; near the end it snaps
with a 360ms cubic-bezier(0.6, 0, 0.9, 0.4) transform. The curtain must never
trap the page: if scripts fail, content is visible underneath.

## Header and menu

A fixed header holds the wordmark on the left, a language toggle reading EN,
a contact link, and a menu button. The wordmark is built from falling letter
spans: on load each letter drops in with a 420ms
cubic-bezier(0.5, 0, 0.9, 0.4) transform and a 360ms ease-in opacity, delayed
by (index minus 4) times 50ms, so the measured delays run 0ms, 100ms, 150ms,
and 200ms across the tail letters. On hover or focus of the widened wordmark,
letters expand their max-width and right padding over 450ms
cubic-bezier(0.6, 0, 0.2, 1) after a 500ms delay, spelling the full name out
from the short form; the rendered capture measured 500ms duration with a
500ms delay for the padding-right and max-width properties. The header
background fades over 500ms ease, and header children other than the wordmark
fade over 500ms ease when a scene takes over. The menu button icon morphs
with a 450ms cubic-bezier(0.6, 0, 0.2, 1) transform. The full-screen menu
opens by clip-path over 750ms cubic-bezier(0.6, 0, 0.2, 1), visibility
delayed 750ms on close and 0ms on open. Menu links rise with an 800ms
cubic-bezier(0.2, 0.7, 0.2, 1) transform and a 300ms ease colour change; the
menu side column fades and rises over 700ms with a 350ms delay, opacity ease
and transform cubic-bezier(0.2, 0.7, 0.2, 1). Menu entries, in order: Home,
The works, Award sites, Special events, About, Why one of one, What we do,
Magazine, Contact, then a language row and a reading-preferences row with
two toggles labelled "Stop the animations" and "Larger text". Colour-bearing
chrome (wordmark, skip link, preference pills, round buttons) transitions
colour, background colour, and border colour over 600ms ease so the header
can invert over dark scenes without a flash.

## Hero

The hero fills the viewport on paper #f4efe6. An eyebrow reads "Immersive
websites". The H1 reads "Websites you do not look at. You cross through
them." with the final verb set in signal red #c8102e. A standfirst reads:
"We are Tessellara, an independent creative studio: one-of-one immersive
sites, search and answer-engine visibility, and bespoke AI applications."
Two calls to action follow: "See the works" and "Go to contact". Behind and
around the type, two hands reach toward each other across the scene, one
human and one robotic, built as labelled placeholder artwork with articulated
fingers that respond to pointer movement finger by finger; when the pointer
is still, the hands drift on their own. Hero children enter with a 1000ms
ease opacity and a 1000ms cubic-bezier(0.2, 0.7, 0.2, 1) transform once the
curtain lifts. A seasonal card in one corner offers an advent-calendar style
"Open today's window" link; its two door leaves swing on rotateY to minus
75 degrees and plus 75 degrees, holding closed from 0 to 55 percent of a
5500ms cubic-bezier(0.5, 0, 0.2, 1) cycle after a 1500ms delay, open between
70 and 88 percent, then closed again, looping. The card itself fades in over
1000ms ease after a 550ms delay, and its background crossfades over 300ms
ease on hover. A scroll invitation pill sits low in the hero: it rises with
a 500ms cubic-bezier(0.2, 0.7, 0.2, 1) transform and 500ms ease opacity,
hides with visibility delayed 500ms, and while shown its dot bobs on a
1500ms ease-in-out loop (translateY 0 to 8px at 60 percent, opacity 1 to
0.15), its hand glyph travels 1700ms cubic-bezier(0.45, 0, 0.3, 1)
(translateY 7px and opacity 0, to opacity 1 at 20 percent, translateY minus
6px at 70 percent, translateY minus 9px and opacity 0 at the end), and its
arrow pulses opacity 0.3 to 1 over 1500ms ease-in-out. A finger-sign marker
emits a ring that scales 0.55 to 1.7 while fading over 1900ms ease-out,
looping. Link underlines in the hero sweep background-size over 800ms
cubic-bezier(0.6, 0, 0.2, 1) after a 700ms delay, measured nine times in the
rendered capture.

## Featured works

Heading: "Every site is a one-of-one work. Step in and cross through them."
Three large work entries stack vertically, each with a roman numeral, a
fictional client title, a meta line of disciplines separated by middle dots,
two or three sentences of story, an awards line, and two links: "Discover
the work" and "Enter the site". The three fictional entries are: I, a
learning specialist whose site opens like a notebook, one sentence on entry
and a method that turns page by page in two languages, five international
awards; II, a visibility consultant whose opening scene is a mind made of
thousands of real words from the trade that rotates, answers the mouse, and
can be crossed through, six international awards; III, this very studio
site, opening with the two hands and ending with a robot arm flying between
sheets of paper toward a circle of light, ten international awards. Each
work frame reveals when it enters the viewport: a diagonal clip-path wipe
runs 1300ms cubic-bezier(0.62, 0, 0.18, 1) from polygon points pushed off
the left edge to points pushed past the right edge, a blade of light crosses
the frame translateX minus 90 percent to plus 110 percent over the same
1300ms, and the image settles from scale 1.14 to scale 1 over 1900ms
cubic-bezier(0.2, 0.7, 0.2, 1); all three share a per-item delay of index
times 160ms, so the second work starts 160ms after the first. Frames lift on
hover with a 700ms cubic-bezier(0.2, 0.7, 0.2, 1) transform and a 500ms ease
box-shadow, and a sheen overlay fades over 400ms ease. Entering a work
triggers a page transition: the works container scales and shifts over
1100ms cubic-bezier(0.3, 0, 0.2, 1) while the scene fades over 260ms ease;
leaving reverses over 800ms cubic-bezier(0.2, 0.7, 0.2, 1) with a 600ms ease
fade. A "watch again" control fades over 600ms ease. Section titles fade and
rise over 1000ms after a 350ms delay, and a sky note under the title fades
in over 1200ms after a long 2400ms delay.

## Manifesto

Four numbered statements, each a large heading with one short paragraph and
a progress fraction in the form I / IV through IV / IV: "One of one." Every
site is made on the client, never merely for them; an identical one will
never exist. "Works, not pages." No ready-made models and no lookalike
pages; each site starts from zero. "A character, a story, a direction." A
beginning, a protagonist, an ending; the site is remembered, not visited.
"Nothing seen before." The idea is human, the speed belongs to the machine,
together they make wonder. Headings animate with the letter systems in the
motion table: rising lines, tumbling letters, sketch-stroke letters that
fill in, spaced letters that contract from blur, and a clipped strip reveal
with letter spacing collapsing from 0.5em. A thread line with nodes runs
beside the statements; node circles transition opacity and fill over 350ms
ease as each statement becomes active, and the thread path draws with a
450ms linear stroke-dasharray transition, a bridge segment over 220ms
linear, and a spark that fades over 500ms ease.

## About

Eyebrow "About", heading "We are an independent creative studio." Two
paragraphs: everything starts from an inspiration and the team swims against
the current while the web hurries, building sites that tell stories with
beauty so visitors slow down, stay, and remember; direction, motion, 3D, and
search visibility run on the studio's own engine, with bespoke applications
built with AI treated as a workshop whose speed is used to make things
better, not merely sooner. Key words inside the paragraphs are set in
terracotta #e08f72 and gain an underline sweep of background-size over 800ms
cubic-bezier(0.6, 0, 0.2, 1) after a 700ms delay when their line reveals.

## Services

Heading "What we do." Five numbered rows, each a heading and one paragraph:
Immersive sites (you scroll, the story carries you, to the very end, on
computer and phone alike); Search, answer, and generative visibility
(beautiful to see and easy to find, every word kept in the page and written
to be read, so search finds you, answer engines cite you, and you become
the answer; three acronyms, one job); Motion and 3D (no video, no tricks,
every scene born in the browser the instant you scroll); The engine (no
bought theme and no seen-before model, each site built from zero on the
studio engine, light and opening in an instant, delivered with a one-of-one
seal carrying its number, date, and author); AI applications and vibe coding
(management tools, panels, and bespoke instruments, told in words, written
by the machine, directed and tested by people, real applications used every
day). Row headings transition colour over 600ms ease as they activate. On
pointer devices, hovering a row makes its heading letters pop with a 450ms
cubic-bezier(0.3, 1.5, 0.5, 1) transform and a 300ms ease opacity while the
paragraph fades over 500ms ease. A live cable graphic threads the rows: its
path animates stroke-dashoffset to minus 18 over 400ms linear, looping; a
pulse ring scales 0.35 to 3.4 while fading over 1250ms ease-out, looping; a
spark scales 0.7 to 1.25 over 420ms ease-in-out, alternating; on discharge
the outer ring bursts scale 0.4 to 9 over 750ms
cubic-bezier(0.2, 0.7, 0.2, 1), sparks flare scale 0.5 to 2.4 rotating 24
degrees over 600ms ease-out, and the core swells scale 1 to 3.2 to 0 over
750ms ease-out. The cable tail fades over 700ms ease, its pulse over 250ms
ease, and its spark over 200ms ease.

## Method

Eyebrow "The method", heading "First we listen, then we build." Five steps
in order: Listening (a conversation, and from it one idea tailored to the
teller); Storyboard (the story drawn before it is written, the scenes, the
rhythm, where you breathe and where your jaw drops); Direction (every scene
has a time and a gesture, no accelerations and no noise, first you look,
then you read); The work (from sketch to living page on the studio engine,
the right words present from day one, not at the end); Delivery (a site with
a beginning and an ending, and a person who answers). Step titles use the
two-part method animation: the first part resolves from blur 6px and letter
spacing 0.08em over 1200ms ease with a per-line delay of index times 300ms,
then the second part drops in like bricks, translateY minus 1.3em rotate
minus 8 degrees to rest over 620ms cubic-bezier(0.3, 1.6, 0.5, 1) starting at
1150ms plus index times 55ms. A sketch panel beside the steps wipes in with
a 1150ms cubic-bezier(0.6, 0, 0.2, 1) clip-path, its step buttons transition
colour over 400ms ease, their underline grows width over 500ms
cubic-bezier(0.2, 0.7, 0.2, 1), the caption crossfades over 350ms ease, and a
blade of light passes down the panel translateY 0 to 100 percent over
1150ms cubic-bezier(0.6, 0, 0.2, 1), fading in by 6 percent and out after 94
percent. A full-bleed image band elsewhere on the page fills by clip-path
over 1500ms cubic-bezier(0.6, 0, 0.2, 1) after a 250ms delay.

## Finale, contact, and footer

The finale darkens to night #020411 with a real star field rendered as
points, captioned as the true stars above a fictional town at this moment.
Heading: "The future, now." Copy: "The next one of one already has a name.
Perhaps yours." A "Replay the journey" control restarts the scroll story.
The contact block asks "If you have a company, you have a story to tell."
and presents a form: name, company, email, your current site, what you would
like visitors to feel, an anti-spam check, a consent checkbox linked to a
privacy notice, and a submit button labelled "Tell us about your company".
The contact section fades and rises over 1000ms after an 800ms delay; its
heading and intro transition colour over 1200ms after a 900ms delay. Inputs
transition border colour and box-shadow over 300ms ease on focus; the submit
button transitions background colour, colour, and box-shadow over 300ms
ease; the consent checkbox fills over 200ms ease with its tick scaling over
200ms ease. The footer dawns: a sky layer fades in over 1800ms ease, a dawn
gradient rises over 2800ms cubic-bezier(0.2, 0.7, 0.2, 1) after a 150ms delay
with opacity over 2200ms ease, and its breathing glow pulses filter
brightness 0.8 to 1.25 over 5500ms ease-in-out, looping. Footer columns rise
over 900ms cubic-bezier(0.2, 0.7, 0.2, 1) with opacity over 800ms ease, both
delayed 1900ms. A statistics line reads "This site is also a one of one."
followed by four counted figures with labels for revisions, images, juries,
and lines of code, and the note "numbers counted, not estimated"; the
figures count up when revealed. Footer link underlines sweep background-size
over 500ms cubic-bezier(0.6, 0, 0.2, 1). A cookie notice offers refuse and
accept buttons, explains anonymous cookieless counting, and slides in as a
small card whose transform runs 500ms cubic-bezier(0.2, 0.7, 0.2, 1) with
opacity over 450ms ease. A cutting-light divider runs a bright segment
translateX minus 100 percent to 556 percent over 2100ms linear, looping,
with a second segment to 1112 percent over 3100ms linear delayed minus
1300ms so it is already mid-run on arrival.

## §8A Motion Table

| Trigger | Element / property | From to | Duration / delay / stagger ms | Easing | Source |
|---|---|---|---|---|---|
| Load | Curtain halves transform | Closed to slid apart | 1100 / 0 | cubic-bezier(0.7, 0, 0.2, 1) | CSS measured |
| Load complete | Curtain opacity, visibility | 1 to 0, visible to hidden | 600 / 100, visibility at 750 | ease | CSS measured |
| Loading | Progress bar transform | Empty to full | 750 / 0, snap 360 | cubic-bezier(0.7, 0, 0.2, 1), snap cubic-bezier(0.6, 0, 0.9, 0.4) | CSS measured |
| Load | Wordmark letters transform, opacity | Dropped and transparent to rest | 420 and 360 / stagger 50 per letter, measured delays 0, 100, 150, 200 | cubic-bezier(0.5, 0, 0.9, 0.4), ease-in | CDP rendered |
| Wordmark hover | Letters max-width, padding-right | Short form to full name | 500 / 500 rendered, 450 / 500 in CSS | cubic-bezier(0.6, 0, 0.2, 1) | CDP rendered |
| Menu open | Menu clip-path | Closed inset to full | 750 / 0, visibility 0 open and 750 close | cubic-bezier(0.6, 0, 0.2, 1) | CSS measured |
| Menu open | Menu links transform, colour | Raised to rest | 800 / 0, colour 300 | cubic-bezier(0.2, 0.7, 0.2, 1), ease | CSS measured |
| Menu open | Menu side column opacity, transform | 0 and raised to rest | 700 / 350 | ease, cubic-bezier(0.2, 0.7, 0.2, 1) | CSS measured |
| Scene change | Header background and children opacity | Transparent to solid | 500 / 0 | ease | CDP rendered |
| Chrome invert | Wordmark, pills, round buttons colour set | Light set to dark set | 600 / 0 | ease | CDP rendered |
| Curtain lift | Hero children opacity, transform | 0 and raised to rest | 1000 / 0 | ease, cubic-bezier(0.2, 0.7, 0.2, 1) | CSS measured |
| Idle loop | Seasonal doors rotateY | 0 to minus 75 and plus 75 degrees, hold, return | 5500 / 1500, loop | cubic-bezier(0.5, 0, 0.2, 1) | CDP rendered |
| Scroll hint shown | Invitation pill opacity, transform | Hidden to shown | 500 / 0, visibility delayed 500 on hide | ease, cubic-bezier(0.2, 0.7, 0.2, 1) | CDP rendered |
| Idle loop | Invitation dot, hand, arrow | Bob, travel, pulse as specified | 1500, 1700, 1500 / 0, loop | ease-in-out, cubic-bezier(0.45, 0, 0.3, 1), ease-in-out | CSS measured |
| Idle loop | Finger-sign ring scale, opacity | 0.55 and 0 to 1.7 and 0 | 1900 / 0, loop | ease-out | CSS measured |
| Line reveal | Keyword underline background-size | 0 to full width | 800 / 700 | cubic-bezier(0.6, 0, 0.2, 1) | CDP rendered |
| Work in view | Frame clip-path wipe | Off-left polygon to past-right polygon | 1300 / stagger 160 per work | cubic-bezier(0.62, 0, 0.18, 1) | CDP rendered |
| Work in view | Frame light blade translateX | Minus 90 percent to plus 110 percent | 1300 / stagger 160 | cubic-bezier(0.62, 0, 0.18, 1) | CDP rendered |
| Work in view | Work image scale | 1.14 to 1 | 1900 / stagger 160 | cubic-bezier(0.2, 0.7, 0.2, 1) | CDP rendered |
| Work hover | Frame transform, shadow, sheen | Rest to lifted | 700, 500, 400 / 0 | cubic-bezier(0.2, 0.7, 0.2, 1), ease, ease | CSS measured |
| Enter work | Works container transform, scene opacity | List to work scene | 1100 / 0, fade 260 | cubic-bezier(0.3, 0, 0.2, 1), ease | CSS measured |
| Leave work | Works container transform, fade | Work scene to list | 800 / 0, fade 600 | cubic-bezier(0.2, 0.7, 0.2, 1), ease | CSS measured |
| Scroll reveal | Generic reveal block opacity, transform | 0 and raised to rest | 900 / 0 | ease, cubic-bezier(0.2, 0.7, 0.2, 1) | CSS measured |
| Heading reveal | Rising lines translateY, rotate | 112 percent and 5 degrees to rest | 950 / stagger 85 per line | cubic-bezier(0.2, 0.8, 0.2, 1) | CSS measured |
| Heading reveal | Rising rows opacity, translateY | 0 and 0.55em to rest | 700 / stagger 16 per row | cubic-bezier(0.2, 0.7, 0.2, 1) | CSS measured |
| Heading reveal | Tumbling letters opacity, translateY, rotate, scale | 0, 0.5em, 14 degrees, 0.6 to rest | 700 / stagger 24 per letter | cubic-bezier(0.3, 1.5, 0.5, 1) | CSS measured |
| Heading reveal | Sketch letters stroke to fill | Transparent with 1px sanguine stroke, rotate minus 3 degrees, to filled | 1500 / stagger 30 per letter | ease | CSS measured |
| Heading reveal | Spaced letters translateX, scale, blur | Spread, 1.25, blur 5px to rest | 1300 / stagger 38 per letter | cubic-bezier(0.2, 0.7, 0.2, 1) | CSS measured |
| Heading reveal | Strip clip-path, letter spacing | Inset right 100 percent and 0.5em to open | 900 / 0 | cubic-bezier(0.6, 0, 0.2, 1) | CSS measured |
| Figures reveal | Counted figures opacity | 0 to 1 while counting | 300 / 0 | ease | CSS measured |
| Method reveal | Step title part one blur, letter spacing | Blur 6px and 0.08em to sharp | 1200 / stagger 300 per line | ease | CSS measured |
| Method reveal | Step title part two translateY, rotate | Minus 1.3em and minus 8 degrees to rest | 620 / 1150 plus stagger 55 per letter | cubic-bezier(0.3, 1.6, 0.5, 1) | CSS measured |
| Sketch panel | Panel clip-path and light blade | Closed to open, blade top to bottom | 1150 / 0 | cubic-bezier(0.6, 0, 0.2, 1) | CSS measured |
| Image band | Band clip-path fill | Closed to full | 1500 / 250 | cubic-bezier(0.6, 0, 0.2, 1) | CSS measured |
| Idle loop | Cable path stroke-dashoffset | 0 to minus 18 | 400 / 0, loop | linear | CDP rendered |
| Idle loop | Pulse ring scale, opacity | 0.35 and 1 to 3.4 and 0 | 1250 / 0, loop | ease-out | CDP rendered |
| Idle loop | Spark scale | 0.7 to 1.25 | 420 / 0, alternate loop | ease-in-out | CDP rendered |
| Discharge | Outer ring, sparks, core scale | Burst, flare rotate 24 degrees, swell | 750, 600, 750 / 0 | cubic-bezier(0.2, 0.7, 0.2, 1), ease-out, ease-out | CSS measured |
| Divider loop | Cutting light segments translateX | Minus 100 percent to 556 and 1112 percent | 2100 and 3100 / 0 and minus 1300, loop | linear | CDP rendered |
| Contact reveal | Section opacity, transform | 0 and raised to rest | 1000 / 800 | ease as declared | CSS measured |
| Form focus | Input border colour, shadow | Rest to focused | 300 / 0 | ease | CSS measured |
| Consent toggle | Checkbox fill and tick scale | Empty to filled | 200 / 0 | ease | CSS measured |
| Footer dawn | Sky opacity, dawn transform and opacity | Night to dawn | 1800, 2800 and 2200 / 150 | ease, cubic-bezier(0.2, 0.7, 0.2, 1), ease | CDP rendered |
| Idle loop | Dawn glow brightness | 0.8 to 1.25 to 0.8 | 5500 / 0, loop | ease-in-out | CDP rendered |
| Footer reveal | Footer columns opacity, transform | 0 and raised to rest | 800 and 900 / 1900 | ease, cubic-bezier(0.2, 0.7, 0.2, 1) | CSS measured |
| Footer hover | Footer link underline background-size | 0 to full | 500 / 0 | cubic-bezier(0.6, 0, 0.2, 1) | CSS measured |
| Cookie notice | Card opacity, transform | Hidden to shown | 450 and 500 / 0 | ease, cubic-bezier(0.2, 0.7, 0.2, 1) | CDP rendered |
| Preference change | Preference pills colour set | Rest to active | 600 / 0 | ease | CDP rendered |

Scroll behaviour: reveals fire once when their block enters the viewport,
driven by IntersectionObserver; one observer preloads scenes with a root
margin of 120 percent above and below, another removes a state class at an
intersection ratio of 0.35, and work frames unobserve themselves after
revealing. Smooth scrolling runs through a Lenis-style scroller driven by
requestAnimationFrame; a free alternative is the open-source Lenis package
itself, or native CSS scroll-behavior with scroll snapping removed if you
must avoid a dependency. The hands, star field, and robot arm are canvas or
WebGL scenes driven by requestAnimationFrame and pointer position; a free
alternative is plain Canvas 2D for the stars and CSS transforms for the
hands. Reduced-motion fallback: the reading preference and the media query
both set every animation and transition above to none, doors stay closed,
the curtain is skipped, and all copy is present at rest.

## Responsive

Breakpoints measured in the stylesheet: max-width 819px (nine blocks, the
main mobile switch), max-width 760px, max-width 1099px, min-width 820px,
min-width 1100px, plus orientation portrait and landscape variants and
hover-capable versus coarse-pointer variants. At 390px wide the H1 is 36px,
the page does not scroll horizontally, and the mobile body height measured
in capture was 612px before scroll scenes expanded. Below 820px the work
frame width becomes calc(100vw minus 24px), the menu side column stacks
under the links, services rows become single column, the method sketch panel
moves under the steps, and hover-only letter pops are disabled on coarse
pointers. The seasonal card shrinks and anchors to a corner so it never
covers the H1. Touch targets stay at least 44px tall.

## What does not exist

No video anywhere. No prices, no shop, no cart, no checkout. No blog grid on
the home page, no testimonial carousel, no logo wall, no team portrait grid,
no map embed, no chat widget, no newsletter popup beyond the cookie notice.
No dark-mode toggle; darkness arrives only as the finale scene. No pricing
table and no booking calendar.

## Build

Single HTML file with one inline stylesheet of roughly eighty kilobytes and
one deferred script bundle; no external CSS files. Fonts: Manrope from a
font CDN with system fallbacks. Smooth scroll: Lenis (free, MIT) or a
hand-rolled lerp scroller. Scenes: Canvas 2D star field with a few thousand
points, WebGL or Canvas 2D for the hands and robot arm with finger joints
following pointer coordinates, IntersectionObserver for every reveal with
the thresholds above, requestAnimationFrame for scene loops, and CSS
keyframes for everything in the motion table. The form posts to a fictional
endpoint; write to hello@tessellara.example in copy only as a mid-sentence
mention. Reading preferences persist in local storage. Keep total page
weight light enough that the curtain counter is honest theatre, not a wait.

## Verify

Load with scripts disabled and confirm all copy is readable. Load normally
and confirm the curtain splits at 1100ms and the hero letters land with
50ms stagger. Scroll the full page and confirm each work wipes in 1300ms
with 160ms stagger, headings use their letter systems, and the finale stars
render. Toggle the reading preference and confirm all motion stops. Emulate
390 by 844 and confirm the H1 is 36px with no horizontal scroll. Check the
menu clip-path opens in 750ms and focus is trapped while open. Confirm no
video element exists in the document.
