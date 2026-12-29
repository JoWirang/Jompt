---
title: Vermilion Works Studio
sourceUrl: https://junkbranding.com
siteType: Agency & Studio
author: tole
tags: webgl-studio, dark-editorial, chapter-rail, entry-gate, orange-accent
---

# Vermilion Works Studio — Scroll-Driven Web Design Studio Homepage

> Capture note (re-capture R24, 26 Dec 2026): CDP capture at 1440×900 recorded 31 genuine started animation/transition events (5 canceled events excluded; no loader/spinner/consent artifacts counted). The 390×844 pass produced no output before the capture timeout, so mobile-specific motion is "not recorded" beyond the stylesheet values below. This specification combines those captured events with terminal inspection of the homepage HTML and its own linked stylesheet plus bundle string literals. Anything neither captured nor measured is written as "not recorded".

## Role

You are a senior front-end engineer and motion designer rebuilding, from scratch, the homepage of a fictional independent web design and development studio called **Vermilion Works**. The reference layout is a dark, scroll-driven, chapter-based studio site: a fixed full-viewport WebGL canvas behind everything, a tall invisible scroll spacer that drives the 3D scene, fixed overlay panels that fade in one chapter at a time (intro, selected work, about, services, process, own products, contact, closing), a right-hand chapter rail with progress bars, a monospace heads-up display, a bottom progress strip, and an entry gate with a tilting holographic identity card, a name field and a sound toggle that must be passed before the page scrolls. Every name, client, project, address and sentence in your build is the fictional copy supplied in this specification. Do not copy any real studio name, client name, project name, address, email or sentence from anywhere else; if a detail is not specified here, invent neutral placeholder content in the same register or omit it.

## Goal

Produce one self-contained, production-quality homepage that reproduces the structure, proportions, palette, typography scale, chapter behaviour and motion character described below, at desktop (1440×900), tablet and mobile (390×844) sizes. The page must feel like a precision instrument in a dark room: near-black blue ground, warm off-white ink, one vermilion accent, tiny uppercase micro-labels, hairline rules, glassy dark sheets with a vermilion top border, huge expanded grotesque headlines anchored to the lower-left, and scroll choreography in which the background scene travels while text chapters cross-fade in place rather than ordinary document flow doing all the work. The entry gate, chapter rail, HUD, scroll cue and custom-cursor behaviour are part of the goal, not optional decoration. Where a real 3D scene is impractical, a canvas gradient/particle placeholder in the palette colours that reacts to scroll progress is an acceptable stand-in, labelled as placeholder media.

## Rules

1. One page only. Navigation items may point to in-page chapter anchors or to `https://vermilion-works.example/...` placeholder routes; never link to a real third-party site.
2. All contact details use placeholders: `hello@vermilion-works.example`, `+00 0 00 00 00 00`, and a fictional address of the form "00 Example Street, Example City". Social links point to `https://vermilion-works.example/social/...`.
3. No cookie banner, consent bar, privacy pop-up, newsletter modal, chat widget, age gate or promotional overlay of any kind. The only overlays allowed are the entry gate and the chapter panels described below.
4. No stock-photo URLs and no hotlinked imagery. Every visual is either inline SVG you draw, a CSS gradient/pattern placeholder panel in the palette colours, a canvas placeholder scene, or a `<video>`-style placeholder block with a poster gradient. Label placeholder media with its intended subject in an `aria-label`, not with visible caption text unless the specification asks for a caption.
5. Use only the seven measured hex colours listed in §1 for solid fills, text and borders. Tints, scrims and glass fills must be produced with opacity of those colours, never with new hex values.
6. Typography must come from locally available system stacks shaped as described in §1 (an expanded grotesque for display, a neutral grotesque for UI/body, a monospace for HUD/meta). Do not load webfonts from a CDN and do not name any real commercial typeface in code or comments.
7. Motion timings in §8A are measured stylesheet values, not suggestions. Where the table says "not recorded", choose a tasteful equivalent in the same easing family and do not present your guess as measured in comments.
8. Respect `prefers-reduced-motion`: disable the entry-gate choreography, split-word reveals, parallax and the looping cue/tick animations, fall back to the static stacked layout, and show all content in its final state.
9. The page must remain fully readable with JavaScript disabled or WebGL unavailable: chapters become ordinary sequential sections with generous margins, the gate never blocks content, the rail/HUD/progress strip disappear, and the custom cursor is never applied.
10. Keep the DOM semantic: one `<h1>`, chapter `<h2>`s, service/process `<h3>`s, lists for services, process steps and own products, a real `<form>` with labelled fields for contact, and buttons (not clickable divs) for rail chapters and gate actions.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values — use no others)

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#05070a` | Page ground, gate gradient base, inverted text on light fills |
| `--fg` | `#f3efe8` | Primary warm off-white ink on dark; gate card/button fill |
| `--acc` | `#ff5a2a` | Vermilion accent: CTA fill, active rail chapter, hairline highlights, focus outline, progress fill |
| `--white` | `#fff` | Text on accent fills, visit-link hover text |
| `--ink-light` | `#0c0d10` | Primary ink in the light theme variant; sheet text on light glass |
| `--error` | `#ffb4a8` | Form field-error text and invalid-field border |
| `--foil` | `#ff8a5c` | Warm stop of the identity-card holographic foil gradient |

Secondary ink is `--fg` at roughly 68% opacity, hairlines are `--fg` at roughly 20% opacity, glass cards are `--bg` at roughly 55% opacity with backdrop blur, and scrims are radial/linear gradients of `--bg` (dark theme) or `--fg` (light theme) fading to transparent. The light theme swaps ink to `--ink-light`, keeps the same accent, and lightens scrims; the ground behind the canvas stays dark. There are almost no drop shadows: separation comes from scrims, hairlines, blur and overlap. Corner radius is essentially binary — square panels, buttons and fields (form sheet 2px) versus fully round pills/discs for the site-view bar, sound toggle and cursor/tag dots. Focus is a 2px solid accent outline offset by 3px.

### Layout constants

- Page padding token: `clamp(18px, 3.2vw, 44px)`, used for header padding, chapter left offset, rail right offset and gate padding.
- The WebGL canvas is fixed, `100vw × 100vh`, behind everything; a relatively positioned spacer with negative z-index supplies the scroll height. Chapter panels are fixed overlays, pointer-events-none and opacity 0 until active, then opacity 1 and pointer-events-auto.
- Most chapters anchor lower-left: left = page padding, bottom = 1.2–1.6× page padding. Services/process/products columns are `min(560px, 42vw)` wide; work is `min(780px, 100vw − 2×padding − 90px)`; intro max-width 900px; about max-width 920px; contact spans padding-to-padding in two columns (1fr / 1.1fr, 40px gap, aligned end, internally scrollable); closing chapter is centred, `min(620px, 88vw)`.
- A bottom progress strip 3px tall is divided into per-chapter segments with 3px gaps; each segment fill scales from the left in accent.

### Type system

Three families, all system stacks in your build:

- **Display grotesque**: a wide grotesque stack such as `"Helvetica Neue", Arial, sans-serif` with `font-stretch` 108–125% and weights 750–850 for headlines; a black-weight variant of the same stack for the wordmark, gate title and chapter-jump title.
- **UI grotesque**: a neutral grotesque stack for nav, kickers, rail, buttons — almost always uppercase, letter-spacing .1–.2em, weight 550, 9.5–12px.
- **Monospace**: a mono stack for HUD, meta tables, counters, form notes — letter-spacing .06–.16em, tabular numerals, 9.5–11px. Body copy in a secondary language register uses the UI stack at 12.5–16px, line-height 1.75–1.9, letter-spacing .03–.04em.

Scale (measured clamps): intro headline `clamp(38px, 6vw, 96px)` weight 800 stretch 112% line-height .94 tracking −.028em; work headline `clamp(46px, 8vw, 128px)` weight 850 stretch 125% line-height .86 tracking −.035em; about headline `clamp(28px, 3.3vw, 48px)`; services/process/products headlines capped by viewport height at `min(clamp(26px, 2.5vw, 40px), 5.2vh)`; contact headline `clamp(32px, 4.4vw, 70px)`; gate title `clamp(34px, 5.6vw, 88px)` line-height .92; rolling counter numerals `min(56px, 7vh)` weight 300 stretch 85%; lead/body `clamp(14px, 1.15vw, 16px)` line-height 1.9; card titles 15–20px weight 750. Headline lines are block-level spans with balanced wrapping; split words rise from masked overflow (see §8A).

### Buttons

One rectangular button component is reused everywhere: 1px hairline border, transparent background, padding 9px 13px (12px 16px in hero rows, 13px 20px for form send), uppercase UI type. Hover fills with a foreground-coloured layer that scales in from the left (origin flips between enter and leave), inverting label colour; the accent CTA variant fills white on hover and turns ink-on-accent. The gate primary button is off-white filled with ink text and fills accent on hover. Underlined text links grow a 1px underline from 0 to full width on hover; the contact email link carries a 3px accent underline that grows to a full accent block behind ink text on hover.

## §2 Entry gate, header, rail and HUD

### Entry gate

On first load a fixed full-viewport gate (above everything) covers the page; body scroll is locked until entry. A dark gradient veil (transparent at top to near-solid at bottom) sits over the still-loading scene, with a solid ground layer behind that fades away once ready. Lower-left: a small uppercase kicker, the huge black-weight gate title, a lead paragraph (max 40em, reserved min-height so layout does not jump), a 1px loading bar with accent fill scaling from the left plus a monospace tabular loading status line, a name input (max 380px, mono uppercase, translucent dark fill, hairline border, accent border on focus), an action row of stacked-label buttons (primary "enter" plus secondary options, each with a small muted sub-label), a sound toggle (30×16px pill track, 10px knob, accent when on) and a small mono note. Right side: a holographic identity card, `min(640px, 46vw)`, rotated −3deg, perspective 1600px, tilting in 3D toward the pointer, with a canvas-drawn face, a conic-gradient foil layer (foil orange through pastel stops, colour-dodge blend, masked) and a radial specular highlight following the pointer. On ready, the card fades/rises in and the action row fades up; on enter, the whole gate fades out and header/rail/chapters fade in with a short delay. With no WebGL or reduced motion, the gate is removed entirely and content is static. Exact gate copy is fictional: kicker "Independent web studio", title "VERMILION WORKS", lead explaining the studio designs and builds corporate sites, interactive 3D experiences and web apps, then runs them after launch.

### Header

A fixed header, padded .65×padding top and padding sides, flex with 28px gap: black-weight wordmark at 15px left, uppercase nav (11px, .1em tracking, 22px gaps, 62% opacity rising to full on hover, 1px accent underline scaling in under the active/hovered item), a breadcrumb that is hidden in the desktop layout, and right-hand tools including an accent CTA button that fades out while the contact chapter is active. A soft top gradient scrim sits behind the header. No background bar, border or shadow.

### Chapter rail

Fixed at right = page padding, vertically centred, right-aligned column, 6px gaps. Each chapter row is a grid of label + 56px hairline bar; labels are 10.5px uppercase .16em tracking at 50% opacity (90% hover, full when active, 72% when done), the active label turns accent and its bar fill (scaleX from left) turns accent. The active or hovered chapter expands a sub-list (max-height transition, indented 68px) of 9.5px sub-items at 45% opacity, active sub-item full opacity with accent index. The rail hides while a detail panel is open, before entry, and on small screens.

### HUD, cue, jump card and cursor

Bottom-left monospace HUD (9.5px, .16em, uppercase, tabular): current world/chapter name, a route of small glyphs that light up (dim → ink → accent, with a soft accent glow on lit glyphs), a count and an accent visitor-id slot. Bottom-centre scroll cue: 10.5px uppercase label above a 34px hairline that repeatedly scales down and fades; it hides after scrolling, reappears when idle, swaps its label, and hides during chapter jumps and contact. During a chapter jump, a centred card shows a small kicker, a black-weight uppercase chapter title whose letters rise in staggered, an accent status line, and a 64px shimmering wait hairline. After entry the native cursor is hidden and replaced by a custom cursor element (exact artwork not recorded); text fields keep the text cursor. Floating world labels (9.5px mono, accent index above label, soft text shadow) track 3D anchor points and become clickable links only while active.

## §3 Intro chapter

Kicker with accent index, the 96px-max headline in two or three balanced lines (fictional copy in the register of "Websites with a pulse, built and run by one small studio"), a lead paragraph max 42em at 68% ink, and a button row (primary accent CTA "Start a project", secondary "See the work"). A radial scrim from the lower-left keeps text legible over the scene. Reveal lines rise 22px while fading, staggered by child index.

## §4 Selected work chapter

Accent concept line (12px bold, .06em, max 34em), the giant 128px-max project title with soft halo shadow, then a glass sheet: backdrop blur 14px with slight saturation, translucent near-black fill, 1px accent top border, padding 14px 18px 12px. Inside: description (max 32em, 14–15.5px, weight 500, line-height 1.85), a mono meta table (role / stack / sector-place) above a hairline, and underlined links including an accent-underlined "ask about a similar site" link, plus an optional accent hint line. Six fictional projects cycle through this chapter as scroll progresses, in the register of: a housing company's corporate site with large photography and scroll-linked headlines; a regional real-estate site with vertical tab navigation; a multi-business corporate site split by division; a logistics site with a 3D night-highway scene; a city property site with monochrome photography and wide margins; and two studio experiments (hand-tracking control, scattered-type 3D logo). Client names, places and URLs are invented placeholders; "visit" links point to `https://vermilion-works.example/work/...`. A floating site-view pill bar (blurred dark pill, number, title, mono link, hint) appears when a project scene is entered, and header/rail/HUD/cue fade out in that state.

## §5 About chapter

Kicker, 48px-max headline, body paragraph max 46em at 68% ink, and a three-column facts strip above a hairline (max 520px): small muted labels over 20px bold values separated by vertical hairlines — fictional values in the register of a founding year, a home region, and a service area. Keep exactly three facts.

## §6 Services chapter

Kicker, height-capped headline, a rolling counter (light 56px-max numerals that roll up on change, with a small uppercase unit label), and a list of eight services, each row hairline-topped with mono accent index (01–08), 15–20px title and 12.5px muted description. Fictional register: art direction & web design; real-time 3D and shaders; motion & interaction; web apps / SPA; app development; CMS & site builds; SEO & performance; launch & operation. Below, a steps strip of bordered uppercase chips joined by accent separators. On narrow screens the grid becomes two columns and descriptions hide.

## §7 Process and own-products chapters

Process: kicker, headline, rolling counter, and a five-step list. Rows are two-column (46px mono index + content), hairline-separated, 38% opacity when upcoming, 60% done, full when active; the active row gains an accent hairline sweeping across its top, accent index, slightly shifted title, an expanding description (max-height/opacity/margin), and a 36px accent tick that repeatedly runs along its bottom edge. Fictional steps: hearing & goals; proposal & estimate; design; build & device checks; launch & operation. Own products: the same list mechanics inside a glass sheet, four fictional entries (a beginner web-production school, a creative-dev blog, a public-services navigator, a motion-pattern dictionary), each expanding to a description and a bordered "visit" row (mono accent label left, bold label right) that fills accent with white text on hover. A card-grid variant (four columns, min-height 190px, blurred translucent cards lifting 4px with accent border on hover) exists for the static fallback.

## §8 Contact and closing chapters

Contact: left column kicker, 70px-max headline, secondary-language paragraph, and the large email link (`hello@vermilion-works.example`, 20–36px, weight 850 stretch 120%, 3px accent underline growing to a full block on hover). Right column a glass form sheet (blur 12px, hairline border, 2px radius, deep soft shadow, padding 20px, two-column grid 12px/14px gaps): labelled fields with bottom hairlines only (name, company, email, project type select, budget select, message textarea min-height 84px, full-width rows where needed), accent focus underline growing from the left, error text in the error colour with invalid borders to match, a honeypot field clipped out of view, help text, and a send row with button (disabled state 60% opacity, wait cursor) plus a status note. Project-type and budget options are fictional placeholders. Footer strip inside the chapter: mono uppercase 10.5px, space-between, above a hairline. Closing chapter: centred kicker, 38px-max headline, muted paragraph, a tribute line with accent uppercase suffix, tiny 9px mono credits at reduced opacity, an accent log line, and a centred button row (back to top / contact).

## §8A Motion Table

Source hierarchy: captured events first, then measured stylesheet values, then bundle literals, then live observation. CDP re-capture (1440×900) recorded 31 genuine started events; the CDP-observed rows are listed first below with their measured durations, delays and easings exactly as captured. The remaining rows are measured stylesheet values for motion the capture did not reach; anything neither captured nor measured is "not recorded". Mobile (390×844) capture produced no output before timeout, so no mobile-only timing is claimed. Easings measured: primary `cubic-bezier(.2,.7,.1,1)`, secondary `cubic-bezier(.77,0,.175,1)`, tertiary `cubic-bezier(.16,1,.3,1)`.

### CDP-observed rows (desktop 1440×900, 31 genuine started events)

| Trigger | Element | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Process step active (looping) | Bottom tick (×3 instances) | Run along row edge, infinite | 2800ms | secondary per keyframe, 400ms delay |
| Chapter jump wait (looping) | Wait hairline | Shimmer sweep, infinite | 1400ms | linear |
| Idle (looping) | Scroll cue hairline | Scale/fade loop, infinite | 1800ms | primary per keyframe |
| Loading progress | Load bar fill element | Transform (scaleX from left) | 400ms | primary |
| Gate ready | Gate veil layer | Opacity to 0 | 1600ms | primary, 200ms delay |
| Gate ready | Identity card | Opacity in | 900ms | primary, 200ms delay |
| Gate ready | Identity card | Transform settle | 1200ms | primary, 200ms delay |
| Gate ready | Gate action rows (sound row, name field, start row) | Opacity + transform rise | 600ms each | primary |
| Gate ready | Jump/status line | Opacity in | 500ms | tertiary |
| Scroll / chapter change | Chapter button | Opacity | 300ms | ease |
| Rail hover/active | Sub-list | max-height + margin-top + margin-bottom open | 600ms each | primary |
| Nav active | Nav link | Opacity | 300ms | ease |
| Nav hover | Nav underline pseudo-element | Transform scaleX | 450ms | primary |
| Scroll progress | HUD current marker (repeated) | Colour + opacity | 600ms each | ease |

### Stylesheet-measured rows (not reached by this capture)

| Trigger | Element | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Page load | Gate veil solid layer | Opacity to 0 when ready | 1600ms | primary, 200ms delay |
| Page load | Gate identity card | Opacity 0→1, rise/settle at −3deg | 900ms opacity, 1200ms transform | primary, 200ms delay |
| Page load | Gate action row | Opacity 0→1, translateY 10px→0 | 600ms | primary |
| Loading progress | Gate load bar fill | scaleX from left | 400ms | primary |
| Pointer move | Identity card tilt / foil / specular | rotateX/rotateY toward pointer, foil angle follows | not recorded | not recorded |
| Card flash | Foil layer | Opacity .85→1 with brightness 1.8 at 25%→.85 | 1600ms | primary |
| Enter click | Whole gate | Opacity to 0, visibility hidden | 1100ms | primary |
| Enter complete | Header / rail | Opacity to 1 | 900ms | primary, 300ms delay |
| Scroll to chapter | Chapter panel | Opacity 0→1 cross-fade | 450ms | primary |
| Chapter active | Reveal lines | Opacity 0→1, translateY 22px→0, staggered | 850ms transform, 600ms opacity | primary, delays 0/50/100/150/200/250/300/350ms by child |
| Chapter active | Split words | translateY 108% rotate 4deg→none, masked | 1000ms | primary, delay = index×45ms+60ms |
| Scroll progress | Rail bar fill / progress strip fill | scaleX from left | not recorded (scroll-linked) | not recorded |
| Rail hover/active | Sub-list | max-height 0→200px, margins open | 600ms | primary |
| Nav hover/active | Underline | scaleX 0→1 from left | 450ms | primary |
| Button hover | Fill layer | scaleX 0→1, origin flips enter/leave; label colour | 600ms fill, 450ms colour | secondary fill, tertiary colour |
| Link hover | Underline growth | background-size 0→100% width | 600ms | tertiary |
| Email hover | Accent block | background-size 100%×3px→100%×100%, colour | 600ms | tertiary |
| Field focus | Input underline | background-size 0→100% 1px; border colour | 700ms, 400ms | tertiary |
| Process step active | Row opacity | .38/.6→1 | 600ms | tertiary |
| Process step active | Top accent hairline | scaleX 0→1 | 1000ms | secondary |
| Process step active | Description expand | max-height, opacity, margin, translateY 6px→0 | 700/550/700/700ms | tertiary |
| Process step active | Bottom tick run | translateX −40px→end, fade in/out, infinite | 2800ms | secondary, 400ms delay |
| Counter change | Rolling numeral | translateY 100%→0, opacity in by 35% | 900ms | tertiary |
| Products row active | Expanding detail | grid-template-rows 0fr→1fr, opacity | 550ms, 450ms | primary |
| Card hover (fallback grid) | Site card | translateY −4px, border to accent | 400ms transform, 300ms border | primary |
| Visit row hover | Fill to accent, text white | background/border/colour | 300ms | primary |
| Idle | Scroll cue hairline | scaleY 0→1 by 60%, fade out, infinite | 1800ms | primary |
| Chapter jump | Jump title letters | translateY 30%→0, opacity 0→1 | 700ms transform, 500ms opacity | primary |
| Chapter jump wait | Wait hairline shimmer | background-position sweep, infinite | 1400ms | linear |
| Sound toggle | Track/knob | background, knob translateX 14px | 250ms | primary (knob) |
| Theme change | Ink/scrim colours | colour/background cross-fade | 500ms | default |
| HUD route | Glyph lighting | colour/opacity, glow shadow | 600ms, 800ms shadow | default |
| Scroll | Background 3D scene travel, camera moves, world-label tracking | scene-specific | not recorded | not recorded |
| Hover | Custom cursor states | shape/label changes | not recorded | not recorded |

Reduced-motion and no-WebGL fallbacks remove the cue, tick, roll and shimmer animations and all reveal transforms, per Rules 8–9.

## Responsive

Measured breakpoints: 1240px, 900px, 760px, plus max-height 620px compression, coarse/fine pointer variants and reduced-motion. At the small breakpoint the top nav and rail disappear, work panel takes full padded width, services/products columns go full width with two-column service grid and hidden descriptions, process rows compress, fallback site cards go two-column with hidden text, contact stacks to one column starting 90px from top with a single-column form, form field text rises to 16px (labels 14px) to prevent focus zoom, the gate becomes top-aligned and scrollable with the identity card full-width above the copy at −1.5deg, and the HUD collapses to the route glyphs only. Chapter panels remain lower-left anchored with scrims; headline clamps carry the scale down to 390×844 without separate mobile sizes. Coarse pointers lose hover-dependent affordances; fine pointers get the custom cursor. Short viewports compress services/process/products headlines and row padding via viewport-height caps so chapters never overflow.

## What does not exist

No cookie/consent banner, no newsletter modal, no chat widget, no pricing table, no blog index, no team grid, no testimonial carousel, no logo wall, no map embed, no social feed, no search, no language switcher in the header tools beyond what is specified, no footer sitemap beyond the contact chapter's footer strip, and no separate about/services pages — everything lives in the single scroll-driven homepage. Do not invent any of these.

## Build

Build a single page with: fixed canvas placeholder scene (gradient/particle field in palette colours, scroll-progress-reactive, `aria-label` describing intended 3D scene), scroll spacer, entry gate with tilting foil identity card and sound toggle, fixed header, chapter rail, HUD, progress strip, scroll cue, jump card, eight fixed chapter panels with the fictional copy above, and a static stacked fallback for no-JS/no-WebGL/reduced-motion. Drive chapter activation, rail/progress fills, counters and process/product expansion from scroll position; keep all timings exactly as §8A. All links use `https://vermilion-works.example/...`, all media are placeholders, and the seven palette hexes are the only solid colours in the code.

## Verify

Check at 1440×900 and 390×844: gate blocks scroll until entry and fades in 1100ms; card tilts with foil/specular following the pointer; chapters cross-fade in 450ms with reveal lines staggered 50ms apart and split words at index×45+60ms; rail active label/bar turn accent and sub-lists expand in 600ms; process active row sweeps its top hairline in 1000ms and runs its tick every 2800ms; counters roll in 900ms; cue loops at 1800ms and hides on scroll; button fills sweep in 600ms with origin flip; contact form validates with error-colour messages and never submits anywhere real; reduced-motion and no-JS fallbacks show all chapters stacked and readable; no consent banner or invented section appears; only the seven palette hexes and `.example` links occur in the output.
