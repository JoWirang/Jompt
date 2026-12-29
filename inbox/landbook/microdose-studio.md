---
title: Northlight Atelier — Design and Development Partner
sourceUrl: https://microdose.studio
siteType: Agency
author: tole
tags: agency, portfolio, pricing, carousel, dark-footer
---

# Northlight Atelier — Design and Development Partner

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page agency homepage as a faithful, self-contained replica. Work from
this specification only. Every brand name, person, client, price, and sentence
below is fictional placeholder copy written for the replica; keep the structure,
rhythm, and measured visual values, and do not substitute real-world identities.

## Goal

Produce one long, light, editorial homepage for a small design-and-development
practice that sells senior product work to founders. The page must feel calm and
precise at rest — white ground, near-black ink, one saturated blue reserved for
action — and quietly theatrical in motion: a morphing hero, a draggable work
carousel, depth-collaged project planes, tabbed pricing, and a dark closing
footer. A visitor should understand the offer in the first screen, browse proof
in the middle, compare two ways of working near the end, and finish on a single
confident invitation to talk.

## Rules

- Build one homepage only. Navigation items are in-page anchors or inert
  placeholder links; do not invent extra routes, dashboards, or forms.
- Use only the seven measured hex values in §1 for flat colour. Tints, hairlines,
  and shadows are opacity variants of those colours, never new hues.
- Describe type by character, not by typeface name: a neutral grotesque sans for
  almost everything, an italic serif used sparingly for small numerals and
  accents.
- Media are labelled placeholder boxes with a short caption of what the image
  would show. No external image, video, font, or icon URLs.
- Contact links use a `.example` address only, for example
  `hello@northlight.example`. Never use a real domain.
- Never build a consent banner, cookie notice, marketing popup, chat widget, or
  newsletter modal. None of those belong in the replica.
- Motion values come only from the measured table in §8A. Where the table says
  "not recorded", leave the behaviour simple and do not invent a duration.
- Respect reduced-motion preferences: with that setting on, reveals become
  instant, carousels stop auto-advancing, and smooth scrolling is disabled.
- Keep every interactive element keyboard reachable with a visible focus ring in
  the measured blue.

# Replica Specification

## §1 Palette and type

Measured palette — seven values, used for everything:

| Role | Value | Use |
| --- | --- | --- |
| Paper | `#ffffff` | Page ground, cards on light sections, text on dark |
| Ink | `#19171b` | Headings, body copy, primary dark surfaces |
| Deep navy | `#0c152a` | Dark section ground, deepest text accents |
| Muted grey | `#6b6c71` | Secondary copy, captions, inactive labels |
| Card wash | `#e8e8ec` | Pale card fills, placeholder media ground |
| Action blue | `#1935d9` | Primary buttons, links, focus rings, active states |
| Footer black | `#121113` | Closing footer ground |

Hairlines are ink at roughly one-tenth opacity; muted text on dark is paper at
half opacity. The primary button carries a layered inset highlight — a soft
inner glow from the top, a one-pixel inner edge in a deeper shade of the action
blue family, and a faint white top rim — so it reads as a glossy pill rather
than a flat rectangle. Card shadows are very soft and long: a tight one-pixel
contact shadow plus a diffuse drop of roughly eighty pixels at very low
opacity. Corner radii cluster at 16px for cards, 24px for large panels, 32px
for hero-scale surfaces, and a full pill (100px) for buttons, nav, and chips.

Type is a clean, slightly technical grotesque sans with tight tracking on large
headings and comfortable leading on body copy. An italic serif appears only for
small numbered labels in the navigation pill and occasional editorial accents,
always small, never for headlines. Measured sizes: body copy sits at 14–16px,
captions and labels at 12–13px, card titles around 20–24px, section headings
step through 32px, 40px, and 56px, and the hero headline reaches roughly 72px
on wide screens. Content is capped near 1530px with generous side padding —
about 195px on very wide screens, stepping down to 80px, then 24px on phones.

## Announcement bar and navigation

A slim announcement strip sits above everything: centred small text reading
"Try Northlight for a week: five working days for $1,200." with a quiet
"Read more about the trial week" link at its side. On narrow screens the strip
shortens to "Try us for a week: $1,200." Below it, the header is transparent
over the hero. At left, a two-line wordmark stacks "northlight" over ".atelier"
in bold lowercase. At centre on desktop, a floating pill navigation holds four
items — About us, Case Studies, Services, Playground — each label followed by a
tiny italic serif numeral (01–04). At right, a dark pill button reads
"Get in touch", preceded on wide screens by a small availability note,
"Accepting new projects", with a soft pulsing dot. The pill nav is hidden below
768px; there a two-line hamburger at the right opens a full-height menu panel
whose links rise in one after another. The header gains a blurred, translucent
paper background once the page scrolls, in staged steps rather than all at once.

## Hero

The hero is a tall, mostly empty white field with the headline low and left:
an eyebrow line "Your Design & Dev Partner." in muted grey, then the large
headline "We build AI-first products for startups and enterprises." set in ink
with tight leading across two or three lines. Under it, two short paragraphs:
"Northlight Atelier shapes your ideas, drives your launch, and partners with
you for the long haul." and "We bring clarity and structure to fast-moving
founders." A glossy blue pill button, "Get in touch", sits beneath. To the
right and behind the text, a labelled placeholder panel shows where an animated
product collage would morph between interface fragments — billing screens, a
calendar grid, a chat composer — drifting at different depths as the pointer
moves. The whole hero fades in from a soft blur on load. A small "Drag" hint
with a circular badge appears near the carousel below, inviting a sideways pull.

## Work carousel

Directly under the hero, a full-bleed horizontal carousel of project cards
runs edge to edge. Cards alternate between wide and narrow widths, each a
labelled placeholder image with rounded 16px corners; the strip can be dragged
sideways with pointer or touch and glides with momentum before settling. Cards
show product-interface scenes: a dark billing settings page, a climate app with
a copper dial, a tasks report with a burndown chart, an email composer, a
trading candlestick view, a timeline across two months, a nutrition gauge.
Captions are minimal or absent here — the imagery carries the proof. The strip
is clipped by the viewport on both sides so it always feels like a window onto
a longer shelf.

## About statement

A quiet text section follows. Three short paragraphs in large, readable type
alternate ink and muted grey emphasis: "We blend looks, feel, and function.
Project after project, our craft shapes tomorrow's digital landscape, for
brands who care as deeply as we do." Then: "Every piece of our design is shaped
by curiosity, discipline, and pride. Crossing borders and working with over
fifty companies worldwide." Then: "We only take on projects where we can
deliver true excellence, never compromising, never settling for half-measures.
We obsess over detail, delivering work we want to show the world." A closing
line, "Every pixel matters.", stands alone. Beneath, two founder credits sit
side by side with small round portrait placeholders: "Mara Lindqvist,
Co-founder of Northlight Atelier" and "Tomasz Vale, Co-founder of Northlight
Atelier". Paragraphs reveal on scroll with a gentle blur-to-sharp fade.

## Selected projects

A section heading, "Our selected projects.", with a small "see all" link at the
right, introduces a vertical stack of four large project entries. Each entry is
a wide placeholder image panel (16:9-ish, 24px corners) above a two-column
caption row: project title in ink at left, a one-line description and a small
muted category label at right. The four fictional entries: "Helios Diagnostics —
Designing a modern experience for a global diagnostics platform — Healthcare";
"Fern & Field — A mobile app for personalised nutrition — Healthcare";
"Summit Metrics — Unifying a global analytics platform from identity to
product — B2B Software"; "Harbour Living — A booking platform and brand system
for student housing — Real Estate". Between entries, a testimonial card breaks
the rhythm: a large quote, "Northlight works like an extension of our own team.
Creative, but just as collaborative: we give them the scope, they give it shape
and execute — and it comes back better than we imagined.", attributed to
"Daniel Reyes, Co-founder of Bluepine", with a small portrait placeholder.
Images scale very slightly on hover; titles underline or shift colour over
200ms.

## Playground invitation and depth collage

A playful interlude asks "Ready for another round?" with the line "Visit the
Playground to explore more of our recent work" and a pill button "Enter the
Playground". Behind and around the text, eight or more tilted placeholder
planes float at different depths and sizes — some wide, some portrait — forming
a collage that parallaxes against scroll, nearer planes moving faster than far
ones. A hand-drawn-style signature stroke animates across a panel here, drawn
path by path with small dots popping at stroke ends, as if signed live. This is
the most theatrical section; keep the text centred and legible above the
planes, and let the collage bleed off both edges.

## Services

The services section opens with a small "Services" label and the heading
"Capabilities that scale with your vision." Three numbered rows follow, each
with an italic serif numeral, a title, a paragraph, and a two-column checklist
with small check icons. Row 01, "Product Strategy": "We craft visionary
strategies that transform your boldest ideas into actionable, results-driven
roadmaps for digital success." Checklist: Market Research, User Personas,
Product Roadmap, Competitive Analysis, Feature Prioritization, Business
Modeling. Row 02, "Product Design": "We create visually stunning, user-centric
designs that captivate audiences and elevate your brand's digital identity."
Checklist: UI/UX Design, Design Systems, Prototyping, Brand Identity,
Interaction Design, User Testing. Row 03, "Development": "We deliver scalable,
cutting-edge development solutions that transform your outstanding concepts
into seamless digital experiences." Checklist: Frontend Development, Backend
Systems, API Integration, Performance Optimization, Quality Assurance, DevOps &
Deployment. Beside the rows, a sticky placeholder panel cross-fades between
three looping muted video placeholders — strategy, design, development —
switching the active panel as each row enters view. Rows separate with hairlines.

## Founders note

A short, warm section: heading "Two founders. Ten years. Still obsessed with
every pixel." One sentence follows — "Northlight grew from a friendship and the
belief that good work should feel good to make." — and a text link "Read our
story". A wide placeholder photograph of the two founders at a desk anchors the
section, with the soft long photo-card shadow described in §1.

## Pricing

Heading: "Choose how we work together." Two tabs switch the panel below:
"Monthly Engagement" (badged "Most popular") and "Custom Project". The monthly
panel explains "A flexible monthly engagement with capacity shaped around your
priorities. A senior team working alongside yours, month to month." and offers
two tiers side by side. Tier one, "Starter": design and front-end development,
one workstream, one weekly team update, senior designers on every engagement,
two-to-five-day turnaround, unlimited revisions, flat fixed fee paid upfront —
$4,800 USD, with a blue "Get in touch" button. Tier two, "Partner": design and
front-end development, multiple workstreams, two weekly updates, senior plus
lead designer, available five days a week, one-to-three-day turnaround,
unlimited revisions, flat fixed fee paid upfront — $7,600 USD. The custom panel
describes "A project shaped around a clear goal, whether you need a brand,
website, or product. We agree the scope, timeline, and payment model together,
using fixed price or time and materials." Its checklist: discovery workshop
included, dedicated senior design and development team, milestone payment plan,
fixed price or time and materials, custom scope and fixed deadlines, access to
all design and development services, full handover of source files, assets,
and guidelines. Price line: "Starting from $9,500 USD". Switching tabs animates
the incoming panel upward with a short stagger; price digits pop in one by one.

## Logo wall and closing call to action

A statement line — "We worked for over 50 companies in the past 10 years." —
sits above a grid of muted client wordmark placeholders arranged in columns,
roughly two dozen names rendered as simple text logos at low opacity that
brighten on hover. Then the closing call to action on white: heading "Got a
project in mind?", copy "Let's talk about your project, and how we can bring
your vision to life.", a large blue pill "Get in touch", and a reassurance
line, "25 min intro call to get to know each other. No pressure, just a chill
chat". A small "Explore AI Summary" link with five tiny circular icon
placeholders sits beneath, beside the contact address `hello@northlight.example`.

## Footer

The footer is a deep near-black panel (`#121113`) with rounded top corners.
Top row: the stacked wordmark in paper at left, the line "We bring clarity and
structure to fast-moving founders" beneath it, and columns of links at right —
socials (Dribbble, LinkedIn, Instagram as inert placeholder links), then
Insights, Get in touch, Privacy Policy. Bottom row, small muted text:
"© 2026 northlight.example. Designed by human, accelerated by AI." Links fade
to full paper on hover over 200ms. No newsletter field, no banner, nothing else.

## §8A Motion Table

Only measured values appear below. The first table was taken from the
homepage's own stylesheet and scripts; the second table lists rows observed
starting in a rendered CDP capture (desktop 1440x900 and mobile 390x844, with
scroll, hover, and non-anchor click passes). Anything not listed here is not
recorded and must not be given an invented duration. Rendered capture summary:
desktop 540 genuine started events (691 raw, including 149 cancellations and
2 consent-banner events excluded from the genuine count), mobile 230 genuine
started events (339 raw, including 107 cancellations and 2 consent-banner
events excluded). No consent or popup control was clicked or hovered; a few
interrupted desktop colour transitions reported fractional remaining durations
and are not used as rows below — their nominal duration is the 200ms row.

### CDP-observed rows

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Hover (desktop) | Navigation pill label and its small numeral | Colour change | 200ms | ease |
| Hover | Announcement-bar link | Background colour change | 200ms | ease |
| Hover (mobile) | "See all" projects link, tab labels, footer email link | Colour change | 200ms | ease |
| Hover (mobile) | Footer social link | Opacity change | 200ms | ease |
| Hover (desktop) | Wordmark badge | Hop keyframes | 720ms | cubic-bezier(0.33, 0, 0.3, 1) per keyframe |
| Scroll / header state | Header bar | Background colour change | 120ms | linear |
| Scroll / header state (desktop) | Navigation pill | Background and border colour change | 300ms | ease |
| Pointer / drag state | Floating drag / cursor badge | Transform, opacity, and visibility change | 350ms | cubic-bezier(0.43, 0.98, 0.87, 1) |
| State change | Option buttons | Rise keyframes, staggered delays of 80ms, 135ms, 190ms, and 245ms | 450ms | cubic-bezier(0.333, 0.667, 0.667, 1) per keyframe |
| Scroll into view (mobile) | Individual heading characters | Character animation (animated property not recorded) | 438ms, 450ms, and 462ms variants | cubic-bezier(0.32, 0, 0.67, 0) per keyframe |
| Scroll into view (mobile) | Individual characters | Character animation (animated property not recorded), staggered delays from 0ms to 220ms in 20ms steps | 260ms | cubic-bezier(0.33, 1, 0.68, 1) |
| State change (mobile) | Decorative pseudo-element layer | Opacity change | 220ms | ease |
| Carousel drag | Work strip | Momentum glide after drag | not recorded | not recorded |
| Scroll | Depth collage planes | Parallax at differing rates | not recorded | not recorded |
| Hover | Primary button label | Rolling label swap | not recorded | not recorded |

### Stylesheet and script rows

| Trigger | Element | Effect | Duration |
| --- | --- | --- | --- |
| Hover | Links and nav labels | Colour change | 200ms |
| Hover | Footer and muted links | Opacity / colour change | 200ms |
| Hover / state | Buttons | Background colour change | 200ms |
| State change | Menu and overlay panels | Transform, opacity, visibility with cubic-bezier(0.43, 0.98, 0.87, 1) | 350ms |
| State change | Accordion rows | Grid rows expand with cubic-bezier(0.43, 0.98, 0.87, 1) | 350ms |
| State change | Drawer / sheet | Slide with cubic-bezier(0.32, 0.72, 0, 1) | 400ms |
| Hover | Cards and media | Transform with cubic-bezier(0.22, 1, 0.36, 1) | 500ms |
| Scroll into view | Section reveals | Opacity fade, ease | 600ms |
| Load | Hero blur-fade | Opacity from blurred, ease | 1200ms |
| Load / hover | Small badge | Hop keyframes, cubic-bezier(0.33, 0, 0.3, 1) | 720ms |
| Menu open | Menu links and characters | Rise / character-in keyframes, cubic-bezier(0.333, 0.667, 0.667, 1) | 450ms |
| Signature draw | Stroke end dots | Pop keyframes, cubic-bezier(0.33, 1, 0.68, 1) | 360ms |
| Signature draw | Dot ripple | Ripple keyframes, cubic-bezier(0.22, 1, 0.36, 1) | 600ms |
| Pricing tab switch | Tier cards | Tier-in keyframes, cubic-bezier(0.22, 1, 0.36, 1) | 360ms |
| Pricing tab switch | Panel characters | Character-in keyframes | 450ms |
| Scripted reveal | Headings and blocks | Rise with power2.out easing | 450–600ms |
| Scripted reveal | Staggered children | Per-item stagger | 20–60ms |
| Hero morph | Collage planes | Cross-morph with power2.out / power3.out | 300–1200ms |
| Signature draw | Stroke paths | Draw with power2.inOut | 600–1000ms |
| Page scroll | Smooth scrolling | Eased scroll duration literal | 1200ms |
| Carousel drag | Work strip | Momentum glide after drag | not recorded |
| Scroll | Depth collage planes | Parallax at differing rates | not recorded |
| Hover | Primary button label | Rolling label swap | not recorded |

## Responsive

Verified from the homepage stylesheet's own breakpoints; layout behaviour at
each width below follows those measured rules, while exact pixel rendering at
untested widths is not verified. The pill navigation hides below 768px and the
hamburger menu takes over; the announcement bar shortens its copy on small
screens. Content padding steps from about 195px on very wide screens to 80px
at mid widths and 24px on phones, with the content cap near 1530px. Breakpoints
cluster at 389px, 767/768px, 1000px, 1024px, 1200px, 1280px, 1400px, 1520px,
and 1640px. Project caption rows stack vertically on phones, pricing tiers go
from two columns to one, service checklists collapse to a single column, and
the logo wall reduces its column count. Hover-only effects are disabled on
coarse pointers, where the carousel relies on touch drag. Reduced-motion
preferences disable the reveal, hop, and parallax motion. The 390px-wide phone
layout and the 1440px desktop layout are the two reference widths; intermediate
widths follow the breakpoint rules above but were not individually verified.

## What does not exist

- No consent banner, cookie notice, or preferences dialog of any kind.
- No marketing popup, exit-intent modal, chat widget, or newsletter signup.
- No contact form; contact is a single mail link and inert call buttons.
- No blog index, case-study detail pages, or client login in this replica —
  those links are placeholders.
- No e-commerce, cart, checkout, or account system.
- No light/dark theme toggle; the page is light with a dark footer by design.
- No search, filter, or sorting controls anywhere on the page.

## Build

Build a single static page with semantic landmarks: header, main with one
section per block above in order, and footer. Use CSS custom properties for the
seven palette values, the 24px large radius, the 100px pill radius, and the
content cap and padding steps. Implement the carousel as a draggable,
momentum-scrolling strip with pointer events and scroll snapping off; the
pricing tabs as two buttons toggling panels with the measured 360–450ms
entrances; the services media panel as three stacked placeholders cross-fading
on scroll position; the depth collage as absolutely positioned planes translated
by scroll progress at different rates; and the signature as an inline SVG path
drawn by stroke offset over 600–1000ms with 360ms dot pops. Reveals use an
intersection observer adding a class that transitions opacity and blur over
600ms (1200ms for the hero). Smooth scrolling, if added, uses the measured
1200ms eased duration and is disabled for reduced motion and touch. All media
are labelled placeholder boxes with captions; all links are inert anchors except
the `.example` mail link.

## Verify

- Header fields are present, the title is fictional, and the only real address
  anywhere is the sourceUrl line.
- Exactly seven distinct hex values appear, all from §1.
- Headline, section order, pricing tiers, and footer match the specification.
- Carousel drags with momentum; pricing tabs switch with the measured entrances;
  menu opens below 768px; no consent or popup element exists in the DOM.
- Every duration in the build appears in the §8A table; nothing marked
  "not recorded" has an invented timing.
- At 390px and 1440px widths there is no horizontal page scroll, text never
  overlaps the collage planes, and focus rings are visible on all controls.
