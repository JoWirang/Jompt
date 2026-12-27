---
title: Kaolin Observatory — The Will to Take Shape
sourceUrl: https://joelabo.xyz/
siteType: Art, Culture & Media
author: agot
tags: interactive art, canvas experiments, dark archive, typewriter, bilingual layout
---
# Kaolin Observatory — The Will to Take Shape

## Role
You are a senior creative developer building a one-page interactive art archive for a fictional artist. You write semantic HTML, modern CSS with custom properties, and vanilla JavaScript with the Canvas 2D API. No animation library is required: every moving part is hand-rolled with requestAnimationFrame, setTimeout chains, and CSS transitions, and you must keep it that way so the page runs from a single file with no dependencies. You do not invent extra pages, shop screens, or account flows: this is one long dark page with a fixed index header, a full-viewport hero with a typewriter premise, a mosaic canvas zone, a featured experiment stage, a twelve-work archive deck with category filters, and a colophon.

## Goal
Recreate the reference page's structure, rhythm, palette, typography, and motion as closely as possible while every artist name, studio, place, work title, and sentence is fictional. The fictional artist works under the name Kaolin Observatory, presenting twelve interactive experiments on body, perception, and system architecture under the theme "The Will to Take Shape". The page should feel like a printed monograph that happens to be alive: near-black ground, warm paper text, one rust-red accent, a serif display face for headings, a mono face for specimen labels, hairline rules, numbered sections, and canvases that react to the pointer. All copy is fictional English; where the reference pairs two languages, the replica pairs a formal register with a plain register instead, so no foreign copy is reproduced.

## Rules
- One page only. Index links (Outline, Keynote Specimen, Specimen Catalogue, Colophon) are in-page anchors; launch and contact links point at example addresses such as https://kaolin-observatory.example/works/shards and never navigate to a real service.
- Every portrait, photograph, and artwork still is a labelled placeholder box or a canvas drawn from procedural tones: a flat tinted rectangle or generated grid with a centred caption such as "Placeholder — portrait study for the shard matrix". No external image URLs, no stock photography, no camera access, no real video.
- Copy is fictional and written for Kaolin Observatory. Do not reuse sentences, titles, or names from any real artist. Any figure that resembles a price is written in words, never with currency symbols; this page carries no prices at all.
- Motion values in the motion table are measured values. Implement them exactly; do not round 850ms to 800ms or swap an easing for a similar one. Where a row is labelled JS-measured, the value comes from the reference site's script literals; where a row is labelled CDP-rendered, the value was observed in a real browser animation event; where a row is labelled CSS-measured, it comes from a stylesheet declaration that was not triggered during capture.
- Respect prefers-reduced-motion: the typewriter prints its full sentence instantly, the cursor block stops blinking, glitch bursts never fire, canvases render one still frame, and all text is fully visible on first paint.
- No analytics, no trackers, no web fonts from a real account, no third-party embeds. Use free serif and mono fonts or system stacks.
- Keep the page usable with JavaScript disabled: all copy visible, the twelve works listed as a plain catalogue, canvases replaced by their captions.

# Replica Specification

## §1 Palette and type
Palette, as CSS custom properties on :root, measured from the reference stylesheet variables:
- --bg: #050505 (page background, near-black)
- --surface: #0C0C0B (raised panel tone)
- --panel: #141312 (active tab and card ground)
- --ink: #111110 (text on paper cards)
- --paper: #E3DFD3 (warm paper, card grounds, primary light)
- --paper-shade: #CFC9BA (paper shadow edge)
- --fg: #E2DFD7 (primary text on dark)
- --muted: #9A978F (secondary text, labels)
- --dim: #262523 (dim rules and inactive marks)
- --rust: #963E33 (the single accent: cursor block, active borders, hover states)
- --line: rgba(226, 223, 215, 0.14) (hairlines on dark)
- --line-strong: rgba(226, 223, 215, 0.36) (emphasised hairlines)
- --glitch-red: rgba(255, 36, 36, 0.85) and --glitch-cyan: rgba(36, 240, 255, 0.85) (chromatic split shadows during glitch bursts only)
Supporting measured tones: #060605, #070706, #0F0F0E, #121211 for layered darks; #C2BFB7, #C6C3BB, #D2CFC7 for softened text; #9E998C for card borders; #3D3B35 for deep muted text on paper.

Typography: two families only. Display and body serif: a high-contrast book serif in the spirit of a mincho face, fallback Georgia, serif. Labels, numerals, and specimen data: a mono face, fallback ui-monospace, monospace. Do not load the real font files; use free equivalents (for example Shippori Mincho is itself free, or Newsreader for serif and JetBrains Mono or IBM Plex Mono for mono) with the same roles.
- Hero title: serif, clamp(28px, 3.8vw, 46px), weight 500, line-height 1.24, letter-spacing 0.08em, colour --fg.
- Featured work title: serif, clamp(32px, 4.2vw, 54px), weight 500, line-height 1.08, letter-spacing 0.06em.
- Section headings: serif, clamp(24px, 3.2vw, 38px) to clamp(32px, 3.8vw, 50px), letter-spacing 0.06em.
- Body copy: serif, 13px to 15px (clamp(13px, 1.25vw, 15px)), line-height 1.7.
- Specimen labels and eyebrows: mono, 11px, uppercase, letter-spacing 0.07em to 0.12em, colour --muted. This 11px mono label is the most repeated text style on the page.
- Buttons and tabs: serif 12px, letter-spacing 0.08em to 0.12em, padding 8px 15px for tabs and 13px 24px for the launch button, 1px borders, square corners everywhere; there is no border radius on this page.

Layout constants: hero padding 104px top, 7vw sides, 44px bottom, min-height 100vh, flex column with space-between, bottom hairline 1px solid --line. Content sections share the 7vw side gutter. Archive cards are 300px wide paper polaroids on desktop, 272px in the mobile snap row. One breakpoint carries the responsive rules: 860px. Hairlines are always 1px; shadows exist only under the paper cards (0 18px 36px rgba(0, 0, 0, 0.9) resting, deepening on active and hover).

## §2 Fixed index header
A fixed top bar over the dark ground, hairline bottom border, mono 11px labels. Left: the theme line "The Will to Take Shape // 2026" and a small rust square mark with a single glyph. Centre: a silence meter reading "SILENCE // 0%" that fills as the visitor scrolls (a scroll-progress readout in mono). Right: four index links — Outline, Keynote Specimen, Specimen Catalogue, Colophon — each prefixed with a numeral in the formal register, plus a place line "Port Sable // observation and experiment records" and a "MONOGRAPH // 12 WORKS" tag. Header link hover changes colour to --fg over 250ms (CSS-measured, colour only). On mobile the centre meter and place line hide; the mark and two index links remain.

## §3 Hero — the void and the typewriter premise
The hero is a full-viewport dark field. Top block: eyebrow "EXPERIMENT RECORDS" in mono, then the h1 "Kaolin Observatory" with a subtitle group: "The Will to Take Shape" in serif and a formal-register echo line beneath. Middle block: a premise panel labelled "PREMISE // A GRAMMAR OF SMALL HOURS (1957)" in mono, containing a typewriter sentence in serif at clamp(17px, 2.2vw, 25px): a grammatically valid but semantically empty fictional sentence, for example "Colourless green arguments sleep furiously beside the harbour" — write your own equivalent, do not copy any published example. The sentence types itself character by character after a 300ms delay, each character landing after 38ms plus a random 0ms to 60ms; with 25% probability a wrong glyph flashes first for 40ms before the true character replaces it, and the next character then waits 34ms plus a random 0ms to 55ms (all JS-measured). A rust cursor block, 0.42em wide and 0.85em tall, blinks after the text with an 850ms steps(1) infinite animation (CDP-rendered; the browser reported the easing as linear, which is how a steps(1) blink surfaces in animation events — implement steps(1) as declared). When typing completes, a two-register statement fades in over 1100ms ease (CDP-rendered): formal line "Interactive experiments on body, perception, and system architecture" and plain line "Grammatically valid yet semantically void — or something like that", and a glitch burst fires at intensity 0.95, splitting headings into red and cyan offset shadows (4px horizontal each way) for a few frames. Bottom block: a scroll cue "SCROLL TO RECONSTRUCT" in mono with the formal-register line above it. Behind everything, a full-bleed glitch canvas and a calligraphy-brush canvas sit at low opacity; the brush follows the pointer with seven bristles of decreasing scale (1.0, 0.48, 0.46, 0.28, 0.26, 0.18, 0.18) at small offsets, painting fading strokes. Reduced motion: sentence printed whole, cursor solid, no glitch, brush canvas blank.

## §4 Mosaic zone — outline of a face
Section 01, eyebrow "01 // PERCEPTION // SHARDS AND IMAGE FORMATION", headline in serif: "When do shards become a face?" Body copy in two registers: formal — "Countless meaningless shards converge into a single portrait, exploring the threshold between seeing and being seen"; plain — the same thought in everyday words. The centrepiece is a square mosaic canvas that assembles a portrait placeholder from tiles as scroll progress advances: tiles start scattered and dim, then settle into an 8 by 8 grid portrait of procedural grey tones (no photograph is loaded; the portrait is generated from a radial tone field). A mono readout under the canvas shows reconstruction progress as a percentage. The canvas only animates while visible and while the document is not hidden. Reduced motion: the finished portrait grid renders once, static, with the readout at one hundred percent written in words.

## §5 Featured experiment — the shard matrix stage
Section 02, eyebrow "02 // FEATURED EXPERIMENT // BODY AND PERCEPTION", a "KEYNOTE SPECIMEN // STILLNESS AND MOTION" tag, and the featured title "SIXTY-FOUR SHARDS" at clamp(32px, 4.2vw, 54px). A question in serif: "Is my past self still the same person as I am now?" Two-register description: formal — "Live presence divided into an eight-by-eight grid of non-uniform cells, each carrying a different temporal delay; stillness restores one portrait, motion lets past and present drift apart until the outline of the self comes undone"; plain — "Stand still and the picture agrees with itself. Move, and yesterday leaks into today." The stage is a square canvas, default 420px, scaled by device pixel ratio, divided into 64 cells with 3px gutters (each cell drawn inset by 1.5px). Each cell has a phase delay computed as row times 0.35 plus column times 0.45 plus sine of row times 1.7 plus column, times 1.4 (JS-measured formula). Time advances 0.025 per frame; each cell's brightness follows a sine wave of time times 2.2 minus cell delay minus distance-to-pointer times 0.65, lifted near the pointer by a temporal-shift term of max(0, 1 minus distance divided by 4.2). Cell grey is 35 plus luminance times 195, with the blue channel 4 less for warmth. With no pointer, the focus point orbits on its own: x equals 4 plus cosine of time times 0.7, times 2.2; y equals 4 plus sine of time times 0.6, times 2.2. A mono caption reads "8 BY 8 SPATIOTEMPORAL DELAY SIMULATION (NO CAMERA) // MOVE CURSOR — 64 CELLS / ASYNC PHASE". A launch button, 1px paper border, padding 13px 24px, label "Experience the work (LAUNCH)" with an arrow glyph, links to https://kaolin-observatory.example/works/shards; hover fills rust #963E33 over 250ms (CSS-measured background, colour, and border-colour). Reduced motion: one still frame of the unified portrait, no orbit.

## §6 Archive — twelve specimens in two domains
Section 03, eyebrow "03 // COMPLETE ARCHIVE // 12 EXPERIMENTS IN 02 DOMAINS", headline "Specimen Catalogue", and a counter "SPECIMEN 01 / 12". Three filter tabs: "All specimens [12]", "Body and Perception [08]", "System and Structure [04]", each a 1px --line border button, 12px serif with an 11px mono sub-label, transitioning all properties over 220ms ease; the active tab ground is #141312 with a rust border. Previous and next buttons flank the deck. The deck is a fan of paper polaroid cards, each 300px wide, --paper ground, --ink text, 1px solid #9E998C border, padding 0 0 18px, deep shadow. Each card carries a live canvas preview area, a mono domain label, a serif headline, a two-register description, and an "Open specimen" link to an example address. Card motion is CSS-measured: transform 460ms cubic-bezier(0.16, 1, 0.3, 1), opacity 320ms ease, filter 320ms ease, border-color 280ms ease, box-shadow 320ms ease. Inactive cards sit at brightness 0.62 and contrast 1.08 with opacity 0.45 when not hovered; the active card is brightness 1, contrast 1.03, shadow 0 28px 58px rgba(0, 0, 0, 0.98); hover raises opacity to 0.78, border to rust, brightness 1.06, and the headline colour to rust over 250ms. Focus-visible shows a 2px rust outline offset 4px. The twelve fictional works, eight in Body and Perception then four in System and Structure:
1. Sixty-Four Shards — past and present selves in one grid.
2. The Invisible Seam — a line only visible while moving.
3. Re.Rise — breath counted as altitude.
4. The Watched Room — a portrait that blinks when unobserved.
5. The Second One — a double delayed by one heartbeat.
6. Sand Ledger — dunes rewritten by cursor wind.
7. Stillness in Colour — hue that settles when the hand rests.
8. Shape of Waves — voice drawn as coastline.
9. However — a conjunction that argues with itself.
10. Where Is the Cloud — weather stored in a drawer.
11. Above Us — a ceiling of slow arithmetic.
12. Detour to Shortcut — the long way, measured honestly.
Filtering re-fans the deck with the same 460ms transform transition; selecting a card brings it to front and updates the counter. Card previews are small canvases running the same procedural tone logic at low frame cost, paused off-screen. Reduced motion: deck becomes a static grid, filters swap instantly, previews are still frames.

## §7 Colophon
Section 04, eyebrow "04 // CONTEMPORARY COLOPHON", headline "Colophon — Artist and Studio", and a place-and-year line "PORT SABLE — 2026". Five numbered rows with hairline tops, mono numerals, serif values:
- 01 / Identity — "Maren Kaolin", role "Creator / Artist", with a rust square mark.
- 02 / Creative practice — five lines pairing a field with a formal-register gloss: Web and digital expression; Art and visual experiment; Video and motion; Design and art direction; Popular art and contemporary culture.
- 03 / Studio — "Kaolin Observatory Studio", described as an independent creative studio in Port Sable, linking to https://kaolin-observatory.example/studio.
- 04 / Contact — the address written as "maren [at] kaolin-observatory.example" as a mail link, captioned "CLICK TO LAUNCH MAILER // INQUIRIES AND COMMISSIONS / EXHIBITIONS"; hover colour and border over 250ms.
- 05 / Recognition — "Design Awards — four-time winner" with categories "BEST INTERFACE / BEST EXPERIENCE / BEST INNOVATION / SPECIAL MENTION (2026)", written as fictional honours with counts in words.
A closing line in serif italic: "Why so serious?" Footer: hairline top, "Kaolin Observatory — The Will to Take Shape", a CONTACT link, and "Copyright 2026 Kaolin Observatory Studio"; footer links hover over 200ms.

## §8A Motion Table
Trust order used here: CDP-rendered values first, then CSS-measured declarations, then JS literals. Capture disclosure: the standard load variant timed out waiting for full load, so capture used the domcontentloaded variant with stepped scroll at 1920 by 1000, producing 2 genuine Animation-domain events — the cursor blink at 850ms and the statement fade at 1100ms ease — with no consent, loader, spinner, skeleton, or challenge artefacts. Canvas work (mosaic, shard matrix, brush, glitch, card previews) runs on requestAnimationFrame and emits no browser animation events, so those rows are JS-measured from script literals. One rendered-versus-declared difference: the cursor animation is declared steps(1) in CSS but the browser reported its easing as linear; implement the declared steps(1). Library: none, vanilla JavaScript and Canvas 2D; free alternative is the same code, since no library is used. Reduced-motion fallback for every row: final state instantly, canvases as single still frames, no glitch, no blink.

| # | Element / trigger | Property from → to | Duration / delay / stagger | Easing | Source |
|---|---|---|---|---|---|
| 1 | Cursor block after typewriter text | opacity blink, infinite | 850ms | steps(1) declared, linear as rendered | CDP-rendered |
| 2 | Two-register statement, typing complete | opacity 0 → 1 | 1100ms | ease | CDP-rendered |
| 3 | Typewriter characters, on load | one character per tick, 25% wrong-glyph flash | start delay 300ms; tick 38ms + random 0–60ms; flash 40ms then tick 34ms + random 0–55ms | none, timer-driven | JS-measured |
| 4 | Glitch burst, typing complete and occasional triggers | heading text-shadow split 4px red / 4px cyan, canvas noise | burst intensity 0.95 on completion; frame-driven decay | none | JS-measured |
| 5 | Shard matrix cells, pointer move or idle orbit | cell brightness sine wave, phase delay row×0.35 + col×0.45 + sin(row×1.7 + col)×1.4 | time step 0.025 per frame; orbit period from 0.7 and 0.6 rad factors | sine | JS-measured |
| 6 | Mosaic portrait, scroll progress | tiles settle into 8×8 portrait grid | scroll-linked, no fixed duration | progress-mapped | JS-measured |
| 7 | Calligraphy brush, pointer move | seven bristle strokes, scales 1.0 down to 0.18, fading trail | frame-driven | none | JS-measured |
| 8 | Archive polaroid cards, select, filter, hover | transform fan, opacity, filter brightness, border, shadow | transform 460ms; opacity 320ms; filter 320ms; border 280ms; shadow 320ms | cubic-bezier(0.16, 1, 0.3, 1) transform, ease others | CSS-measured |
| 9 | Card headline, card hover | colour ink → rust #963E33 | 250ms | ease | CSS-measured |
| 10 | Filter tabs, hover and active | all properties, active ground #141312, rust border | 220ms | ease | CSS-measured |
| 11 | Launch button, hover | background and border to rust, colour to --fg | 250ms | default ease (not stated) | CSS-measured |
| 12 | Header index links, hover | colour muted → --fg | 250ms | default ease (not stated) | CSS-measured |
| 13 | Studio and contact links, hover | colour and border-colour | 250ms | default ease (not stated) | CSS-measured |
| 14 | Footer links and mail button, hover | colour | 200ms | default ease (not stated) | CSS-measured |

Scroll behaviour summary: native scrolling, no smoothing library; the header silence meter fills with scroll progress; the mosaic assembles with scroll; canvases pause when off-screen or when the document is hidden; no scroll-jacking, no pinned sections.

## Responsive
One breakpoint: 860px. Mobile capture at 390 by 844 showed no horizontal overflow, hero title computed at 28px (the clamp floor), and a body scroll height of 6920px.
- At 860px and below: hero padding tightens, header meter and place line hide, featured stage canvas scales to container width, archive deck becomes a horizontal scroll-snap row of 272px cards with transform and opacity forced to rest values and snap-align centre, colophon rows stack.
- At 390 by 844: single column, 7vw gutters, tap targets at least 44px, tabs wrap to two rows, launch button full width.
- Hover-only card effects are neutralised in the snap row so touch scrolling never sticks in a hover state.

## What does not exist
- No camera or microphone access: the featured work is a simulation, and the replica must never request devices.
- No real portrait photograph: the mosaic and matrix use procedural tone fields and labelled placeholders.
- No individual work pages, no shop, no ticket sales, no newsletter form.
- No analytics, no tag manager, no social embeds, no cookie banner.
- No light theme: the page is dark throughout, with paper cards as the only light surfaces.

## Build
Single HTML file with embedded CSS and JS. Use semantic landmarks: header, main, section per numbered block with aria-labelledby, footer. Define palette and type as custom properties. Implement the typewriter as a setTimeout chain with the measured delays and wrong-glyph probability, adding the show class to the statement and firing one glitch burst on completion. Implement each canvas with a device-pixel-ratio fit helper, an IntersectionObserver to start and stop its frame loop, and a document-hidden guard. The shard matrix uses the exact cell delay formula, 3px gutters, grey value 35 plus luminance times 195, and the idle orbit when the pointer is absent. The archive deck positions cards with transforms from a fan layout function; filtering and selection re-run the layout so the 460ms transition animates the change. Guard every animation behind a matchMedia reduced-motion check that renders still frames instead. Placeholder boxes: aspect-ratio set, background --surface, 1px border --line, centred mono caption in --muted, role img with an aria-label repeating the caption.

## Verify
- Load at 1920 by 1000: hero fills the viewport, premise types with occasional wrong glyphs, cursor blinks in hard steps, statement fades in over about 1100ms with one glitch burst.
- Move the pointer over the featured stage: cell brightness waves follow the pointer with per-cell phase delays; leave it idle and confirm the focus orbits on its own.
- Scroll through the mosaic: tiles settle into the portrait grid and the progress readout climbs; scroll back and confirm it reverses.
- Filter the archive by each tab: deck re-fans over 460ms, counter updates, active card is brightest with the deepest shadow.
- Resize to 390 by 844: hero title 28px, no horizontal overflow, archive becomes a snap row of 272px cards.
- Enable reduced motion: sentence printed whole, cursor solid, canvases still, no glitch.
- Disable JavaScript: all copy and the twelve-work catalogue readable, canvas captions present.
- Check the palette with a colour picker: background exactly #050505, paper #E3DFD3, rust #963E33, foreground #E2DFD7.
- Confirm no currency symbols anywhere, no camera prompt ever appears, and every external-looking link ends at an example address.
