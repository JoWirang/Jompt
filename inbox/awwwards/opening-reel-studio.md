---
title: Opening Reel — Creative Production Studio
sourceUrl: https://firstframe.fr/
siteType: Agency & Studio
author: tole
tags: production studio, fullscreen video, portfolio carousel, monospace, black and white
---

# Opening Reel — Creative Production Studio

## Role

You are a front-end developer building a single-page, fullscreen portfolio site for a fictional creative production and post-production studio. Work from this specification only. Every brand, person, project, client, place, and line of copy below is invented for the build; use it as written and do not substitute real-world names.

## Goal

Recreate the experience of a dark, cinematic studio homepage that is essentially one screen tall: a full-bleed looping project film fills the viewport, a hairline-ruled header sits on top of it, a crosshair cursor system tracks the pointer with project metadata attached, and a row of six numbered pager cells along the bottom switches between six featured productions. An "Info" control opens a full-screen overlay describing the studio and listing documentary work. The page should feel like a piece of film equipment — precise, monochrome, ruled with 1px lines, labelled in small monospace type — while the moving image underneath supplies all of the colour.

## Rules

- One homepage only. No routing, no extra pages, no backend, no forms.
- Fictional content only, exactly as specified. Contact links use `.example` addresses only, for example `hello@openingreel.example`.
- Media are labelled placeholder boxes or muted looping placeholder clips with a visible label such as `[VIDEO LOOP — Project 01]`. Do not hotlink stock footage or real campaign imagery.
- No cookie banner, consent dialog, newsletter popup, or marketing overlay of any kind.
- No drop shadows, no gradients as decoration, no rounded cards. Corners are square except for the small metadata chips, which use a 3px radius.
- Motion timings come only from the Motion Table in §8A. Where the table says "not recorded", choose a tasteful value and do not present it as measured.
- Keep all interactive elements keyboard reachable, with a visible focus outline, even though the reference experience is pointer-led.
- Respect `prefers-reduced-motion`: freeze the background loop on a labelled still, disable the crosshair tracking and the text flicker, and make project changes instant cuts.

# Replica Specification

## §1 Palette and type

Measured colours (the complete set used in the build):

- `#000` — page background, loader background, text on light chips.
- `#fff` — primary text, hairlines, chip backgrounds, pager backing plates.
- `#ccc` — light border tone, used sparingly for secondary rules on dark.
- `#333` — dark border tone for rules inside the light info overlay.
- `#ee1414` — a signal red that appears only transiently, as the starting colour of the pixel-grid menu cells before they settle to black. It is never a resting colour.

Everything else is alpha of black or white: header hairlines at 20% white, inactive nav labels dimmed to 30% opacity, a black scrim gradient (transparent to near-opaque black) behind bottom-anchored text so white type stays legible over bright footage. A pure blue exists in the underlying grid variables but is never painted on the homepage; do not use blue anywhere visible.

Typography has two voices:

- Display / body sans: a medium-weight humanist sans with slightly condensed proportions, used for the project titles, the big menu labels on small screens, and the info overlay prose. Project titles sit around 2.5rem on small screens and roughly 4.8rem on medium screens and up, line-height about 120%, weight 500, sentence case, tight but not tracked-in.
- Monospace labels: a clean grotesque monospace at 1.2rem, line-height about 133%, weight 400–500, used for navigation, counters, chips, pager numbers, the tagline block, and all microcopy. Short labels are often uppercase; navigation labels are title case. On short viewports the mono size steps down to about 1.0rem.

Layout grid: a 24-column fluid grid on desktop, 8 columns on mobile, container padding 1rem on small screens and 2rem from 768px up, gaps equal to the padding. Header height is about 4.6rem, rising to about 5.5rem from 1024px up. The composition is deliberately asymmetric: metadata hugs the right-hand columns while the pager row anchors the bottom-left.

## §2 Loader

On first load a fixed, full-viewport black layer covers everything. Inside it, the studio wordmark sits in the header position at the top-left, and a 1px white progress line grows along the bottom edge of the header band from left to right, in three uneven steps (roughly a third, then two-thirds, then full), while the wordmark block slides rightwards in proportion. A small mono toggler label beside the wordmark flickers character by character. When loading completes, the black layer fades out, the header labels fade in, and the first project film is already playing underneath. The loader never reappears during the session; switching projects does not retrigger it. If assets are instant, the sequence still plays once, briefly, as an ident.

## §3 Header and navigation

The header is fixed, transparent, white text, full width, separated from the film by a 1px white hairline at 20% opacity along its bottom edge. From left to right:

- Wordmark cell: a bordered cell roughly three grid columns wide on desktop (one column plus padding on mobile), divided from the rest of the header by a vertical 1px hairline at 20% white. The wordmark is a two-line stacked SVG-style lockup reading "OPENING" over "REEL" in bold geometric letterforms. On load it performs a small assembly animation (see §8A): the block slides in and the letterforms reveal with a staggered scale/fade.
- Category links (desktop): five monospace links — "Commercial", "Originals", "Corporate", "Music", "Studio" — spaced widely across the middle of the header. Hovering one dims its siblings to 30% opacity; the hovered link stays full white.
- Utility links (desktop, right): "About" and "Contact", same mono style and same sibling-dimming behaviour.
- Language switcher: two mono items, "en" and "fr", separated by a gap; the active language is full opacity, the other dimmed. It fades in as part of the header entrance.
- Mobile: the category and utility links collapse behind a "Menu" toggler at the right of the header. Tapping it opens a full-screen menu (see §4) and the toggler label becomes "Close". A 1px white line under the header scales in from the right as the menu state changes.

All header links are inert in this build (they point to `#` or `.example` placeholders) but must show hover and focus states. The header stays visible and legible over every project film; it does not change colour between projects.

## §4 Full-screen menu (small screens)

Below the large breakpoint the menu is a full-screen black overlay. Its background is a grid of small square cells that materialise in a scattered, randomised order: each cell flashes signal red `#ee1414` for an instant, then settles to black while fading in, producing a pixel-dissolve field behind the labels. Menu items are large (about 2.5rem) medium sans labels stacked vertically with generous gaps: the five categories first, then "About" and "Contact", then the "en / fr" language pair, and finally two small mono footer links, "Legals" and "Credits". Items fade in with a short stagger after the pixel field starts. Closing reverses the effect: labels fade out quickly and the pixel cells dissolve away. While the menu is open, background scrolling and the project carousel are locked.

## §5 Hero — fullscreen project carousel

The hero occupies exactly one viewport height (using a mobile-safe viewport unit) with top padding equal to the header height. Six featured productions rotate through it. Each project consists of:

- A full-bleed, muted, looping background film (`object-fit: cover`), labelled as a placeholder, e.g. `[VIDEO LOOP — Harbour Lights]`. Only the active project's film is visible and playing; the others are paused and hidden. Crossfades between films are opacity-based; the exact duration is not recorded, so use a calm fade and keep the incoming film already playing beneath the outgoing one.
- A metadata block anchored toward the lower-right columns on desktop, and lower-left above the pager on smaller screens:
  - A client chip: monospace label inside a 1px white border, transparent background, 3px radius, small horizontal padding, e.g. "Northwind Rail".
  - The project title in the display sans, e.g. "The Night Train".
  - A director chip: monospace label on a solid white background with black text, same radius and padding, e.g. "Mara Ellison".
  - The year in monospace, e.g. "2025", right-aligned within its column on desktop.
- A "Discover" call to action with a small play triangle, labelled "Play" beside it in the accessibility tree. The whole hero surface is also a click target leading to the (placeholder) project page, but pager and header controls must remain independently clickable above it.

The six fictional projects, in order:

1. Client "Northwind Rail" — "The Night Train" — directed by Mara Ellison — 2025.
2. Client "Petal & Post" — "A Dress for June" — directed by Theo Marchetti — 2025.
3. Client "Grocer's Union" — "The Wizard of Aisle Nine" — directed by Ines Kovač — 2024.
4. Client "Ironhorse Cycles" — "Buy the Ticket, Ride the Ridge" — directed by Dario Venn — 2024.
5. Client "Waveform Audio" — "Flow State" — directed by Theo Marchetti — 2023.
6. Client "Streamline TV" — "They Make the Feed" — directed by Las Hermanas — 2023.

Above the metadata block, in the right-hand columns, sits a short mono tagline block: two small white squares as a motif, then the headline in display type, "EVERY STORY BEGINS WITH AN OPENING SHOT", and beneath it a mono line, "Creative Production — Capital City". This block belongs to the studio, not to the rotating project, and stays put while projects change beneath it. On smaller screens it moves up under the header so it never collides with the pager.

## §6 Crosshair cursor system

On pointer devices with a wide viewport, the native cursor is supplemented by a crosshair: a vertical 1px white hairline running from under the header to the bottom of the viewport, and a horizontal 1px hairline spanning the full width, intersecting at the pointer position. Attached near the intersection is a compact readout: the project counter "01 / 06", the word "Discover" (duplicated in a stacked pair so it can roll vertically on change), the client chip, the project title, the director chip, and the year — mirroring the hero metadata but travelling with the pointer. The readout is pointer-transparent except for its own "Discover" link. When the pointer leaves the hero or hovers the header or pager, the crosshair fades out. On touch devices and narrow viewports there is no crosshair; instead the same metadata is shown statically in the hero (see §5) and the counter sits above the pager. The crosshair must never cause layout shift or scrollbars: it lives in a fixed, overflow-hidden layer.

Text changes inside the readout and the hero metadata use a character flicker: characters appear in random order at near-instant intervals, like a split-flap display settling, rather than a smooth fade. Apply the same treatment to the "Discover" label and the counter when the project changes.

## §7 Pager, counter, and prev/next

Along the bottom of the hero is a row of six pager cells, one per project. On desktop each cell is a wide, low rectangle (about 16rem by 8rem) aligned to the bottom edge; on smaller screens each shrinks to a compact block (about 3.5rem by 4rem). Each cell contains:

- A small 5px white square marker.
- The project number in monospace.
- On desktop only, a hidden 16:9 thumbnail plate (about 14rem wide, 1px white border) backed by a solid white plate offset behind it. Hovering or focusing a cell reveals the thumbnail: the white backing plate and the image plate scale up from their bottom-left origin, the image settling slightly proud of the backing plate, labelled `[STILL — project title]`.

The active project's cell is marked by its square marker and full-opacity number; inactive cells sit at reduced opacity and brighten on hover. Clicking a cell jumps straight to that project, updating the film, metadata, counter, and crosshair readout together. On smaller screens, explicit "Prev" and "Next" mono controls flank the pager row; on desktop they are hidden and the pager plus keyboard arrows do the work. Arrow keys Left/Right move between projects when the hero has focus. Whether the carousel auto-advances on a timer is not recorded; do not auto-advance — project changes are user-driven only. The counter always reads as two digits over two digits, "01 / 06" through "06 / 06".

## §8 Info overlay

A mono "Info" button sits at the bottom-right of the hero. Activating it opens a full-screen overlay (light background, black text — the one inversion of the site's palette) with a "Close ✕" control at the top. Content, in order:

- The studio name as a heading: "Opening Reel".
- Three short paragraphs of invented copy in the display sans at a comfortable reading size, along these lines: the studio is a production and post-production company founded in 2018 by two fictional founders, June Okafor and Rafael Lindqvist; everything happens under one roof — writing, shooting, editing, colour grading, motion design, original music, and sound mixing; it has made commercials, brand content, social films, corporate films, documentaries, and series for broadcasters and streamers, and holds a fictional green-production pioneer label.
- An "Explore our work:" line with the five category names separated by middots: Commercial · Originals · Corporate · Music · Studio.
- A documentary list headed "Our documentaries", with six fictional titles as large text links: "OPENINGS", "MAKER MODE", "SARA VOSS • Behind the Mask", "The Roots of the Paper Moon", "Ink and Motion, 100 Years of Craft", and "Level Up". Each row is separated by a 1px rule in the dark border tone `#333` and brightens or underlines on hover.

The overlay scrolls internally if its content exceeds the viewport; the hero behind it does not scroll. Closing returns focus to the "Info" button. Entrance and exit animation timings for the overlay are not recorded; use a simple fade/slide consistent with the Motion Table's easing family.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the behaviour exists but no trustworthy timing was observed; do not invent a measured-sounding number for it.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Page load (mobile capture) | Language switcher in header | Opacity 0 → 1 fade-in | 300ms | cubic-bezier(0.23, 1, 0.32, 1) | Rendered capture |
| Hover | Header category / utility link siblings | Opacity to 0.3, hovered link stays 1 | 300ms | cubic-bezier(0.23, 1, 0.32, 1) | Measured CSS |
| Hover / state change | Generic links and chips | Colour, background-colour, and opacity transitions | 500ms | cubic-bezier(0.23, 1, 0.32, 1) | Measured CSS |
| State change | Elements marked with the "smooth" duration utility | Opacity transitions | 650ms | cubic-bezier(0.23, 1, 0.32, 1) | Measured CSS |
| Idle loop | Blinking indicator element | Opacity to 0 at the 50% keyframe, step-start, infinite | 1000ms per cycle | step-start | Measured CSS keyframes |
| Menu open (small screens) | Pixel-grid background cells | Background `#ee1414` → `#000` with opacity 0 → 1, randomised per-cell delay | 30ms per cell | cubic-bezier(0.25, 0.46, 0.45, 0.9) | Script literal |
| Menu open | Menu item labels | Opacity 0 → 1, staggered | 1000ms, 35ms stagger | cubic-bezier(0.25, 0.46, 0.45, 0.9) | Script literal |
| Menu close | Menu item labels | Opacity 1 → 0 | 200ms | cubic-bezier(0.25, 0.46, 0.45, 0.9) | Script literal |
| Page load | Wordmark block | Horizontal slide into place | 1200ms | Custom ease-in-out curve (slow start, long settle) | Script literal |
| Page load | Wordmark letterforms | Opacity and horizontal scale reveal, staggered | 150ms, 35ms stagger | cubic-bezier(0.25, 0.46, 0.45, 0.9) | Script literal |
| Page load | Loader panel | Opacity fade-out as progress completes | 350ms | cubic-bezier(0.25, 0.46, 0.45, 0.9) | Script literal |
| Page load | Loader background | Opacity fade-out after a short delay | 400ms, 100ms delay | cubic-bezier(0.25, 0.46, 0.45, 0.9) | Script literal |
| Project change / reveal | Title and label characters | Random-order character flicker, opacity 0 → 1 per character | 10ms per character, spread over 300ms total | Exponential ease-out | Script literal |
| Project change | Background films | Opacity crossfade between loops | not recorded | not recorded | — |
| Hover / focus | Pager thumbnail plates | Scale from bottom-left origin | not recorded | not recorded | — |
| Pointer move | Crosshair lines and readout | Follow pointer position | not recorded | not recorded | — |
| Info open / close | Info overlay | Fade / slide in and out | not recorded | not recorded | — |

General easing family: a strong ease-out, cubic-bezier(0.23, 1, 0.32, 1), for interface transitions; a softer cubic-bezier(0.25, 0.46, 0.45, 0.9) for fades; a custom ease-in-out with a slow start and long settle for large positional moves; exponential ease-out for the character flicker. Nothing bounces; there is no overshoot anywhere in the system.

## Responsive

Breakpoints that matter: 768px (container padding doubles, project titles step up), 1024px (header grows, full nav replaces the menu toggler, menu overlay no longer used), 1200px (crosshair readout and pager thumbnails appear, prev/next controls hide, metadata moves to the right-hand columns), and height-based steps that shrink the mono label size on short viewports (around 850px and 700px tall). The hero is always exactly one viewport tall with no page scroll on the homepage itself; only the info overlay scrolls internally.

Honest limits: the desktop rendered capture was blocked by a firewall interstitial, so desktop behaviour is specified from the measured stylesheet, script literals, and markup structure rather than from rendered desktop frames; the mobile capture rendered the real page and supplied the one rendered motion row in §8A. Exact crossfade, thumbnail-reveal, and crosshair-follow timings were not observed in either capture and are marked "not recorded" above. Fine details of the desktop crosshair readout position relative to the pointer are inferred from the layered markup, not from a rendered desktop screenshot.

## What does not exist

- No cookie or consent banner, and no preferences dialog.
- No newsletter signup, marketing popup, or exit-intent modal.
- No footer on the homepage beyond the small "Legals" and "Credits" links inside the mobile menu.
- No blog, news grid, testimonial carousel, client logo wall, pricing table, or contact form.
- No search, no filters, no sorting on the homepage; categories are plain links.
- No autoplay carousel timer, no progress bar on the hero, no sound toggle (films are muted loops).
- No light mode; the info overlay's light background is a fixed inversion, not a theme.
- No visible blue, despite a blue grid variable existing unused in the stylesheet.

## Build

Build a single static page (semantic HTML, one stylesheet, one script; a small framework is acceptable but not required). Structure: loader layer, fixed header, mobile menu overlay, hero section containing the six film placeholders, tagline block, metadata block, crosshair layer, pager row with prev/next, info button, and the info overlay. Drive the carousel from a single data array of the six fictional projects so film, chips, title, year, counter, and readout can never disagree. Implement the character flicker by splitting label text into per-character spans and revealing them in random order within the specified spread. Implement the pixel menu with a generated grid of cells whose reveal delays are randomised per open. Keep the crosshair in a fixed layer updated via `requestAnimationFrame` throttling, and disable it entirely for touch and narrow viewports. All placeholder media are labelled boxes with the project title; no external assets, fonts loaded from a CDN are acceptable only as generic system-stack fallbacks — prefer local system sans and monospace stacks that match the described character.

## Verify

- Load the page: loader plays once, progress line steps to full, wordmark assembles, header labels and language switcher fade in, first film is playing, counter reads "01 / 06".
- Click each pager cell: film, client chip, title, director chip, year, counter, and active marker all change together; characters flicker in random order; no layout shift.
- Hover a desktop nav link: siblings dim to 30% over about 300ms; hover a pager cell: thumbnail plate scales up from its bottom-left corner.
- Move the pointer across a wide viewport: crosshair lines track smoothly with the metadata readout attached; leaving the hero fades it out.
- Resize to a phone width: nav collapses to "Menu", prev/next appear, pager cells shrink, metadata sits above the pager, no horizontal scrollbar.
- Open the mobile menu: pixel cells flash red then settle black in scattered order, labels stagger in; close reverses it and unlocks the carousel.
- Open "Info": light overlay with studio copy, category line, and six documentary rows; "Close ✕" returns focus to the Info button.
- Keyboard only: every control reachable in a logical order with visible focus; Left/Right arrows change projects.
- With reduced motion enabled: no flicker, no crosshair, stills instead of loops, instant project cuts.
- Search the built files: no real brand, client, director, or place names; no `.com` contact addresses (only `.example`); no cookie banner markup; at most the five specified hex colours.
