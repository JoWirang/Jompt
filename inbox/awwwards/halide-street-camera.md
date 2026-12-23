---
title: Halide Street Camera
sourceUrl: https://m-mode.cam
siteType: Landing Page
author: tole
tags: camera, photography, dark, monospace, product
---
# Halide Street Camera

## Role

You are a front-end developer rebuilding a single-page product landing site for a fictional phone camera app. Build it as one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for scroll-triggered reveals, a pinned walkthrough, and a shutter interaction. No frameworks, no external fonts, no external images: every photograph, phone screen, diagram, and texture is a labelled placeholder box drawn with CSS gradients, borders, and text.

## Goal

Recreate the feeling of a technical field manual crossed with a film-camera dossier: near-black background, off-white monospace type, hairline rules everywhere, tiny uppercase micro-labels, one hot orange accent, enormous uppercase headlines, a phone-shaped viewfinder mockup that stays present while copy scrolls past it, numbered sections, and dense implementation-note cards. The page sells one idea in several passes — the film look is visible before the shutter fires, and the untouched original file is kept afterwards — then closes with a second download call to action and a sparse footer.

## Rules

- Fictionalise everything: the brand is "HALIDE", the app is a street-photography camera for a phone, all copy below is invented for this build, and no real brand, product, person, place, or store name appears anywhere.
- Links are inert placeholders pointing at fragment identifiers or at addresses ending in `.example` (for example `https://halide.example/guide`); never link to a real store or repository.
- Media are labelled placeholder boxes: a bordered rectangle with a small uppercase caption such as `[ PHOTO PLACEHOLDER — NIGHT CROSSING ]`. Do not hotlink or generate imagery.
- No cookie banner, no consent dialog, no newsletter modal, no chat widget, no pop-up of any kind.
- Colour values come only from the measured palette in §1. Do not introduce additional hex colours; derive tints with opacity on those values.
- Type is a generic monospace stack for almost everything, with one heavy condensed-feeling sans treatment reserved for the giant hero statement. Do not name or load any proprietary typeface.
- Motion timings come only from the §8A Motion Table. Anything marked "not recorded" must be implemented without a specific invented duration claim — either leave it static or use a plain, unremarkable transition and do not document a number for it.
- Respect `prefers-reduced-motion`: under it, all intro, scroll, and loop animations are removed and every element rests in its final visible state.
- Keep the page fully readable with JavaScript disabled: the phone frame, all copy, and all eight walkthrough steps must be present and visible without script.

# Replica Specification

## §1 Palette and type

Measured palette — use exactly these seven values and no others:

- Page background, warm near-black: `#101110`
- Primary ink, warm off-white: `#f3f3ef`
- Muted ink for secondary copy and micro-labels: `#aaa9a5`
- Hairline rule colour: `#393937`
- Accent orange for the download button, the opening band, and hover states: `#ff6b25`
- Raised panel / dossier card ground, cool near-black: `#151517`
- Hot orange-red reserved for the download button's hover glow and small warning-like highlights: `#ff2f00`

The page is dark in both colour schemes; there is no light theme. A very faint fixed grain overlay sits above the whole viewport at roughly five percent opacity, pointer-events disabled, so the black never reads as flat digital black. Panels are separated by one-pixel hairlines rather than shadows; the only strong shadow in the design belongs to the phone mockup, which floats with a soft, wide, low-contrast drop shadow and a thin light edge so it reads as glass and metal against the black.

Typography is monospace-led and technical. Body copy is small — around fourteen pixels with a generous line-height near 1.65 — in the off-white ink, with muted passages dropping to the grey. Micro-labels are much smaller, roughly nine to ten pixels, uppercase, letterspaced, and often paired with index numbers such as `001 / CAMERA SYSTEM` or `FIG. 01`. Section headings are uppercase, regular weight, fluidly sized between roughly thirty and sixty-four pixels. The single exception is the hero statement, set in a heavy grotesque sans, uppercase, tightly tracked, at a fluid size that can reach well over one hundred pixels on wide screens, breaking across three lines. The giant wordmark near the top of the hero is monospace, bold, uppercase, sized as a fraction of viewport width so the six characters nearly span the content column edge to edge. Small vertical and horizontal micrographics in a second script appear as decorative texture in the hero margins; render them as short placeholder glyph strings in a serif stack, muted, aria-hidden, never as meaningful copy. Numbers, exposure readouts, and code-like pipeline strings are always monospace and tabular-feeling, reinforcing the instrument-panel character.

Layout rhythm: a wide side padding that grows with viewport width (roughly twenty pixels on phones to sixty-four on large desktops), a four-column hairline grid ghosted behind the hero, and long vertical sections divided by full-width hairlines with a small numbered label sitting on the rule. Content never sits in a narrow centred column; it uses the full padded width, with copy blocks occupying one or two of the four ghost columns.

## §2 Header and hero

The page opens with a tall header band, roughly one hundred to one hundred twelve pixels high, divided from the hero by a hairline. On the left, a compact identity block: the word `HALIDE` in bold uppercase, beside or above two stacked micro-lines reading `THE STREET CAMERA FOR YOUR PHONE` and a short decorative second-script line. On the right, a store group aligned to the end: a small muted micro-label `NO SUBSCRIPTIONS` above a pill-shaped orange download button labelled `GET THE APP`, bold, uppercase, letterspaced, dark text on the orange ground, minimum height around forty-four pixels. The button's hover state keeps the orange ground and adds a hot orange-red glow ring.

Below the header, the hero is a full-viewport composition over the ghost four-column grid. An index row of micro-labels runs across the top: `001 / CAMERA SYSTEM` on the left, `PHONE / HALIDE` in the middle, `RAW → LOOK → PHOTO` on the right. The giant statement `FULL MANUAL STILLS CAMERA.` sits in the upper area in the heavy sans, three lines, off-white, with the phone mockup overlapping the composition's centre column. To the right of the statement, an intro side block carries a small figure caption (`FIG. 01 — STREET SNAP`), a two-line serif-flavoured decorative micrographic, the sentence "Your colour recipe, the halation, the bloom and the grain. Live in the viewfinder." and the short closer "Shoot RAW. Develop film." A second download pill may repeat inside this side block on narrower layouts.

Across the hero, below the statement, runs a full-width orange opening band, roughly fifty-four pixels tall, dark text on orange, divided into four cells by thin dark dividers: a large bold index numeral, a pipeline label such as `001 / LIVE VIEW`, a scrolling-formula cell containing a code-like string describing the image pipeline (white-balance shift, mirror, bloom, halation, grain, colour-recipe grade, blend, render — written as invented pseudo-code, duplicated so it can loop), and a short instruction cell. The band has the same faint grain overlay multiplied into it. Under the band, the enormous monospace wordmark `HALIDE` spans the content width, its two halves able to drift apart slightly as the hero scrolls away (see §8A). A bottom rule row closes the hero: `FRAME FOR THE LOOK.` on the left and `SCROLL TO EXPLORE ↓` on the right, the latter a fragment link into the next section, muted, turning orange on hover.

The phone mockup deserves its own paragraph because it recurs. It is a tall rounded-rectangle frame, corner radius roughly fifteen percent of its width, thin light border, subtle diagonal glass gradient, inner highlight, and a screen filled by a labelled photo placeholder. Inside the screen, a viewfinder HUD is drawn with micro-labels: focal length and shutter speed top-left, sensitivity and exposure compensation top-right, white-balance readout, halation/bloom/grain values along the bottom, and a small circular shutter button centred near the bottom edge. The frame is decorative; the shutter button is the one interactive element, described in §8A.

## §3 Street introduction — the pinned viewfinder

The second section is a tall scroll sequence. A phone mockup pins in the centre column while copy scrolls beside it, and the screen's photo placeholder cross-fades between several labelled street scenes as the reader progresses. The section headline is a stacked, letter-spaced statement in three parts: `FILM LOOK.` / `BEFORE THE SHUTTER.` / `STRAIGHT OUT OF CAMERA.` — set large, uppercase, with the words also echoed as a vertical run of single characters in a narrow side rail for texture. Beside the pinned phone, a spec column lists the current frame's data as micro-label rows: `STRAIGHT OUT OF CAMERA`, a fictional handset name such as `PHONE 17 PRO MAX` replaced by an invented equivalent like `HANDSET X2 ULTRA`, `BUILT-IN LOOK: HARBOUR-100`, then exposure rows (`24MM · 1/4000 S`, `ISO 54 · EXP +0.0`, `WB AUTO 4944K`, `WB SHIFT G1 A6`, `HAL 0 · BLM 53 · GRN 30`) separated by small downward arrows, ending with `RAW · 12MP + HEIF`. Each arrow row implies the pipeline step between capture and finished photo. A tall street-photo placeholder with a slow fade-in anchors the section's lower area, captioned with its exposure data in micro-type.

## §4 The camera — three working parts

A dossier section follows, headed by a hairline rule carrying `01 / THE CAMERA` on the left and a muted note on the right. The heading `Made for the street.` is set large, again with a vertical single-character echo rail. Two or three paragraphs of body copy explain the premise in invented words: for the days the dedicated compact camera stays home, the look is composed in the viewfinder rather than applied afterwards; eight built-in colour recipes are included and personal recipe files in an open cube format can be imported; one tap captures a short burst and holding the shutter keeps shooting; settings and files stay in the reader's existing workflow. Keep paragraphs short, muted lead-ins are not used, and emphasis is by position rather than bold.

Below the copy, a sub-rule reads `THE CAMERA / THREE WORKING PARTS` with `SELECTED IMPLEMENTATION NOTES` at the right end. Three dossier cards sit in a row on desktop, each a bordered panel on the raised-panel ground with small registration-mark ornaments at two corners (a crosshair circle drawn with gradients), an index header (`001 / COLOUR`, `002 / DIFFUSION`, `003 / EMULSION`), a plus sign at the top right, a small diagram area, a two-line heading, a decorative second-script micro-line, a short paragraph, and a footer micro-label. Card one, `Built on the recipe.`, shows a vertical pipeline diagram (`DNG ↓ DECODE ↓ PREVIEW FIT ↓ EFFECTS ↓ RECIPE`) and explains that every look is an open-standard colour recipe and that halation, bloom, and grain are applied first so the recipe colours them too; its footer is an orange text link `FREE FILM-LOOK RECIPES →` and the note `OPEN STANDARD / .CUBE`. Card two, `Bloom like the glass.`, shows three spreading highlight shapes on graph paper and explains three scales of light spread plus a separate red-orange halation halo at the edges of lights; footer notes name the scatter terms in monospace caps. Card three, `Grain like the emulsion.`, shows a grain-window placeholder and a variance formula in monospace, explaining simulated silver-halide grain in three colour layers, coarse in shadows and clean in clipped whites. Under the row, a full-width caption strip gives a fictional exposure line for a tungsten-lit silhouette placeholder. The diagram areas contain small looping highlights described in §8A; the cards themselves are not links except for the orange recipe link in card one, which turns slightly transparent on hover.

## §5 In use — eight-step walkthrough

The walkthrough section is headed `02 / IN USE` with the heading `Manual control, familiar handling.` and the usual vertical character echo. Its body is another pinned composition: a phone mockup holds the centre while a numbered list of eight steps occupies the side column. On desktop the active step expands to show its paragraph while inactive steps collapse to their titles; scrolling advances the active step and swaps the phone screen's placeholder scene. The eight invented steps are:

1. `Manual values: tap and swipe` — tap shutter, sensitivity, or white balance to switch from automatic to manual, then swipe anywhere in the viewfinder or on the slider to set the value.
2. `White balance, fine-tuned` — press and hold the white-balance control, choose a preset, then drag a grid to shift warmth and tint.
3. `Preset focus distance` — switch autofocus to manual focus, or set a one-and-a-half-metre autofocus preset for the hardware button.
4. `Change the look` — toggle between personal colour recipes and the eight built-in looks.
5. `Fine-tune the look` — adjust saturation, high/low key, and contrast while the viewfinder follows each slider.
6. `Histogram, waveform, parade` — tap the scope to step from histogram to luma waveform to colour parade; drag it anywhere.
7. `Recall a custom profile` — save and recall every setting as a profile, and share profiles with other photographers via a code.
8. `Your camera, customised` — switch on night rendering, grid, level, and zebra warnings in settings, then swipe the panel away.

Each step row is a full-width button-like row: index numeral, uppercase title, hairline separator, muted when inactive and off-white when active or hovered. A footer row under the list shows a progress readout (`01 / 08`), a `TAP · SWIPE` hint, and a link `NEW TO MANUAL CONTROLS? READ THE GUIDE →` pointing at a `.example` address. A look-ruler ornament accompanies the phone in this section: a vertical stack of short horizontal bars of varying width and opacity with one look name labelled beside the active bar, sliding in from the left when the section arrives; hovering or focusing bars previews other look names at reduced opacity, with small hint labels that fade in and out in sequence shortly after arrival. Without JavaScript, all eight paragraphs are simply visible in a static list and the phone shows its first placeholder scene.

## §6 After the shutter, and resources

The next section, `03 / AFTER THE SHUTTER`, carries the heading `Keep the moment. Keep the original.` with its character echo rail, and one paragraph explaining the two-slot metaphor: the finished photo goes to the photo library and onward to cloud backup if used, while the untouched original stays on the phone in files for offline backup, with one settings switch able to keep the pair together or turn the original off. Below, two wide file rows present the slots as a table: `SLOT 1 · PHOTO` / `HEIC / JPEG` / `→ LIBRARY · CLOUD`, and `SLOT 2 · ORIGINAL` / `RAW / DNG` / `→ FILES · ON YOUR PHONE`, each row hairline-separated, micro-labelled, with the format column larger than the rest.

A resources section follows under a rule labelled `RESOURCES / LOOKS AND FIELD NOTES` with an `ALL RESOURCES →` link at the right. Two cards sit side by side, each with a wide eight-by-five artwork placeholder on the raised-panel ground, a hairline border that lightens on hover or focus, an index line, a title, and a call-to-action line. Card one: `01 / COLOUR`, `28 LOOKS / FREE`, title `Film-look recipes`, action `EXPLORE THE COLLECTION →`, artwork suggesting a fan of colour swatches. Card two: `02 / FIELD NOTES`, `001 / NOV 2026`, title `RAW formats compared`, action `READ THE TESTS →`, artwork suggesting a focus reticle over graph paper. A caption strip under the cards repeats a fictional exposure line for a street placeholder. Both cards are single links to `.example` addresses.

## §7 Closing and footer

The footer opens with generous top padding and a hairline. Its main area is two columns: on the left, a micro-label `HALIDE / FOR YOUR PHONE`, the large heading `The street camera you always have.` with character echo rail, and a decorative second-script micro-line; on the right, an availability block with the stacked lines `BOUGHT ONCE.` and `NO SUBSCRIPTIONS.` above a second orange download pill identical to the header's. Below, a footer line separated by a hairline carries the small print on the left (`HALIDE CAM · © 2026 HALIDE STUDIO · MADE IN PORT ELLERY` — an invented place) and a row of uppercase micro-links on the right: `RESOURCES`, `GUIDE`, `SUPPORT`, `PRIVACY`, `TERMS`, `RECIPES ON CODE HOST`, all pointing at `.example` addresses, muted, turning orange on hover. There is no newsletter form, no social icon row, and no back-to-top button.

A custom cursor ornament exists on fine-pointer devices only: a circular loupe that follows the pointer over photographic placeholders, showing a magnified-feeling disc with a thin ring. It never replaces the native cursor for interactive elements, is hidden on touch devices, and is purely decorative.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means no trustworthy measurement exists; do not invent a number for those rows.

| Trigger | Element | Effect | Duration / delay / easing |
|---|---|---|---|
| Page load (intro) | Header hairline | Rule draws across | 700 ms, cubic-bezier(.3,0,.2,1) |
| Page load (intro) | Hero ghost grid | Drops/fades into place | 800 ms, delay 250 ms, cubic-bezier(.3,0,.2,1) |
| Page load (intro) | Hero statement | Rises into place | 700 ms, delay 1050 ms, ease-out |
| Page load (intro) | Street photo / opening band | Slides across | 700 ms delay 800 ms; band 600 ms delay 1700 ms, cubic-bezier(.3,0,.2,1) / cubic-bezier(.2,.7,.2,1) |
| Page load (intro) | Opening band formula text | Holds, then hides | 2300 ms |
| Page load (intro) | Wordmark halves | Enter from right and left respectively | 1200 ms each, delays 2300 ms and 2420 ms, cubic-bezier(.16,1,.3,1) |
| Page load (intro) | Index, eyebrow, intro copy, bottom rule | Held back, then released | 5000 ms hold |
| Page load (intro) | Decorative second-script glyphs | Fade in | Large glyph 1800 ms delay 700 ms; small glyphs 1200 ms delay 1500 ms, cubic-bezier(.16,1,.3,1) / ease-out |
| Page load (intro) | Hero phone | Fades in late in the sequence | 1000 ms, delay 3650 ms, cubic-bezier(.16,1,.3,1) |
| Scroll (hero exits) | Wordmark halves | Drift apart, scroll-linked | Scroll-timeline driven, linear; no fixed duration recorded |
| Scroll into section | Walkthrough / street section frame | Rule-draw reveal | 700 ms, cubic-bezier(.3,0,.2,1) |
| Scroll into section | Pinned phone stage | Rule-draw reveal | 900 ms, delay 150 ms, cubic-bezier(.3,0,.2,1) |
| Scroll into section | Step list, then each step row | Rule-draw reveal, staggered | List 520 ms delay 450 ms; rows 520 ms, delays from 520 ms increasing by 70 ms per row, cubic-bezier(.3,0,.2,1) |
| Scroll (active step changes) | Step paragraph fold | Expands/collapses via grid rows | 700 ms, cubic-bezier(.16,1,.3,1); paragraph opacity 420 ms ease, delay 120 ms in, 200 ms out |
| Scroll (active step changes) | Phone screen placeholder | Cross-fade to next scene | Opacity 320 ms ease; slow variant 450 ms |
| Scroll into section | Dossier cards | Fade in, staggered | Opacity 900 ms ease-out; delays 0 / 140 / 280 ms |
| Loop while visible | Dossier pipeline stages | Highlight steps through five stages | 4800 ms linear infinite; stage delays 0 / 600 / 1200 / 1800 / 2400 ms |
| Loop while visible | Dossier formula terms | Highlight cycles through four terms | 6000 ms linear infinite; delays 0 / 1080 / 2160 / 3240 ms |
| Loop while visible | Grain window | Grain pattern boils | 720 ms, steps(1), infinite |
| Scroll into section | Look ruler | Slides in from left, fades | 700 ms, delay 1200 ms; opacity cubic-bezier(.25,.1,.25,1), transform cubic-bezier(.22,.61,.36,1) |
| Arrival / hover | Look name label | Fades/slides in; preview at half opacity | 260 ms ease-out |
| Arrival | Look hint labels | Fade in, hold, fade out, staggered | In 350 ms ease-out from 1800 ms, +120 ms per hint; out 500 ms ease-in from 3400 ms, +120 ms per hint |
| Scroll into section | Tall street photo | Slow fade-in | Opacity 1400 ms ease-out |
| Load / fallback | Phone frame stand-in | Fades in if the enhanced phone never arrives | 400 ms ease-out, delay 5000 ms |
| State change | Phone frame / enhanced phone swap | Opacity cross-fade | 400 ms ease-out |
| State change | Screen video placeholder | Opacity fade | 260 ms ease |
| Hover / focus | Download pill | Border colour and glow shadow | Border 180 ms ease; shadow 240 ms ease |
| Hover / focus | Resource card artwork | Border lightens | 240 ms ease |
| Hover / focus | Text links, step titles, explore link | Colour to orange or off-white | 150–200 ms ease |
| Hover | Orange recipe link | Opacity to roughly three-quarters | 150 ms ease |
| Pointer move (fine pointer) | Cursor loupe | Filter change on the disc | 240 ms ease-out; pointer tracking itself not recorded |
| Click | Shutter button in phone HUD | Capture feedback | Not recorded — implement a brief, plain pressed state without documenting a duration |
| Scroll | Pinned phone position / parallax offsets | Script-driven transforms | Not recorded |
| Any | Page-level smooth scrolling | Anchor glides | Not recorded |

Two honest caveats. First, the intro is long and theatrical — elements are deliberately held for up to five seconds — so the build must keep all copy present in the document from the start and must not block reading or interaction while the sequence plays; a reader who scrolls immediately should never wait on it. Second, several script-driven behaviours (pinning offsets, loupe tracking, shutter feedback) produced no trustworthy timing measurement, which is why they are marked not recorded rather than assigned plausible numbers.

## Responsive

Desktop capture was taken at 1440×900 and mobile capture at 390×844; both rendered the full page, so the responsive description below is grounded in both. Measured breakpoints cluster around 650, 800, 1000, 1100, and 1200 pixels, with additional short-viewport adjustments.

At desktop widths the hero uses the four-column ghost grid, the phone occupies the centre column, the dossier cards form a three-column row, resource cards sit two-up, and the footer is two columns. As width narrows toward tablet sizes, side padding shrinks, the hero statement and wordmark scale fluidly with viewport width, and the opening band drops its last cell. At phone widths (around 650 pixels and below) the ghost grid reduces to two columns, the header compresses to roughly one hundred four pixels with a smaller download pill, the hero statement becomes very large relative to the screen and may wrap to fewer, bigger lines, the intro side block stacks under the statement, the opening band reduces to two cells, dossier cards stack in one column (each card internally two columns: diagram beside text), resource cards stack, the walkthrough list sits above or below the pinned phone rather than beside it, and the footer becomes a single column with the availability block under the heading. Micro-labels shrink slightly but stay uppercase and letterspaced; body copy size is essentially unchanged. The phone mockup scales with its container using container-relative sizing, so its HUD micro-labels shrink proportionally instead of reflowing. Touch targets for the download pill and step rows stay at least roughly forty-four and forty pixels tall respectively. Nothing essential is hidden on mobile: all eight steps, all three dossier cards, both resource cards, and both download calls remain reachable by scrolling.

## What does not exist

- No light theme or theme toggle; the page is dark in both colour schemes.
- No cookie or consent banner, and no modal of any kind.
- No pricing table, plan comparison, or subscription offer — the only commercial claim is bought-once, no subscriptions.
- No testimonial carousel, review quotes, star ratings, or press logos.
- No FAQ accordion; the eight walkthrough steps are the only expanding rows.
- No newsletter signup, contact form, or account creation.
- No blog index or article list on this page; resources are two cards linking away.
- No video player chrome; any moving screen content is a muted looping placeholder treatment inside the phone frame.
- No social icon row, share buttons, or embedded feed.
- No search, filter, or gallery lightbox.
- No back-to-top button and no sticky mini-header after the hero.

## Build

Build one page with this order: header, hero (index row, statement, intro side block, opening band, wordmark, bottom rule, phone mockup), street introduction with pinned phone and spec column, camera dossier section, eight-step walkthrough with pinned phone and look ruler, after-the-shutter slots, resources, footer. Use semantic landmarks (`header`, `main`, `section` with labelled headings, `footer`), one `h1` for the wordmark, and heading levels that never skip. Implement the ghost grid, hairlines, grain overlay, registration marks, and HUD with CSS only. Implement scroll reveals with an intersection observer adding a class; implement the walkthrough's active step from scroll position with the fold transition from §8A; implement the wordmark drift with a scroll-linked transform, degrading to static where unsupported. The shutter button toggles a brief pressed state and cycles the phone screen placeholder to the next labelled scene. All placeholder boxes carry visible captions and appropriate `role="img"` labels or are marked decorative where a caption already exists. Keep every link inert: fragment links for in-page anchors, `.example` addresses for anything that would leave the page.

## Verify

- Header of the file is exact, the title is fictional, and no real brand, product, person, place, or store name appears anywhere in the page copy.
- Exactly the seven palette values from §1 appear as hex colours in the stylesheet; no other hex values exist.
- All links are fragments or end in `.example`; no real store or repository is referenced.
- No cookie banner, modal, form, or pop-up exists in the build.
- With JavaScript disabled, all copy, all eight steps, and the phone frame are visible.
- With reduced motion enabled, no intro, loop, or scroll animation runs and nothing is left invisible.
- At 1440×900 the hero shows the four-column ghost grid, centre phone, three dossier cards in a row, and two-column footer; at 390×844 everything stacks, the download pill remains tappable, and no horizontal scrolling occurs.
- Motion timings in code match §8A exactly, and rows marked not recorded have no invented duration documented anywhere.
- Keyboard focus is visible on the download pills, step rows, and card links, with hover states mirrored on focus.
