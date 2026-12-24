---
title: Violet Stratos — Digital Product Studio
sourceUrl: https://www.10clouds.design/
siteType: Agency & Studio
author: tole
tags: agency, portfolio, purple, marquee, case-studies
---

# Violet Stratos — Digital Product Studio

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page agency site as a self-contained, production-quality page. Work
from this specification alone. Everything named here is fictional: the studio,
its clients, its people, and its projects. Build the layout, rhythm, colour
system, and motion described below, and do not import copy, logos, photography,
or artwork from anywhere else.

## Goal

Produce one very long scrolling homepage for a multidisciplinary digital
product studio. The page must feel bold and playful rather than corporate:
oversized grotesque headlines, a near-black violet ink on white, saturated
violet panels, one mint-green accent, huge rounded call-to-action pills, and
generous vertical spacing between chapters. The visitor journey is: a giant
three-line hero claim, a short positioning paragraph, five large project case
studies, four studio values, three areas of expertise with long capability
lists, a client strip, a process statement, a journal list, a draggable
collectible-card carousel, an awards row, and a closing invitation with a
footer. The page should read as a confident studio portfolio whose main job is
to convert visitors into a booked discovery call or a direct conversation.

## Rules

- Single page, single scroll. No routing, no extra pages, no modal contact
  form; calls to action are anchor-style pills pointing at the closing section
  or at a fictional `.example` address.
- Every image, video, logo, portrait, and illustration is a labelled
  placeholder box drawn with CSS (flat colour, simple shapes, and a small
  caption such as "Placeholder — project cover"). Never hot-link media.
- Use only the palette in §1. Do not introduce additional hues; tints must be
  opacity variants of the listed colours.
- Typography is described by character only. Use a system grotesque stack for
  display and body text and a light monospace for tiny labels, counters, and
  read-times. Do not load proprietary fonts.
- No cookie banner, consent bar, newsletter pop-up, chat widget, or marketing
  overlay of any kind.
- Motion must follow §8A exactly. Where a duration is marked "not recorded",
  choose a tasteful value but do not present it as measured; keep it subtle.
- Respect `prefers-reduced-motion`: stop the marquee and looping motions and
  show all revealed content immediately.
- All interactive elements need visible focus states and real button or link
  semantics. Decorative stars, arrows, and cursor badges are aria-hidden.

## Replica Specification

### Overall structure

The page is a stack of full-width chapters on a white ground, interrupted by
dark violet-black and saturated violet chapters. Content sits in a wide
container with roughly 30px side padding on desktop, growing more generous on
very wide screens. Headlines frequently span almost the full viewport width
and are set at display sizes between about 60px and 15vw. Body copy is small
(16–20px) by contrast, creating a strong poster-versus-caption rhythm. Thin
hairline rules separate list-like rows. Corners are mostly square on media
panels, while buttons are fully rounded pills with a long arrow glyph.

## §1 Palette and type

Measured palette — use exactly these seven values and no other hex colours:

- Ink violet-black `#070413` — primary text, dark chapter backgrounds,
  footer ground.
- White `#fff` — page ground, text on dark and violet chapters, card faces.
- Primary violet `#602be9` — saturated chapter backgrounds, primary pills,
  links and highlights on white.
- Mid violet `#7e55f0` — secondary panels, hover fills, gradient partner.
- Soft violet `#a284f7` — muted accents, large background shapes, disabled or
  quiet states on dark.
- Pale violet wash `#ede7fd` — tinted card and list-row backgrounds.
- Mint `#00ddaf` — sparing accent: one green call-to-action pill, small
  markers, star sparkles, and success-style highlights.

Type character: a bold, tight, grotesque sans with slightly condensed
proportions for headlines, set at weight 700, line-height around 100–120%,
with minimal letter-spacing. Hero lines reach roughly 13–15vw so each word
fills the width. Section headlines sit near 60–80px on desktop. Body text is
the same family at 16px with 150% line-height; lead paragraphs rise to
20–24px. Eyebrow labels, tag chips, counters, and read-times use a light
monospace at 12–14px, often uppercase or paired with a small star glyph.
Buttons use medium-weight sans at 18–20px with a long right arrow.

## §2 Header

A transparent header overlays the hero, padded about 30px on all sides, with
three zones. Left: a compact wordmark placeholder reading "Violet Stratos"
with a small star. Centre-right: a quiet text link "Book a discovery call
with our consultant". Far right: a pill button "Let's talk" with an arrow,
ink text on white or violet depending on the chapter beneath it. The header
stays visually light; there is no heavy bar or drop shadow. On scroll it may
gain a solid ground — the exact scroll behaviour is not recorded, so keep any
change gentle and use the measured 400ms header transition from §8A. On
mobile the centre link disappears and only the wordmark and the pill remain.

## §3 Hero

The hero fills the first viewport on white. Three stacked headline lines,
each masked so it can rise into place, read:

"Explore,"
"Shape,"
"Shine"

Each line is set at poster size, left-aligned with a slight stagger, the
commas kept as part of the rhythm. Beneath, a lead paragraph in a narrower
column: "We are a multidisciplinary team driven by a passion for thorough
research. We aim to gain a deep understanding of every client's needs and to
deliver true value with every project." Below the paragraph, a row of three
social text links separated by star glyphs: "Portfolio ✦ Journal ✦ Studio
life". At the lower right sits a circular "keep scrolling" badge placeholder
with a downward arrow. Behind or beside the type, place a large labelled
placeholder panel for a looping muted showreel video, with a soft violet
shape bleeding off one edge. A small custom-cursor badge (a rotating circular
label placeholder with an arrow) may follow the pointer over media areas on
desktop only; its timing is not recorded.

## §4 Selected projects

Chapter eyebrow: "Our projects". Five large case studies stack vertically,
alternating the media panel left and right on desktop. Each case contains: a
big rounded-corner media placeholder (roughly 16:10) with a caption naming
the fictional cover art, a headline of two to three lines at 40–60px, a short
paragraph, a row of monospace tag chips, and a "View case study" link with an
arrow. The five fictional cases are:

1. "Creating a brand style for a high-yield savings app." Lumen Jar is a
   finance app making high-yield interest accessible to all; the team created
   its brand style, custom typography, and 3D-style illustrations. Tags:
   Product Design, UX Design, Visual Design, Product Management, Front-end,
   Back-end.
2. "Making a brand stand out with 3D design." Fernpass is a company payment
   card; the team created seven personas from audience demographics and a
   character system to match. Tags: Visual Design.
3. "Designing an interface that brings clarity to clinical research."
   Trialfield is a data platform for clinical research teams; the work
   delivered a clear, accessible, engaging interface. Tags: Product Design,
   UX Design, Visual Design, Front-end, Back-end.
4. "Delivering an engaging design for a digital asset platform." Harborway
   is a payment gateway used across three markets; the team built a friendly,
   reliable exchange experience. Tags: Product Design, UX Design, Visual
   Design, Front-end, Back-end.
5. "Designing a friendly mobile and desktop app for traders." Northloop is
   a trading platform; the team designed and built an intuitive, high
   performing product. Tags: Product Design, UX Design, Front-end, Ledger
   Systems.

Hovering a media panel may scale its inner placeholder slightly and show the
circular cursor badge; the hover timing is not recorded.

## §5 Values

A dark ink chapter (`#070413`) with white text. Eyebrow: "Values we stand
for". Four value blocks are presented as a horizontal sequence of tall cards
or a two-by-two grid, each with a small star marker, a one-word label, a
headline, and a paragraph:

- Creativity — "We create, not just deliver." Limitless imagination put to
  work; enjoyment of creation goes hand in hand with truly great products.
  We create trends, not just follow them.
- Responsibility — "Honest and responsible design." Research, humanism, and
  empathy; planet-centric, accepting the impact of the work on society and
  the environment, and factoring in every user and stakeholder.
- Quality — "Quality driven by process and data." The right balance between
  aesthetics and usability, with an open process adapted to a changing
  product landscape.
- Relationship — "We work together as partners." Partnership, not just
  execution; honest communication and co-creation that build trust.

Cards use pale violet wash or soft violet outlines on the dark ground, with
mint reserved for the star markers.

## §6 Areas of expertise

Eyebrow: "Make an impact with us". Headline: "Areas of expertise", followed
by the line "We provide clients with stunning solutions, designed with skill
and passion." Three large rows follow, each a full-width band separated by
hairlines, with a big title, a one-line summary, a circular arrow button at
the right edge, and an expandable detail panel containing a paragraph and a
long two-column capability list. Only one panel needs to be open at a time;
the open/close timing is not recorded.

1. "Research & Insight" — "Delivering a stellar experience for every user."
   Detail headline "Discovering and defining value" and a paragraph about
   researching users and the business environment so every solution is
   grounded in data. Capabilities: Product Discovery, Customer Discovery, UX
   Experiments, Minimum Viable Audience, Continuous Product Discovery, UX
   Research, UX Writing, UX Strategy, UX Consulting, Data Analysis, UX Audit,
   Accessibility Audit, Interaction Design, Usability Testing. Ends with a
   "Find out more" pill.
2. "Product Design" — "Highly skilled product designers whose focus goes
   beyond interface and experience." Detail headline "Design in service of
   your product". Capabilities: Design Systems, Interaction Design, Design
   Leadership, Investor Demos, Web Art Direction, User Interface, High
   Fidelity Prototypes, Design Sprints, Redesigns, Design-to-Development
   Support, Implementation Quality Support, Accessibility Compliance,
   Microinteractions.
3. "Visual Design" — "Quality visual services that bring your brand to
   life." Detail headline "Creating an unforgettable experience" and a
   paragraph covering illustration, motion, key visuals, and interactive
   sites. Capabilities: VR/AR, Product Explainer Videos, Collectible
   Collections, Character Design, Product Visualisation, 3D Key Visuals, 2D
   Illustration, Motion Design, UI Motion Design, Product Gamification, App
   Demos, Branding, Brand Strategy, Visual Language, Art Direction.

## §7 Clients, process, journal, collectibles, awards

Clients: eyebrow "Our clients". A horizontally scrolling strip of client
cards, each with a logo placeholder, a fictional company name, and two
sentences of description, repeating so the strip can loop. Fictional clients:
Keyhaven (identity without passwords), Northloop (trading made intuitive),
Aurum Trust (a gold-backed stable token), Fieldcare (supply-chain
visibility), and Brightmolars (dental equipment in many markets). The strip
is draggable or auto-advancing; its exact behaviour is not recorded beyond
the carousel timing in §8A.

Process: a violet chapter. Eyebrow "How we take care of your product".
Headline: "It's never linear. It's always about your unique goal." Paragraph:
design is a relationship; the team takes time to know the client and their
users, defines what success means, and supports the product from first idea
through research, delivery, testing, and validation. Include a large
placeholder diagram of a looping, non-linear path.

Journal: eyebrow "Sharing what we've learnt" with a "Studio Journal" pill
button. Four article rows, each a full-width link with a headline, a
fictional author name, a star glyph, a monospace read-time, and an arrow at
the right edge: "Minimum Loveable Products Explained" (12 min read),
"Marketplace Development — Why the Discovery Phase Is Key" (8 min read),
"The Essential Role of Market Research in Building a Virtual Bank" (5 min
read), and "How to Smash the Onboarding of New Wallet Users" (5 min read).
Authors are fictional, for example "Marta Zielinska", "Tomasz Kral",
"Anna Wozniak", and "Piotr Lis".

Collectibles: eyebrow "Conferences we took part in", a short paragraph about
a conference game with three prompt subjects ("Everyday objects doing human
stuff", "Wild adventures in outer space", "Abstract, ridiculous, whatever
you want!"), then headline "Check out our limited collectible collection" and
a paragraph offering collections of 50, 5,000, or 50,000 pieces with animated
3D-style renders. Below, a draggable carousel of character cards — Conference
Guest, Unicorn, Rock Star, Traveler, The Trickster, Studio Mascot, Smart
Aleck, Night Owl — each a placeholder portrait with a name and a "Make offer"
button. A mint pill "Contact us" sits above the carousel, and a repeating
marquee line "Collectible collection →" runs beneath it; this marquee is the
measured looping strip in §8A. A small "coming soon" label drifts vertically
near this chapter, matching the second measured loop.

Awards: eyebrow "Brains at work". A row of four award cards with laurel
placeholder graphics: "Top 30 agency in the world", "2× Featured", "14×
UI/UX honours", "Top 10 consulting agency".

## §8 Closing and footer

A final chapter on white or pale violet wash. Headline "Shall we get
started?" with two oversized pill buttons stacked or side by side: "Yep,
let's talk!" in violet and a mint "Book a discovery call" pill, each with a
long arrow. Beneath, a quieter line "Want to join the team?" with a link
"Check out current open positions", the fictional email
`hello@violet-stratos.example`, and the sign-off line "Creativity is
intelligence having fun" beside two small star sparkles. The footer itself
is minimal: wordmark, the email again, three social text links, and a
copyright line with the fictional studio name and year. A large soft-violet
circle shape may bleed off the footer edge as decoration.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet
values, then script literals. Anything else is marked "not recorded" and must
not be treated as a measured value.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Always on (desktop) | Collectible marquee strip | Translates horizontally from 0% to -100% of its width, looping seamlessly | 20000ms | linear | Rendered + stylesheet |
| Always on (desktop) | "Coming soon" label | Drifts vertically (top offset keyframes), looping | 5000ms | linear | Rendered + stylesheet |
| Header state change | Header bar | Property transition on the fixed/absolute header | 400ms | default (not recorded) | Stylesheet |
| Hover / state | Submit-style button | Colour change | 250ms | default (not recorded) | Stylesheet |
| Hover / state | Submit-style button | Background colour change | 300ms | default (not recorded) | Stylesheet |
| Hover / state | Slider dot | Background and text colour change | 100ms | default (not recorded) | Stylesheet |
| Carousel advance | Collectible / client carousel | Slide transition, 2 slides shown on desktop, 1 under 480px, infinite loop, no arrows or dots | 600ms | default (not recorded) | Script literal |
| Page load | Hero headline lines | Rise from behind masks; initial offset and opacity are set in markup | not recorded | not recorded | Initial state only |
| Scroll into view | Section blocks | Fade and rise from a 50px offset; initial states are set in markup | not recorded | not recorded | Initial state only |
| Hover | Project media, cards, pills | Cursor badge appears; media may scale; arrow may shift | not recorded | not recorded | Not measured |
| Pointer move | Custom cursor badges (drag / link) | Badge follows pointer over media and carousel | not recorded | not recorded | Not measured |
| Always on | Showreel placeholder panels | Muted looping background video behaviour | not recorded | n/a | Markup only |
| Click | Expertise rows | Detail panel expands/collapses | not recorded | not recorded | Not measured |

Notes: a generic 800ms linear spin keyframe exists in the stylesheet for
loading indicators; do not build a loader around it — content should appear
without a blocking spinner. On the mobile capture neither loop was running,
so treat both loops as desktop-first enhancements that may be paused or
simplified on small screens, and always pause them under
`prefers-reduced-motion`.

## Responsive

Two rendered viewports were captured: desktop at 1440×900 (very long page,
roughly 23,900px tall) and mobile at 390×844 (roughly 13,700px tall). The
stylesheet breakpoints cluster at 1440px, 992px, 768px, and 480px. At and
below 991px, multi-column rows collapse: project media stacks above its text,
value cards go single-column, expertise capability lists become one column,
and headline sizes step down (section headlines toward 60px and below). At
and below 767px the header keeps only wordmark and pill, hero lines remain
viewport-relative so each word still fills the width, and side padding
tightens. At and below 479px the carousel shows one slide, award cards stack,
and the closing pills go full width. The marquee and drifting label were only
observed running on desktop; on mobile they may be static. Anything between
the captured widths is interpolation from the breakpoints, not separately
verified, so test the 768–992px band carefully for awkward wraps in the
expertise rows and client strip.

## What does not exist

- No cookie or consent banner, and no marketing pop-up.
- No pricing table, checkout, account system, or search.
- No contact form fields on the page; conversion is via pill links and the
  fictional email address.
- No blog article pages, case-study pages, or navigation menu beyond the
  header links; this is one page.
- No real logos, photography, video files, or brand artwork — placeholders
  only.
- No dark-mode toggle; dark chapters are part of the fixed design.
- No blocking preloader or full-screen spinner.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, and a
small script for the expertise accordion, carousel, marquee duplication, and
scroll reveals). Use CSS custom properties for the seven palette values.
Placeholder media are `div` elements with role="img" and an aria-label, flat
violet or pale-wash fills, simple geometric shapes, and a monospace caption.
The marquee track contains its content twice and animates with the 20000ms
linear loop from §8A; the "coming soon" label uses the 5000ms loop. The
carousel advances with a 600ms slide transition, shows two cards on desktop
and one under 480px, loops infinitely, and supports drag/swipe plus the
prev/next affordances implied by the drag cursor badge. Scroll reveals use
an IntersectionObserver adding a visible class; initial states match the
specification (opacity 0, 50px rise) and the transition timing is your
choice since it was not recorded. Keep all copy fictional as written here,
keep the email on the `.example` domain, and ensure the page works with
JavaScript disabled except for the accordion and carousel enhancements.

## Verify

- Header shows wordmark, discovery-call link (desktop), and "Let's talk"
  pill; no consent banner appears at any viewport.
- Hero reads "Explore, / Shape, / Shine" at poster size with the positioning
  paragraph, three star-separated social links, and a showreel placeholder.
- Five fictional case studies render with alternating media, tag chips, and
  "View case study" links; no real company names appear anywhere.
- Values chapter is dark with four values; expertise has three expandable
  rows with capability lists; clients, process, journal, collectibles, and
  awards chapters all appear in order.
- Marquee loops in 20000ms linear and the "coming soon" label drifts in
  5000ms linear on desktop; both stop under `prefers-reduced-motion`.
- Carousel shows two cards on desktop, one under 480px, and slides in 600ms.
- Only the seven palette hex values are used; type is a grotesque sans plus
  light monospace labels; no proprietary font is loaded.
- At 390px wide nothing overflows horizontally, pills are full width in the
  closing chapter, and all text remains readable.
- The only email address uses `.example`; every image-like element is a
  labelled placeholder.
