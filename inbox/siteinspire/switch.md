---
title: Pivotal and Pine — Branding Studio Project Index
sourceUrl: https://switch.co.nz/
siteType: Agency & Studio
author: agot
tags: branding-studio, project-index, typographic, overlay, portfolio
---

# Pivotal and Pine — Branding Studio Project Index

## Role

You are a senior front-end engineer building a single-page portfolio index for a fictional branding and design studio. The page is not a conventional marketing homepage: it is a giant typographic list of project names, a fixed contact rail, and a full-screen about overlay. Every project row is a headline. Treat type scale, colour discipline, and the staggered entrance as the product.

## Goal

Recreate the structure, proportions, colour system, and measured motion of the reference experience using entirely fictional studio, client, project, address, and award content. A visitor should land, watch twenty-one oversized project titles rise and fade in one after another, hover a title to preview its imagery and recolour its counter, and open an about overlay that explains the studio in long-form editorial copy.

## Rules

- Use only fictional names, projects, addresses, phone placeholders, and awards. Do not reproduce any real studio name, client name, project title, address, email address, or award entry.
- Do not use stock photography of identifiable people. Project imagery is abstract brand artwork: flat colour fields, packaging mock shapes, signage geometry, and typographic posters rendered as inline SVG or CSS compositions.
- No video element exists in the reference homepage code; do not add a hero video, background video, or canvas scene.
- No currency symbols and no prices anywhere. Contact details are placeholders such as a fictional street address and a placeholder telephone line written in words and digits only where a placeholder is unavoidable.
- Keep the palette to the measured hex values in section 1. Do not introduce gradients as decoration; the reference is flat colour and type.
- Every animation in section 8A must be implemented with its stated trigger, duration, delay, and easing. Do not add scroll-jacking, smooth-scroll hijacking, parallax, or a custom cursor; none was measured.
- Honour reduced motion as specified per row, even though the reference stylesheet contains no reduced-motion block; that absence is recorded as a caveat, not copied as a feature.

# Replica Specification

## §1 Palette and type

Measured palette, taken from the served stylesheet by frequency and confirmed against rendered computed styles:

- Ink black `#000000` — primary text, overlay background, rules. The stylesheet writes this as the short hex form; expand it to `#000000` in tokens.
- Warm taupe `#90827F` — the signature secondary colour: active project title, counters at rest in some states, overlay body copy in the first colour scheme, meta text.
- Bone `#E5E2D8` — page background family and panel fills.
- Signal cyan `#44C9D4` — accent scheme colour used for hover states and alternate scheme details; use sparingly, never as a large background on the index.
- Paper white `#FFFFFF` — text on black, close-button strokes, grid item veils.
- Mint wash `#E1FFF7` — pale scheme tint for selected panels and hover veils.
- Do not use the single-occurrence yellow or silver values found in the stylesheet; they belong to legacy form and browser-default rules, not to the visible design.

Colour schemes: the reference ships several scheme classes that recolour the overlay and grid veils. Implement two: scheme one (black overlay, taupe copy, white close strokes) as default, and an alternate scheme (bone overlay, black copy, cyan accents) toggled only by a data attribute for demonstration. The index itself stays bone background, black titles, taupe active title.

Typography:

- Display face: a medium grotesque in the spirit of the measured display font, used for the giant project titles and the about headline. Free alternative: "Archivo" or "Inter Tight" at weight 500, letter-spacing -0.02em, line-height 0.9. Rendered measurement at a 1600px viewport: project title font-size 114px, weight 400, colour `#000000`.
- Text face: a grotesque regular for the contact rail, counters, and overlay copy. Free alternative: "Inter" or "Archivo" regular. Rendered body size is 12px for the rail meta; counters render at 1.15rem with line-height 2rem.
- The studio wordmark in the rail renders at 15px in taupe `#90827F`, set vertically in the reference layout; keep it small and quiet against the giant titles.
- Type scale tokens: `--title: clamp(44px, 7.1vw, 114px)`, `--counter: 18px`, `--meta: 12px`, `--overlay-body: 17px`, `--overlay-lead: 28px`. Titles must never wrap mid-word; allow two-line wrapping only below 768px.

## §2 Page architecture

One route, four layers:

1. Fixed contact rail on the left, full height, transparent background, z-index above the list but below overlays.
2. Project index: a vertical stack of twenty-one project rows, each row one headline link with a slide counter.
3. About overlay: full-screen, hidden by opacity and pointer-events, containing studio story, capabilities, approach, outcome, awards, and a newsletter form.
4. All-projects grid: a secondary grid view of project thumbnails with image fade-in, reached from the index footer control.

Document height in the reference at desktop is short, about 2220px at a 950px viewport, because rows overlap the rail and titles are tightly leaded. Aim for the same density: the list should feel like a poster, not a feed.

## §3 Contact rail

- Fixed to the left edge, padding 42px on the outer sides (2.6667rem measured), content aligned to the bottom of the rail block.
- Stack, top to bottom: studio wordmark, fictional street address over two lines, placeholder phone line, email link with an arrow glyph, social link one with a follow arrow, social link two with a follow arrow.
- The email link carries a hidden hover layer that fades in over the address; implement as an absolutely positioned duplicate label, opacity 0 to 1, 450ms, cubic-bezier(0.19, 1, 0.22, 1). This is a CSS-measured row in section 8A.
- Rail fades as a whole when the overlay opens: opacity transition 850ms, easing not stated in the stylesheet, so use the CSS default ease and label it honestly in code comments.
- Below 768px the rail collapses to a top bar: wordmark left, about trigger right, address and socials move into the overlay. A landscape-phone state shows a rotate-device notice; implement it as a centred message shown only under 768px width in landscape orientation.

## §4 Project index

- Twenty-one fictional projects. Invent plausible branding engagements: a bakery identity, a ferry livery, a skincare packaging system, a stadium wayfinding programme, a coffee roaster rebrand, a museum exhibition identity, a bank premium tier, a denim label, a solar installer, a footwear launch, an awards programme, a candle limited edition, a panel manufacturer, a clinic identity, a veterinary brand, a logistics firm, an architecture institute, a festive packaging run, a lighting studio, a hotel group, a publishing house.
- Each row: headline link at the display size, followed inline by a counter in the text face showing current slide and total slides for that project, for example "1 / 12" written with a slash and spaces. Totals vary between 6 and 26, matching the measured spread.
- Rows sit on bone `#E5E2D8` with no dividers; separation comes from line-height alone. Row padding-inline 36px below 768px (2.25rem measured).
- Entrance: on load, each row starts translated down and transparent, then transitions transform and opacity over 450ms ease with a per-row delay. CDP capture measured twenty-one rows, delays from 150ms to 550ms in 20ms steps, each row firing both a transform and an opacity transition. Implement delay as 150ms plus 20ms times row index, capped so the last row starts at 550ms.
- The all-projects control and the list container also transition over 450ms; the all-projects control carries an extra 125ms delay, CSS-measured.
- Active row: title colour changes to taupe `#90827F`, slide number opacity goes to 1, row z-index rises to 3000 so its preview imagery floats above neighbours. Counter colour transitions over 450ms ease; CDP recorded twenty-three counter colour transitions across load and hover, so the counter recolour is a real, repeated behaviour, not a one-off.
- Hover preview: a thumbnail strip positioned absolute, vertically centred on the row, offset to the right, 100px by 66px at rest in the measured rule, opacity 0 and pointer-events none, transitioning all properties over 450ms cubic-bezier(0.19, 1, 0.22, 1). On hover or focus it becomes visible and expands to show the project cover artwork. Keep the preview decorative with empty alternative text; the headline link carries the accessible name.
- Keyboard: each headline is a real link; focus-visible shows the same active state as hover plus a 2px cyan outline offset by 4px. Arrow keys are not required.

## §5 Project detail behaviour

Clicking a project in the reference leads to a project page with a fading image slider. For this single-page build, implement an in-page detail panel instead, and state that substitution in the build notes:

- Panel replaces the index, showing the project title, a one-paragraph fictional case summary, and a slider of four to eight artwork frames.
- Slider behaviour mirrors the measured script configuration: one slide shown, one scrolled, fade transition between slides, infinite loop on the home variant and non-infinite on the detail variant, dragging disabled, arrows appended to a dedicated arrow container, progressive lazy loading of frames. The script bundle is a jQuery-era slider; implement with vanilla JavaScript and CSS opacity fades, or with the free Swiper library configured to fade effect, speed 450ms, allowTouchMove false to match dragging disabled.
- Slide counter updates to current over total on every change; arrow buttons are 48px circles with 1px black borders, hover fill taupe, text white.
- A close control returns to the index and restores scroll position and the previously active row.

## §6 About overlay

- Full-screen fixed layer, black `#000000` background in scheme one, opacity 0 and pointer-events none when closed, opacity 1 when open, transition opacity 850ms with default ease. The close control fades on the same 850ms timing. Both are CSS-measured; the overlay was not triggered during CDP capture, so these rows are labelled CSS, not CDP.
- Content column max-width 880px, left-aligned, padding 64px desktop and 24px mobile.
- Sections in order: lead paragraph introducing the studio in one long sentence; a "what we do" paragraph; capabilities in three groups named Identity, Expression, and Experience, each with a dash-led list of services; approach paragraph; outcome paragraph; awards list with year, level, category, and fictional project; newsletter block with one email field and an arrow submit button.
- Copy tone: confident, plain, first person plural. Write all copy fresh for the fictional studio; do not paraphrase the reference sentences closely.
- Overlay scrolls internally; body scroll locks while open. Escape closes. Focus moves to the close control on open and returns to the trigger on close. The overlay is a dialog with aria-modal true and a labelled heading.
- A desktop variant of the overlay exists in the stylesheet with the same 850ms fade; implement one responsive overlay and note the merge as a caveat.

## §7 All-projects grid and footer

- Grid of thumbnail tiles, each tile artwork with an opacity fade-in of 400ms when its image loads; the 400ms image transition is CSS-measured in two places, desktop and mobile.
- Tile hover veil: white at partial opacity in scheme one, with the project name in black 15px text at the tile foot.
- Footer under the index: studio name, fictional address, social links, and a small copyright line with the current year. No newsletter in the footer; it lives in the overlay.

## §8A Motion table

Source labels: CDP means rendered events recorded by the Chrome DevTools Protocol Animation domain during load, scroll, and hover capture (65 genuine events, no consent or loader artefacts among them). CSS means measured in the served stylesheet but not triggered during capture. JS means literals or configuration read from the served script bundle. Trust order is CDP first, then CSS, then JS.

| # | Trigger | Element and property | From to | Duration and delay | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Source |
|---|---------|----------------------|---------|--------------------|--------|------------------|------------------------------|----------------|--------|
| 1 | Page load, body gains loaded class | Each project row, transform and opacity | translateY(24px) opacity 0 to translateY(0) opacity 1 | 450ms, delay 150ms to 550ms in 20ms steps across 21 rows | ease | None, runs once on load | CSS transitions; free alternative none needed | Rows appear instantly at final state, no stagger | CDP, 42 events |
| 2 | Load and hover state change | Row counter, colour | black `#000000` to taupe `#90827F` and back | 450ms, delay 0ms | ease | None | CSS transition on colour | Instant colour change | CDP, 23 events |
| 3 | Hover or focus on project row | Preview thumbnail strip, opacity and transform | opacity 0, translate(0, -50%) to opacity 1, same centre | 450ms, delay 0ms | cubic-bezier(0.19, 1, 0.22, 1) | None | CSS transition; free alternative none needed | Preview appears instantly | CSS |
| 4 | Hover on email link | Email hover label, opacity | 0 to 1 | 450ms, delay 0ms | cubic-bezier(0.19, 1, 0.22, 1) | None | CSS transition | Instant swap | CSS |
| 5 | Load complete | All-projects control, opacity and transform | hidden offset to resting | 450ms, delay 125ms | ease, not stated so default | None | CSS transition | Instant | CSS |
| 6 | Overlay open or close | About overlay and its close control, opacity | 0 to 1 and reverse | 850ms, delay 0ms | not stated, use ease | Body scroll locked while open | CSS transition | 1ms fade, effectively instant | CSS |
| 7 | Overlay open or close | Contact rail, opacity | 1 to 0 and reverse | 850ms, delay 0ms | not stated, use ease | None | CSS transition | Instant | CSS |
| 8 | Image load in grid | Grid tile image, opacity | 0 to 1 | 400ms, delay 0ms | not stated, use ease | None, load-driven | CSS transition plus load event; free alternative IntersectionObserver | Instant | CSS |
| 9 | Slider arrow click | Detail slider frame, opacity crossfade | current frame 1 to 0, next 0 to 1 | 450ms assumed from site rhythm; script sets no explicit speed, so this value is an estimate and must be labelled as such in code | ease | None | Reference uses a jQuery slider with fade true, draggable false, infinite on home variant; free alternative Swiper fade effect or vanilla opacity stack | Instant frame swap | JS configuration, duration estimated |
| 10 | Resize or state fix | Project rows and all-projects control, transitions disabled | transition none under a fix class | 0ms | none | None | CSS class toggle | Same | CSS |

Filled rows: 9 of 10 carry a measured or configured timing; row 9 duration is an estimate because the bundle sets no speed literal, and row 10 is a deliberate no-motion state. No keyframe animations exist in the stylesheet; all motion is transitions plus the slider crossfade. The script bundle also contains a stagger helper from its animation library, but no stagger literal was found in site code, so the only stagger implemented is the CDP-measured 20ms row delay step.

## §9 Responsive behaviour

- Breakpoints measured: 1440px, 1024px, and 767px, plus a landscape-phone query under 767px.
- At 1440px and below, title size steps down from the 114px desktop measurement; keep the clamp token so 1600px renders 114px and 1280px renders about 92px.
- At 1024px and below, the rail narrows, preview thumbnails shrink, and overlay padding drops to 40px.
- At 767px and below: rail becomes a top bar, rows gain 36px inline padding, titles render about 30px on a 390px phone (CDP mobile measurement: h1 30px, no horizontal overflow), counters stay inline, hover previews are disabled and tapping a row opens the detail panel directly.
- Landscape phones under 767px show the rotate-device notice instead of the index.
- Touch targets: headline links full row height, arrow buttons 48px, close control 48px.

## §10 What does not exist

- No hero video, background video, canvas, or WebGL scene; the served homepage code contains no video element and no canvas.
- No keyframe animations, no marquee, no parallax, no scroll-triggered reveals beyond the load stagger, no custom cursor, no preloader percentage, no cookie banner in the captured experience, and no pricing or currency content.
- No search, filtering, or category tabs on the index; the list is the navigation.
- No reduced-motion handling in the reference stylesheet; the fallbacks in section 8A are additions required by this specification.
- The about overlay and grid were measured in CSS but not triggered during CDP capture; their timings are stylesheet values, not rendered events, and the detail panel is a single-page substitution for separate project pages.

## §11 Build

- Single HTML file or a small component project; semantic landmarks: header for the rail, main for the index, dialog element or role dialog for the overlay, footer for the colophon.
- Tokens as CSS custom properties for the six palette colours, type scale, and the three durations 400ms, 450ms, and 850ms plus the expo easing cubic-bezier(0.19, 1, 0.22, 1).
- Entrance stagger via inline custom property per row: transition-delay calc(150ms + var(--i) * 20ms), applied only after the loaded class is added on window load, with a transition-fix class during resize to prevent replays.
- Artwork: inline SVG compositions per project, generated from palette colours, with role img and fictional titles; lazy-load grid tiles with loading lazy and decode async.
- Slider: vanilla opacity stack with aria-live polite announcing slide position, or Swiper from a CDN with fade effect; no jQuery.
- Newsletter form: front-end only, validates email shape, shows an inline thank-you message, sends nothing.
- Performance: no webfont heavier than two weights, artwork as SVG, total page weight under 400 kilobytes excluding fonts.

## §12 Verify

- Load at 1600 by 950: twenty-one rows stagger in, first delay 150ms, last 550ms, each 450ms ease, transform and opacity together; counters recolour on hover over 450ms.
- Hover a row: preview fades and settles over 450ms with the expo easing, title turns taupe `#90827F`, counter reaches full opacity.
- Open and close the overlay: 850ms fades, scroll lock, Escape closes, focus returns to the trigger.
- Grid images fade in over 400ms on load; slider crossfades with dragging disabled and counter updates.
- At 390 by 844: titles about 30px, no horizontal overflow, rail is a top bar, previews disabled.
- With reduced motion emulated: no stagger, no fades longer than 1ms, slider swaps instantly, all content visible without animation.
- Search the built files for real studio, client, and project names, currency symbols, and placeholder domains; all counts must be zero. Confirm every hex value used appears in section 1.
