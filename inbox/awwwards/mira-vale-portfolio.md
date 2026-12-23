---
title: Mira Vale — Designer and Creative Developer
sourceUrl: https://rekhchandsahu.com/
siteType: Portfolio
author: tole
tags: portfolio, grid, editorial, motion, case-studies
---

# Mira Vale — Designer and Creative Developer

## Role

You are a senior front-end developer and interaction designer rebuilding a
single-page personal portfolio for a fictional independent designer and
creative developer. Work from this specification only. Recreate the layout,
grid logic, typography character, colour themes, section order and motion
behaviour described here, with entirely fictional names, project titles and
copy. Do not fetch, copy or reference any real person's identity, projects,
photographs, videos, logos or writing.

## Goal

Build one long, playful but disciplined portfolio homepage that proves two
things at once: the owner can design clean interfaces, and the owner can
build them with thoughtful motion. The page opens with a short loader, then
a huge name set inside a visible square-tile grid, four large featured case
studies, a dense index of thirteen smaller projects, a short about
statement, two colour-changing service chapters (Design, then Development),
and a footer that repeats the giant name above contact links and a live
clock. Small delights — a year odometer, star tiles, social tiles, a sound
toggle and a hidden mini-game tile that opens a modal — sit inside the same
grid so the whole page feels like one constructed system rather than a
stack of unrelated sections.

## Rules

- Fictionalise everything: the person is Mira Vale; every project, client,
  tag, email and link in this specification is invented. Use only
  `.example` addresses and links, for example `hello@miravale.example` and
  `https://social.example/miravale`.
- Media are labelled placeholder boxes only: a box reading
  `[Project cover image]`, `[Project preview video]`, `[Portrait image]`,
  `[Star icon]` or `[Social icon]`, each with a quiet neutral fill, a thin
  border and centred mono caption text. Never hotlink real imagery.
- No cookie banner, consent bar, marketing popup, newsletter modal or
  discount offer exists in this build. Do not add one.
- The square tile is the unit of the whole design. Hero, project index,
  services and footer all align to the same column grid and hairline
  borders; do not introduce free-floating cards with drop shadows.
- Colour changes are thematic, not decorative: the page starts in a
  near-black-on-white theme, shifts to a deep slate-blue theme for the
  Design chapter, then to a deep brick-red theme for Development. Text,
  borders, tiles and backgrounds transition together.
- Motion must be purposeful and measured. Use only the durations and
  easings in §8A; anything marked "not recorded" stays a simple fade or is
  omitted rather than given an invented timing.
- Respect reduced-motion preferences: disable the loader sequence, the
  odometer roll, parallax and scrubbed travel, and show final states.
- Keep all interactive elements keyboard reachable with visible focus, and
  give the sound toggle and mini-game tile honest accessible labels.

# Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used as theme tokens:

- Near-black ink `#030303` — primary text and borders in the opening theme.
- Soft charcoal `#232323` — secondary ink, muted labels, hover states.
- Pure white `#fff` — page background and tile fill in the opening theme.
- Off-white tile `#fdfdfd` — subtly raised boxes against the white ground.
- Deep slate blue `#2b5164` — primary ink of the Design chapter theme,
  paired with a warm stone background described in words only.
- Deep brick red `#90211d` — primary ink of the Development chapter theme,
  paired with a warm cream background described in words only.
- Deep forest green `#244c20` — an alternate theme ink held in reserve for
  hover accents and the mini-game modal; its companion background is a pale
  blush, described in words only.

Borders are hairlines: a very light neutral line at rest, strengthening
slightly on hover. Colour, background and border transitions run together
so a theme change feels like the whole page exhaling into a new ink.

Type is set in three voices, described by character only. Display type is
an editorial serif with high contrast, tight leading and large optical
sizes, used for the giant name, section headings and the footer name.
Body type is a neutral grotesque sans, regular weight, comfortable
1rem size, used for paragraphs and project titles. Labels, navigation
numbers, tags, the clock and tile captions use a plain monospace at about
0.875rem on desktop, shrinking toward 0.6875rem on small phones, often
uppercase or bracketed like `( More projects )`. The hero name scales with
the tile grid itself — roughly two thirds of one tile's width per line —
so the name and the grid grow and shrink as one object. Section headings
sit near 2.25rem on desktop and 2rem below the tablet breakpoint.

Layout tokens: page side spacing is 2.5rem on wide screens, 1.5rem at
tablet widths and 1rem on phones. The tile size is the content width
divided by eight on desktop, by six at or below 1080px, by four at or
below 768px and by three at or below 480px; at very wide screens
(2400px and up) it divides by ten so tiles do not balloon. Navigation
height is about 6.25rem on desktop and 4.5rem on mobile. Corner radius is
minimal, around 4px where it appears at all; most tiles are square.

## Loader

On first load a full-screen loader covers the page in the opening theme.
A small logo mark — use a `[Logo mark]` placeholder — is layered twice, a
base copy and an offset top copy, above two short lines of mono text such
as "Hold tight" and "Hi there!". Background bars sweep behind the mark.
The sequence is brief and self-dismissing; it never blocks scrolling for
more than a couple of seconds and never reappears on in-page navigation.
Exact bar timings beyond the measured values in §8A are not recorded, so
keep the reveal simple: mark fades and settles, text lines rise, then the
whole loader lifts away to reveal the hero already in place. With
reduced motion, skip the loader entirely.

## Navigation

A fixed top bar spans the content width on the eight-column grid. On the
left, a small logo placeholder links home. In the middle, five numbered
mono links sit in a row — Home, Projects, About me, Collection, Contact
me — each prefixed by a tiny index number, with the active link at full
opacity and the rest muted until hover. The Projects link opens a dropdown
panel listing the four featured projects plus an "All projects" entry; the
panel grows from a small connector stem under the link, its background
expands first, then the links stagger in, and a round close button rotates
into place. On the right sits a circular sound toggle with a speaker icon
and a mute slash that draws or undraws on toggle; it controls interface
click sounds only and starts muted until the visitor enables it. On mobile
the bar becomes a floating pill near the bottom of the screen containing
the same five links in a horizontally scrollable row, the active link
centred, plus the sound toggle; the pill hides while scrolling down and
returns on scroll up or near the page ends. The Projects dropdown behaves
the same from the pill, opening upward as a card over a dimmed backdrop.

## Hero

The hero is a full-viewport composition of square grid boxes. The giant
name "Mira Vale" is split across lines inside masked rows, each word or
line clipped by its mask at rest so it can rise into view on load. Beside
and below the name, a short bio line reads, in fictional copy: "Independent
designer and developer specialised in websites and web apps." The bio is
split into lines that rise with the same masked reveal. The remaining
tiles are a mixture of empty bordered boxes, four star tiles each holding
a small `[Star icon]` placeholder that brightens and rotates on hover,
three social tiles with `[Social icon]` placeholders for a professional
profile, an email link and a photo-sharing profile, and one special tile
that opens the mini-game modal described later. A four-digit year odometer
occupies a row of tiles: each digit is a vertical reel of numerals 0–9
that rolls on load and again on hover, later digits travelling further and
starting slightly later than earlier ones, settling on the current year.
A small scroll cue — a rotated arrow in a tile near the bottom — bobs
gently to invite scrolling. On wide screens the social icons begin in
colour, slightly enlarged and tilted, then settle to greyscale at rest;
hover restores colour. The hero must read as a poster first and a menu
second: name dominant, bio quiet, tiles playful.

## Featured projects

Below the hero, four featured case studies stack as large full-width rows,
each a link wrapping a wide cover area. Every row shows a
`[Project cover image]` placeholder with a `[Project preview video]`
placeholder layered for hover or in-view playback, the project name in
display type, and a small set of mono tags describing the work, for
example "Design & Development", "Development Support" or "Design, SaaS".
Use fictional projects: "Northlight" (a travel-booking platform,
design and development), "Ledgerly" (a finance dashboard, development),
"Stackhaven" (a developer-tools site, development) and "Loopnote" (a
review product, design). Covers use a reveal in which the media is
clipped and slightly scaled, then unclips to full frame as the row enters
the viewport; titles and tags fade and rise with it. Hovering a row lifts
the overlay, sharpens the media from a muted treatment and nudges an arrow
affordance. Rows are separated by the same hairline borders as the tiles,
never by large gaps, so the list feels like one continuous index.

## More projects index

A heading in bracketed mono, `( More projects )`, introduces a dense index
of thirteen smaller projects. Each entry is a row or tile containing a
thumbnail placeholder `[Project thumbnail]`, a title in the sans voice,
and two or three mono tags naming the discipline and stack in generic
terms such as "Design", "Development", "Static framework", "Headless CMS"
or "No-code build". Invent thirteen fictional names in the same spirit:
"Threadline", "Fieldmanual", "Pebblepay", "Forwardly", "Perrin Studio",
"Reelinsight", "Harbour Fest", "Kiteboard Co", "Ninefold", "Ciderhouse",
"Marlowe & Mayer", "Summitly" and "Metricly". Behind each entry, a tiled
background of small squares fills or shifts on hover while the thumbnail
scales slightly and the title splits into characters that roll upward,
each character replaced by its twin from below. On touch devices the index
becomes a simple stacked list with thumbnails always visible and no hover
dependence. The section ends without a call to action; the about statement
follows directly.

## About

A bracketed mono heading `( About Me )` precedes one large paragraph in
the display serif, set at a size between body and heading, with generous
line height. Fictional copy in the same register: "Product designer and
creative developer crafting clean interfaces, thoughtful motion and
scalable web experiences. I partner with modern brands and product teams
to translate complex design systems into high-performance builds. Currently
building a component ecosystem and marketing pages as part of a major brand
evolution." The paragraph is duplicated in the markup pattern of a
line-split reveal: lines rise from masks as the section enters, once only.
No portrait photograph is required; if a tile beside the text is used, it
holds a `[Portrait image]` placeholder. The theme is still the opening
near-black on white here; the colour shift begins with the next section.

## Services — Design chapter

The services area is a pinned, scroll-scrubbed sequence of four groups.
Group one is an introduction tile row. Group two is the Design chapter:
a bracketed heading `( Design )`, a display-serif statement "Solving
problems through intuitive and delightful designs." split word by word for
a staggered rise, and a list of capabilities in mono rows — Product
design, Strategy, Websites, SaaS design, Design system, Mobile app,
Iconography. As this chapter takes over the viewport, the page theme
cross-fades from near-black on white to the deep slate-blue ink on warm
stone; every border, tile and label recolours together over about half a
second. A small travelling icon — a `[Travelling icon]` placeholder, a
simple geometric mark — arcs and rotates between anchor tiles as the
visitor scrolls, shrinking to nothing at each landing point and regrowing
as it leaves, so it appears to hop from group to group. On desktop the
groups advance horizontally under vertical scroll; on mobile they stack
vertically and the icon hops down the column instead.

## Services — Development chapter

Group three is a transition tile row, and group four is the Development
chapter: bracketed heading `( Development )`, the statement "Complemented
with clean and robust development." with the same word-stagger reveal, and
capability rows — Front end, Motion animation, No-code builds, Static
frameworks, Headless CMS, Component systems. Entering this chapter
cross-fades the theme again, from slate blue to the deep brick-red ink on
warm cream. The travelling icon completes its final hop and disappears at
the last anchor. Scrolling back up reverses everything: themes return in
reverse order, the icon retraces its hops, and leaving the services area
entirely restores the opening theme. Capability rows highlight on hover
with a background fill sweeping in and the label shifting colour; rows are
not links and must not pretend to be.

## Mini-game modal

One hero tile, marked with a small game glyph placeholder, is a button
that opens a modal containing a simple arcade mini-game on a square board:
a `[Mini-game board]` placeholder area with a score readout and start,
pause and close controls. The modal scales and fades in from slightly
below centre while its close button rotates in; closing reverses the
motion at a faster pace. Focus moves into the modal on open and returns to
the tile on close; Escape and backdrop click both close it. The game
itself may be a minimal grid-chase implementation or a static labelled
board with working controls — the specification cares about the modal
behaviour, theme and motion, not game depth. No score is stored or sent
anywhere.

## Footer

The footer opens with a contact block: the display-serif heading "Let's
work together", one sentence of fictional copy — "Available for select
design and development projects, and for ongoing retainers supporting
product teams." — and a pill-shaped "Contact me" button linking to
`hello@miravale.example`. Below, the giant name returns at hero scale,
split across lines inside the tile grid, with a copyright line
"© 2026, all rights reserved." A final row holds mono links — Email,
Professional profile, Photo profile — a "To top" link with an upward
arrow, and a live local clock in mono showing hours, minutes and seconds,
updating every second. The footer sits in whichever theme the visitor
arrives with and returns to the opening theme at the very bottom. Hovering
footer links rolls their characters upward in the same split-text manner
as the project index.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values,
then script literals, then impression. The rendered capture recorded, on
desktop (1440×900), 2,734 genuine started events out of 4,707 raw events,
and on mobile (390×844), 1,150 genuine started events out of 2,063 raw
events. Genuine excludes the single infinite 10,000ms linear spin on a
small graphic in each viewport, treated as a spinner-style artifact, and
excludes cancelled-event bookkeeping from the started counts. The dominant
genuine properties were colour (1,002 desktop starts), opacity (711) and
transform (512), driven by theme changes, hover passes over 132 desktop
and 69 mobile targets, and scroll reveals. The most common genuine
durations were 200ms (1,003 desktop starts), 400ms (819) and 250ms (520);
on mobile, 200ms (407), 400ms (331), 150ms (85), 800ms (45), 650ms (44)
and 950ms (34). The dominant easing was a strong ease-out curve,
cubic-bezier(0.2, 1, 0.36, 1), with plain ease-out and ease behind it, and
cubic-bezier(0.16, 1, 0.3, 1) appearing on mobile reveals. Page height was
about 12,159px on desktop and 9,890px on mobile.

| Trigger | Element | Effect | Duration / easing | Evidence |
|---|---|---|---|---|
| Page load | Hero name lines | Rise from 110% below inside masks to rest | 800ms, 100ms stagger, strong ease-out | Script literal |
| Page load | Hero bio lines | Rise from 100% below inside masks | 800ms, 100ms stagger, overlapping the name by 500ms | Script literal |
| Page load | Decorative hero tiles | Fade in while scaling from 0.4 with an elastic settle, random order | 1,000ms, elastic ease, 500ms total stagger spread | Script literal |
| Page load | Plain hero tiles | Fade from transparent | 600ms, ease-out | Script literal |
| Page load | Social tile icons (wide screens) | Colour, 1.15 scale and −5° tilt settle to greyscale, scale 1, level | 1,200ms, strong ease-out, starting at 1,200ms | Script literal |
| Load and hover | Year odometer reels | Each digit rolls ten steps; later digits travel further | 1,200ms plus 200ms per digit index, 60ms delay per index, strong ease-out | Script literal |
| Hover | Star tile icon | Brightens from 40% to full opacity and rotates a full turn | 250ms, ease-out | Measured stylesheet |
| Idle | Scroll cue arrow | Bobs down 6px and back, rotated 135° | 2,000ms, ease-in-out, infinite | Measured stylesheet |
| Scroll into view | Featured project media | Clip-path unclips while opacity and scale settle | 750ms clip and transform, 550ms opacity, strong ease-out | Measured stylesheet |
| Scroll into view | Index thumbnails and titles | Clip, fade and rise; title characters roll | 950ms clip and opacity, 650ms transform, cubic-bezier(0.16, 1, 0.3, 1) | Measured stylesheet, rendered on mobile |
| Hover | Project rows, nav links, tiles | Colour, opacity, filter and border transitions | 200ms most common; 250ms and 400ms also frequent | Rendered capture |
| Click | Projects dropdown open | Backdrop fades, connector stem scales up, panel background grows, links stagger up 16px, close button rotates in | 350–400ms, 60ms link stagger, strong ease-out; close button back-out overshoot | Script literal |
| Click | Projects dropdown close | Card sinks 16px, scales to 0.95 and fades; backdrop fades | 150–240ms, ease-in | Script literal |
| Scroll direction | Mobile nav pill | Slides down 90px to hide, returns on scroll up | 350ms, ease-out | Script literal |
| Scroll | Services chapters | Theme cross-fade of ink, background and borders | 500ms, strong ease-out | Measured stylesheet |
| Scroll (scrubbed) | Travelling icon | Arcs between anchor tiles with rotation to 540°, shrinking at landings | Scrubbed to scroll position; segment proportions measured, wall-clock duration not recorded | Script literal |
| Click | Mini-game modal open and close | Panel rises 36px, scales from 0.97 and fades; close button rotates in; reverse plays faster | Open timing from script pattern, exact values partially not recorded; close at 1.5× speed | Script literal |
| Hover / focus | Footer and index link text | Characters roll up with a slight 3D flip, twin characters roll in | Timing not recorded; keep under 400ms | Script literal |
| Page transition | Between pages | Fade and slight horizontal slide of the main region | 180ms transitions dominate the measured stylesheet; exact page timing not recorded | Measured stylesheet |

Anything not listed — loader bar sweeps, marquee strips, cursor effects —
was either absent or not recorded; do not invent timings for them. A
marquee keyframe translating −50% exists in the measured stylesheet but no
visible marquee duration was recorded, so omit marquee strips.

## Responsive

Breakpoints measured at 1440px, 1280px, 1080px, 768px and 480px, with a
very-wide adjustment at 2400px. At or below 1080px the tile grid divides
by six, side spacing drops to 1.5rem and section headings step down to
2rem. At or below 768px the grid divides by four, navigation becomes the
floating bottom pill, the services sequence stacks vertically with the
travelling icon hopping down the column, featured project rows keep their
media but lose hover-only treatments, and mono labels shrink. At or below
480px the grid divides by three, side spacing is 1rem, and the hero name
still scales from the tile size so it never overflows. Hover-dependent
effects — star rotation, social colour, index character rolls, video
previews — must have visible resting states on coarse pointers; nothing
essential may hide behind hover. The mini-game modal fits within the
viewport with margin on all sides at 390px wide.

## What does not exist

- No cookie or consent banner, no marketing popup, no newsletter capture.
- No pricing table, checkout, cart or account system.
- No blog, article list, search box or filter controls on the homepage.
- No testimonial carousel, client logo wall or awards strip.
- No custom cursor, preloader percentage counter or marquee strip.
- No real names, clients, photographs, videos or social accounts; every
  identity and project here is fictional, and every link uses `.example`.

## Build

Build a single static page with semantic landmarks: header navigation,
main with hero, featured projects, project index, about and services
sections in that order, then footer. Implement the tile grid with CSS grid
and a tile-size custom property driven by the breakpoints above; theme
tokens as custom properties swapped by a data attribute on the root
element, with 500ms transitions on colour, background and border. Use a
scroll-driven animation approach for reveals, the services pin and the
travelling icon, and a small timeline helper for the loader, hero reveal,
dropdown and modal; smooth scrolling is optional and must not break anchor
links or keyboard navigation. Split-text effects must preserve accessible
names via aria-labels on the parent. The clock updates once per second.
The sound toggle only gates short interface clicks generated locally; no
audio files are loaded and nothing autoplays. All media are labelled
placeholder boxes as specified. Keep the page functional with scripting
disabled: content visible, links working, themes resting in the opening
palette.

## Verify

- Loader dismisses itself, hero name and bio rise from their masks, tiles
  pop in with the elastic settle, and the odometer lands on the current
  year; hovering the odometer re-rolls it.
- Projects dropdown opens and closes by click, Escape, backdrop and close
  button, with focus managed both ways, on desktop bar and mobile pill.
- Scrolling the full page recolours the theme slate blue for Design and
  brick red for Development, the travelling icon hops between anchors, and
  scrolling back restores the opening theme.
- Featured rows unclip on entry; index titles roll on hover; star tiles
  rotate; social tiles regain colour on hover; footer clock ticks.
- Mini-game modal opens from its tile, traps focus, and closes by Escape,
  backdrop and button, returning focus to the tile.
- At 390×844 the pill navigation, three-column tile grid, stacked services
  and modal all fit without horizontal scrolling.
- With reduced motion enabled, no loader, odometer roll, scrub travel or
  character rolls occur, and all content is simply present.
- Search the finished build for any real-world name, brand or domain from
  outside this specification and for any non-`.example` email or link;
  there must be none. Confirm at most the seven specified hex values
  appear.
