---
title: Northhaven Estates — Homes Built With Intention
sourceUrl: https://alre.com
siteType: Landing Page
author: tole
tags: real estate, property development, residential, portfolio, corporate
---

# Northhaven Estates — Homes Built With Intention

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page corporate homepage for a fictional full-service property company.
Work only from this specification: every brand, person, place, project,
number and sentence below is invented for the replica and must be used as
written. Do not import real company names, real project names, real
addresses or real photography from anywhere else.

## Goal

Produce one long, calm, editorial homepage for "Northhaven Estates", a
fictional developer that acquires, builds and manages residential and
mixed-use neighbourhoods. The page should feel like a printed annual report
that learned to move: generous white space, hairline rules, large light-weight
headlines, rounded photographic panels, a twelve-column grid on desktop, and
slow clip-path and opacity reveals as each section scrolls into view. A
visitor should understand, in order: who the company is, its scale in four
numbers, how it works, its four capabilities, its signature residential
collection, its portfolio, three redevelopment case studies, recent news, and
how to start a partnership conversation.

## Rules

- One page only. Navigation items are in-page anchors or inert links; do not
  build sub-pages, a blog, a property search, floor-plan pages or a resident
  portal.
- All media are labelled placeholder boxes: a soft grey-blue panel with a
  centred caption such as "Placeholder — aerial view of a brick residential
  block at dusk". Never hot-link stock photography and never leave an empty
  broken-image frame.
- Links use fictional addresses on the `.example` domain only, for example
  `hello@northhaven.example` and `https://northhaven.example/portfolio`.
  Never use a real domain.
- No cookie banner, consent bar, marketing pop-up, chat widget, newsletter
  modal or age gate of any kind. The only overlay allowed is the deliberate
  partnership panel described below, opened by its button.
- Motion is evidence-based: use exactly the durations in the motion table.
  Where the table says "not recorded", keep the element static or use a plain
  instant state change rather than inventing a duration.
- Respect `prefers-reduced-motion`: disable the marquee, the scroll-scrubbed
  hero shrink and all clip-path reveals, showing final states immediately.
- Keep text selectable, keep focus outlines visible, and make every button
  and carousel control reachable and operable by keyboard.

# Replica Specification

## §1 Palette and type

Measured palette, six colours only:

- Paper white `#FFFFFF` — page background and text on dark panels.
- Ink `#1B1B1B` — primary text, dark panels, carousel buttons.
- Warm bone `#F7F6F3` — text and fills on the slate footer and overlay panel.
- Mid grey `#5E5E5E` — secondary body copy, captions, muted labels.
- Deep slate `#2F3A44` — primary buttons, footer background, overlay panel.
- Steel blue `#5B83A1` — restrained accent, used sparingly for the loading
  veil and small highlights; it is not a headline colour.

Hairlines and borders are a 20%-opacity mix of the current text colour, so
they read as soft grey on white and soft bone on slate. Corner radii are
generous and consistent: large panels around 40 units, cards and images
around 20–25 units, small buttons nearly square at about 4 units, and pills
fully rounded.

Typography is a single light grotesque sans-serif family throughout — a
neutral, Swiss-flavoured sans with even stroke weight, used at weight 300 for
body copy and weight 400 for headlines and card titles. Body text sits at a
small reading size with 1.25 line-height and a whisper of positive letter
spacing. Headlines tighten to roughly 0.95–1.15 line-height with slight
negative tracking. The scale steps up through small captions, body, card
titles, section titles and one very large display size reserved for the
marquee line; the hero headline is large but not the largest thing on the
page. Numbers in the statistics row are set at display-adjacent size so the
four figures read as a rhythm across the grid. Buttons are small, uppercase-
feeling labels in the same family, never a second display face. There is no
serif anywhere.

Layout: a twelve-column grid with roughly 30-unit gutters and wide side
margins on desktop, collapsing to a single column below the tablet breakpoint
(around 1024 px). Sections are separated by hairline rules and large vertical
breathing room rather than by coloured bands, except for the dark hero, one
dark marquee band and the slate footer.

## Header and navigation

A sticky header sits over the top of the page. On the left, a compact
wordmark reading "NORTHHAVEN" in spaced capitals. Centre or right, a short
horizontal nav: Home, Company, Capabilities, Portfolio, Contact. At the far
right a "Menu" control. Over the dark hero the header text is paper white;
once scrolled onto light sections it becomes ink. Nav links carry an
underline that grows from the left on hover (see motion table). The header
itself slides up slightly out of the way as the page scrolls, using the
measured short transition. Activating "Menu" or "Contact" opens the
partnership overlay described near the end of this specification; on narrow
screens the inline nav disappears and only the wordmark and Menu remain.

## Hero

The first viewport is a full-bleed, rounded-corner photographic panel
(placeholder: "Placeholder — new brick-and-glass residential buildings around
a tree-lined plaza, early evening") with a dark ink wash so white text stays
legible. Bottom-left, in large light type over two lines:

"Guided by Vision.
Grounded in Quality."

Beneath it, a short paragraph in white: "Northhaven Estates is a full-service
property company dedicated to lifting neighbourhoods and bringing
transformative developments to life." As the visitor begins to scroll, the
hero panel shrinks and settles into a smaller rounded frame within the next
section while the headline text fades away quickly; the panel's inner image
brightens as it lands. This is a scroll-scrubbed effect tied to the first
viewport of scrolling, not a timed animation. Keep the headline readable
until the fade begins and never trap the scroll.

## Introduction and statistics

Immediately below the hero, a two-column editorial introduction. Left, a
medium headline: "Always at the edge of modern construction, Northhaven
builds communities that reshape neighbourhoods." Right, two short paragraphs
explaining that the company provides service from first planning sketch to
long-term property management, and that its signature residential collection,
Harborline, offers "life in the centre of it all" with a strong, sustainable
spirit. A rounded placeholder image (street-level retail beneath apartments)
sits within this block and fades in on scroll.

Below, a statistics row of four figures separated by hairlines, each with a
small grey label above a large number: "Years in business — 18+", "Homes
developed — 2,400+", "In property investment — $310M+", "Property
transactions — 64+". The row fades in as a whole when it enters the viewport.

## Approach

A section headed "Property With a Human-First Approach". Two side-by-side
text columns with hairline dividers: "Strategic Planning." — vertically
integrated operations take each site from identification to stabilisation
with an owner's standard of care; and "In-House Expertise." — a full range
of services shaped by experience and a hands-on approach, delivering
thoughtful, lasting projects. Each column is revealed by a left-to-right
clip-path wipe as the section becomes visible, text fading in after the
wipe. Keep the copy short; the whitespace does the persuading.

## Capabilities

A section headed "Capabilities" with four large rows or columns — Investment,
Development, Construction, Management — each with a big title, one or two
sentences of copy, and a rounded placeholder image:

- Investment: "We find opportunity where others see complexity, moving
  quickly in supply-constrained markets with the in-house expertise to
  evaluate, structure and close."
- Development: "From entitlements to delivery, we lead every project
  hands-on, navigating complex approvals and building communities that set a
  new standard for their markets."
- Construction: "A senior construction lead on every project. Full-time,
  on-site oversight from predevelopment through turnover. No gaps in
  accountability, ever."
- Management: "We manage every asset we build, remaining accountable for the
  resident experience and long-term performance long after construction
  closes."

On desktop, hovering or focusing a capability for a brief moment (a short
measured delay) expands it to emphasise its image while its siblings recede;
clicking does the same immediately. Images reveal with clip-path wipes from
alternating sides, and the text block slides in from the right while fading.

## The Harborline collection

A section headed "The Harborline Collection" describing the fictional
signature residential brand: a growing family of design-forward communities
in well-connected transit neighbourhoods, each shaped by its location and
backed by the company's full in-house platform — thoughtfully designed,
expertly built, managed with an owner's accountability. Pair the text with
two offset rounded placeholder images (a residents' lounge; a landscaped
courtyard) that slide in from opposite sides on scroll while the copy fades
in. A pill-shaped label on one image reads "Now leasing".

## Portfolio

A section headed "Our Portfolio": a three-column grid of seven project cards,
each a rounded placeholder image with a title beneath — Harborline Millbrook,
Northhaven Headquarters, Harborline Willow Creek, Harborline Meridian Square
Phase 5, Harborline Meridian Square Phase 4, Harborline Ironworks, Harborline
Meridian Square Phase 1. Cards are quiet: no prices, no badges, no hover zoom
beyond a gentle underline on the title. The grid stacks to one column on
mobile.

## Redevelopment case studies

A carousel section headed "Redevelopment Case Study" showing one study at a
time with round previous/next arrow buttons (ink circles, bone arrows,
inverting on hover). Three fictional studies:

1. "Harborline Meridian Square, Millbrook" — a six-phase mixed-use
   redevelopment in a fictional downtown: 460 homes and 15,000 square feet
   of retail delivered through a public-private partnership, turning an
   underused corridor into a pedestrian-friendly hub. Link: "Read Study".
2. "Harborline Willow Creek, Fairhaven" — a 100-home residential community
   with ground-floor retail in a transit-connected neighbourhood ready for
   reinvestment. Link: "Read Study".
3. "Harborline Ironworks, Eastvale" — a 72-home, historically inspired
   community drawing on its district's industrial character, with modern
   amenities. Link: "Read Study".

Each slide pairs text on the left with a large rounded placeholder image on
the right carrying a small pill label with the short project name. Slides
cross-fade rather than slide, the change is effectively instant, the carousel
loops, and touch-swipe is disabled in favour of the arrow buttons. It does
not auto-advance.

## Marquee band

A dark ink band with a single enormous line of white display type scrolling
horizontally in a seamless loop: "Northhaven residential community in
context." repeated, separated by a small square dot. The loop is slow and
linear, one full cycle taking the measured long duration in the motion
table. The band pauses under reduced-motion settings and must not cause
horizontal page scroll.

## News

A section headed "News" with the standfirst "Company announcements, project
milestones and market perspectives from the Northhaven team." Three article
rows, each with a fictional source label, a headline and a "Read All" link:
"The Millbrook Gazette: Leasing opens for 85 new apartments near the station",
"Property Weekly: Northhaven debuts 100-home Fairhaven rental community",
"City Building Journal: Fifth residential phase completes at Meridian Square".
Rows are separated by hairlines and reveal with a simple fade.

## Partnership overlay

A full-screen overlay panel in deep slate with bone text, opened from the
header Menu/Contact controls and from a "Partner with Northhaven" button. It
slides/fades in over a dimmed page (durations in the motion table) and
contains: the headline "Let's Build With Intention", one sentence inviting
partners who share a long-term view — municipalities, lenders, investors and
consultants — a short form (first name, last name, email, message) with
underline-style fields, a bone submit button, and a close control. On submit,
replace the form with "Thank you! One of our managers will contact you soon."
The overlay also repeats the nav (Home, Company, Capabilities, Portfolio),
social links (Instagram, LinkedIn) and a fictional phone number,
555-014-2900. Closing returns focus to the control that opened it. This
overlay is a deliberate, user-opened panel — never show it automatically.

## Footer

A deep-slate rounded footer panel with bone text. Top area: a short company
summary ("Northhaven Estates is a full-service property company based in
Millbrook. Founded by Elena Marlowe, it focuses on acquiring, developing,
building and managing residential, mixed-use and commercial property where
opportunity and community need align."), the fictional address "120 Chestnut
Row, 3rd Floor, Millbrook", and `hello@northhaven.example`. Middle: nav
columns (Home, Company, Capabilities, Portfolio), social links (Instagram,
LinkedIn) and the phone number 555-014-2900, all with the growing-underline
hover. Bottom row: "© 2026 Northhaven Estates. All rights reserved.",
"Privacy Policy", and a small credit line. A bordered call-out box inside the
footer repeats the partnership invitation with its button.

## §8A Motion Table

Durations below are measured from a rendered CDP animation capture
(desktop 1440 × 900 and mobile 390 × 844); easing is "ease" unless stated.
Anything not observed in that capture is "not recorded" and must not be
given an invented duration.

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Page load | Loading veil | Opacity, clip-path and visibility transition away after content loads | 1000 ms |
| Page load | Hero text block | Opacity and colour settle in | 500 ms, delays 500 ms / 1000 ms |
| Scroll (first viewport) | Hero panel | Shrinks from full-bleed into a smaller rounded frame, scroll-scrubbed | not recorded |
| Scroll (start) | Hero headline text | Fades to transparent | not recorded |
| Scroll into view | Section blocks | Opacity fade-in | 1000 ms, 1500 ms or 2000 ms depending on block |
| Scroll into view | Approach columns, capability and collection images | Clip-path wipe reveal | 1000–1500 ms, delays 0 ms / 500 ms / 1000 ms |
| Scroll into view | Capability and collection text/media | Transform slide-in, some paired with opacity | 1000–1500 ms |
| Hover | Portfolio / news card media | Transform shift inside the card frame | 250 ms |
| Hover / focus | Nav and footer links | Underline grows left-to-right (background-size) | 250 ms |
| Hover / focus | Button text | Background-size sweep | 250 ms |
| Hover | Carousel arrow buttons | Colours invert | not recorded |
| Hover (sustained) | Capability item | Expands after a short hover delay | not recorded |
| Click | Capability item | Expands immediately, siblings recede | not recorded |
| Click | Menu / Contact / Partner button | Partnership overlay opens over dimmed page | not recorded |
| Click | Overlay close | Overlay closes | not recorded |
| Automatic | Case-study / image carousel | Cross-fade to previous/next slide, looping | 1 ms fade (effectively instant), delays 0 ms / 1000 ms; advance interval not recorded |
| Continuous | Marquee line | Seamless horizontal loop, linear | not recorded |
| Scroll | Sticky header | Slides up out of the way | not recorded |
| Any | Form field focus | Underline colour change | not recorded |

## Responsive

Desktop (around 1440 × 900): twelve-column grid, wide margins, inline nav,
three-column portfolio grid, side-by-side case-study layout. Below roughly
1024 px the grid collapses to a single column: inline nav is replaced by the
Menu control, capability and portfolio items stack, case-study text sits
above its image, the marquee type shrinks, and the footer becomes one column
with tighter padding. The hero remains full-height with the headline anchored
bottom-left. Verify at a narrow phone width (around 390 × 844) that nothing
overlaps, the statistics stack cleanly, and the overlay form is fully usable
with one thumb. Any viewport behaviour beyond these two sizes is a sensible
interpolation, not a measured fact.

## What does not exist

No cookie or consent banner. No auto-opening pop-up, chat bubble or
newsletter modal. No property search, filters, floor plans, pricing tables or
availability checker. No resident login, investor portal or careers board. No
blog article pages — news rows are headlines with inert links. No map. No
video. No second typeface, no serif, no bright accent colour beyond the
restrained steel blue. No real brand names, real project names, real places,
real people or real contact details anywhere on the page.

## Build

Build a single static page with semantic regions (header, main, section,
footer), the twelve-column grid, and placeholder media panels with captions.
Implement scroll reveals with an intersection observer that adds a visible
state once per section (never re-hiding on scroll up), the hero shrink with a
scroll-linked transform, the capability expansion on hover-delay and click,
the looping cross-fade case-study carousel with arrow buttons only, the
auto-advancing cross-fade image strip, the linear marquee, and the
partnership overlay with focus management and a thank-you state. Keep all
copy exactly as specified, all links on `.example`, and all durations exactly
as tabled.

## Verify

Check: hero headline and paragraph legible over the placeholder at both
viewports; statistics read 18+, 2,400+, $310M+, 64+; four capabilities expand
on hover and click; case-study carousel loops with arrows and does not
auto-advance; marquee loops seamlessly without horizontal scroll; overlay
opens only from its controls, submits to the thank-you message, and closes
returning focus; no cookie banner or auto pop-up appears; every link and
email uses `.example`; reduced-motion disables marquee, hero scrub and clip
reveals; keyboard focus is visible throughout; and no real-world brand,
project, place or person is named anywhere.
