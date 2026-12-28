---
title: Aeon Panorama
sourceUrl: https://before-we-met.vercel.app/
siteType: Art, Culture & Media
author: tole
tags: interactive, archive, deep-time, creatures, immersive
---
# Aeon Panorama - Vanished Lives Archive (1:1 Replica Prompt)

## Role

You are a front-end developer rebuilding the Aeon Panorama website as a faithful 1:1 replica from the specification below. Reproduce only what was observed. Do not improve, modernise, or add anything. This is a single-screen, state-driven interactive artwork: an entry gate, a fixed header, an archive home view, an era index, a reconstruction sequence, a creature record with a short imagined dialogue, and an about view. It is not a scrolling marketing page and it is not a shop.

## Goal

Rebuild Aeon Panorama as a dark, near-black, full-viewport experience about lives that vanished long before any witness could meet them. The visitor first faces a full-screen gate: a dim creature placeholder image, a vertical slit of pale light at its centre, one wide-tracked line of text, and a slowly pulsing entry word. Entering dissolves the gate into an archive home view under a slim fixed header, with a centred title block, a row of fifteen small glowing timeline dots, a wide quiet button along the bottom, and a small sound toggle in the bottom-right corner. From there the visitor can open an index of eight fictional eras, start a staged scanning and reconstruction sequence, arrive at one of fifteen fictional creature records with evidence notes and a few imagined answers, or open an about view that explains, in three stacked lines, that the work is a reconstruction and not a memory. Every word, creature, era, and number in this prompt is invented; only the layout, structure, proportions, and measured values follow the source.

## Rules

- Rebuild only what was observed. Motion is limited to the measured rows in §8A; anything whose timing was not observed is marked not recorded and must not be given invented timing.
- The whole experience fits one viewport height. In capture the page height equalled the viewport height on both desktop and mobile; do not build a long scrolling page, a footer sitemap, or stacked marketing sections.
- No consent dialog, newsletter pop-up, chat widget, login, account, cart, checkout, pricing, or search box exists in this build. Do not add any of them.
- Sound is a visual toggle only in this replica. Never autoplay audio, never require audio, and do not attach real sound files; the toggle changes its label and its three small bars only.
- Use only the seven measured hex values in §1. No other hex value appears anywhere in the build; tints and fades are made with opacity over those colours.
- Type is described by character only. Never use a proprietary or named font, never download a font, and never name a typeface in code or copy. Use generic serif, generic sans-serif, and generic monospace stacks.
- All copy in this prompt is fictional. Brand, creatures, eras, places, dates, counts, and slogans are invented; only layout, structure, and measured values follow the source site.
- No real brand, creature name, era name, domain, or logo text appears anywhere in the body of this prompt. The only real address is the header sourceUrl.
- Any link or email the build needs uses a `.example` address only, for example `archive@aeon-panorama.example`. No real phone numbers, street addresses, or tokens.
- Photographs and creature imagery are labelled placeholder boxes with a short caption inside, never real image addresses and never hotlinked media.
- Canvas grain, fog, light shafts, and bloom are decorative layers only. They never block clicks, never carry text, and are hidden from assistive technology.
- This prompt is self-contained. It does not reference any other file, folder, or tool.

# Replica Specification

## §1 Palette and type

### Palette

Seven main measured hex values, taken from terminal inspection of the homepage HTML and the stylesheets the homepage itself links, and reconciled against rendered capture values:

- `#05070a` — the void: page background, gate background, and the base of every view.
- `#060a10` — raised dark panel: glassy cards and the darker end of background gradients.
- `#c9d4dc` — mist: primary body text, used at full strength rarely and at reduced opacity for most labels.
- `#9fd3e8` — pale blue: secondary labels, hairlines, light shafts, and quiet highlights.
- `#6fe3e0` — cyan signal: the single accent; entry word, timeline dots, active states, glows, and focus rings.
- `#dff3ff` — bloom white-blue: the central light slit and the soft halo behind the gate image.
- `#ffffff` — white: the gate headline at near-full opacity and the brightest core of the light slit.

Everything else is opacity: mist at roughly 20–60 percent for labels, cyan at reduced opacity for hairline borders and shadows, black overlays at roughly 35–90 percent for vignettes. No other hex value is used.

### Type

- Display headings: an elegant, high-contrast generic serif, light to medium weight, sometimes italic for a single emphasised line. Headings are large relative to everything else; measured sizes step through roughly 30, 36, 48, 56, 90, and 104 pixels at the largest states, with the gate line itself at 17 pixels on small screens, 24 pixels from the small breakpoint, and 30 pixels from the medium breakpoint.
- Body copy: a plain, neutral generic sans-serif at about 14–17 pixels, light weight, generous line height, mist colour at reduced opacity.
- Labels and eyebrows: a generic monospace at 8–11 pixels, uppercase, tracked very wide — measured letter-spacing runs from 0.1em through 0.2em, 0.28em, 0.35em, 0.4em, and up to 0.5em on the entry word. Almost every label on the site is this style.
- Buttons: the same tiny wide-tracked monospace, never a filled pill; actions read as quiet text with a hairline border or no border at all.
- Numerals and era dates sit in the monospace label style, not in the serif.
- No font names are used anywhere. Type is described by character only.

### Shape and spacing

- Corners are nearly square. Measured radii are only a few pixels on panels, with fully round shapes reserved for dots, halos, and bloom blobs.
- Hairlines are one pixel, pale blue or cyan at low opacity. Panels are translucent dark glass with a soft backdrop blur of about 14 pixels where they appear.
- A fine film-grain overlay sits above everything at about 4.5 percent opacity, blended in overlay mode, pointer-events none.

## §2 The entry gate

The first and only thing on load is a fixed, full-viewport gate above everything else, on the void background, overflow hidden, content centred.

- Behind everything, a full-bleed labelled placeholder box captioned "Gate creature image placeholder" covers the viewport, object-cover style, dimmed by overlays. It very slowly breathes in scale (see §8A).
- A soft bloom ellipse sits slightly above centre, at 50 percent across and 45 percent down: about 22vw wide and 50vh tall, capped near 340 by 560 pixels, filled with the bloom colour, blurred heavily, fully round, breathing in opacity and blur.
- A vertical slit of light stands at the same centre point: at most about 14 pixels wide and 48vh tall, capped near 540 pixels, a vertical gradient from transparent through pale blue to a white core and back, blurred about 7 pixels, screen-blended, at about 80 percent opacity. On entry it widens, sharpens, and fades as part of the exit sequence.
- A radial vignette darkens from transparent near the centre point to about 90 percent black at the corners, and a top-to-bottom gradient adds about 35 percent black at the top and 55 percent at the bottom.
- A wide, soft dark halo behind the text, about 90vw up to 900 pixels wide and 50vh tall, keeps the words legible over the image.
- The entire gate is one button, full height and width, column layout, centred, text centred, with an accessible label such as "Enter Aeon Panorama". Inside it, the headline in the display serif, uppercase, medium weight, wide tracking, white at about 95 percent, with a deep soft text-shadow, reads:

"STEP BEYOND REMEMBERED TIME."

- Below it, after a large gap of about 2.5rem, the entry word in 11-pixel monospace, medium weight, tracking 0.5em, cyan signal, with its own dark text-shadow, reads "ENTER" and pulses slowly in opacity (see §8A). On small-and-up screens it grows to 12 pixels.
- Clicking anywhere on the gate starts the exit sequence in §8A: the button text and halo fade first, the image scales up slightly, the light slit and a horizontal screen-blended light wash bloom and fade, and finally the whole gate fades out after a long delay, revealing the archive home view beneath. The gate must not reappear during the session.

## §3 Fixed header, language toggle, and sound toggle

Once the gate is entered, a slim fixed header spans the top of the viewport, transparent over the dark background, with content vertically centred. In capture it sat about 79 pixels tall on desktop and about 57 pixels on mobile, measured by the centre line of its controls.

- Left: a two-line wordmark button, left-aligned, small gap between lines. The first line, in tiny wide-tracked monospace at near-full mist, reads "VANISHED LIVES ARCHIVE". The second line, smaller and dimmer, reads "ONE WORLD / 4.9 BILLION YEARS" — an invented span; keep the two-line stacked structure and the slash.
- Right: a horizontal nav cluster. First a quiet text button in 10-pixel monospace reading "WHY THIS EXISTS", which opens the about view in §8. Then a language toggle: two tiny monospace buttons side by side with a small gap, labelled with two invented two-letter codes, for example "KA" and "EN" replaced by any fictional pair, the active one in cyan signal and the inactive one in mist at about 40 percent. Switching language may swap label text in a real build; in this replica it only swaps which code is cyan, and the timing of any text change is not recorded.
- Bottom-right, fixed, above the background but below the gate: the sound toggle. It is a row of three tiny vertical bars of different heights followed by a 10-pixel monospace label at mist about 45 percent, tracking wide, reading "TAP TO ENABLE SOUND" before first use, then "SOUND OFF" or "SOUND ON" afterwards. The three bars pulse in opacity at staggered durations (see §8A). Hovering lightens the label toward pale blue over 500ms. Pressing it toggles only the label and pressed state in this replica; no audio plays.

## §4 Archive home view

Beneath the gate, the home view fills the viewport on the void background, overflow hidden, with the grain overlay above it and a very slow drifting blurred round glow somewhere in the dark (see §8A). A full-bleed background layer fades in over 1200ms when the view first appears.

- Centre column, maximum width about 42rem, text centred, fading in over 1400ms. At its top a tiny monospace eyebrow in pale blue at about 50 percent, tracking 0.4em, reads "LIVES THAT LEFT ONLY TRACES".
- The title follows in the display serif in two stacked lines, the second line allowed to be italic: "Tracing vanished life" then "through unremembered time". Keep the two-line stack; exact wording is fictional and may be replaced with equally quiet invented lines of similar length.
- One short sans-serif paragraph under the title, mist at reduced opacity, reads in invented words to the effect of: "Choose an era below. A trace of life from that time will be reconstructed, briefly, and only in part."
- A row of fifteen small timeline dots crosses the view at mid-height, evenly spaced, each a 4-pixel round dot in cyan at about 80 percent with a soft cyan shadow. Every dot pulses in opacity on the same long cycle (see §8A). The dots are a timeline motif, not fifteen separate buttons with labels; whether each dot is individually clickable was not recorded, so keep them decorative or as one group, and do not invent per-dot tooltips.
- Along the bottom, centred, about 2rem from the bottom edge, a wide quiet button, full width up to about 28rem, horizontal padding, at about 60 percent opacity rising to about 90 percent on hover over 500ms, fading in over 1400ms on entry. Its label is tiny wide-tracked monospace, invented, for example "DISCOVER A TRACE". Pressing it opens the era index in §5.

## §5 Era index

Choosing to discover a trace replaces the home centre with an era index, still one viewport tall, still under the same header.

- A tiny monospace eyebrow reads "ERA INDEX", and a status line in the same style reports an invented count, for example "15 LIFE TRACES DETECTED". A scanning status such as "SCANNING ERA..." may appear briefly; its exact duration is not recorded.
- Eight fictional eras are listed, oldest to newest, each row or cell carrying: an invented era name in wide-tracked monospace or small serif, an invented date span such as "about 540,000,000 years ago" with fictional numbers, a one-line invented habitat note, and a trace state label. Invented era names in the spirit of the structure, for example: "FIRST MATS", "SHELL SEAS", "ARMOURED WATERS", "SAIL BACKS", "CANOPY GIANTS", "OPEN RIVERS", "COLD STEPPE", and "LAST CENTURY". None of these is a real era name; keep them invented.
- Trace states use quiet monospace labels such as "UNRESOLVED TRACE", "RECONSTRUCTION PENDING", "DATA INCOMPLETE", "NOT YET RECONSTRUCTED", and, for the newest era, "ARCHIVAL SIGNAL". Some eras may read as unavailable; do not invent a percentage, progress bar value, or completion score.
- Each available era offers a text action such as "ENTER RECORD" with a rightward arrow. On hover the arrow shifts slightly right over 500ms and the label lightens toward cyan over 300ms (see §8A).
- Fifteen fictional creatures are distributed across the eight eras. Invented creature names for the records, for example: "VESSKAR", "LONGNECK OF THE MIST CANOPY" shortened to a single invented word on the record, "ASHEN HERD GIANT", "STRIPED DUSK HUNTER", "RIVER TYRANT", "RIBBED MAT DWELLER", "SPINED GRAZER", "PLATE-JAWED GIANT", "SAIL-BACKED WANDERER", "PLATED HERBIVORE", "PADDLE LIMBED HUNTER", "GREAT TOOTHED SWIMMER", "SABRE-TOOTHED STALKER", "FLIGHTLESS ISLAND BIRD", and "GROUND SLOTH GIANT" — each rendered as one invented name plus a short descriptive subtitle, never a real species name.

## §6 Scanning and reconstruction sequence

Selecting an era or a creature does not jump straight to the record. It plays a staged reconstruction sequence over the same dark background. The sequence is a series of full-screen states, each dominated by tiny wide-tracked monospace status text, a faint creature placeholder emerging from darkness, and soft light effects.

- Status lines appear in an invented order modelled on the observed structure, for example: "TRAVERSING UNREMEMBERED TIME", "TEMPORAL ECHO IDENTIFIED", "MORPHOLOGY EMERGING", "SIGNAL DETECTED", "BIOLOGICAL TRACE FOUND", then "SCANNING SIGNAL...", "ANALYSING BIOLOGICAL PATTERN", "RECONSTRUCTING FORM", and "STABILISING TRANSMISSION". The dwell time of each status line is not recorded; do not invent a per-line duration in the build notes, and keep the whole sequence skippable by waiting rather than by adding a skip button that was not observed.
- Detection labels flash as features resolve, in tiny monospace, for example "FRONTAL APPENDAGES DETECTED", "COMPOUND EYES DETECTED", "NECK STRUCTURE DETECTED", "SILHOUETTE DETECTED IN SNOW", "HERD PRESENCE DETECTED", "RIBBED PATTERN DETECTED", "DORSAL SPINES DETECTED", "ARMOURED SKULL DETECTED", and finally "FULL RECONSTRUCTION" or "ARCHIVAL SIGNAL RECOVERED" for the most recent creature. Each label is fictional and matched to its invented creature.
- A stability readout in tiny monospace, for example "SIGNAL STABILITY" or "RECONSTRUCTION STABILITY" with a word such as "FRAGMENTARY", "PARTIALLY STABLE", or "STABLE", sits near an edge. No numeric percentage was recorded; use words only.
- Visual effects during the sequence are drawn from the measured CSS vocabulary in §8A: a thin line sweeping across, an expanding ripple ring, a brief signal flash, a sonar-like expanding ring, drifting fog bands, a diagonal light shaft, and a breathing glow. These were measured in the stylesheet; which exact effect plays at which status line was not recorded, so assign them sparingly and do not claim a frame-accurate choreography.
- A creature placeholder box, captioned for example "Reconstructed creature image placeholder", fades and drifts up into place, masked so its lower or side edge dissolves into the background. The mask direction changes at the medium breakpoint (see Responsive).
- The sequence ends on the creature record in §7. There is no loading percentage, no spinner with a brand mark, and no advertisement or interstitial.

## §7 Creature record and imagined dialogue

The record view presents one fictional creature as a museum label crossed with a faint transmission. It remains one viewport tall on desktop; on small screens its blocks stack and may extend, but no separate mobile page exists.

- A large creature placeholder image dominates one side or the background, captioned "Creature portrait placeholder", dimmed, masked into the void at its edge, very slowly drifting or breathing in scale. A smaller detail placeholder, captioned "Creature detail placeholder", may accompany it.
- The creature's invented name appears in large display serif, uppercase or title case, with an invented era and date line under it in tiny monospace, for example "FIRST MATS · about 540,000,000 years ago" with fictional numbers, and a one-line invented subtitle in italic serif, for example "A flat, ribbed dweller on a quiet mat of living film."
- A habitat line and a size line follow in small sans-serif or monospace, invented, for example a habitat such as "Shallow seafloor, microbial mats, low light" rewritten in fictional words, and a size such as "A few centimetres to about a metre across" with invented figures.
- Evidence notes appear as a short stack of quiet paragraphs or label-and-text rows, mist at reduced opacity, covering in invented words: body structure, feeding, senses, behaviour, and the world around it. Keep each note to one or two sentences. A note may admit uncertainty, for example "Whether it could break hard shells is uncertain; its limbs suggest softer prey." Uncertainty is part of the tone; never present invented notes as real science.
- Below or beside the notes, an imagined dialogue: two or three short questions in small serif or sans-serif, each followed by a first-person answer in italic serif at reduced opacity. Invented examples in the observed spirit: "What was your ocean like?" — "Boundless blue. Anything that moved was either food, or something to avoid." And: "Were you ever alone?" — "There were others, at a distance I did not often close." Answers are short, plain, and slightly estranged; they never use modern slang, never mention the visitor's technology by name, and never claim to be a real memory.
- Actions at the foot of the record are quiet text buttons: "ANOTHER TRACE" to return to the era index, "EXPLORE AGAIN" to restart, and "RETURN TO TIMELINE". Hover lightens them toward cyan over 300ms and any arrow shifts right over 500ms.

## §8 About view and closing line

The "WHY THIS EXISTS" header button opens an about view over the same dark background, with a slow drifting glow and a breathing bloom behind the text. In capture this view's lines faded in one after another with long staggered delays (see §8A).

- A tiny monospace eyebrow in pale blue at about 50 percent, tracking 0.4em, reads "WHAT THIS IS".
- Three stacked serif lines follow, each fading in separately: an invented statement in the observed structure, for example "We have met only a fraction" / "of the life that has existed" / "on this one world." A following smaller paragraph in sans-serif, mist at reduced opacity, explains in invented words that the span in which meeting was possible is a sliver smaller still.
- An explanation paragraph states, fictionally, that the archive draws on traces, body structure, and habitat, and uses reconstruction to imagine perception and voice as an interactive work. It must not name any real institution, technology brand, or research body.
- A clearly separated note headed "IMPORTANT NOTE" in tiny monospace carries three short lines in the observed structure, rewritten fictionally: "This is not the creature's own memory." / "It is a reconstruction built from traces." / "What remains unknown may include informed speculation." A further line adds that nothing uncertain is stated as fact.
- Three evidence tiers are listed with tiny monospace headings and one-line explanations, invented labels in the observed spirit: "SUPPORTED BY TRACES", "PLAUSIBLE INFERENCE", and "IMAGINED INTERPRETATION", each with a single quiet sentence under it.
- Near the bottom, a closing question in serif, fading in last, for example "How many lives will we lose before we meet them?" rewritten in fictional words of similar length, with a small pulsing monospace line beneath it at the bottom centre, for example "RETURN TO TIMELINE" or a quiet prompt to explore again. That bottom line pulses in opacity on the same cycle as the entry word.

## §8A Motion Table

Reconciliation order: rendered capture values first, then measured stylesheet values, then script literals, then impression. Where capture and stylesheet disagree, the capture value below wins and the disagreement is noted. Unobserved timing is written as not recorded; do not invent it.

| # | Trigger | Element | Effect | Duration | Delay | Easing | Iterations | Source |
|---|---------|---------|--------|----------|-------|--------|------------|--------|
| 1 | Load | Gate creature placeholder image | Scale breathes 1 to 1.045 and back | 18000ms | 0ms | ease-in-out | Infinite | Rendered capture, both viewports |
| 2 | Load | Gate bloom ellipse | Opacity 0.35 to 0.6, blur 60px to 70px and back | 9000ms | 0ms | ease-in-out | Infinite | Rendered capture |
| 3 | Load | Gate "ENTER" word | Opacity 0.5 to 1 and back | 2400ms | 0ms | ease-in-out | Infinite | Rendered capture |
| 4 | Click gate | Gate button text and text halo | Opacity fades out | 300ms | 0ms | ease-out | 1 | Rendered capture |
| 5 | Click gate | Gate image wrapper | Transform scale rises from 1, origin 50 percent / 45 percent | 2200ms | 200ms | cubic-bezier(0.62, 0, 0.45, 1) | 1 | Rendered capture and inline style |
| 6 | Click gate | Central light slit | Width, blur filter, and opacity bloom then fade | 1100ms | 900ms | ease-in-out | 1 | Rendered capture and inline style |
| 7 | Click gate | Horizontal light wash | Opacity rises and falls, screen-blended | 1100ms | 900ms | ease-in-out | 1 | Rendered capture and inline style |
| 8 | Click gate | Whole gate section | Opacity fades to 0, then gate is removed | 600ms | 1800ms | cubic-bezier(0.75, 0, 0.9, 0.35) | 1 | Rendered capture and inline style |
| 9 | Enter home | Home background layer | Opacity fades in | 1200ms | 0ms | cubic-bezier(0, 0, 0, 0.2, 1) | 1 | Rendered capture, desktop |
| 10 | Enter home | Home title block and bottom action | Opacity 0 to 1 | 1400ms | 0ms | cubic-bezier(0.19, 1, 0.22, 1) per keyframe | 1, fill both | Rendered capture, both viewports |
| 11 | Enter home | Fifteen timeline dots | Opacity 0.5 to 1 and back, all dots together | 3400ms | 0ms | ease-in-out per keyframe | Infinite | Rendered capture; overrides the 2400ms stylesheet pulse for these dots |
| 12 | Load | Sound toggle three bars | Opacity pulses, staggered by bar | 1600ms, 1900ms, 2200ms | 0ms, 150ms, 300ms | ease-in-out per keyframe | Infinite | Rendered capture, both viewports |
| 13 | Hover | Header buttons, language codes, quiet text actions | Colour lightens toward cyan or pale blue | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | 1 | Rendered capture |
| 14 | Hover | Bottom home action | Opacity about 0.6 to about 0.9 | 500ms | 0ms | Not recorded beyond the measured duration class | 1 | Measured stylesheet and script literal |
| 15 | Hover | Sound toggle label | Colour lightens toward pale blue | 500ms | 0ms | Not recorded beyond the measured duration class | 1 | Measured stylesheet and script literal |
| 16 | Open about | About eyebrow | Opacity 0 to 1 | 1400ms | 0ms | cubic-bezier(0.19, 1, 0.22, 1) per keyframe | 1, fill both | Rendered capture |
| 17 | Open about | About serif lines, first and second | Opacity 0 to 1, staggered | 1400ms | 300ms and 950ms | cubic-bezier(0.19, 1, 0.22, 1) per keyframe | 1, fill both | Rendered capture |
| 18 | Open about | About closing line | Opacity 0 to 1 | 1400ms | 1600ms | cubic-bezier(0.19, 1, 0.22, 1) per keyframe | 1, fill both | Rendered capture |
| 19 | Open about | About bottom centre line | Opacity 0.5 to 1 and back | 2400ms | 0ms | ease-in-out per keyframe | Infinite | Rendered capture |
| 20 | Open about | About background glow blob | Slow drift, translate 0 to about -1.2 percent / 1 percent and back | 110000ms | 0ms | ease-in-out per keyframe | Infinite | Rendered capture; overrides the 90000ms stylesheet drift |
| 21 | Open about | About bloom | Opacity 0.35 to 0.6, blur 60px to 70px and back | 9000ms | 0ms | ease-in-out | Infinite | Rendered capture |
| 22 | State change | Record and index blocks | Opacity 0 to 1 with translateY 14px to 0 | 1100ms | Not recorded | cubic-bezier(0.19, 1, 0.22, 1) | 1, fill both | Measured stylesheet only; not reached in capture |
| 23 | State change | Rising panels and labels | Opacity 0 to 1 with translateY 24px to 0 | 1300ms | Not recorded | cubic-bezier(0.19, 1, 0.22, 1) | 1, fill both | Measured stylesheet only |
| 24 | Reconstruction | Sweeping thin line | Translate -120 percent to 120 percent, opacity in and out | 1400ms | Not recorded | cubic-bezier(0.19, 1, 0.22, 1) | 1, fill both | Measured stylesheet only |
| 25 | Reconstruction | Ripple ring | Scale 0.3 to 1.6, opacity 0.55 to 0 | 1100ms | Not recorded | cubic-bezier(0.19, 1, 0.22, 1) | 1, fill both | Measured stylesheet only |
| 26 | Reconstruction | Signal flash | Opacity 0 to 1 at 12 percent to 0 | 1700ms | Not recorded | cubic-bezier(0.19, 1, 0.22, 1) | 1, fill both | Measured stylesheet only |
| 27 | Ambient | Sonar ring | Scale 0.5 to 1.6, opacity 0.22 to 0 | 5500ms | Not recorded | cubic-bezier(0.19, 1, 0.22, 1) | Infinite | Measured stylesheet only |
| 28 | Ambient | Flickering label | Opacity dips to 0.86 and 0.92 at set points | 6000ms | Not recorded | ease-in-out | Infinite | Measured stylesheet only |
| 29 | Ambient | Breathing headline glow | Text-shadow blur 18px to 26px and back | 5500ms | Not recorded | ease-in-out | Infinite | Measured stylesheet only |
| 30 | Ambient | Glowing keyword in dialogue | Text-shadow and opacity 0.92 to 1 and back | 4600ms | Not recorded | ease-in-out | Infinite | Measured stylesheet only |
| 31 | Ambient | Fog band | Translate -4 percent to 4 percent, scaleX 1 to 1.06, blurred 40px | 26000ms | Not recorded | ease-in-out | Infinite | Measured stylesheet only |
| 32 | Ambient | Diagonal light shaft | Opacity 0.5 to 0.8, slight translate, rotated 8 degrees | 14000ms | Not recorded | ease-in-out | Infinite | Measured stylesheet only |
| 33 | Ambient | Stage image | Scale 1 to 1.015 and back | 8000ms | Not recorded | ease-in-out | Infinite | Measured stylesheet only |
| 34 | Ambient | Faint presence layer | Opacity 0.04 to 0.09 and back | 7000ms | Not recorded | ease-in-out | Infinite | Measured stylesheet only |
| 35 | Ambient | Trace point | Mostly dim, brief brighten and scale to 1.9 near 92 percent | 7500ms | Not recorded | ease-in-out | Infinite | Measured stylesheet only |
| 36 | Ambient | Key light | Opacity 0.7 to 1 and back | 6000ms | Not recorded | ease-in-out | Infinite | Measured stylesheet only |
| 37 | Hover | Era and record arrows | TranslateX shifts right by about 4px | 500ms | 0ms | Not recorded beyond the measured duration class | 1 | Script literal |
| 38 | Hover | Creature placeholder in index or record | Scale to about 1.035 | 1400ms | 0ms | ease-out | 1 | Script literal; not reached in capture |
| 39 | Any | Particle canvas motion, status-line dwell times, language-swap text timing, wordmark return timing, dialogue typing or reveal timing | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded | Unobserved; do not invent |

Notes on reconciliation: the stylesheet pulse is 2400ms, and that value is correct for the entry word and the about bottom line, but the fifteen timeline dots rendered at 3400ms and the sound bars rendered at 1600, 1900, and 2200ms with 0, 150, and 300ms delays, so those rendered values are used for those elements. The stylesheet slow drift is 90000ms, but the rendered about glow ran at 110000ms, so 110000ms is used there. Rows 22–38 are measured in the homepage stylesheets or script literals but were not reached during capture, because capture entered the gate, viewed home, and opened the about view; they are included so the reconstruction and record states have measured motion, and they must not be described as capture-observed.

## Responsive

- Measured breakpoints are 640px, 768px, 1024px, 1280px, and 1536px. The design is fluid between them; there is no separate mobile site and no hamburger menu at any width.
- Gate headline: 17px with 0.2em tracking below 640px, 24px with 0.28em tracking from 640px, 30px from 768px. The entry word is 11px below 640px and 12px from 640px, always 0.5em tracking. The light slit, bloom, and halo keep their centre point at 50 percent / 45 percent at every width, shrinking with viewport units and their pixel caps.
- Header: the same left wordmark and right cluster at every width, compressed on mobile. In capture the header control centre line sat near 39.5px from the top at 1440 by 900 and near 28.25px at 390 by 844, and the right cluster moved from about x=1256 to about x=272. Labels do not wrap; the why button and language codes stay on one line.
- Home: title block stays centred with side padding; the fifteen dots stay in one row and simply sit closer together on narrow screens; the bottom action stays centred, full width up to about 28rem, about 2rem from the bottom. Page height equalled viewport height at both 1440 by 900 and 390 by 844 in capture, so the home view must not scroll at either size.
- Creature imagery mask: below 768px the placeholder fades out toward its bottom edge; from 768px it fades in from its left edge instead. Keep that directional change.
- Era index and record: multi-column arrangements on wide screens stack into a single column on narrow screens, with the creature placeholder first, then name, era line, notes, and dialogue. Exact column counts per breakpoint were not recorded; choose a sparse stack that preserves reading order and do not invent a dense grid.
- Sound toggle stays fixed bottom-right at every width, about 1.5rem from each edge, and must not overlap the bottom home action on narrow screens; if space is tight, the action narrows before the toggle moves.

## What does not exist

- No consent dialog, privacy pop-up, or tracking notice of any kind.
- No scrolling landing page, hero call-to-action pair, feature grid, testimonial carousel, logo strip, pricing table, FAQ accordion, blog list, or footer sitemap.
- No shop, product cards, prices, cart, checkout, account, login, sign-up form, newsletter field, search box, filter bar, or map.
- No named or downloadable fonts, and no hex colours beyond the seven in §1.
- No real photographs, hotlinked images, embedded video, or audio files. Imagery is labelled placeholder boxes; sound is a visual toggle only.

## Build

Build a single self-contained page with five states — gate, home, era index, reconstruction, creature record, and about — switched in place without navigation, under one persistent header and sound toggle. Use semantic landmarks: a header for the fixed bar, a main region whose content swaps by state, buttons for every action, and aria-hidden on grain, bloom, fog, shafts, vignettes, and the particle layer. The gate is one full-screen button with a clear accessible label; after entry it is removed from the tab order and from the accessibility tree. Keep focus visible with a cyan hairline ring, and move focus to the new state's heading or first action on each state change. Colour comes only from the seven measured values in §1, with opacity for tints; type uses generic serif, sans-serif, and monospace stacks described by character, with no font downloads and no named typefaces in code. Imagery is labelled placeholder boxes with captions, masked at the edge as specified. Motion follows §8A exactly: rendered values where capture exists, measured stylesheet values for the unreached states, and nothing invented where timing is marked not recorded. The layout is one viewport tall for gate, home, and about at both desktop and mobile sizes, with the measured breakpoints at 640, 768, 1024, 1280, and 1536 pixels. Any contact address uses `.example` only. No external requests, no analytics, no consent tooling, and no audio files are included.

## Verify

- Load at 1440 by 900 and at 390 by 844: only the gate and the sound toggle are visible, the page does not scroll, the headline and pulsing entry word are centred over the light slit, and no pop-up appears.
- Activate the gate by pointer and by keyboard: text fades in 300ms, the image scales over 2200ms after a 200ms delay, the slit and wash bloom over 1100ms after a 900ms delay, and the gate fades over 600ms after an 1800ms delay, then is gone and unreachable by tab.
- On home: header wordmark left, why button and language codes right, fifteen cyan dots pulsing together on a 3400ms cycle, bottom action at about 60 percent opacity rising on hover, sound bars pulsing at 1600, 1900, and 2200ms with staggered delays, and no scrolling.
- Hover every header and text action: colour changes over 300ms, arrows shift over 500ms, and nothing jumps, wraps, or gains a background.
- Open the era index: eight invented eras, fifteen invented creatures, word-only trace states, no percentages, no search or filter controls.
- Start a reconstruction: status and detection labels appear in sequence with measured sweep, ripple, flash, fog, or shaft effects, and no invented per-line timing is claimed in code comments or copy.
- Open a record: placeholder imagery with captions, invented name, era, habitat, size, evidence notes admitting uncertainty, a word-only sound note, two or three imagined question-and-answer pairs, and quiet return actions. No real species or era name appears anywhere; search the built page text to confirm.
- Open about: eyebrow, three serif lines fading in at 0, 300, and 950ms delays over 1400ms each, closing line at a 1600ms delay, bottom line pulsing at 2400ms, glow drifting at 110000ms, and the three evidence tiers present.
- Search the build output: exactly the seven hex values from §1 appear, no named font appears, every email or link uses `.example`, and no image address points at a real host.
- Resize through 640, 768, 1024, 1280, and 1536 pixels: gate type steps at 640 and 768, the creature mask changes direction at 768, the header never wraps, and the sound toggle never overlaps the bottom action.
