---
title: Chimeworks Studio — Design Requests Without the Hiring Queue
sourceUrl: https://www.designbell.io/
siteType: Agency & Studio
author: agot
tags: subscription-design, agency, pricing, faq-accordion, marquee
---

# Chimeworks Studio — Design Requests Without the Hiring Queue

## Role

You are a senior front-end engineer and motion designer rebuilding a
one-page sales site for a subscription design studio: one flat monthly
fee, an unlimited queue of design requests, one active request at a time,
pause or cancel whenever. The reference is bright and confident — a pale
blue-white page, deep blue primary actions, a yellow highlight used like
a marker pen, big rounded cards, service chips drifting in slow marquee
rows, and a long, patient sales argument that ends in pricing and a
frequently-asked-questions accordion. Everything enters with the same
soft spring, staggered fifty milliseconds apart, so the whole page feels
like one continuous settle rather than a series of effects.

Build it as one self-contained page. Brand, founder, clients, figures and
copy are invented. Amounts are written in words, for example "one
thousand nine hundred ninety-nine per month", with no currency symbols or
codes anywhere, including in these rules. Addresses use the reserved
example domain, for instance hello@chimeworks.example, never at the end
of a sentence. No telephone numbers. Portfolio and avatar imagery are
labelled placeholders, never real work or real people.

## Goal

Recreate the layout, hierarchy and motion as measured: the pill
navigation, the availability marquee, the centred hero, the three-step
process, the two drifting service-chip rows, the six-card difference
grid, the joining panel with its three side offers, the pricing card, the
accordion, the final call to action and the footer. Motion values are
labelled by source: CDP rendered first, then CSS measured, then JS
literal. The reference is built with a visual site builder whose entrance
system runs through the Web Animations API; reproduce the rendered
timings, not the tool.

## Rules

- Fictionalise everything: studio name, founder, tools, places, prices
  and sentences are invented; the only real address is the source
  reference in the file header, which never appears in the page.
- Amounts in words only. Percentages may keep their numerals, for example
  a seven percent referral share, because they are not currency.
- Media are labelled placeholders: rounded tiles reading "work sample
  placeholder", discs reading "portrait placeholder". No video, no
  canvas, no external images.
- One spring rules the page: entrance animations run 1300ms with a
  spring-sampled easing and a 50ms stagger. Do not introduce bouncy
  overshoot beyond what that curve already contains.
- Every animation ships with its reduced-motion fallback; marquees stop
  and content rests in place.
- Self-contained build: no tool names, folder paths or capture notes in
  the page copy. Describe software by category, not by product name.

# Replica Specification

## §1 Palette and type

Measured from the inline stylesheet tokens and rendered body styles:

- Page background `#f7f9ff`, a blue-tinted near white; the body renders
  on this colour.
- Primary blue `#2a43e9` for buttons, links on hover, and key accents.
- Deep navy `#111e73` for the darkest panels and footer text accents.
- Marker yellow `#ffdd33` for highlight strokes behind hero words and
  the availability pill.
- Amber `#fbb000` as a secondary warm accent on small badges.
- Ink `#000000` for headings, softened ink `#212121` for card titles.
- Pure white `#ffffff` for cards on the tinted background.
- Lavender tints `#eceffd`, `#eef0fe` and `#ebeefc` for section washes
  and chip fills; muted lavender `#b6badb` for quiet borders and
  disabled states.
- Link blue `#0099ff` appears in the builder defaults; override it with
  the primary blue `#2a43e9` so links match the buttons.
- Success green `#00ff84` exists only as a tiny availability dot; keep it
  at dot size or drop it for the primary blue.
- Hairlines are white at low opacity on dark panels, `#ffffff0f`, and
  black at low opacity on light cards, `#0000000f` to `#0000002e` for
  shadows.

Type: a geometric display sans for headings, weight 600 to 700, tight
letter spacing, sentence case with the occasional uppercase eyebrow; a
humanist sans for body copy at 16px to 18px with 1.5 line height; a
rounded sans for buttons and chips. The builder defaults name several
families, but the rendered hierarchy needs only these three roles: display,
body, and interface. Headings are large and centred in the hero, left
aligned inside cards. Eyebrows are 12px to 14px, uppercase, letter-spaced,
in the primary blue or on the yellow pill. Buttons are fully rounded
pills with 16px semibold text. Cards use 24px to 32px radii; chips are
full pills; the pricing card is the largest radius on the page.

Layout widths: content column roughly 1200px maximum with 24px side
padding, hero text column near 800px, pricing card near 560px centred.
Section spacing is generous, 96px to 160px vertically on desktop.

## §2 Navigation and availability marquee

The navigation is a floating pill bar: logo placeholder and studio name
on the left, three anchor links in the middle — why us, pricing, and
questions — and a client login button on the right, outlined or filled
in the primary blue. The bar stays at the top while scrolling; whether it
gains a shadow or shrinks was not distinguishable in capture, so keep it
static apart from a soft background blur. On mobile the links collapse
behind a menu button; the open menu state was not triggered during
capture, so implement a simple dropdown panel using the standard spring
entrance and label it untriggered.

Directly under or above the hero runs an availability marquee: the words
"limited slots available" repeated in uppercase on the yellow pill
colour, duplicated enough times to loop seamlessly. It is one of the very
slow linear loops captured on the page, with a period measured in tens of
seconds, so the drift is calm rather than urgent. Pause it on hover and
stop it entirely under reduced motion, leaving the first repetition
readable.

## §3 Hero

The hero is centred. An eyebrow pill announces limited availability with
the small green dot. The headline is two short lines in the display sans,
roughly "Borderless creativity at scale, for everyone" in spirit but in
your own invented words, with one phrase underlined by the yellow marker
highlight and a shine sweep crossing a word every 5000ms linear infinite:
a soft light band travels across the text, captured as a named keyframe
animation on the highlighted span. The subheading explains the offer in
two sentences: a subscription design partner, always available, an agency
you can count on, rewritten in invented copy. One primary pill button
invites the reader to see the plans and anchors to pricing. Around the
text, small floating work-sample placeholder tiles and avatar discs drift
in with the page spring; keep them decorative and aria-hidden. The hero
entrance is the clearest example of the stagger system: elements settle
one after another, 50ms apart, each taking 1300ms.

## §4 Process in three steps

A section heading promises a hassle-free process and a subheading says
goodbye to the conventional one, in invented words. Three cards in a row,
each with a numbered or icon placeholder, a one-word title and one
sentence: subscribe to a plan and request without limits; request
anything from branding to web design; receive work with an average
turnaround of two business days. Cards are white on the tinted wash,
24px radius, soft shadow. They enter with the spring stagger. No hover
lift was captured; if you add one, keep it to a 150ms shadow change and
label it an addition.

## §5 Service chips marquee

A centred heading stacks two lines: all your design needs, one simple
subscription, with a supporting line about the power of a full team for
less than a single hire, rewritten in invented words. Below it, two rows
of service chips drift horizontally in opposite directions as seamless
marquees: logos, advertising creative, branding, email, site-builder
development, print design, motion animation, landing pages, packaging,
display advertising, social media, mobile applications, web design and
user interface. Chips are white or lavender pills with 16px text and a
small icon placeholder. The captured long linear loops — periods of
roughly seventy thousand, eighty thousand, ninety-two thousand and one
hundred eighty-six thousand milliseconds across the page's marquee
system — belong to these rows and the availability strip; assign the two
chip rows periods near eighty thousand and ninety-two thousand
milliseconds so they move at visibly different speeds, linear, infinite,
duplicated content, pausing on hover. Edge fade masks soften both ends.

## §6 The difference grid

An eyebrow repeats the section name as a marquee-style label, then a
heading promises a simple and efficient process, with a subheading about
quality without headaches or hidden costs, in invented words. Six cards
in a two-by-three or three-by-two grid, each with an icon placeholder, a
bold title and two sentences: request as many designs as you need;
world-class quality every time; a fixed monthly fee with no contracts or
surprises; quick turnarounds averaging forty-eight hours; exclusive
ownership of every design; flexible and scalable, with pause or cancel.
Beside or below the grid, a joining panel shows a slots-available badge,
an invitation to join, and three side offers: book a quick introductory
call, refer a friend and earn a seven percent monthly recurring share,
and a one-time trial of three weeks for nine hundred forty-nine. Each
offer is a row with an arrow; the trial row is highlighted. The panel is
the visual anchor of the section, so give it the navy or primary blue
treatment with white text if the grid cards stay white.

## §7 Pricing

The pricing section centres one large white card. A plan name, a line
promising unlimited access to world-class designs, and the price in words:
one thousand nine hundred ninety-nine per month, with a struck-through
two thousand four hundred ninety-nine beside it. A short line states one
request at a time, no limit, pause or cancel anytime. The included list
has eight rows with check marks: one request at a time; average
forty-eight-hour delivery; unlimited brands; up to two team members;
stock images, audio and video; motion animations; content creation; and
site-builder development. Two actions follow: a full-width primary pill
to subscribe now, and a quiet text link to schedule a call instead. Under
the card, one line asks whether it is enough and points to a premium
plan. The premium plan itself is not expanded on this page; do not invent
a second pricing card, a toggle, or a comparison table. Price figures are
words in every instance, including the struck-through anchor and the
trial offer in the previous section.

## §8 Questions accordion

A heading calls them the common questions. Ten rows, each a question
button with a plus or chevron icon and a hidden answer panel. Invent the
answers in your own words covering the same ground: how to get started,
with a dedicated request board set up the same day; who does the work, a
founder-led studio with no outsourcing, described without naming a real
person; how requests are submitted, through the board, shared documents
or short video explanations; whether requests are capped, which they are
not, one active at a time; how fast work returns, typically within
forty-eight hours; how larger projects are handled, split into parts
with updates every day or two; which tools are used, described by
category; whether site-builder development is included, on the premium
plan with full ownership transferred; what is not offered, naming
three-dimensional modelling, complex packaging and long print documents
as exclusions; and the pause, single-month and refund policies,
including a seventy-five percent refund inside the first week. The
accordion open and close animation was not isolated during capture — the
interaction pass clicked toggle-like elements but the rendered events
could not be attributed to a specific row — so implement height and
opacity over 300ms with cubic-bezier(0.12, 0.23, 0.5, 1), the easing
captured on the page, and label the row untriggered. Only one row open at
a time is a safe default; state it in a comment as a choice, not an
observation.

## §9 Final call to action and footer

The closing section repeats the promise as a two-line headline — one
subscription, unlimited designs, in invented words — a subheading about
world-class design on demand without hiring, and one primary pill button
to get started today. It sits on the lavender wash or the navy panel so
the page ends on a colour change. The footer is quiet: studio name and a
copyright line with the current year, a headquarters line naming an
invented place in general terms, and two links, terms of service and
privacy policy, pointing to the reserved example domain mid-sentence or
as standalone list items. No social icon row was captured; do not add
one. No newsletter form exists on this page.

## §10 Scroll behaviour

Scrolling is native; no smooth-scroll library was detected. Entrance
animations are scroll-triggered through an intersection observer in the
builder runtime: sections settle with the 1300ms spring and 50ms stagger
as they enter the viewport, which is why a full scroll pass produced
dozens of identical spring events at increasing delays. Marquees run
continuously regardless of scroll position. The navigation pill remains
visible. Anchor links jump to sections; whether the jump is animated was
not isolated, so use instant jumps with scroll margin under the pill.

## §8A Motion Table

Source labels: CDP rendered means captured running in the browser; CSS
measured means read from the stylesheet; JS literal means read from the
scripts. Seventy-five genuine animation events were rendered in the
successful capture variant: sixty-six spring entrances, two shine loops,
four very slow marquee loops, two zero-duration easing probes and one
instant state change. An earlier capture variant returned zero events
because the page had not finished hydrating; that failure is a capture
artefact, not page behaviour, and is recorded here for honesty. No
consent, loader, spinner or skeleton artefact is counted. Library column:
the reference uses a visual builder runtime driving the Web Animations
API; the free alternative is the same API called directly, or a small
spring helper such as the motion library's animate function. Reduced
motion: entrances resolve instantly to final state, marquees and the
shine stop, accordion changes are instant. The reference contains no
reduced-motion blocks, so these fallbacks are required additions.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Load and scroll into view | Hero, cards, chips, pricing and closing elements, opacity and translate Y | Faded and offset below to fully visible in place | 1300ms, delays 0ms to 1600ms in 50ms steps, stagger 50ms, thirty-three steps captured twice | Spring-sampled linear curve with about one hundred thirty stops, fast rise then long settle, no visible overshoot | Intersection-triggered per section; hero runs on load | Builder runtime over Web Animations API; free alternative is direct element animate calls with the same sampled easing | Final state at once | CDP rendered |
| 2 | Page load, infinite | Highlighted hero word, shine sweep across text | Light band off the left edge to off the right edge | 5000ms, delay 0ms, two instances | linear | Loops regardless of scroll | CSS keyframes | No sweep, highlight static | CDP rendered |
| 3 | Page load, infinite | Availability marquee, translate X | One full duplicated set width, seamless | About 186640ms, delay 0ms | linear | Loops regardless of scroll; pause on hover | Web Animations API; free alternative CSS keyframes translate X | Static, first repetition readable | CDP rendered |
| 4 | Page load, infinite | Service chip row one, translate X | One duplicated set width, seamless | About 92600ms, delay 0ms | linear | Loops regardless of scroll; pause on hover | Web Animations API or CSS keyframes | Static row, wrapped if needed | CDP rendered |
| 5 | Page load, infinite | Service chip row two, translate X, opposite direction | One duplicated set width, seamless | About 80467ms, delay 0ms | linear | Loops regardless of scroll; pause on hover | Web Animations API or CSS keyframes | Static row | CDP rendered |
| 6 | Page load, infinite | Eyebrow label marquee, translate X | One duplicated set width, seamless | About 70400ms, delay 0ms | linear | Loops regardless of scroll | Web Animations API or CSS keyframes | Static label | CDP rendered |
| 7 | State change | Builder state probe elements, unspecified property | Instant | 0ms, delay 0ms, two instances | cubic-bezier(0.12, 0.23, 0.5, 1) | None | Builder runtime; reproduce only as the accordion easing | Instant | CDP rendered |
| 8 | Accordion toggle, untriggered | Answer panel, height and opacity | Closed to open, one row at a time | 300ms, delay 0ms | cubic-bezier(0.12, 0.23, 0.5, 1) | In place; page height grows | Direct Web Animations API or CSS transition | Instant open and close | CSS measured |
| 9 | Button and link hover, untriggered | Primary pills, background and translate Y | Resting to slightly lifted | 150ms, delay 0ms | ease-out | None | CSS transition | No lift | CSS measured |
| 10 | Mobile menu toggle, untriggered | Menu panel, opacity and translate Y | Hidden to shown under the pill bar | 1300ms entrance spring shortened to a 300ms settle in practice | Spring-sampled linear curve | Overlays content, page does not scroll-lock | Web Animations API | Appears instantly | CSS measured |

No JS literal motion values were recovered: the builder bundle exposes no
readable duration, stagger or spring constants, and the inline stylesheet
contains no transition or animation declarations at all, which is why the
rendered capture carries the whole motion specification. That absence is
itself a finding worth preserving in the build notes.

## Responsive

Measured breakpoints: up to 809.98px mobile, 810px to 1615.98px tablet
and desktop, 1616px to 2399.98px large, 2400px and up extra large. The
capture at 390px by 844px showed no horizontal overflow and a page height
near eight thousand eight hundred twenty-one pixels. Below 810px the
process cards and difference grid stack to one column, the navigation
collapses to logo, login and menu button, hero type steps down while
keeping the two-line shape, chip marquees keep drifting with narrower
edge fades, and the pricing card fills the column with 24px side padding.
Between 810px and 1615.98px the grids use two or three columns as
specified and the content column caps near 1200px. Above 1616px the page
simply gains margin; do not scale type up. The accordion and pricing list
never change structure, only padding.

## What does not exist

- No portfolio gallery grid, case studies, testimonials or client logo
  wall on this page; work samples are floating placeholders only.
- No second pricing card, plan toggle, comparison table or checkout;
  the premium plan is a single text link.
- No contact form, newsletter signup, chat widget or booking embed; the
  call offer is a link.
- No video, canvas, WebGL or three-dimensional scene.
- No blog, resources section or social icon row in the footer.
- No dark theme branch in the stylesheet tokens.
- No reduced-motion handling in the reference; fallbacks here are
  required additions.
- No currency symbols or codes anywhere in the build; every amount is
  written in words, including anchors and trial offers.
- No real founder name, real place, real tool names or real client work;
  categories and placeholders only.

## Build

One static page, semantic landmarks, sections in the order specified.
Entrances: a small intersection observer adds a settled class or calls
the Web Animations API with the 1300ms spring-sampled easing, staggering
siblings by 50ms through a per-element delay custom property capped at
1600ms. Generate the sampled easing once from a spring curve and reuse
it; do not hand-tune per section. Marquees: duplicate each row's content
twice, animate translate X by exactly one set width, linear, infinite,
with the periods in the motion table, and pause on hover or focus within.
The shine is a background-clip text sweep on the highlighted word at
5000ms. The accordion uses buttons with aria-expanded, one open at a
time, 300ms height and opacity. Pricing and trial amounts are words in
the markup, never digits. Placeholders carry visible labels and alt text
describing them as placeholders. Keep the whole motion system in one
script block and one style block so timings audit cleanly against the
table.

## Verify

- Header check: title, source reference, site type, author and five tags
  present; the page contains no real studio, founder, place or tool
  names, and no currency symbols or codes anywhere.
- Spring check: hero elements settle over 1300ms, 50ms apart, with the
  long soft tail and no bounce; scrolling triggers each section once.
- Marquee check: availability strip, both chip rows and the eyebrow
  label drift seamlessly at their four different periods and pause on
  hover.
- Shine check: the highlighted hero word sweeps every 5000ms and stops
  under reduced motion.
- Pricing check: one card only, price and anchor in words, eight
  included rows, subscribe pill and schedule-a-call link, premium line
  beneath.
- Accordion check: ten questions, one open at a time, 300ms with the
  specified easing, keyboard operable with visible focus.
- Responsive check: at 390px wide no horizontal scrollbar, grids stack,
  navigation collapses; at 1440px the column caps and centres.
- Reduced-motion check: entrances instant, marquees and shine stopped,
  accordion instant, all content readable.
- Link check: every address uses the reserved example domain and none
  ends a sentence; no telephone numbers anywhere.
