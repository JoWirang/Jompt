---
title: Pale Thread Archive
sourceUrl: https://veylnacre.com
siteType: Other
author: tole
tags: material archive, scroll story, specimen register, editorial, interactive
---

# Pale Thread Archive

## Role

You are a front-end developer and interaction designer rebuilding a single-page, scroll-driven material archive as a faithful structural replica. The fictional subject is the Pale Thread Archive: a decades-long research programme built around an imagined colony of pearl-white spiders whose abandoned silk is gathered, aligned, and reformed into garments, objects, and eventually a robotic spinner. Every name, person, specimen, date, and line of copy in this specification is invented for the replica; treat the text below as the content to typeset, not as a summary to paraphrase further.

## Goal

Produce one long, quiet, museum-grade page that reads like a specimen file crossed with an editorial feature. The visitor scrolls through an opening sequence, a laboratory of rotatable glass specimens, an origin story, a weaving study, a 25-row colony register, two founder portraits, a shape-shifting swarm of objects, a fragrance film, a year-by-year material timeline, a silk-recovery vignette, a thermal-observation interlude, six imagined press cards, a nature-versus-technology chapter, a robotic-spider chapter with a scroll-driven canvas, a correspondence/contact record, and a closing scroll sequence that resolves into the archive mark. The mood is restrained, archival, and slightly uncanny: near-black ink on white paper, hairline rules, tiny mono labels, and large calm imagery.

## Rules

- Build a single page; in-page anchor navigation only, plus one external studio link rendered as a labelled placeholder link to a `.example` address.
- No commerce: no prices, no cart, no checkout, no product purchase controls anywhere.
- No forms and no text inputs. The contact chapter is a printed record, not a form.
- No cookie or consent banner of any kind.
- Media are labelled placeholder boxes (image, film, canvas sequence) with descriptive captions inside the box; do not hotlink real photography or video.
- Keep the palette to the measured values in §1; do not introduce accent colours.
- Respect `prefers-reduced-motion`: sequences settle on a representative still frame, reveals appear without travel, and smooth scrolling is disabled.
- Every interactive control must be keyboard reachable with a visible focus state; rotatable specimens support arrow keys and a reset.
- Do not invent motion timings beyond the Motion Table (§8A); anything marked "not recorded" is implemented as a gentle, un-timed reveal or left static.

# Replica Specification

## §1 Palette and type

Measured palette (homepage styles only, most frequent first; use no others):

- Paper white `#fff` — dominant page background and text on dark chapters.
- True black `#000` — dark chapter backgrounds, film frames, swarm stage.
- Ink `#080808` — primary text colour on paper.
- Near-black `#111` — secondary dark surfaces and deep shadow areas.
- Mid grey `#626262` — secondary labels and captions on paper.
- Soft grey `#777` — tertiary annotations, register metadata.
- Hairline grey `#aaa` — rules, ticks, and divider lines.

One deep blue appears rarely in the measured styles; treat it as a sparing specimen-label tint inside imagery placeholders only, never as a UI accent, and do not add further hues. Translucent white text at roughly two-thirds opacity is used for captions over dark imagery.

Type is a two-voice system. Voice one is a monospace grotesque used for almost everything: wordmark, navigation, labels, register rows, buttons, and most headings — uppercase, small (8–12 px for labels), with wide letter-spacing on eyebrow lines (roughly 1–8 px depending on size) and tight leading (12–16 px on label stacks). Voice two is a classical old-style serif reserved for editorial moments: the origin-story paragraphs, press-card headlines, and pull quotes, set larger (roughly 17–30 px, fluid with viewport width) with relaxed leading. A third handwritten script voice appears only as marginal annotation in the contact record, like a note penned in the file margin. Display headings are mono, uppercase, and modest in size (roughly 20–40 px) rather than billboard-scale; the drama comes from whitespace and imagery, not giant type. Corners are essentially square: border radius is 0 almost everywhere, with 2 px on small chips and a full pill only on one circular control. Layout gaps cluster at 8, 12, 16, and 24 px; several chapters are exactly one viewport tall (100svh) and pinned while their sequence plays.

## §2 Fixed header and index navigation

A fixed header spans the top: left, the wordmark in two mono parts — a widely letter-spaced short name and a specimen suffix in the form "/ THREAD." — linking back to the top of the page. Right, an "INDEX" toggle button. The navigation itself is a row (collapsing behind the toggle on narrow screens) of six uppercase mono links — Laboratory, Research, Objects, People, Spinner / 001, Contact — followed by a hairline rule and one external link labelled with a studio name and a north-east arrow glyph. The header inverts between dark-on-paper and white-on-black depending on the chapter beneath it, cross-fading rather than snapping (see §8A). During the opening loading state the header is completely hidden and only appears once the opening sequence is ready. Nav labels reveal letter by letter on first appearance. Anchor jumps use eased smooth scrolling; a floating circular "continue to next scene" advance button sits at the lower corner and steps the reader chapter by chapter.

## §3 Opening loader and hero

The page opens on a full-viewport loading state: the wordmark large and centred, a mono "LOADING…" line, and — only if loading stalls — a retry button. Behind it, the hero assembles: an eyebrow stack reading "THREAD RESEARCH PROGRAMME / EST. 1998", "ORIGIN / LOCAL COLONY", "RAW SILK → ADAPTIVE SURFACE", and "COLLECTION / OBSERVATION / RECOVERY", a specimen image placeholder (a pale spider on a silk-lined burrow), the warning line "PLEASE DO NOT DISTURB THE SPECIMEN.", and a footer strip repeating "COLLECTION / OBSERVATION / RECOVERY — MATERIAL ARCHIVE / EST. 1998 — 2026". Two short manifesto lines anchor the hero: "Soft under pressure." and "Strong by structure." The hero is a scroll sequence: as the reader begins scrolling, a canvas frame sequence (placeholder: a labelled sequence box) plays the spider drawing thread across the frame while the eyebrow stack and manifesto lines trade places. Scroll restoration is manual — a reload always returns to the opening, never mid-story.

## §4 Origin scroll sequence

Immediately after the hero, a pinned scroll sequence tells the founding story in chapters. A year marker ("2022" in the fictional chronology of the replica's present-day frame, with the founding dated 1998) and the line "The first thread was found on a doorframe. It outlasted the frame." open the chapter. Serif paragraphs follow, revealed as the sequence advances: two researchers — a biologist and a materials researcher — arrive at an abandoned house above black sand, find a pale spider's membrane stretched in a broken doorway, name the spider, and stay. A pull quote in serif italic: "We thought we had found a new material. Then we realised we had met its maker." The chapter closes with the programme's agreement — make room for the spiders, work with what they leave — describing quiet habitats, removable weaving frames, scheduled feeding, and silk gathered only after a web is abandoned, ending on the image of a house that does not explain itself from the outside. Imagery placeholders: the doorway membrane, the house on black sand, a cocoon suspended on a single thread, a pale flower petal being woven over.

## §5 Laboratory specimens

A dark chapter presenting three glass specimens as rotatable objects: a glass habitat with a spider, a glass incubation dome, and a silk sample tube. Each is a labelled placeholder stage the visitor can drag horizontally to rotate, nudge with arrow keys when focused, and double-click (or press Escape) to reset; each carries an accessible label describing exactly that. Small mono captions name the specimen and its state. Nearby film placeholders show gloved hands stretching a fine membrane and researchers gathering silk from a circular weaving frame onto a metal spool; films are muted, looping, and start only when scrolled into view. A separate interactive silk sculpture placeholder invites the same drag-to-rotate treatment.

## §6 Weaving research

A light chapter pairing a large weaving-study film placeholder with a short mono essay: how abandoned webs are collected, fibres aligned, layered, and reformed into surfaces that respond to everyday life — a seat that yields, a garment that moves, a membrane that returns to the cycle. Layout is an asymmetric editorial grid: film occupying roughly two-thirds width, text column offset, hairline rules and figure numbers ("FIG. 01" style) marking each element. A still placeholder of a suspended silk structure in a blue-lit installation accompanies the text.

## §7 Colony register

The archival centrepiece: a 25-row specimen register under the heading "01 / FIELD NOTES", a widely letter-spaced title "C O L O N Y   R E G I S T E R", and the line "BEFORE THE MATERIAL, A MAKER." An introductory paragraph explains that every resident has a name, a habitat, and a preferred way of weaving; hatch dates are recorded, only abandoned webs are collected, feeding is scheduled, rest is uninterrupted, and production targets are not their concern. The register is a five-column table — Specimen / Name, Hatched / First Recorded, Thread / Speciality, Habitat / Status, Programme — with bracketed mono column headers, hairline row rules, and rows such as "001 / MOTHER — 14.05.1998 / FIRST RECORDED — PRIMARY SILK MATRIX — HABITAT M / RESTING — ORIGIN", continuing through invented residents (Alba, Mica, Ravel, Opal, Loom, Silt, Vela, Fold, Echo, Ivory, Tess, Hush, Purl, Fern, Wisp, Arc, Pearl, Nod, Still, Knot, Dune, Lilt) to "025 / NOVA — first sample pending — NURSERY / EXPLORING — OBSERVATION". One row is the joke that proves the archive's humanity: a resident recorded as off-site in a distant city on an extended field trip, programme "RECOVERY". Rows reveal in a gentle stagger on scroll; on narrow screens the table compresses to stacked label/value pairs rather than horizontal scrolling. The register is announced to assistive technology as a 25-specimen list.

## §8 Founders

Two portrait placeholders side by side, each with a mono caption block: "CO-FOUNDER / COLONY BIOLOGY" above one name, "CO-FOUNDER / MATERIAL RESEARCH" above the other; invent both names. Portraits are calm, laboratory-coated, and large; beneath or beside them, wider scene placeholders show each founder inside the silk architecture (beneath a vaulted membrane structure; before a blue-lit suspended installation). Names reveal with a letter-wave treatment (see §8A). No biographies, no social links — the captions are the whole text.

## §9 Living-object swarm and fragrance film

A black stage where hundreds of small spider silhouettes (placeholder: a labelled particle-field box) gather into the silhouette of a chosen object. Six thumbnail choice buttons — Fragrance 008, Membrane 001, Bag 002, Shoe 003, Chair 004, Eyewear 005 — switch the formation, with pressed-state semantics and a "next object" advance; the active object's name and number display in mono beside the stage, under the lines "SMALL BEGINNINGS. RADICAL FORMS." and "A FORM TO CARRY — a soft structure, held in the hand". The chapter flows into a full-bleed fragrance film placeholder: a white spider pulling a perfume bottle toward itself on silk threads, captioned as specimen 008. Object transitions are cross-fades/particle regroupings; exact regroup timing is not recorded (see §8A).

## §10 Material archive timeline

A year-by-year object archive, 1998–2026 in the fictional chronology (seven stops: 1998, 2004, 2008, 2012, 2015, 2018, 2026). Each stop pairs a film placeholder with a title and one-line description — a form to carry (bag), a trace of presence, a second skin (garment), a lighter step (shoe), a different way of seeing (eyewear), an extension of touch (glove), a place to belong (chair). Two synchronised controls drive it: a row of thumbnail buttons and a year timeline; selecting either cross-fades the stage film and updates the "current material study" caption, with current-year semantics on the timeline. The stage is large and centred; thumbnails are small and quiet.

## §11 Silk recovery vignette

A short narrative interlude, "RECOGNISE THIS SILK? Found on a rooftop. Traced to our courier." Told in three numbered beats — "01 / THE SHORTCUT" (a courier tested a silk suit; the suit returned, kilometres of thread didn't; a meeting was called), "02 / NOTHING WASTED" (collection by night, cleaning, re-spinning), closing on "NO THREAD LEFT BEHIND." and the programme footer strip. This chapter explains the off-site register row and is typeset like a field report: mono, numbered, generous leading, one rooftop placeholder image.

## §12 Thermal observation

A dark interlude styled as a thermal monitor: a placeholder viewport with a scanning/observation treatment, mono readouts, and an invitation to enter the monitor. Keep it abstract — labelled placeholder, tick marks, crosshair markers — with no invented data values beyond generic axis labels. It acts as a palate cleanser between the recovery story and the press chapter.

## §13 Imagined press cards

Six expandable editorial cards under "IMAGINED EDITORIAL COVERAGE", each a button that expands in place to reveal a short serif essay. Card fronts carry a number and desk ("01 / MATERIAL CULTURE"), a two-line serif headline ("A new language for living materials."), and an invented publication name in the footer with "CONCEPT STORY / 01". The six desks: Material Culture, Future Objects, Material Science, Body & Identity, Spatial Systems, Design Research; headlines in the spirit of "Small beginnings. Radical forms.", "What comes after synthetic?", "A second skin, still becoming.", "Held by almost nothing.", "Nature leaves the blueprint." Essays are two to three sentences each, written as if a design magazine were covering the archive. Expansion animates height/opacity (timing in §8A); only the pressed state and expanded text change — no navigation. A closing strip reads "OUTSIDE VOICES / SPECULATIVE MATERIAL ARCHIVE / A MATERIAL WITH A LIFE OF ITS OWN".

## §14 Nature × technology

A chapter arguing the archive's method from the living world, in three movements. "THE LIVING SOURCE" — the colony, locally found and individually cared for; the process (observe, collect abandoned silk, align fibres, explore forms); the principle (make room for the maker, keep the material in circulation). "SOFT BY STRUCTURE" — a chair that yields, a membrane that moves, with a field-report essay about care coming before collection. "LEARNING FROM LEAVES" — veins carry, fibres connect; a branching line becomes a seam; touch gently, look closer. Film placeholders (botanical imprint, branch silk, water rings, forest canopy) play muted and looping as they enter the viewport, interleaved with stills of a red collar holding its volume and a membrane catching light. Closing line: "SMALL THREAD. RADICAL POSSIBILITIES."

## §15 Robotic spinner

The technological climax: "ASSEMBLING / INSTINCT, ENGINEERED." A scroll-driven canvas placeholder shows a mechanical spider assembling and transforming into the archive mark as the reader scrolls; the canvas is labelled for assistive technology as an animated mechanical spider whose view changes with scroll. Three text beats accompany it: the first robotic spinner turning instinct into a programmable process; "EVERY THREAD, DEFINED." — controlled weaving setting tension, density, and path; "THE FIRST OF ITS KIND." — a modular body, replaceable parts, programmable movement. It resolves on "INSTINCT TAKES FORM." with a floor/laboratory caption and the model number "SPINNER / 001". A vertical letter column (single letters stacked, spelling the chapter initials) runs down one edge as a wayfinding ornament linking back to chapters.

## §16 Correspondence record and finale

The contact chapter is a printed file card, not a form: heading "CORRESPONDENCE / RESEARCH OFFICE", then ruled label/value rows — Project: an independent design concept. Laboratory: the archive name. Studio: a placeholder `.example` link. Tools: a placeholder `.example` link. Status: open for conversation. Channels: 02. A serif line, "Every new form begins with a conversation.", a handwritten marginal annotation, and a stamp-like seal ("EST. 1998 / CONTACT FILE 006") complete the card; rules draw themselves in sequence and the stamp lands with a slight settle (see §8A). After the record, a final pinned scroll sequence (the prologue in reverse) plays the spider retreating into its burrow as the wordmark reassembles, ending on the programme footer strip and the year. The page loops conceptually: the advance button at the end returns the reader to the opening.

## §8A Motion Table

Evidence order applied: rendered capture first, then measured stylesheet values, then script literals; anything else is "not recorded" and must not be given an invented duration. Loader, spinner, and skeleton artefacts are excluded from genuine motion.

| # | Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---------|---------|--------|----------|--------|----------|
| 1 | Page load | Header/nav labels | Letter-by-letter wave reveal, staggered per letter | 700 ms per letter | ease-out | Measured stylesheet keyframes |
| 2 | Chapter change under header | Header theme | Colour/background cross-fade dark ↔ light | 500 ms | ease | Measured stylesheet transition |
| 3 | Scroll into view | Section text blocks | Opacity fade-in | 450–600 ms | ease | Measured stylesheet transitions |
| 4 | Scroll into view | Register rows / list items | Fade with slight rise, staggered | 850 ms | cubic-bezier(.22,1,.36,1) | Script literal (WAAPI) |
| 5 | Media enters viewport | Film placeholders | Opacity fade from dim to full | 550 ms | ease-out | Script literal (WAAPI) |
| 6 | Hover | Links, thumbnails, choices | Colour/background shift | 200–320 ms | ease | Measured stylesheet transitions |
| 7 | Hover/focus | Cards and choice buttons | Transform nudge/scale | 250–480 ms | ease / cubic-bezier(.2,.6,.35,1) | Measured stylesheet transitions |
| 8 | Press-card toggle | Press card body | Expand/collapse with fade | 450 ms | ease | Measured stylesheet transition |
| 9 | Scroll into view | Contact record rules | Hairlines draw left-to-right, staggered by row order | 850 ms, 110 ms stagger step | cubic-bezier(.22,1,.36,1) | Measured stylesheet keyframes |
| 10 | Scroll into view | Contact stamp/seal | Stamp settle (scale/opacity) | 800 ms after 500 ms delay | ease | Measured stylesheet keyframes |
| 11 | Scroll into view | Handwritten annotation | Handwriting draw-on | 900 ms default | cubic-bezier(.42,.02,.44,1) | Measured stylesheet keyframes |
| 12 | Anchor navigation | Page scroll | Eased smooth scroll to chapter | 1100–1250 ms | not recorded | Script literal |
| 13 | Continuous | Smooth-scroll (inertia) | Lerp-based scroll smoothing | not recorded (lerp factor 0.075) | — | Script literal |
| 14 | Scroll (pinned) | Hero / origin / finale canvas sequences | Frame sequence scrubbed by scroll position | not recorded | — | Observed structure; no timing literal |
| 15 | Scroll (pinned) | Robotic spinner canvas | Assembly/transformation scrubbed by scroll | not recorded | — | Observed structure; no timing literal |
| 16 | Drag / arrow keys | Glass specimens, silk sculpture | Rotation follows pointer/keys; reset on double-click/Escape | not recorded | — | Observed structure |
| 17 | Choice button | Swarm formation | Particles regroup into selected object silhouette | not recorded | — | Observed structure |
| 18 | Timeline/thumbnail select | Material archive stage | Film cross-fade between studies | not recorded | — | Observed structure |
| 19 | Ambient | Looping films (membrane, weaving, nature) | Muted loop playback in viewport | not recorded | — | Observed structure |

Rendered-motion note: desktop capture (1440×900) recorded 679 genuine started animations/transitions (278 letter-wave keyframe animations at 700 ms; colour/background transitions mostly 220–240 ms; transform transitions up to 480 ms; 46 script-driven fades at 550 ms; opacity transitions at 350–450 ms), with no loader/spinner artefacts in the genuine count. The mobile capture pass did not complete, so mobile motion is inferred from the measured breakpoints and stylesheet values above rather than rendered evidence; timings marked "not recorded" remain un-timed by design.

## Responsive

Two measured breakpoints dominate: 1100 px (tablet) and 700 px (mobile), with minor adjustments at 900, 850, 760, and 600 px. At or below 1100 px, multi-column editorial grids collapse toward single columns, the register keeps five columns but tightens, and portrait pairs stack. At or below 700 px, a 12 px page gutter applies, the navigation hides behind the INDEX toggle, headings shrink via fluid clamp sizing, the register becomes stacked label/value rows, swarm thumbnails wrap, and pinned sequences use portrait-format placeholder frames. A short-viewport rule (max-width 700 px and max-height 620 px) further compacts the hero. Tablet behaviour between 701–1100 px is breakpoint-inferred from the measured styles rather than separately observed; state it as such in build notes. Touch targets for choice/thumbnail buttons are at least 44 px tall on mobile. Reduced-motion preferences disable the letter wave, rule drawing, stamp, and smooth scrolling at every width.

## What does not exist

- No shop, prices, cart, checkout, or buy buttons — objects are studies, not products for sale.
- No contact form, newsletter signup, account, or login.
- No blog index, article pages, or secondary routes; one page only.
- No social feed embeds, share buttons, comments, or follower counts.
- No cookie/consent banner, pop-up, modal, or chat widget.
- No search field.
- No footer sitemap; the page ends with the finale sequence and programme strip.
- No bright brand colour, gradients-as-decoration, drop shadows as styling, or rounded card UI.

## Build

Build as a single static page (semantic HTML, CSS, vanilla JS) with placeholder media boxes labelled by content (e.g. "[Film placeholder: gloved hands stretching a silk membrane]"). Structure: fixed header; hero loader/sequence; origin sequence; laboratory; weaving; register; founders; swarm + fragrance; material timeline; recovery; thermal; press cards; nature; robotic spinner; correspondence record; finale sequence; floating advance button. Implement scroll sequences as pinned sections whose placeholder frame/caption state is driven by scroll progress; implement the swarm as a labelled particle-field placeholder that cross-fades between six silhouettes; implement rotatable specimens as drag/keyboard stages with reset. Use IntersectionObserver-style viewport triggers for reveals and film playback, WAAPI or CSS transitions for the timed motions in §8A, and anchor smooth scrolling with the recorded durations. All links are in-page anchors except two `.example` placeholder links in the header/contact record; contact email, if shown, uses a `.example` address. Keep total imagery as placeholders — no external assets required to verify the build.

## Verify

- Header hidden during loading, appears after; theme inverts per chapter with a 500 ms cross-fade; INDEX toggle works at ≤700 px.
- Reload returns to the opening (manual scroll restoration).
- Register shows 25 rows, five columns on desktop, stacked pairs on mobile, announced as a 25-specimen list.
- Six swarm choices and seven timeline stops switch stage content with correct pressed/current semantics.
- Six press cards expand/collapse in place; no navigation occurs.
- Rotatable specimens respond to drag, arrow keys, double-click/Escape reset.
- Contact chapter contains no form controls; stamp and rule-draw play once on entry.
- Palette contains only the §1 measured values; type is mono + serif + one handwritten annotation; corners square.
- Reduced-motion: no letter wave, no smooth scroll, sequences rest on still frames.
- No prices, cart, forms, banner, or real brand/person/publication names anywhere in the build.
