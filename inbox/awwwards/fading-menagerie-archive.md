---
title: The Fading Menagerie
sourceUrl: https://www.100lostspecies.com/
siteType: Landing Page
author: tole
tags: immersive, webgl, conservation, storytelling, dark
---

# The Fading Menagerie

## Role

You are a creative developer building a single-screen, immersive, educational web experience about animals that have vanished from the wild and the fragile ones still holding on. You think like a museum exhibition designer and a film title-sequence artist at once: darkness first, then a slow reveal, then one animal at a time given the full stage. Every choice — type, colour, pacing, cursor behaviour — should feel quiet, reverent, and deliberate. Nothing on this page is a conventional marketing layout. There is no hero-plus-features-plus-pricing funnel, no card grid of products, no footer sitemap. It is a dark room with a spotlight, and the visitor is invited to walk through it slowly.

## Goal

Build a full-viewport, canvas-led experience that raises awareness of extinction and conservation through immersion rather than argument. The visitor arrives on near-black, watches a small rolling wordmark settle, feels a custom cursor fade in, and is then drawn into a sequence of large-format animal portraits, short poetic captions, and measured facts, navigated by scroll, drag, or discreet chapter controls. The emotional arc is wonder first, loss second, resolve last: the closing movement turns attention toward protection work and invites the visitor to learn more or support partner conservation groups (all fictional here). The whole piece must work as one continuous scene rather than a stack of separate web pages.

## Rules

- One continuous full-screen scene. The document itself does not scroll like an article; progression happens inside the scene through scroll input, drag, or chapter controls, with the viewport height locked to the stage.
- Darkness is the default state. The page background is black before anything loads, and every scene sits on near-black so imagery and pale type carry all the light.
- Fictional everything: the project name, animal captions, statistics, partner names, and credits in your build are invented for this replica. Do not reproduce real organisation names, real campaign copy, or real logos.
- Media is represented by clearly labelled placeholder boxes with descriptive alt-style labels (for example "[Placeholder: full-bleed portrait of a fictional flightless island bird against a dark studio backdrop]"). Never hotlink external imagery.
- No cookie banner, consent bar, newsletter popup, or marketing modal of any kind.
- No conventional navigation bar with many links, no search box, no account or checkout UI, no blog index.
- Motion is slow and weighted. Nothing bounces, pops, or snaps playfully; entrances ease over hundreds of milliseconds to several seconds, and ambient loops run for many seconds.
- Respect reduced-motion preferences: provide a calm static fallback where scenes crossfade instantly and ambient loops stop.
- Sound, if offered at all, is off by default behind an explicit toggle; never autoplay audio.
- All contact or outbound links use `.example` addresses only, for example `hello@fading-menagerie.example`.

## Replica Specification

### §1 Palette and type

The measured palette is a darkroom palette: near-black grounds, warm brass and sand accents, and two muted habitat tones used sparingly for chapter coding. Use at most these measured values:

- `#151515` — deepest scene ground, behind portraits.
- `#1c1c1c` — raised dark surface for panels, captions, and overlays.
- `#e8e8e8` — primary pale text on darkness.
- `#be9c5d` — aged-brass accent: rules, numerals, active chapter markers, the rolling wordmark's highlight state.
- `#d6c4a0` — pale sand: secondary text, captions, quiet labels.
- `#92a878` — muted moss green: used only for land-habitat chapter coding and small status dots.
- `#5b8ca9` — desaturated river blue: used only for water-habitat chapter coding and small status dots.

Pure black is the pre-load body colour, so the first paint is darkness rather than a white flash. Colour is never decorative confetti: brass means "pay attention", sand means "read quietly", moss and river blue mean "which world this animal belonged to". Avoid saturated reds, bright greens, gradients of the rainbow kind, and any light-mode section; the entire piece stays in the dark.

Typography pairs two characters. Display type is a light, high-contrast serif with thin strokes and generous letterforms, set very large with tight leading for animal names and chapter titles — the feeling of an engraved museum plaque crossed with a fashion editorial. Supporting type is a clean, neutral grotesque sans in light and regular weights, used small, often uppercase with wide letter-spacing for labels, counters, and controls. Numerals matter: a large index number for each animal, set in the serif or in brass, acts as a quiet countdown motif. Body copy is short — two to four lines per scene at most — set in the sans at a comfortable reading size in pale sand, never in long paragraphs. Do not name or embed proprietary typefaces; approximate the character with freely available serif and grotesque families.

### §2 The dark arrival and rolling wordmark

The experience opens on black. Within the first moments a compact wordmark appears, built as a small stacked window in which lines of text roll vertically through a mask — like a departure board or a film credit drum — cycling through a short sequence of words before settling. Two such rolling elements were observed running together, each on a 7000 ms linear loop with keyframe holds: the text moves, pauses at readable positions for a stretch of the cycle, moves again, and rests, rather than scrolling continuously at constant speed. Reproduce that rhythm: a masked column, roughly three resting positions per cycle, long dwells, quick but smooth transitions between them, total cycle 7000 ms, linear timing at the keyframe level, looping indefinitely while the arrival screen is present.

Around the wordmark, keep the arrival almost empty: a one-line statement of intent in pale sand, a discreet "begin" affordance or scroll hint, and perhaps a thin brass rule that draws itself in. Do not add a menu, a hero image collage, or a paragraph of explanation. The emptiness is the point — it signals that this is an exhibition, not a website template. A loading state, if assets need time, should be equally minimal: a small percentage or a thin progress line in brass on black, never a cartoon spinner.

### §3 Custom cursor

The native pointer is replaced or accompanied by a custom cursor element that fades in shortly after arrival: an opacity transition of 400 ms, linear, with a 200 ms delay, was measured on the cursor element. The cursor should be a small, elegant marker — a thin ring or dot in pale sand or brass — that subtly expands or changes label over interactive elements (for example showing "Drag" over the portrait stage or "Open" over a chapter marker). Keep it understated: no trailing particle effects, no oversized blobs, no magnetic gimmicks that fight the sombre tone. On touch devices the custom cursor is absent entirely and all affordances must remain discoverable without hover.

### §4 The portrait stage

The heart of the piece is a full-bleed portrait stage rendered as a continuous canvas scene: one animal at a time, large in frame, emerging from darkness with soft vignetting, fine grain or noise texture over the image, and a slow, almost imperceptible drift or parallax as the visitor moves the pointer or progresses. Treat each portrait as a labelled placeholder box filling the stage, with the animal's fictional name in huge light serif overlapping the lower third, its index numeral in brass, and a short caption block anchored to a corner.

Scene changes are cinematic crossfades and slow zooms, not slides. Measured script-driven tween durations cluster between roughly 700 ms and 3500 ms, with many long linear or gently eased moves — for example 1200 ms, 1500 ms, 1600 ms, 2000 ms, 2700 ms and 3500 ms tweens with cubic in-out character, plus shorter 400 ms ease-out accents for UI details. Use that vocabulary: portrait entrances around 1600–2700 ms, caption lines staggering in over 700–1200 ms, and ambient drift loops of 3000 ms or more. Where an exact duration for a specific gesture is not listed in the motion table, treat it as not recorded and choose within these measured families rather than inventing a precise-looking figure.

### §5 Chapter structure and index

Organise the journey into a small number of chapters — for example land, water, and sky habitats, or "gone", "fading", and "returning" — each introduced by a title card: a huge serif chapter name, a brass index numeral, one line of sand-coloured context, and a habitat colour dot (moss for land, river blue for water). Between chapters, an index overlay can be opened listing the animals by name and numeral in a quiet typographic list; selecting one travels directly to that scene. The index is text only — no thumbnail grid, no cards with shadows, no filter chips. Rows highlight in brass on hover with a colour transition around 200–400 ms linear, matching the measured UI transition family.

Progress is communicated minimally: a thin vertical or horizontal line that fills in brass as the visitor advances, a small "03 / 12" style counter in spaced uppercase sans, and chapter dots. Never a percentage badge, never a gamified progress ring.

### §6 Facts, captions, and quiet data

Each animal scene carries a small fact cluster: fictional last-seen year or population estimate, habitat, and one sentence of story. Present these as museum label text — small uppercase sans labels in sand, values in pale text, separated by hairline rules in dark grey or brass at low opacity. Numbers may count or roll when a scene enters, but slowly and only once; avoid slot-machine theatrics. Keep every fact fictional and internally consistent, and mark estimates as estimates. The tone is documentary, not sensational: no red warning badges, no exclamation marks, no "shocking truth" copy.

### §7 Closing movement and partners

The final movement turns from loss to agency. After the last portrait, the stage darkens further and a closing statement appears in large serif — a single sentence about attention being a form of protection — followed by a short list of fictional partner conservation groups presented as simple wordmarks or text names in a row, each a labelled placeholder, with a discreet link styled in brass. A single call to action, such as "Support the work" or "Learn how to help", links to a `.example` address. Credits for the fictional creative team sit at the very end in small sand text. There is no newsletter form, no donation amount selector, no social share bar, and no footer link farm; the piece ends the way an exhibition ends, with a wall text and a door.

### §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded; do not invent millisecond values beyond this table and the measured families described above.

| Element / trigger | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|
| Rolling wordmark column (two instances, on arrival) | Vertical roll through masked text positions with long dwells | 7000 ms loop | linear, per-keyframe holds | Rendered capture, desktop and mobile |
| Custom cursor element (after arrival) | Opacity fade-in | 400 ms, 200 ms delay | linear | Rendered capture, desktop |
| Ambient concentric circles motif | Slow alternating scale/opacity breathing, paused until activated | 5000 ms, infinite alternate | linear | Measured stylesheet |
| UI panels and overlays | Opacity fade | 300–600 ms | linear | Measured stylesheet |
| Panel / overlay entrances | Combined transform and opacity settle | 600 ms, 200 ms delay | cubic-bezier(0.4, 0, 0.1, 1) | Measured stylesheet |
| Interactive element states | Transform shift | 400 ms | cubic-bezier(0.9, 0, 0.4, 1) | Measured stylesheet |
| Cards / scene elements | Transform settle | 400 ms | cubic-bezier(0.66, 0, 0.34, 1) | Measured stylesheet |
| Large scene elements | Slow transform drift | 800 ms | cubic-bezier(0.66, 0, 0.34, 1) | Measured stylesheet |
| Hover states | Transform or colour change | 200–600 ms | ease-in-out / linear | Measured stylesheet |
| Icon fill states | Fill colour change | 400 ms | linear | Measured stylesheet |
| Portrait scene tweens | Crossfade, slow zoom, parallax drift | 700–3500 ms family (e.g. 1200, 1500, 1600, 2000, 2700, 3500 ms) | cubic in-out / cubic out / linear | Script literals |
| UI accent tweens | Small emphasis moves | 400 ms | ease-out character | Script literals |
| Chapter title card entrance | Exact timing | not recorded | not recorded | — |
| Index overlay open/close | Exact timing | not recorded | not recorded | — |
| Scroll/drag scene advance gesture | Exact timing | not recorded | not recorded | — |
| Sound toggle behaviour | Exact timing | not recorded | not recorded | — |

Ambient motion should feel like breathing, not decoration: the 5000 ms alternating circles, the 7000 ms wordmark drum, and multi-second portrait drift set the tempo for everything else. If a gesture is not in the table, keep it inside the measured families — UI at 200–600 ms, scenes at 700–3500 ms — and label it as an interpretation in your build notes rather than a measured value.

## Responsive

At desktop size (around 1440×900) the stage is a widescreen darkroom: portrait fills the frame, the animal name sits large in the lower left, the fact cluster anchors the lower right, the counter and progress line sit at the edges, and the rolling wordmark arrival is centred with generous black around it. The custom cursor is active, hover states apply, and pointer parallax is subtle.

At mobile size (around 390×844) the same scene reframes vertically: the portrait crops taller, the serif name scales down but stays dominant, captions stack beneath it rather than beside it, the fact cluster becomes a single column of label/value rows, and controls move within thumb reach at the bottom. The rolling wordmark still runs its 7000 ms cycle — it was observed at mobile size too — and the custom cursor disappears. Touch drag or swipe advances scenes; nothing essential may depend on hover. Text must never overflow the stage, and the counter, chapter dots, and sound toggle remain visible without crowding the portrait. The document height stays locked to the viewport at both sizes; there is no long scrolling page underneath.

## What does not exist

- No light mode, white sections, or bright marketing bands.
- No top navigation bar with multiple page links, mega-menu, or search.
- No product cards, pricing tables, checkout, accounts, or forms of any kind.
- No blog, news list, or article templates.
- No cookie or consent banner, newsletter popup, or promotional modal.
- No social share buttons, comment sections, or embedded feeds.
- No cartoon illustrations, emoji, or playful rounded UI; corners are square or nearly so, lines are hairlines.
- No autoplay sound and no video with controls competing with the portrait stage.
- No real organisation logos, real campaign names, or real statistics — everything is fictionalised.

## Build

Build a single-page experience with a full-viewport stage, a canvas or layered-image portrait layer with grain and vignette, and DOM overlays for type, captions, counters, and controls. Structure the scenes as data — fictional name, numeral, habitat, caption, fact cluster, placeholder label — so chapters and the index render from one list. Implement the rolling wordmark as a masked column animated over a 7000 ms linear keyframe cycle with dwell positions, the custom cursor with its 400 ms linear fade after a 200 ms delay, and scene transitions using the measured tween families: UI at 200–600 ms, portraits at 1600–2700 ms with cubic in-out character, ambient loops at 5000 ms and above. Keep the pre-load background black to avoid a white flash. Provide keyboard navigation (arrow keys advance and retreat, escape closes the index), visible focus states in brass, semantic headings per scene, and a reduced-motion mode that replaces movement with instant cuts. All imagery is labelled placeholder boxes; all links use `.example` addresses; all names, facts, and partners are fictional.

## Verify

- First paint is black; the rolling wordmark cycles at 7000 ms with readable dwells on both desktop and mobile sizes.
- The custom cursor fades in over 400 ms after a 200 ms delay on desktop and is absent on touch.
- Only the seven measured hex values above are used for colour; no extra hues creep in.
- Display type reads as light high-contrast serif, labels as spaced uppercase grotesque, and no proprietary font is named or embedded.
- Scene changes feel cinematic (multi-second, cubic in-out), UI changes feel quiet (200–600 ms), and nothing bounces.
- The page height is locked to the viewport at 1440×900 and 390×844 with no article-style scrolling and no horizontal overflow.
- Index, chapters, counter, and progress line all work by keyboard, touch, and pointer.
- Reduced-motion mode stops ambient loops and replaces transitions with cuts.
- No cookie banner, popup, form, real brand, real organisation, or non-`.example` link exists anywhere in the build.
- Every image position is a labelled placeholder box describing the intended fictional portrait.
