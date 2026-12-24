---
title: Velour Noir — CGI and Motion Studio
sourceUrl: https://www.lacrapulestudio.com/
siteType: Agency & Studio
author: tole
tags: cgi, 3d-animation, portfolio, fullscreen-slider, dark
---

# Velour Noir — CGI and Motion Studio

## Role

You are a senior front-end engineer and motion designer building a single-page, fullscreen portfolio site for a fictional CGI and 3D animation studio. You care about restraint: one viewport, one project at a time, oversized type, and motion that feels expensive because it is slow, eased, and never decorative for its own sake. Everything on the page exists to make five pieces of moving-image work feel like objects in a dark gallery.

## Goal

Build a self-contained page that presents the fictional studio "Velour Noir", a CGI, mixed-media and post-production practice based in the fictional city of Valmere. The page is a fullscreen project slider, not a scrolling document: the visitor lands after a short numeric preloader, sees one full-bleed project visual at a time with its index, client-style name and bracketed campaign subtitle, and moves through five projects with slider controls. A fixed header carries the wordmark, three navigation items and contact/social links; a short studio statement and a "View project" call to action sit over the visual. On small screens the navigation collapses into a full-screen menu opened by a round toggle button, with large numbered links over a faded background image.

All brand names, people, project titles and copy in this specification are fictional placeholders. Media are labelled placeholder boxes, never real photography or video.

## Rules

- One viewport, no page scroll on desktop or mobile: the layout is a fixed full-height stage (`100dvh`) with the project visual filling it edge to edge.
- Exactly five projects, indexed `01` to `05`, plus a `00` state used by the preloader counter and the intro statement block.
- Every colour must come from the measured palette in §1. Do not invent accent colours; the imagery supplies all saturation.
- Type is set in a neutral grotesque sans for display and labels, with a monospace or tabular treatment for indexes, counters and meta labels. Do not name or load proprietary typefaces; use system stacks with those characters.
- Motion timings must match §8A exactly where a millisecond value is given. Where the table says "not recorded", choose a tasteful value in the same family and do not claim it was measured.
- Never render a cookie banner, consent dialog, newsletter popup or marketing overlay of any kind.
- Links use `.example` destinations only (for example `https://velour-noir.example/projects`), and the contact address is `hello@velour-noir.example`. Never use a real domain.
- Media placeholders are labelled boxes with a visible caption such as `[ Project visual 01 — placeholder ]`, a subtle diagonal hatch or gradient, and the project index printed large in a corner.
- Keyboard support is required: left/right arrows move the slider, `Esc` closes the mobile menu, and all controls are real buttons with visible focus rings.
- Respect `prefers-reduced-motion`: disable the preloader count, crossfades become instant, and transforms are removed.

## Replica Specification

### §1 Palette and type

Measured palette (six values, used everywhere; translucent whites and blacks are opacity variants of the first two):

- Stage black: `#000` — page background behind the visual, preloader field.
- Paper white: `#fff` — primary text over imagery, header in its light state, filled button surface.
- Ink panel: `#0b0b0b` — near-black panels, menu background base, footer strip.
- Graphite: `#1d1d1d` — raised surfaces, placeholder box fill, hairline-adjacent blocks.
- Slate edge: `#2b2b2e` — borders on dark controls, toggle ring at rest.
- Ash line: `#242427` — secondary hairlines and dividers.
- Mist text: `#dadada` — secondary copy over dark areas where pure white would shout.

That is seven distinct values including mist; do not add an eighth. Over imagery, text is white at full opacity for titles and roughly 60–80% opacity for meta labels; scrims are black at 40–70% opacity, strongest at the bottom edge so the title block stays legible over any placeholder.

Typography character:

- Display: a tight, neutral grotesque sans, weight 400–500, letter-spacing slightly negative at large sizes, line-height 0.95–1.05. Project names are set very large (clamp roughly 3rem to 7.5rem on desktop) and may wrap to two lines.
- Labels and navigation: the same grotesque at 0.72–0.85rem, uppercase, letter-spacing 0.08–0.14em.
- Indexes and counters: tabular figures, same size as labels or slightly larger, always two digits (`00`, `01`, … `05`).
- Bracketed subtitles: sentence case inside square brackets, e.g. `[ Chrome orchard, launch film ]`, set at label size next to or under the project name.
- Body/statement: grotesque at 1rem–1.25rem, line-height 1.45, max width about 34ch.

### §2 Preloader

On first load a black field covers the stage. Centred is the studio mark (a simple geometric monogram drawn with CSS/SVG, not a copied logo) and, to its lower right, a two-digit counter that starts at `00`. The counter counts up as assets settle, then the whole preloader lifts away with a clip or translate reveal and the header and first project animate in. The preloader must never trap the visitor: it dismisses itself, needs no click, and if anything fails it fades out within a few seconds. In the reduced-motion variant it is skipped entirely. The exact count-up duration is not recorded; keep the whole sequence under about two seconds.

### §3 Header

A fixed header spans the top of the stage, transparent over the visual, with three zones:

- Left: the monogram plus wordmark "Velour Noir" as a single home link. The mark is small (about 28–36px tall) and turns from white to black when the header is in its light state over a pale project visual.
- Centre/right (desktop): a horizontal nav list — `01 Home`, `02 Projects`, `03 About us` — each item pairing a small tabular index with an uppercase label. The active item is full opacity; the others sit at reduced opacity and brighten on hover.
- Far right or stacked under the nav (desktop): contact links labelled `EMAIL`, `INSTAGRAM`, `LINKEDIN`, uppercase and small, pointing to `.example` destinations. A small local-time readout may sit near the wordmark in tabular figures.
- Mobile: nav and socials disappear; a circular toggle button (about 48px) with a burger icon sits at the top right. Tapping it opens the full-screen menu (§7) and the icon morphs to a close cross.

Header colour state flips between light (white content) and dark (black content) depending on the active project's placeholder luminance; the flip is animated, not instant (see §8A).

### §4 Fullscreen project slider

The stage shows one project at a time, full-bleed. Each slide contains:

- A labelled placeholder visual filling the viewport, with a slow, subtle scale settle when the slide becomes active (transform/filter family in §8A).
- A bottom-left title block: the two-digit index, the project name in display type, and the bracketed subtitle. Fictional roster:
  1. `01` — Maison Verre — `[ Glass orchard, launch film ]`
  2. `02` — Halcyon Press — `[ Feel the static ]`
  3. `03` — Orbit & Pine — `[ A small moon, delivered ]`
  4. `04` — Fennel Athletics — `[ Spin cycle, spring campaign ]`
  5. `05` — Casa Lumen — `[ The iconic moth ]`
- A pill-shaped "View project" button near the title block: filled white with black text in its light variant, inverting on hover.
- Slider controls: previous/next round buttons and/or a row of five index markers (`01 02 03 04 05`) that highlight the active slide. Controls stay reachable above the scrim at all sizes.
- A progress hint: the active index is always visible somewhere (title block and markers agree), so the visitor knows where they are in the set of five.

Slide changes crossfade and clip rather than hard-cutting: the outgoing visual eases away while the incoming one reveals, and the title block lines rise with a masked line reveal (each line translates up inside an overflow-hidden wrapper). Autoplay, if implemented, must pause on hover, focus, and after any manual navigation; the autoplay interval is not recorded, so either omit autoplay or make it a clearly commented constant.

### §5 Studio statement

Overlaid on the first slide (or revealed when the counter state is `00`) is a short statement block: the index `00`, then two or three lines of fictional copy such as "Creative studio based in Valmere. We craft contemporary visuals through CGI, mixed media and post-production." Keep it brief, set it in the body size from §1, and let it fade/slide out as the visitor moves to a project slide. It must not block the slider controls.

### §6 Footer strip

A slim strip fixed to the bottom edge (or the lowest row of the stage) carries: the studio name with a one-line descriptor ("Velour Noir — CGI & 3D Animation Studio in Valmere"), a copyright range in the form `© 21-26`, the contact address `hello@velour-noir.example`, and the social labels. Keep it one line on desktop, wrapping to two centred lines on mobile. It sits above the scrim, in label type, at reduced opacity until hovered.

### §7 Mobile menu

Tapping the toggle opens a full-screen menu: a dark panel (ink panel colour) that reveals with a clip-path sweep, over a faded background placeholder image that fades in behind the links. Inside:

- Three large numbered links — `01 Home`, `02 Projects`, `03 About` — in display type, each row rising and fading in with a stagger.
- A strip of small project placeholder cards under the links.
- A bottom row with the email and social links, fading in last.
- The toggle remains visible above the panel, now showing a close icon; tapping it or pressing `Esc` closes the menu with the reverse clip.

Menu rows are generous tap targets (at least 56px tall). The menu traps focus while open and returns focus to the toggle on close.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" and must not be presented as measured.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Load / header state flip | Header text and links | colour change | 400ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | rendered |
| 2 | Load / header state flip | Wordmark SVG | fill change, 100ms delay | 300ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | rendered |
| 3 | Hover | Slider buttons | background-color and colour swap | 300ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | rendered |
| 4 | Slide / line reveal | Masked title lines | transform rise inside overflow wrapper | 700ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered |
| 5 | Hover / press | "View project" pill | transform + opacity + visibility | 300ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | rendered |
| 6 | Menu open | Menu panel | clip-path reveal | 900ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered |
| 7 | Menu open | Menu link rows | transform rise, delays 180ms / 250ms / 320ms | 900ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered |
| 8 | Menu open | Menu link rows | opacity fade, same delays | 500ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered |
| 9 | Menu open | Menu bottom row | opacity fade, 450ms delay | 600ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered |
| 10 | Menu open | Menu background image | fade-in keyframes, fill both | 800ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered + stylesheet |
| 11 | Toggle tap | Toggle button | background-color 600ms; border colours 400ms | 600ms / 400ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered |
| 12 | Toggle tap | Burger icon | fill / transform / opacity | 600ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered |
| 13 | Toggle tap | Close icon | fill / transform / opacity, 100ms delay | 600ms | cubic-bezier(0.19, 1, 0.22, 1) | rendered |
| 14 | Page transition | Outgoing page layer | transform + visibility | 980ms | cubic-bezier(0.641, 0.16, 0.1, 1) | rendered |
| 15 | Page transition | Incoming page layer | clip-path reveal | 1000ms | cubic-bezier(0.641, 0.16, 0.1, 1) | rendered |
| 16 | Slide change | Project visual | transform scale settle + filter | 1200ms transform / 1000–2000ms filter | cubic-bezier(0.19, 1, 0.22, 1) | stylesheet |
| 17 | Slide change | Visual clip reveal | clip-path | 800–1000ms | cubic-bezier(0.16, 1, 0.3, 1) | stylesheet |
| 18 | Hover | Nav / social links | colour, fill, background fades | 300–400ms | cubic-bezier(0.25, 0.46, 0.45, 0.94) | stylesheet |
| 19 | Statement show/hide | Statement block | opacity + transform | 500ms / 900ms | cubic-bezier(0.19, 1, 0.22, 1) | stylesheet |
| 20 | Script-driven reveals | Various blocks | tweened entrances | 500–2000ms (common: 600, 800, 1000, 1200, 1400ms), stagger 100ms | power/expo-style ease-outs | script literals |
| 21 | Preloader | Counter count-up and exit | number tick, then lift | not recorded | not recorded | — |
| 22 | Idle | Slider autoplay interval | auto-advance | not recorded | — | — |
| 23 | Scroll | Any scroll-linked effect | — (page does not scroll) | not recorded | — | — |

General motion character: long, soft ease-outs dominate — the signature curve is cubic-bezier(0.19, 1, 0.22, 1) for anything that moves, cubic-bezier(0.25, 0.46, 0.45, 0.94) for small colour/opacity feedback, and cubic-bezier(0.641, 0.16, 0.1, 1) reserved for full-page transitions. Nothing bounces; nothing loops except, optionally, a very slow visual drift, whose period is not recorded.

## Responsive

Breakpoints follow the measured set: 1024px, 768px and 480px.

- Above 1024px: full header with nav and socials, display title at its largest clamp, statement block bottom-left above the title or offset to the right, footer strip one line.
- 768–1024px: nav remains but tightens; title clamp steps down; statement max-width narrows; slider markers shrink.
- At and below 768px: header collapses to wordmark + circular toggle; the full-screen menu (§7) replaces the nav; title block moves up so controls and footer never collide; "View project" pill stays thumb-reachable above the footer strip.
- At and below 480px: title wraps to two lines at the smallest clamp, bracketed subtitle drops under the name, footer wraps to two centred lines, index markers become five compact dots/numbers.
- The stage is always exactly one viewport tall with no scroll at any breakpoint; use `100dvh` so mobile browser chrome does not crop the footer.
- Touch: swipe left/right on the stage moves the slider; taps on controls never trigger a swipe.

## What does not exist

- No scrolling article, blog, news grid or long-form sections — the homepage is the slider, statement, header and footer only.
- No pricing, services list, team grid, client logo wall, testimonials or awards section on this page.
- No contact form; contact is a plain email link plus social labels.
- No search, no language switcher, no theme toggle (the header light/dark flip is automatic per slide).
- No cookie banner, consent dialog, newsletter popup or marketing overlay — do not add one.
- No real photography, video files or client artwork; every visual is a labelled placeholder box.
- No audio, no autoplay sound, no cursor-following gimmicks beyond ordinary hover states.

## Build

Deliver one self-contained HTML file with inline CSS and vanilla JavaScript (no build step, no external requests). Structure: preloader, header, main stage with five slide articles, statement block, slider controls, footer strip, mobile menu overlay. Keep the slide data (index, fictional name, bracketed subtitle, placeholder label, header luminance flag) in a single JavaScript array so the roster is editable in one place. Implement the slider as a state machine (`activeIndex`, `isAnimating` lock during the 980–1000ms transition family), with buttons, markers, arrow keys and touch swipe all calling the same `goTo(index)` function. Header light/dark state derives from the active slide's flag. The mobile menu is a separate overlay with its own open/close functions, focus trap and `Esc` handling. Use CSS custom properties for the seven palette values and the three signature easing curves so the motion system is auditable at a glance. All links point to `.example` destinations; the email link is `mailto:hello@velour-noir.example`.

## Verify

- Load the file: preloader shows `00`, dismisses itself, first slide and header animate in; no console errors; no network requests.
- Step through all five slides with buttons, markers, arrow keys and (on a narrow viewport) swipe; index, title, subtitle, markers and header state agree on every slide; wrapping from `05` to `01` works.
- Hover every control: slider buttons swap colours in about 300ms, the pill inverts, nav items brighten; focus rings are visible when tabbing.
- Resize through 1024px, 768px and 480px: no scroll appears, nothing overlaps the footer, the toggle appears at mobile widths, and the menu opens with the clip reveal, staggered rows (180/250/320ms delays) and background fade, then closes cleanly with `Esc`.
- Enable reduced motion in the OS or devtools: preloader skipped, transitions instant, content fully usable.
- Search the file: only the seven palette hex values appear, no real brand or client names, no real domains, no cookie/consent markup, and every media area is a labelled placeholder.
