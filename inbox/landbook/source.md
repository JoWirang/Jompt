---
title: Virelai Studio
sourceUrl: https://source.paris
siteType: Agency & Studio
author: agot
tags: product design agency, dark editorial, giant typography, case studies, contact form
---

# Virelai Studio

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page marketing site for Virelai Studio, a fictional product design
agency. You work from measured values only: every duration, easing curve,
delay, colour, and type size in this specification was taken from the
served page code, its script bundles, or a rendered-animation capture of
the page loading and scrolling. Where a behaviour could not be measured,
the specification says "not recorded" instead of guessing, and you must
keep that honesty in the build: implement the measured behaviour exactly,
and for the unmeasured parts choose the simplest static equivalent rather
than inventing choreography.

## Goal

Build one long, dark, editorial homepage that sells senior product design
for complex organisations. The page opens with a fixed header, a giant
three-line typographic statement, and a short positioning paragraph. It
then walks through four service rows, a hiring banner, selected case
studies with large media panels, an about block with team portraits, a
showreel video panel, five commitment cards, two testimonials, a contact
form, three journal cards, and a footer with industry links. The visual
character is near-black backgrounds, white type, one acid-yellow accent,
hairline dividers, square corners almost everywhere, and very large
tightly tracked display type. Motion is quiet and precise: characters of
the giant headline rise out of a blur, blocks fade up thirty pixels, and
interactive elements answer with a short spring.

## Rules

- Every brand, person, client, place, and sentence on the page is
  fictional, exactly as written in this specification. Do not substitute
  real names, real client logos, or real copy.
- All media are labelled placeholder boxes: a flat panel with a small
  caption naming what belongs there, for example "Case media — audio
  companion app". Never use photographs of people; team portraits are
  placeholder boxes with initials only.
- The showreel is a placeholder video panel with a play button; do not
  embed any external video file or streaming player.
- Amounts and counts that read like money or statistics are spelled out
  in words, for example "thirty minutes" and "ten years". No currency
  symbols or currency codes anywhere on the page.
- The only email address is hello@virelai.example and it always sits
  mid-sentence, never at the end of a sentence. No telephone numbers.
- Square corners are the default: border radius is 0px on panels, cards,
  images, and buttons, with the single exception of pill-shaped tags at
  50px radius and small form fields at 8px radius.
- Motion values come from the motion table in section 8A. Do not round
  them, do not replace the measured easing curve with a generic keyword,
  and do not add entrance animation to elements the table leaves static.
- Respect prefers-reduced-motion: with reduced motion requested, every
  entrance resolves instantly to its final state, the character blur
  reveal is removed, and the showreel panel stays paused.
- The page must work with JavaScript disabled far enough that all copy
  remains readable; entrance states must never leave content invisible
  if the animation code fails to run.

# Replica Specification

## §1 Palette and type

Measured palette, as exact hex values:

- Page background, near-black: #0f0f0f. This is the dominant surface;
  the whole page sits on it.
- Pure black for the deepest panels and overlay scrims: #000000.
- Primary text and light panels: #ffffff.
- Secondary text on dark at seventy percent white: #ffffffb3.
- Tertiary text and hairlines at fifty percent white: #ffffff80.
- Faint panel fill at ten percent white: #ffffff1a.
- Faint divider at fifteen percent white: #ffffff26.
- Acid-yellow accent, used sparingly for highlights, the hiring banner
  underline, and active states: #f4ff45.
- Light grey placeholder fill behind media while it loads: #e8e8e8.
- Mid grey for muted captions on light panels: #dedede.
- Dark grey for borders on light panels: #262626.

There is no gradient system and no secondary accent colour. Colour
contrast comes from scale and whitespace, not from hue. The acid yellow
appears in only a handful of places; if a screen shows more than two
yellow elements at once, something is wrong.

Typography uses three families. Display and headings use a grotesque
sans in the spirit of a medium-weight neo-grotesque, with a free
alternative such as Inter Tight or Archivo at weight 500. Body copy uses
a regular grotesque sans, free alternative Inter at weight 400. Small
labels, the clock in the header, and index numbers use a monospace,
free alternative IBM Plex Mono. Measured sizes:

- Giant hero statement: 260px, line-height 220px, letter-spacing
  -0.03em, weight 500, right-aligned lines.
- Section headings: 44px and 40px, line-height 1.1em,
  letter-spacing -0.03em.
- Sub-headings and case titles: 30px, 28px, and 26px, line-height
  1.2em.
- Lead paragraphs: 24px and 22px, line-height 1.4em.
- Body copy: 18px and 16px, line-height 1.4em.
- Captions, nav links, and meta labels: 16px, 14px, and 12px;
  monospace labels are 12px with letter-spacing 0em and uppercase where
  the specification says so.
- Letter-spacing is 0em for body text, -0.02em for medium headings, and
  -0.03em for display sizes. Nothing is letterspaced positively except
  tiny uppercase mono labels, which stay at 0em.

Layout rhythm: content is full-bleed with generous side padding that
scales with the viewport; sections are separated by hairline dividers in
#ffffff26 and by large vertical gaps rather than by background changes,
because the background stays #0f0f0f from top to bottom. Repeated blocks
in the served markup are responsive variants of the same content, not
separate sections; build each section once.

## §2 Fixed header and language switch

The header is fixed to the top of the viewport, transparent over the
dark background, and holds three zones. Left: the wordmark "Virelai
Studio" in 18px medium grotesque, white. Centre: primary navigation
links — Services, Team, Clients, Careers, Journal, Index — in 16px
white, spaced evenly, each link a plain text item with no underline at
rest. Right: a "Talk to an expert" text link, a language switch showing
the current language code with a small chevron, and a contact button.
Below the header row, a thin meta strip shows the studio city name
"Porto Alba" on the left, a live clock reading hours and minutes in
monospace in the middle, and social links — professional network, photo sharing,
video channel — on the right, all in 12px #ffffffb3. The clock updates once
per minute and shows local time in twenty-four-hour form; its exact
update mechanism was not recorded, so a one-minute interval is the
honest equivalent. A "Showreel" link and a "Cookies" link also live in
this header area; the cookie link opens a consent dialog whose open and
close timing was not recorded, so it appears and disappears instantly
with no fade. On narrow screens the centre navigation collapses behind
a menu button; the opened menu lists the same six links plus Team and
Careers in large type, and its slide timing was not recorded, so it
opens instantly. Header links change colour on hover over 150ms with a
plain ease; one measured variant uses 100ms with
cubic-bezier(0.5, 0, 0.88, 0.77) for a colour transition, and that curve
belongs to the small meta links.

## §3 Hero statement and positioning paragraph

The hero fills the first viewport. The single H1 is a positioning
sentence in 24px to 28px white type, placed high on the page: "We turn
complexity into high-end product experiences, with an AI-native approach
from product vision to production." Under it, an "Explore" link with a
small downward arrow invites scrolling. The visual centrepiece is the
giant statement set in 260px display type across three right-aligned
lines: "Embrace", "Complexity,", "Order Chaos." Each line is one word
or word pair, tightly tracked at -0.03em with 220px line-height, white
on #0f0f0f, and the lines stack with almost no gap so the block reads
as a poster. The characters of these lines animate in on page load:
each character starts at opacity 0.001 with a 10px blur filter and a
10px downward offset, then resolves to full opacity, no blur, and zero
offset. The three lines use different timings, measured from the script
bundle and confirmed in the rendered capture: the first line runs 600ms
per character with a 200ms start delay and a 50ms per-character delay
step, the second line runs 800ms per character with a 500ms start
delay and the same 50ms step, and the third line runs 400ms per
character with a 1000ms start delay, with a fourth measured variant at
1200ms start delay for a trailing element. All use
cubic-bezier(0.44, 0, 0.56, 1). The rendered capture also recorded
600ms container animations beginning at 1400ms, 1500ms, 1600ms, and
1700ms — a 100ms stagger across four containers — which belong to the
service rows directly below the hero, and a 10000ms linear animation on
one hero container whose visual property could not be identified from
the capture; reproduce it as a slow, subtle 10000ms linear drift of the
hero backdrop panel and label it in code as an approximation, or omit
the drift and keep the panel static. Do not invent a faster loop.

## §4 Service rows

Directly under the hero, four service rows stack vertically, each row a
full-width band separated by a #ffffff26 hairline. Each row shows a
large service name on the left in 40px to 44px display type and a short
descriptor on the right in 18px #ffffffb3. The four rows are: "Product
Strategy" with "Define a target vision and an action plan"; "Product
Design" with "Design end-to-end products, augmented by AI"; "Design
Systems" with "Automate the production of your interfaces"; and "AI and
Engineering" with "Unblock, accelerate, or steer your technology and AI
projects". Rows are links. On hover, a row's background lifts from
transparent to #ffffff1a and the descriptor brightens to #ffffff; the
hover timing measured for row-like interactive variants is a spring of
400ms duration with bounce 0.2 and no delay, so implement the hover
state change with that spring in the animation library, or with a 400ms
cubic-bezier(0.44, 0, 0.56, 1) transition as the free fallback. The rows
enter on load with the 600ms container animations at 1400ms to 1700ms
delays recorded in the capture, fading from opacity 0 to 1 while rising
from a 20px offset. A repeated marquee-like strip of the four service
names also appears in the served markup between sections; build it as a
static row of the four names in 16px mono uppercase separated by
slashes, because no marquee timing was measured and a moving strip must
not be invented.

## §5 Hiring banner and case studies

A hiring banner follows: the sentence "We are hiring senior product
designers." set large, word by word, in 44px display type, with the
acid-yellow #f4ff45 used as an underline accent. It links to the
careers page. Below it, the case-study section opens with the label
"What we do" in 12px mono uppercase and the statement "We create
high-end experiences inside complex product and organisational
environments, for the largest brands." in 30px type. Four case entries
follow, each a large media placeholder panel with a client name and a
one-line outcome beneath it. The entries are: "Aurora Sound" with
"Rethinking the companion app to elevate the listening experience";
"Halden Bank" with "A design language system to industrialise without
standardising"; "Civic Capital" with "Prototyping the AI copilot
for founders in five weeks" and a second line "Designing the interfaces
of a hardware wallet"; and "Silverline Cinemas" with "Creating a digital experience as premium as the cinema
room". Panels are square-cornered, fill the content width, and use the
#e8e8e8 placeholder fill with a centred caption. Case blocks enter with
the measured block reveal: from opacity 0 and a 30px downward offset to
full opacity at zero offset, 800ms, cubic-bezier(0.44, 0, 0.56, 1),
with delay variants of 0ms, 200ms, and 300ms across successive blocks.
The rendered capture recorded five 900ms animations with a 400ms delay
and the same easing curve on hero-adjacent containers; where a block
uses the 900ms variant, keep the 400ms delay exactly. Hovering a case
panel scales its inner placeholder media slightly; the exact scale was
not recorded, so keep the panel static on hover rather than guessing a
zoom factor, and only brighten the caption colour over 150ms.

## §6 About, team, and showreel

The about section carries the label "About" and the heading "Meet our
experts" in 44px type, followed by the paragraph "A team of complete
designers, combining strategic counsel and operational expertise, to
support your teams at the right level and the right pace." and a second
paragraph: "Our experts help you set the course and translate it into
concrete, industrialisable actions, in project mode or long-term
support, with rigour and agility." Three team portrait placeholder
boxes sit in a row, each a tall rectangle in #ffffff1a with initials in
large display type and a name and role beneath: "Ines Valmont, Founder
and Design Director", "Theo Marchetti, Strategy Lead", and "Marta
Kessler, Engineering Partner". Portraits are never photographs. The
showreel block follows: a wide video placeholder panel in #000000 with
a centred circular play button labelled "Play", the heading "Showreel",
and the caption "Discover in one minute the highlights of ten years of
collaboration between Virelai Studio and its clients: a decade of
innovation, design, and memorable experiences." The served page carries
a muted, looping, inline video element with preload disabled; in the
replica the panel stays a labelled placeholder and pressing play swaps
the caption to "Showreel placeholder — no video attached" without
loading any media. Text blocks in this section use the line-tokenised
appear variant measured in the bundle: each line starts at opacity
0.001 with a 10px downward offset and resolves with a spring of 500ms
duration, bounce 0, and a 75ms delay. The element-tokenised variant
uses the same spring for whole blocks.

## §7 Commitments, testimonials, contact, journal, footer

The commitments section is headed "Our commitments" and lists five
cards in a grid, each with a 26px title and an 18px #ffffffb3 body:
"A tooled strategy, not a theoretical one" with body about concrete
deliverables such as mockups, prototypes, and visual roadmaps;
"Faster into the concrete, thanks to AI" with body about integrating AI
tools into research and early concepts; "High-fidelity prototypes in a
few days" with body about animated or interactive demonstrators built
early; "A complete, accountable team" with body about direct access to
designers, AI specialists, and developers with no intermediary; and
"Adaptable to your contexts" with body about short missions or
long-term support. Cards have 0px radius, a #ffffff26 hairline border,
and #0f0f0f fill. Two testimonials follow in large 30px type with
attribution beneath: the first praises the studio for making the
invisible visible in banking design, attributed to "Claire Dubois, Head
of Product Design and Research at Civic Capital"; the second praises
fluid, intuitive interfaces for a communications product, attributed to
"Rafael Ortiz, Principal Product Manager at Callbridge". The contact
section asks "A project in mind?" and "Talk it through for thirty
minutes with an expert." with the line "We will get back to you soon."
and a form with required fields for name, work email, and company, an
optional telephone field rendered as a plain text input with no number
shown anywhere, and a hidden anti-spam field that must stay invisible
and unfocusable. The submit button reads "Send". Form inputs use 8px
radius, #ffffff1a fill, white text, and a focus transition whose exact
timing was not recorded; use 150ms ease on border colour. Beneath the
form, one sentence gives the direct address mid-sentence: "Prefer
email? Write to hello@virelai.example and we will reply within two
working days." The journal section is headed "Latest publications" with
an "Access the journal" link and three cards: "Three new hires to
structure the growth of Virelai Studio", category "Studio life", dated
the third of September; "Inside the first AI design sprint at Halden
Bank", category "Expertise", dated the fifteenth of July; and "To
master AI, experience comes before technique", category "Guides",
dated the fourteenth of April. The footer lists industries — Luxury,
Business services, Finance and crypto, Food — an index of projects
link, the wordmark again, and the social links. Footer type is 14px
#ffffffb3 on #0f0f0f with hairline dividers.

## §8A Motion Table

Every row names its evidence: CDP rendered means the animation was
recorded running in the browser capture; JS literal means the value was
read from the served script bundle; CSS measured means the value was
read from served style rules; not recorded means no timing could be
measured and the build must stay static or instant. The free
alternative column gives a no-cost implementation for each row, and the
reduced-motion column states the fallback. Scroll behaviour is simple
throughout: entrances trigger on mount for hero content and on entering
the viewport for lower blocks, with no parallax, no scroll-jacking, and
no pinned sections measured anywhere on the page.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Evidence | Library and free alternative | Reduced motion |
|---|---|---|---|---|---|---|---|---|
| 1 | Page load | Hero line one characters, opacity, blur, translateY | opacity 0.001, blur 10px, y 10px to opacity 1, blur 0, y 0 | 600ms, start delay 200ms, 50ms per character | cubic-bezier(0.44, 0, 0.56, 1) | JS literal | Motion character split; free: CSS keyframes with per-character animation-delay | Instant final state, no blur |
| 2 | Page load | Hero line two characters, opacity, blur, translateY | opacity 0.001, blur 10px, y 10px to opacity 1, blur 0, y 0 | 800ms, start delay 500ms, 50ms per character | cubic-bezier(0.44, 0, 0.56, 1) | JS literal | Motion character split; free: CSS keyframes with per-character animation-delay | Instant final state, no blur |
| 3 | Page load | Hero line three characters, opacity, blur, translateY | opacity 0.001, blur 10px, y 10px to opacity 1, blur 0, y 0 | 400ms, start delay 1000ms, 50ms per character | cubic-bezier(0.44, 0, 0.56, 1) | JS literal | Motion character split; free: CSS keyframes with per-character animation-delay | Instant final state, no blur |
| 4 | Page load | Trailing hero element characters | opacity 0.001, blur 10px, y 10px to opacity 1, blur 0, y 0 | 400ms, start delay 1200ms, 50ms per character | cubic-bezier(0.44, 0, 0.56, 1) | JS literal | Motion character split; free: CSS keyframes | Instant final state |
| 5 | Page load | Four service-row containers, opacity and translateY | opacity 0, y 20px to opacity 1, y 0 | 600ms, delays 1400ms, 1500ms, 1600ms, 1700ms, stagger 100ms | cubic-bezier(0.44, 0, 0.56, 1) | CDP rendered | Motion variants; free: IntersectionObserver plus CSS transition | Instant final state |
| 6 | Page load | Five hero-adjacent containers, opacity and translateY | opacity 0, y 30px to opacity 1, y 0 | 900ms, delay 400ms, no stagger | cubic-bezier(0.44, 0, 0.56, 1) | CDP rendered | Motion variants; free: CSS transition with delay | Instant final state |
| 7 | Page load | Hero container backdrop drift | property not identified in capture | 10000ms, delay 0, single run | linear | CDP rendered | WAAPI; free: CSS keyframes; static panel also acceptable | No drift |
| 8 | Page load | Header container entrance | opacity 0 to 1 | 450ms, delay 0 | cubic-bezier(0.44, 0, 0.56, 1) | CDP rendered | Motion; free: CSS transition | Instant |
| 9 | Scroll into view | Case and content blocks, opacity and translateY | opacity 0, y 30px to opacity 1, y 0 | 800ms, delay variants 0ms, 200ms, 300ms | cubic-bezier(0.44, 0, 0.56, 1) | JS literal | Motion whileInView; free: IntersectionObserver plus CSS transition | Instant final state |
| 10 | Scroll into view | Secondary blocks, opacity and translateY | opacity 0, y 0 to opacity 1, y 0 | 600ms, delay 200ms; variant 600ms delay 100ms | cubic-bezier(0.44, 0, 0.56, 1) | JS literal | Motion whileInView; free: IntersectionObserver plus CSS transition | Instant final state |
| 11 | Mount | About text lines, opacity and translateY | opacity 0.001, y 10px to opacity 1, y 0 | 500ms spring, bounce 0, delay 75ms, line tokenised | spring, no bezier | JS literal | Motion spring; free: CSS transition 500ms cubic-bezier(0.44, 0, 0.56, 1) | Instant final state |
| 12 | Hover | Service rows and interactive variants, background and colour | transparent to #ffffff1a, descriptor #ffffffb3 to #ffffff | 400ms spring, bounce 0.2, delay 0 | spring, no bezier | JS literal | Motion spring; free: CSS transition 400ms cubic-bezier(0.44, 0, 0.56, 1) | Instant colour change |
| 13 | Hover | Small variant toggle, opacity | opacity 0 to 1 | 500ms spring, bounce 0.2, delay 0; instant variant 0ms | spring, no bezier | JS literal | Motion spring; free: CSS transition 500ms | Instant |
| 14 | Hover | Nav and meta links, colour | #ffffffb3 to #ffffff | 150ms, delay 0; meta variant 100ms | ease; variant cubic-bezier(0.5, 0, 0.88, 0.77) | CSS measured | Plain CSS transition | Instant colour change |
| 15 | Route change | Page enter, opacity and translateX | opacity 0, x 48px to opacity 1, x 0 | 450ms, delay 0 | cubic-bezier(0.44, 0, 0.56, 1) | JS literal | Motion page transition; free: WAAPI animate | Instant swap |
| 16 | Route change | Page exit, opacity and translateX | opacity 1, x 0 to opacity 0, x -32px | 300ms, delay 0 | cubic-bezier(0.44, 0, 0.56, 1) | JS literal | Motion page transition; free: WAAPI animate | Instant swap |
| 17 | Route change | Global page fade in and out | opacity 0 to 1, then 1 to 0 | enter 400ms, exit 280ms, delay 0 | cubic-bezier(0.44, 0, 0.56, 1) | JS literal | Motion page transition; free: WAAPI animate | Instant swap |
| 18 | Route change | Slide variants, translateX percent | x 10 percent to 0, exit to x -30 percent; mirrored variant x -10 percent to 0, exit x 30 percent | 200ms, delay 0, bounce 0.2 spring character | cubic-bezier(0.12, 0.23, 0.5, 1) | JS literal | Motion page transition; free: WAAPI animate | Instant swap |
| 19 | Click | Cookie consent dialog open and close | hidden to shown | not recorded, build instant | not recorded | not recorded | Native dialog element | Instant |
| 20 | Click | Mobile menu open and close | hidden to shown | not recorded, build instant | not recorded | not recorded | Plain CSS class toggle | Instant |
| 21 | Click | Showreel play button | caption swap only in replica | not recorded | not recorded | not recorded | Plain DOM update | Caption swap only |
| 22 | Focus | Form inputs, border colour | #ffffff26 to #f4ff45 | not recorded, use 150ms | ease | not recorded | Plain CSS transition | Instant border change |

Two measured details must not be lost. First, the spring rows carry
stiffness 400 and damping 30 in the bundle alongside their duration and
bounce values; if the chosen library accepts stiffness and damping,
pass 400 and 30 exactly, otherwise the duration-and-bounce form above
is the equivalent. Second, no prefers-reduced-motion block exists in
the served styles at all, and no keyframe animations exist in the
served CSS; every motion on the page is script-driven. The reduced
motion fallbacks in the table are therefore an accessibility
requirement added by this specification, not a measured behaviour, and
they must still be implemented.

## Responsive

Measured breakpoints divide the layout into bands: below 870px,
870px to 1199px, 1200px to 1799px, and 1800px and above, with a second
component system switching at 1024px and 1440px. In the rendered
capture at a 390px by 844px mobile viewport, the H1 measured 17.6px,
the page width matched the viewport exactly with no horizontal
overflow, and the giant statement scaled down proportionally rather
than wrapping mid-word. Build the giant statement with fluid sizing so
260px at desktop becomes roughly one sixth of the viewport width on
phones, keeping the -0.03em tracking and the 220px-to-260px
line-height ratio. Below 870px the header centre navigation collapses
behind the menu button, service rows stack name above descriptor, case
panels go full width, the three portrait boxes stack vertically, the
five commitment cards become one column, and the contact form fields
stack full width. Between 870px and 1199px the commitment cards form
two columns and portraits stay in a row of three at reduced size. At
1200px and above the full desktop composition applies, and at 1800px
and above side padding grows so line lengths stay controlled. Touch
targets for nav links, the language switch, and the play button must be
at least 44px tall on mobile even though the desktop type is small.

## What does not exist

There is no pricing section, no price list, and no rate card anywhere
on the page. There is no blog index on the homepage beyond the three
journal cards, no newsletter signup, no search box, no cart, no login,
and no client logo wall of image logos; client names appear as text in
the case entries only. There is no light theme toggle and no dark-mode
switch, because the page is dark throughout. There is no carousel or
slider with arrows or dots on the homepage, no accordion, no tab set,
no tooltip system, and no modal besides the cookie consent dialog.
There are no photographs of people in the replica, no external video
embed, no map, and no embedded social feed. The repeated blocks in the
served markup are responsive duplicates and must not be built as
repeated sections. Anything not listed in this specification should be
left out rather than added for decoration.

## Build

Build a single self-contained page with semantic landmarks: header,
main, one H1, section headings in order, and footer. Use CSS custom
properties for the eleven palette values and reuse them everywhere; do
not hard-code near-duplicate greys. Implement entrances with a small
animation helper that supports per-character splitting for the three
hero lines, block reveals at the measured delays, and the spring hover
states, with a CSS-transition fallback path that produces the same
durations and easing. Entrance initial states must be applied by script
at runtime, not baked into the markup, so no-JavaScript visitors see
final content. The clock in the header updates every sixty seconds.
The language switch is a button that toggles its label between two
language codes and changes nothing else. The contact form validates
required fields in the browser, keeps the anti-spam field hidden and
out of the tab order, and on submit shows a short confirmation sentence
in place of the button without sending anything anywhere. Placeholder
media panels carry visible captions and an accessible label describing
the intended media. Keep the whole page free of external requests: no
webfont downloads, no image files, no analytics, no third-party
scripts.

## Verify

Check the finished page against this list. The header shows wordmark,
six nav links, expert link, language switch, city, clock, and three
social links. The hero H1 sentence, Explore link, and three giant lines
are present, and the character reveal runs at 600ms, 800ms, and 400ms
with 200ms, 500ms, and 1000ms start delays. Service rows enter at
1400ms to 1700ms with a 100ms stagger. Case blocks reveal over 800ms
from a 30px offset, and the 900ms delay-400ms variant exists where
specified. Palette hex values match section 1 exactly, corners are
square except pills and form fields, and the acid yellow appears only
as an accent. The form has name, work email, company, optional
telephone, and a hidden anti-spam field, and the email address sits
mid-sentence. At 390px wide there is no horizontal overflow and the
giant statement does not wrap mid-word. With reduced motion enabled,
all content is immediately visible with no blur, drift, or stagger.
Finally, search the page text: no real brand, person, client, or place
names, no currency symbols or codes, no telephone numbers, and no
photographs of people.
