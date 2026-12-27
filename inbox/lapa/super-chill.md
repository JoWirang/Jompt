---
title: Puddlepop — A Fresh and Playful Mind for Kids
sourceUrl: https://superchill.org/en/
siteType: Education
author: agot
tags: kids mindfulness, playful exercises, bold colour, doodle animation, app landing
---

# Puddlepop — A Fresh and Playful Mind for Kids

## Role

You are a senior front-end engineer and motion designer rebuilding a single
marketing homepage for a fictional children's mindfulness app. You work in
semantic HTML, modern CSS, and vanilla JavaScript, with a slider library, a
scroll-triggered animation library, and vector doodle animations loaded from
public CDNs. You reproduce measured values exactly: every duration, delay,
easing curve, colour, and type size below was captured from the rendered
page or measured in its stylesheet and script bundle, and rendered values
win wherever they disagree with declared ones. Playfulness here is engineered,
not improvised.

## Goal

Build one joyful, cream-and-lime homepage that persuades grown-ups to
download a free fictional app helping children from age six practise focus,
calm, movement, and resilience through playful exercises. The page must feel
like a printed activity book that learned to move: huge rounded display
type, highlighter-pen strokes behind key words, wobbling doodles, animal
characters, mission cards, press logos, exercise categories, an award
citation, a newsletter form, children's reviews, and a repeated download
call to action. A parent should understand the offer within one screen,
smile at least twice while scrolling, and never once feel sold to.

## Rules

- Fictional everything: the brand is Puddlepop, the children, reviewers,
  award, address, missions, and press names below are invented, and no real
  brand, domain, person, place, or publication name may appear in the build.
- One page only. Links point to in-page anchors or to placeholder addresses
  on the reserved example domain, written mid-sentence so they never end a
  sentence, for example a contact line giving the address
  hello@puddlepop.example followed by more words in the same sentence.
- Media are labelled placeholder boxes describing the intended illustration,
  animal character, doodle, or video. The reference page carries eleven
  video elements for animal and exercise clips; the replica represents each
  with a labelled placeholder box with a play affordance, never a hotlinked
  file and never a photograph of a real child.
- No currency symbols or currency codes anywhere. The app is free, and the
  word free does all the pricing work.
- Motion is measured. Use the exact durations, delays, and easing curves in
  the motion table, including the highlighter stroke reveal and the menu
  choreography. Respect reduced-motion preferences everywhere.
- Accessibility is non-negotiable even in a playful design: visible focus
  rings, keyboard-operable menu, sliders, and form, labelled inputs, alt
  text on placeholders, and colour never carrying meaning alone.
- No cookie banner recreation, no chat widget, no autoplaying sound, and no
  modal on load. A language switcher may be shown as a static control with
  invented language labels, but it does not need to translate the page.

# Replica Specification

## §1 Palette and type

Measured palette, taken from the stylesheet custom properties and confirmed
against the rendered body background:

- Page background, warm cream: #f4eedb
- Eggshell panel: #f9f6ed
- Pale cream section band: #faf8ef
- Ink, pure black: #000000
- White: #ffffff
- Lime, the signature accent for buttons and highlights: #dafd19
- Pale lime hover wash: #f5fd91
- Soft yellow highlight tint: #f5fd91
- Pink energy accent: #ff69c4
- Pale pink card tint: #ffdaf0
- Orange cheerful accent: #ffa53c
- Deep orange: #ff8b20
- Pale peach tint: #ffe9ce
- Sky calm accent: #6accff
- Pale sky tint: #daf2ff
- Green harmony accent: #32d16f
- Purple wisdom accent: #a487fb
- Deep purple: #7855f5
- Pale lavender tint: #e8e1fe
- Sand: #e6d5a2
- Beige border and muted text: #c2bdaa
- Alert red, form errors only: #e31b00

The rendered body computed to background rgb(244, 238, 219), which is
#f4eedb, with black text, so cream and black are rendered truth. Black on
cream and black on lime both pass contrast easily; pink, orange, sky, and
green accents are for large shapes, strokes, and display words, never for
small body copy. White text appears only on black buttons.

Typography pairs a chunky rounded display face with a humanist sans in light
and bold weights. The reference uses licensed faces; for the replica load a
free rounded heavy display face such as Baloo Two or Fredoka for headlines
and a free humanist sans such as Nunito Sans or Source Sans for body text,
keeping the same roles: display face for headings, navigation, and buttons,
light sans for paragraphs, bold sans for emphasis. Measured sizes, with the
root font size behaving as ten pixels in the reference scale:

- Hero headline: rendered at one hundred ten pixels on a nineteen-twenty
  viewport, line height near zero point nine, tight letter spacing, mixed
  case with highlighter strokes behind two phrases. The stylesheet display
  class reaches eleven rem on large screens and five rem on small ones.
- Section display headings: forty-eight to eighty pixels depending on
  section, line height zero point nine five, uppercase in several sections.
- Card headings: twenty-eight to thirty-two pixels.
- Body copy: eighteen to twenty-one pixels, line height around one point
  four, light weight.
- Small print and form labels: fourteen to sixteen pixels.
- Buttons: sixteen to eighteen pixels, bold, pill shaped with full rounding,
  generous horizontal padding.

Layout is a wide centred container with twenty-four to forty pixel gutters,
sections padded by eighty to one hundred forty pixels vertically on desktop,
and cards with twenty-four to forty pixel corner radii. Borders are rare;
colour fields, rotations of one or two degrees, and doodle strokes separate
content instead. Several cards carry a slight tilt custom property of minus
one or minus two degrees, straightening on hover where specified.

## §2 Header, menu, and language switcher

A floating pill-shaped navigation bar sits near the top of the cream page,
rounded fully, with the wordmark Puddlepop on the left, a centre cluster of
links, and a black download button on the right. A hamburger button with two
lines opens a full overlay menu: a coloured background field grows in height,
then the link columns fade in. Menu groups are Discover Puddlepop with links
for The App, Chat Cards, Missions, Sounds, and a bedtime feature; News with
Insights, Media Coverage, and a sleep article; and About with About Us,
Founding Partner, Partnerships, Vacancies, Frequently Asked Questions, and
Contact. A language switcher lists four invented language options. A second,
slimmer bar for grown-ups mirrors the same structure with its own hamburger;
both bars share the menu choreography in the motion table. The overlay menu
must trap focus while open, close on Escape, and return focus to the
hamburger.

## §3 Hero

The headline reads Puddlepop: a fresh and playful mind, set across three or
four lines at one hundred ten pixels, with the words fresh and playful each
backed by a hand-drawn highlighter stroke in lime or pink that reveals by a
clip-path wipe when it enters the viewport. Doodle placeholder boxes —
arrows, curls, swooshes, stars, and a lightning bolt — scatter around the
headline, each labelled with its intended shape, gently bobbing. Two buttons
sit below: a black pill, Download the app, and a white pill, Discover the
app. To one side, a labelled placeholder box shows the intended phone
mockup with an animal character waving; small animal video placeholders with
play buttons cluster near the base of the hero. The hero background is cream
#f4eedb with perhaps one pale band behind the phone. No parallax beyond the
doodle bob and the stroke reveal.

## §4 Three promises

Three columns with small doodle icons and uppercase display headings: A Head
Full of Powers, explaining that the app is there from age six to discover
the powers in your head; Have Fun Practising, explaining that movement and
relaxation exercises are playful and repeatable as often as a child likes;
and Let Us Make a Playful Start Together, explaining that grown-ups get to
play too and share a fun moment. Each column is a tinted card — sky, pink,
and orange tints respectively — with a slight rotation.

## §5 The world of the app

A section headed The world of Puddlepop with two large feature cards. The
first, Go on a mission together, describes bedtime and feelings missions
with invented names such as Sleep Safari, Flame Tamer, and Butterfly
Bridge, inviting families to discover every mission in the app. The second,
Listen at home or on the go, describes relaxation audio for travel and
suggests downloading exercises before leaving. Each card carries a labelled
placeholder for its illustration and a text link. Below, a wide banner asks
the visitor to transform every moment into an adventure, naming two invented
exercise titles, from The Swing to The Lion Roar, with a download button.

## §6 Press strip

A section headed Hot Off the Press in display type, with a slider of press
placeholder boxes, each labelled as an invented publication wordmark, and
previous and next round buttons. Slides are wide, the track moves with the
measured slider timing in the motion table, and each slide is a link that
would open in a new tab, announced as such to assistive technology. Six to
eight invented outlets is the right count; never name a real newspaper,
magazine, broadcaster, or website.

## §7 Exercise categories

A section headed Discover the Exercises with a slider of four category
cards, each with a kicker, a display title, a paragraph, and a learn-more
link: Calming Down, titled Calmer, Calmest, about closing eyes while waves
of calm replace the angry sea of noise with a quiet stream; Little Routines,
titled Habits, about small routines that help a child stand tall or even
turn cartwheels; Movement, titled A Good Stretch, about discovering together
how to tackle every day with confidence and a smile; and Focusing, titled
Full Attention, about attention exercises loosely based on mindfulness that
build concentration. Card backgrounds cycle through the pink, lime, orange,
and sky tints, each with a doodle placeholder and an animal placeholder.
Previous and next buttons match the press strip.

## §8 Award, newsletter, and reviews

An award block headed Recognition, naming an invented Pedagogic Play Award
for the current year in the category Offerings for Children, with an
invented jury quotation praising a digital offering that playfully combines
mindfulness, relaxation, and movement while building mental resilience in a
preventive way. Present it as a calm cream card with a rosette placeholder;
do not invent a real institution as the giver.

A newsletter band headed Stay You, and Up to Date, inviting a grown-up to
sign up for a heads-up when new exercises appear, with one email field
labelled Email address of a grown-up, a required marker, a privacy sentence
linking to a placeholder privacy page, and a black Sign up button. Include
the honeypot field pattern only if the form is wired to anything; as a
static replica it may be omitted, but the visible layout must match: label
above, pill input, button beside or below.

A reviews slider headed Reviews, with five invented child quotations, each
attributed to an invented first name and age between seven and nine: feeling
calm really fast; knowing what to do when angry; feeling good, calm, and
relaxed; using an exercise before bed; and holding a thumb during a
vaccination visit after practising the night before, told by a parent in the
child's voice. Keep quotations short, concrete, and clearly invented.

## §8A Motion Table

Trust order for every row: rendered capture first, then measured stylesheet
values, then script literals. Rendered and declared easing are both stated
where they differ. All durations, delays, and staggers are in milliseconds.
The captured rendered set for this page was twenty-nine animation events in
the long-wait interact variant, of which twenty-eight are genuine page
motion and one is a lazy-image fade that must not be replicated as a design
feature. Script-driven motion runs on a requestAnimationFrame ticker and
vector doodles render to canvas or inline SVG, so those rows are labelled as
script literals rather than rendered events. Earlier short-wait variants
recorded zero events because the page was still loading through a slow
network; the long-wait variant is the trustworthy capture.

| # | Trigger | Element and property | From to | Duration | Delay | Stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Scroll into view | Highlighter stroke behind headline words, clip-path | clipped away to fully revealed stroke | 800 | 0, with one captured instance at 600 | 0 | rendered ease-in-out; declared ease-in-out | scroll-triggered once per stroke | plain CSS transition toggled by IntersectionObserver; no library needed | stroke shown fully revealed | CDP rendered, nine events, plus CSS measured |
| 2 | Menu open | Overlay menu wrapper opacity | zero to one | 800 | 0 | 0 | rendered ease; declared ease | none | plain CSS transition | overlay appears instantly | CDP rendered, two events, plus CSS measured |
| 3 | Menu open | Menu link column opacity | zero to one | 400 | 800 | 0 | rendered ease; declared ease with eight-hundred delay | none | plain CSS transition | links visible immediately | CDP rendered, one event, plus CSS measured |
| 4 | Menu close | Menu link column opacity | one to zero | 300 | 0 | 0 | rendered ease; declared ease | none | plain CSS transition | links hidden immediately | CDP rendered, one event, plus CSS measured |
| 5 | Menu open and close | Menu wrapper visibility | hidden to visible on open; visible to hidden after fade on close | 0 | 800 on close | 0 | ease | none | plain CSS transition with delay | instant show and hide | CDP rendered, one event, plus CSS measured |
| 6 | Hover and unhover | White pill button background colour | white to pale lime #f5fd91 and back | 200 | 0 | 0 | rendered ease-out; declared ease-out | none | plain CSS transition | instant colour swap | CDP rendered, two events, plus CSS measured |
| 7 | Slider navigation | Slider track transform, press and exercise sliders | current offset to next offset | 1000 | 0 | 0 | rendered ease; declared library default | none, button and swipe driven | Swiper from CDN; free alternative is a scroll-snap track with buttons | jump cut between slides | CDP rendered, two events |
| 8 | Page settle after load | Navigation text colour | inherited to settled ink | 0 | 600 | 0 | ease | none | plain CSS transition | instant | CDP rendered, nine events; treat as a state settle, not a feature to exaggerate |
| 9 | Menu open | Overlay background field height | zero to full height | 800 | 0 | 0 | ease | none | plain CSS transition | field at full height instantly | CSS measured |
| 10 | Menu close | Overlay background field height | full height to zero | 800 | 800 | 0 | ease | none | plain CSS transition | field removed instantly | CSS measured |
| 11 | Menu open | Hamburger lines transform and top offset | two parallel lines to a cross | 300 transform, 100 top | 100 on transform | 0 | ease, no token declared | none | plain CSS transition | cross appears without travel | CSS measured |
| 12 | Menu close | Hamburger lines top offset and transform | cross back to two lines | 300 top, 100 transform | 100 on top | 0 | ease, no token declared | none | plain CSS transition | lines appear without travel | CSS measured |
| 13 | Menu open | Language switcher visibility and opacity | hidden and transparent to visible and opaque | 300 | 800, and 1000 in the grown-ups bar variant | 0 | ease | none | plain CSS transition | visible immediately | CSS measured |
| 14 | Submenu toggle | Submenu wrapper transform and link list visibility and opacity | shifted and hidden to settled and visible | 300 | 0 | 0 | ease for the list, no token for the wrapper | none | plain CSS transition | instant swap | CSS measured |
| 15 | Submenu toggle | Chevron icon transform rotation | pointing down to pointing up | 150 | 0 | 0 | ease | none | plain CSS transition | chevron flips instantly | CSS measured |
| 16 | Hover | Text link arrow transform | resting to nudged right | 300 | 0 | 0 | ease | none | plain CSS transition | instant | CSS measured |
| 17 | Hover | Round slider button background colour | cream to lime | 300 | 0 | 0 | ease-out | none | plain CSS transition | instant swap | CSS measured |
| 18 | Hover | Menu page link opacity | full to dimmed siblings | 300 | 0 | 0 | ease | none | plain CSS transition | instant dim | CSS measured |
| 19 | Image load | Lazy image opacity | zero to one | 300 declared, 500 rendered on the captured instance | 0 | 0 | declared linear; rendered linear | none | plain CSS transition | image shown immediately | CDP rendered one event plus CSS measured; excluded from genuine design motion |
| 20 | Scroll into view | Section reveals, headings and cards, opacity and vertical offset | transparent and lowered to opaque and settled | 350 to 600 typical, with literals at 150, 200, 220, 250, 500, and 600 | 0 | 80 or 120 between siblings | power2.out and power3.inOut dominate; also power1.out, power2.inOut, power4.inOut, sine.inOut | scroll-triggered, once | GSAP with ScrollTrigger from CDN; free alternative is IntersectionObserver plus CSS transitions | content shown settled | JS literal census of the script bundle |
| 21 | Hover and tap | Playful element pops, scale and rotation | resting to overshoot and settle | 350 to 600 | 0 | 0 | back.out(1.4), back.out(4), and elastic.inOut(1, 1) in the bundle | none | GSAP from CDN; free alternative is a CSS keyframe pop with a cubic-bezier overshoot | no pop, instant state | JS literal |
| 22 | Continuous | Doodle vector animations, arrows, curls, stars, swooshes, lightning, emotion faces | looping hand-drawn wobble | per-file timeline, typically one to three seconds | 0 | 0 | authored in the animation files | plays in view, pauses off screen | Lottie player from CDN with invented doodle files; free alternative is inline SVG with CSS rotation and scale keyframes | static doodle frame | JS literal and animation file census, dozens of doodle files referenced |
| 23 | Continuous | Animal character clips in hero and cards | looping character movement | clip length, several seconds | 0 | 0 | authored in the clip | muted, inline, plays in view only | native video element with invented clips; in the replica, labelled placeholder boxes with play buttons | poster placeholder only, no autoplay | Served markup census, eleven video elements |
| 24 | Idle | Decorative generator shapes, bob, glow, breathe, fade keyframes | gentle scale and opacity cycles | beat variable at 600 per cycle in the stylesheet | 0 | 0 | ease-in-out family | none | plain CSS keyframes | static shapes | CSS measured keyframes |

Census notes, so the builder matches the register: the stylesheet contains
sixty-nine transition declarations and seven animation declarations, with
seven keyframe sets including a slider preloader spin that must not be
rebuilt as a loader, and the bob, glow, breathe, and fade set in row
twenty-four. Measured durations cluster at three hundred milliseconds
thirty-five times, eight hundred milliseconds twenty-four times, four
hundred milliseconds twenty times, two hundred milliseconds twelve times,
one hundred milliseconds eleven times, one thousand milliseconds seven
times, and six hundred milliseconds seven times. Declared easings are
overwhelmingly the keyword ease, with ease-out eleven times, ease-in-out six
times, and linear five times; the expressive curves live in the script
bundle instead, where power3.inOut appears eight times, power2.inOut and
power2.out six times each, and elastic and back curves provide the playful
overshoot. Script duration literals cluster at three hundred fifty, two
hundred, five hundred, and one hundred fifty milliseconds, with staggers of
eighty and one hundred twenty milliseconds. One reduced-motion rule exists
in the stylesheet; the reduced-motion column above extends that intent to
every row. The script bundle also carries a source map reference in the
stylesheet; the replica needs no source maps.

## §9 Download band and footer

A closing band headed Download the free app, with a paragraph inviting the
visitor to discover the world of Puddlepop and start right away with
refreshing, calming exercises designed especially for kids, noting that the
sooner the app is downloaded the sooner the journey begins, in the most
stress-free way possible. One black download pill and two store badge
placeholder boxes sit below. The footer carries the wordmark, an invented
street address in an invented town, the contact address
hello@puddlepop.example written inside a sentence with words after it, the
foundation line naming the fictional Puddlepop Foundation, link columns for
About Us, Discover, Insights, Frequently Asked Questions, Contact, Delete
Account, and Data Processing for Children, a second newsletter signup with
the same email field pattern, social icon placeholders, a copyright line
for the fictional foundation, and Conditions and Privacy links announced as
opening in a new tab.

## Responsive

Breakpoints measured in the stylesheet cluster at eleven hundred ninety-nine
pixels, nine hundred ninety-one pixels with hundreds of rules, seven hundred
sixty-seven pixels, and five hundred seventy-five pixels, with one rule at
six hundred forty pixels. Above eleven hundred ninety-nine pixels: hero
headline at one hundred ten pixels, three promise columns, wide feature
cards side by side, and sliders showing multiple slides. Between nine
hundred ninety-two and eleven hundred ninety-nine pixels: headline scales
down fluidly, feature cards keep two columns with tighter padding, and the
navigation pill compresses. Below nine hundred ninety-one pixels, the main
tablet and phone regime: the centre navigation links hide behind the
hamburger, promise columns stack, exercise and press sliders show one large
slide with a peek of the next, award and newsletter blocks stack, and
section padding drops toward sixty-four pixels. Below seven hundred
sixty-seven pixels: headline approaches fifty pixels, buttons stretch or
wrap full width, review cards go single column, and footer columns stack.
Below five hundred seventy-five pixels: gutters narrow to sixteen pixels,
doodle placeholders shrink or hide rather than crowding the headline, and
the download band centres everything. The rendered desktop page had no
horizontal overflow at nineteen-twenty width and a scroll height near seven
thousand four hundred seventy pixels; keep that generous length. A rendered
mobile pass was interrupted by slow network conditions, so small-screen
values come from the stylesheet breakpoints and must be verified directly
in the build.

## What does not exist

No pricing section and no paid tier, because the app is free. No login form
on the homepage, no account dashboard, no chat widget, no cookie banner
recreation, no blog grid beyond the press and insights links, no map, no
countdown, no leaderboard, and no dark mode. No real store badges, no real
press wordmarks, and no real award logo; placeholders only. No autoplay
sound, no video with audio, and no modal interrupting the first screen. The
slider preloader spinner in the stylesheet is a library artefact and must
not become a page loader. Language switching does not translate the replica;
the control is presentational.

## Build

Build a single static page with semantic landmarks: header with navigation,
main with named sections in the order above, and footer. Load the display
and sans faces from a free font CDN with display swap. Load the slider
library, the animation library with its scroll plugin, and the vector
animation player from public CDNs, deferred, with all copy readable if every
script fails. Implement the overlay menu as a CSS class toggle so rows two
to fifteen run on stylesheet transitions alone, with focus trapping and
Escape handling in a small script. Reveal highlighter strokes with an
IntersectionObserver adding a visible class, matching row one. Initialise
sliders with the one-thousand-millisecond speed from row seven. Guard every
script enhancement and every looping doodle behind a reduced-motion check,
and pause off-screen doodles and placeholder video affordances. Keep all
invented copy in the HTML; no content management system and no external
images.

## Verify

Check the rendered page at nineteen-twenty by one thousand and at three
hundred ninety by eight hundred forty-four. Confirm the hero headline
measures one hundred ten pixels on desktop, the body background is #f4eedb,
the ink is #000000, and there is no horizontal scrollbar at either width.
Scroll the headline strokes into view and confirm an eight-hundred-
millisecond clip-path wipe with ease-in-out. Open the menu and confirm the
background field grows over eight hundred milliseconds, the link columns
fade in over four hundred milliseconds after an eight-hundred-millisecond
delay, and closing reverses with the visibility delay holding the overlay
until the fade completes. Hover the white pill button and confirm a
two-hundred-millisecond ease-out background change to #f5fd91. Advance a
slider and confirm a one-thousand-millisecond track move. Toggle reduced
motion and confirm strokes, menu, sliders, doodles, and reveals all collapse
to final states. Tab through the page and confirm visible focus on the
hamburger, every menu link, slider buttons, form fields, and download
buttons, with Escape closing the menu and returning focus. Finally, search
the built files for any real brand, domain, person, place, or publication
name, for currency symbols, and for any placeholder that lost its label;
all three searches must come back empty.
