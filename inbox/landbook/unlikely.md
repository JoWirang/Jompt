---
title: Quillon
sourceUrl: https://unlikely.technology
siteType: Agency & Studio
author: agot
tags: unified commerce, dark interface, project stories, accordion services, agency
---

# Quillon

## Role

You are a senior front-end engineer and motion designer rebuilding a
single-page marketing site for Quillon, a fictional full-service partner
that builds unified commerce platforms for fashion and lifestyle brands.
You work from measured values only: every duration, easing curve, delay,
colour, and type size in this specification was taken from the served
page code, its style bundles, its script bundles, or a rendered
animation capture of the page loading and scrolling. Where a behaviour
could not be measured, the specification says "not recorded" instead of
guessing, and you must keep that honesty in the build: implement the
measured behaviour exactly, and for the unmeasured parts choose the
simplest static equivalent rather than inventing choreography. Interactive
states that exist only as style rules, such as filter bars and drawers
from other pages of the same site family, are listed in the motion table
with their measured timings so the components can be reused, but the
homepage itself contains only the sections described here.

## Goal

Build one long, dark, grid-ruled homepage that sells unified commerce:
connecting a brand's online store, physical shops, warehouse, and
customer records into one system. The page opens with an award banner
and a fixed header, then a hero that pairs the headline with a rotating
set of client project stories, each with a progress indicator. Below the
hero come three service pillars, a collaboration section with an
accordion, client testimonials with a fifty-plus counter, a closing call
to action, and a dense footer that doubles as a sitemap of work,
integrations, services, topics, channels, systems, and technology. The
visual character is near-black surfaces, hairline grid rules, small
uppercase mono labels, restrained white type, grey secondary text, and
one burnt-orange accent. Motion is fast and functional: hovers answer in
sixty to three hundred milliseconds, project stories cross-fade, a
progress bar fills linearly, and an accordion opens with an ease-out
height change.

## Rules

- Every brand, person, client, place, and sentence on the page is
  fictional, exactly as written in this specification. Do not substitute
  real names, real client logos, or real copy, and do not name any real
  commerce platform; the platform is always described generically as a
  hosted storefront platform.
- All media are labelled placeholder boxes: a flat panel with a small
  caption naming what belongs there, for example "Project media — knitwear
  campaign". Never use photographs of people.
- Amounts and counts that read like money or statistics are spelled out
  in words where they appear in prose, for example "fifty-plus clients
  over the years". No currency symbols or currency codes anywhere.
- The only email address is hello@quillon.example and it always sits
  mid-sentence, never at the end of a sentence. No telephone numbers.
- Corners are small and consistent: 5px radius on buttons and cards,
  6px on their hover outline layer, 8px on inputs, filter bars, and
  select fields, 3px on tags and checkboxes. Nothing is pill-shaped
  except circular icon buttons.
- Motion values come from the motion table in section 8A. Do not round
  them, do not replace measured easing keywords with generic ones, and
  do not add entrance animation to elements the table leaves static.
- Respect prefers-reduced-motion: with reduced motion requested, the
  story progress bar stops auto-advancing, cross-fades become instant
  swaps, the pulsing caption dot holds still, and the spinner does not
  rotate.
- The page must remain readable with JavaScript disabled: the first
  project story, all pillar copy, accordion bodies, and testimonials
  must be present in the markup, not injected only by script.

# Replica Specification

## §1 Palette and type

Measured palette, as exact hex values:

- Page background: #0e0e0e.
- Deepest panel and card background: #0a0a0a.
- Raised panel gradient start: #161616, grading to #0e0e0e.
- Hairline grid rules, borders, and dividers: #262628. This is the most
  used colour on the page; the grid-ruled look depends on it.
- Stronger border and underline colour: #3c3c3f.
- Primary text: #ffffff.
- Secondary text, labels, and inactive items: #92939e.
- Soft light text on panels: #c8c9d1.
- Light placeholder fill behind media: #edeef0.
- Near-white panel tint: #f9f9f9.
- Burnt-orange accent for the spinner arc, active markers, and rare
  highlights: #f05513, with a lighter variant #fa6727.
- Tag and chip background: #1a1a1b.
- Translucent scrims over project media: #0a0a0a52 at rest deepening to
  #0a0a0acc on hover, and a 2px progress track in #fefefe3d with a
  #ffffff fill.

There is one accent colour only. Orange never fills a button or a
section background; it marks small active elements. Everything else is
black, grey, and white, with hairlines doing the structural work.

Typography uses two families. Headings and body use a neutral grotesque
sans, free alternative Inter or Archivo at weights 400 and 500. Labels,
captions, tags, and meta text use a monospace, free alternative IBM
Plex Mono, usually uppercase at small sizes. Measured
sizes:

- Hero headline: 46px on desktop, 36px at a 390px mobile viewport,
  line-height near 1.05, weight 500.
- Section headings: 38px, 36px, and 30px.
- Pillar and accordion titles: 28px, 26px, and 22px.
- Lead paragraphs: 22px and 18px, line-height 1.4.
- Body copy: 16px and 14px, line-height 1.45.
- Mono labels and captions: 12px, 11px, and 10px, uppercase, with the
  smallest used for footer column headings and tags.
- Buttons: 14px with 8px by 12px padding and a small dot or arrow icon.

Layout is a twenty-eight-column grid capped at 1980px wide, centred,
with hairline rules drawn between columns and rows so sections read as
cells in a technical drawing. Gaps between cells are expressed as one
twenty-eighth of the capped viewport width. Content padding inside
cells is typically 16px to 24px. The footer reuses the same grid with
many narrow columns.

## §2 Award banner and header

At the very top sits a slim award banner in 12px mono type: "Quillon
won Best Storefront Design with Maison Verre at the Commerce Build
Awards" followed by the year spelled in digits as a date, which is
allowed. The banner is static; no marquee or rotation was measured, so
it must not move. Below it, the fixed header holds the wordmark
"Quillon" on the left, primary navigation in the centre — Clients,
Services, Solutions, Integrations, Partners, Company — and a "Contact
us" button on the right. The button is the primary style: white text on
a dark raised surface, 5px radius, 8px by 12px padding, a small dot icon
whose background transitions over 100ms ease-out, and a hover outline
layer inset by -1px with 6px radius whose opacity transitions over
100ms ease-out. Nav links transition colour over 150ms ease-out.
Dropdown menus exist for the navigation groups in the wider site; their
open timing on the homepage was not recorded, so menus appear instantly
on hover or focus with no fade, and keyboard focus must open them too.
On mobile the navigation collapses behind a menu button; the opened
panel timing was not recorded, so it appears instantly and lists the
same six groups plus Contact us.

## §3 Hero and rotating project stories

The hero pairs the headline block with a project-story stage. The H1
reads "Full-service partner for building unified commerce" in 46px
type, with a supporting line naming the systems that get connected:
enterprise resource planning, order management, product information,
customer records, and point of sale, written out in words at first use
and as the acronyms ERP, OMS, PIM, CRM, and POS afterwards. The story
stage cycles through client projects. Each story shows a large media
placeholder panel, the client name, a "Case study" or "Visit" link, a
"New" tag on recent work, and for the first story the caption "See a
preview of the project". The ten stories, in order, are: "Maison Verre", "Atelier Renard", "Galerie Nova", "Maison Castel",
"Nuit Home", "Clair Beauty", "Sable Bags", "Petit Toys", "Nina
Moreau", "Jules Optics", and "Paul Marchand". Above the stage, a stepper shows one segment per story: a
2px track in #fefefe3d with a white fill that animates width from zero
percent to one hundred percent. The first story's fill runs 4000ms
linear, which the rendered capture confirmed as the single animation
event on load; subsequent stories use an 8000ms linear fill. When a
fill completes, the stage advances to the next story. Story media
cross-fades with the measured slide fade: opacity 0 to 1 over 350ms
ease-out on entry and 1 to 0 over 350ms ease-out on exit. Tapping the
left or right edge zones of the stage moves to the previous or next
story; the tap zones are invisible halves of the stage. A mini
navigation of story names appears over the stage on hover, fading in
over 150ms ease-out, and the whole stage container fades in over 100ms
ease-out when it first mounts. Hovering a story deepens its scrim from
#0a0a0a52 to #0a0a0acc over 250ms ease-out, and a project-card variant
used lower on the page transitions its background over 300ms with
details and button container swapping opacity and translateY over
300ms. The carousel engine measured in the bundle is a drag-capable
slider with a drag threshold of ten pixels, one slide scrolled at a
time, no looping, and a scroll duration parameter of twenty-five; build
it with a free slider library or native scroll snapping that honours
the ten-pixel drag threshold and the progress timings above.

## §4 Statement and three pillars

Under the hero, a statement block reads "Omnichannel, international and
global, the brief is clear." in 36px type, followed by "We design,
build and deploy hosted storefront sales channels where your customers
are." and the trio label "Build, Run, Improve". Three pillar cells
follow in the grid, each with a mono caption, a 28px title, body copy,
and a "Learn more" link. The pillars are: "Unified Commerce" with body
"We connect all your channels, systems, and customer journeys into one
seamless architecture. From web to store, OMS to CRM, everything works
together to deliver one experience."; "Online Commerce" with body "We
build online stores that do more than sell. From discovery to checkout,
every interaction is connected to your ERP, OMS, PIM, CRM, and POS,
ensuring consistency across every channel and system."; and "Retail
Commerce" with body "We unify physical stores with your digital
ecosystem. From POS to fulfillment, everything works together across
digital and in-store touchpoints." Each mono caption carries a small
coloured dot that pulses while in view: scale keyframes 1, 1, 0.3, 1.4,
1 with opacity keyframes 1, 1, 0, 0, 1, over 600ms ease-out, repeating
forever with a 2000ms initial delay and a 2000ms repeat delay. Pillar
cells are separated by #262628 hairlines, and their background lifts on
hover through an overlay whose opacity transitions over 200ms
ease-in-out. "Learn more" links use an underlined inline call to action
whose underline colour transitions over 200ms ease-in-out.

## §5 Collaboration accordion and testimonials

The collaboration section is headed "Collaboration, from draft to go
live" with the side label "In it for the long-run". It contains an
accordion with two large panels. The first panel head reads
"Replatforming" with the kicker "Build"; its body reads "We plan and
build your commerce architecture step by step: drafting
specifications, conducting user testing, and guiding you through to
launch. By working closely with you at every stage, we ensure your
project meets your requirements and timeline." followed by a "Learn
more" link. The second panel head reads "Maintenance and support" with
the kicker "Run"; its body reads "After launch, we maintain your global
commerce architecture, online and retail, to ensure reliable
performance and long-term stability. As your business evolves, we
introduce new features and enhancements, keeping your solution aligned
with changing goals and ready for future growth." followed by a "Learn
more" link. Panel heads transition colour over 150ms ease-out, and the
open-close height animation measured for this accordion is 300ms
ease-out; a second accordion component in the same bundle defaults to
700ms with cubic-bezier(0.85, 0, 0.15, 1), which is recorded in the
table but must not replace the 300ms homepage value. Only one panel is
open at a time, the first starts open, and the head buttons expose
expanded state to assistive technology with open and close labels that
include the panel title. The testimonials section is headed "Their
words" with the counter block "Clients over years" and the figure
"fifty-plus" spelled in words in the replica prose, displayed as a
large numeral-free stat. Two quotes follow: "Definitely the best agency
I have had the pleasure to work with. They set the bar quite high for
the next people I will be collaborating with." attributed to "Elena Vidal, Product Manager at Maison
Castel"; and "We migrated our site to the hosted storefront platform
in no time. Quillon was key in making this happen smoothly." attributed
to "Camille Fournier, E-commerce Director at Maison Verre". A "Discover our projects" link closes the
section.

## §6 Closing call to action and footer sitemap

The closing block reads "Commerce does not have to be a pain, we can
make it simple." in 38px type with a "Get in touch" primary button
using the same 100ms ease-out hover system as the header button, and
one sentence giving the direct address mid-sentence: "Prefer email?
Write to hello@quillon.example and tell us about your channels." The
footer is a dense sitemap on the twenty-eight-column grid with mono
column headings and 14px links in #92939e brightening to #ffffff over
100ms ease-in-out. Columns are: Work with "All projects"; Integrations
with "Storefront integration", "ERP integration", "POS integration",
"Platform migration", "Legacy platform migration", "Custom platform
migration", and two further migration entries named generically;
Services with "Consulting", "Build", "Run"; Topic with "Unified
commerce", "International", "Customers", "Insights", "Sales channels";
Channel with "Online", "Retail", "Wholesale", "Business to business";
System with "ERP", "PIM", "OMS", "Middleware"; Technology with
"Hosted storefront", "Storefront template", "Headless storefront",
"Core model", "Back-end and integrations"; Design with "Concept and
UX", "Art direction and UI"; and "Post-launch support". A company
column lists "About us", "Process", "Team", "Careers", "Contact",
"Privacy policy", and "Legal notice". The address block names a
fictional headquarters: "Porto Alba — headquarters, four Paradis Lane",
with the street number spelled as a word. Social links read "Follow
us", "Professional network", and "Microblog". A playful line reads "Ask AI why you
should work with us." A language switch offers "English" and
"Français". The legal line reads "© Quillon Technology" with the year
as a date. Footer taxonomy links carry a small 4px square marker whose
background transitions over 100ms ease-in-out, and breadcrumb-style
links elsewhere transition colour over 150ms ease-out.

## §8A Motion Table

Every row names its evidence: CDP rendered means the animation was
recorded running in the browser capture; JS literal means the value was
read from the served script bundle; CSS measured means the value was
read from served style rules; not recorded means no timing could be
measured and the build must stay static or instant. The free
alternative column gives a no-cost implementation for each row, and the
reduced-motion column states the fallback. Scroll behaviour is simple:
the caption dot pulses while in view, stories auto-advance on their
progress timers regardless of scroll position once mounted, and no
parallax, pinning, or scroll-jacking was measured anywhere. No
prefers-reduced-motion block exists in the served styles, so the
fallbacks below are an accessibility requirement added by this
specification and must still be implemented.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Evidence | Library and free alternative | Reduced motion |
|---|---|---|---|---|---|---|---|---|
| 1 | Mount, then timer | First story progress fill, width | 0 percent to 100 percent | 4000ms, delay 0 | linear | CDP rendered | CSS keyframes width; free: same keyframes | No auto-advance, fill static |
| 2 | Timer | Later story progress fills, width | 0 percent to 100 percent | 8000ms, delay 0 | linear | CSS measured | CSS keyframes width; free: same keyframes | No auto-advance |
| 3 | Story change | Story media cross-fade, opacity | 0 to 1 entry, 1 to 0 exit | 350ms, delay 0 | ease-out | JS literal | Motion animate presence; free: CSS opacity transition | Instant swap |
| 4 | Mount | Story stage container, opacity | 0 to 1 | 100ms, delay 0 | ease-out | CSS measured | CSS transition | Instant |
| 5 | Hover | Story mini navigation, opacity | 0 to 1 | 150ms, delay 0 | ease-out | CSS measured | CSS transition | Instant |
| 6 | Hover | Story scrim, background colour | #0a0a0a52 to #0a0a0acc | 250ms, delay 0 | ease-out | CSS measured | CSS transition | Instant |
| 7 | Hover | Project card background and overlay | #0a0a0a surface, overlay opacity 0 to 1 | 300ms background, 200ms overlay | ease; overlay ease-in-out | CSS measured | CSS transition | Instant |
| 8 | Hover | Project card details and button container, opacity and translateY | details visible to hidden, button hidden to visible | 300ms, delay 0 | ease | CSS measured | CSS transition | Instant swap |
| 9 | In view | Caption dot pulse, scale and opacity | scale 1, 1, 0.3, 1.4, 1 and opacity 1, 1, 0, 0, 1 | 600ms, delay 2000ms, repeat delay 2000ms, infinite | ease-out | JS literal | Motion whileInView; free: CSS keyframes with delay | Dot holds still |
| 10 | Click | Homepage accordion panel height | closed to open | 300ms, delay 0 | ease-out | JS literal | Motion height animation; free: CSS grid-template-rows transition | Instant open |
| 11 | Click | Secondary accordion component height | closed to open | 700ms, delay 0 | cubic-bezier(0.85, 0, 0.15, 1) | JS literal | Motion height animation; free: CSS grid-template-rows transition | Instant open |
| 12 | Hover | Primary button dot and outline layer | dot background shift, outline opacity 0 to 1 | 100ms, delay 0 | ease-out | CSS measured | CSS transition | Instant |
| 13 | Hover | Buttons and tags, colour and background | #92939e to #ffffff, tag fill shift | 100ms to 150ms, delay 0 | ease-out and ease-in-out variants | CSS measured | CSS transition | Instant |
| 14 | Hover | Nav, breadcrumb, and panel-head links, colour | #92939e to #ffffff | 150ms, delay 0 | ease-out | CSS measured | CSS transition | Instant |
| 15 | Hover | Footer and taxonomy links with square marker | colour and marker background shift | 100ms, delay 0 | ease-in-out | CSS measured | CSS transition | Instant |
| 16 | Hover | Inline underlined call to action | underline colour #262628 to #ffffff | 200ms, delay 0 | ease-in-out | CSS measured | CSS transition | Instant |
| 17 | Hover | Pillar cell overlay, opacity | 0 to 1 | 200ms, delay 0 | ease-in-out | CSS measured | CSS transition | Instant |
| 18 | Focus and hover | Inputs, select, filter bar, checkbox borders | #262628 to lighter border, checkbox fill shift | 200ms borders, 60ms checkbox colour and background, 150ms select border | ease-in-out; checkbox ease-out | CSS measured | CSS transition | Instant |
| 19 | Loading | Spinner arc rotation | rotate 0deg to 360deg | 1000ms, infinite | linear by keyframe default, timing not stated in shorthand | CSS measured | CSS keyframes; free: same keyframes | No rotation |
| 20 | Mount | Toast and dialog entrances from shared components | opacity 0 to 1, scale 0.9 rotateX -30deg to scale 1 rotateX 0 | 200ms fade, 250ms slide variants translateX 200px to 0 | ease-out; slide ease | CSS measured | CSS keyframes; free: same keyframes | Instant appearance |
| 21 | Drag | Story slider drag and snap | drag threshold ten pixels, one slide at a time, no loop | scroll duration parameter twenty-five, unit as configured in the slider | slider default | JS literal | Embla-style slider; free: native scroll snapping | Buttons and tap zones only |
| 22 | Click | Header dropdown menus and mobile menu | hidden to shown | not recorded, build instant | not recorded | not recorded | Plain CSS and focus handling | Instant |
| 23 | Submit | Contact form success toast | hidden to shown, auto-dismiss | toast lifetime 4000ms measured in bundle, entrance not recorded | not recorded | JS literal | Toast library; free: timed DOM banner | Static confirmation text |

Two measured details must not be lost. First, the sixty-millisecond
checkbox and filter-item transitions are real measured values, faster
than every other hover on the page; do not normalise them to 100ms.
Second, the drawer and overlay keyframes in the shared bundle run
500ms with cubic-bezier(0.32, 0.72, 0, 1); they belong to a drawer
component that does not appear on the homepage, so they are recorded
here for component reuse and must not be attached to the mobile menu,
whose timing is honestly not recorded.

## Responsive

Measured breakpoints switch at 390px, 570px, 640px, 768px, 930px,
1020px, 1140px, 1280px, and 1440px, with the main layout change at
768px: below it the twenty-eight-column grid collapses to stacked
cells, the story stepper takes full width instead of thirty-five
percent, and pillar cells stack vertically. In the rendered capture at
a 390px by 844px mobile viewport, the H1 measured 36px, the page width
matched the viewport exactly with no horizontal overflow, and the full
page height measured 7372px, which tells you the mobile page is long
and single-column rather than compressed. Between 768px and 1279px the
pillars form a row of three at reduced padding and the footer columns
wrap into two rows. At 1280px and above the full grid composition
applies, and the 1980px cap keeps hairlines and line lengths
controlled on very wide screens. Hover-only affordances, the story mini
navigation and card button containers, must have touch equivalents:
tap zones already advance stories, and card links remain tappable
without hover. Touch targets for nav, accordion heads, and story
controls must be at least 44px tall on mobile. The award banner text
may wrap to two lines on narrow screens but must not scroll or rotate.

## What does not exist

There is no pricing section, no rate card, and no package comparison on
the homepage. There is no blog feed, no newsletter form, no search box,
no cart, no checkout, and no login. There is no client logo wall of
image logos; clients appear as named project stories and footer text.
There is no light theme and no theme toggle. There is no video hero,
no background video, and no canvas or WebGL scene; the hero motion is
the story rotation and its progress fills only. There are no star
ratings, no review scores, and no partner badge images. The filter
bar, checkbox filters, select fields, drawer, and toast components
measured in the shared bundles belong to other pages and must not be
added to the homepage. Anything not listed in this specification
should be left out rather than added for decoration.

## Build

Build a single self-contained page with semantic landmarks: banner,
header, main, one H1, section headings in order, accordion buttons with
expanded state, and footer. Use CSS custom properties for the palette
values and the twenty-eight-column grid with hairline rules drawn by
borders, not by background images. Implement the story rotation with a
timer matched to the progress fill durations, 4000ms for the first
story and 8000ms afterwards, pausing on hover, on focus within the
stage, and when the tab is hidden; tap zones and keyboard arrows move
between stories and restart the fill. Cross-fades run 350ms ease-out
with the outgoing and incoming media overlapping. The accordion
animates height over 300ms ease-out with one panel open at a time. The
caption dot pulse uses the measured keyframe values with its 2000ms
delay and repeat delay. Placeholder media panels carry visible captions
and accessible labels. Keep the whole page free of external requests:
no webfont downloads, no image files, no analytics, no third-party
scripts, and no real platform names anywhere in copy or code comments.

## Verify

Check the finished page against this list. The award banner, header
navigation, and contact button are present, and button hovers answer in
100ms ease-out. The hero H1, supporting systems line, and eleven
project stories rotate with a 4000ms first progress fill and 8000ms
fills afterwards, cross-fading over 350ms ease-out, with working tap
zones. The statement block, three pillars with pulsing caption dots,
and 200ms pillar overlay hovers are present. The accordion opens over
300ms ease-out with one panel at a time, and the 700ms secondary
accordion value is not used on the homepage. Testimonials, the
fifty-plus counter in words, the closing call to action, and the full
footer sitemap are present, with the email address mid-sentence.
Palette hex values match section 1 exactly, radii are 5px, 6px, 8px,
and 3px in their specified places, and orange appears only as a small
accent. At 390px wide the H1 is 36px, there is no horizontal overflow,
and the layout is single-column. With reduced motion enabled, stories
do not auto-advance, the dot holds still, and all swaps are instant.
Finally, search the page text: no real brand, person, client, platform,
or place names, no currency symbols or codes, no telephone numbers, and
no photographs of people.
