---
title: Single Speck Odyssey
sourceUrl: https://onegrain.world/
siteType: Art, Culture & Media
author: tole
tags: scrollytelling, webgl, particles, dark, interactive-story
---

# Single Speck Odyssey

## Role

You are a front-end developer and creative technologist rebuilding a single-page, scroll-driven interactive story. The page follows one tiny mineral particle across an immense span of deep time: from molten rock underground, through rivers, coasts and deserts, into industrial furnaces and clean rooms, and finally into the glowing screen the visitor is reading on. Everything happens on one fixed, full-viewport stage. A real-time particle scene fills the screen behind the text, a quiet heads-up display (HUD) floats above it, and scrolling moves the story forward chapter by chapter while the scene morphs from world to world. There is no conventional page chrome: no top navigation bar with links, no hero image with a call-to-action button, no footer columns, no cards, no pricing. The whole experience is the stage, the particle field, the chapter text, the clock, and a handful of small controls.

## Goal

Recreate the feeling of a museum-grade interactive essay that happens to run in a browser tab. The visitor should arrive at a dark, near-black teal stage with one enormous title and one quiet line of text, choose whether to enter with sound or silently, then scroll through fifteen short chapters grouped into three acts. Each chapter shows a small index label, a large title, one or two sentences of body copy, and a short list of measured facts. A clock in the HUD counts the years passing, then switches to days, weeks and months once industry takes over, and finally lands on the present moment. At the end, the visitor can rewind the whole journey, send the story to someone else, or open a specimen-style label that summarises the piece. A complete plain-text version of the story must exist in the document so the narrative still reads correctly if the animated scene cannot start.

## Rules

- Build one homepage only. There are no sub-pages, no blog, no shop, no account area and no forms.
- Use a fictional identity throughout: the piece is called "Single Speck", the particle is "this speck", and the collector credited at the end is an invented person, "Mara Vellin". Do not reuse any real brand, person, product or domain name anywhere in the copy, title or metadata.
- All copy given in this specification is the copy to use. Keep the tone hushed, precise and slightly poetic; never marketing language.
- Media is procedural. The scene is a labelled placeholder box in static mock-ups and a real-time particle canvas in the built version. Do not hotlink photographs, stock imagery or external illustrations. Where a visual is needed, draw it with particles, gradients, lines and type.
- Sound is optional and off until the visitor explicitly chooses it. Every sound is synthesised live from filtered noise; nothing is a recorded audio file. Never autoplay audio.
- Motion must be switchable off from the HUD, and the page must respect a reduced-motion preference by stilling loops and transitions.
- Do not add a cookie banner, consent dialog, newsletter pop-up, chat widget, social share rail or any other overlay that is not described here.
- Emails and links, if any are needed, use the `.example` suffix only, for example `hello@singlespeck.example`. Never use a real domain.
- Accessibility is part of the design: the story text lives in real headings and paragraphs, controls are real buttons with pressed states, decorative layers are hidden from assistive technology, and the text version remains readable with scripting or graphics disabled.
- Animation timings in the motion table are measured values. Use them as given; where a duration is marked "not recorded", choose a tasteful value yourself and do not present it as measured.

# Replica Specification

## §1 Palette and type

The stage is a very dark blue-green, almost black, and it never lightens: every act plays out against the same deep ground so that glowing particles, magma light, desert glare and screen light all read as light sources in darkness. Text is a warm bone white, never pure white for body copy, so it feels like paper or sand rather than a screen. A muted sage grey is reserved for secondary labels, units and rules. Black is used at several opacities for scrims that darken the edges of the stage behind text, and white appears only as a tiny highlight inside the custom cursor ring and particle glints.

Measured colours, and the only hex values to use:

- Stage background: `#0d181c`
- Bone ink (primary text): `#ece3d3`
- Muted sage (secondary text and units): `#8d9d99`
- Scrim black: `#000000`, applied at roughly 35–85% opacity in layered gradients
- Glint white: `#ffffff`, used sparingly at low opacity for highlights

Everything else — magma orange, river blue, desert amber, furnace white-gold, circuit green — is produced by the particle scene and described in words, not as flat UI colours. The interface itself stays bone, sage and black on the dark stage for the entire journey; only the world behind the text changes colour.

Typography pairs two voices. The display voice is a wide, slightly condensed-feeling variable sans-serif used at heavy stretch for the title, chapter headings, the clock numerals and small caps-style labels; it should feel engineered and calm, with tight tracking on large sizes. The reading voice is a soft optical serif with generous x-height for body sentences and fact values, giving the science a literary warmth. Labels, buttons and the timeline rail use the sans at small sizes with modest letter spacing. The intro title is huge — roughly a tenth of the viewport width, clamped so it never overwhelms a phone — set in a light weight of the stretched sans with very tight line height. Chapter titles are large but restrained, around two to four rem depending on viewport, with body copy near 1.1–1.3rem on a 1.5 line height and a measure of about 38 characters so lines stay short and readable over the scene. Fact labels are small sans; fact values are serif. The clock numerals are tabular so the count does not jitter as digits change.

## §2 The stage and particle scene

Behind everything sits a fixed, full-viewport canvas, edge to edge, with no border, margin or scroll of its own. It renders one continuous particle world: up to roughly one hundred and sixty thousand points, every one moved on the GPU, forming landscapes and objects that dissolve and reform as the visitor scrolls. One particle is special — the speck itself — and is tracked by a small marker label reading "this speck" with a fine leader line, so the eye can always find the protagonist inside the crowd. Soft black scrims darken the top and right edges of the stage so HUD text and chapter text stay legible over bright scenes. A subtle veil in the stage colour covers the scene at the entry gate, with an opening around the speck, so the first screen feels like looking through a dark aperture at one lit point.

The scene has fifteen worlds, one per chapter, and scrolling cross-fades and re-forms the particles between them rather than cutting. In the nature act the worlds are geological: a glowing magma chamber with rising crystals, a granite block, a river channel, a shoreline with sorting waves, wind-blown dunes, and a burial-and-uplift cycle. In the industry act they become manufactured: a quarry bench, a furnace arc, purification rods, a crystal being pulled from melt, a polished wafer disc, a projected light pattern, and a circuit board. The final worlds are a field of glowing sub-pixels and then the visitor's own screen. Two chapters are tactile: over the dunes and over the circuit, moving the pointer (or tapping on touch) disturbs the particles locally, and a hint line tells the visitor so.

Scattered through the journey are a few glinting particles that invite a click or tap; popping one leaves a small hollow in the sand and advances a quiet prompt line. A magnifier affordance appears at certain chapters: a thin circular outline with a "×200" caption and a changing hint ("Hover to look closer", "Hold to break it", "Click to go inside"), connected to the speck by a hairline. These are garnish, not game mechanics — no score, no timer, no failure state.

## §3 Loader and entry gate

The first paint is already composed: the dark stage, the enormous title "Single Speck" low-left, and one quiet line beneath it. While the scene prepares, that line reads "Gathering sand…" and a hairline progress rule under the title fills from left to right. A centred brand wordmark may appear briefly as a loader, then fades. Once the scene is ready, the line changes to "One speck of sand, 300 million years." and two entry choices fade in below: a primary pill button labelled "Enter with sound" preceded by four small vertical bars that breathe in sequence, and a quieter text button labelled simply "Enter". Scrolling also enters the story, for visitors who ignore the buttons. Choosing sound starts the synthesised soundscape; choosing the quiet entry keeps the page silent but leaves the HUD sound toggle available. The gate never blocks reading: if the scene fails to start within several seconds, or the device cannot run it, the page reveals the full text story with a short note explaining that the animated version could not start on this device.

## §4 HUD: brand, clock and controls

A fixed header floats over the stage with three elements. Top-left, the wordmark "Single Speck" in the stretched sans at a modest size, letterspaced slightly, in bone white. Top-right, a cluster containing the clock and two pill-shaped toggle buttons. The clock is the emotional centre of the interface: a large tabular numeral with a smaller unit word beside it. It begins at "0 years", climbs through millions of years during the nature act (with an approximate marker and the word "million" when needed), switches to "Day 1 of production", "Days later", "Weeks later" and "≈ 6 months" during industry, and resolves to "Now — on your screen" at the end, with a final flourish where a few milliseconds tick by. The clock numeral briefly scales and glows when its unit regime changes.

The two toggles are small outlined pills with a tiny icon and a label. The sound toggle shows four vertical bars and cycles its label through "Listen", "Sound on" and "Sound off" (or "Sound unavailable" if audio cannot start); its bars animate with the soundscape level while sound is on. The motion toggle shows a small orbiting dot and cycles "Motion on" / "Motion off"; turning motion off stills the particle drift, loops and transitions while keeping scroll navigation fully usable. Both buttons expose their pressed state, brighten their border and background on hover, and sit above the scrims at all times. On narrow screens the wordmark shrinks, the clock numerals step down through several sizes, and the toggle labels shorten or drop so the header never wraps into the chapter text.

## §5 Chapter text block

One chapter block is visible at a time, anchored to the left of the stage with generous margins, vertically centred-ish but biased so the scene's subject stays clear. It contains, top to bottom: an index row with the chapter number and act name in small sans (for example "04 · Nature"); a fact list of two or three label/value pairs in small type; the chapter title in the display sans; one or two sentences of serif body copy; a "micro" line of smaller, dimmer serif for an aside; and, on interactive chapters, a hint line in small sans. Chapters cross-fade and drift slightly as scrolling moves between them — outgoing text fades and lifts, incoming text fades in with a soft rise — while the particle world re-forms behind them. The text is never inside a card or panel; legibility comes from the scrims and from keeping the copy short.

The fifteen chapters, with the copy to use:

Nature act:

1. **Magma** — "Deep underground, molten rock cools slowly. Quartz begins to crystallise." Facts: Temperature ≈ 700 °C; Depth 5–20 km.
2. **Granite** — "The crystal is locked inside granite, waiting for uplift and erosion." Facts: Quartz 20–60% of the rock; Hardness 7 on the Mohs scale.
3. **River** — "Weathering frees the speck. Running water carries it downstream." Facts: Sand 0.06–2 mm across; Edges still angular.
4. **Coast** — "Waves sort and tumble it, moving it along the shore." Facts: Waves ≈ 8,000 a day; Edges rounding.
5. **Desert** — "Wind lifts it in short hops, rounding and frosting its surface." Facts: Lift-off wind ≈ 5 m/s; Hops centimetres high. Hint: "Move your cursor across the dunes." / "Tap the dunes."
6. **Again** — "Buried. Cemented into stone. Lifted. Freed. Buried again, until heat and pressure turn the sandstone into quartzite." Fact: Quartzite over 90% quartz.

Industry act (each chapter also shows one oversized figure with a unit and caption):

7. **Quarry** — "The cycle breaks. Silica-rich rock is taken from the ground." Figure: 98% — silica in the rock. Fact: Feed over 98% silica.
8. **Furnace** — "Quartz meets carbon at extreme heat. Oxygen leaves; silicon remains." Figure: 2,000 °C — the arc. Facts: Arc ≈ 2,000 °C; Silicon out 98–99% pure.
9. **Purity** — "Converted, distilled, deposited again. The silicon becomes hyperpure." Figure: 99.9999999% — pure. Facts: Rods ≈ 1,100 °C; Purity 99.9999999%.
10. **Crystal** — "Melted above 1,414 °C, it is drawn upward from a single seed." Figure: 1 mm/min — drawn upward from one seed. Facts: Pull rate ≈ 1 mm a minute; Ingot 300 mm across.
11. **Wafer** — "The ingot is ground, sliced, etched and polished into mirror-flat wafers." Figure: 0.775 mm — thin. Facts: Diameter 300 mm; Thickness 0.775 mm.
12. **Light** — "Light projects a pattern onto a photosensitive layer." Figure: 13.5 nm — the light's wavelength. Facts: Wavelength 13.5 nm; Exposures dozens per chip.

Now act:

13. **Chip** — body copy describes layer upon layer of patterns becoming transistors and their connections. Facts: Transistors billions; Switching billions of times a second. Hint: "Move your cursor over the circuit." / "Tap the circuit." A cut line follows: "Millions of years to arrive. Nanoseconds to act."
14. **Display** — "Silicon computes. Pixels turn its signals into light." Facts: Your screen, its own pixels; Sub-pixels three per pixel. Micro line: "Even the glass in front of the pixels is mostly silica."
15. **Now** — final title: "You are looking at sand right now." The clock settles on the present, the marker finds the speck one last time, and the outro controls appear.

Between acts, a full-screen cut word may appear — one enormous light-weight word such as the act name — that fades in, holds, and dissolves as scrolling continues. The oversized industry figures use the display sans at several rem, with the unit smaller and raised, and a caption beneath in small sans.

## §6 Timeline rail

Along one edge of the stage runs a slim chapter rail: fifteen small ticks or dots, one per chapter, grouped by act, with the current chapter's tick extended and brightened and its name shown in tiny sans. Clicking a tick jumps the scroll position to that chapter. The rail is quiet — bone at low opacity, brightening on hover — and it doubles as the progress indicator for the whole journey. On short or narrow viewports the rail compresses, labels hide, and only the ticks remain; it must never overlap the chapter text or the HUD. The rail is navigation, not decoration, so its buttons need accessible names (the chapter titles).

## §7 Outro, share and specimen label

After the final chapter, an outro group fades in beneath the last line: a primary pill button "Rewind 300 million years" (shortened to "Rewind" on narrow screens) that smoothly scrolls back to the gate; a quieter button "Send this speck to someone" that invokes the device share sheet or copies a link; and a "Specimen label" button that opens a museum-style label panel. The label is a bordered, slightly translucent dark panel with a specimen-card layout: a head row with "Sample No. 001 — Single Speck ×200" and a drawn speck figure (a labelled placeholder box with a magnified grain illustration rendered in particles or lines), then rows of label/value pairs — Origin: "Magma, ≈ 300 million years ago"; Worlds: 15; Path: "Followed from magma, through rivers, coasts and deserts, into a furnace, a crystal, a chip, and the screen you are reading this on."; Grains: "160,000 at most in each world, every one of them moved on the GPU"; Sound: "Every sound here is grown from noise, like the grains. Nothing was recorded. Synthesised live in the browser."; Type: a line crediting the two type voices generically; Built with: a line naming the techniques generically (real-time particles, scroll choreography, synthesised audio) without real product names. A footer line gives the scale, "0.5 mm", and the disclaimer "One plausible journey; real timescales vary widely." A Close button dismisses the panel. Below the outro, a signature line reads "Collected by Mara Vellin" with the same disclaimer repeated quietly.

## §8 Custom cursor and micro-interactions

On fine-pointer devices the native cursor is replaced by a small ring with a centre dot, drawn in bone white with a soft shadow. The ring eases after the pointer with a slight lag, expands over interactive elements (buttons, rail ticks, glinting particles), and contracts on press. Over a poppable glint it grows to a larger ring with a faint filled centre. On touch devices there is no custom cursor and no hover state; hints switch to their tap wording. Buttons throughout share one behaviour: border, background and label colour transition together on hover and focus, with a visible focus ring for keyboard users. The sound and motion toggles keep their icons animating only while their feature is on.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then live impression. Anything not observed is marked "not recorded" rather than estimated.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load, scene preparing | Loader line fill | Hairline fills left to right with progress | not recorded | not recorded |
| Scene ready | Entry gate buttons | Fade and rise into place under the title line | 900 ms opacity / 1100 ms transform, 500 ms delay | cubic-bezier(0.16, 0.84, 0.24, 1) |
| Idle at gate | Four bars in "Enter with sound" | Bars scale vertically in a staggered breathing loop | 1100 ms, infinite alternate, staggered negative delays | ease-in-out |
| Idle in story | Scroll prompt chevron line | Fades and bobs vertically | 1800 ms, infinite | ease-in-out |
| Idle in HUD | Motion toggle orbit dot | Dot orbits its icon centre | 3200 ms, infinite | linear |
| Scroll between chapters | Chapter text block | Cross-fade with a soft rise; facts, title and body stagger | 700–1400 ms across properties | cubic-bezier(0.16, 0.84, 0.24, 1) and ease |
| Scroll between chapters | Particle world | Particles dissolve and re-form into the next world, scrubbed by scroll position | scrubbed, not recorded | not recorded |
| Clock unit change | Clock numeral | Brief scale/glow pulse as years become days, then Now | 700 ms | linear |
| Hover / focus | Buttons and toggles | Border, background and label colour shift together | 350 ms | ease |
| Hover | Rail ticks and small controls | Colour and width emphasis | 300 ms | ease |
| Pointer move | Custom cursor ring | Ring eases after the pointer; expands over interactive targets | 300 ms | ease-out |
| Chapter hint appears | Hint and micro lines | Fade in after the body copy | 600–1200 ms | ease |
| Specimen label opens | Label panel | Fades in rising from below | 700 ms | cubic-bezier(0.16, 0.84, 0.24, 1) |
| Outro reached | Outro buttons | Fade and rise in sequence | 450–600 ms | ease / cubic-bezier(0.16, 0.84, 0.24, 1) |
| Act transition | Full-screen cut word | Fades in, holds, dissolves with scroll | 1600 ms colour/text-shadow fade; hold scrubbed | ease |
| Glint popped | Glinting particle | Particle bursts and leaves a hollow; prompt line updates | not recorded | not recorded |
| Magnifier chapter | Loupe ring and caption | Ring draws in, caption fades, hairline connects to the speck | not recorded | not recorded |
| Motion toggle off | Loops and transitions page-wide | All looping animation stops; transitions removed | immediate | — |

## Responsive

The stage is always exactly one viewport; only the text furniture adapts. Breakpoints observed in the stylesheet cluster around 720 px width, 479 px width, 339 px width, and short-viewport heights near 760 px and 540 px. Below roughly 720 px, or on short screens, the clock numerals and chapter titles step down, the chapter block moves lower and narrows, and the rail compresses to ticks only. Below roughly 479 px the gate buttons stack with tighter padding, toggle labels shorten, the outro rewind label shortens to "Rewind", and fact lists wrap to a single column. On touch devices hover hints are replaced with tap wording, the custom cursor disappears, and interactive chapters respond to taps and drags instead of pointer movement. Landscape phones (short height) get the compressed treatment regardless of width. The particle count should scale down on small or low-power devices so the story stays smooth; the text version remains the fallback everywhere. Exact behaviour between breakpoints was verified at desktop and phone sizes only; intermediate tablet widths follow the same fluid clamps and are not separately verified.

## What does not exist

There is no navigation menu, no logo link to another page, no search, no account or sign-in, no pricing, no product grid, no testimonials, no newsletter form, no blog index, no footer link columns, no cookie or consent banner, no chat bubble, no advertisement, and no second page of any kind. There are no photographs. There is no score, leaderboard or game-over state. If an element is not described in this specification, do not invent it.

## Build

Build a single static page: semantic HTML containing the full story text (acts, chapters, facts, outro and label content) so it reads correctly with no scripting; a stylesheet implementing the palette, type scale, scrims, HUD, chapter block, rail, gate, outro, label panel and custom cursor; and a script that progressively enhances the page into the scroll-driven particle experience. The script owns: the particle scene with fifteen world states and scroll-scrubbed transitions between them; the tracked speck and its marker; chapter detection from scroll position driving the text block, clock, rail and figure; the entry gate and loader progress; the synthesised soundscape behind the sound toggle; the motion toggle and reduced-motion handling; glint popping and the magnifier moments; pointer interaction on the dune and circuit chapters; share and rewind actions; and a startup guard that reveals the text story with its explanatory note if the scene cannot start. Keep the scroll length long and even — each chapter gets a generous, equal share of scroll travel — and make sure keyboard and touch scrolling move through chapters at the same pace as wheel scrolling. Use system font fallbacks behind the two type voices so first paint is never blank.

## Verify

Check the finished page against this list: first paint shows the dark stage, huge title, "Gathering sand…" line and filling hairline with no layout shift; the gate offers "Enter with sound" and "Enter", and scrolling also enters; the HUD wordmark, clock and both toggles stay fixed and legible over every world; the clock climbs through years, switches to days/weeks/months in industry, and lands on Now; all fifteen chapters appear in order with correct index, facts, title, body and hints, grouped Nature (6), Industry (6) and Now (3); industry chapters show their oversized figures; dune and circuit chapters respond to pointer or tap with the right hint wording per device; the rail highlights the current chapter and jumps on click; the outro rewinds smoothly, share works or copies a link, and the specimen label opens, reads correctly and closes; sound stays off until chosen and the toggle labels cycle correctly; motion off stills loops while scrolling still works; reduced-motion preference is respected; with scripting or graphics disabled the full text story and its note appear; at phone width nothing overlaps, labels shorten as specified, and the chapter text remains readable over the brightest scene; no cookie banner, pop-up or undescribed element exists anywhere.
