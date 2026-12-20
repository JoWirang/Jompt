---
title: Circuit Typeworks
sourceUrl: https://gt-mechanik.com/
siteType: Art, Culture & Media
author: tole
tags: type-specimen, variable-font, foundry-minisite, broadcast-motif, experimental-layout
---

# Circuit Typeworks

## Role

You are a front-end developer building the website of Circuit Typeworks, a fictional independent type foundry, and specifically its specimen minisite for Circuit Grotesk, a fictional variable typeface. The build has two views: one very long scrolling specimen homepage as the main view, and one second typeface view, reached from the other-minisites list near the foot of the homepage, whose only recorded content is a large headline naming that second typeface. The homepage presents the typeface the way a radio station presents a signal: four giant pink letters filling the first viewport under thin grid lines and circles, a tone-and-weight selector, broadcast-style message panels ("Hello. Is anybody there?"), incoming-transmission and signal-clarity readouts, static-style and variable-axis summaries, a radiating starburst of single letters, circuit and calibration panels, a weight panel built around a famous media-theory slogan, timer and number panels, a packet/weight list, a slant panel, chat-style fragments, a character-set specimen, try/buy/manual links, credits and other-minisites lists, a type tester with sliders, and a postcard form. A horizontal ruler styled like a frequency scale is pinned to the bottom of the viewport throughout, with the navigation buttons at its right end. There is no shop grid, no pricing table, and no conventional marketing copy anywhere.

## Goal

The page should feel like a piece of broadcast test equipment that happens to be made of letters: an off-white, pale-cream ground, thin green-grey grid lines, small dark-green uppercase technical labels, and one extremely heavy, wide, bright-pink grotesque doing all the shouting. Panels stack in a mostly single column, some splitting into two or three side-by-side boxes, each labelled like an instrument readout and some carrying a small "(i) INFO!" button. Numbers, frequencies, percentages, timers and packet weights are set as specimen material in their own right, so the data of the font — its tones, weights, slant range and character set — is the decoration. Motion is a mixture of small instrument behaviours rather than page choreography: pink indicator dots blink, two ping markers expand and fade on a loop, twenty small SVG rectangles and four SVG paths run continuous script-driven loops inside the circuit artwork, the bottom ruler bar slides away and returns as the page scrolls, and on desktop a draggable vertical divider handle glides horizontally. The giant letters themselves rest in their final state; no staged hero entrance was distinguishable. Every graphic that is not type, grid line or simple shape is a labelled placeholder box; no real imagery is loaded.

## Rules

- Use only the fictional foundry name, typeface names, people, copy and contact details written in this prompt. Invent no further typefaces, prices, licence terms, addresses or team members. The second typeface view contains only its headline, because nothing further was recorded for it.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders and placeholder fills; any other colour is described in words and mixed from those colours at partial opacity.
- Typography is described by character only. Never name, load or link a real typeface or font file; approximate the specimen letterforms with a heavy wide sans-serif for display, a small letter-spaced typewriter-like monospace for technical labels, and a regular sans-serif for body copy.
- Motion must follow the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a duration or effect is marked not recorded, keep that element settled in its final readable state with no invented timing. In particular, whether the giant letters change tone or weight live when the selector is used was not verified, so the selector is built as static labels and the hero rests in its default tone.
- Only one control switches views: the first entry in the other-minisites list opens the second typeface view, and a plain back affordance there returns to the homepage. "TYPE TESTER", "TRY", "BUY", "MANUAL", the remaining minisite entries, the footer items, the "(i) INFO!" buttons, the confirm panel and every type-tester slider are static, inert labels or controls, because their destinations and live behaviour were not recorded.
- The postcard form is built exactly as seen, with its send button disabled. Do not wire it to any submission, validation or confirmation state.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: circuit diagram artwork — thin green-grey traces and nodes".
- Respect reduced-motion preferences: under reduced motion the blinking dots, ping markers, SVG loops, ruler-bar sliding and divider glide are all skipped, and every element rests settled and fully opaque.
- No banner, popup, chat widget, award badge or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values. Two are verified design tokens (the magenta and the off-white) and one is the measured fill of the blinking indicator dots; the remaining roles are the closest observed matches and should be treated as build assignments, not recovered facts:

- Off-white #f8f8f6: the page background throughout, and the ground of the bottom ruler bar.
- Magenta #ff4cb2: the giant hero letters, the outline of the "TYPE TESTER" pill, and the vertical line of the draggable divider handle.
- Bright pink #ff4ab0: the blinking indicator dots, and a slightly hotter pink for small signal accents and active states.
- Pale green-grey #cee4db: panel fills, and — at partial opacity — the thin grid lines drawn over the hero and between panels.
- Dark green #0b6b00: the small uppercase technical labels, ruler text and footer headings.
- Olive green #90991a: the circular "BUY" button, and sparing olive accents inside placeholder artwork.
- Bright yellow #e8f80d: the single yellow circle carrying the letter "K", and no other large area.

Black text is used for body copy and the largest specimen settings outside the hero; render it by mixing the dark green toward black at full strength in words only, introducing no further hex value — or, where a true black is unavoidable, use the darkest available mix of the palette colours. Colour beyond these values is described in words only. The overall impression is a pale-cream instrument panel: green-grey hairlines, dark-green labelling, and one violent pink voice.

Typography by character only, never by name, in three registers. The display voice is an extremely heavy, wide, bold sans-serif — the specimen letterforms themselves: tight apertures, blunt terminals, strokes so thick the counters nearly close at black weight, and a slightly mechanical, engineered rhythm that holds together from thin to black. It sets the giant hero letters, the broadcast messages, the weight panel, the timer numbers and the character-set specimen. The technical voice is a small uppercase, letter-spaced, typewriter-like monospace used for the ruler scale, panel labels, captions, readouts and footer headings; it always reads like equipment labelling, never like body text. The body voice is a plain regular sans-serif for the few sentences of running copy, credits and form labels. The typeface being specimenised has three tones — a monospace-flavoured tone, a semi-proportional tone and a fully proportional tone — seven weights from thin to black, matching obliques, and three variable axes: tone, weight and slant. Those facts are content on the page, set in the technical voice wherever they appear.

## Header and frequency ruler

The header is not a conventional top bar. On the left sits the short mark "CT-CRCT". Running with it is ruler-style text in the small dark-green monospace, exactly: "CRCT 87.8 MONO 91.2 SEMI 95.6 POLY 97.7 INFO 99.2" — four invented station frequencies, one per tone plus an info channel, spaced like stops along an FM dial. At the right end are three buttons: "TYPE TESTER", a pill outlined in magenta with dark text; "TRY", a plain text button; and "BUY", a solid olive-green circle with the word centred in it. A bright yellow circle carrying a single "K" appears as a small badge in this header area. The same ruler-and-buttons assembly is pinned to the bottom of the viewport for the whole scroll (see the bottom ruler bar section); treat the header and the pinned bar as one instrument. Hovering "TYPE TESTER", "TRY" and "BUY" produced no clearly visible change, so all three are built static and inert.

## Hero — giant specimen letters

The first viewport is filled by four giant letters, exactly: "CRCT". They are set in the extremely heavy, wide display sans at a size that crops against the viewport edges, in magenta, on the off-white ground. Thin green-grey grid lines and large thin circles are drawn over the letters, like a calibration overlay or an oscilloscope graticule, crossing the letterforms without masking them. Small pink indicator dots blink within this overlay. The hero appears fully formed on load; no staged entrance was distinguishable, so it is built in its final visible state with no entrance animation. The letters rest in the default monospace-flavoured tone at a heavy weight; whether they morph live between tones or weights could not be verified, and no such behaviour is built.

## Tone and weight selector

Directly under the hero, a selector panel lists the three tones, exactly: "MONO", "SEMI", "POLY", and the seven weights, exactly: "THIN", "LIGHT", "REGULAR", "MEDIUM", "BOLD", "HEAVY", "BLACK". Each label is set in the technical monospace, with the weight names also demonstrated in the display face at increasing heaviness where space allows, so the row itself reads as a weight specimen. The panel is bordered with the usual thin green-grey hairline. It is built static: the labels are inert, no selected state is animated, and selecting a tone or weight does not change the hero letters, because that live behaviour was not verified.

## Broadcast message

A sequence of very large display lines, exactly, in order: "Hello." / "Is anybody" / "there?" / "The channel is open," / "stable, and receiving." / "Signal detected." Each line is set huge, left-aligned, stacked down the page like a transmission being received line by line, alternating black and magenta settings. Around this sequence sit three smaller technical-voice fragments, exactly: "PLEASE STAND BY", "LOOKING FOR SIGNAL" and "signal received" — the last in lowercase, breaking the uppercase pattern, exactly as written. The lines rest in their final state; no typewriter effect, fade or slide timing was verified for them.

## Incoming broadcast and signal clarity panels

A run of repeated instrument panels, each headed in the technical voice, exactly: "INCOMING BROADCAST FROM:" and "SIGNAL CLARITY". Inside the panels are readout lines, exactly: "Unit ID: CTW-240", "Status: Transmission received and decoded", "Packet Reconstruction: 89%", "Error Correction: Active" and, in parentheses, "(CRC mismatch in 3 frames)". The panels repeat with the same headings, some side by side in two- or three-box rows, divided by hairlines, with small pink blinking indicator dots and expanding ping markers as the only moving parts. The percentage and frame count are static text; nothing counts up.

## Static styles and variable axes

Two summary panels sit side by side. The first is headed "STATIC STYLES" and lists, exactly: "MONO • SEMI • POLY", "3 FAMILIES", "7 WEIGHTS" and "+ OBLIQUES". The second is headed "VARIABLE FONT AXES" and lists, exactly: "TONE: 1–100", "WEIGHT: 100–900" and "SLANT: 0–6". Headings are small dark-green monospace; the values are set large in the display face, so the axis ranges read as specimen numerals. Both panels are static information; no axis is animated here, and no variable-axis animation was captured anywhere on the page.

## Letter starburst

A radiating starburst of single letters: individual capital letters arranged in rays around a centre point, each ray a short run of letters stepping outward, set in the display face at descending sizes and alternating black and magenta. The specific letters were not transcribed; build the rays from repeating C, R, C, T letters taken from the hero as a static stand-in, and do not claim the arrangement is verbatim. The starburst is completely static — no rotation or pulsing is reproduced.

## Circuit and calibration panels

A stacked run of technical panels labelled, exactly: "CIRCUIT", "OPENING", "RELAY", "calibrating" (lowercase, as written), "TONE 1:1", "TONE 2:33" and "TONE 3:100". The artwork inside is thin green-grey circuit traces, nodes, rectangles and paths on the pale ground, drawn as simple SVG shapes; where artwork exceeds simple shapes, use a labelled placeholder box, for example "Placeholder: circuit diagram artwork — thin green-grey traces and nodes". Some panels carry a small "(i) INFO!" button in the corner; the buttons are static and inert. This is where the page's continuous script-driven motion lives: twenty small SVG rectangles loop on a 1200ms cycle and four SVG paths loop on a 600ms cycle, both linear and infinite. The captured property being animated was not identified — opacity and transform sampling showed no change — so reproduce them as gentle looping stroke or fill cycles on the circuit shapes at those exact durations, and nothing faster or flashier.

## Medium is the message weight panel

A single large panel carrying three stacked display lines, exactly: "MEDIUM" / "IS THE" / "MESSAGE". Each line is set at a different weight of the display face, so the slogan doubles as a weight demonstration, with the middle line the lightest and the last the heaviest. A small technical-voice caption identifies it as the weight panel. The panel is static; the weights do not cycle.

## Timer and number panels

A row of number panels showing, exactly: "705", "480", "0", "60", "09:16" and "60:00". The numerals are set very large in the display face, each in its own hairline-bordered box, mixing plain counts with clock-style readings. They are static text: no ticking clock, no counting up or down, and no blinking colon is built, because none was verified.

## Confirm panel

One small panel containing, exactly: "Confirm?" and beneath it "Yes". It is styled like a system prompt from the broadcast equipment — technical monospace, hairline border, generous empty space. It is built static; no behaviour was observed for it, and "Yes" does not confirm anything.

## Packet and weight list

A list panel pairing weight names with their numeric values, exactly: "BLACK: 900", "MEDIUM: 500" and "THIN: 100". Each row sets the name in the display face at its own weight — the black row genuinely black-weight, the thin row genuinely thin — with the number in the technical monospace at the right. The list is static and complete as written; do not add the four missing weights.

## Slant panel

A panel demonstrating the slant axis across its range, labelled with the values 1 to 6 under a "SLANT" heading in the technical voice. A short specimen word or letter row leans progressively further at each step. The panel is built static, showing the six lean steps as fixed settings; no slider drives it and the lean does not animate.

## Chat fragments

A short run of chat-style fragments, set small and informal against the instrument panels, including exactly: "is this Milo? :—)". The fragments sit in plain message-like blocks without avatars or timestamps. They are static text; no chat opens and nothing can be typed.

## Character-set specimen

The character set is presented under three headings, exactly: "BASIC LATIN", "EXTENDED" and "NUMBERS AND PUNCTUATION". Under each heading is a specimen block of characters set in the display face in a loose grid: uppercase and lowercase Latin under the first, accented and extended Latin under the second, digits and punctuation marks under the third. Only the headings were transcribed; the character blocks are generic specimen material and are not claimed as a verbatim transcription. The blocks are static.

## Try, buy and manual links

A row of three large links, exactly: "TRY", "BUY" and "MANUAL", set in the display face at specimen size, separated by hairlines. They are inert labels; their destinations were not recorded and no pages are built for them.

## Credits and footer items

A footer area of small technical-voice blocks. "CREDITS" carries the line, exactly: "Design by Ana Serra, Tomas Lindqvist, Mara Voss. Production by Circuit Typeworks." "WEBSITE" appears as a heading only. "FREE TRIALS" carries, exactly: "Download all trial fonts". "LICENSE" appears as a heading only. "CUSTOMIZE" carries, exactly: "Let's work together. Contact us at hello@circuit-typeworks.example". The footer also carries the two wordmarks, exactly: "CIRCUIT GROTESK" and "CIRCUIT TYPEWORKS". All items are static; no destination was recorded for any of them.

## Other minisites list

A list headed, exactly: "OTHER MINISITES", containing nineteen entries in this order: "CIRCUIT FJORD", "CIRCUIT MERIDIAN INTL", "CIRCUIT CANON", "CIRCUIT CINE", "CIRCUIT BALTIC", "CIRCUIT ERA", "CIRCUIT FLARE", "CIRCUIT FLEX", "CIRCUIT HAPTIC", "CIRCUIT MARU", "CIRCUIT PANTHEON", "CIRCUIT PLANAR", "CIRCUIT PRESS", "CIRCUIT SECTRA", "CIRCUIT STANDARD", "CIRCUIT SUPER", "CIRCUIT ULTRA", "CIRCUIT WALSHEIM" and "CIRCUIT ZIRCON". They are set as a plain column of small monospace links. Only the first entry, "CIRCUIT FJORD", is functional: it opens the second typeface view. The remaining eighteen are inert labels; their destinations were not recorded.

## Type tester

A type-tester panel with a large editable-looking specimen line reading, exactly: "Coming in loud & clear", set in the display face. Beneath it are five labelled slider controls, exactly: "TONE", "WGHT", "SLNT", "SIZE" and "COLOR", each a thin track with a knob, plus two further controls, exactly: "RESET" and "← EDIT". The sliders and controls are built static and inert; no live type-tester behaviour was verified, no slider positions were recorded, and dragging a knob does not change the specimen line. A small toggle switch sits with the controls; its knob is the one element here with a measured transition (see the motion table), but the toggle itself switches nothing.

## Postcard form

The final panel is a postcard form headed, exactly: "WHO SHOULD WE SEND IT TO?" It contains labelled fields in this order, exactly: "Name", "Address", "Address 2", "City", "State / Province", "Post Code" and "COUNTRY", followed by the agreement line, exactly: "MY MESSAGE IS FRIENDLY AND NON-POLITICAL. I AGREE TO THE TERMS & CONDITIONS ." — including the space before the final full stop, as written. The submit button reads, exactly: "SEND POSTCARD" and is built disabled, as seen. The form was not submitted and its behaviour was not verified; it accepts no input handling, validation or confirmation. The lower postcard area rendered largely blank in one deep-scroll capture and was not fully recorded, so keep the panel plain and do not invent additional fields, imagery or copy below the button.

## Bottom ruler bar

A horizontal ruler styled as a frequency scale is pinned to the bottom of the viewport for the entire scroll: a hairline-bordered off-white bar carrying the ruler text "CRCT 87.8 MONO 91.2 SEMI 95.6 POLY 97.7 INFO 99.2" in small dark-green monospace, with the "TYPE TESTER", "TRY" and "BUY" buttons at its right end. It stays fixed while the page scrolls beneath it, but it is not perfectly still: captured motion shows the bar sliding vertically away and returning during scrolling, on a 300ms transform transition. Reproduce that behaviour — the bar translates down out of view and back on the 300ms timing — without inventing a precise scroll threshold, which was not recorded.

## Second typeface view

The second view contains one recorded element: a large headline, exactly: "Circuit Fjord", set in a contrasting serif-leaning display voice at specimen size on the off-white ground. Nothing further was recorded for this view — no panels, copy, navigation or footer — so nothing further is built, beyond a plain back affordance returning to the homepage. A loading screen was seen while this view loaded; it is not built, and the headline simply rests in its final state.

## §8A Motion Table

Rendered capture (desktop 1440×900 and mobile 390×844, stepwise scroll with hover at each step) takes priority, then measured stylesheet values. The capture recorded 106 desktop events and 41 mobile events, with 32 looping animations running at every snapshot on both viewports. No variable-font axis animation was captured: if the letterforms morph between tones, weights or slant in the live design, that change is script-driven through style values rather than through the animation system, and it was not observed, so it is reported as not recorded and not built. Hovering across 139 targets produced no new animations beyond the divider glide and the ruler-bar slide described below.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Indicator dot blink | load, continuous | small SVG circles, bright pink fill | fill blinks on and off in hard steps | 400ms | 0ms | steps(1) per keyframe | blink: 0% and 49% pink, 50% and 100% off | Rendered — 6 dots, infinite, both viewports; build it |
| Ping marker | load, continuous | small span markers | expands to twice its size while fading to transparent | 1000ms | 0ms | cubic-bezier(0, 0, 0.2, 1) | ping: by 75%–100% opacity 0, scale 2 | Rendered — 2 markers, infinite, both viewports; build it |
| Circuit rectangle loop | load, continuous | 20 small SVG rectangles in circuit artwork | looping cycle; animated property not identified (opacity and transform sampling showed no change) | 1200ms | 0ms | linear | script-driven, keyframes not recorded | Rendered — infinite, both viewports; build as a gentle stroke/fill cycle at this duration |
| Circuit path loop | load, continuous | 4 SVG paths in circuit artwork | looping cycle; animated property not identified | 600ms | 0ms | linear | script-driven, keyframes not recorded | Rendered — infinite, both viewports; build as a gentle stroke/fill cycle at this duration |
| Ruler bar slide | scroll | bottom ruler/navigation bar | translates vertically down out of view and back | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) | none | Rendered — repeated during scroll, both viewports; exact scroll threshold not recorded |
| Divider handle glide | scroll/hover, desktop only | draggable vertical divider handle with magenta centre line | horizontal position (left) glides | 150ms | 0ms | cubic-bezier(0, 0, 0.2, 1) | none | Rendered — 47 events on desktop, absent on mobile where the handle is hidden; build the glide, dragging itself not verified |
| Loading veil fade | load | full-page loading veil | opacity fades out, then visibility switches off | 400ms | 800ms (visibility part) | ease (opacity), linear (visibility) | none | Rendered and measured — but not built; the hero rests fully formed and no loading screen is reproduced |
| Toggle knob | click | type-tester toggle switch knob | transform | 200ms | not recorded | not recorded | none | Measured in stylesheet only, not rendered; controls built static, transition may be kept on the knob |
| Send overlay opacity | not recorded | postcard send overlay submit element | opacity change | 150ms | not recorded | not recorded | none | Measured in stylesheet only, not rendered; button built disabled and static |
| Hero load | load | giant letters and grid overlay | appear fully formed | not recorded | not recorded | not recorded | none | Observed — no staged entrance distinguishable; built in final state |
| Scroll panels | scroll | page panels | appear as scrolled into view | not recorded | not recorded | not recorded | none | Observed — no distinct fade/slide timing verified; built in final state |
| Hover header buttons | hover | "TYPE TESTER", "TRY", "BUY" | no clearly visible change | not recorded | not recorded | not recorded | none | Observed — built static |
| Tone/weight live change | hover/click | giant letters | whether letters change tone or weight live | not recorded | not recorded | not recorded | none | Not verified — no axis animation captured; selector built static, hero in default tone |
| Postcard submission | submit | postcard form | form behaviour | not recorded | not recorded | not recorded | none | Not verified — not submitted; button built disabled |
| Second view loading screen | load | second typeface view | loading screen seen, then headline | not recorded | not recorded | not recorded | none | Observed — loading screen not built; headline rests in final state |

## Responsive

Responsive behaviour was captured at two viewports but not visually verified in detail, so this section reports only what the capture establishes. The page is very long on both: roughly 31,454px tall at 1440×900 desktop and roughly 21,943px at 390×844 mobile, so the mobile layout is substantially more compact rather than simply stretched. The same 32 looping animations — 6 blinking dots, 2 ping markers, 20 circuit rectangles and 4 circuit paths — run on mobile with identical durations, and the bottom ruler bar slides on the same 300ms transition. The draggable vertical divider handle is desktop-only: it is hidden at mobile width and its 150ms glide never fires there. Beyond this, the exact mobile arrangement of the panels, the hero letter size, and whether side-by-side panel rows stack were not recorded; build the mobile view as a single column of the same panels in the same order, with the giant letters scaled to the viewport width and the ruler bar still pinned, and do not claim finer fidelity than that.

## What does not exist

- No loading screen or preloader is built on either view, although a fading veil and a second-view loading screen were observed; both views rest in their final visible state.
- No banner, popup, chat widget, award badge or consent prompt appears anywhere.
- No live tone, weight or slant change is built: the selector, slant panel and type tester are static, and the giant letters never morph.
- No type-tester behaviour is built: sliders do not move the specimen line, "RESET" resets nothing, and "← EDIT" edits nothing.
- No postcard submission, validation or confirmation is built; the send button is disabled.
- No ticking clock, counting numbers, blinking colon, typewriter effect, autoplay, auto-scroll, scroll reveal or hover effect is built beyond the motion table.
- No pages exist for "TRY", "BUY", "MANUAL", "TYPE TESTER", "LICENSE", "CUSTOMIZE", "FREE TRIALS", "WEBSITE" or the eighteen inert minisite entries.
- No real typeface is named, loaded or downloadable, and no trial-font download actually occurs.
- No audio and no video.
- Nothing exists on the second typeface view beyond its headline and a back affordance.

## Build

Build a single self-contained page with two views switched in place. The homepage, in order: the header mark and frequency ruler with "TYPE TESTER", "TRY" and "BUY" buttons and the yellow "K" badge; the giant "CRCT" hero with grid lines, circles and blinking dots; the tone and weight selector; the broadcast message lines with their three fragments; the incoming-broadcast and signal-clarity panels; the static-styles and variable-axes panels; the letter starburst; the circuit and calibration panels with their looping SVG shapes and "(i) INFO!" buttons; the "MEDIUM IS THE MESSAGE" weight panel; the timer and number panels; the confirm panel; the packet and weight list; the slant panel; the chat fragments; the character-set specimen; the "TRY" / "BUY" / "MANUAL" row; the credits and footer items; the other-minisites list; the type tester; and the postcard form with its disabled send button. Pin the ruler bar to the bottom of the viewport with its 300ms slide behaviour, and include the desktop-only draggable divider handle with its 150ms glide. The second view shows only the "Circuit Fjord" headline and a back affordance, reached from the first minisite entry. Use only the seven palette hex values, typography by character, labelled placeholders for artwork beyond simple shapes, and the exact copy in this prompt, including its quirks: the lowercase "calibrating" and "signal received", the space before the full stop in the agreement line, and the incomplete weight list.

## Verify

- The hero reads "CRCT" in magenta at viewport-filling size, under thin grid lines and circles, and rests fully formed with no entrance animation and no loading screen.
- The ruler text reads exactly "CRCT 87.8 MONO 91.2 SEMI 95.6 POLY 97.7 INFO 99.2" in the header and the pinned bottom bar, and the bar slides away and returns on scroll over 300ms.
- Panels appear in the specified order with the exact copy, including "Hello." through "Signal detected.", "Unit ID: CTW-240", "Packet Reconstruction: 89%", "(CRC mismatch in 3 frames)", the axis ranges "TONE: 1–100", "WEIGHT: 100–900", "SLANT: 0–6", the numbers "705", "480", "0", "60", "09:16", "60:00", and "BLACK: 900", "MEDIUM: 500", "THIN: 100".
- Six pink dots blink at 400ms in hard steps, two ping markers expand and fade at 1000ms, twenty circuit rectangles loop at 1200ms and four circuit paths loop at 600ms, all infinite and all stilled under reduced motion.
- The selector, sliders, "(i) INFO!" buttons, confirm panel and inert links do nothing; the giant letters never change tone or weight; the postcard button is disabled.
- Only the first minisite entry switches views, to a page containing only the "Circuit Fjord" headline and a way back.
- Only the seven palette hex values appear anywhere; no real typeface is named or loaded; the only contact address uses an example domain.
- At mobile width the same panels stack in the same order, the loops and ruler slide still run, and the divider handle is absent.
