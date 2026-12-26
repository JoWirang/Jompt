---
title: Mira Vale — Motion and 3D Illustration Portfolio
sourceUrl: https://sarahoh.info/
siteType: Portfolio
author: agot
tags: portfolio, motion-design, 3d-illustration, gallery, minimal
---

# Mira Vale — Motion and 3D Illustration Portfolio

## Role

You are a senior front-end engineer and interaction designer rebuilding a
minimal motion-design portfolio from a measured specification. Work in
semantic HTML, modern CSS, and vanilla JavaScript, or in a component
framework that compiles to the same rendered result. Every person, client,
project, studio, and sentence in this prompt is fictional. Build the
fictional version exactly as specified; do not import real client names,
real project artwork, real logos, or real links from anywhere else. All
moving and still artwork is a labelled placeholder: animated gradient,
geometric, or character-free abstract blocks with a visible caption naming
the fictional piece.

## Goal

Produce one long white portfolio page for Mira Vale, a fictional motion
designer and 3D illustrator based in the fictional coastal city of
Port Lumen. The page is a stack of project chapters. A huge statement
headline opens the page, then each project gets a title, a row of small
pill-shaped discipline tags, a short paragraph where the measured page has
one, and a freeform collage of rounded media tiles in mixed sizes, some
still, some looping silently. The visual system is deliberately plain:
white field, near-black text, one acid-lime accent, one pure red accent for
active links, and a single grotesque type family doing almost everything.
The artwork placeholders carry all the colour. Measured page height at a
1920 by 1000 viewport is about 7445px; at 390 by 844 it is about 5548px with
no horizontal overflow. There are 44 media items, 13 column sets, 20 column
units, 5 freeform galleries, 4 grid galleries, 2 justified galleries, 1
slideshow gallery, and 1 columnized gallery in the measured markup; mirror
that density rather than tidying it into a uniform grid.

## Rules

- One page of project chapters, with three top destinations: Work,
  Illustration, and About. Project titles and tiles link to fictional
  case-study destinations on the reserved example domain. Contact uses
  hello@miravale.example, and that address must never end a sentence.
- Fictional content only. No real client, product, publication, platform, or
  studio names anywhere. Invent the client list in section 6.
- No prices, rates, or fees are shown. If a builder ever needs an amount,
  spell it in words; never render a currency symbol or a currency code.
- Media are labelled placeholders with captions such as "Placeholder loop:
  a chrome shrimp character bouncing over a lime field". Looping placeholder
  motion must be generated locally with CSS or canvas, never hot-linked.
- A custom cursor is part of the design: a small illustrated pointer over
  the page and a second illustrated pointer over links and media. Supply
  both as local inline SVG data or small generated images, with the standard
  auto cursor as fallback, and disable the custom cursor on touch devices.
- Motion values in section 8A are measured. Implement them literally and
  honour prefers-reduced-motion as specified there.
- Locked projects exist: two chapters carry a lock glyph and no working
  case-study link. Keep them visible but inert, with an accessible label
  explaining that the piece is under embargo.
- Do not add a contact form, a shop, a blog, a newsletter field, a search
  box, or a social feed embed. None of those exist on the measured page.

# Replica Specification

## §1 Palette and type

Palette, measured from the custom stylesheet and confirmed in rendered
computed styles:

- Page field: #FFFFFF. Body text is black at 85 percent opacity, effectively
  #262626 on white, with secondary steps at 75, 60, 40, and 25 percent black
  for captions, rules, and hairlines. A 1px rule uses black at 25 percent.
- Acid-lime accent: #DCFF80. Used for the main pill button background and one
  large pill button background, always with black text.
- Pure red accent: #FF0000. Used for the active page link colour and small
  graphic details such as slideshow arrows. It is a signal colour, never a
  background field.
- Pill tag border: a light grey near #CCCCCC at 85 percent opacity; tag
  background transparent; tag text black at 85 percent.
- Quick-view overlay: white #FFFFFF background, caption text white on a
  black 50 percent pill with 8px radius.
- Project chapter accents live inside the artwork placeholders, not the
  chrome. Two measured examples to echo in placeholder palettes: a green
  #46C661 field with #E6FF12 lettering for one playful chapter, and soft
  greys #F2F2F2 and #EAEAEA behind product-style tiles. Keep chrome white
  and let each placeholder block carry its own saturated palette.

Type system, essentially one family:

- Primary grotesque: a variable grotesque in the Diatype manner. Free
  alternative: Inter Variable or Archivo, weight 400 for almost everything,
  line-height 1.2, letter-spacing 0. The design refuses bold display type;
  scale and space do the hierarchy work.
- Statement headline: 4.2rem, weight 400, line-height 1.0, letter-spacing
  -0.02em, black at 85 percent. It renders at 60.48px on a 1920px viewport
  because the root scale is fluid, and at 67.2px on a 390px mobile viewport
  because the mobile scale factor is 1.2. Reproduce that inversion: type is
  slightly larger, relative to the screen, on the phone.
- Project titles: 2.7rem, weight 400, line-height 1.1, rendering at 38.88px
  desktop and 43.2px mobile.
- Body copy: 1.4rem, weight 400, line-height 1.2. Links inside body copy are
  grey at 85 percent, lightening on hover, no underline except in the about
  and footer contexts where underline is the style.
- Captions: 1.1rem, weight 500, line-height 1.2.
- Pill tags: 1.3rem, line-height 0.7, padding 0.6rem top and bottom, 1.4rem
  right, 1.3rem left, border 0.1rem solid, radius 999rem. Forty-one of these
  tags appear on the measured page; they are the main repeated component.
- Lime pill button: 1.4rem, padding 0.8rem vertical and 1.8rem horizontal,
  radius 999rem, background #DCFF80, black text; on mobile it grows to
  3.2rem so it reads as a banner-like tap target.
- Large lime pill: 2.5rem, background #DCFF80, no border, radius 999rem,
  padding 0.6rem by 1.4rem; mobile size 1.45rem.
- About text: 2.5rem desktop, 1.6rem mobile. Footer header: 4.2rem with
  underlined links. Footer links: 1.4rem. Mobile footer header 2.1rem and
  mobile footer links 3.4rem, again larger on the phone.
- A serif accent in the Guyot Text manner at 3rem exists for rare editorial
  titles. Free alternative: Source Serif or Newsreader. Use it at most once
  or twice; the measured page is overwhelmingly grotesque.

Layout constants: page content padding 3rem on desktop; one measured chapter
variant uses 2.9rem padding with 0.6rem top padding and a white field with
2rem corner radius on its container. Media tiles use border-radius 1rem,
occasionally 0.5rem, with a solid border in black at 85 percent where the
style calls for it. Column sets split chapters into text and media columns
with 1rem gutters. Freeform galleries position tiles by percentage
coordinates with individual scale values; measured scales range from about
17 percent to about 62 percent of the gallery width, with a typical cluster
near 21, 25, 27, 31, 32, 34, 36, and 46 percent. Mobile scale factor 1.2 and
mobile padding offset 0.57, later overridden to 0.37, govern the phone
layout; implement as a root font-size multiplier under the mobile class.

## §2 Header and statement

The header is a pinned bar at the top: the designer name as a text wordmark
on the left, then Work, Illustration, and About links, then a lime pill
button. The active destination link is pure red #FF0000. Links have no
underline; pressing any link, linked tile, or zoomable media drops its
opacity to 0.7 instantly, with no transition, which is a measured behaviour:
a:active, .linked:active, and zoomable media active states set opacity 0.7.
Body-copy links lighten from grey to a lighter grey on hover, also without a
declared transition in the custom stylesheet, so the change is instant.

Below the header, the statement headline spans most of the width in two or
three lines: "Mira Vale is a motion designer and 3D illustrator based in
Port Lumen." followed by a small shrimp glyph or a tiny inline placeholder
illustration of a shrimp character, which is the designer's mascot. Keep the
mascot small, roughly cap-height, sitting on the baseline like punctuation.
The statement is the only h1. Everything after it is project chapters with
h2 titles.

## §3 Project chapter pattern

Each chapter follows the same rhythm, and the repetition is the design:

1. Project title in the 2.7rem grotesque, sometimes wrapping to two lines
   with the discipline words continuing on the second line.
2. A row of pill tags naming disciplines, drawn from a fixed vocabulary:
   Art Direction, Branding, Motion Graphics, Campaign, Editorial, Style
   Frame, Storyboard, Web Design. Tags are inert labels, not filters.
3. An optional short paragraph in 1.4rem body copy, two to five sentences,
   first person, plain-spoken, explaining the role and the work. Some
   chapters have no paragraph, only title, tags, and media.
4. A media collage: freeform tiles at percentage positions and scales, or a
   one-column grid, or a justified row, or a columnized set. Tiles are
   rounded 1rem, most are links to the fictional case study, and looping
   tiles play silently and continuously.
5. An optional text link such as "View Case Study", "View Reel", or "View
   Illustrations", underlined in body-copy style, or a lime pill button for
   the most important destination.

Chapters are separated by large white space, roughly 6rem to 10rem, with no
dividing rules except where a chapter container uses the white rounded
variant. The page must feel like a gallery wall with generous hanging space,
not a feed.

## §4 The chapters, fictionalised

Build twelve chapters in this order, mirroring the measured sequence and
density while inventing every name:

1. Demo Reel. Tags: Art Direction, Motion Graphics. One very wide looping
   placeholder tile, scale near 62 percent, plus a lime pill "View Reel".
2. Bubble Plus. Tags: Branding, Motion Graphics. A freeform collage of five
   tiles at scales 46, 32.06, 25.21, 27.53, and 20 percent, positioned across
   the width with overlapping vertical rhythm, hover-pop enabled, mobile
   grid off, three mobile columns. Link text "View Case Study".
3. Aurora Card Standard. Tags: Branding, Campaign, Motion Graphics.
   Paragraph about defining an identity with motion graphics and 3D
   illustration for a fictional premium bank card, made with a fictional
   studio. Justified gallery of product-style tiles on soft grey.
4. Fernbank. Tags: Art Direction, Branding, Motion Graphic. Paragraph about
   illustration and animation work for a fictional friendly bank, expanding
   its identity. Marked WIP with a lock glyph; no case-study link.
5. Blox. Tags: Art Direction, Branding, Motion Graphics, Campaign. Longer
   paragraph about creative direction for a fictional browser-based 3D
   creation tool: brand identity, guidelines, promotional films, product
   launches, and awareness strategy. Freeform collage, link "Case Study".
6. Illustrations. Tags: Art Direction, Editorial, Motion Graphics.
   Paragraph listing fictional editorial clients. Columnized gallery of
   still placeholder illustrations. Link "View Illustrations".
7. Second Take. Tags: Branding, Art Direction, Motion Graphics. Paragraph
   about identity, motion, web design, and assets for a fictional comedy
   streaming service. Grid gallery, one column, 1rem gutters.
8. Lumen Seed Explorations. Tags: Style Frame, Motion Graphics. Short
   paragraph about early informational design explorations for a fictional
   technology client, with a lock glyph and no link.
9. Waveform Live Event. Tags: Motion Graphics, Style Frame, Storyboard.
   Slideshow gallery: autoplay delay 6 seconds, pause on hover, transition
   speed 1, scrub transition type, top vertical alignment.
10. Pocket Spotlight Series. Tags: Motion Graphics, Style Frame, Storyboard.
    Justified gallery, 1rem gutters, mobile gutter 1rem.
11. Harbor TV Rebrand. Tags: Art Direction, Branding, Motion Graphics.
    Freeform collage with magnetic snap off and hover-pop off.
12. Soundtrack Your Street, Museum of Night Photography, and Even More.
    Three shorter closing chapters, each title, tags, and a small collage,
    the last one acting as a catch-all with a lime pill button.

Placeholder artwork direction per tile: saturated flat colour fields, simple
3D-looking geometric characters built from circles and capsules, chrome or
glossy material hints, big cropped typography fragments, and gentle looping
motion such as bouncing, rotating, or sliding, generated with CSS keyframes
at varied durations between 2400ms and 6000ms. Label every tile with a
caption so the placeholder nature is explicit. Never imitate a real brand
mark, character, or product.

## §5 Galleries and quick view

Freeform galleries position tiles absolutely by percentage x and y with a
scale percentage and a z-order. Hover-pop galleries scale the hovered tile
slightly and raise its z-order; the measured attribute is present on the
first collage and explicitly false on later ones, so enable pop only where
specified in section 4. Grid galleries use one column with 1rem gutters for
large tiles. Justified galleries lay tiles in rows of equal height.
Columnized galleries flow tiles down columns, one column on mobile. The
slideshow autoplays with a 6 second delay, pauses on hover, and scrubs
between slides over its transition speed value of 1, interpreted as 1000ms.

Clicking a zoomable tile opens a quick view: a full-viewport white overlay
with 3rem padding, 10px padding on mobile, the tile centred at large size,
slideshow navigation arrows as 40px white circles with a red arrow glyph,
scale transition 100ms ease-out on the arrow buttons, and a caption pill at
the bottom, white text on black 50 percent, radius 8px, maximum width 50rem,
caption opacity transitioning over 100ms ease-in-out. The quick-view
background fades with opacity 222ms cubic-bezier(0.4, 0, 0.22, 1), and the
media opacity animates over 333ms cubic-bezier(0.4, 0, 0.22, 1). Close on
backdrop click, close button, and Escape. Slideshow navigation parts fade
with opacity 222ms ease-in-out.

## §6 About, clients, and footer

After the chapters, an about block in 2.5rem type: two or three sentences
about the fictional designer, the kind of work sought, and an underlined
email link to hello@miravale.example followed by more text so the address is
never sentence-final, plus an underlined social link to a fictional profile
on the reserved domain. A client list in body copy names invented clients:
a fictional newspaper, a fictional public radio network, a fictional food
magazine, and a fictional good-news publication, presented as one sentence.
Footer: a 4.2rem header line with underlined links, then 1.4rem footer links
for Work, Illustration, About, and the email address. On mobile the footer
header is 2.1rem and footer links grow to 3.4rem. There is no copyright
wall of text, no sitemap columns, and no newsletter field.

## §7 Scroll reveal behaviour

Tiles and chapter blocks reveal as they enter the viewport with a
translate-based scroll animation. Rendered capture records seventy genuine
events of this family: thirty-five on figure elements and thirty-five on
sizing-frame wrappers, each a Web Animation named in the scrollAnimation
family, duration 3000ms, easing linear, delay 0ms, one iteration. The
3000ms linear value is the scroll-linked timeline duration: progress is
tied to scroll position through the viewport, so in wall-clock terms the
movement completes as the tile travels, not after a three-second wait.
Implement with CSS scroll-driven animations where available: each tile
translates from a 48px vertical offset to 0 across its entry range, linear,
with no opacity change for the translate-only variant, matching the captured
names. Fallback: IntersectionObserver adding a class that transitions
transform over 700ms ease-out, which is an approximation and must be
labelled as such in code comments. Stagger comes from tile position in the
collage, not from added delays; delay is 0ms everywhere in capture.

## §8A Motion Table

Source labels: CDP means rendered Animation events captured from the live
page in a headless browser while loading, hovering, and scrolling, with
media requests blocked so the page could settle; CSS means measured
stylesheet values including the custom style block; JS means literals found
in the shipped script bundle. Rendered easing is what the browser reported;
declared easing is what the stylesheet or bundle wrote. Spinner and loader
artefacts from the platform chrome are excluded from the genuine count and
listed separately at the end.

| # | Trigger | Element and property | From to | Duration delay stagger | Easing rendered / declared | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Tile enters viewport | Figure tile transform translateY | 48px offset to 0 | 3000ms scroll-linked, delay 0ms, stagger by position only | linear / linear | Progress tied to scroll through entry range | Platform scroll animation; free alternative CSS view timeline or IntersectionObserver | Tiles in final position, no translation | CDP |
| 2 | Tile enters viewport | Sizing-frame wrapper transform translateY | 48px offset to 0 | 3000ms scroll-linked, delay 0ms | linear / linear | Same scroll linkage as row 1 | Platform scroll animation; free alternative CSS view timeline | Final position immediately | CDP |
| 3 | Press link, tile, or zoomable media | Opacity | 1 to 0.7 while pressed | 0ms, delay 0ms | None, instant / no transition declared | None | Plain CSS active state; free alternative none needed | Same instant state, it is feedback not motion | CSS |
| 4 | Hover body-copy link | Link colour | Grey 85 percent to light grey 85 percent | 0ms, delay 0ms | None, instant / no transition declared | None | Plain CSS hover; free alternative none needed | Same | CSS |
| 5 | Hover tile in hover-pop collage | Tile transform scale and z-order | Scale 1 to about 1.03, raised above neighbours | 200ms, delay 0ms | ease-out family / platform default | None | Platform gallery behaviour; free alternative CSS transform transition | No scale change | CSS attribute plus JS |
| 6 | Slideshow autoplay | Slide position scrub | Current slide to next slide | 1000ms transition, 6000ms autoplay delay, pause on hover | ease-in-out family / scrub type declared | None, timer driven | Platform slideshow; free alternative scroll-snap with timer | No autoplay, manual arrows only | CSS attributes |
| 7 | Open quick view | Overlay background opacity | 0 to 1 | 222ms, delay 0ms | cubic-bezier(0.4, 0, 0.22, 1) / same declared | Locks page scroll while open | Platform quick view; free alternative dialog element with CSS transition | Instant open and close | CSS |
| 8 | Open quick view | Media opacity | 0.001 to 1 | 333ms, delay 0ms | cubic-bezier(0.4, 0, 0.22, 1) / same declared | None | Platform quick view; free alternative CSS transition | Instant | CSS |
| 9 | Hover quick-view caption zone | Caption opacity | 0 to 1 | 100ms, delay 0ms | ease-in-out / ease-in-out | None | CSS transition; free alternative none needed | Caption always visible | CSS |
| 10 | Hover slideshow arrow | Arrow button transform scale | Scale 1 to 1.08 | 100ms, delay 0ms | ease-out / ease-out | None | CSS transition; free alternative none needed | No scale | CSS |
| 11 | Navigate between pages | Whole-page view transition, outgoing and incoming | Opacity 1 to 0 out, 0 to 1 in | Intensity tiers: out 120ms in 160ms, out 175ms in 220ms, out 230ms in 280ms, join offsets -0.75, -0.25, 0.25 | ease-in-out out, ease-in in / same declared | None | View Transitions API; free alternative simple opacity fade on load | No page transition | CSS |
| 12 | Open overlay page | Overlay content opacity, transform, clip | Hidden state to open state | Platform overlay duration token, ease-in-out | ease-in-out / ease-in-out declared as fallback token | Locks background scroll | Platform overlay; free alternative dialog element | Instant | CSS |
| 13 | Always, inside placeholder tiles | Looping placeholder artwork motion, bounce, rotate, slide | Keyframed loops, varied per tile | 2400ms to 6000ms per loop, delay 0ms, infinite | ease-in-out or linear per tile / builder-defined, labelled placeholder | Independent of scroll, pause when off-screen | CSS keyframes; free alternative canvas or Web Animations API | Static first frame | Builder placeholder, not measured |
| 14 | Backdrop appears behind chapter | Backdrop contents opacity | 0 to 1 | 500ms, delay 0ms | ease-in-out / ease-in-out | Sticky within chapter | Platform backdrop; free alternative CSS transition | Instant | CSS |

Excluded artefacts: eight platform spinner events were captured, container
rotate 1568ms linear infinite, fill-unfill rotate 5332ms linear infinite,
and two mask spins at 1333ms linear. Those belong to loading chrome for
blocked media, not to the design, and must not be rebuilt as page features.
Script bundle grep found only platform-level duration literals, values 1,
0.2, 2, and 1.5 in seconds, and platform easing curves including
cubic-bezier(.47,1.64,.41,.8), cubic-bezier(.2,.69,.41,1.12),
cubic-bezier(0.45,0.05,0.33,1), and cubic-bezier(.24,0,.29,1). No stagger
literals exist. Do not invent a spring system for the chrome; the only
genuine page motion is the scroll-linked tile translation plus the small
overlay and slideshow timings above. A large family of platform scroll
keyframes, fade, fly, blur, scale, helix, conveyor, rebound, twist, and
hinge variants at three intensities, exists in the stylesheet, but capture
shows only the translate variants actually firing on this page, so build
only those.

## Responsive

The platform uses a mobile class rather than a long breakpoint list, with a
mobile scale of 1.2 and padding offset moving from 0.57 to 0.37. Behaviour
to reproduce:

- At 390 by 844 the statement renders at 67.2px and project titles at
  43.2px, larger than desktop, with page height about 5548px and no
  horizontal overflow. Body background stays #FFFFFF.
- Freeform collages keep percentage positions where mobile-grid is false;
  the first collage declares three mobile columns as its fallback grid, the
  columnized gallery collapses to one column, and mobile gutters are 1rem,
  or 2rem where declared.
- The lime pill button grows to 3.2rem, the large lime pill shrinks to
  1.45rem, about text shrinks to 1.6rem, footer links grow to 3.4rem.
- Quick view padding drops from 3rem to 10px; slideshow navigation inset
  moves from 20px to 10px, and to 25px inside quick view.
- Custom cursor is disabled on touch; hover-pop and link hover states do not
  apply; pressed opacity 0.7 still applies as tap feedback.
- Scroll-linked tile translation keeps its 3000ms linear scroll mapping at
  every width; with reduced motion it is removed entirely.

## What does not exist

No contact form, no shop or product prices, no blog index, no search, no
filtering by discipline (the pill tags are labels only), no newsletter
field, no social feed embed in the rendered page, no video player chrome
with controls (loops are silent and control-free), no audio player, no
comment system, no login, no cookie banner in the measured markup, no
dark-mode toggle, no language switcher, and no footer sitemap. Locked
chapters have no hidden content behind a password prompt on this page; the
lock is a label. The spinner family in the platform stylesheet is loading
chrome, not a designed feature.

## Build

Build as a single static page. Structure: pinned header, main with the
statement headline and twelve chapter sections, about block, footer. Define
the palette tokens, the type scale with its mobile multiplier, the pill tag
component, the lime buttons, and the tile component first. Implement
freeform collages with absolutely positioned tiles using percentage
coordinates and scale widths, preserving aspect ratios per tile, and supply
the mobile column fallback. Generate placeholder artwork locally: inline
SVG or CSS compositions with saturated fields, simple glossy geometric
characters, cropped letterforms, and per-tile looping keyframes, each with a
visible caption. Implement scroll reveal with CSS view timelines, falling
back to IntersectionObserver. Implement quick view with the dialog element
or a focus-trapped overlay matching the 222ms and 333ms timings. Fonts: one
variable grotesque free alternative with font-display swap, plus the serif
accent only if used. No animation library is required; adding one is a
deviation unless it reproduces the exact values in section 8A.

## Verify

- Load the page: white field, statement headline near 60.48px at 1920px
  width, mascot inline, header pinned, active link red #FF0000.
- Scroll the full page: every tile translates into place with scroll-linked
  linear progress, no opacity fade, no added delay, and no tile is left
  offset after passing.
- Press links and tiles: opacity drops to 0.7 instantly and recovers on
  release. Hover body links: colour lightens instantly.
- Check the first collage: five tiles at 46, 32.06, 25.21, 27.53, and 20
  percent scales, hover-pop raising the hovered tile.
- Open a quick view: background fades 222ms, media fades 333ms, caption
  fades 100ms, arrows scale over 100ms ease-out, Escape closes.
- Watch the slideshow chapter: advances every 6 seconds, scrubs over
  1000ms, pauses on hover.
- Resize to 390 by 844: headline 67.2px, titles 43.2px, no horizontal
  scrollbar, page height near 5548px, lime pill at 3.2rem.
- Enable reduced motion: no tile translation, no autoplay, no looping
  placeholder motion, overlays instant, page transitions removed.
- Search the built files: fictional names only, example-domain links only,
  no currency symbols or codes, no real client or studio names, and every
  artwork tile is a labelled placeholder.
