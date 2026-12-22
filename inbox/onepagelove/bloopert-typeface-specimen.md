---
title: Bloopert
sourceUrl: https://fictional-typeface.com/
siteType: Art, Culture & Media
author: tole
tags: typeface, specimen, playful, variable font, interactive
---

# Bloopert

## Role

You are a front-end developer building a single-page interactive typeface specimen. The page itself is the product demo: every headline, sticker, paragraph, and glyph is set in the typeface being sold, and the visitor can edit text, drag a weight slider, pick a named weight, inspect individual characters, and unlock playful toolbar modes. Build it as one self-contained page with no framework requirement; plain HTML, CSS, and vanilla JavaScript are enough and keep the timing behaviour exact.

## Goal

Recreate the feeling of a cartoon sticker sheet that happens to be a font specimen. A visitor should understand within seconds that this is a friendly, rounded, slightly wobbly display typeface in five weights, that a free trial exists, and where to buy it — while being tempted to poke everything. The page is a vertical stack of full-bleed colour bands, each band a different saturated colour, with oversized type, rotated stickers, speech bubbles, and starburst shouts. Nothing is subtle, nothing is grey-on-white corporate, and there is no conventional navigation bar, hero image, or footer menu in the usual sense.

All brand names, people, copy, and links in this specification are invented for the rebuild. Use them as written. The typeface is called Bloopert, the foundry is Marzipan Type, and the designer credit is Petra Lindqvist. Contact and purchase links point at placeholder addresses on the .example domain, for example hello@marzipantype.example and https://marzipantype.example/bloopert.

## Rules

- One page only. No routing, no separate specimen, pricing, or checkout pages; outbound purchase and contact actions are plain placeholder links.
- The displayed typeface does all the talking. Do not add stock photography, illustrations of people, product mockups, or decorative imagery beyond simple vector shapes you draw yourself: speech-bubble tails, starburst polygons, circles, and small toolbar glyphs. Any media slot that would need a real asset becomes a labelled placeholder box.
- Every colour comes from the measured palette in §1. Do not introduce extra hues, gradients, or shadows tinted with new colours. Flat colour only.
- Type is described by character, never by a proprietary font name. Load or approximate a rounded, chunky, variable-weight display sans with soft terminals, a slightly irregular cartoon bounce to its letterforms, and a weight axis that runs from light to ultra-bold. If a true variable font is unavailable, interpolate between two weights and accept the approximation, but keep the slider and weight buttons functional.
- Motion timings are measured values, listed in §8A. Use them exactly. Where a timing is marked not recorded, do not invent a number; use a plain instant state change or the nearest measured house easing without claiming a duration.
- No cookie banner, consent dialog, newsletter modal, or age gate is part of this design. Do not add one.
- Editable text areas must be genuinely editable in the browser, with sensible character limits, and must restore to their original wording via the restore control.
- The playful shooting mode is a game layer, not a requirement for understanding the page. It must never block reading, editing, or buying, and it must be fully reversible with the restore control.
- Keep the page usable with a keyboard: weight buttons, glyph buttons, toolbar buttons, and links are real buttons and links with visible focus states.
- Sound effects are optional and off by default in the rebuild; if you add any, they must only play after an explicit user interaction with the game mode. No autoplay audio, ever.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, used flat and at full saturation:

- Pale peach cream `#FFE9CE` — the intro band background, warm and soft against the louder bands below.
- Electric violet `#8A53FF` — the weights band background, one round intro sticker, the scroll-down sticker, and the fire-mode page tint.
- Sunny yellow `#FFD80C` — the paragraph-and-slider band background and the large starburst shout in the intro and purchase sections.
- Tomato red `#FD4B38` — the character-set band background, the free-trial label, the second starburst, and the get-it label.
- Grass green `#3CCB09` — the licensing band background, the "NEW!" round sticker, the weights-count label, and the active glyph state.
- Deep ultramarine `#0500A3` — text sitting on the yellow starbursts, the one dark colour used for lettering rather than pure black.
- White `#FFFFFF` — speech bubbles, text on violet/red/green bands, toolbar surface, and hover fills.

Body lettering on light bands is a plain near-black described in words only; greys for the credits line, toolbar buttons, and disabled states are neutral light-to-mid greys, also described in words. Do not add further hex values.

Type character: a single rounded display sans does everything — headline, stickers, paragraphs, glyph grid, credits. Letterforms are chunky with soft, inflated terminals, a low-contrast stroke, generous counters, and a hand-drawn cartoon irregularity: letters feel like they were drawn with a marker and then tidied. The weight axis is continuous from light (thin but still rounded) to ultra-bold (almost blob-like), and the page exploits that axis everywhere: the headline animates along it, the slider drags along it, and the five named weights sample it. Sizes are viewport-relative and huge: the headline is about 14vw on desktop and 18vw in portrait phones; band text runs roughly 2.6vw to 3.5vw; the character detail glyph is about 24vw; sticker text runs 1.5vw to 3.5vw depending on sticker type. Only the credits line and toolbar drop to fixed small sizes, around 16px and 40px glyph size respectively. Line height is tight, near 1 to 1.2. Uppercase is used for labels and shouts; sentence case for paragraphs.

Shape language: pill and circle first. Speech bubbles are fully rounded pills (border radius around 10vw) with a small triangular tail. Round stickers are perfect circles. Labels are small rounded rectangles with about 10px radius. Toolbar buttons and notification cards use roughly 15px radius. The weight slider track and thumb are chunky and rounded. Starbursts are spiky many-pointed polygons, drawn as inline vector shapes, slightly rotated. Almost every sticker is rotated a few degrees, between about −20deg and +30deg for its inner text, so the composition feels stuck on by hand rather than aligned to a grid.

## §2 Fixed toolbar and score

A small fixed toolbar sits at the top-right, above everything, initially hidden or subdued until the visitor has scrolled or interacted enough to unlock it; a notification announces the unlock (see §9). It contains four chunky buttons in a white rounded container: a select-mode button showing a diagonal arrow glyph, a text-mode button showing the letter T, a fire-mode button showing a flame glyph (a labelled placeholder icon box is acceptable), and a restore button showing a reload glyph. The active mode button is white with grey lettering; inactive buttons are light grey. Hovering a toolbar button darkens its grey fill. The restore button starts disabled-looking and becomes enabled once anything on the page has been changed, edited, or shot.

A score readout is fixed near the toolbar, starting at 0, set in the display face. It only becomes meaningful in fire mode, where each successful hit adds points and the number pops with a short scale animation (measured in §8A). In select and text modes the score simply sits there, part of the joke.

The three modes change the whole page's behaviour. Select mode is the default reading mode: links and buttons behave normally, hover states are lively. Text mode makes the marked text blocks editable in place, with an outline or highlight on hover/focus so visitors realise they can type. Fire mode turns the cursor into a crosshair-style game: clickable elements across the page become targets that can be shot, disappearing or collapsing with a bang graphic and a score increase, while links stop navigating so a shot never leaves the page. Shooting everything triggers a congratulations notification. Restore brings every target, edit, and the score back.

## §3 Intro band

The first band fills the viewport height minus a small offset (about 100vh − 40px) on the pale peach background. Dead centre, the word "Bloopert" is set as a single headline at about 14vw, ultra-bold, one letter per inline element so the letters can animate individually. On load each letter starts at the light end of the weight axis with a slight left offset and thickens to ultra-bold over 400ms, staggered by 100ms per letter from first to last, so the word visibly inflates left to right. The headline is editable in text mode with a short character limit (about ten characters) and restores to the original word.

Around the headline, ten stickers pop in one after another on a timed sequence (full schedule in §8A). Each starts scaled to zero, rotated, and springs to full size with an overshooting easing, then stays. The stickers are:

1. A white speech bubble, top-left, rotated about −8deg, reading "A cheerful & chunky typeface", editable, tail pointing down toward the headline.
2. A white speech bubble, bottom-right, rotated about +4deg, reading "with a Saturday-morning character", editable, tail pointing up.
3. A green circle, left side, reading "NEW!" with its text rotated about −20deg.
4. A violet circle, upper right, reading "OUT NOW" over two lines, text rotated about +20deg.
5. A small green label, right of centre, uppercase, reading "5 WEIGHTS".
6. A small red label, lower right, uppercase, reading "FREE TRIAL AVAILABLE".
7. A large yellow starburst, bottom-left, partly cropped by the band edge, reading "BANG" in ultramarine, text rotated about −4deg.
8. A red starburst, top centre-right, partly cropped by the top edge, reading "KAPOW!" in white, text rotated steeply, about +30deg.
9. A violet circle near the bottom centre reading "scroll down" with a downward arrow, gently inviting the visitor onward.
10. A red label pinned at the very top-left corner, slightly off-canvas, reading "GET IT HERE", which is a link to the purchase placeholder. On hover its text rotates a touch and scales up to about 1.2.

Sticker text sizes scale with the viewport; speech bubbles are about 2.5vw, circles about 3vw, labels about 1.5vw uppercase, starburst words 2vw to 3.5vw. The composition is deliberately crowded at the edges and empty in the middle, so the headline reads first and the stickers orbit it. Nothing in the intro is a photograph; the starbursts and bubble tails are drawn vector shapes, and any icon you cannot draw becomes a labelled placeholder box.

## §4 Weights band

The second band is electric violet with white text. It lists the five named weights as five enormous full-width buttons, stacked vertically, each set in its own weight so the list is its own specimen: "Bloopert Light", "Bloopert Regular", "Bloopert SemiBold", "Bloopert Bold", "Bloopert UltraBold". Text is about 3.5vw, left-aligned with generous band padding, each line kept on one line. The five weights sample the axis evenly from light to ultra-bold.

These are buttons, not static text. Hovering or focusing one in select mode fills its background with sunny yellow and flips the text dark, with the measured transition in §8A. Clicking one sets the paragraph text in the next band (and the slider position) to that weight, animated over 300ms with the house overshoot easing, so the visitor sees the paragraph fatten or slim down. The width of each button also transitions as its letterforms change width, measured at 400ms in the capture; keep that width animation so lines do not jump.

## §5 Paragraph and weight slider band

The third band is sunny yellow with near-black text at about 2.6vw. Two short paragraphs, editable in text mode with a generous character limit (about 250 characters): "Bloopert is a warm, bouncy typeface, full of mischief and personality." and "Perfect for cheerful branding, packaging, game interfaces, and story books for small humans." The copy is invented for this rebuild; keep the same two-paragraph rhythm and approximate length so the band proportions hold.

Below the paragraphs sits a single chunky range slider spanning most of the band width. Dragging it continuously changes the weight of the paragraph text along the full light-to-ultra-bold axis, live, with no transition lag while dragging. The slider track is a thick dark rounded bar and the thumb is a large dark circle; both are drawn with CSS, no image assets. Choosing a named weight in §4 moves this slider to the matching position, and dragging the slider does not need to update any named-weight highlight.

## §6 Character set band

The fourth band is tomato red with white text. It has two parts: a large detail glyph and a dense overview grid. The detail area shows one enormous character, about 24vw, centred, defaulting to a capital A. The overview is a long wrapping list of small glyph buttons, about 1.5vw each, covering: uppercase Latin letters with a wide range of diacritics (acute, grave, circumflex, diaeresis, tilde, ring, cedilla, caron, breve, macron, ogonek, stroke, and more), lowercase equivalents including dotless i and j forms, the fi and fj ligatures, digits 0–9, and a full punctuation and symbol set — stops, commas, colons, ellipsis, exclamation and question marks including inverted forms, bullets, asterisks, hash, slashes, brackets of every kind, dashes, quotes of several traditions, currency signs, math operators, arrows in eight directions, and miscellaneous signs such as copyright, percent, ampersand, and at sign. The exact inventory matters less than the impression of completeness: several hundred glyphs, tightly packed, wrapping across the band.

Each glyph is a button. Hovering or focusing one fills it yellow with dark text. Clicking one loads that character into the detail area and marks the button active with a green fill and white text; the previously active button clears. When the detail character changes it replays a pop animation: scale and weight spring from small/light to full over 400ms with a strong overshoot easing (measured in §8A). A few glyphs are alternate forms (stylistic alternates); if your font approximation lacks them, still render the button with the closest glyph rather than dropping it. On scroll, glyphs near the viewport may subtly shift weight; that scroll-linked behaviour was present in the page script but its exact timing is not recorded, so either omit it or implement it as a direct scroll-linked change with no invented duration.

## §7 Licensing band and purchase shout

The fifth band is grass green with white text at about 3.3vw, two short editable paragraphs: "For trial fonts, licensing options and more, head over to Marzipan Type!" with the foundry name as a placeholder link, and "Questions? Just send an email!" with "an email" as a mailto link to hello@marzipantype.example. Links are underlined or otherwise clearly marked, and on hover in select mode they gain a white background with dark text.

Below it, on the plain page background, sits the purchase call to action: one more large yellow starburst, centred, containing the words "BUY NOW" in ultramarine at about 5vw, editable with a short character limit. The whole starburst is a link to https://marzipantype.example/bloopert. On hover the starburst text grows to about 8vw, animated with the measured transitions, so the shout literally gets louder. This is the only purchase action on the page; there is no price, cart, or checkout in the rebuild, and no invented pricing anywhere.

## §8 Credits

A quiet credits block closes the page: small 16px neutral grey text on white, two short lines. First line: "A project by Petra Lindqvist, sounds from a friendly sound library." with the name as a placeholder link. Second line: four small links separated by wide spaces — Imprint, Contact, Instagram, LinkedIn — all pointing at .example placeholder addresses. Hovering a credit link darkens it. This is the only place the design whispers instead of shouting, and that contrast is intentional: keep it small, grey, and plain.

## §8A Motion Table

Evidence basis: rendered animation capture at desktop 1440×900 and mobile 390×844, reconciled against the page's own measured styles and script literals. Both viewports produced the same intro sequence and the same transition values; counts differ only because hover passes touched more targets on mobile. Consent, spinner, and preloader artefacts: none were present, so nothing was excluded on those grounds. Interrupted transitions that reported fractional remaining durations are listed as their full measured CSS durations, not the fractional remainders.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Page load | Headline letters, one by one | Weight axis light → ultra-bold, slight left offset settles | 400ms each | 0ms, then +100ms per letter up to 800ms | linear (weight interpolation) |
| Page load | Speech bubble 1 (top-left) | Scale 0 → 1, rotate −40deg → −8deg | 700ms | 800ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Page load | Speech bubble 2 (bottom-right) | Scale 0 → 1, rotate −40deg → +4deg | 700ms | 1200ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Page load | Green "NEW!" circle | Scale 0 → 1, full 360deg spin into place | 700ms | 1600ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Page load | Violet "OUT NOW" circle | Scale 0 → 1, full 360deg spin into place | 700ms | 1900ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Page load | Green "5 WEIGHTS" label | Scale 0 → 1, rotate 0deg → +10deg | 700ms | 2200ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Page load | Red "FREE TRIAL" label | Scale 0 → 1, rotate −30deg → −20deg | 700ms | 2400ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Page load | Yellow "BANG" starburst | Scale 0 → 1, rotate −30deg → −20deg | 600ms | 2500ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Page load | Red "KAPOW!" starburst | Scale 0 → 1, rotate −30deg → −20deg | 600ms | 2600ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Page load | Violet "scroll down" circle | Scale 0 → 1, full 360deg spin into place | 700ms | 3000ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Page load | Red "GET IT HERE" corner label | Scale 0 → 1, rotate −30deg → −20deg | 700ms | 3800ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Hover / focus | "GET IT HERE" label text | Rotate to +1.5deg and scale to 1.2 | 400ms | 0ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Hover / focus | Weight list buttons | Background fills yellow, text flips dark, width adjusts | 400ms | 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Click | Named weight button | Paragraph text weight animates to chosen weight | 300ms | 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Drag | Weight slider | Paragraph weight follows slider continuously | not recorded (direct manipulation, no transition) | 0ms | none |
| Hover / focus | Glyph grid buttons | Background fills yellow, text flips dark | 150ms transform; colour change not separately recorded | 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Click | Glyph grid button | Detail glyph pops: scale/weight spring to full | 400ms | 0ms | cubic-bezier(0, 1.56, 0.64, 1) |
| Hover | Licensing band links | White background fill | 100ms | 0ms | not recorded |
| Hover / focus | "BUY NOW" starburst text | Font size grows about 5vw → 8vw | 300ms | 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Hover | Toolbar buttons | Grey fill darkens | 300ms | 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Mode change | Toolbar / notification visibility | Slide and fade into place (transform, top, visibility) | 300ms | 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Fire mode hit | Shot target | Target collapses/disappears with bang graphic; page shake | 200ms shake; collapse timing not recorded | 0ms | not recorded |
| Fire mode hit | Score readout | Scale pop | 400ms | 0ms | not recorded |
| Restore | Edited/sh shot letters | Letters spring back one by one | 500ms each | staggered, exact step not recorded | cubic-bezier(0.34, 1.56, 0.64, 1) |
| Restore | Restore screen word | Letters appear staggered | not recorded | 200ms to 800ms in 100ms steps | not recorded |
| Scroll | Glyph grid weight shift | Subtle weight change near viewport | not recorded | — | — |
| Unlock events | Notification cards | Slide/fade in, dismiss on click | 300ms | dismissal delay not recorded | cubic-bezier(0.34, 1.56, 0.64, 1) |

The house easing is the overshoot cubic-bezier(0.34, 1.56, 0.64, 1): things arrive slightly too big and settle back, which is the whole personality of the page in one curve. The calmer cubic-bezier(0.16, 1, 0.3, 1) is reserved for the corner label and a few visibility transitions. Do not substitute generic ease or ease-in-out anywhere a measured curve is given.

## §9 Notifications and unlocks

Four small notification cards exist, hidden until triggered, styled as white rounded cards with dark text and a close cross, sliding in near the toolbar: "Toolbar unlocked!", "Text mode unlocked!", "Fire mode unlocked!", and "Congratulations! You shot 'em all!". The toolbar unlocks after the visitor scrolls toward the end of the page or spends a few seconds exploring; text and fire modes unlock through continued exploration and interaction; the congratulations card appears when every shootable target has been hit. Exact unlock thresholds are script details: implement them generously (scroll depth and elapsed interaction) so a curious visitor reliably discovers all three modes, and do not invent precise millisecond thresholds in the UI copy. Clicking a notification dismisses it. Notifications never block the content beneath for more than a moment and never appear on first paint.

The restore action shows a brief full-screen restore moment: the word "restore" in huge letters, each letter appearing with a 100ms stagger starting at 200ms, while edits, shot targets, and the score reset behind it. Keep it playful and short; its exact total duration is not recorded.

## Responsive

One measured breakpoint drives the layout: at 700px wide and below, especially in portrait, the intro recomposes rather than merely shrinking. The headline grows to about 18vw and about 78vw wide. Speech bubbles jump to about 5.5vw text with larger padding and move toward the vertical middle, one upper-left and one lower-right, above the starbursts. Round stickers grow to 30vw circles with about 9vw text and bleed off the left and right edges. Labels grow to about 3.8vw and also bleed off-canvas. Starbursts grow to about 64vw squares, one bottom-left and one top-right cropped by the top edge, with shout text at 9vw and 4.5vw respectively. The scroll-down circle moves to the bottom-right corner. The overall effect on a phone is denser and more cropped, stickers overlapping the headline's airspace but never covering the word itself.

Below the intro, the bands simply continue full-bleed; viewport-relative type keeps proportions, the glyph grid wraps into more rows, and the page gets taller. The toolbar stays fixed top-right with smaller offsets. Tablet widths between the phone breakpoint and desktop were not separately measured; they follow the desktop composition with viewport-scaled type, which is breakpoint-inferred rather than directly verified. Both desktop and mobile rendered captures confirmed the same intro sequence, sticker schedule, and transition values, so motion does not change across the breakpoint — only sticker size and placement do. Touch targets for glyph buttons are small by design; keep them at least as large as the measured grid and ensure the detail glyph updates on tap exactly as on click.

## What does not exist

- No navigation bar, menu, breadcrumb, or in-page anchor navigation.
- No pricing table, licence tiers, cart, checkout, or account system; purchase is one outbound placeholder link.
- No photography, portraits, product mockups, or lifestyle imagery; only drawn shapes and labelled placeholder boxes.
- No blog, news, case studies, testimonials, client logos, or social feed embeds.
- No newsletter signup, contact form, or search field; contact is a mailto placeholder.
- No cookie banner, consent dialog, or privacy modal of any kind.
- No dark mode toggle; the colour bands are the theme.
- No footer sitemap; only the small credits block in §8.
- No loading screen or preloader; the intro sticker sequence is the entrance.
- No autoplay sound or video anywhere.

## Build

Build a single page with semantic sections in this order: fixed toolbar and score, intro band, weights band, paragraph-and-slider band, character-set band, licensing band, purchase starburst, credits, restore overlay, notification stack. Use inline vector shapes for starbursts and speech-bubble tails; draw the flame and reload toolbar glyphs as simple icons or labelled placeholder boxes. Implement the variable weight with a font-variation-settings weight axis if your rounded display font supports it, mapping light to ultra-bold across the slider's full range and sampling five evenly spaced stops for the named weights. Editable regions use contenteditable with plain-text pasting, character-limit enforcement, and stored originals for restore. Fire mode is a body-level mode class: it swaps the cursor, prevents link navigation, marks shootable elements, and on hit hides the target, shows a bang graphic, adds 100 points, pops the score, and shakes the page for 200ms. Restore reverses edits, targets, score, and mode. Notifications are triggered by scroll depth, interaction count, and game completion. Respect prefers-reduced-motion by collapsing the sticker sequence to instant appearance while keeping all content and controls functional. All placeholder links use .example addresses; no real domains, brand names, or asset files are referenced.

## Verify

- On load, headline letters thicken left to right over 400ms each with 100ms stagger, and all ten stickers pop in on the §8A schedule, finishing with the corner label at 3800ms delay.
- Palette check: only the seven §1 hex values appear; near-black and greys are neutral and uncounted; no gradients.
- Each weight button hovers yellow, and clicking it animates the paragraph weight over 300ms and moves the slider.
- Dragging the slider changes paragraph weight continuously from light to ultra-bold with no lag or jump.
- Clicking any glyph updates the giant detail character with the 400ms overshoot pop and moves the green active state.
- Licensing links and the BUY NOW starburst point at .example placeholders; BUY NOW text grows on hover.
- Toolbar unlocks with its notification; text mode makes marked blocks editable within their limits; fire mode shoots targets, increments the score by 100 per hit, and blocks navigation; restore returns everything to the original state.
- At 390×844 the intro matches the §Responsive recomposition: 18vw headline, 30vw circles bleeding off-edge, 64vw starbursts, labels at 3.8vw, and the same motion schedule as desktop.
- Keyboard only: every button and link is reachable, focus is visible, and glyph selection works without a pointer.
- No cookie banner, modal, autoplay media, or external asset requests appear at any point.
