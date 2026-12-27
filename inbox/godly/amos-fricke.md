---
title: Studio Lumen Vale — Motion and Still Portfolio
sourceUrl: https://saf.world
siteType: Portfolio & Agency
author: tole
tags: [portfolio, webgl, minimal, monochrome, motion]
---

# Studio Lumen Vale — Motion and Still Portfolio

## Role

You are a front-end developer and creative technologist building a single-viewport portfolio for a fictional image-making studio that produces short product films and still photographs. You work with a full-bleed WebGL-style canvas stage, a small floating control bar docked to the bottom centre, a collapsing wordmark, filter links, an archive list view, and a project detail state with video playback controls. Every photograph and film is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of a gallery that has been reduced to almost nothing: a black void, one large moving or still image at a time, and a single line of tiny uppercase type that quietly operates the whole site. The visitor arrives at a centred start state, presses "Enter", and is dropped into a scrollable sequence of projects. Scrolling, dragging, or using the previous/next zones moves between projects; the current project title blinks in beside the wordmark; a plus button expands the control bar upward to reveal studio links, contact details, and Motion / Still / Archive filters; opening a project switches to a detail state with a circular next-project preview, edge navigation, and a small play/pause pill when the project is a film. Success means the interface feels weightless and precise: everything is 10–14px type, black on white or white on black, and every movement is a short, heavily eased glide, a hard blink, or a slow pulse. Nothing decorative is added. If an element does not help the visitor move between images, it does not exist.

## Rules

- Fictional content only. The studio is "Studio Lumen Vale", run by the fictional photographer-director "Maren Vale". Invent every client, product, project title, credit, place, and date. Do not use any real brand, real studio, real person, real product, or real place name anywhere in the interface, the code comments, or the placeholder labels.
- All media are labelled placeholder boxes, for example `[VIDEO PLACEHOLDER — rotating glass perfume bottle, 16:9]`, `[IMAGE PLACEHOLDER — matte black electric coupe, side profile]`, `[IMAGE PLACEHOLDER — ceramic table lamp on stone plinth]`. Placeholder boxes may carry a subtle animated gradient or a slow scale so motion can be judged, but they must remain clearly labelled placeholders.
- Any email, phone-style string, or link shown in the interface must be fictional and use a `.example` address, for example `hello@lumenvale.example`, `https://lumenvale.example/info`, and `https://social.lumenvale.example/studio`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, newsletter modal, chat widget, or tracking prompt of any kind, even as a visual imitation.
- No proprietary font names. Describe and implement type by character only (see §1) using a system sans-serif or an openly licensed grotesque equivalent.
- Colour is restricted to the measured palette in §1: black, white, and opacity variations of those two. Do not invent accent colours, greys as hex values, or brand colours. Intermediate tones come only from opacity over black or white.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- The stage never scrolls like a document in overview and detail states: the body is fixed, overflow is hidden, and overscroll is contained. The archive state is the one exception and may scroll its list.
- Sound is off by default and nothing autoplays audibly. Film placeholders may animate silently; a play/pause control toggles their motion state.
- The whole experience must remain usable with a keyboard, with touch, and on a 390px-wide phone. Hover-only effects need tap and focus equivalents.

# Replica Specification

## §1 Palette and type

Measured palette — exactly two colours; everything else is opacity:

| Role | Hex | Usage |
|---|---|---|
| Void / ink | `#000000` | Page background, text and controls on light imagery, inset outline of the playback pill |
| Paper / light ink | `#ffffff` | Text and controls on dark imagery, playback pill fill at 75% opacity |

Opacity system measured from the reference: secondary type sits at 45% white on dark backgrounds and 55% black on light backgrounds; inactive archive titles sit at 40% opacity and rise to 100% on hover; connector hairlines between filter links sit at 30% opacity; the pulsing "Enter" label oscillates between 35% and 100% opacity; the collapsed wordmark initials sit at 45% opacity; the bottom fade over the archive list is a black gradient built from stepped opacity stops (roughly 0%, 2%, 7%, 16%, 26%, 38%, 50%, 62%, 74%, 84%, 93%, 98%, 100%) across a 10rem-tall strip. The interface inverts as a whole: when the current image is light, a "light background" state flips all chrome from white to black; when it is dark, chrome is white. The flip is a colour transition, not a theme toggle the visitor controls.

Type character, one voice only:

- A neutral grotesque sans-serif, weight 400 everywhere — there is no bold, no italic, and no display size anywhere in the chrome. Hierarchy is created by position, opacity, and blinking, never by size or weight.
- Base size 12px with 16px line-height. At viewport widths of 1200px and above it rises to 14px / 18px. At 480px and below it drops to 10px / 14px. These are the only three steps; do not add fluid scaling between them.
- Uppercase labels (wordmark, project titles, filters, Enter, Play/Pause) use letter-spacing 0.075em. Sentence-case or mixed text (contact lines, credits, descriptions) uses 0.05em. Both values were measured repeatedly; keep them exact.
- Text is antialiased, kerning is normal, common ligatures are on, and text selection is disabled across the stage and chrome.
- The only large type permitted is inside placeholder labels and the archive's long-form fallback text, which may use viewport-relative sizing around 3.5–5vw. The chrome itself never exceeds 14px.

Layout constants measured from the reference: the floating control bar is at most 576px wide (48 times the base font size), centred horizontally, 32px above the bottom edge on desktop, 16px on small screens, 12px on very small screens. Its collapsed height is one line of type plus vertical padding (16px above and below at base size, 20px at the large step, 14px at the small step, 12px at the smallest), and it is clipped with a 6px corner radius so only the bottom line shows when collapsed. Horizontal padding inside the bar is 22px at base, 26px at the large step, 16px on small screens, 14px at the smallest. The wordmark sits bottom-left inside the bar, the current project title sits on the same baseline offset to the right of it, and the plus/close control sits bottom-right as a 28px square. Corner radius elsewhere is either 6px (bar, playback pill) or 50% (circular thumbnails, next-project preview, scroll indicator). There are no drop shadows in the chrome except the 1px inset outline on the playback pill.

## §2 Start gate

On load the visitor sees a black stage with the control bar lifted to the vertical centre of the viewport. The bar shows the full wordmark "STUDIO LUMEN VALE" at the left of its baseline and a pulsing "ENTER" label at the right. The pulse is an 800ms linear infinite opacity oscillation between 35% and 100% (measured in both viewports; see §8A). Behind the bar, the first project placeholder may already be present but dimmed or not yet revealed; the exact pre-enter image treatment was not recorded, so keep it near-black and quiet.

Pressing Enter (click, tap, Enter key, or Space when focused) starts the experience: the bar glides from centre to its bottom dock over 550ms with the signature easing `cubic-bezier(0.22, 1, 0.36, 1)` after a 100ms delay, the Enter label disappears, the current project title fades in beside the wordmark, and the first project becomes fully visible. Do not add a percentage counter, a logo animation, or a "scroll" hint beyond what is specified here. A 1px loading line may appear along the bottom of the bar while assets report progress; its fade is 550ms (measured), and it must be driven by real loading state or omitted entirely — never fake a progress value.

## §3 Canvas stage and project sequence

The stage fills the viewport and shows one project at a time as a full-bleed placeholder. Projects form a vertical sequence: scrolling (wheel, trackpad, touch drag, or arrow keys) moves through them with a custom scroller rather than native page scroll. Measured behaviour to reproduce:

- Each project item animates in over 600ms with an ease-out-expo character and out over 300ms with an ease-in-quart character (script-measured settings; the exact transform/scale pairing per item was not separately recorded, so use a restrained scale-from-0.25-to-1 plus opacity interpretation only if it stays subtle — the measured settings include a scale range of 0.25 to 1).
- A discrete scroll step animates over 800ms with `cubic-bezier(0.3, 0, 0, 1)`.
- When scrolling stops near a project boundary, the stage snaps to the nearest project over 1000ms after a 200ms delay, same easing, only if the resting position is within a quarter (in one configuration) to a half (in another) of a step from that project.
- The sequence is long: build at least 24 fictional projects so scrolling feels like an archive, alternating film and still placeholders. Suggested fictional titles, all uppercase in the interface: "AURELIA MOTORS — NIGHT COUPE", "VELMARA PARFUM — GLASS STUDY", "ORTO CERAMICS — KILN SERIES", "HALDEN AUDIO — MONOLITH SPEAKER", "SORA WATCHES — TITANIUM CASE", "BRUMA SKINCARE — MONOCHROME SET", "KAVEL FURNITURE — OAK CHAIR", "NORDLYS LIGHTING — PENDANT No. 4", "TESSA FOOTWEAR — COURT SHOE", "ALMAR HOTELS — LOBBY FILM", "PIETRA STONE — QUARRY STILLS", "VANTIQ BIKES — CARBON FRAME", "LUMEN VALE — SELF PORTRAIT TEST", "OSTRA GLASS — VASE TRIO", "MERIDIAN AIR — CABIN DETAIL", "FJORDA TEXTILES — WOOL BLANKET", "CALDER TOOLS — STEEL SET", "IRIS OPTICS — FRAME STUDY", "SOLENNE JEWELLERY — RING No. 9", "HAVEN KITCHENS — MATTE CABINET", "RUNE PERFUMERY — SMOKE BOTTLE", "ATELIER BRUN — LEATHER BAG", "KOPA COFFEE — ROAST FILM", "LINDQVIST MARINE — HULL DETAIL", "VERDE PLANTS — GREENHOUSE", "OMBRA SUNGLASSES — ACETATE", "STEN BATHROOMS — BASIN", "AERO DYNAMICS LAB — WIND TUNNEL".
- As each project becomes current, the title beside the wordmark updates and blinks (see §5), and the chrome colour inverts if the new placeholder is light. Alternate placeholder brightness deliberately so the inversion is demonstrable: roughly a third of the placeholders should be light-toned.
- Film placeholders animate silently (slow pan or scale inside the box) and expose the playback pill from §7; still placeholders are static except for the item in/out animation. A small circular scroll indicator may appear at top centre on touch devices (see §8); on fine-pointer devices it is hidden.

## §4 Floating control bar — collapsed and expanded

The bar is the site's only persistent navigation and has three positions: centred (start gate, §2), bottom-collapsed, and bottom-expanded.

- **Collapsed**: only the baseline row is visible — wordmark left, current title centre-left, plus control right. The rest of the bar's content is clipped away by the 6px-radius clip, not removed from the layout, so expansion is a reveal rather than a reflow.
- **Expanded**: pressing the plus control expands the clip upward over 550ms with `cubic-bezier(0.22, 1, 0.36, 1)`, revealing the content column (§6) above the baseline. The plus icon's two 15px hairlines (13px on small screens) rotate and crossfade into a close affordance: icon transform 275ms, hairline transform 137.5ms, same easing; on hover with a fine pointer each hairline stretches to scaleX 1.25. Pressing again collapses the bar with the same timings in reverse.
- The bar's own movement between centre and bottom, and its clip expansion, share the 550ms position duration and signature easing. Its opacity changes use 350ms. Content inside fades in at 350ms with a 412.5ms delay when it becomes current (measured), so text arrives after the bar has mostly settled.
- The bar never exceeds 576px wide; on narrow screens it spans the width minus 16px margins (12px at the smallest step). It floats above the stage with no background fill of its own in collapsed state; expanded content sits directly over the image, relying on the chrome colour inversion for legibility. Do not add a frosted panel, border, or shadow that was not measured.

## §5 Wordmark collapse and current title

The wordmark is three words, each split into an initial letter and the remainder: "S[tudio] L[umen] V[ale]" rendered as "STUDIO LUMEN VALE" in the expanded state. When the bar is in its working state the wordmark collapses to its initials: the second word slides left by 4.5em and the third by 8.15em (measured offsets; tune only if your fictional wordmark's letter widths differ, and note the change), the remainder letters fade out over 275ms after a 220ms delay, the initials fade over 385ms to 45% opacity, and each word's transform runs 385ms with the signature easing. Expanding the bar or returning to the start state reverses the collapse with the same durations. The effect should read as the name folding into a monogram, freeing the baseline for the project title.

The current project title occupies the baseline to the right of the collapsed monogram, inset roughly 7 font-size units from the left edge of the bar (6.5 units on small screens) and 4.5 units from the right (4 units on small screens), single line, ellipsis on overflow, uppercase, 0.075em tracking. When it changes it fades in over 350ms after a 200ms delay and blinks: a 90ms steps(1) opacity blink, two iterations, hard on/off with no fade between states. That blink is the site's signature confirmation signal and recurs on filter activation (four iterations there). Do not soften it into a fade.

## §6 Expanded content — links, contact, filters

The expanded column contains, top to bottom:

1. **Studio links row**: "Info", "Contact", and an external social link labelled with the fictional handle, laid out as a flex row with 2em right padding per link, secondary-opacity type that rises to full opacity on hover with a 100ms colour transition. The row has 32px vertical margins (two line-heights). These links switch the bar's content state or open the fictional `.example` destinations; they do not leave the single-page experience in the replica.
2. **Contact block**: the fictional phone-style line `+00 000 000 0000` and `hello@lumenvale.example`, stacked, same 12px/16px type, 0.05em tracking, 32px vertical margins. Hovering raises opacity to full over 100ms.
3. **Filter row**: "ALL — MOTION — STILL — ARCHIVE", uppercase, 0.075em tracking, flex row, each item separated by a 1em-wide, 1px-tall connector hairline at 30% opacity positioned in the gap (the first item has no connector). The current filter is full opacity; activating a filter blinks it four times at 90ms steps(1) and re-filters the stage sequence (Motion shows only film placeholders, Still only stills, All shows everything). "Archive" switches to the archive list state (§9) instead of filtering the stage.
4. **Info state**: choosing "Info" replaces the column with a short fictional studio statement (two or three sentences: what the studio makes, where the fictional studio sits, who runs it) plus a credits list of label/text pairs in two columns — label at 50% width on small screens, text taking the remainder. Keep copy plain and factual in tone; no marketing superlatives.
5. **Detail state content**: when a project is open (§7), the column instead shows the project description and credits, with bottom padding of one line-height. Only one content state is visible at a time; switching fades at 350ms with the 412.5ms delay when arriving.

A back arrow (28px square, 22px hairline shaft with a 6px chevron, 20px/4px on the smallest screens) appears at the bar's bottom-left in detail and archive states. Its hairlines transition transform over 137.5ms; on hover the shaft stretches to scaleX 1.175 and the chevron shifts left 3px, both with the signature easing.

## §7 Project detail and video playback

Opening the current project (clicking the stage, pressing Enter on the title, or tapping the title) enters the detail state:

- The placeholder remains full-bleed; the bar shows the detail content (§6) when expanded and the project title on the baseline when collapsed. A "Next Project" title may occupy the baseline in place of the current title when the visitor is at the end of a project, using the same insets and ellipsis rules.
- **Edge navigation**: invisible previous/next zones occupy the left and right edges of the stage on fine-pointer devices (hidden on touch and at 640px and below), with the custom cursor (§8) signalling direction. Clicking advances or returns one project with the 800ms scroll animation.
- **Circular next preview**: a 108px circle (88px at 640px and below) centred horizontally near the top of the stage shows the next project's placeholder thumbnail, clipped to a circle. On hover with a fine pointer its inner image scales to 1.2 over 200ms. Clicking it opens the next project. It fades with the chrome opacity timing (350ms).
- **Playback pill**: for film projects, a centred pill 100px wide and 34px tall, 6px radius, white at 75% opacity with a 1px inset black outline, labelled "PLAY" or "PAUSE" in uppercase 0.075em type, vertically centred in the pill. The pill's container spans 40% of the viewport width and 50% of its height, centred, as a generous hit area (100px wide on small screens); the pill itself is centred inside it. While the film placeholder is playing and the pointer is elsewhere, the pill fades out; hovering the stage brings it back. Toggling swaps the label and starts or freezes the placeholder's internal motion. The exact pill fade duration was not separately recorded; use the 350ms chrome opacity timing and mark it as an estimate in code.
- Detail prev/next buttons also exist as small labelled controls for keyboard and assistive use ("Prev" / "Next"), visually quiet, reachable by Tab in a logical order.

## §8 Custom cursor and scroll indicator

On fine-pointer devices the native cursor is augmented or replaced by a small ring system drawn as vector shapes: a ring that follows the pointer, a hover state that expands the ring's radii and opacity over 300ms with an ease-out-quint character, a "next" state and "previous" state that reveal directional marks, a "video" state over film placeholders, and a scroll indicator mark whose clip-path opens over 200ms while scrolling. Colour changes of the ring and its parts (to match light or dark imagery) run 250ms linear; show/hide of parts runs 250ms linear; some micro-parts use 200ms and 100ms linear (script-measured). The ring must never lag so far behind the pointer that clicking feels disconnected, must hide when the pointer leaves the window, and must be completely absent on touch devices.

On touch devices a circular scroll indicator appears at top centre instead: 42px across (30px at 680px and below, 24px at 480px and below), 26px from the top (14px on small screens), sliding down from translateY(-4rem) when visible. Its transform runs 250ms with `cubic-bezier(0.76, 0, 0.24, 1)` and its opacity 500ms linear (both measured on the mobile viewport). It contains a meter arc suggesting progress through the sequence; the exact arc mapping was not recorded, so map it to overall sequence progress and note the estimate. It hides while the visitor is idle in the detail state and while any overlay content is open.

## §9 Archive list

Choosing "Archive" replaces the stage with a scrollable index of all projects on black:

- The list container has 1rem padding with 8rem bottom padding (12px sides at 640px and below), fades in over 450ms, and carries the stepped black gradient fade (§1) fixed across its bottom 10rem so rows dissolve under the floating bar.
- Each row is a flex line: a 1.75rem circular thumbnail placeholder at the left (2rem on small screens, nudged down slightly), then title (50% width, uppercase, 40% opacity), year (6rem column), type "Motion"/"Still" (8rem column), and a subtitle taking the remaining width. Row minimum height is 1.75rem with 0.75rem vertical padding and 3rem left padding to clear the thumbnail (2.75rem on small screens, where the row wraps and the title takes the full width at full opacity, and year/type/subtitle drop to 0.5rem uppercase).
- On hover with a fine pointer, the row's text rises to full opacity with a fast 50ms transition, and after a 450ms delay a preview strip expands to 7rem tall over 450ms with the signature easing, revealing a horizontally scrollable row of placeholder stills; the strip's inner content fades in with a 650ms delay. Moving the pointer away collapses the strip with the same height timing. The delay is deliberate: casual pointer passes must not trigger previews.
- Clicking a row opens that project in the detail state and returns the bar to its working position. The back arrow returns to the overview sequence at the same project.
- Years and subtitles are fictional, for example "2024 — Launch film, 45 seconds" or "2023 — Campaign stills, set of six". No prices, no client logos, no external links in rows.

## §10 Light/dark inversion and idle behaviour

The chrome continuously adapts to the imagery beneath it. Each placeholder declares itself light or dark; when the current project changes, all chrome (bar text, wordmark, title, filters, icons, cursor ring, indicator) flips between white and black. Colour transitions are short: 100ms for link hovers, 250ms linear for cursor parts, and the general chrome colour change was not separately timed — use 250ms and mark it as an estimate. Secondary type keeps its 45%/55% opacity relationship in both states.

After a period without pointer or scroll activity in the detail state, secondary chrome (scroll indicator, playback pill) fades away, leaving only the image, the baseline row, and the title. Any movement, tap, or key press restores it. The idle timeout duration was not recorded; choose a restrained value around a few seconds and mark it as an estimate. The baseline row and wordmark never idle-hide.

## §8A Motion Table

Evidence priority: rendered animation events first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it. Loader progress-bar ticks and privacy-notice transitions observed during capture are artifacts of loading/consent machinery and are excluded from the genuine motion counts and from this specification; no consent UI is replicated.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Enter label, start gate | Opacity pulse 35% ↔ 100%, infinite | 800 | 0 | linear | Rendered, desktop + mobile |
| 2 | Current title / current filter, change | Hard blink, opacity on/off, 2 iterations | 90 per blink | 0 | steps(1) | Rendered, desktop + mobile |
| 3 | Filter link, activation | Hard blink, 4 iterations | 90 per blink | 0 | steps(1) | Stylesheet measured |
| 4 | Control bar, centre → bottom dock | Transform glide | 550 | 100 | cubic-bezier(0.22, 1, 0.36, 1) | Rendered + stylesheet |
| 5 | Control bar, expand / collapse | Clip-path reveal upward | 550 | 0 | cubic-bezier(0.22, 1, 0.36, 1) | Rendered + stylesheet |
| 6 | Wordmark, load | Opacity fade in | 350 | 0 | ease (effect-level) | Rendered, desktop + mobile |
| 7 | Loading line container, load | Opacity fade | 550 | 0 | ease (effect-level) | Rendered, desktop + mobile |
| 8 | Wordmark words, collapse | Transform slide left (-4.5em / -8.15em) | 385 | 0 | cubic-bezier(0.22, 1, 0.36, 1) | Rendered mobile + stylesheet |
| 9 | Wordmark initials, collapse | Opacity to 45% | 385 | 0 | ease (effect-level) | Rendered mobile + stylesheet |
| 10 | Wordmark remainders, collapse | Opacity fade out | 275 | 220 | ease (effect-level) | Rendered mobile + stylesheet |
| 11 | Current project title, change | Opacity fade in | 350 | 200 | ease (effect-level) | Rendered mobile + stylesheet |
| 12 | Expanded content column, arrive | Opacity fade in | 350 | 412.5 | ease (effect-level) | Rendered desktop + stylesheet |
| 13 | Plus/close control, toggle | Opacity | 350 | 0 | ease (effect-level) | Rendered, desktop + mobile |
| 14 | Plus/close icon, toggle | Transform rotate/crossfade | 275 | 0 | cubic-bezier(0.22, 1, 0.36, 1) | Rendered desktop + stylesheet |
| 15 | Icon hairlines, hover/toggle | Transform stretch to scaleX 1.25 | 137.5 | 0 | cubic-bezier(0.22, 1, 0.36, 1) | Rendered desktop + stylesheet |
| 16 | Back arrow hairlines, hover | Transform stretch / shift | 137.5 | 0 | cubic-bezier(0.22, 1, 0.36, 1) | Stylesheet measured |
| 17 | Filter / studio links, hover | Colour to full opacity | 100 | 0 | ease (effect-level) | Rendered, desktop + mobile |
| 18 | Scroll indicator, show/hide (touch) | Transform slide from -4rem | 250 | 0 | cubic-bezier(0.76, 0, 0.24, 1) | Rendered mobile + stylesheet |
| 19 | Scroll indicator, show/hide (touch) | Opacity | 500 | 0 | linear | Rendered mobile |
| 20 | Project item, enter sequence | Scale/opacity in (scale range 0.25–1) | 600 | 0 | ease-out-expo character | Script literal |
| 21 | Project item, leave sequence | Scale/opacity out | 300 | 0 | ease-in-quart character | Script literal |
| 22 | Discrete scroll step | Stage advance one project | 800 | 0 | cubic-bezier(0.3, 0, 0, 1) | Script literal |
| 23 | Scroll snap to nearest project | Settle | 1000 | 200 | cubic-bezier(0.3, 0, 0, 1) | Script literal |
| 24 | Cursor ring, hover/next/prev/video states | Radii and opacity change | 300 | 0 | ease-out-quint character | Script literal |
| 25 | Cursor parts, colour flip | Stroke/fill colour | 250 | 0 | linear | Script literal |
| 26 | Cursor parts, show/hide | Opacity | 250 | 0 | linear | Script literal |
| 27 | Cursor scroll mark, scrolling | Clip-path open/close | 200 | 0 | ease (effect-level) | Rendered desktop + stylesheet |
| 28 | Cursor micro-parts | Opacity/colour | 100–200 | 0 | linear | Script literal |
| 29 | Archive row text, hover | Opacity 40% → 100% | 50 | 0 | not recorded | Stylesheet measured |
| 30 | Archive preview strip, hover | Height 0 → 7rem | 450 | 450 | cubic-bezier(0.22, 1, 0.36, 1) | Stylesheet measured |
| 31 | Archive preview content, hover | Opacity fade in | not recorded | 650 | not recorded | Stylesheet measured (delay only) |
| 32 | Archive list container, enter | Opacity fade in | 450 | 0 | not recorded | Stylesheet measured |
| 33 | Next-project circle image, hover | Scale 1 → 1.2 | 200 | 0 | not recorded | Stylesheet measured |
| 34 | Chrome colour inversion, project change | Colour flip white ↔ black | not recorded | 0 | not recorded | Observed state change only |
| 35 | Playback pill, idle hide / hover show | Opacity | not recorded | not recorded | not recorded | Observed state change only |
| 36 | Idle timeout before chrome hides | — | not recorded | — | — | Not observed |
| 37 | Film placeholder internal motion | Pan/scale loop | not recorded | — | — | Placeholder-defined |
| 38 | Pre-enter stage image treatment | — | not recorded | — | — | Not observed |

Notes: the 550ms position duration and 350ms opacity duration are the two master chrome timings; most other chrome values are fractions of them (385 = 0.7 × 550, 275 = 0.5 × 550, 137.5 = 0.25 × 550, 412.5 = 0.75 × 550, 220 = 0.4 × 550). Implement them as derived values from one constant so the system stays coherent. The blink and pulse are the only looping or stepped motions; everything else glides.

## Responsive

Measured breakpoints: 1200px, 800px, 690px, 680px, 640px, 480px, and 360px, plus hover/pointer capability queries.

- **1200px and above**: base type rises to 14px / 18px; bar padding grows to 26px horizontal, 20px vertical (23px top, 17px bottom in expanded content); the bar's 576px cap is expressed as 48 × font-size, so it widens proportionally.
- **800px and below**: custom scrollbar elements are hidden; the stage relies on the indicator and title for position feedback.
- **690px and below**: auxiliary header navigation (if present in your build) collapses behind a 4rem square toggle at top-right; the main experience does not depend on it.
- **680px and below**: scroll indicator shrinks to 30px with 14px top margin.
- **640px and below**: bar margins become 16px; bar width is auto (full width minus margins); horizontal padding 16px; vertical padding 14px (16px top, 11px bottom); title insets tighten to 6.5 / 4 font-size units; edge prev/next zones are hidden; next-project circle shrinks to 88px; playback hit area becomes 100px wide; archive rows wrap with full-width titles at full opacity and 0.5rem metadata; archive padding becomes 12px sides; plus-icon hairlines shorten to 13px.
- **480px and below**: base type drops to 10px / 14px; scroll indicator shrinks to 24px; back-arrow shaft shortens to 20px with a 4px chevron; title insets stay at the small-screen values.
- **360px and below**: bar margins become 12px; vertical padding 12px (16px top, 9px bottom); horizontal padding 14px.
- **Pointer capability**: hover effects (archive preview, row brightening, icon stretch, next-circle zoom, link brightening) apply only under hover-capable fine pointers. On coarse pointers, edge zones and the custom cursor are removed, the top-centre indicator appears, and every action must be reachable by tap: Enter, plus/close, filters, title to open detail, playback pill, next circle, archive rows, back arrow.
- Honest limits: behaviour between 390px and 640px in landscape, foldable postures, and very tall desktop windows was not separately verified; the centred start position uses viewport-height units with a script-maintained custom property, so replicate with dynamic viewport units and test against mobile browser chrome collapsing. Keep the baseline row fully visible at every size; if the title must truncate, truncate the title, never the wordmark initials or the plus control.

## What does not exist

- No hero headline, no tagline, no about section on the stage, no services list, no pricing, no testimonials, no client logo wall.
- No cookie/consent banner, no privacy notice, no newsletter form, no chat widget, no social share buttons, no search.
- No footer, no sitemap, no blog, no news page; Info, Contact, filters, archive, and detail are states of one screen.
- No real photography, real film, real client names, or real contact details — labelled placeholders and fictional copy only.
- No accent colour, no gradients except the black archive bottom fade and placeholder-internal tones, no drop shadows in the chrome, no rounded cards.
- No autoplay sound, no background music, no sound toggle; film placeholders are silent.
- No light-mode/dark-mode switch; inversion follows the imagery automatically.
- No pagination numbers, no progress percentage, no "scroll down" arrow graphic beyond the indicator ring and cursor mark.

## Build

Single-page app, any modern framework or vanilla modules. Structure: a stage layer (canvas or DOM placeholders with transform-based item animation — a WebGL plane per project is faithful, but DOM placeholders with the §8A timings are acceptable if the in/out and scroll behaviour match), a custom scroller with snap, a floating bar component with position states (centre / bottom), clip expansion, and content states (overview / info / contact / detail), a wordmark component with initial/remainder spans, a cursor layer for fine pointers, a touch indicator, an archive list view, and a detail overlay state. Coordinate through a small state store: `entered`, `barExpanded`, `contentState`, `filter`, `currentProject`, `detailOpen`, `playing`, `chromeLight`, `idle`.

Implementation notes: derive chrome timings from two constants (position 550ms, opacity 350ms) and the fractions listed under §8A; use the signature easing `cubic-bezier(0.22, 1, 0.36, 1)` for all chrome movement and `cubic-bezier(0.3, 0, 0, 1)` for stage scrolling. Fonts: one openly licensed grotesque or system sans, weight 400 only, sizes 10/12/14px by breakpoint, tracking 0.05em / 0.075em. Respect `prefers-reduced-motion`: replace glides with 200ms fades, stop the Enter pulse (show it at full opacity), replace blinks with a single opacity step, and disable placeholder internal motion. Keyboard: Tab order is Enter, plus/close, links, filters, title, playback, prev/next, archive rows; arrow keys move between projects; Escape closes detail, then collapses the bar; focus rings must be visible in the current chrome colour. Performance: cap canvas pixel ratio at 2, pause placeholder animation when off-stage or when the tab is hidden, and keep all chrome in DOM for accessibility. All copy fictional; all links and emails `.example`; all media labelled placeholders.

## Verify

1. Load: black stage, bar centred vertically, "STUDIO LUMEN VALE" left, "ENTER" right pulsing at 800ms linear between 35% and 100% opacity; no banner, no headline, no other chrome.
2. Enter: bar glides to the bottom dock over 550ms after 100ms with `cubic-bezier(0.22, 1, 0.36, 1)`; wordmark folds to initials (words slide -4.5em / -8.15em over 385ms, remainders fade 275ms after 220ms, initials settle at 45%); current title fades in over 350ms after 200ms and blinks twice at 90ms steps(1).
3. Scroll: wheel/drag/arrows advance one project per step over 800ms with `cubic-bezier(0.3, 0, 0, 1)`; items enter at 600ms ease-out-expo character and leave at 300ms ease-in-quart character; resting near a boundary snaps over 1000ms after 200ms; title updates and blinks on each change; chrome inverts on light placeholders.
4. Expand: plus control reveals links, contact, and filters via 550ms clip expansion; content fades at 350ms with 412.5ms delay; icon hairlines transform at 137.5ms and stretch to scaleX 1.25 on hover; collapse reverses cleanly.
5. Filters: All / Motion / Still re-filter the sequence; the activated filter blinks four times at 90ms steps(1); connector hairlines sit between items at 30% opacity; link hovers brighten over 100ms.
6. Detail: opening a project shows detail content, edge zones (fine pointer), 108px next circle (88px small) whose image scales to 1.2 over 200ms on hover, and for films the 100×34px playback pill at 75% white with inset outline; Play/Pause toggles placeholder motion; back arrow hairlines stretch on hover at 137.5ms.
7. Archive: list fades in at 450ms over black with the stepped bottom gradient; rows show circular thumbnail, title at 40% opacity brightening in 50ms on hover, year, type, subtitle; preview strip expands to 7rem over 450ms only after a 450ms hover delay, content fading with 650ms delay; row click opens detail.
8. Cursor and indicator: fine-pointer ring follows with 300ms ease-out-quint state changes and 250ms linear colour flips; scroll mark clip opens over 200ms; on touch, top-centre indicator (42/30/24px by width) slides in at 250ms with `cubic-bezier(0.76, 0, 0.24, 1)` and fades at 500ms linear; no cursor artifacts on touch.
9. Responsive: at 390px the bar spans width minus margins, type is 10px/14px below 480px, edge zones are gone, archive rows wrap; at 1200px and above type is 14px/18px; baseline row never truncates the monogram or plus control at any width.
10. Content audit: no real brand, studio, person, product, or place names anywhere; every email/link is `.example`; every image and film is a labelled placeholder; palette contains only `#000000` and `#ffffff` plus opacity variants; no consent or newsletter UI exists.
