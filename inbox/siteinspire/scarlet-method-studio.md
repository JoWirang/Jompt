---
title: Scarlet Method Studio
sourceUrl: https://wearemucho.com/
siteType: Agency & Studio
author: tole
tags: branding, agency, portfolio, red, editorial
---

# Scarlet Method Studio

## Role

You are a senior front-end engineer and interaction designer rebuilding a
single-page marketing site for a fictional brand-design studio. You work from
this specification alone. Every name, client, statistic, city, and sentence in
the build is invented for this exercise; do not substitute any real company,
real client, or real project. Where the specification says a value was
measured, reproduce that value; where it says a value is not recorded, choose
a restrained default and do not present it as observed fact.

## Goal

Build one long, confident homepage for "Scarlet Method Studio", a fictional
independent branding studio. The page must feel like a printed annual report
that learned to move: huge grotesque headlines, a disciplined column grid,
near-white paper background, near-black ink, and one hot red family used as
the single accent voice. The visitor journey is: a short manifesto hero, a
full-bleed work carousel, a method statement block, an alphabetised services
index (A to F), a latest-projects grid interrupted by oversized proof
statistics, an impact list, a thinking/news strip, and a contact footer with
two fictional offices. The page should read as a studio that sells clarity:
every section states one idea, in very large type, with generous white space
and almost no decoration beyond red, rules, arrows, and moving imagery.

## Rules

- One page only. No routing, no extra pages, no modal system, no shop, no
  login, no search.
- All copy is the fictional copy supplied in this specification. Do not add
  real-world brand names, real client names, or real place names beyond the
  fictional ones given here.
- Media is shown as labelled placeholder boxes (for example
  `[ Placeholder: carousel film still, 16:9 ]`) with a flat tinted fill and a
  small caption label. Do not hotlink stock photography and do not invent
  image URLs.
- Links are inert placeholders pointing at `#` or at `.example` addresses
  (for example `hello@scarletmethod.example`). Never use a real domain.
- No consent banner, cookie notice, age gate, newsletter pop-up, chat widget,
  or promotional overlay of any kind.
- Colour is restricted to the measured palette in §1. Do not introduce a
  second accent hue; imagery placeholders may use tints of the palette only.
- Type is described by character, not by proprietary name: use a neutral
  grotesque sans for everything, with a contrasting serif italic reserved
  for occasional single-word emphasis if desired.
- Motion follows §8A exactly. Durations marked "not recorded" must not be
  replaced with invented precision in comments or documentation; a sensible
  implementation value is fine in code, but it is your choice, not a fact.
- Respect `prefers-reduced-motion`: disable carousel auto-advance, reveal
  transforms, and hover scaling when it is set.
- The layout must work at 1440×900 and at 390×844 without horizontal
  scrolling, overlapping text, or clipped headlines.

# Replica Specification

## §1 Palette and type

Measured palette (the only colours permitted in the build; seven values):

- Paper white `#fff` — page background and reversed text on red.
- Ink black `#000` — primary text, rules, and footer details.
- Deep signal red `#bc0000` — the darkest red; large fields and the method
  block background.
- Brick red `#db4a41` — mid red; hover states, index letters, accents.
- Bright scarlet `#d11611` — emphasis red for arrows, active states, and
  statistic numerals.
- Soft coral red `#f46864` — lightest red; tints, placeholder fills, and
  gradient steps inside the red family.
- Slate grey `#4a5464` — secondary text, captions, meta labels, and muted
  navigation items.

Use the reds as a family, not as separate accents: a striped or stepped
gradient may move through deep red, brick, scarlet, and coral, but no blue,
green, purple, or yellow may appear anywhere in chrome, text, or UI states.

Typography by character: a clean, neutral grotesque sans-serif with tight
letter-spacing at display sizes and normal spacing at text sizes. Headlines
are sentence case, never all-caps, set very large (display sizes in the
50–80px range on desktop, scaling down fluidly), with line-height close to
1.0–1.1. Body and list text sits around 15–18px; service list items around
25px with roughly 27px line-height; small meta labels around 13px. Weight
contrast is minimal — regular and medium weights carry the page; avoid heavy
black weights. A serif italic may appear for a single emphasised word inside
a headline, but the sans must remain dominant. Numbers (statistics, index
letters) use the same grotesque at display size.

Geometry: corners are essentially square. Small elements may use a 2–5px
radius; pill buttons and circular badges may use a fully rounded radius
(100px or 50%). Hairline rules separate list rows. The grid is a wide
multi-column layout with narrow gutters and large outer margins; content
blocks align to column edges rather than centring.

## §2 Header and navigation

A slim fixed header sits at the top on the paper background. Left: the
wordmark "Scarlet Method" as a compact logotype block (placeholder box
labelled `[ Placeholder: wordmark ]` is acceptable, roughly 88px wide).
Centre/right on desktop: five text links in slate grey — "Method",
"Services", "Work", "Insights", "About" — followed by a "Contact" link.
Links are 16px grotesque; on hover their colour transitions to ink or red
(see §8A). On mobile the links collapse behind a pill-shaped "Menu" button
at the top right, set at a large 28px size; tapping it toggles a full-width
menu panel whose items are large grotesque lines, and the button label
swaps to "Close". The header must not gain a shadow or border beyond, at
most, a hairline. No search icon, no language switcher, no social icons in
the header.

## §3 Hero manifesto

The first viewport is mostly empty paper. A single huge statement, left
aligned, occupies the lower-left or centre-left of the screen:

"We design meaning, value and future for brands."

Set it at display size (toward 80px on desktop), ink black, with the words
"meaning", "value", and "future" optionally picked out in the red family or
serif italic — one treatment only, applied consistently. Beneath it, a
small scroll cue: a downward arrow glyph plus the caption "Scroll to view
our work" in slate grey. The hero contains no photograph, no button, no
badge, and no client logo row. Its power is emptiness plus type scale, so
resist adding anything. On load the hero section fades in as a whole
(opacity transition, §8A); text does not slide, split, or stagger in any
way that was recorded — keep any reveal to a plain fade.

## §4 Work carousel

Immediately after the hero, a full-bleed carousel of featured case studies.
Each slide is a large media placeholder (16:9 or taller, edge to edge) with
an overlaid or directly-beneath caption pair: a fictional client name in
large grotesque and a short tagline under it. Invent five slides, for
example:

1. "Lumenfield" — "Designing daylight"
2. "North Pier Ferries" — "Crossing, calmly"
3. "Velvet Cartel Coffee" — "Owning your ritual"
4. "Atlas & Anvil" — "Built to be believed"
5. "Harbourlight Festival" — "Winds of change"

One slide is visible at a time; the track translates horizontally between
slides over 1000ms with an ease curve (§8A). Slide media scales very
slightly (from about 1.05 toward 1.0, transform origin toward a corner) as
it settles. A thin progress/scrollbar-style indicator may sit under the
carousel; its drag handle fills in scarlet. Provide previous/next affordances
as plain arrow buttons and allow swipe on touch. Auto-advance, if
implemented, must pause on hover, focus, and reduced-motion; its interval
was not recorded, so choose a calm value and do not document it as observed.
Captions truncate gracefully to one line on narrow screens rather than
wrapping into the media.

## §5 Method statement block

A full-width block, deep red field or paper with red type, presenting the
studio's proprietary method under the heading "Unlock your Ideal Brand
Method" with a small circled-copyright-style mark as a graphic accent. Body
copy, two or three lines at large text size:

"It takes understanding to become outstanding. Discover the multi-source
value system that better defines your brand."

A single text link follows: "Learn more →". Hovering the block may scale a
circular cursor badge or disc accent (a round red disc that grows from a
small dot); the recorded behaviour is a scale transition on a circular
inner element, 300ms ease at rest and a longer spring-like 1000ms when
active (§8A). If you implement the disc, keep it decorative, pointer-events
none, and hidden on touch devices. A stepped red stripe motif (vertical
bands cycling through the four reds) may edge this section; it is the one
place a multi-red gradient is welcome.

## §6 Services index A–F

Heading: "Explore our branding and design services", display size, ink.
Below it, six lettered groups in a grid (three columns on desktop, stacking
on mobile). Each group has a large red index letter, a group title, and a
list of three or four service lines in slate grey at about 25px, each line
separated by hairline rules or generous leading:

- A — Analysis: Brand Audit; Brand & Design Benchmark; Market Research &
  Consumer Intelligence.
- B — Brand Strategy: Brand Narrative; Brand Architecture; Brand Voice;
  Culture.
- C — Culture: Internal Branding; Change Management; Recruitment for
  Brands & Design Teams.
- D — Design: Naming & Tagline; Brand Identity & Brand Core; Brand
  Behaviour.
- E — Experience: Motion System & Video Production; Digital Brand
  Environment; Content Strategy.
- F — Future: Brand Launch; Brand Activation; Brand Management.

Hovering a service line shifts its colour from slate grey toward red over
600ms (§8A). The letters A–F are the section's only ornament; do not add
icons. Row text must remain fully legible at 390px width, wrapping to two
lines where needed without colliding with the index letter.

## §7 Latest projects and proof statistics

Heading: "Explore our latest projects". A masonry-like grid of project
cards: media placeholder on top, fictional client name and one-line
descriptor beneath. Invent at least eight projects across sectors (museum,
mobility, food, finance, sport, publishing, technology, hospitality), each
with a two-to-five-word tagline, for example "Civic Museum — A flexible and
open identity", "Ride One Bicycles — Ride the one", "Triple Ledger — AI for
commerce", "Night Market Hotels — The mystery of light".

Interrupting the grid at irregular intervals are three oversized proof
statements, each pairing a huge numeral with a sentence and a "Discover
more →" link:

- "250+" — "Scarlet Method has transformed more than 250 brands."
- "72%" — "Scarlet Method has a 72% client return rate."
- "28K" — "Scarlet Method works with companies of up to 28K employees."

Numerals are display size (60–80px), scarlet or ink; the sentence sits
beside or beneath at 25px. A "More work" text link with an arrow closes the
grid. Cards lift or scale their media slightly on hover (transform, 600ms
family, §8A); the card frame itself does not gain a shadow. Lazy-loaded
card media fades in on entry (opacity, §8A); placeholders should mimic this
with a plain fade, never a shimmer skeleton.

## §8 Impact list

Heading: "Impact your company through brand design". Six short benefit
lines, each a row with a hairline rule above it, set at 25–32px:

- Connect with customers & employees
- Obtain brand credibility for your vision
- Organise a brand ecosystem to boost your business model
- Reach a broader audience with a memorable brand
- Build trust and credibility with a strong brand
- Achieve a high brand value

A closing line, "Join the club", acts as a text link. Rows may reveal with
a clipped text rise on scroll (overflow hidden wrapper, inner text
translating up); the exact reveal duration for these rows was not isolated
from the general 600ms transition family, so use that family and mark it as
an implementation choice. Hovering a row recolours its text toward red.

## §8A Motion Table

Motion was reconciled from rendered animation events first, then measured
stylesheet values, then script literals. Only genuine interface motion is
listed. Excluded from the counts and from this table: a loader-screen
keyframe sequence, near-zero-duration style flips (under 10ms), media-player
chrome animations, and any consent-related element (none is built). Where a
duration could not be isolated, it is written as "not recorded" and must not
be invented.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Hero section | Opacity fade-in of the whole section | 1300ms | ease family (exact curve not recorded) |
| Page load / scroll into view | Late sections (carousel, method, services, projects, impact, contact) | Section opacity fade-in, one per section | 1300ms | ease family (exact curve not recorded) |
| Carousel advance | Slide track | Horizontal translate between slides | 1000ms | ease |
| Carousel advance | Slide media | Scale settle from about 1.05 toward 1.0 | 1000ms | ease |
| Hover | Header nav links and wordmark | Colour change slate → ink/red | 600ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Service list lines | Colour change slate → red | 600ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Project card media | Slight scale/translate | 600ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover | Method block disc accent | Scale growth of circular inner element | 300ms at rest; 1000ms spring-like when active | ease; long spring curve when active |
| Scroll into view | Impact / reveal rows | Clipped text rise (transform) with colour settle | 600ms family (row-specific value not recorded) | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll into view | Lazy card media | Opacity fade-in | not recorded | not recorded |
| Menu tap (mobile) | Menu panel / button label swap | Panel reveal; label "Menu" ↔ "Close" | not recorded | not recorded |
| Page transition | Outgoing page container | Opacity fade | 400ms | not recorded |
| Page transition | Incoming container children | Opacity fade | 1300ms | not recorded |
| Continuous | Carousel scrollbar handle | Transform fill | 400ms after a 1000ms delay | not recorded |

Notes: the dominant transition in the build is 600ms with
cubic-bezier(0.4, 0, 0.2, 1), applied to colour and transform on interactive
text and media. The 1000ms ease family belongs to the carousel. The 1300ms
family belongs to section-level opacity. Script-driven scroll animation
exists in the reference behaviour, but individual script tween durations
were not isolated; do not fabricate per-element script timings. Nothing on
the page loops infinitely in the genuine set: no marquees, no pulsing
badges, no rotating seals.

## §9 Thinking strip

Heading: "What's on our mind", with three category words beside it —
"Latest", "Thinking", "News", "Culture" — as plain text links. Three
article cards follow: media placeholder, category label in slate 13px, and
a headline at 25–32px. Invent headlines in the studio's voice, for example
"Turning one of the region's most respected publishing houses into a
contemporary cultural brand", "A refreshed identity, revealed live on
stage", and "Making the extraordinary understandable". A short manifesto
line closes the section: "We transform brands through innovative design and
creative strategy." Cards behave like project cards on hover (media scale,
600ms family).

## §10 Contact footer

The footer opens with a large invitation: "Let's talk about your brand",
display size, followed by a "Contact us" pill or arrow link. Then two
fictional office blocks side by side (stacking on mobile):

- "Northgate Office" — 12 Paper Street, Northgate; +00 000 000 000.
- "Harbour Office" — 48 Lantern Row, Harbour District; +00 000 000 000.

Beneath, a contact directory in columns: New Business
(`northgate@scarletmethod.example`, `harbour@scarletmethod.example`),
Press & Media (`media@scarletmethod.example`), Jobs & Internships
(`careers@scarletmethod.example`). A "Follow" row and a "Subscribe" email
field with a plain submit button may appear; the form is inert and must not
post anywhere real. The legal line reads "Legal Notice · Privacy Policy ·
Cookies Policy" as inert text links, and the copyright line reads
"© 2026 Scarlet Method Studio". Footer background stays paper white with
ink text, or inverts to ink with paper text — choose one and keep red for
links and the invitation arrow only. No map embed, no social icon row
beyond text links.

## Responsive

Breakpoints in the measured stylesheet cluster around 400, 480, 500, 767/
768, 1023/1024, 1365/1366, 1600, and 2000px; you do not need all of them,
but behaviour must change sensibly at tablet (~768px) and desktop (~1024px)
widths. At 390×844: the header collapses to wordmark plus Menu pill; hero
type scales down fluidly but stays the largest text on screen; carousel
slides remain full-bleed with captions beneath; services stack to one
column with letters above their lists; project grid becomes one column (two
only if cards stay legible); proof numerals stay oversized; office blocks
stack; the subscribe field goes full width. Page height grows substantially
on mobile — that is expected; do not compress sections to fit. Honest
limits: exact per-breakpoint type sizes, grid column counts at intermediate
widths, and menu-panel animation timing were not recorded; choose clean
values and do not claim they were observed. Test specifically that the
25px service lines, the hero statement, and the proof numerals never
overflow or clip at 390px.

## What does not exist

No consent or cookie banner. No loader, preloader, spinner, skeleton
screen, or progress bar as a designed feature. No pop-ups, modals, chat
widgets, or exit-intent overlays. No search, login, account, cart, checkout,
pricing table, FAQ accordion, testimonial slider, logo marquee, awards row,
team grid, or map. No dark-mode toggle. No second accent colour. No
photography: every image or film is a labelled placeholder box. No real
brand, client, person, city, email, or link anywhere in the build.

## Build

Deliver a single self-contained page (one HTML file with embedded CSS and
JS is ideal). Use semantic landmarks: header, nav, main, section per §3–§9,
footer. Implement the carousel with a translating track, arrow buttons,
touch swipe, and keyboard focus support; pause auto-advance on hover, focus,
and reduced-motion. Implement section fade-ins and row reveals with an
intersection observer adding a class; transitions themselves live in CSS
using the §8A durations and easings. Implement the mobile menu as a button
toggling a panel and swapping its label between "Menu" and "Close", with
`aria-expanded` kept in sync. Placeholder media boxes carry a visible label
and a palette tint, preserve their aspect ratio at every width, and fade in
when scrolled into view. Keep JavaScript minimal and dependency-free; no
framework is required. All interactive elements must be reachable by
keyboard with a visible focus style in scarlet.

## Verify

Check, in order: (1) the page renders at 1440×900 and 390×844 with no
horizontal scroll and no clipped display type; (2) only the seven §1
colours appear in the stylesheet; (3) header links, service lines, and card
media use the 600ms cubic-bezier(0.4, 0, 0.2, 1) transition, the carousel
uses 1000ms ease, and section fades use 1300ms; (4) no duration in code
comments or docs is claimed as measured unless it appears in §8A; (5) the
mobile menu opens, closes, and swaps its label; (6) every link is `#` or a
`.example` address and every email ends in `.example`; (7) no consent
banner, loader, pop-up, or real-world name appears anywhere; (8) with
reduced-motion enabled, the carousel does not auto-advance and reveals are
instant; (9) keyboard tab order follows the visual order and focus is
visible throughout.
