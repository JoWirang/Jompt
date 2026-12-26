---
title: Maren Holt — Independent Design Practice
sourceUrl: https://amoscimpean.com/
siteType: Portfolio & Agency
author: tole
tags: [portfolio, designer, dark, interactive, customizer]
---

# Maren Holt — Independent Design Practice

## Role

You are a front-end developer and interaction designer building a one-page portfolio for a fictional independent designer. The page is dark, quiet, and typographic, with three playful systems layered over an otherwise restrained layout: a living heatmap backdrop in the hero, a frosted project-card rail that tracks scrolling through the work, and a visitor-facing "Style" customizer that lets people bend the site's text size, corner radius, font weight, colour mode, and typeface flavour in real time. A conversational brief form in the footer replaces a conventional contact form. Every image and film is a labelled placeholder box; you do not fetch real photography, video, logos, or fonts by name.

## Goal

Recreate the feeling of a senior designer's personal site that is itself the strongest case study: a full-viewport hero over a slowly shifting thermal-gradient canvas, a three-line serif statement, then seven large project mosaics made of image and film tiles, an about and services section with a client logo row, and a footer that asks one big question and lets the visitor type a reply inline. Success means the page feels calm and expensive at rest, but rewards curiosity — hovering, scrolling, and opening the Style panel all produce smooth, weighted motion, and nothing ever jumps, flashes, or blocks reading.

## Rules

- Fictional content only. The designer is Maren Holt, an independent designer based in the fictional coastal city of Porto Azul. The seven projects are Fern Orbital (satellite-imaging website), Pello (finance app), Vesper Sound (branding and website), Cobalt Systems (infrastructure website), Gear & Grain Motors (visual identity and website), Lumi Skin (beauty-device website), and Harbor Foxes (sports-club brand). Invent all client names, employers, awards, dates, and biographical details in the same spirit. Do not use any real person's name, real client or employer name, real award or event name, or real place name anywhere.
- All media are labelled placeholder boxes: `[IMAGE PLACEHOLDER — phone at blue hour]`, `[FILM PLACEHOLDER — orbit view with HUD]`, `[LOGO PLACEHOLDER — client wordmark]`, `[PORTRAIT PLACEHOLDER — designer headshot]`. Never hotlink or embed real media, and never reproduce a real logo.
- Any email or link shown in the interface must use a `.example` address, for example `hello@marenholt.example` and `https://marenholt.example/work`. Social links are plain text labels pointing at `.example` addresses.
- No cookie banner, consent dialog, newsletter modal, chat widget, or tracking prompt of any kind. The footer brief conversation is page content, not a floating widget.
- No proprietary font names. Describe type by character only (see §1) and use system or openly licensed equivalents.
- Colour is restricted to the measured palette in §1. Do not invent additional hex values; use opacity variations of palette colours for intermediate tones. The one exception is the hero heatmap gradient, which is described in words in §3 and must be built from smooth blends between deep navy, blue, cyan, pale yellow, amber, and the palette's signal orange — do not add new named hex swatches for it.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate — never present an estimate as measured.
- Sound is off by default and only ever starts from the explicit sound toggle inside the Style panel. Nothing autoplays audibly.
- The page must remain fully readable with JavaScript-driven decoration disabled, with a keyboard, and on a narrow phone viewport. The heatmap, blur bar, and customizer are enhancements, never prerequisites.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours; use opacity for everything else):

| Role | Hex | Usage |
|---|---|---|
| Page background / ink | `#000` | Main sheet background, primary text on light surfaces, footer text |
| Near-black panel | `#0d0d0d` | Raised dark panels and card fills on the dark sheet |
| Primary light text | `#fff` | Hero statement, headings on dark, logo wordmark |
| Soft light grey | `#e7e7e7` | Nav links, body text on dark, footer sheet background |
| Mid grey | `#979797` | Muted labels, placeholders, secondary text, customizer guide circles |
| Deep grey | `#6b6b6b` | Tertiary text and quiet metadata |
| Signal orange | `#ff4c00` | Rare accent: heatmap hot end, tiny highlights only — never body text |

Translucent variants measured in use: white at 10% for the hero pill button fill, black at 10% for hairline rules on light surfaces, light grey at 80% for frosted cards, black at 18% plus black at 8% for the two-layer card shadow, and black at 5% for the customizer card shadow. A small green "available" dot exists in the reference; render it as a palette-neutral pulsing dot or a softened signal-orange dot rather than adding an eighth hex.

Type character, two voices that the visitor can remix (see §9):

1. **Serif display voice** — a light, bookish serif with low contrast and gentle bracketed serifs, weight 300, sentence case, tight leading. Hero statement `50px` on desktop, `48px` on tablet, `32px` on phone, line-height 100% (110% on phone), letter-spacing `-0.02em`. Section headings `34px` (32px on phone) at 110–130% leading. About lead paragraphs `24px` desktop / `20px` phone at 120% leading with `14px` paragraph spacing. This voice carries the hero, headings, and about copy.
2. **Sans working voice** — a neutral grotesque sans, weight 300 for body and 400 for emphasis, used for navigation (`16px`, rising to `20px` in one breakpoint variant, line-height 100%), body text (`16–18px`, 130% leading), small labels (`14px`, 130% leading), the wordmark (uppercase, letter-spacing `0.1em`, 120% leading), the hero pill button (`20px`), and the footer brief conversation (a very light weight-200 setting at `44px`, line-height 1.16, letter-spacing `-0.01em`). Micro-labels inside the customizer are `10px` uppercase with `0.06em` letter-spacing; its controls are `12–14px`.

Layout constants measured from the reference: content column max-width `1400px`; page side padding `40px` desktop, `20px` tablet, `15px` phone; hero height `100vh` with `25px` bottom padding; work section bottom padding `160px` desktop, `120px` tablet, `96px` phone, with `16px` / `12px` / `8px` gaps between project blocks; tile and card gaps mostly `8–16px`; corner radii `4px` (small chips), `8px` (icons and small tiles), `11–12px` (cards and project tiles), `30px` (hero pill), `32px` (bottom corners of the main dark sheet, `10px` on phone), and full circles for dots and customizer handles. The frosted project card uses `backdrop-filter: blur(32px)`; the customizer card uses `blur(20px)`. Breakpoints are `810px` and `1200px` (phone below 810, tablet 810–1199, desktop 1200 and up), with an additional wide tier at `1920px` that only widens tile sizing formulas.

## §2 Navigation (blending top bar)

A fixed top bar that visually blends with whatever scrolls beneath it — transparent background, light text over the dark hero, and it must stay legible over both dark and light sections (use mix-blend or a scroll-aware colour swap; the exact blending mechanism was not recorded, so choose one and note it as an estimate).

- Left: the wordmark "MAREN HOLT" in the sans voice, uppercase, `0.1em` letter-spacing, linking home. It enters from `translateY(60px)` inside a `perspective(1200px)` wrapper.
- Right (desktop): a row of text links with trailing commas as punctuation — "Work," "About," "Contact" — plus "Moodboard," as a fourth item. Each link is a two-line rolling label: the same word stacked twice inside an overflow-hidden mask, rolling up on hover. The roll duration was not separately recorded; the measured family value for link motion is `220–240ms` with `cubic-bezier(.16,1,.3,1)` (see §8A), so use that and mark it as derived, not directly measured. Link colour is soft light grey `#e7e7e7`.
- The whole bar enters from `translateY(-80px)` with perspective on load (duration in §8A).
- Phone/tablet: the link row collapses to a "Menu" text button (`18px`) whose label rolls to "Close" — the two labels are stacked in a mask and translate `110%` over `450ms` with `cubic-bezier(.16,1,.3,1)`, measured in CSS. Opening reveals the four links stacked, each fading/sliding in; the exact stagger was not recorded.
- When the footer brief field is focused, the nav (and other chrome) dims to 18% opacity over `220ms`, returning to full opacity on hover or focus-within. Reproduce this focus-dim behaviour; it is part of the site's character.

## §3 Hero — heatmap backdrop and statement

The hero is one full viewport (`100vh`), bottom-aligned, over a living backdrop:

- **Heatmap canvas**: a full-bleed canvas rendering a smooth thermal gradient — deep navy through blue and cyan to pale yellow, amber, and signal orange `#ff4c00` at the hot end — with soft blobby isotherm shapes that drift slowly, like a weather radar or infrared scan. It sits in a sticky `100vh` viewport layer behind the content, starts near-invisible (opacity about 0.001 in the reference markup) and fades in, and is pointer-events none and aria-hidden. On phone widths the canvas layer widens to about 230% so the gradient does not squash. The exact drift speed and blob algorithm were not recorded; keep movement glacial and continuous, pause it when the tab is hidden, and freeze it under `prefers-reduced-motion`. A faint film-grain or dither over the gradient is acceptable flavour.
- **Statement**: three stacked lines in the serif display voice, white `#fff`, each line its own masked reveal unit starting at `translateY(50px)`: for example "Designer working where / brand meets product, building / identities that outlast trends." On phone the three lines merge into one wrapped paragraph. Lines reveal in sequence on load (see §8A for measured timings); a pre-reveal state holds them at `translateY(24px)` and near-zero opacity, settling over `1200ms` after a `2200ms` delay in one measured CSS variant — treat that as the slow, cinematic end of the entrance and do not make the hero feel snappy.
- **Pill button**: below the statement, a pill (`30px` radius) filled with white at 10% opacity, label "More about me" in `20px` sans, with a small white dot that is hidden at rest (opacity 0, offset up by half its height) and appears on hover. It anchors to the about section and starts at `translateY(50px)` before its entrance.
- **Bottom row**: a quiet metadata row at the hero's foot — left, a small line such as "Independent practice, est. 2019" (fictional); right, an availability cluster: a pulsing dot with expanding ring beside "Open for new enquiries", and a city-plus-live-clock pair ("Porto Azul" and a tabular-numeral local time that updates every minute). The pulse ring scales from 1 to 2.6 while fading out over `3200ms` with `cubic-bezier(.16,1,.3,1)`, infinite; the core dot breathes between full and 60% opacity over `3200ms` ease-in-out, infinite; the whole cluster fades in over `800ms` after a `2400ms` delay. Bottom-row items start at `translateY(30px)` before entering.

## §4 Work — seven project mosaics

The work section is a vertical stack of seven project blocks on the black sheet, each block a mosaic of image and film placeholder tiles (roughly six to ten tiles per project, mixing wide 3:2 and 16:9 tiles, portrait tiles near 3:4, and square tiles), arranged in two-up rows and asymmetric splits inside the `1400px` column. Tiles have `11–12px` radii and `8–16px` gaps. Film tiles are muted, looping, inline placeholder boxes labelled `[FILM PLACEHOLDER — …]` with a subtle play glyph; they must never autoplay with sound, and under reduced motion they show a static labelled frame.

Each project, in order, with fictional tile subjects in the same spirit as the reference:

1. **Fern Orbital** — website, 2026: orbit-view film with HUD overlay, phone at blue hour, horizon lockup, laptop ground-track view, service-scenario diagram, heat-scanner film.
2. **Pello** — finance app, 2026: laptop wealth dashboard, app icon, money-conversation film, savings plan, construction metaphor, cheque-payment flow, colour palettes, look selector, fund sheet, spendable-balance card, home chart.
3. **Vesper Sound** — branding and website, 2025: colour system, phone artist pages, services display, ray-window film, poster, vinyl sleeve.
4. **Cobalt Systems** — website, 2026: storyboard display, sense-compute-respond diagram, careers page, pipeline display, phone home, tablet home.
5. **Gear & Grain Motors** — visual identity and website, 2026: laptop sold-cars view, cold-open film, phone gallery, hero strips, logotype crafting, plate front.
6. **Lumi Skin** — website design, 2026: colour-watch film, text-flip tile, colour-switch tile, laptop process view.
7. **Harbor Foxes** — brand, 2016: run-in film and identity tiles.

Project titles and metadata do not sit as captions under each mosaic; instead they live in the frosted card rail (§5) and in an archive/index overlay (§10). Tiles reveal on scroll with the shared reveal system (§8A): fade, rise, and de-blur. Hovering a tile may scale its inner placeholder slightly; the exact hover scale was not recorded, so keep it at or below 1.02 and mark it as an estimate. The whole work section carries `160px` bottom padding on desktop so the last mosaic clears the footer sheet.

## §5 Blur bar and frosted project-card rail

Two coupled systems track the visitor's progress through the work:

- **Blur bar**: a fixed gradient-blur strip (about `18vh` tall, desktop and tablet only — hidden below `810px`) that progressively blurs content passing under one edge of the viewport. It is built from stacked backdrop-blur layers stepping from about `0.09px` to `12px`, each masked to a horizontal band, producing a smooth blur ramp rather than a hard frosted edge. It is aria-hidden and pointer-events none.
- **Project-card rail**: a frosted card (`12px` radius, light grey at 80% opacity, `blur(32px)` backdrop, shadow `0 10px 28px` black at 18% plus a 1px ring of black at 8%) that appears while scrolling through the work and shows the current project: a small `8px`-radius icon placeholder, the project title, a subline such as "Website, 2026", a tag, and a "View" label. The card swaps content as each project block becomes the active one (the reference tracks the project whose top passes 60% of viewport height), springs with stiffness 380 / damping 40, scales to 1.02 on hover while open, closes `160ms` after the pointer leaves, and hides shortly after scrolling stops or when the work section is left. Its opacity tween is `250ms` opening, `120–300ms` closing depending on state, and its clip-path settles over `180ms` after a `300ms` delay. Clicking the card goes to the work index. On phone the rail is replaced by simple in-flow captions or omitted; do not let it cover tile content.

## §6 About

An about section on the dark sheet, anchored as `#about`:

- Heading in the serif voice (`34px`): "Hey, I'm Maren" (fictional). It enters from `translateY(40px)` with perspective.
- Lead paragraph (`24px` serif): a one-line summary such as "Designer with 12+ years across brand and digital product."
- Two body paragraphs (`20–24px` serif, 120% leading): a career summary naming fictional former studios and cities, and a present-tense paragraph about running an independent practice in Porto Azul, designing and building brands, websites, and apps end to end for founders.
- A credentials list of three short lines with bold lead-ins, all fictional: "Speaker, Northlight Design Week 2026", "Host, Launch Night for a fictional design tool", "Featured practitioner, fictional directory listing". Keep the format — bold role, comma, plain detail — and invent the details.
- Layout: text column left-aligned within the `1400px` column, generous vertical rhythm, hairline rules in white at 10% between groups. A portrait placeholder may sit beside the text on desktop; if used, label it `[PORTRAIT PLACEHOLDER — designer headshot]` and give it a `12px` radius.

## §7 Services and clients

- A sub-heading "In short, what I do" followed by three grouped lists in the sans voice (`16–18px`, 130% leading), each group with a small muted label: **Product** (Strategy & Concept, UX/UI Design, Design Systems, Website Development), **Branding** (Brand Strategy, Brand Positioning, Identity Design, Brand Guidelines), and **Types of work** (Web & Mobile Apps, eCommerce, Corporate Websites, Landing Pages & Marketing Sites). Lists reveal with the shared scroll-reveal; group labels use mid grey `#979797`.
- A "Clients" heading (`34px` serif) above a single row of client wordmark placeholders (`[LOGO PLACEHOLDER — client wordmark]`, about eight to ten, white on dark, equal optical height, `10px` gaps, `10px` padding). The row may drift slowly sideways as a marquee; the drift speed was not recorded, so keep it slow, pause on hover, and freeze under reduced motion. Never draw a real company's logo; simple fictional wordmarks in the sans voice are enough.

## §8 Contact footer — brief transcript

The main dark sheet ends with `32px` rounded bottom corners (`10px` on phone), revealing a light footer sheet in soft light grey `#e7e7e7` with black text. The footer is a conversation, not a form:

- A large question in the weight-200 sans at `44px` (line-height 1.16, letter-spacing `-0.01em`), for example "What would you like me to have a look at?", followed inline by a borderless auto-growing textarea with the placeholder "Write back…" in mid grey `#979797`. The textarea shares the question's type size so typing feels like continuing the sentence. A "Send ↵" text button (`14px`) sits at the right, invisible until the field has content, fading over `220ms` with `cubic-bezier(.16,1,.3,1)`. Sending opens the visitor's mail app addressed to `hello@marenholt.example` with the typed text as the body — no server endpoint, no account, no stored data.
- Project-type option choices precede the free-text field — four choices in the spirit of Brand / Website / App / Brand + website — and choosing one advances the transcript; option rows rise `10–14px` while fading in over `450–500ms` with `cubic-bezier(.16,1,.3,1)`, colour transitions over `220ms`, and on phone each option becomes a full-width row with a hairline bottom border and `8px` vertical padding.
- A status line under the conversation: a `4px` pulsing dot (opacity cycling 1 → 0.35 over `2600ms` ease-in-out, infinite; a companion typing dot cycles over `1100ms`) beside "Taking on new projects", then the email `hello@marenholt.example`, then a comma-separated row of social text links (fictional labels pointing at `.example` addresses), then a right-aligned colophon such as "Designed & built by hand. Typeset in a bookish serif and a neutral grotesque." Footer links use an underline that grows from 0 to full width over `240ms` with `cubic-bezier(.16,1,.3,1)` on hover; one colophon link keeps a permanent underline that retracts on hover, with a small arrow nudging `0.08em` right and `0.1em` up over `240ms`.
- Focusing the textarea dims the nav, status line, labels, and customizer button to 18% opacity over `220ms` (hover or focus-within restores them); on touch devices this dimming is disabled. Under reduced motion, all footer entrance animations are removed.

## §9 Style customizer

A floating "Style" control, bottom-right, desktop and tablet only (hidden on phone), that opens a frosted card (`12px` radius, light grey at 80%, `blur(20px)`, shadow black at 5%) above the button. The whole customizer fades/slides in over `600ms` with `cubic-bezier(.16,1,.3,1)` once the page settles, and the card itself opens from `translateY(8px) scale(.98)` and transparent.

- Header row: "Style" label (`14px`), a sound on/off icon button (16px speaker glyph, `6px` radius), and a "Reset" text button that restores defaults.
- A Venn-like control surface (about `422 × 357px`): three overlapping guide circles stroked in mid grey `#979797`, with three draggable handles — "Text" (large handle, drag sideways for text size), "Radius" (drag up/down for corner radius), and "Weight" (drag left for light, right for bold). Handle labels are `10px` uppercase with `0.06em` tracking; handles are filled black at 10% with a 1px stroke, expose slider roles with descriptive aria-labels, and are fully keyboard-adjustable. Dragging updates CSS variables live: a global font-size scale, a global corner-radius scale applied to tiles/cards/buttons, and font-weight axes for both voices. Handles have a playful wobble while dragged (tiny 1–1.5px translations) and a greeting pop (`translateY(4px) scale(.85)` to rest) when the panel first opens; rendered capture measured the three wobble loops at `4500ms`, `5000ms`, and `6000ms`.
- Two segmented radio groups under the surface, each a pill track (`9px` radius, black at 8% fill, `3px` padding) with a sliding thumb (`6px` radius) that translates over `240ms` with `cubic-bezier(.16,1,.3,1)` and labels (`12px`) whose colour transitions over `240ms`: **Colour mode** — Light / Dark (Dark selected by default; Light flips the sheet to light with black text), and **Typeface** — Serif / Mix / Sans (Mix by default; Serif sets headings and body in the serif voice, Sans sets everything in the sans voice).
- The trigger button itself transitions transform over `300ms` and opacity over `220ms`, presses to `scale(.94)` over `120ms`, and its dot-grid icon rotates 180° and squashes to `scale(1.15,.8)` over `160ms` when open. Choices persist for the session only; Reset returns text size, radius, weight, Dark, and Mix. The customizer must never trap focus, must close on Escape, and must not cover the footer send button.

## §10 Archive / index overlay

An index overlay listing all seven projects as rows or cards (title, discipline, year, small thumbnail placeholder), reachable from the card rail and the Work link. Rows enter with `translateY(16px)` fade over `500ms` with `cubic-bezier(.16,1,.3,1)`; tiles inside stagger in over `900ms` with delays of `180ms + 60ms` per index; case text rises `10px` over `800ms` with delays of `120ms + 70ms` per line; the backdrop fades over `280ms` linear; closing fades the backdrop over `300ms` linear after a `200ms` delay, the body over `240ms` linear, and the close control exits over `260ms`. A close button transitions transform over `160ms` and colours over `220ms`; a "more" link sits at 50% opacity, rising to full over `220ms`, its arrow nudging `2px` right and `2px` up over `220ms`. A blinking caret (`1000ms` steps(1), infinite) may mark the active row. Loading tiles breathe between 60% and full opacity over `1600ms` ease-in-out, alternate, infinite. Filter controls, if present, dock at the right edge (`40px` desktop, `20px` tablet, `15px` phone). Horizontal wheel gestures over the overlay should not hijack vertical page scroll.

## §8A Motion Table

Evidence priority: CDP-rendered events first, then measured CSS, then JS literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it. The site's signature easing is `cubic-bezier(.16,1,.3,1)` — a long, soft expo-out used for nearly everything; the secondary curve is `cubic-bezier(.25,1,.5,1)` for slow entrances.

Rendered capture confirmed the motion system at scale: 803 genuine animation-started events on desktop (1440×900) and 394 on mobile (390×844), with no consent, cookie, spinner, or third-party-widget artifacts among them. The dominant rendered families were the scroll reveal (opacity `700ms` ×112 desktop / ×121 mobile, filter de-blur `600ms` ×100 desktop), masked line reveals (transform `1400ms` ×40 desktop / ×72 mobile, clip-path `1400ms` ×6 / ×15), the project-card rail's unnamed web animations (`250ms` ×126, `180ms` ×119, `120ms` ×90, `300ms` ×66 on desktop — far fewer on mobile, where the rail is suppressed), hero word reveals (`1500ms` ×14 on desktop with delays stepping roughly `1250–3170ms`), footer conversation entrances (`500ms` rise/option, `450ms` fade, `1100ms` typing dot, `2600ms` status pulse, both viewports), link underlines (`240ms`), the `3200ms` availability pulse (desktop), customizer handle wobbles (`4500ms`, `5000ms`, `6000ms` loops, desktop), a `1750ms` load animation after a `1250ms` delay (desktop), the mobile hero pre-reveal (`1200ms` after `2200ms`), and a very slow `140880ms` linear logo-row drift in both viewports. Rendered easing was overwhelmingly `cubic-bezier(.16,1,.3,1)` (673 of 803 desktop events; 225 of 394 mobile), with `cubic-bezier(.22,1,.36,1)` as the secondary curve for line/word reveals; CSS-animation events report linear at effect level, with the real curve in the stylesheet values below.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| C1 | Hero statement lines, load | Rise from translateY(50px), fade | 1500 | 0 / line stagger not recorded | cubic-bezier(.25,1,.5,1) | JS literal |
| C2 | Hero pre-reveal settle (one variant) | translateY(24px) + opacity .01 → rest | 1200 | 2200 | cubic-bezier(.25,1,.5,1) | CSS measured |
| C3 | Nav bar, load | translateY(-80px) + perspective → rest | 1800 | 700 | cubic-bezier(.25,1,.5,1) | JS literal |
| C4 | Wordmark, load | translateY(60px) → rest | 3000 | 1000 | cubic-bezier(.4,0,.2,1) | JS literal |
| C5 | Hero pill / bottom row, load | translateY(50px) / translateY(30px) → rest | 1500 | 100–200 | cubic-bezier(.25,1,.5,1) | JS literal |
| C6 | Availability pulse ring, idle loop | Scale 1 → 2.6, opacity .5 → 0 | 3200 | 0, infinite | cubic-bezier(.16,1,.3,1) | CSS measured |
| C7 | Availability core dot, idle loop | Opacity 1 → .6 → 1 | 3200 | 0, infinite | ease-in-out | CSS measured |
| C8 | Availability cluster, load | Fade in | 800 | 2400 | cubic-bezier(.16,1,.3,1) | CSS measured |
| C9 | Scroll reveal (shared system) | Opacity + translateY + blur(10px) → rest | 700 / 800 / 600 | per-element variable | cubic-bezier(.16,1,.3,1) | CSS + JS literal |
| C10 | Line reveal (masked lines, on scroll) | Transform → rest, per-line stagger | 1400 | stagger step not recorded | cubic-bezier(.16,1,.3,1) family | JS literal |
| C11 | Drawn hairlines, on scroll | Clip-path draw | 1400 | per-element variable | cubic-bezier(.45,0,.2,1) | JS literal |
| C12 | Link underline / label colour, hover | Background-size 0 → 100% / colour | 240 / 220 | 0 | cubic-bezier(.16,1,.3,1) | CSS measured |
| C13 | Mobile Menu/Close label roll | translateY 110% swap | 450 | 0 | cubic-bezier(.16,1,.3,1) | CSS measured |
| C14 | Project-card rail, scroll/hover | Spring position, scale 1.02 on hover | spring 380/40 | close 160 after leave | spring | JS literal |
| C15 | Project-card rail opacity / clip | Fade / clip-path settle | 250 open, 120–300 close / 180 | clip delay 300 | cubic-bezier(.16,1,.3,1) | JS literal |
| C16 | Footer option rows, enter | Rise 10–14px + fade | 450–500 | stagger not recorded | cubic-bezier(.16,1,.3,1) | CSS measured |
| C17 | Footer send button, has text | Fade in | 220 | 0 | cubic-bezier(.16,1,.3,1) | CSS measured |
| C18 | Footer status pulse / typing dot | Opacity cycle | 2600 / 1100 | infinite | ease-in-out | CSS measured |
| C19 | Focus-dim chrome, textarea focus | Opacity → .18 | 220 | 0 | cubic-bezier(.16,1,.3,1) | CSS measured |
| C20 | Customizer entrance / card open | Fade + translateY(8px) scale(.98) → rest | 600 | 0 | cubic-bezier(.16,1,.3,1) | CSS measured |
| C21 | Customizer segmented thumb + labels | Translate / colour | 240 | 0 | cubic-bezier(.16,1,.3,1) | CSS measured |
| C22 | Customizer button press / icon morph | scale(.94) / rotate 180° scale(1.15,.8) | 120 / 160 | 0 | cubic-bezier(.16,1,.3,1) family | CSS measured |
| C23 | Archive rows / tiles / case text, open | Rise + fade, staggered | 500 / 900 / 800 | 180+60×i / 120+70×n | cubic-bezier(.16,1,.3,1) | CSS measured |
| C24 | Archive backdrop / close, exit | Fade out | 300 / 240–260 | backdrop delay 200 | linear / cubic-bezier(.16,1,.3,1) | CSS measured |
| C25 | Archive loading tile breathe / caret | Opacity .6↔1 / blink | 1600 / 1000 | infinite | ease-in-out / steps(1) | CSS measured |
| C26 | Page transition (route change) | Fade + rise 16px in, fade out | 500 in / 250 out | 100 in / 0 out | cubic-bezier(.16,1,.3,1) | JS literal |
| C27 | Logo row drift | Slow linear translate loop | 140880 | 0, infinite | linear | CDP desktop + mobile |
| C28 | Customizer handle wobble | Tiny 1–1.5px translations, three loops | 4500 / 5000 / 6000 | 0, infinite | linear (effect-level) | CDP desktop |
| C29 | Hero word reveal (desktop) | Masked word rise, staggered | 1500 | delays ≈1250–3170 | cubic-bezier(.22,1,.36,1) family | CDP desktop |
| C30 | Heatmap drift speed, tile hover scale, nav blend mechanism | — | not recorded | — | — | not observed |

Notes: springs are given as stiffness/damping. Reveal blur (row C9) applies only where hover is available and reduced motion is not preferred; the reveal trigger fires when the element crosses a root margin of −6% from the viewport bottom, and masked-line reveals use −8%.

## Responsive

Measured breakpoints: `810px` and `1200px`, plus a `1920px` wide tier affecting tile sizing only. Phone (below 810): side padding `15px`, hero statement `32px` as one wrapped paragraph with content starting `200px` from the top, heatmap layer widened to about 230%, blur bar and customizer hidden, nav collapses to the Menu/Close rolling button, work gaps `8px` with `96px` bottom padding, main sheet bottom radius `10px`, footer options become full-width hairline rows, and the footer status line stacks instead of using absolute columns. Tablet (810–1199): side padding `20px`, hero statement `48px`, work gaps `12px`, `120px` bottom padding. Desktop (1200+): side padding `40px`, hero `50px`, `1400px` column, `160px` work bottom padding. Touch: tiles and links need tap equivalents for every hover state; the card rail must not block tapping tiles; the customizer handles need large touch targets if shown. Honest limits: exact behaviour between `390px` and `810px`, landscape phones, and foldables was not verified; the heatmap's framing at extreme aspect ratios was not recorded.

## What does not exist

- No pricing, no sign-up form, no e-commerce, no blog, no search, no comments.
- No cookie/consent banner, no newsletter modal, no floating chat widget, no social share buttons.
- No real photography, film, logos, portrait, or client work — labelled placeholders and fictional copy only.
- No autoplay sound; sound exists only behind the customizer's explicit toggle.
- No separate contact page in the replica: the footer brief conversation is the contact route, opening the visitor's mail app. Work, About, Contact, and Moodboard are anchors or simple index views of this one page.
- No light mode by default — the site loads dark; light exists only when the visitor chooses it in the Style panel.

## Build

Single-page app or static page with small interactive islands. Structure: a heatmap canvas layer (2D canvas with layered radial gradients is enough; do not attempt photorealism), a blending fixed nav, hero, work mosaics, blur bar, project-card rail, about, services/clients, footer brief conversation, style customizer, and archive overlay. Drive global customizer state through CSS variables (font-size scale, radius scale, weight axes, colour mode, typeface mode) so every section responds without re-rendering. Use IntersectionObserver for reveals with the measured root margins; use WAAPI or a tween library for springs and the §8A timings; CSS transitions where the table says CSS. Fonts: pick an openly licensed light bookish serif and a neutral grotesque sans with weight 200–500; never name a proprietary face. Respect `prefers-reduced-motion`: freeze the heatmap, remove reveal blur and rise, stop pulses, marquee, and breathing, and make the customizer instant. Keyboard: every link, handle (as sliders), radio group, and the send button reachable with a visible focus ring in signal orange `#ff4c00` or white; Escape closes menu, customizer, and archive. Performance: cap canvas pixel ratio at 2, pause heatmap and film placeholders off-screen or when the tab is hidden, lazy-load tile placeholders below the fold, and keep all text in DOM for accessibility. All copy fictional; all links `.example`; all media labelled placeholders.

## Verify

1. Load: heatmap fades in behind a `100vh` hero, statement lines rise from `50px` over `1500ms`, nav settles from `translateY(-80px)`, availability cluster fades in at `2400ms` delay over `800ms` with its `3200ms` pulse ring.
2. Nav: wordmark uppercase with `0.1em` tracking; desktop links read "Work, About, Contact, Moodboard," and roll on hover; phone Menu label rolls to Close over `450ms`.
3. Work: seven fictional project mosaics in order, `11–12px` tile radii, every tile a labelled placeholder, scroll reveals fade/rise/de-blur at `700/800/600ms`.
4. Rail: scrolling the work shows the frosted `blur(32px)` card naming the active project, scaling to 1.02 on hover, closing `160ms` after pointer leave; blur bar present on desktop/tablet, absent on phone.
5. About/services/clients: serif heading and leads at measured sizes, three service groups, logo placeholder row with no real logos.
6. Footer: light sheet revealed under `32px` sheet corners, `44px` question with inline "Write back…" field, Send fades in over `220ms` only with text, focus dims chrome to 18%, sending opens mail to `hello@marenholt.example`.
7. Customizer: Style panel opens over `600ms`; Text/Radius/Weight handles change the whole page live; Light/Dark and Serif/Mix/Sans thumbs slide over `240ms`; Reset restores defaults; Escape closes.
8. Archive: rows/tiles/case text stagger at measured delays; closing fades backdrop over `300ms` after `200ms`.
9. Responsive: at `390px` no blur bar or customizer, statement `32px`, padding `15px`; at `810px` and `1200px` the measured paddings and sizes apply.
10. Content audit: no real names, clients, employers, places, logos, or media; no cookie banner; every link/email is `.example`; palette contains only the seven measured hex values plus opacity variants and the word-described heatmap gradient.
