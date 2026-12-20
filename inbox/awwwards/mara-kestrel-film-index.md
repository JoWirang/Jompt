---
title: Mara Kestrel — Film Index
sourceUrl: https://satoshiwatanabe.org/
siteType: Portfolio
author: tole
tags: film-index, numbered-list, hover-outline, preview-still, minimal-portfolio
---

# Mara Kestrel — Film Index

## Role

You are a front-end developer building the portfolio website of Mara Kestrel, a fictional filmmaker and photographer. The build has two views: a homepage that is a numbered index of film works, and a film view that opens over the list for the first work. There is no hero image, no introductory statement, and no marketing copy anywhere. The index itself is the page, and the restraint is the whole design: one small plain typeface, a white ground, grey rows that turn black under the pointer, and a single orange outline that marks the row being considered.

## Goal

The site should feel like a printed ledger that happens to respond to touch. A visitor lands on a stark white page, reads a short fixed header, and then reads down a four-column table of numbered works separated by thin lines. Resting rows sit in mid-grey; the hovered row turns black, gains a thin orange rectangular outline, and a large black-and-white preview still floats over the centre of the list. Choosing the first row replaces the list with a film view: one large dark-blue still, one title line, and a small set of plain text controls. Nothing else competes for attention, and almost nothing moves — the one measured motion in the whole build is the orange outline fading in and out.

## Rules

- Use only the fictional name, client names, project titles, years, and copy written in this prompt. Invent no further works, clients, biography, awards, offices, or contact details.
- Build exactly the seven rows listed in the index section, keeping their numbers and their gaps. The full index runs from 000 to 078, but only these seven rows are specified; do not fill the gaps with invented entries.
- Keep the palette to the single measured colour in the palette section. Do not add further hex values anywhere, including borders, shadows, gradients, and placeholder fills; every other tone is described in words and set as a named colour word or mixed from black at partial opacity over white.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- Only the first row, 000, opens the film view. The other six rows, the Photography, About, and Contact header items, and the film view controls are static, inert labels, because their destinations and behaviour were not recorded.
- Every still is a labelled placeholder box. No photograph, video element, autoplay, or sound is built, even though the film view carries Play and Sound labels.
- The header stays fixed with a transparent background, so list rows visibly pass underneath the header text while scrolling. This overlap is part of the design as recorded; do not add a solid header bar, blur, shadow, or divider to hide it.
- Respect reduced-motion preferences: under reduced motion the outline fade is skipped and the outline, row colour, and preview still appear settled at full strength.
- No banner, popup, chat widget, newsletter prompt, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colour, and only this one hex value was measured for the whole site:

- Signal orange #ff6f00: the thin rectangular outline drawn around the hovered index row, and nothing else. It never fills a background, never colours text, and never appears at rest.

Colour beyond that value is described in words only: white for the page ground throughout; black for the active header item, the initials, the column headings, the hovered row's text, and all text in the film view; mid-grey for resting rows and for the inactive Photography, About, and Contact header items; thin pale-grey lines between rows, mixed from black at partial opacity over white; black-and-white tones inside the floating preview still placeholders; and a deep dark blue for the large still in the film view, like a city skyline at dusk seen through glass. The overall impression is a sheet of white paper ruled with faint lines, grey writing, and one hot orange rectangle that follows the pointer down the list.

Typography by character only, never by name. One small plain sans-serif is used for everything: header, column headings, every row, the film title, and the controls. All of it sits at the same modest size and the same regular weight, with no bold, no display sizes, and no serif or monospace anywhere. Row text is set in capitals, as listed in the index section. The sameness is deliberate — the initials in the header are no larger than a year in the last column, and hierarchy comes only from position, colour, and the orange outline.

## Homepage — fixed header

Across the top of the homepage sits a fixed header with a transparent background and no border. At the left are the initials "M. K." in black. At the right, in one row, are four items in this exact order: "Film" in black as the active item, then "Photography", "About", and "Contact" in mid-grey. Film is the current view and does nothing when chosen. Photography, About, and Contact are inert labels; no destination, menu, form, or address was recorded for any of them, and none is built. The header never grows, shrinks, fades, or gains a background. Because it is fixed and transparent, rows scrolling up the page pass directly underneath the initials and the navigation words, and the two layers of small text visibly overlap while scrolling. Keep that overlap exactly as recorded; it is a quirk of the original layout, not a defect to polish away.

## Homepage — column headings

Directly beneath the header, aligned to the four columns of the index, stand four abbreviated headings in black, in this exact order: "N." for number, "C." for client, "P." for project title, and "Y." for year. The headings are the same small plain sans-serif at the same size as everything else. They sit above the first row with a thin pale-grey line beneath them, and they scroll away with the list — only the header is fixed. No fuller wording, sorting control, filter, or search field accompanies them.

## Homepage — the numbered index

The body of the homepage is a single four-column table: number, client, project title, year. Rows are separated by thin pale-grey lines, the text is small and plain, and every resting row is mid-grey. The index is understood to run from 000 to 078, seventy-nine works in all, but only the seven rows below are specified and built, with their original numbers and gaps preserved. Each row reads exactly as follows, capitals included:

1. "000" — "NORTHLIGHT ASSURANCE" — "A GENTLE DISTANCE, 60" — "2026"
2. "001" — "HARBOUR GAZETTE" — "70TH ANNIVERSARY" — "2026"
3. "002" — "CIVIC ARTS TRUST" — "NEIGHBOURHOOD PROJECT" — "2026"
4. "005" — "STRIDE ATHLETICS" — project column left empty — "2026"
5. "009" — "MERIDIAN AIRLINES" — project column left empty — "2025"
6. "055" — "TALENT BRIDGE" — "DIRECT SEARCH" — "2021"
7. "078" — "NORTHLIGHT ASSURANCE" — "A GENTLE DISTANCE, 30" — "2017"

The number column is narrow and left-aligned, the client column carries the commissioning name, the project column carries the title where one is specified, and the year column sits at the right edge. Where the project column is empty, leave it genuinely empty — no dash, dot, or placeholder word. Row heights are even and compact, with generous white space below the last specified row, because the unspecified remainder of the index is not built. There is no footer, no biography paragraph, no client logo strip, and no closing call to action beneath the table.

## Homepage — hover state and preview still

Hovering any specified row does three things. First, the row's text turns from mid-grey to black. Second, a thin rectangular outline in the measured signal orange appears around the full width of the row, fading in and out with the measured timing in the motion table; the rectangle repositions to whichever row is hovered, and only its opacity is animated. Third, a large black-and-white preview still floats over the centre of the list, above the rows, as a labelled placeholder box reading "Placeholder: black-and-white film still for the hovered work — a quiet interior, high contrast, no colour". The preview does not push the rows aside, does not dim the page behind it, and carries no caption, title, or button. Leaving the row returns the text to mid-grey, fades the outline out, and removes the preview. One honest caveat belongs in the build notes: the preview still was seen clearly on one row in an earlier pass and was not visible on two other rows in a later pass, so whether it needs a delay or belongs to only some rows could not be verified. In this build the preview appears settled, with no transition, for every specified row; that is a build decision resolving an inconsistent observation, not a recorded rule, and no timing is invented for it. On touch devices, where there is no hover, rows simply rest in mid-grey with no outline and no preview.

## Film view — the still

Choosing row 000 opens the film view over the list. The view is dominated by one large still placeholder filling most of the width: a labelled box in deep dark blue reading "Placeholder: film still — a figure at a tall window looking over a city skyline at dusk, dark blue". The still is a placeholder face only. There is no video element behind it, nothing plays, nothing buffers, and no progress bar, timecode, volume slider, or fullscreen control is built. The fixed header remains visible above the film view exactly as on the homepage, initials at the left and the four navigation items at the right, with Film still the active item in black.

## Film view — title and controls

Beneath the still sits one title line in the same small plain sans-serif, in black, reading exactly: "NORTHLIGHT ASSURANCE — A GENTLE DISTANCE, 2026". Beneath or beside the title, in the same small type, stand three plain text controls in this exact order: "Play", "Sound", and "Close". All three are inert labels. Playback and sound behaviour were not verified, so Play starts nothing and Sound toggles nothing; Close is also built inert, and returning to the index is done by choosing the Film header item or the browser's back action, with the list restored settled and unhovered. Two further plain text links, "Next Project" and "Prev Project", sit with the controls in the same small type; their destinations were not recorded, so both are inert and lead nowhere. No synopsis, credits block, client description, award line, or stills gallery accompanies the film view — the still, the title, the three controls, and the two project links are the whole view.

## Scroll behaviour

The homepage list scrolls as one column beneath the fixed transparent header. There is no parallax, no row reveal on scroll, no sticky column headings, no scroll progress indicator, and no back-to-top button. Rows simply move up, pass under the header text with the recorded overlap, and leave the top of the viewport. The film view fits without needing to scroll at desktop size; if a short viewport forces scrolling, the still, title, and controls scroll together beneath the same fixed header. No horizontal scrolling occurs at any width.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the homepage, hovering at each scroll step, and clicking the non-anchor header buttons. On desktop, 2 animations were recorded as started; on mobile, 1 was recorded as started. Every started animation on both viewports was the same one: the orange hover outline rectangle fading its opacity over 300 ms with cubic-bezier(0.3, 0.1, 0.1, 1) and no delay. No animation of any kind was running after load, after scrolling, or at the end of capture on either viewport, and the recorded page height equalled the viewport height at both sizes, 900 px on desktop and 844 px on mobile. Sampling of the outline rectangle caught its opacity travelling between 0 and full on both viewports, and on desktop its vertical position travelling between rows as the pointer moved, with no transform transition recorded — the rectangle repositions settled and only its opacity fades. The headline findings against the earlier stylesheet-only table are threefold. First, the hover outline row is confirmed live and exact: 300 ms, no delay, cubic-bezier(0.3, 0.1, 0.1, 1), on both viewports, superseding the earlier impression of a change that was merely fast, under half a second. Second, the three other measured stylesheet transitions — a project interface fade, an underline scale, and a difference-blend interface fade, each 300 ms with the same easing — never fired during capture on either viewport, so they are carried as measured stylesheet values only and are not built as visible motion. Third, the earlier observed load fade, a blank white page resolving into the list over roughly a second on first load, produced no recorded animation in capture and the list appeared settled, so no load fade is built. The hover preview still likewise produced no recorded animation; it is built settled with no timing, as described in the hover section. Counts include repeats from hovering; partial hover durations are not built, the full 300 ms is.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hover outline fade | Hover a row | The orange rectangular outline around the hovered row | The outline fades in around the row on entry and fades out on leave; recorded started twice on desktop and once on mobile, sampling caught opacity travelling between 0 and full on both viewports | 300 ms | 0 ms | cubic-bezier(0.3, 0.1, 0.1, 1) | Opacity only; one iteration | Measured in rendered capture on both viewports; built |
| Outline repositioning | Hover moves between rows | The orange rectangular outline | The rectangle moves vertically to the newly hovered row; sampling caught the vertical travel on desktop, and no transform transition was recorded | Not recorded | Not recorded | Not recorded | Position only | Observed in sampling, no transition recorded; built settled, position set instantly |
| Row text colour change | Hover a row | The hovered row's number, client, project, and year | Text turns from mid-grey to black on entry and back on leave; no colour transition was recorded | Not recorded | Not recorded | Not recorded | Colour only | Observed earlier, not recorded live; built settled with no transition |
| Preview still appearance | Hover a row | The large black-and-white still floating over the centre of the list | The preview appears over the rows and is removed on leave; seen clearly on one row in an earlier pass, not visible on two others in a later pass, and no animation was recorded for it | Not recorded | Not recorded | Not recorded | Not recorded | Observed inconsistently earlier, not recorded live; built settled for every row as a build decision |
| Project interface fade | Not recorded | The film view interface layer | A measured stylesheet opacity transition for the project interface; it never fired during capture on either viewport and its trigger was not verified | 300 ms | Not recorded | cubic-bezier(0.3, 0.1, 0.1, 1) | Opacity only; one iteration | Measured stylesheet value, not recorded live; not built, film view appears settled |
| Underline scale | Not recorded | An underline element | A measured stylesheet transform transition scaling an underline in from the right; it never fired during capture and its trigger was not verified | 300 ms | Not recorded | cubic-bezier(0.3, 0.1, 0.1, 1) | Transform only; one iteration | Measured stylesheet value, not recorded live; not built, no underline appears |
| Difference-blend interface fade | Not recorded | A difference-blend interface element | A measured stylesheet opacity transition on a blend-mode interface element; it never fired during capture and its trigger was not verified | 300 ms | Not recorded | cubic-bezier(0.3, 0.1, 0.1, 1) | Opacity only; one iteration | Measured stylesheet value, not recorded live; not built, header is plain text |
| Load fade-in | Load | The whole index list | A blank white page resolving into the list over roughly a second on first load, appearing immediately on reload; no load animation was recorded in capture | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; not built, page opens settled |
| Scroll under fixed header | Scroll | Index rows beneath the header | Rows move up under the fixed transparent header and the two text layers visibly overlap; no scroll-driven animation was recorded | Not recorded | Not recorded | Not recorded | Not recorded | Observed; built as plain scrolling with the overlap preserved |
| Film view opening | Choosing row 000 | The film view over the list | The film view replaces the list with the still, title, controls, and project links; no opening transition was recorded | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; built settled, views simply replace each other |

No other motion exists in the build: no entrance stagger, parallax, carousel, counter, ticker, marquee, cursor follower, magnetic button, or scroll-driven scaling. The kinetic character is a still ledger with one orange rectangle breathing in and out around the row under the pointer.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only and the film view was not part of the rendered capture, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the recorded page height equalled the viewport height at both sizes, so the composition is a single screen-height list at both widths rather than a longer scrolling document; the orange outline fade ran at mobile size with the identical 300 ms duration, no delay, and the same easing as desktop; sampling caught the outline rectangle at full opacity behaviour on mobile as well; and no other animation ran at either size. Build decisions for narrow screens: keep the fixed transparent header with initials at the left and the four navigation items at the right, tightening the spacing between items so all four words stay on one line; keep all four index columns — number, client, project, year — with the client and project columns narrowing and their capitalised text wrapping within the row rather than truncating, and the year staying at the right edge; keep the thin row lines, mid-grey resting text, and the same small type size; show no preview still and no outline at rest, since touch has no hover, while a tapped row 000 still opens the film view; and in the film view, run the dark-blue still placeholder full width, wrap the title line beneath it, and let Play, Sound, Close, Next Project, and Prev Project wrap onto two lines in the same order. Nothing scrolls horizontally at any width, and the one timing that runs at both sizes is identical.

## What does not exist

- No hero image, hero headline, introductory statement, or biography on the homepage; the index is the page.
- No rows beyond the seven specified, and no filling of the numbering gaps between 000 and 078.
- No footer, newsletter form, social row, client logo strip, awards list, or contact form anywhere.
- No working Photography, About, or Contact destination; all three are inert grey labels, and no email address or phone number appears.
- No video playback, sound, progress bar, or timecode in the film view; Play and Sound are inert text.
- No working Next Project or Prev Project destination; both are inert text.
- No load fade, entrance stagger, underline animation, blend-mode interface effect, parallax, carousel, or scroll reveal; the page opens settled and only the orange outline fades.
- No solid header bar, header shadow, or blur; the header is transparent and rows overlap its text while scrolling.
- No banner, popup, chat widget, or consent prompt of any kind.
- No second typeface, bold weight, display size, icon set, or logo artwork; initials and words carry the whole identity.

## Build

Build a single self-contained page with two views switched in place: the index view and the film view. The index view holds the fixed transparent header, the four column headings, and the seven specified rows in order with their numbers, empty project columns, and years exactly as listed. Resting rows are mid-grey on white with thin pale-grey lines between them. Hovering a row turns its text black, fades the signal-orange outline in around it over the measured timing, and shows the black-and-white preview placeholder settled over the centre of the list; leaving reverses all three. Choosing row 000 replaces the list with the film view: the dark-blue still placeholder, the exact title line, the inert Play, Sound, and Close controls, and the inert Next Project and Prev Project links, under the same fixed header. Every still is a labelled placeholder box; no external media, font file, or library is required beyond a plain system sans-serif. Keep the single measured hex for the outline only, set every other tone as a named colour word or black at partial opacity, and honour reduced-motion by removing the outline fade.

## Verify

- The header reads "M. K." at the left and Film, Photography, About, Contact at the right, Film in black and the rest mid-grey, fixed and transparent with rows visibly overlapping its text while scrolling.
- The column headings read "N.", "C.", "P.", "Y." and the seven rows read exactly as specified, numbers 000, 001, 002, 005, 009, 055, and 078, with empty project columns on rows 005 and 009 and no invented rows in the gaps.
- Resting rows are mid-grey; a hovered row is black with a thin signal-orange outline that fades in and out over 300 ms with cubic-bezier(0.3, 0.1, 0.1, 1) and no delay, and the black-and-white preview placeholder floats settled over the centre of the list.
- Row 000 opens the film view with the dark-blue still placeholder, the exact title "NORTHLIGHT ASSURANCE — A GENTLE DISTANCE, 2026", and inert Play, Sound, Close, Next Project, and Prev Project labels; no video or sound exists.
- Only one hex value appears in the build, the measured orange, used solely for the hover outline; all other tones are named colour words or black at partial opacity.
- No load fade, entrance motion, underline, blend effect, banner, popup, footer, or contact detail appears, and the page opens settled at both desktop and mobile widths with no horizontal scrolling.
