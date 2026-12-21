---
title: Stillhour Focus Clock
sourceUrl: https://focus.itshassco.com/
siteType: Tech & SaaS
author: tole
tags: focus-timer, digital-clock, minimal-tool, pill-controls, productivity
---

# Stillhour Focus Clock

## Role

You are a front-end developer building Stillhour, a fictional single-screen time tool that combines a very large digital clock with a calm focus timer. The whole experience lives on one quiet, non-scrolling screen. A white pill-shaped mode switcher floats in the top-left corner, two small white pill buttons float in the top-right corner, an enormous centred time display dominates the middle of the pale ground, and a small white date pill anchors the bottom-right corner. Beneath the clock, a focus panel presents a large countdown reading, three preset pills, minus and plus step controls, and a start control whose label is picked out in sky blue.

Build only that shell. There is no marketing page around the tool, no headline block, no feature grid, no pricing, no account area, no settings drawer with real options, and no second marketing view. The clock mode and the focus mode share the same corner furniture and the same pale ground; switching between them changes only the centred display and the panel beneath it. Every name, label, time, date and figure in this prompt is fictional and must be used exactly as written. Do not substitute a real product name, a real service, a real city list or a real contact detail anywhere.

## Goal

One self-contained page that feels like a desk clock left open in a quiet room: a pale light-grey ground, black oversized numerals with a friendly rounded character, white pill controls with soft shadows, mid-grey secondary labels, and one small sky-blue accent reserved for the start label and the active emphasis. Nothing competes with the numerals. The clock reading is the largest thing on screen by a wide margin, the countdown is the second largest, and every control is small, rounded and calm. Motion is minimal: the time and the countdown rest settled, mode switching settles over a rendered 350 ms spring-sampled curve, and switcher labels change colour over 200 ms ease-in-out, with no invented timing anywhere else. Where a duration was not recorded, do not invent one.

## Rules

- Use only the fictional brand, labels, times, dates and figures written in this prompt. The product is called Stillhour and nothing else is named.
- Keep the palette to the colours named in words in the palette section. No hex values are specified anywhere in this prompt, so do not add any hex value to the build at all; choose plain colour values that match the named colours.
- Type is described by character only. Do not name or load any proprietary font; use a generic rounded bold sans-serif stack for numerals and labels alike.
- Motion must follow the motion table exactly. Only the rendered 350 ms mode/panel settle and the 200 ms ease-in-out label colour change are timed; everything marked not recorded stays settled rather than inventing durations, delays or easing curves.
- Respect reduced-motion preferences: with reduced motion requested, nothing moves, rolls, fades or slides, and the settled display is shown at once. This is also the default build behaviour.
- All controls are inert placeholders unless this prompt says otherwise. Links, if any are drawn, point only to in-page anchors or to addresses ending in .example. The single contact-style address permitted is hello@stillhour.example, and it appears only if a footer line is drawn; the preferred build has no footer at all.
- No banner, popup, promotional card, download prompt, newsletter prompt, award badge or chat widget appears anywhere, on first load or later. In particular, build no consent or cookie banner of any kind, and no companion-app promotion card.
- Counts are fixed: three mode labels in the switcher, two pill buttons in the top-right corner, three preset pills, two step controls, one start control and one date pill. Keep them consistent everywhere they appear.
- The page must stay fully readable with scripting disabled. The clock reading, the countdown, the presets and the date pill are all present in the settled layout without any script running.
- Media, if any is suggested at all, is a labelled placeholder box. The preferred build uses no imagery: numerals, pills and drawn glyphs only.

# Replica Specification

## §1 Palette and type

Colours are specified in words only, and only these colours are used:

- Pale light grey: the full-screen ground behind everything. It is light enough that white pills read as lifted surfaces against it, and it never shifts to a gradient.
- Black: the oversized clock numerals, the countdown numerals, the active mode label and the primary text on white pills.
- White: the mode switcher pill, the two top-right pill buttons, the preset pills, the step controls and the date pill.
- Mid grey: inactive mode labels, the seconds numerals at reduced emphasis, secondary captions and quiet glyphs.
- Sky blue: a small accent used sparingly, principally for the start label, and for the active preset emphasis if one is shown. It never becomes a background wash and never colours the main numerals.
- Soft shadow grey: the gentle drop shadow beneath each white pill, described in words only, low and diffuse so the pills float rather than sit in boxes.

No other hues appear. There is no dark mode in the build, no coloured section band, no gradient hero and no decorative illustration colour. Borders, where they exist at all, are hairlines in a slightly deeper shade of the pale ground; most pills are separated from the ground by shadow alone. Corner rounding is generous everywhere: the switcher, the corner buttons, the presets and the date pill are fully rounded capsules, and any panel beneath the clock uses large soft corners.

Typography by character: a rounded, bold, friendly sans-serif throughout. The clock numerals are extra-large, heavy and tight, set as one centred line of hours and minutes with the seconds smaller and raised beside them. The countdown numerals are large and heavy in the same character, slightly smaller than the clock. Mode labels, preset labels and the date pill use the same family at a small semibold size with comfortable letter-spacing. Numerals are tabular so the settled figures align cleanly and the colon sits centred between hours and minutes. Nothing is set in a serif, a monospace or a display face; the friendliness comes from weight, rounding and scale alone.

Layout character: one viewport-height screen with no scrolling in the settled build. Corner furniture floats over the pale ground with generous margins from each edge. The centred display occupies the visual middle, optically slightly above true centre so the focus panel beneath it has room to breathe. Whitespace is the main material: the numerals, the pills and the date are islands on an otherwise empty ground.

## Screen shell

The shell is a single full-viewport stage on the pale light-grey ground. It does not scroll, it has no header bar, no footer, no sidebar and no page title block. Four pieces of furniture float over the ground: the mode switcher in the top-left corner, the pair of pill buttons in the top-right corner, the centred time display, and the date pill in the bottom-right corner. The bottom-left corner is deliberately empty. Margins from the viewport edges are even and generous, so the corner pieces feel placed rather than stuck to the edges.

The settled build shows the clock reading and, beneath it, the focus timer panel, so both halves of the tool are visible in one composition. In the live character of the tool the two modes are alternatives chosen from the switcher; in the build they are presented together in a calm stacked arrangement, clock first and focus panel second, with no overlap and no clipping at either captured size. Nothing else is on the stage: no logo lockup beyond the switcher, no tagline, no explanatory paragraph and no call to action beyond the start control inside the focus panel.

## Mode switcher

In the top-left corner sits a single white capsule, fully rounded, carrying three mode labels in a row and a small settings glyph at its right end. The labels read, in order, "Clock", "Focus" and "World". The active label, "Focus", is set in black semibold; the inactive labels are mid grey. Behind the active label a very pale grey inner capsule may indicate selection, keeping the emphasis quiet rather than coloured. The settings glyph is a small drawn cog or slider mark in mid grey, separated from the labels by a little breathing room; it is decorative and inert in the build, opening nothing.

The switcher is compact: its height is roughly that of a small button, its labels are small, and it never stretches across the screen. Hovering a label or the glyph gives at most a subtle emphasis, such as the label darkening toward black; no duration for that emphasis was recorded, so the build either applies it plainly or not at all, with no invented timing. Activating a label in the live character of the tool swaps the centred display between the clock and the focus countdown; in the build the labels are inert and both displays are already present in the stacked composition. No dropdown, submenu or tooltip hangs from the switcher.

## Corner pill buttons

In the top-right corner, two small white capsules sit side by side with a narrow gap between them. The first carries a simple drawn share-style glyph, suggesting sending the tool to someone else; the second carries a drawn expand glyph, suggesting a fullscreen view. Both glyphs are plain line marks in black or mid grey, centred in their capsules, with no text label beside them. The capsules match the switcher in height and shadow so the top edge of the screen reads as one family of floating controls.

Both buttons are inert placeholders in the build: the share control opens no share sheet, copies nothing and names no social service, and the expand control does not request fullscreen. Hover emphasis, if drawn, is subtle and untimed, exactly as with the switcher. No badge, counter or notification dot sits on either button, and no third button joins the pair.

## Clock display

The centre of the screen belongs to the clock. Hours and minutes are set as enormous black numerals in the rounded bold character, reading "09:41" in the settled build, with the colon centred and the whole line centred horizontally. The seconds sit beside the minutes at a much smaller size, raised toward the top of the numeral line, reading "07" in mid grey or black at reduced emphasis. The scale contrast is extreme on purpose: the hours and minutes are many times the height of the switcher labels, and the seconds are closer in size to a control label than to the main numerals.

In the live character of the tool the seconds advance once per second with a rolling-digit feel, and the minutes follow. No measured timing for that roll was recorded, so the build shows the settled reading exactly as specified and does not animate digit changes, blink the colon or count upward. There is no AM or PM marker, no weekday line above the numerals, no city name and no timezone caption; the date lives only in its corner pill. The numerals cast no shadow and carry no outline, gradient or glow.

## Focus timer panel

Beneath the clock sits the focus panel, centred on the same axis. Its centrepiece is a large countdown reading "25:00" in black rounded bold numerals, smaller than the clock but still the second-largest element on screen. The countdown is a settled figure in the build: it does not tick down, pulse, ring or change colour. No progress ring, progress bar, percentage or session counter surrounds it; the numerals stand alone on the pale ground, or on a barely lifted white panel with large soft corners if a container is needed to group the controls.

Under the countdown, the controls are arranged in one calm cluster. Three preset pills offer fixed session lengths, minus and plus step controls adjust the figure in the live character of the tool, and a start control begins the session. The cluster is centred, compact and quiet, with even gaps between its pieces and no explanatory text around it. Nothing in the panel asks for a task name, a project, a tag or any other input; there is no text field anywhere in the build.

## Presets, step controls and start

The three preset pills are white capsules with small semibold black labels reading "5 min", "10 min" and "25 min", in that order. The "25 min" pill carries the active emphasis, either a pale grey inner fill or a sky-blue label, matching the settled countdown reading. The other two presets rest in plain white with black or mid-grey labels. The pills are inert in the build: choosing one does not change the countdown figure, because the settled composition already shows the twenty-five-minute state.

Flanking or following the presets are two small round white step controls, one carrying a drawn minus glyph and one a drawn plus glyph, both in black. In the live character of the tool they nudge the session length down or up; in the build they are inert and the figure stays at "25:00". The start control is a white capsule whose label reads "Start" in sky blue semibold, the single coloured word on the screen. It is inert in the build and begins nothing. No pause, resume, reset or stop control is shown alongside it, because the settled state is the not-yet-started state. Hover emphasis on any of these controls is subtle and untimed, with no invented duration.

## Date pill

In the bottom-right corner, a small white capsule carries the date in small semibold black text, reading "Sunday, 14 June". It matches the corner buttons in height, rounding and shadow, and it sits on the same bottom margin line that the empty bottom-left corner mirrors. The date is a settled fictional figure: it does not update, open a calendar or act as a link. No year, weekday abbreviation, weather mark or holiday note joins it. The pill is the only element in the bottom half of the screen besides the focus cluster, and its quietness is part of the composition.

## Settings and secondary surfaces

The settings glyph in the switcher implies secondary surfaces in the live character of the tool, such as appearance or sound options, and the "World" label implies a list of other places and their times. None of those surfaces is part of this build. No settings drawer, modal, popover, search field, city list, sound player or theme picker is drawn, and no control opens one. If a placeholder is needed to explain the glyph, it is a labelled box reading "Placeholder: settings glyph, inert in this build", placed inside the switcher capsule rather than as a separate panel. The build never shows a form, a toggle, a slider or a list of place names.

## States and emphasis

The settled state is the only state the build must render perfectly: "Focus" active in the switcher, "09:41" with seconds "07" in the clock, "25:00" in the countdown, "25 min" emphasised among the presets, and "Sunday, 14 June" in the date pill. Hover emphasis on labels, pills and corner buttons is subtle darkening or lifting with no recorded duration. Focus-visible emphasis for keyboard users is a plain sky-blue outline around the focused capsule, drawn without animation. There are no loading states, empty states, error states, success toasts or completion celebrations in the build, and no element changes after load. A first-load promotional card is never shown in any state.

## §8A Motion Table

Motion is specified from rendered capture at desktop and mobile sizes: switching mode and settling the centred display and focus panel run as a 350 ms script-driven animation with a spring-sampled easing curve (very fast start, long gentle settle), one panel settles with a 200 ms delay, and switcher labels change colour over 200 ms ease-in-out. Everything else — the seconds advance, countdown ticking, and any first-load card — remains not recorded and is not built as motion. Rendered timings take priority over measured stylesheet values, and those over script literals. Where the table says not recorded, keep the element settled or change it plainly with no invented timing.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Seconds advance | Time passing | Clock seconds numerals | not recorded | not recorded | not recorded | The seconds were seen advancing once per second with a rolling-digit feel, but no measured timing for the roll exists, so the build shows the settled reading "09:41" with seconds "07" and does not animate digit changes. |
| 2 | Mode switching | Activating a switcher label | Centred display and focus panel | 350 ms | 0 ms (one panel 200 ms) | spring-sampled curve, fast start and long settle | Rendered at both sizes as a script-driven animation on the display row and side panel. The build presents both displays in one stacked composition; if labels are wired, the change settles over exactly this timing. |
| 3 | Hover and active emphasis | Hover or activation | Switcher labels | 200 ms | 0 ms | ease-in-out | Rendered colour transition on the switcher buttons at both sizes. Corner buttons, preset pills, step controls and the start control keep plain emphasis with no invented duration. |
| 4 | Countdown ticking | Session running | Countdown numerals | not recorded | not recorded | not recorded | The settled build is the not-yet-started state reading "25:00". No ticking, pulsing or completion motion is built. |
| 5 | First-load card appearance | Page load | Promotional card | not recorded | not recorded | not recorded | A promotional card belongs to the live character of the tool on first load only. It is never replicated in this build, in any state, with any timing. |

A secondary bottom sheet on the live tool slides in and out over 500 ms at mobile size; that surface is not part of this build and the timing is recorded here only so it is not transferred onto the clock, countdown or pills. No other motion exists. There is no intro sequence, no splash animation, no parallax, no scroll reveal, no marquee, no counting-up statistic, no cursor follower and no page-transition effect. Anything not listed above rests in its final state from the moment the page loads.

## Responsive

The layout is claimed only where it was evidenced. The shell was observed at a desktop size; narrow-screen behaviour was not verified in observation, and served rules include a narrow-width layout switch whose exact result was not seen. The build therefore follows the composition rules below and treats them as the specification at both a wide desktop viewport of 1440 × 900 and a narrow phone viewport of 390 × 844, without claiming that either rendering was captured from the live tool.

At desktop width: the switcher sits top-left, the two corner buttons top-right, the clock numerals dominate the centre at display size with the raised seconds beside them, the focus panel centres beneath the clock with its preset, step and start cluster in one row or a compact two-row cluster, and the date pill anchors the bottom-right. The screen does not scroll and the bottom-left corner stays empty.

At phone width: the numerals scale down so "09:41" and "25:00" fit within the margins without clipping or wrapping, the seconds remain smaller and raised, and the corner pills stay in their corners, shrinking only as far as their labels require. The switcher keeps all three labels on one line; if space is tight, label size steps down before any label is dropped. The preset, step and start cluster may wrap into two centred rows, presets first and step-plus-start second, rather than squeezing into illegibility. The date pill stays bottom-right and may shorten to the same full text at a smaller size; it never moves to the centre. Nothing scrolls horizontally, tap targets stay comfortably large, and the pale ground, white pills and sky-blue start label are unchanged. Behaviour at widths between these sizes follows the same rules with fluid numeral scaling.

## What does not exist

- No consent or cookie banner of any kind, and no popup, promotional card, download prompt, toast or newsletter prompt in any state, including first load.
- No marketing sections: no hero headline, feature grid, testimonial, pricing table, logo wall or footer columns around the tool.
- No account, login, sign-up, checkout, search or booking interface.
- No working form, text field, toggle, slider, file input or submit button; the settings glyph and the "World" label open nothing.
- No settings drawer, city list, sound player, theme picker or secondary panel of any kind.
- No embedded video, audio, map or social feed; no sound ever plays, and any suggested media is a labelled placeholder box.
- No real brand names, real people, real places list or real contact details anywhere; every name, time, date and figure is the fictional one given in this prompt, and any address ends in .example.
- No dark mode, gradient ground, decorative illustration or coloured section band.
- No intro splash, loading percentage, parallax, scroll-jacking, marquee, cursor follower or page-transition effect.
- No pause, resume, reset or stop control beside the start control, and no progress ring or bar around the countdown.

## Build

Build one self-contained page with embedded styles and, at most, a small amount of embedded script that is not required for the settled layout to appear. Load no external fonts, images, scripts or stylesheets. Use a generic rounded bold sans-serif stack for numerals and labels. Use only the colours named in words in the palette section, and write no hex values anywhere in the build. Draw the settings, share, expand, minus and plus glyphs as simple shapes or text glyphs in black or mid grey; do not copy any icon artwork. Keep every label, time, date and count exactly as written: three mode labels, two corner buttons, "09:41" with seconds "07", "25:00", presets "5 min", "10 min" and "25 min", one sky-blue "Start", and the date pill "Sunday, 14 June". Present the clock and the focus panel in one stacked composition on a non-scrolling pale stage. Implement no animation or transition timing, because none was recorded for any visible element; hover emphasis, if present, is plain and untimed. Honour reduced-motion preferences by keeping everything settled, which is already the default. Make sure the page is fully readable and correctly laid out with scripting disabled.

## Verify

Check the finished page against this list before calling it done:

- The stage is one non-scrolling pale light-grey screen with no header bar, footer, sidebar or marketing section, and the bottom-left corner is empty.
- The top-left white capsule carries "Clock", "Focus" and "World" with "Focus" active in black, the others in mid grey, and a small inert settings glyph at its right end.
- The top-right corner holds exactly two small white pill buttons with drawn share and expand glyphs, both inert, with no badge or third button.
- The clock reads "09:41" in enormous black rounded numerals with smaller raised seconds reading "07", no AM or PM marker, no city name and no blinking colon.
- The focus panel beneath the clock reads "25:00" in large black numerals, settled and not ticking, with no progress ring, bar or percentage.
- The preset pills read "5 min", "10 min" and "25 min" with the twenty-five-minute preset emphasised; the minus and plus step controls flank the cluster; the start capsule reads "Start" in sky blue; all are inert.
- The bottom-right date pill reads "Sunday, 14 June" and opens nothing.
- No banner, popup, promotional card, form, settings drawer, city list, embedded media or external request exists anywhere on the page, and any address ends in .example.
- No hex value, proprietary font name, real brand name or real contact detail appears anywhere in the build; colours match the words in the palette section.
- No animation or transition timing is implemented for any visible element, hover emphasis is plain or absent, and reduced-motion preferences change nothing because everything is already settled.
- At 1440 × 900 and at 390 × 844 the composition matches the responsive section: corner pills stay in their corners, numerals fit without clipping, the control cluster wraps rather than squeezes, and nothing scrolls horizontally.
- With scripting disabled, the clock, countdown, presets, start control and date pill are all present and readable in the settled layout.
