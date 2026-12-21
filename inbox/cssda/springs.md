---
title: Verdara Wellness Residences
sourceUrl: https://springs.estate
siteType: Real Estate & Architecture
author: agot
tags: wellness residences, luxury real estate, serif editorial, dark green, scroll animation
---

# Verdara Wellness Residences

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page luxury residential development site as a self-contained,
production-quality page. Work from measured values: every duration, easing
curve, hex colour, and breakpoint below was read from the reference site's
served CSS and rendered animation events, and the rebuild must reproduce
those numbers exactly while inventing all names, copy, and imagery.

## Goal

Recreate the reference homepage for a fictional wellness-residence
development called Verdara: a long, slow, editorial scroll that opens with
an animated gradient preloader and a split-screen gallery intro, then moves
through a manifesto, a wellness amenities tab system, nature and location
chapters with travel-time statistics, an architecture chapter, a residences
collection with three product cards, an interiors chapter, and a legal
footer. Layered over the page are a full-screen menu, a residences picker
overlay, a callback modal with time-slot choices, a favourites drawer with
email capture, and subscribe modals for the not-yet-released home types.
The mood is quiet luxury: deep green and warm beige, a high-contrast serif
against a clean grotesque, hairlines, and very long, soft reveals.

## Rules

- Fictionalize everything: the development, architects, interior studio,
  developer, district, park, and all copy are invented. Never reproduce a
  real building photograph or a real person's image; every render and
  photograph is a labelled placeholder panel (for example "Placeholder —
  tower facade render at dusk" or "Placeholder — spa pool interior")
  rendered as a muted gradient block with a caption.
- Amounts, if any appear, are written in words with no currency symbol and
  no currency code anywhere in the file.
- Contact links use the reserved example domain mid-sentence only, for
  example write to hello@verdara.example for the sales gallery, and never
  end a sentence with that domain.
- No library is required: reveals run on IntersectionObserver and CSS
  transitions, parallax on a requestAnimationFrame loop. A free alternative
  such as GSAP with ScrollTrigger may drive the same values, but measured
  durations and easings must not change. A WebGL accent is optional; if
  included, use a free library such as Three.js and keep it decorative.
- Honour prefers-reduced-motion even though the reference ships no
  reduced-motion block: collapse reveals to instant final states, stop the
  gradient drift and pulsing circles, and disable parallax.
- Content must remain readable with script disabled: markup starts visible
  and is hidden only by a script-added class.

# Replica Specification

## §1 Palette and type

Measured custom properties from the served stylesheet:

- Dark green `#162d24` is the primary ground and heading colour on light
  sections.
- Green `#1b4732` is the button and accent green, including the end stop
  of the light button hover gradient.
- Beige `#e0d1b6` is the heading and text colour on dark grounds.
- Beige background `#f5e8d1` is the warm light ground.
- Light green `#a7b431` and olive `#758535` are botanical accents.
- Dark blue `#101e27`, blue `#005160`, light blue `#67bfda`, and sky
  `#bee5ee` form the water accent family used around the spa and pool
  content.
- Near-black `#030303`, white `#ffffff`, and a muted gold `#e1c35b`
  reserved for error states complete the set.
- Hairlines are beige or dark green at twenty percent opacity depending on
  theme; disabled text is the heading colour at forty percent.
- Button hovers wash a diagonal gradient: on dark, a warm beige gradient
  at one hundred one point five one degrees fading from transparent to
  fifteen percent; on light, a green gradient at ninety-one point eight
  two degrees. Reproduce both angle and stops.

Two theme scopes alternate: dark (beige text on dark green) and light
(dark-green text on beige background), with components reading theme
variables so a section flips by one class. The header and menu picker
re-theme as they pass over sections.

Typography pairs a high-contrast display serif with a neutral grotesque.
The reference uses two licensed families; substitute free equivalents with
the same roles, for example "Cormorant Garamond" or "Playfair Display" for
the serif and "Inter" or "Manrope" for the sans, falling back to Helvetica,
Arial, sans-serif. The largest heading style measures about seven rem on
desktop (six rem at the next tier) with tight leading and slight negative
tracking; the hero headline measures fifty pixels at a three-hundred-
ninety-pixel mobile viewport. Body copy is about one rem with line-height
near one point five; eyebrows and button labels are letterspaced uppercase
at eleven to thirteen pixels. Fluid type scales between eighty-four and
one hundred percent of nominal size across viewport widths from seven
hundred twenty to twelve hundred pixels; replicate with a clamp expression.
Layout is a wide-gutter twelve-column feel with hairline rules, square
corners except circular icon buttons and pill calls to action, no drop
shadows except the sticky header, and backdrop blur used sparingly on
overlay panels (nine backdrop-filter declarations in the reference).

## §2 Preloader and intro gallery

The preloader is a full-viewport dark-green panel with four large blurred
gradient blobs drifting on independent keyframe loops, all with
cubic-bezier(.645,.045,.355,1) infinitely: the first translates twenty
viewport-width units right and five up while rotating forty-five degrees
over eight seconds; the second translates ten units down with the same
rotation over five seconds; the third translates minus forty-one units
horizontally and forty-one down over eight seconds; the fourth translates
minus three across and sixty-four down over seven seconds. Each returns to
its origin at loop end. The wordmark sits centred, its second half
clip-revealing over four hundred milliseconds with
cubic-bezier(.25,.74,.22,.99); a mobile wordmark variant does the same. The
gradient layer fades over four hundred milliseconds as the preloader hides,
and the blob animations are switched off once hidden. Behind the preloader,
the intro choreography runs on a long timeline with
cubic-bezier(.55,0,.1,1): the whole intro container transitions over eight
thousand milliseconds; gallery items fade in with a one thousand six
hundred millisecond delay; split gallery masks transition over one
thousand six hundred milliseconds after a four thousand eight hundred
millisecond delay; gallery clip items reveal over one thousand six hundred
milliseconds with delays of zero, one thousand six hundred, and three
thousand two hundred milliseconds by position; the header logo settles
over one thousand six hundred milliseconds after a four thousand eight
hundred millisecond delay; header side links fade in over one thousand six
hundred milliseconds after a six thousand four hundred millisecond delay.
Rendered capture confirms delays of one thousand six hundred, three
thousand two hundred, four thousand eight hundred, and six thousand four
hundred milliseconds in that sequence. The intro itself is a split gallery:
large image placeholder panels with a caption block ("Premium living with
unrivalled views" style invented copy), a next button that fades over four
hundred milliseconds, and scroll cues to the manifesto. A returning-visitor
state shortens the header timing; implement a session flag that skips the
long delays after first view.

## §3 Header, menu, and residences picker

The fixed header holds a residences link on the left, the wordmark, a menu
trigger, a favourites icon button, and a contact call to action. On scroll
it becomes sticky: background colour and shadow transition over eight
hundred milliseconds with cubic-bezier(.25,.74,.22,.99), while opacity is
held with a zero-duration transition delayed one thousand milliseconds
until the intro has been seen, after which opacity also runs eight hundred
milliseconds. The logo margin and colour transition over four hundred
milliseconds. The full-screen menu is a split overlay: navigation list on
one side, image placeholders on the other, entering with the split-animate
modal system (scroller one thousand milliseconds, columns eight hundred
milliseconds after a two hundred millisecond offset, all house curve).
Menu links and sublist links transition colour over four hundred
milliseconds. The residences picker is its own overlay: rows for flats,
townhouses, and penthouses, each row's label sliding over eight hundred
milliseconds and its background image placeholder fading over eight hundred
milliseconds on hover, the whole picker and its gradient layers
transitioning over one thousand six hundred milliseconds. Menu and picker
interiors are specified from markup and CSS; they were not operated live
during capture, so label that assumption in code comments.

## §4 Manifesto and wellness chapter

After the intro, a manifesto block pairs the headline "Open the doors and
step into your true self" (invent equivalent wording) with a short
paragraph about quiet and renewal; the block appears twice in reference
markup for desktop and mobile arrangements — render once semantically and
restyle per breakpoint. The wellness chapter opens with an eyebrow "Essence
of self-care", a large title, and a four-tab system: spa, yoga, fitness,
cafe. Each tab pairs a paragraph with a full-bleed image placeholder;
tab captions crossfade over four hundred milliseconds, and a decorative
WebGL-style circle badge pulses beside the slider: three stacked spans run
two second linear infinite keyframes — the first scales from zero to one
while its fill fades to transparent by fifty percent, the second grows
from forty to sixty pixels while its border fades to ten percent heading
colour and rounds to a circle, the third fades opacity from one to zero by
fifty percent. Rendered capture confirms these three animations at two
thousand milliseconds linear. The reference renders this badge with WebGL
canvas elements (five canvases on the page); a CSS-only replica of the
three spans is acceptable and preferred for weight, noted in comments.
Tabs are real tablist semantics with arrow-key support; switching uses the
tabs-in and tabs-out utilities (in: two hundred to four hundred
milliseconds house curve; out: two hundred milliseconds
cubic-bezier(.47,.04,.5,-.06)).

## §5 Nature, place, and design chapters

Three editorial chapters share one pattern: eyebrow, huge serif title,
lead paragraph, then alternating text and image placeholder rows with
parallax. Nature ("Lightness of breathing") carries three short features
about landscaped terraces, a conifer garden, and recreation areas. Place
("Essence of contemplation") describes the fictional district and carries
three travel statistics as big numerals with labels, for example three
minutes on foot to the park, nine minutes on foot to the embankment,
sixteen minutes by car to the business district, plus a repeated caption
line about park access. Design ("Inspired architecture") describes a
crystal-like tower with chessboard balconies and three vertical facade
partitions, crediting a fictional architecture studio in invented copy.
Chapter titles reveal character by character and body text line by line
using the systems in §8A. Images use slide-in, zoom, and parallax-in
reveals; captions sit on hairlines. A gallery strip with a next button
appears in this flow, its caption fading over four hundred milliseconds
during page entry.

## §6 Residences collection

A collection section lists three product cards. Flats: designer finishes,
one hundred thirty-eight panoramic homes, ceilings up to three point one
metres, and a "Search flats" call to action. Townhouses: private patios,
five homes, ceilings up to four point one metres, "Available soon" opening
a subscribe modal. Penthouses: green terraces, seven homes, ceilings up to
four point one metres, "Available soon" opening its own subscribe modal.
Cards show an image placeholder, title, feature list, and statistic pair;
card features transition over four hundred milliseconds and the apartment
card's overlay pseudo-element fades over four hundred milliseconds. A
caption block beside the cards has a rule line that scales over eight
hundred milliseconds and a card whose height and content translate over
eight hundred milliseconds as the active product changes. The flats search
itself is a separate page in the reference and out of scope: the button is
an inert anchor here. Favourites can be saved from cards into the
favourites drawer (§7).

## §7 Interiors, footer, and overlays

The interiors chapter ("Beauty in the essence of things") pairs copy about
natural stone, warm wood, aged metal, and textured textiles with a slider
whose thumbnail links transition over four hundred milliseconds; credit a
fictional interior studio and a fictional developer in invented copy. The
footer carries legal text stating visuals are illustrative and not an
offer, a copyright line, and a site-credit line with an invented studio
name. Overlays, all from one modal system: a callback modal (split-animate,
columns eight hundred milliseconds) with name, phone, and message fields
plus call-time radio choices in four two-hour slots from morning to
evening; a favourites drawer listing saved homes with a "select residence"
action, a PDF-style export button, and an email capture form; three
subscribe modals (generic, townhouse, penthouse) each with an email field
and a success state; and a send-to-mail modal. Every form shows a privacy
consent line, validates client-side, uses the gold error colour, and on
submit swaps to a thank-you state without sending anything. Form field
underlines, placeholders, select dropdown items, and range containers all
transition over four hundred milliseconds with the house curve; error
labels slide over four hundred milliseconds. A cookie banner with an
accept button and a rotate-your-device notice for narrow landscape are
present in markup; implement both, dismissible and remembered for the
session. Modal variants measured: full (four hundred milliseconds), full
animated (eight hundred), side and side-search (eight hundred, with a
style-change variant at four hundred then one thousand milliseconds ease),
side-left (eight hundred), centre (four hundred), split-animate and its
reverse and up variants (one thousand scroller, eight hundred columns),
menu-picker (one thousand six hundred), and apartment modal controls (one
thousand six hundred). Tooltips fade over two hundred milliseconds ease
when a modal is open. Focus traps, Escape to close, and focus return are
required throughout. None of these overlays were operated live during
capture; they are specified from markup and CSS only.

## §8A Motion Table

Trust order: rendered capture, then measured CSS, then script literals,
then impression. The house curve cubic-bezier(.25,.74,.22,.99) carries
almost everything; cubic-bezier(.55,0,.1,1) carries preloader, intro, and
gallery mechanics; cubic-bezier(.645,.045,.355,1) carries only the
preloader gradient drift; cubic-bezier(.47,.04,.5,-.06) is the exit curve
for tabs. Base links, buttons, tooltips, and modal backgrounds transition
over four hundred milliseconds house curve. A utility scale runs fast two
hundred, slow eight hundred, block one thousand six hundred milliseconds.
Titles split into characters: each character transforms and fades over one
thousand four hundred milliseconds house curve with a delay of ten
milliseconds times its index; the title container's own transition lasts
ten milliseconds per character plus one thousand four hundred. Body text
splits into lines: each word wrapper transforms and fades over one
thousand four hundred milliseconds with a delay of forty milliseconds
times its line index; the container lasts forty per line plus one thousand
four hundred. Rendered capture confirms character delays stepping by ten
milliseconds up to one hundred sixty, fifty-six character and word
transitions at one thousand four hundred milliseconds, and border-colour
transitions of about one thousand five hundred twenty to one thousand five
hundred seventy milliseconds ease on text containers. Scroll reveals use
IntersectionObserver (seven usages) with data-reveal attributes; parallax
is attribute-driven across dozens of elements with clamp and
measure-selector attributes, twenty scroll-snap points, and a
requestAnimationFrame loop (fifty usages) mapping scroll progress to
translateY. Page transitions use a Barba-style container swap; on this
single page apply the same treatment to anchor navigation or omit and note
it. One script literal easing array, point two five, point one, point
three five, one, was found in the bundle without a mapped element; record
it, do not invent a use. Cloned buttons roll their text and icon clones
over eight hundred milliseconds house curve here (slower than the four
hundred millisecond icon shift on plain buttons), rotation buttons turn
their icon over four hundred, and zoom outline buttons transition all
properties over four hundred. The custom scrollbar thumb transitions
transform and opacity over three hundred milliseconds. A spinner icon
rotates one turn over one thousand milliseconds linear infinitely. The
autofill suppression transition (background delayed five thousand seconds)
is present and must not be counted as motion.

| # | Trigger | Element / property | From → to | Duration / delay / stagger (ms) | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Preloader gradient blob 1 transform | origin → 20vw,-5vw rotate 45deg → origin | 8000 loop | cubic-bezier(.645,.045,.355,1) | CSS keyframes |
| 2 | Page load | Preloader gradient blob 2 transform | origin → 10vw down rotate 45deg → origin | 5000 loop | cubic-bezier(.645,.045,.355,1) | CSS keyframes |
| 3 | Page load | Preloader gradient blob 3 transform | origin → -41vw,41vw → origin | 8000 loop | cubic-bezier(.645,.045,.355,1) | CSS keyframes |
| 4 | Page load | Preloader gradient blob 4 transform | origin → -3vw,64vw → origin | 7000 loop | cubic-bezier(.645,.045,.355,1) | CSS keyframes |
| 5 | Page load | Preloader wordmark second half clip-path | clipped → revealed | 400 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 6 | Preloader hide | Gradient layer opacity; blob animations off | 1 → 0 | 400 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 7 | Intro | Intro container, all properties | entering → settled | 8000 / 0 | cubic-bezier(.55,0,.1,1) | CSS measured |
| 8 | Intro | Gallery items opacity | 0 → 1 | 0 / delay 1600 | cubic-bezier(.55,0,.1,1) | CSS measured, rendered |
| 9 | Intro | Split gallery masks, all properties | masked → revealed | 1600 / delay 4800 | cubic-bezier(.55,0,.1,1) | CSS measured |
| 10 | Intro | Gallery clip items clip-path by position | clipped → revealed | 1600 / delays 0, 1600, 3200 | cubic-bezier(.55,0,.1,1) | CSS measured, rendered clip-path x8 |
| 11 | Intro | Header logo transform | offset → settled | 1600 / delay 4800 | cubic-bezier(.55,0,.1,1) | CSS measured, rendered |
| 12 | Intro | Header side links opacity | 0 → 1 | 1600 / delay 6400 | cubic-bezier(.55,0,.1,1) | CSS measured, rendered |
| 13 | Scroll into view | Title characters transform and opacity | offset, transparent → rest, opaque | 1400 / stagger 10 per char | cubic-bezier(.25,.74,.22,.99) | CSS measured, rendered x56 |
| 14 | Scroll into view | Text word wrappers transform and opacity | offset, transparent → rest, opaque | 1400 / stagger 40 per line | cubic-bezier(.25,.74,.22,.99) | CSS measured, rendered |
| 15 | Scroll into view | Image slide-in and zoom | offset or scaled → rest | 1400 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 16 | Scroll into view | Image parallax-in with inner image | offset → rest | 1600 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 17 | Scroll | Sticky header background and shadow; opacity held then released | transparent → solid | 800 / opacity delay 1000 pre-intro | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 18 | Hover / focus | Cloned button text and icon clones | rest → rolled | 800 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 19 | Hover / focus | Plain button icon; rotation icon; zoom outline all | rest → shifted or zoomed | 400 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 20 | Tab change | Wellness tabs in / out; caption titles opacity | hidden → shown / shown → hidden | in 200–400, out 200, captions 400 | in house curve, out cubic-bezier(.47,.04,.5,-.06) | CSS measured |
| 21 | Always in view | Wellness badge circle spans scale, size, opacity | pulse cycle | 2000 loop | linear | CSS keyframes, rendered |
| 22 | Menu open | Split modal scroller; columns; menu images | hidden → shown | 1000; 800 after 200 offset | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 23 | Picker open / hover | Picker and gradient layers; row labels; row backgrounds | hidden → shown; rest → slid or faded | 1600; 800; 800 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 24 | Modal open / close | Full and centre modals | hidden → shown | 400 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 25 | Modal open / close | Full-animated, side, side-search, side-left modals | hidden → shown | 800 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 26 | Modal open / close | Apartment modal controls, all properties | hidden → shown | 1600 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 27 | Product change | Residences caption rule scaleX; caption card height; card content translate | rest → active | 800 each / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 28 | Hover card | Card features; apartment card overlay opacity | rest → highlighted | 400 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 29 | Form focus | Field underline, placeholder, select items, range | rest → focused | 400 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 30 | Gallery | Next button and caption opacity | hidden → shown | 400 / 0 | cubic-bezier(.25,.74,.22,.99) | CSS measured |
| 31 | Loading | Spinner icon rotation | 0 → 1 turn | 1000 loop | linear | CSS keyframes |
| 32 | Scroll | Parallax elements translateY; snap points | declared start → end | scroll-linked, rAF | none (linear mapping) | Attribute inventory |
| 33 | Tooltip in modal | Tooltip content opacity | 0 → 1 | 200 / 0 | ease | CSS measured |

Rendered capture recorded one hundred fourteen animation events: fifty-six
character and word transitions at one thousand four hundred milliseconds,
nineteen zero-duration opacity steps at gallery delay points, eight
clip-path reveals at one thousand six hundred, the wellness circles at two
thousand linear, and the intro delay ladder. The rebuild should produce
the same signature on load. Hover states, menu and picker operation,
favourites flow, and the flats search were not operated live (no live
browser was available) and are specified from markup and CSS only.

## §9 Responsive

Breakpoints are aspect-ratio aware: mobile is max-aspect-ratio ten
elevenths up to fourteen thirty-nine wide, thirteen ninths up to six
hundred sixty-seven, or simply max-width nine hundred seventy-nine;
desktop tiers combine min-width five hundred sixty-eight, six hundred
sixty-eight, and nine hundred eighty with aspect and height conditions,
then fourteen forty, nineteen twenty with minimum height seven hundred,
and twenty-four hundred. You may simplify to width tiers at five hundred
sixty-eight, nine hundred eighty, fourteen forty, and nineteen twenty
while keeping behaviour: below nine hundred eighty the manifesto and
chapters stack, the wellness tabs become a swipeable row, residence cards
stack, the header keeps wordmark, menu, and contact only, and a separate
mobile intro arrangement replaces the split gallery. Mobile emulation at
three hundred ninety pixels shows the hero headline at fifty pixels with
no horizontal overflow. A rotate-device notice covers narrow landscape.
Print styles exist; include a basic print sheet expanding chapters and
dropping overlays, preloader, and cookie banner.

## §10 Content inventory and honesty notes

The homepage markup carries two hundred seventy-three images and two
hundred forty-four picture elements, sixty-three inline SVG icons, five
canvases, five iframes, seven forms with thirty-one inputs, and eighty
links; the rebuild needs placeholder panels in the same slots, not the same
count of files. Alternative text is empty throughout the reference;
the rebuild must do better and give every placeholder a descriptive label.
Video is present only as component classes and embeds; no video element or
media file was found in the homepage code, so any video block is a labelled
placeholder. No source maps are published for any bundle. The sales
gallery address hello@verdara.example may appear in the footer copy
mid-sentence as the contact address.

## What does not exist

- No prices, currency symbols, mortgage calculator, or online booking.
- No real building photography, renders, or people; placeholders only.
- No GSAP, Swiper, or smooth-scroll library; native scroll with attribute
  parallax and snap points.
- No dark-mode toggle; theme is per-section.
- No flats search results on this page; that is a separate route, out of
  scope.
- No reduced-motion support in the reference; the rebuild adds it anyway.
- No blog or news section on the homepage.

## Build

Build one self-contained HTML file with embedded CSS and script, or a
small static bundle with the same structure. Semantic landmarks: header,
nav, main, one h1, ordered section headings, footer. Split titles into
character spans and body text into line wrappers in script, preserving
aria-labels with full text. Drive reveals with IntersectionObserver near
fifteen percent threshold, unobserving after reveal. Parallax runs in one
rAF loop reading data attributes for range and clamp, respecting snap
points. Placeholder panels carry aspect-ratio boxes so layout never shifts;
lazy-load below the fold. Implement tabs, accordion-free chapters, menu,
picker, modals, favourites with in-memory state, subscribe and callback
forms with success swaps, cookie banner, and rotate notice. Keep script
modest: splitting, observing, parallax, tabs, overlays, and forms only.

## Verify

- Load fresh and time the intro ladder: gallery at one thousand six
  hundred, masks and logo at four thousand eight hundred, header links at
  six thousand four hundred milliseconds.
- Watch the preloader blobs drift on their eight, five, eight, and seven
  second loops with cubic-bezier(.645,.045,.355,1).
- Scroll every chapter: title characters stagger ten milliseconds apart
  over one thousand four hundred, text lines forty apart, images over one
  thousand four hundred or one thousand six hundred as tabled.
- Switch wellness tabs by mouse and arrow keys; confirm the badge circles
  pulse on a two second loop.
- Open menu, picker, callback, favourites, and each subscribe modal;
  check focus trap, Escape, and success states.
- Resize to three hundred ninety by eight hundred forty-four: hero near
  fifty pixels, no horizontal overflow, stacked cards.
- Enable reduced motion: instant final states, no drift, no parallax.
- Disable script: all copy readable, no blank sections.
- Search the file for currency symbols and codes: zero hits. Search for
  any real brand, studio, or place name from the reference: zero hits
  outside the source URL in the header.
