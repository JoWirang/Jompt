---
title: Harlow & Venn — Buildings for Work
sourceUrl: https://gkc.ca/en
siteType: Real Estate & Architecture
author: tole
tags: architecture, dark hero, editorial grid, menu drawer, scrolling words
---

# Harlow & Venn — Buildings for Work

## Role

You are a senior front-end engineer rebuilding the homepage of a fictional
architecture practice, "Harlow & Venn", which designs warehouses, workplaces
and cold-storage buildings for invented clients in invented towns. Every name,
project, statistic, date and sentence below is invented placeholder copy.
Build exactly what is described; borrow nothing from any real firm.

## Goal

A single long homepage that feels like a printed annual report crossed with a
film title sequence: a full-viewport dark video hero, then alternating white
editorial sections separated by hairlines, oversized project tiles, a client
logo wall, one giant two-word scrolling statement, a news list, a closing
call to action, and a three-office footer. The page should feel quiet,
precise and confident — motion is slow, eased and architectural, never bouncy.

## Rules

- Fictional content only. Contact links use `.example` addresses, for example
  `hello@harlowvenn.example` and `https://harlowvenn.example/contact`.
- All photography and video are labelled placeholder boxes (for example
  "[Placeholder: aerial view of a distribution centre at dusk]") with the
  aspect ratios given; do not hotlink real media.
- No cookie banner, consent dialog, newsletter popup or marketing overlay of
  any kind.
- Respect `prefers-reduced-motion`: collapse the long transitions to instant
  state changes.
- Keep every interactive element keyboard reachable with a visible focus ring.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used exactly as written:

- Ink navy-black `#151f26` — primary text, dark section background, hero base.
- Signal blue `#1444f0` — the single accent: hover floods, active states,
  button panels.
- Mid grey `#a2a2a2` — hairline rules, secondary text, logo wall tint.
- White `#ffffff` — page background and text on dark.
- Slate `#3a4349` — hover text and muted dark-surface detail.
- Deep panel `#1b2831` — raised surfaces on the dark theme.
- Hairline light `#d9d9d9` — disabled and skeleton states only.

Type is by character, not by name: a neutral grotesque sans with tight
letter-spacing (about -0.02em to -0.04em at display sizes) for everything,
plus a condensed uppercase sans for small labels, menu items and eyebrow text.
Display sizes are fluid: hero/headline scale clamps roughly 50–150px, section
headings 35–55px, sub-headings 30–35px, body 18px, secondary 16px, small
14px. Line-height is tight at display sizes (about 1.0) and about 1.23 for
body text. Layout grid: 20px page margins, 20px gutters, 16 columns on
desktop collapsing to 4 on small screens; header height about 70px.

## Header and menu drawer

A slim header sits over the hero: wordmark "Harlow & Venn" at left, a
"Menu" button with a two-line burger at right. While the dark hero is in
view the header text is white; once scrolled past, a fixed white header
slides down from above (it rests translated -100% and hidden until needed).
Opening the menu does not cover the whole screen: a drawer about a quarter
of the viewport wide (minimum about 332px) slides in from the right while
the header shifts left by the same width. Inside the drawer, stacked large
links — Studio, Approach, Expertise, Sectors, Sustainability, Careers,
Offices, News — rise 10px and fade in with a short stagger, followed by a
language switcher ("English / Français" as inert text links) and social
links. A full-width "Contact us" button anchors the drawer bottom. Closing
reverses the slide; items reset only after the drawer has left.

## Hero

Full-viewport dark section. A muted looping background video placeholder
fills the frame under a bottom-up ink gradient that deepens as you scroll.
Bottom-left, a balanced headline of at most about 16 characters per line:
"Where ambition meets action" set in white at the largest fluid size, with
a small condensed eyebrow above it reading "Harlow & Venn — Architecture".
A pill button "Discover the studio" sits under the headline; clicking it
opens a full-screen video player overlay (placeholder film, timeline
progress bar along the bottom, play/pause and sound controls, and a "Close
player" button top-right) that closes back to the hero. Along the
bottom edge, a news carousel strip shows three invented headlines one at a
time ("Interiors team grows again", "A new partner joins the studio",
"Notes on designing for winter") with Previous/Next controls and a thin
progress indicator; each slide is a text link with a "Read more" affordance.
A "Skip to main content" link is present for keyboard users.

## Expertise statement and featured projects

White section opened by a hairline. A large two-line statement — "The
creativity, expertise and strategic insight to reach your goals." — with a
smaller supporting line "We stay focused on what your operation needs." and
a button "Our areas of expertise". Below, an asymmetric project grid mixing
two oversized statistic blocks ("+3M sq. ft. designed and built each year",
"$1.4B combined construction value" — invented figures) with four featured
project tiles. Each tile: a tall image placeholder (roughly 1340×1460
portrait crop; one tile may run full-width at roughly 1920×1200), project
name, sector tags in condensed uppercase, and a year. Invented examples:
"Northgate Distribution Centre" (Distribution, Workplace, Cold Storage —
2023), "Alder Works Head Office" (Office, Workplace — 2024), "Harbourline
Head Office" (Workplace, Office — 2021), "Frostfield Cold Storage"
(Distribution, Cold Storage, Industrial — 2024). Hovering a project row
floods its background with signal blue and turns the text white.

## Portfolio push

A tall white band (minimum height about min(780px, 54vw)) with a heading
"Our portfolio speaks for itself.", a sub-line "See what long collaborations
produce.", and a "See our projects" button. Generous empty space is the
point; do not add extra cards here.

## Client wall and testimonial

Hairline-topped section, heading "A sample of our long-standing clients."
(max-width about 500px), then a grid of eighteen invented client wordmarks
rendered as grey text logos in placeholder cells, each cell a link with an
accessible "Visit website" label; logos sit in greyscale and colourise or
darken on hover. Under the wall, a testimonial tile: a large quote —
"Their strategic input saved us time and money on every phase." — attributed
to an invented person, "M. Aubert, Vice President, Construction", set at
sub-heading size with a giant opening quote mark.

## Scrolling words — vision

The signature section. Two enormous words, "Our" and "Vision", set at a
fluid size clamping roughly 50–230px in mid grey, capitalised, stacked in a
sticky frame while the section scrolls through about two viewport heights;
the words drift/translate with scroll progress so the second word arrives as
the first leaves. Beneath them, a wide image placeholder (960×600) with a
centred circular play-style call to action labelled "Our approach" that
settles into place as it enters view. The image reveals through a clip-path
mask (see motion table) with a dark overlay at about 20% opacity.

## News listing

Hairline-topped white section, heading "In the news", three article rows.
Each row: date, sector tag, headline, thumbnail placeholder and a "View
more" affordance. Invented items: "Panelised walls speed up a distribution
expansion" (18 Feb 2025, Distribution), "Colour in the warehouse: wayfinding by paint" (12 Mar 2025, Office), "Redefining industrial architecture"
(2 Sep 2025, Industrial). A "See all news" button closes the section.
Rows flood signal blue on hover like the project tiles.

## Closing call to action

A final push band: heading "Let's explore the possibilities together.",
supporting line "Want to discuss how we can create value for your
operation?", and a prominent "Let's talk" button linking to
`https://harlowvenn.example/contact`.

## Footer

Hairline-topped footer. Top row: wordmark with the tagline "Where ambition meets action", primary nav (Studio, Approach, Expertise, Sectors,
Sustainability, Careers, Offices, News), social links (Instagram, LinkedIn,
YouTube as text links to `.example` URLs), and the language switcher.
"Offices" block lists three invented studios — "Northport", "Lakeshore",
"Westhaven" — each with an invented street address and phone number in
555 format. Bottom row: "Contact us" button, "Privacy policy" link, and a
small credit line "Website by Studio Example". No cookie-preferences link.

## §8A Motion Table

Priority used: rendered capture first, then measured stylesheet values, then
script literals. Anything not observed is "not recorded" — do not invent
timings for it.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load | Hero headline | Rises and fades in after a 300ms delay | 1000ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| Page load | Preloader overlay | Fades out, then visibility hidden | 600ms | cubic-bezier(0.38, 0.005, 0.215, 1) | measured CSS |
| Menu open/close | Drawer, header shift | Translate X by drawer width | 1000ms | cubic-bezier(0.23, 1, 0.32, 1) | measured CSS |
| Menu open | Nav items | Rise and fade, staggered (observed delays from about 400ms upward per item) | 600ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| Scroll into view | Masked images/video | Clip-path inset opens; inner media scales 1.3 → 1 and fades in; dark overlay fades | 1800ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| Scroll into view | Lazy images | Opacity 0 → 1 once loaded | 250ms | linear | measured CSS |
| Hover | Project/news rows | Background flood to accent, text to white | 500ms | cubic-bezier(0.38, 0.005, 0.215, 1) | CDP rendered |
| Hover | Buttons | Panel wipe; inner colour change after about 50ms delay | 300ms | cubic-bezier(0.38, 0.005, 0.215, 1) | CDP rendered |
| Hover | Links | Colour transition | 300ms | cubic-bezier(0.38, 0.005, 0.215, 1) | measured CSS |
| Scroll | Hero gradient | Opacity follows scroll progress variable | not recorded | not recorded | measured CSS (progress-driven) |
| Scroll | Giant vision words | Translate with scroll progress over ~200svh | not recorded | not recorded | measured CSS (progress-driven) |
| Carousel | News slides | Track translates to next/previous slide | 400ms | ease | CDP rendered |
| Scroll into view | News rows / section titles | Rise and fade after a 300ms delay | 1000ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| Scroll | Fixed header | Slides down/up; visibility toggles after the move | 1000ms | cubic-bezier(0.23, 1, 0.32, 1) | CDP rendered |
| Player open | Video overlay timeline | Progress bar height/transform settle | 250–300ms | cubic-bezier(0.165, 0.84, 0.44, 1) | CDP rendered |
| Idle | Skeleton placeholders | Pulsing loading shimmer, infinite | 1000ms | ease-in-out | measured CSS |

Shared timing scale for any additional micro-interactions: 150ms / 250ms /
300ms / 500ms / 750ms / 1000ms, default easing
cubic-bezier(0.23, 1, 0.32, 1), colour easing
cubic-bezier(0.38, 0.005, 0.215, 1).

## Responsive

Breakpoints at 500px, 700px, 1000px, 1200px and 1400px, with hover-only
styles gated behind `(hover: hover)`. Below 700px the grid drops to 4
columns, project tiles stack full-width, the client wall becomes two
columns, the menu drawer takes most of the viewport width, and the giant
vision words clamp to their 50px floor. Between 700px and 999px tiles pair
up two per row. Fluid type and the 20px margins/gutters hold at every size.
Evidence note: rendered evidence was captured at 1440×900 and 390×844
only; stylesheet breakpoints were measured directly, and behaviour at
widths between those two viewports is inferred from the stylesheet, not
separately observed.

## What does not exist

No pricing, no e-commerce, no search, no account or login, no comment
system, no cookie/consent banner, no newsletter popup, no chat widget, no
dark-mode toggle (dark surfaces are fixed sections, not a theme switch),
and no autoplay sound — hero video is muted and decorative.

## Build

One self-contained page: semantic header/nav/main/footer, CSS custom
properties for the palette and timing scale above, fluid `clamp()` type,
CSS grid for projects/clients/news, a transform-based drawer, an
IntersectionObserver (or scroll-progress listener) driving the mask reveals
and the vision words, and a simple index-based carousel for the hero news
strip. Placeholder boxes carry visible labels and the aspect ratios given.
No external fonts, images or scripts are required.

## Verify

Check: hero fills the viewport with white text legible over the gradient;
menu drawer slides in about one second with staggered items and the header
shifts with it; project and news rows flood blue on hover; masked images
reveal over about 1.8 seconds when scrolled into view; the two giant words
move with scroll through their tall section; at 390px wide nothing
overflows horizontally and tiles stack; keyboard focus is visible
everywhere; reduced-motion removes the long transitions; and no consent or
popup element exists anywhere in the DOM.
