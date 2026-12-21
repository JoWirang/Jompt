---
title: Verre Private
sourceUrl: https://www.rockfi.fr
siteType: Finance
author: agot
tags: private banking, wealth, advisors, family office, finance
foreignCopy: true
---

# Verre Private

## Role

You are a senior front-end engineer recreating a premium private-wealth
marketing homepage. The reference page is written in French; your build
is written entirely in English with a fictional brand, fictional people,
and fictional figures, while the layout, palette, section order, and
motion timings follow the measurements below. You will use a serif
display face against a clean grotesque, a near-black and cream palette
with one electric yellow accent, scroll-driven reveals, a stacked-card
approach section, an advisor carousel that only exists on smaller
screens, and an interactive city map.

## Goal

Build a one-page site for a modern private office: a slim announcement
banner, a header with dropdown navigation and two actions, a hero built
from eight collage photographs behind a two-line serif headline, an
origin paragraph, three large statistics, a four-card stacked approach
section, five wealth challenges, private-advisor quotes with award
badges, a map of eleven cities with an advisor directory, a partnership
article card, a closing call to action, and a full footer. The feeling
is quiet luxury: cream grounds, ink text, hairline borders, generous
white space, and motion that is smooth and slow rather than showy.

## Rules

- Fictional brand throughout: the firm is Verre Private. No real firm,
  partner bank, advisor, award body, or product name may appear.
- No photographs of people. Every portrait, advisor headshot, and hero
  collage tile is a labelled placeholder block (for example "Portrait
  placeholder — advisor" or "Hero collage tile 3") with a flat cream or
  ink background and a centred caption. The phone-app visual is a drawn
  placeholder panel, not a screenshot.
- Money is spelled out in words with no currency symbol and no currency
  code: write "one billion in advised wealth", never a symbol or an
  abbreviation. Percentages may keep their percent sign.
- Links that would leave the page point to a placeholder address on the
  verre-private.example domain, always mid-sentence or inside an href,
  never as the final token of a sentence.
- City names are fictionalised to eleven invented city labels, or kept
  generic ("City 1" through "City 11") in the directory; do not copy
  the reference address, registration numbers, or coordinates.
- Capture honesty: this specification comes from terminal dissection of
  the served HTML, CSS, and JavaScript (including the site's own custom
  script and stylesheet, which the page loads dynamically from a public
  CDN), plus a CDP rendered-animation capture. No live visual
  observation was available, so anything only confirmable by eye is
  labelled "not observed". CDP outcome, stated plainly: the standard
  capture (load, wait, stepped scroll) recorded 25 animation events,
  and a second attempt with a domcontentloaded variant plus scripted
  hovering and clicking also recorded 25 events. Almost all of them are
  the page's own safety-net fallback animations (zero duration, three
  second delay) rather than its main choreography, because the main
  choreography runs through a JavaScript animation library driven by
  requestAnimationFrame, which the CDP Animation domain does not report.
  The rendered evidence therefore proves the fallback layer and one
  300ms opacity transition; the library timings below are JavaScript
  literals from the served bundle, labelled as such.

## Replica Specification

## §1 Palette and type

Measured palette:

- Ink `#1a1a1a` — primary dark ground, text on cream, map pins.
- Deeper black `#0f0f0f` — body text colour token.
- Cream `#f9f7f3` — the signature light ground for sections and cards.
- Electric yellow `#f0ff4d` — the single accent: primary buttons, link
  colour token, highlights. Hover state `#e4f149`.
- Pale grey `#ededed` — hairline fills and muted panels.
- Mid grey `#888888` and `#5d5d5d` — secondary text.
- White `#ffffff` — cards on cream, text on ink.
- Border ink at twelve percent opacity, measured as `#1a1a1a1f` —
  hairlines everywhere.
- Map theme colours, measured from the map configuration: land
  `#f2eee4`, water `#dfe6e9`, green `#dce5ce`, road highlight
  `#ffffff`, road low `#faf7f0`, casing `#e6e0d2`, label `#8a8478`.

Type: a high-contrast serif display face for headlines and buttons (free
substitute: Playfair Display or Fraunces, kept light in weight), and a
Swiss grotesque for body text in weights 100 to 700 (free substitute:
Inter). Body sizes cluster at 15px, 14px, and 13px; lead text uses a
fluid clamp from 20px to 28px; display headings reach 40px and beyond
at desktop. The CDP mobile pass at 390px wide measured the h1 at 48px
with no horizontal overflow. Radii: small cards 4px, large panels 32px,
pill buttons a full pill (measured as 100vw), avatars 50 percent.
Content caps at 96rem (1536px) for the shell and 1420px for inner
containers, with prose columns around 768px and 680px. Breakpoints:
479px, 767px, and 991px max-width steps dominate, with min-width steps
at 480px, 768px, 992px, and 1024px in the custom code.

## §2 Announcement banner and header

A slim top banner announces a new intelligence product with a "Learn
more" arrow link. Below it, the header: wordmark left; centre navigation
with dropdown groups — Advisors, Our model (with sub-items for the
advice approach, pricing, the technology platform, the offer, and
philanthropy), Resources (editorial, blog, white papers, events, press,
a tax simulator, an event page, become a partner, the intelligence
product, about); a language switcher offering French and English; and
two actions on the right, "Sign in" (quiet) and "Book a meeting"
(yellow pill). The header is sticky and gains a background on scroll;
the exact scroll threshold was not observed, so use a small offset such
as 24px and note the choice. Dropdown panels fade and shift over 250ms
with ease, visibility toggling at the end of the close (measured in the
inline stylesheet: opacity and transform 250ms ease, visibility delayed
250ms on close, background colour 200ms ease). A mobile menu button
labelled "Menu" replaces the navigation below 992px. Sign-in points to
a client subdomain in the reference; here it points to the placeholder
domain. Keep every dropdown keyboard reachable with visible focus.

## §3 Hero collage

The hero fills the first viewport. Behind the copy sit eight collage
image tiles, each a labelled placeholder in your build, positioned as an
asymmetric mosaic with per-tile data attributes in the reference
controlling order, vertical offset, scale, mouse parallax strength, and
intro scale and duration. The tiles animate in on load through the
animation library (intro scale from slightly enlarged to rest), drift
with mouse movement at different depths, and parallax on scroll. A
safety net exists in CSS: if the script never runs, a fallback animation
of 0ms duration after a 3000ms delay forces the tiles visible — this is
exactly what CDP recorded, eight fallback events on the tile images and
eight on their wrappers. Reproduce that fallback; it is part of the
design's robustness. Copy block, centred or left aligned over the
collage (exact alignment not observed; the measured classes indicate a
centred display heading): a small label, the h1 across two lines, "The
new private wealth." in large serif, a sub-line inviting the visitor to
think of the firm as a modern family office for every wealth question, a
"Privileged partnership" badge naming a fictional partner bank, and a
yellow pill "Book a meeting" button. A caption in a corner notes that
the visual is fictional and the data illustrative — keep an equivalent
honesty caption.

## §4 Origin paragraph and statistics

A short origin section: the firm was born from private-bank leaders
meeting engineers from large European fintechs, redrawing high-end
wealth management around advice. Then a statistics band with three huge
serif figures, each with a caption: one billion in advised wealth;
sixty partner advisors; one thousand five hundred families supported.
Figures count or reveal on scroll through the library defaults below;
the reveal fallback (0ms after 3000ms) was CDP-recorded on these figure
headings, three events. Keep the figures as real text for assistive
technology even while animating.

## §5 Approach stack

Eyebrow "The Verre approach", h2 "Bringing private wealth into a new
era", then four large cards that stack as you scroll — each card sticks
near the top of the viewport while the next slides over it, the classic
stacked-cards pattern, driven by scroll position with scrub. Card
contents:

- A relationship of trust over time — a private advisor building a
  tailored strategy with tax lawyers, wealth engineers, and sector
  experts; the advisor is a partner in the network, registered in their
  own name; link "All our advisors".
- Pricing presented before any commitment — annual fees on assets of
  about one percent on average on one side, or producer commissions on
  the other, with the chosen model presented before signing; a "Watch
  the video" button with a two minute thirty runtime label; link "Our
  pricing".
- A clear view of your wealth — an application with a consolidated view
  of assets and a detailed movement history; link "Discover our tech";
  the phone placeholder panel sits in this card with the fictional-data
  caption.
- Strategy before products — an open selection from large asset
  managers, chosen after the strategy is set; link "Our solutions".

The video button opens a player overlay. In the served HTML there is no
video element and no video file reference; the player library and a
controller with a time readout are loaded and the video is injected by
script on demand (one 300ms ease opacity transition on the controller
time element was CDP-rendered in the second capture). In your build, the
overlay contains a labelled video placeholder with play and close
controls and the runtime label; do not embed a real video.

## §6 Wealth challenges

Eyebrow "Our support", h2 "For every wealth challenge.", a "Book a
meeting" button, and five challenge rows or cards, each a title plus one
sentence: preparing a cash-out (securing the sale of a company or asset
and optimising the liquidity); growing savings (diversifying for
long-term performance); preparing a transfer (structuring inheritance or
gifts); preparing retirement (building supplementary income while keeping
control); acting with meaning (a philanthropic dimension aligned with
the wealth strategy, with a "Discover philanthropy" link). Rows reveal
on scroll with the library defaults; hover states use the measured
300ms background transition that dominates the stylesheet.

## §7 Advisors, awards, quotes

Eyebrow "Our experts", h2 "Our private advisors", and three award
badges: a 2025 wealth-management prize, a 2025 heritage and performance
trophy as laureate in a next-generation category, and a 2024
wealth-management prize — all with fictional award names. Below, three
large quote cards from fictional partner advisors, each with a portrait
placeholder, a quote about the firm changing the profession, the
advisor's fictional name, and the role "Partner", linking to an advisor
profile placeholder. On viewports up to 991px this trio becomes a
carousel: measured configuration is 1.15 slides visible with 16px gaps
and grab cursor, 1.4 slides from 480px, 2.2 slides from 768px, with
previous and next buttons; above 991px the carousel is destroyed and the
three cards sit in a static grid. That breakpoint behaviour is a
JavaScript literal from the inline script; reproduce it exactly,
including destroying and recreating the carousel when the viewport
crosses 991px.

## §8 City map and advisor directory

Eyebrow "The network", h2 "Our advisors near you", and three figures:
eleven cities where advisors are present, sixty partner advisors,
fifteen years of average advisor experience. Links: "Find your advisor"
and "Become a partner". The map itself is an interactive vector map
with eleven pins, one per city, each pin a dark teardrop with a white
glyph (measured at 41 by 48px). Measured map configuration: light style
recoloured to the theme palette in section 1, centre over the country,
initial zoom 8.3, minimum zoom 3.2, maximum zoom 15, fit-all padding
70px, and clicking a pin flies to focus zoom 11 over 1100ms with a 70px
vertical offset so the popup sits clear, showing the city office name, a
line about local wealth advisors, and a "See the office" link. In your
build, a drawn placeholder map panel with eleven labelled pins and the
same fly-to timing (1100ms) is acceptable; a free map library with a
light basemap recoloured to the theme hexes is the closer match. Under
the map, a directory list of advisor names with their cities (thirty-
five entries in the reference; include at least twelve fictional
entries in the same two-column rhythm) and a "See all offices" link.
Hovering a directory entry highlights it over 200ms; the exact hover
treatment was not observed.

## §9 Partnership article, closing call to action, footer

A wide article card: a partnership announcement headline (the firm and a
fictional global asset manager joining forces to put life projects at
the centre of wealth management), a placeholder image, and a "Read the
article" link. Then the closing band: h2 "Let us discuss your
situation." with two buttons, "Plan a thirty-minute conversation" and
"Talk with an advisor", plus a "Our mission" link. The footer carries
the wordmark, a client-area link, office city links in a column, and
legal links: legal notices, privacy policy, complaints. A noise texture
image and a special footer illustration exist in the reference; replace
both with flat cream and ink panels. The consent manager in the
reference is a third-party script; include a simple cookie banner with
accept and refuse buttons storing the choice, styled to the palette.

## §8A Motion Table

Source labels: CDP rendered means recorded in the CDP captures (25
events in each of two attempts); CSS measured means counted in terminal
dissection; JS literal means read from the served JavaScript (custom
bundle or inline scripts). Reconciliation order: CDP rendered over CSS
measured over JS literal. Because the library animates through
requestAnimationFrame, CDP could not see the main choreography; those
rows are JS literals and are labelled as not CDP-verified.

| # | Element and trigger | Property, from to | Duration | Delay / stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Hero collage tiles, script failure fallback | opacity and transform forced to rest | 0ms | 3000ms delay | linear | CDP rendered (16 events) |
| 2 | Statistic figures and display headings, script failure fallback | opacity forced visible | 0ms | 3000ms delay | linear | CDP rendered (8 events) |
| 3 | Video controller time readout, ready state | opacity | 300ms | 0ms | ease | CDP rendered (1 event, second attempt) |
| 4 | Header dropdown panels, open and close | opacity and transform, visibility at close end | 250ms | visibility delayed 250ms on close | ease | CSS measured (inline stylesheet) |
| 5 | Menu and panel surfaces | transform | 250ms | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured (inline stylesheet) |
| 6 | Generic interactive elements, hover | all properties, background, colour | 300ms | 0ms | default ease | CSS measured (dominant pattern, 29 declarations) |
| 7 | Small controls, hover | all properties, colour, opacity, border colour | 200ms | 0ms | ease or default | CSS measured |
| 8 | Accordion-style rows | grid-template-rows | 300ms | 0ms | ease | CSS measured (custom stylesheet) |
| 9 | Large panel or image movement | transform | 1300ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) | CSS measured (custom stylesheet) |
| 10 | Card or modal movement | transform and opacity | 450ms transform, 300ms opacity | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | CSS measured (custom stylesheet) |
| 11 | Sliding underline or tab indicator | transform | 400ms | 0ms | cubic-bezier(0.65, 0, 0.35, 1) | CSS measured (custom stylesheet) |
| 12 | Scroll reveals, headings and blocks | opacity and translateY, split-line rise where marked | 800ms default, 600ms and 700ms variants | stagger 30ms, 40ms, or 80ms per item | power3.out default, power2.out variant | JS literal |
| 13 | Hero collage intro | tile scale from intro scale to rest, per-tile duration attribute | per tile, not recorded numerically | per tile order | library default, recorded as a named intro ease token | JS literal |
| 14 | Hero collage scroll and mouse parallax | tile translate and scale with scroll, scrubbed | scrubbed, no fixed duration | per-tile depth | none (linear scrub) | JS literal |
| 15 | Approach cards stacking | card translate and scale as next card covers, scrubbed | scrubbed | 0ms | none to power3.inOut variants | JS literal |
| 16 | Smooth scrolling | whole-page scroll smoothing | 1200ms smoothing duration in one configuration | 0ms | library default | JS literal |
| 17 | Advisor trio carousel, 991px and below | slide translate | library default speed | 0ms | library default | JS literal (slides 1.15 / 1.4 / 2.2, gap 16px) |
| 18 | Map pin click | camera fly to focus zoom 11, 70px offset | 1100ms | 0ms | map library default | JS literal |
| 19 | Loading spinner | rotation, infinite | 800ms | 0ms | linear | CSS measured |
| 20 | Whole page, reduced motion | transitions and library animation reduced or removed | 0ms target | 0ms | none | CSS measured (2 blocks in main stylesheet, 4 in custom) plus JS preference checks (12 references) |

Census behind the table: the main stylesheet plus inline styles contain
49 transition declarations (300ms and 200ms dominate) and 6 animation
declarations, of which three are the zero-duration fallbacks and one is
the 800ms spinner; the custom stylesheet adds 36 transition declarations
including the three long cubic-bezier movements in rows 9 to 11. The
custom JavaScript bundle (about 154 kilobytes) verifies the library
stack directly: an animation core with scroll-trigger and split-text
plugins, a smooth-scroll library, a carousel library, a video player
library, and a map library. Ease literals counted in the bundle:
power3.out seven times, power3.inOut three, power2.out and power2.in
twice each, power1 variants, sine variants, and none nine times for
scrubbed work. Duration literals include defaults of 800ms, 700ms,
600ms, 1200ms, and 1000ms. No spring, stiffness, or damping parameters
exist anywhere in the code. Fourteen intersection-observer uses and
twenty-eight matchMedia checks support the reveal and responsive
behaviour. Third-party stylesheets for the map and player were excluded
from the site census.

## Responsive

Desktop first in spirit, with max-width steps at 991px, 767px, and
479px. Above 991px: full header navigation, advisor trio as a static
three-column grid, approach cards stacking full width, map beside or
above the directory. At and below 991px: hamburger menu, advisor trio
becomes the measured carousel (1.15 slides, 1.4 from 480px, 2.2 from
768px, 16px gaps, grab cursor, prev/next buttons), challenge rows
stack, statistics stack or wrap. At 767px and 479px: type steps down,
hero collage tiles reduce in number or scale (exact behaviour not
observed; keep all eight but smaller, and note the choice), footer
columns stack. The CDP mobile pass at 390 by 844 measured the h1 at
48px with no horizontal overflow. The carousel must be destroyed above
991px and recreated at or below it, exactly as the reference script
does, listening to the media query change event.

## What does not exist

- No video element or video file in the served HTML; the player is
  script-injected on demand, so the build uses a labelled placeholder.
- No pricing table on the homepage (pricing lives on its own page; only
  the one-percent average fee line appears here).
- No login form, no account dashboard, no portfolio data beyond the
  fictional phone placeholder with its illustrative-data caption.
- No blog grid on the homepage beyond the single partnership article
  card; no newsletter form; no search.
- No spring physics anywhere; every movement is duration-and-ease based.
- No dark-mode toggle; the ink sections are fixed design, not a theme.
- Not observed (no live visual pass available): exact hero copy
  alignment, header scroll threshold, directory hover treatment, mobile
  collage tile count, and dropdown panel contents beyond the link lists
  in the markup. Each is flagged in place above.
- The reference copy is French; every sentence in the build is new
  English copy with the same meaning and structure, not a translation of
  record.

## Build

Build one static page with semantic landmarks and a single h1. Use CSS
custom properties for the palette tokens. Implement reveals with a free
animation library matching the measured defaults (the reference stack —
an animation core with scroll-trigger and split-text plugins, a
smooth-scroll library, a carousel, and a map library — all have free
tiers or free alternatives: GSAP with ScrollTrigger is free for this
use, Lenis is open source, Swiper is open source, and a light-basemap
map can be built with MapLibre recoloured to the theme hexes). Honour
the measured numbers: reveal defaults 800ms power3.out with 30 to 80ms
staggers, dropdowns 250ms ease, hovers 300ms and 200ms, the long
1300ms cubic-bezier(0.16, 1, 0.3, 1) panel movement, map fly-to 1100ms,
carousel breakpoints and slide counts, and the zero-duration 3000ms
fallback animations that force content visible if scripts fail. Gate
every library animation behind a reduced-motion check, and keep all
figures and quotes as real text.

## Verify

- Header check: title is the fictional brand, sourceUrl is the real
  reference address, siteType is Finance, tags are one comma-separated
  line of five or fewer, and the foreign-copy flag is present because
  the reference copy is French.
- Search the build for the reference brand root, real advisor names,
  the partner bank name, the street address, and registration numbers:
  zero hits outside the sourceUrl line.
- Disable JavaScript: after three seconds every hero tile, figure, and
  heading is visible through the fallback animations.
- Scroll the approach section: four cards stack with scrubbed motion;
  scroll the hero: tiles parallax at different depths; move the mouse:
  tiles drift by depth.
- At 991px and below the advisor trio is a carousel showing 1.15 slides
  (1.4 from 480px, 2.2 from 768px, 16px gaps); above 991px it is a
  static grid, and crossing the boundary both ways rebuilds cleanly.
- Click a map pin: the camera flies to focus zoom over 1100ms and the
  popup clears the pin by the 70px offset.
- Hover navigation, buttons, and challenge rows: transitions complete
  in 250ms to 300ms; open a dropdown and close it: visibility flips only
  after the 250ms fade.
- Enable reduced motion: reveals, parallax, smooth scrolling, and
  stacking movement stop, and all content is simply present.
- At 390px wide there is no horizontal scrollbar and the h1 measures
  48px.
