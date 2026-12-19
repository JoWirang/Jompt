---
title: Marigold Exchange
sourceUrl: https://rhythmdialogues.ca/
siteType: Art, Culture & Media
author: tole
tags: arts-platform, artist-residency, gallery, mailing-list, about-overlay
---

# Marigold Exchange

## Role

You are a front-end developer building the homepage of Marigold Exchange, a small independent platform for creative exchange across dance, music, visual art, poetry, writing, philosophy, photography, film, and design. The build is one long scrolling homepage with one full-screen About overlay opened from the same page. It is not a shop, not a ticketing site, and not a multi-page programme archive: there is no navigation tree, no event calendar, no artist index, no login, and no checkout. The page moves from a dark full-bleed photographic hero into large bold statements on pale pink edged with bright yellow, a mailing-list form, an introductory account of the platform and its three strands of work, a very long gallery of oversized close-up art photographs with vertical captions, a closing field of diagonally stepped yellow quotation blocks laid over the hero image again, and a footer that repeats the opening statement and the mailing-list form. A fixed heading made of staggered text rows and a sliding side panel give the page its only measured mechanical motion; everything else rests settled and readable.

## Goal

The page should feel like a printed arts broadsheet stretched to architectural scale. Colour is used in blunt fields rather than decoration: near-black photographic darkness, a soft pale-pink ground for the large statements, and a saturated bright yellow that appears as a hard left edge, as the side panel of the About overlay, and as the stepped quotation blocks at the close. Type is equally blunt. The main statements are set very large and bold in a plain sans-serif, one heading is letterspaced so widely that each letter stands apart, captions are small and rotated to run vertically along the photographs, and the form is small, plain, and unadorned. The gallery photographs are enormous and close-cropped, so scrolling feels like walking past a sequence of walls rather than browsing thumbnails. Motion, where it is measured, is short and functional: a menu fades, the rows of a fixed heading fade in and out in a stagger, the heading ground changes colour, and the yellow side panel slides in and out from the left. Nothing bounces, spins, parallaxes, or counts up. Every photograph is a labelled placeholder box; no real photography, logo, or artwork is loaded.

## Rules

- Use only the fictional platform name, artist names, work titles, quotations, and copy written in this prompt. Invent no further artists, events, dates, prices, partners, or contact details.
- Keep the palette to the two measured hex values in the palette section. Black, pale pink, and the dark photographic tones are described in words only; do not invent further hex values for them, including in shadows, gradients, borders, or placeholder fills. Mix the measured yellow and white at partial opacity where a tint is needed.
- Motion must follow the motion table. Rendered capture timings take priority, then measured stylesheet values. Where a behaviour is marked not recorded, build that element settled in its final readable state with no invented timing, distance, or easing.
- The About control opens the full-screen About overlay on the same page and its Close control returns to the homepage. The "Get Involved" control is static and inert, because no destination or behaviour for it was verified; choosing it opens nothing.
- Both mailing-list forms are presentational: fields render and accept typing, but submitting sends nothing, opens nothing, and shows no thank-you state, because no submission behaviour was verified.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: close-up art photograph". The gallery works include figure studies presented as artwork; represent every one of them as a labelled placeholder panel and do not describe figures in detail.
- Respect reduced-motion preferences: under reduced motion the menu, fixed-heading rows, and side panel change state instantly with no fade, stagger, or slide, and all content rests fully visible.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these two hex values:

- Bright yellow #f5ec51: the saturated yellow field of the sliding side panel, the hard left edge beside the pale-pink statement ground, and the stepped quotation blocks at the close of the page. It is the single loud colour on the site and is always used as a flat field, never as a gradient.
- White #fff: text and small labels set over the dark photographic hero, and the lightest placeholder faces.

Everything else is described in words, because no further values were measured. Black carries the darkest lettering on the pale-pink and yellow grounds and the plain dark screen behind the hero image. Pale pink is the broad ground behind the large bold statements and behind the centre column of the About overlay; it is soft and warm, clearly pink rather than cream, and it sits directly against the bright yellow edge with no border or shadow between them. Dark photographic tones — deep browns, near-black greens, and shadowed skin and petal tones described only in words — fill the hero and gallery placeholder panels. The overall impression is a three-way collision of dark photography, pale pink, and acid yellow, with white used sparingly for text that must sit on darkness.

Typography is described by character only, never by name. One plain, clean sans-serif carries the interface and the statements: small regular text for the header controls, captions, labels, and form fields, and very large bold type for the hero statement, the introductory statements, and the quotation blocks. The large statements are set tight, left-aligned, and allowed to break across lines at natural phrase boundaries, filling most of the frame width. One heading is treated differently: its letters are spaced extremely widely apart, word by word, so the line reads as a slow procession of separate letters rather than a normal sentence. Captions beside the gallery photographs are small plain text rotated ninety degrees so they read bottom-to-top along the edge of each image. A quieter serif character may be used for longer reading text in the About overlay, set at a modest size with generous line spacing, but the dominant voice of the page is the bold plain sans-serif. Nothing is set in a monospace face, and no italic display treatment is used.

## Header and menu

The header furniture is minimal. The platform name "Marigold Exchange" identifies the site, and two controls, "About" and "Get Involved", sit with it as plain text buttons rather than boxed calls to action. A small social label also belongs to the menu group; render it as inert text reading "Social", because its destination was not verified. The menu group fades as a whole with the measured menu timing in the motion table, appearing and disappearing rather than sliding or dropping down, and sampling showed it resting slightly raised above its natural line, offset upward by roughly thirty-four pixels, so keep it visually light and floating rather than locked into a solid bar. There is no solid header background band, no logo mark beyond the name itself, no hamburger icon, no search field, and no language switcher. Hovering "About" and "Get Involved" produced no visible change when tested repeatedly, and rendered capture recorded no hover transition on either control, so build no hover colour, underline, or size change for them. Choosing "About" opens the About overlay described below; choosing "Get Involved" does nothing.

## Hero — dark photograph and opening statement

The first viewport is a full-bleed dark photograph: a dancer among tall yellow flowers, shot close and shadowy so the blooms glow against near-black foliage. Build it as one labelled placeholder panel reading "Placeholder: dancer among yellow flowers, dark photograph", filling the full width and at least the full first viewport height, with no border, caption, or credit line. Over or immediately against this image stands the opening statement in very large bold type:

"Marigold Exchange is a deliberately unhurried experiment — following new lines of meaning wherever they lead."

On arrival the hero was first a plain black screen and the image then appeared in a slow fade lasting a few seconds. That fade was observed more than once, but no measured timing for it exists in the stylesheet and rendered capture recorded no transition or animation for the hero image, so its duration, delay, and easing are not recorded. Build the hero settled and fully visible from the first paint; do not invent a fade duration, and do not hold the page on a black screen. Whether the hero is a still photograph or a moving image could not be verified — no movement was seen in it — so build it as a still panel with no playback controls, no poster frame behaviour, and no loop. There is no strapline, button, scroll arrow, or logo row inside the hero beyond the statement itself.

## Fixed heading rows

A fixed heading, built from three to four stacked rows of large text, accompanies the early part of the page. Its rows fade in one after another with a short stagger, and fade out again in the reverse stagger, while the ground behind the heading changes colour on its own delayed timing. Rendered capture confirmed this system on both viewports: each row fades over the same short duration with ease-out, the incoming delays stepping upward row by row and the outgoing delays stepping downward, and the heading background easing after a longer delay. On desktop three rows were recorded; on mobile a fourth row joined the stagger with the longest incoming delay and no outgoing delay, so build four rows and let the fourth rest settled where it is not needed. The exact wording carried by each row was not separately recorded, so set the rows from the opening statement, broken at phrase boundaries — for example "Marigold Exchange is", "a deliberately unhurried", "experiment — following", "new lines of meaning." — as a build decision, in the same very large bold plain sans-serif. The rows change opacity only: sampling caught them fading between fully transparent and fully opaque with no transform at all, so build no slide, rise, or scale for them. When the heading has faded out it must not block reading or clicking the content beneath it.

## Wide-spaced heading on pale pink

Below the hero the ground changes to pale pink with a bright yellow left edge: a vertical band of the measured yellow running down the left side of the section, hard against the pink. On this ground stands the wide-spaced heading, set large and bold with extreme letter spacing, exactly as written here with a space between every letter:

"C u r i o s i t y   i s   a   r o o m   w i t h   t h e   w i n d o w s   o p e n"

Keep the spacing generous enough that the line feels ceremonial rather than merely tracked-out, and let it wrap at word boundaries on narrower frames while preserving the spaced-letter treatment on every line. The heading is the whole gesture of this section; there is no supporting paragraph, image, or button attached to it. No entrance animation for this heading was recorded, so build it settled and fully visible.

## Mailing list — first form

Directly in the flow after the statement ground comes the mailing-list invitation, in small plain text:

"As Marigold Exchange takes shape, stay informed about future programming by joining our mailing list below:"

Beneath the line stand three plain fields labelled "First name", "Last name", and "Email address*", followed by a "Submit" button. The asterisk belongs to the email label exactly as written. Fields are simple: a small label with a plain input area, generous spacing, no icons, no dropdowns, and no privacy checkbox. The form is presentational only. It accepts typing, but submitting sends nothing, opens nothing, and shows no confirmation, error, or thank-you state, because no submission behaviour was verified. The identical invitation, fields, and button repeat in the footer; build both instances the same way. No focus or hover transition for the fields or the button was recorded, so build none beyond the browser's own focus indication, which must remain visible for keyboard users.

## Introduction — platform and three strands

The introduction is a run of large bold statements on the pale-pink ground, continuing the yellow left edge. Build the three paragraphs exactly as written here:

"Marigold Exchange is a new platform for creative exchange. Working where several art forms meet — dance, music, art, poetry, writing, philosophy, photography, film, design — it makes room for artists and curious strangers to cross the usual boundaries through open-ended experimentation."

"It is a many-sided project: a travelling artist residency housed in a redesigned 1978 silver caravan; an annual gathering called the Confluence; and a small archival and publishing arm, 7:07 Marigold Editions."

"Through this interdisciplinary approach, Marigold Exchange holds space for uncertainty and complexity — inviting exchange, immersion, and a slow charting of possible futures."

Around and beneath these paragraphs sit five short labels, in this order: "Scroll to explore", "A redesigned 1978 silver caravan.", "Marigold Exchange Residency", "Confluence", and "7:07 Marigold Editions". Set them as small plain labels, not as buttons or links, because no destination for any of them was verified; choosing one does nothing. "Scroll to explore" is a reading cue only — there is no animated arrow, bouncing chevron, or progress indicator attached to it, and none was recorded. The paragraphs and labels rest settled; no scroll-triggered fade or rise was measured for this section, so build none.

## Gallery — oversized photographs, vertical captions

The longest part of the page is a gallery of nine very large close-up art photographs, each built as a labelled placeholder panel in dark photographic tones described in words, each carrying a small vertical caption rotated to read bottom-to-top along its edge. The panels are far larger than thumbnails: each one dominates the frame as it passes, cropped close so the subject fills the rectangle, with consistent but not rigid spacing between them. The nine works, in order, with their captions exactly as written:

1. "Placeholder: close-up art photograph" — caption "Nadia Ferro"
2. "Placeholder: close-up art photograph" — caption "Tomas Lindqvist"
3. "Placeholder: close-up art photograph" — caption "Excerpt (Soft Weather, Returning)"
4. "Placeholder: close-up art photograph" — caption "Priya Anand"
5. "Placeholder: close-up art photograph" — caption "Untitled No. 12, 2024"
6. "Placeholder: close-up art photograph" — caption "Untitled No. 8, 2018"
7. "Placeholder: close-up art photograph" — caption "Lucia Brandt"
8. "Placeholder: close-up art photograph" — caption "The Guest and the Host"
9. "Placeholder: close-up art photograph" — caption "Tideline No. 48"

Some of the works are figure studies presented as artwork; every panel stays a neutral labelled placeholder and no figure is described. While scrolling, the images were seen arriving in a stacked, overlapping arrangement, each new photograph covering part of the one before, but no measured timing, distance, or easing exists for that behaviour: the stylesheet holds no rule for it and rendered capture recorded no transition or animation on the images, even though the capture hovered over image after image. Its duration and mechanics are therefore not recorded. Build the gallery settled in its final arrangement, fully visible, each panel in sequence with its caption legible; a slight overlap between successive panels is acceptable as a static layout decision, but do not invent a scroll-linked stacking animation, a pin, a scale, or a fade for the photographs. Hovering a photograph changes nothing.

## Closing quotations — stepped yellow blocks

The page closes by returning to the hero image: the same dark photograph of the dancer among yellow flowers, again as a labelled placeholder panel, now carrying a field of bright yellow quotation blocks. The blocks step diagonally down the frame, each one offset from the last like a staircase, overlapping the photograph and one another, and the two quotations repeat many times across the field so the text becomes pattern as much as reading matter. The two quotations, exactly as written, with their fictional attributions:

"Movement is the sentence the body writes before the mind agrees." — Elena Voss

"Begin again. Miss again. Miss more kindly. Begin again anyway." — Jonah Pell

Set each block in bold plain type on the flat measured yellow, dark lettering on the yellow field, with the attribution following the quotation inside the same block. Alternate the two quotations through the stepped field and repeat them enough times that the staircase fills the section; the exact count of repetitions was not recorded, so the count is a build decision, but the diagonal stepping, the overlap, and the repetition are the design and must all be present. Like the gallery, the blocks were seen arriving in a stacked arrangement on scroll with no measured timing behind it, so build them settled in their final stepped arrangement, fully visible, with no invented entrance animation.

## Footer — statement and form repeated

The footer repeats the opening of the page rather than summarising it. It carries the opening statement again, exactly as written in the hero:

"Marigold Exchange is a deliberately unhurried experiment — following new lines of meaning wherever they lead."

Beneath it, the mailing-list invitation repeats word for word — "As Marigold Exchange takes shape, stay informed about future programming by joining our mailing list below:" — with the same three fields, "First name", "Last name", and "Email address*", and the same inert "Submit" button. The one contact address shown anywhere is the fictional hello@marigoldexchange.example. There is no copyright line beyond what is listed here, no legal link row, no social icon row, no partner logos, and no back-to-top button. Nothing in the footer is a working link; the repeated form subscribes nobody. No footer entrance animation was recorded, so the footer rests settled.

## About overlay

Choosing "About" opens a full-screen overlay on the same page; choosing "Close" returns to the homepage exactly where the reader left it. The overlay is built in three vertical zones. On the left, a column of the flat measured yellow carries the "Close" control in plain dark text. In the centre, a pale-pink column carries the reading text, beginning with the platform statement and continuing in the same register:

"Marigold Exchange is a new platform for creative exchange. Working where several art forms meet — dance, music, art, poetry, writing, philosophy, photography, film, design — it makes room for artists and curious strangers to cross the usual boundaries through open-ended experimentation."

"It is a many-sided project: a travelling artist residency housed in a redesigned 1978 silver caravan; an annual gathering called the Confluence; and a small archival and publishing arm, 7:07 Marigold Editions."

"Through this interdisciplinary approach, Marigold Exchange holds space for uncertainty and complexity — inviting exchange, immersion, and a slow charting of possible futures."

On the right, black-and-white photographs of the silver caravan are stacked as labelled placeholder panels reading "Placeholder: black-and-white photograph of the residency caravan", in grey tones described in words. At the bottom right of the overlay sits the small label "Scroll to explore", again a reading cue with no animated arrow. The yellow side panel is the sliding element measured in capture: it travels horizontally between a hidden position offset to the left and its resting position, sampling caught it moving the full width of its own column, and its slide runs at two measured speeds depending on direction, the slower one when it hides. Build the overlay so the yellow column slides in and out with those timings while the centre and right zones rest settled; no fade for the overlay as a whole was recorded, so build none. While the overlay is open the homepage behind it is covered and not interactive; closing restores it without reloading or losing scroll position.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the full page, hovering at each scroll step, and clicking the non-anchor buttons. On desktop, 269 animations were recorded as started and 143 as cancelled; on mobile, 58 were recorded as started and 25 as cancelled. The page measured 11154 px tall on desktop and 4487 px tall on mobile, confirming one very long scrolling document that becomes substantially shorter, not taller, at phone width. No intro gate was found on either viewport. The click pass reached the "About" and "Get Involved" controls on desktop and "About" alone on mobile. Every recorded animation was a short stylesheet transition; no keyframe animation, no script-driven animation snapshot, and no image transition appeared at either size. The headline findings against the earlier stylesheet-only table are threefold. First, the fixed-heading stagger is real and busy: its rows and background fired again and again through the scroll, dozens of times on desktop, confirming that the heading fades in and out repeatedly as the reader moves rather than once on arrival. Second, the side panel slides at two speeds in practice, not one: the faster slide and the slower hiding slide were both recorded many times on desktop, and sampling caught the panel travelling its full column width, about 212 px, between hidden and resting positions. Third, the two most visible behaviours — the slow hero fade from a black screen and the scroll-linked stacking of gallery images and quotation blocks — left no measured trace at all: no transition, no animation event, and no script animation snapshot was recorded for either, so both stay not recorded and are built settled. Counts below include repeated recordings of the same systems as the capture scrolled, hovered, and clicked; they are evidence of the systems, not a list of distinct elements to build. A few shortened fractional durations in the mobile capture are interrupted transitions restarting mid-flight, not separate timings, and are not listed.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Menu fade | Scroll and state change | The menu group holding the header controls | The menu fades between transparent and opaque; recorded 48 times on desktop; sampling caught opacity travelling the full range while the group rested offset upward by about 34 px | 300 ms | 0 ms | ease-in-out | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and in the stylesheet; built |
| Fixed-heading background | Scroll | The ground behind the fixed heading | The heading background colour eases after a delay; recorded 42 times on desktop and 10 on mobile | 300 ms | 300 ms | ease-out | Background colour only; one iteration; fill backwards | Measured in rendered capture on both viewports and in the stylesheet; built |
| Fixed-heading rows fade in | Scroll | Rows one to four of the fixed heading | Rows fade from transparent to opaque one after another, delays stepping up by row; the fourth row recorded on mobile only | 300 ms | Row one 100 ms, row two 200 ms, row three 300 ms, row four 400 ms | ease-out | Opacity only; no transform; fill backwards | Measured in rendered capture on both viewports and in the stylesheet; built |
| Fixed-heading rows fade out | Scroll | Rows one to four of the fixed heading | Rows fade back to transparent in the reverse stagger, delays stepping down by row; the fourth row recorded on mobile only | 300 ms | Row one 300 ms, row two 200 ms, row three 100 ms, row four 0 ms | ease-out | Opacity only; no transform; fill backwards | Measured in rendered capture on both viewports and in the stylesheet; built |
| Side panel slide, showing | Opening the About overlay | The yellow side panel | The panel slides horizontally from its hidden offset, about 212 px to the left, into its resting position; recorded 32 times on desktop at this duration | 300 ms | 0 ms | ease-in-out | Transform only; one iteration; fill backwards | Measured in rendered capture on desktop and in the stylesheet; built |
| Side panel slide, hiding | Closing the About overlay | The yellow side panel | The panel slides back to its hidden offset more slowly than it arrived; recorded 21 times on desktop at this duration | 600 ms | 0 ms | ease-in-out | Transform only; one iteration; fill backwards | Measured in rendered capture on desktop and in the stylesheet; built |
| Hero load fade | Load and reload | The hero photograph | The page begins as a plain black screen and the image appears in a slow fade lasting a few seconds; no transition, animation event, or script snapshot was recorded for it | not recorded | not recorded | not recorded | not recorded | Not recorded — observed, never measured; build the hero settled and fully visible |
| Gallery and quotation stacking | Scroll | Gallery photographs and stepped quotation blocks | Images and blocks were seen arriving in a stacked, overlapping arrangement; capture recorded no transition or animation on any image despite repeated hovering | not recorded | not recorded | not recorded | not recorded | Not recorded — observed, never measured; build the final arrangement settled |
| Hover on header controls | Hover | "About" and "Get Involved" | Repeated hovering produced no visible change and capture recorded no hover transition | not recorded | not recorded | not recorded | not recorded | Not recorded — build no hover effect |
| Form and field feedback | Typing and submit | Mailing-list fields and "Submit" buttons | No focus, hover, error, or confirmation behaviour was verified | not recorded | not recorded | not recorded | not recorded | Not recorded — forms are presentational and inert |

No other motion exists in the build: no parallax, marquee, carousel, counter, page transition, scroll-driven scaling, or loading spinner. The kinetic character is a quiet page with three small mechanisms — a fading menu, a staggering fixed heading, and a sliding yellow panel — set against very large still images.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. It is one long document at both sizes, but the proportions change markedly: 11154 px tall on desktop against 4487 px on mobile, so at phone width the oversized gallery panels and statement grounds compress into a much shorter scroll rather than stacking into a longer one. The fixed-heading system ran at both sizes with identical durations and easings, and mobile in fact recorded a fourth heading row that desktop did not, so the stagger must survive at phone width. The menu fade and the side-panel slides were recorded on desktop only; treat them as unconfirmed on mobile rather than absent, and keep the same timings at both sizes. On mobile the click pass found "About" but not "Get Involved", so that control may drop away or move at phone width; keep "About" reachable at all times. Exact breakpoint values and the precise small-screen arrangement were not pinned down, so the following are build decisions. On narrow screens: keep the platform name and "About" in the header row and let "Get Involved" and the social label drop; scale the hero statement and the large bold paragraphs down to fit the width while keeping them left-aligned and dominant; preserve the yellow left edge and pale-pink ground, narrowing the yellow band; let the wide-spaced heading wrap at word boundaries with its letter spacing intact; stack the three form fields full width in both forms; keep each gallery panel full width with its vertical caption still legible along the edge; keep the quotation blocks stepping diagonally but reduce the offset so no block leaves the frame; and make the About overlay a single column — yellow Close band at the top, pale-pink text beneath, caravan panels below — while keeping the panel slide timings. Nothing scrolls horizontally at any width.

## What does not exist

- No second page, programme archive, artist index, event calendar, or article page; the About overlay is the only other view and it lives on the same page.
- No destination or behaviour for "Get Involved"; the control is inert.
- No working links among the five strand labels, the social label, or anything in the footer.
- No form submission, confirmation, error state, or thank-you message for either mailing-list form.
- No hero fade-in in the build, despite the observed slow fade from black; the hero rests fully visible.
- No scroll-linked stacking animation for the gallery or the quotation blocks, despite the observed stacked arrival; both rest in their final arrangement.
- No hover effect on the header controls, the photographs, or the labels.
- No video, audio, playback controls, or moving hero image.
- No parallax, marquee, carousel, counter, spinner, or page transition.
- No search, login, account, checkout, ticketing, or language switcher.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography, artwork, or logo; every image is a labelled placeholder box.
- No hex values beyond the two measured ones, and no named typefaces anywhere in the build.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic plain sans-serif stack with bold weights for the statements, extreme letter spacing for the one wide-spaced heading, small rotated text for the gallery captions, and only the two measured hex values, with black, pale pink, and dark photographic tones described in words and mixed from the measured colours at partial opacity where a tint is required. Lay the page out in this order: the minimal header and menu group — "Marigold Exchange", "About", "Get Involved", and the inert "Social" label — fading over 300 ms with ease-in-out; the full-bleed dark hero placeholder with the opening statement, settled and fully visible; the fixed heading of four text rows fading in over 300 ms with ease-out and delays stepping 100, 200, 300, and 400 ms, fading out with delays stepping 300, 200, 100, and 0 ms, its background easing over 300 ms with ease-out after a 300 ms delay; the wide-spaced heading on pale pink with the bright yellow left edge; the first mailing-list form, presentational and inert; the three introduction paragraphs with the five strand labels; the nine oversized gallery placeholder panels in order, each with its vertical caption, settled in their final arrangement; the closing hero-image field with the two quotations repeating through diagonally stepped yellow blocks; and the footer repeating the opening statement, the mailing-list form, and hello@marigoldexchange.example. Build the About overlay as a full-screen view on the same page: yellow Close column sliding in over 300 ms with ease-in-out and out over 600 ms with ease-in-out, pale-pink centre text, black-and-white caravan placeholder panels on the right, and "Scroll to explore" at the bottom right. Under reduced motion, every fade, stagger, and slide is skipped and all content rests settled and fully visible.

## Verify

- The page is one scrolling document in order: header and menu, dark hero with opening statement, wide-spaced heading on pale pink with a yellow left edge, mailing-list form, introduction with five labels, nine-panel gallery with vertical captions, stepped yellow quotation field over the hero image, and a footer repeating the statement and form.
- The menu fades over 300 ms with ease-in-out; the fixed-heading rows fade over 300 ms with ease-out, incoming delays stepping 100 to 400 ms and outgoing delays stepping 300 down to 0 ms; the heading background eases over 300 ms after a 300 ms delay; the rows never slide or scale.
- The hero is fully visible from first paint with no black-screen hold and no invented fade, and the gallery and quotation blocks rest in their final arrangement with no scroll-linked stacking animation.
- Choosing "About" opens the full-screen overlay and its yellow column slides in over 300 ms and out over 600 ms, both ease-in-out; "Close" returns to the same scroll position; "Get Involved" and every label do nothing.
- Both mailing-list forms accept typing and submit nothing, show no confirmation, and the only address shown ends in .example.
- Hovering the header controls and photographs changes nothing.
- Only the two measured hex values appear in the build, black and pale pink are word-described tints and shades, and no real photography, artwork, or logo is loaded.
- No second page, banner, popup, spinner, video, or external request appears anywhere.
- At 390 px wide the page compresses into a shorter single-column scroll, "About" stays reachable, the heading stagger still runs, nothing scrolls horizontally, timings are unchanged, and under reduced motion everything rests settled and fully visible.
