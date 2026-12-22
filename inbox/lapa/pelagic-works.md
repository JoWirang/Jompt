---
title: Pelagic Works
sourceUrl: https://portaldefi.com/
siteType: Finance
author: tole
tags: dark, fintech, ecosystem, team, glassmorphism
---

# Pelagic Works

## Role
You are a front-end developer building a single-page marketing site for a fictional
decentralised-finance holding company. Build exactly what this specification describes:
layout, sections, copy, colour character, type character and motion. Do not add pages,
features, logos, people or claims that are not specified here.

## Goal
Recreate the feel of a dark, space-tinted finance landing page: a sticky glass header, a
large two-column hero with a floating illustration placeholder, an ecosystem grid of five
product cards, a muted backers strip, a twenty-person team grid with hover profile
popovers, a careers call-to-action panel, and a minimal footer. The page should read as
ambitious and technical, with monospace supporting copy, a geometric display face for
headings, and restrained blue glow accents on near-black.

## Rules
- All names, people, products and copy in this specification are fictional; use them
  verbatim and invent nothing real.
- Every image is a labelled placeholder box (for example "Placeholder: hero illustration")
  with the stated aspect ratio and corner radius. No external image URLs.
- Links point only to reserved example destinations such as
  https://pelagic-works.example/products or hello@pelagic-works.example.
- No cookie banner, consent dialog, newsletter modal, chat widget or pop-up of any kind.
- No pricing, token sale, wallet connect, login form or trading interface.
- Motion timings come only from the motion table; anything marked not recorded must not
  be given an invented duration.
- Keep the page to one scrollable document with anchor-free sections in the order given.

# Replica Specification

## §1 Palette and type
The measured palette is defined mostly in HSL custom properties rather than hex; only a
handful of literal hex values appear in the homepage stylesheet, so describe the rest in
words and do not invent hex values. Literal measured values, used sparingly: white
#fff for text on dark and for hairline borders at low opacity, black #000 in shadows and
overlays, and light grey #ccc for muted icon and placeholder strokes. That is the whole
literal hex set worth reproducing; everything else is a described colour.

Described colours: the page background is a near-black blue-grey (dark theme, roughly
4 percent lightness with a cool blue cast). Card surfaces sit one step lighter, still
very dark blue-grey. The primary accent is a saturated medium blue used for the logo
tile, badge text and border, highlighted words, hover states and the careers button,
with a soft blue glow shadow. Supporting text is a desaturated blue-grey, clearly dimmer
than the near-white headings. Hairlines are white at roughly 5 to 10 percent opacity.
Each ecosystem card carries its own tinted gradient wash and border accent in one of five
hues: cyan-to-blue, emerald-to-green, blue-to-indigo, purple-to-pink, and
orange-to-red, each at low opacity so the dark surface still dominates. The hero has a
large blurred blue radial glow behind the illustration and a full-page background image
placeholder at about 20 percent opacity with screen blending, under a vertical gradient
that fades from semi-transparent background at the top to solid background at the bottom.

Type character, three families by role only: a clean humanist sans for body and
headings in general, a wide geometric display sans with squared, futuristic letterforms
for the wordmark, section eyebrow headings and team names, and a condensed technical
sans used as the "mono" voice for supporting paragraphs, descriptions, titles and the
footer. Headings are bold with tight tracking; the hero headline is extra large,
uppercase in effect through its copy, with one gradient-filled phrase. Supporting copy
is frequently uppercase with wide tracking. Team names use the display face at large
size; their job titles use the technical face, small, in the primary blue at reduced
opacity. The footer line is small technical-face text in muted grey.

## §2 Global frame and background
The document is a full-height flex column, position relative, horizontal overflow
hidden. Behind everything sits a fixed full-viewport layer at negative z-index: a
background-image placeholder covering the viewport, centred, no repeat, at 20 percent
opacity with screen blend mode, plus an overlay gradient from background at 40 percent
opacity, through 80 percent, to solid background. Content sections are centred in a
max-width container of about 80rem with horizontal padding of 1.5rem on small screens
and 3rem from the medium breakpoint up. Vertical section padding is generous, about
6rem top and bottom for the main sections.

## §3 Sticky glass header
A sticky top header, full width, vertical padding about 1.5rem, horizontal padding
2rem, flex row, items centred, content justified to the start (only one group is
present). It uses the glass-panel treatment: a 1px border in white at about 10 percent
opacity, a translucent dark background, but with top and side borders removed and
square corners, so it reads as a frosted strip. Inside, a flex row with a 0.5rem gap:
a 2rem square tile with small radius, filled with the primary blue and a glow shadow,
containing a bold display-face letter "P" in near-white, centred; beside it the
wordmark "Pelagic Works" in the display face, semibold, extra-large size, wide letter
spacing. There is no navigation menu, no button and no secondary link in the header.

## §4 Hero
Section padding: about 8rem top, 6rem bottom, inside the standard container. Layout is
a flex column on small screens becoming a row at the medium breakpoint, items centred,
space between, gap about 3rem. Left column, flex-1, left-aligned, items start:

1. A pill badge: inline-flex, fully rounded, 1px border in primary blue at 30 percent
   opacity, background primary blue at 10 percent opacity, padding 0.75rem horizontal
   and 0.25rem vertical, small medium-weight text in primary blue, bottom margin 2rem.
   Inside, before the text, a 0.5rem round dot in primary blue with a pulsing opacity
   animation. Badge text: "Building the open financial future".
2. Headline, bold, tight leading, sizes stepping from about 2.25rem on small screens to
   3rem at medium and 3.75rem at large, bottom margin 2rem. Copy: "OUR PRIME DIRECTIVE
   IS TO " then a gradient-text span "WIDEN HUMAN FLOURISHING" then ".". The gradient
   runs through the primary blue family; exact stops were not recorded, so use a smooth
   blue-to-cyan gradient and do not claim measured stops.
3. Supporting paragraph in the technical face, extra-large rising to 1.5rem at medium,
   muted colour, relaxed leading. Copy, all caps: "TO LIFT OUR SPECIES TOWARD THE
   HEIGHTS IT IS DESTINED FOR, USING TECHNOLOGY AS A LEVER."

Right column: flex-1, relative, full width up to about 28rem, square aspect ratio,
centred content. Behind the artwork, an absolutely positioned full-size round blob in
primary blue at 20 percent opacity blurred by about 100px. The artwork itself is a
labelled placeholder box, "Placeholder: floating astronaut illustration", full width,
auto height, object-contain behaviour, large 1.5rem corner radius, deep drop shadow,
with a continuous gentle float animation (see motion table).

## §5 Ecosystem section
Standard container, 6rem vertical padding. Header row: flex column on small screens,
row at medium, justified space-between, items aligned to the end, bottom margin 4rem,
gap 1.5rem. Left block: heading "Our Ecosystem", bold, 1.875rem rising to 3rem at
medium, bottom margin 1rem. Under it a technical-face paragraph, large size, muted,
uppercase, wide tracking, max width about 42rem. Copy: "LIBERTY ARRIVES QUIETLY, ONE
GREAT PRODUCT AT A TIME." then a line break, then "Build" in semibold primary blue,
" WHAT PEOPLE NEED TO ESCAPE COLLAPSING ", "Monetary Systems" highlighted, ", ",
"Institutions" highlighted, ", AND ", "Decivilisation" highlighted, ".". To the right,
visible only from medium up, a 1px-high horizontal rule that grows to fill space up to
about 20rem, gradient from primary blue at 50 percent opacity to transparent.

Card grid: one column on small screens, two at medium, three at large, gap 2rem. Five
cards, each an anchor to a reserved example destination, opening in a new tab in the
original behaviour; in the replica use https://pelagic-works.example/ plus a fictional
product slug. Card treatment: glass panel, 1rem corner radius, padding 2rem, overflow
hidden, 1px tinted border per card, hover lifts the card upward by 0.5rem with a glow.
Inside, an absolutely positioned gradient wash inset by -0.25rem, blurred, opacity 0,
rising to 20 percent on hover. Content stack, relative, full height flex column:

- Top row, space-between, items start, bottom margin 2rem. Left: a logo well 8rem wide
  by 4rem high, 0.75rem radius, background at 50 percent opacity, hairline white border
  at 5 percent, padding 0.5rem, large shadow, overflow hidden, containing a labelled
  placeholder "Placeholder: product logo" filling the well with object-contain. Right:
  a 2.5rem round chip, white at 5 percent background, white 10 percent border, centred
  external-link arrow icon in primary blue; at rest it is transparent and shifted left
  by 1rem, on card hover it fades in and slides to place.
- Product name heading, 1.5rem bold, bottom margin 0.75rem, turning primary blue on
  hover.
- Description paragraph, technical face, muted, relaxed leading, bottom margin 1.5rem,
  flex-grow so footers align.
- Footer row pinned to the bottom: small semibold text, wide tracking, primary blue at
  80 percent opacity rising to full on hover, label "PRODUCT WEBSITE" plus a small
  right-arrow icon with 0.5rem left margin.

The five fictional products, in order, with their accent hues:
1. "Harbour Exchange" — cyan-to-blue wash, cyan border. Description: "The open exchange
   connecting the flagship asset to everything." Destination
   https://pelagic-works.example/harbour-exchange.
2. "TideScaler" — emerald-to-green wash, emerald border. Description: "Institutional-
   grade scaling solutions for open ledger ecosystems." Destination
   https://pelagic-works.example/tidescaler.
3. "Lantern Pro" — blue-to-indigo wash, blue border. Description: "Advanced machine-
   driven insight for professional market participants." Destination
   https://pelagic-works.example/lantern-pro.
4. "Lantern Individual" — purple-to-pink wash, purple border. Description:
   "Democratising institutional analysis tools for individual investors." Destination
   https://pelagic-works.example/lantern-individual.
5. "Drift Treasury" — orange-to-red wash, orange border. Description: "Next-generation
   liquid asset management on open rails." Destination
   https://pelagic-works.example/drift-treasury.

## §6 Backers strip
Full-width band, 6rem vertical padding, card-surface colour at 30 percent opacity,
top and bottom hairline borders in white at 5 percent. Inside the standard container:
centred eyebrow heading "Backed By" in the display face, semibold, 1.5rem rising to
1.875rem at medium, muted colour, widest tracking, uppercase, bottom margin 3rem.
Below, a wrapping flex row, centred, items centred, gap 3rem rising to 4rem at medium,
whole row at 60 percent opacity. Eight backer logo placeholders, each labelled
"Placeholder: backer logo", height 2rem rising to 3rem at medium, object-contain,
greyscale at rest and full colour on hover. No backer names are shown.

## §7 Team section
Standard container, 6rem vertical padding. Centred header, bottom margin 4rem: heading
"Team", bold, 1.875rem rising to 3rem at medium, bottom margin 1rem; supporting line in
the technical face, large, muted, max width about 42rem centred: "Product, Growth &
Deep Ledger & Machine Expertise".

Grid: two columns on small screens, three at medium, four at large, five at extra-large,
gap 2rem. Twenty people. Each cell is a centred flex column, text centred, pointer
cursor, acting as a hover trigger. Portrait: round frame 7rem square rising to 9rem at
medium, overflow hidden, bottom margin 1rem, 2px border white at 10 percent turning
primary blue on hover; inside a labelled placeholder "Placeholder: portrait" filling
the frame, object-cover, greyscale at rest, colour and scaled to 110 percent on hover.
Name below in the display face, bold, large rising to extra-large at medium. Title
below that in the technical face, extra-small rising to small at medium, primary blue
at 80 percent opacity, small top margin.

Hovering a person opens a popover above the cell, centred, width about 20rem, glass
panel with primary-blue border at 20 percent opacity. Popover content, vertical stack
with 0.75rem gaps: name bold large; title small technical face in primary blue at 80
percent; biography small muted text; a row of two icon links (professional-network icon
and short-post icon) in muted colour turning primary blue on hover, pointing to
https://pelagic-works.example/people and https://pelagic-works.example/social.

The twenty fictional people, name — title — biography:
1. Dr. Maya Hartono — Co-founder, CEO — "Chief executive and co-founder, leading an
   open-finance platform focused on custody-free, cross-network settlement. Physician
   turned founder with several eight-figure software ventures behind her."
2. Tomas Berg — Co-founder and Business Development — "Co-founder driving strategic
   partnerships and growth for the cross-network ecosystem."
3. Priya Nair — Co-founder and CTO — "Co-founder and chief technologist leading the
   engineering team building bridge-free multi-network infrastructure."
4. Jonas Feld — Chief Marketing Officer — "Chief marketing officer focused on global
   brand strategy and market expansion."
5. Clara Voss — Head of Business Development — "Head of business development scaling
   the institutional and retail partnership network."
6. Amara Osei — Head of Growth — "Head of growth driving user acquisition and community
   expansion initiatives."
7. Dmitri Kovac — Head of Community and Ecosystem — "Building and nurturing the global
   developer and user ecosystem."
8. Arjun Mehta — Head of Machine Intelligence — "Leading machine-intelligence
   integration and development for the analytics products and smart infrastructure."
9. Ruth Callahan — Senior Protocol Engineer — "Senior engineer specialising in the
   flagship asset and its fast-payment network infrastructure."
10. Eoin Murphy — Senior Research and Development — "Senior research lead focused on
    advanced scaling solutions and cryptography."
11. Vikram Rao — Senior Protocol Engineer — "Senior engineer building robust ledger
    architecture and cross-network protocols."
12. Pavel Orlov — Senior Smart-Contract Engineer — "Smart-contract specialist bridging
    flagship-asset liquidity and programmable ecosystems."
13. Samir Haddad — Network Design and Modelling — "Architecting open network models
    and incentive structures."
14. Yusuf Karim — Wallet and Extension Engineer — "Developing seamless wallet
    experiences and browser extensions for users."
15. Farah Aziz — Mobile Engineer — "Leading mobile development to bring the exchange
    to phones."
16. Evan Brooks — Senior Protocol Engineer — "Specialising in fast-payment network
    integrations and core development."
17. Ingrid Halvorsen — Payments Engineer — "Engineer developing scalable second-layer
    payment solutions."
18. Pablo Reyes — Head of Product Design — "Designing intuitive user experiences for
    complex open applications."
19. Helen Marsh — Compliance Officer — "Ensuring regulatory compliance across global
    jurisdictions for operations."
20. Ananya Iyer — Full-stack Developer — "Building robust full-stack applications to
    power the ecosystem."

## §8 Careers panel
Container narrower than standard, max width about 64rem, 6rem vertical padding, text
centred. One glass panel, 1.5rem corner radius, padding 3rem, relative, overflow
hidden, border primary blue at 20 percent opacity. Behind the content, an absolutely
positioned gradient wash inset by -0.25rem at 10 percent opacity, primary blue to
purple, heavily blurred. Content stack: heading "Careers", bold, 1.875rem rising to
3rem at medium, bottom margin 1.5rem. Paragraph, large rising to extra-large at medium,
technical face, muted, bottom margin 2.5rem, max width about 42rem centred: "We are on
a mission to widen access to open money and are rapidly expanding our team. If you share
the vision, join the movement!" Button: inline-flex centred, fully rounded, primary
blue background, near-white text, padding 2rem horizontal and 1rem vertical, semibold
large text, large shadow tinted primary blue at 25 percent; label "View Careers" plus a
right-arrow icon. On hover it fades to 90 percent opacity and scales to 105 percent.
Destination https://pelagic-works.example/careers. A contact line may sit under the
button in small muted technical text: hello@pelagic-works.example.

## §9 Footer
Full width, vertical padding 2rem, text centred, top hairline border white at 10
percent, top margin 2.5rem, glass-panel treatment. One line, small technical-face muted
text: the copyright symbol, the current year generated at runtime, then "Pelagic Works,
Inc. All rights reserved." No footer links, columns, social icons or newsletter field.

## §8A Motion Table
Rendered capture evidence (desktop 1440 by 900 and mobile 390 by 844) confirms the
timings below; terminal stylesheet and script literals agree where both exist. Capture
totals: desktop 533 raw animation events, 318 started, 286 genuine after excluding 32
interrupted or zero-duration transition fragments; mobile 381 raw, 199 started, 196
genuine after excluding 3 interrupted fragments. No spinner, loader, skeleton or
consent-widget animation was present to exclude. Easing for scripted reveals is
ease-out; CSS transitions use cubic-bezier(0.4, 0, 0.2, 1); the two infinite loops are
linear at the effect level with their shape in the keyframes.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Page load | Hero badge | Fade in while rising 20px | 800ms | 0ms | ease-out |
| Page load | Hero headline | Fade in while rising 20px | 800ms | 100ms | ease-out |
| Page load | Hero supporting paragraph | Fade in while rising 20px | 800ms | 200ms | ease-out |
| Page load | Hero illustration placeholder | Fade in while scaling from 90 percent to 100 percent | 1000ms | 300ms | not recorded |
| Always, looping | Hero badge dot | Opacity pulse | 2000ms | 0ms | linear |
| Always, looping | Hero illustration placeholder | Float up 20px and back | 6000ms | 0ms | linear |
| Scroll into view, once | Each ecosystem card | Fade in while rising 30px | 500ms | 0ms, 100ms, 200ms, 300ms, 400ms by card order | ease-out |
| Scroll into view, once | Each team cell | Fade in while rising 20px | 500ms | 0ms to 400ms in 100ms steps, repeating every five cells | ease-out |
| Hover | Ecosystem card | Lift up 8px, glow shadow grows | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Card gradient wash | Opacity 0 to 20 percent | 500ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Card arrow chip | Fade in, slide right 16px into place | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Card title and footer label | Colour to primary blue | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Backer logo placeholder | Greyscale to colour | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Team portrait placeholder | Greyscale to colour, scale to 110 percent | 500ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Team portrait frame | Border colour to primary blue | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover open | Team profile popover | Fade in, zoom from 95 percent, slide from below | 150ms | 0ms | linear |
| Hover close | Team profile popover | Fade out, zoom to 95 percent | 150ms | 0ms | linear |
| Hover | Popover icon links | Colour to primary blue | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Careers button | Opacity to 90 percent, scale to 105 percent | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |

Anything not listed here, including header behaviour on scroll beyond stickiness,
keyboard-focus timing for popovers, and reduced-motion handling in the original, is
not recorded. Do not invent durations for it.

## Responsive
Measured breakpoints in the homepage stylesheet are min-width 40rem, 48rem, 64rem and
80rem, matching the small, medium, large and extra-large steps used above. Below
48rem the hero stacks with text first and the square illustration under it, the
ecosystem header stacks and its gradient rule disappears, cards go single column, the
backers row wraps with smaller logos, and the team grid is two columns with 7rem
portraits. At 48rem the hero becomes two columns, cards go two-up and team three-up. At
64rem cards go three-up, team four-up and the hero headline reaches its largest size.
At 80rem the team grid reaches five columns. Tablet behaviour between 48rem and 64rem
is breakpoint-inferred from the stylesheet classes, not separately observed. Desktop
and mobile rendered behaviour is stated from the capture summary in the motion table;
anything not captured there is not recorded.

## What does not exist
There is no navigation menu, search, language switcher, theme toggle, login, sign-up,
wallet connection, pricing table, statistics band, testimonial, FAQ, blog list, contact
form, map, video, audio, carousel, tab set, accordion, modal dialog, toast, cookie or
consent banner, newsletter field, social feed, or footer link column. The only
interactive elements are the five product cards, the eight backer placeholders, the
twenty team hover popovers with their two icon links each, and the careers button.

## Build
Build one self-contained page. Use semantic landmarks: header, main with five sections
in order (hero, ecosystem, backers, team, careers), footer. Implement the glass panel
as a translucent dark background with a 1px white-at-10-percent border; backdrop blur
was not verified, so do not claim it. Use CSS custom properties for the described
colours and the three literal hex values only. Placeholder boxes must carry their
labels visibly in muted technical-face text on a slightly lighter dark surface with a
hairline border, keeping the stated aspect ratios: square hero artwork, 2:1 logo wells,
round portraits, wide short backer marks. Reveal-on-scroll animations run once per
element. Team popovers appear on hover and on keyboard focus, positioned above the
cell, and must not shift layout. Respect reduced-motion preferences by disabling the
float, pulse and reveal transforms.

## Verify
Check at 1440 by 900 and 390 by 844: header sticks and shows only tile plus wordmark;
hero badge dot pulses, headline gradient phrase renders, illustration placeholder
floats gently; five cards show correct accents, hover lift, wash, chip slide-in and
title colour change; backers are greyscale until hover; twenty team cells in the right
column counts per breakpoint, portraits colourise and scale on hover, popover opens
above with name, title, biography and two icon links; careers button scales and fades
on hover; footer year is current. Confirm no banner, modal or extra section appears,
no external image or font file is required for layout, and every link uses a reserved
example destination.
