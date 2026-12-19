---
title: Allhours Athletics
sourceUrl: https://247-sports.tv/
siteType: Games & Sports
author: tole
tags: sports-film, full-screen-carousel, waveform-ruler, works-list, dark-hero
---

# Allhours Athletics

## Role

You are a front-end developer building the homepage and Works view of Allhours Athletics, a fictional sports production and film studio. The homepage is one fixed full-screen frame: a dark moving-image panel fills the screen, a heavy two-line headline sits at the top centre, a small vertical navigation stack rests at the top left, a stacked studio mark rests at the top right, a faint "LIVE NOW" label floats near the centre, a horizontal tick-and-waveform ruler crosses the middle with one tall peak marking the featured project, small project labels sit on either side of that peak, neighbouring project cards peek in from the left and right edges, a row of small playback controls runs along the bottom, and one enormous client word rises from the bottom edge. Below that frame, in the same page, sits the Works view: a filter row, a long single-column list of project entries in large type, large labelled photograph placeholders interleaved with three slogan lines, and a footer. There is no login, checkout, signup, search, or booking flow in this build, and no individual project page opens.

## Goal

The page should feel like a stadium tunnel at night: near-black surfaces, white heavy type, and one electric blue accent that is used sparingly, if at all, so the darkness stays in charge. The hero is a poster, not an article — the headline is set like a chant, the client word at the bottom is cropped by the frame edge like a billboard seen from too close, and the waveform ruler turns the project sequence into something that looks measured, like a heart-rate trace running across the screen. Then the Works view inverts everything: a white ground, black type, and a plain list that reads like credits rolling after a match. That hard flip from black stage to white index is the identity. Every photograph and the moving hero imagery are labelled placeholder boxes; no real photography, film, logo, or artwork is loaded.

## Rules

- Use only the fictional studio name, client names, project titles, director names, slogans, and copy written in this prompt. Invent no further clients, projects, people, places, prices, or contact details.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; white and any other tone are described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The hero is one fixed full-screen frame showing a single featured project. Scrolling does not scrub through further projects in this build, because that behaviour's timing was not recorded; the Works content follows below the hero in the same page.
- Respect reduced-motion preferences: under reduced motion every fade, reveal, and page transition is skipped and all content appears settled and fully visible at once.
- All links point to in-page anchors only. "WORKS" leads to the Works section below; every other navigation, filter, project, control, and footer item is static, inert text or a button that does nothing, because its destination or behaviour was not verified.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: hero film — sprinter leaving the blocks at night".
- No banner, popup, award badge, chat widget, or prompt appears anywhere on the page.
- The playback controls are inert: no film plays, no sound starts, and nothing enters full screen when they are chosen.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- True black #000: the deepest ground, used for the Works text, the footer text, and the darkest edges of the hero frame.
- Near-black green-grey #060809: the main hero background behind the film placeholder.
- Near-black blue-grey #0c0e0f: the hero panel tone where the film placeholder darkens toward its edges.
- Charcoal slate #161a1c: placeholder faces for darker photograph blocks and the shaded side of neighbouring cards.
- Deep slate #1e2428: mid-dark placeholder tones and the waveform ruler's quieter ticks.
- Blue-grey slate #23282f: the lightest of the dark family, used for card edges, ruler ticks near the peak, and soft divisions on the dark ground.
- Electric blue #00b2ff: a bright blue accent whose exact role was not verified; use it at most for the single tall peak of the waveform ruler, and nowhere else, so it reads as a signal rather than decoration.

Colour beyond these values — the white of the hero type, the white ground of the Works view, the full colour of the film and photograph placeholders, and any grey between the dark family and white — is described in words only and mixed at partial opacity; no further hex value is introduced for them. The overall impression is a black stage with white lettering above, and a white index with black lettering below, joined by one thin ruler of ticks.

Typography by character only, never by name. The headline, the enormous client word, the slogan lines, and the Works entries use a heavy, bold, slightly slanted-looking sans-serif, set tight and in capitals, with the second headline line noticeably larger than the first. The navigation, project labels, filter row, playback controls, and footer use a small plain sans-serif in capitals with generous letter spacing, quiet against the display type. The "LIVE NOW" label is the same small sans, faded to a whisper. Nothing on the page is set in a serif or a monospace face, and no italic text appears; the slant of the display type is part of its character, not an italic style applied to body copy.

## Hero — the full-screen film frame

The hero fills exactly one viewport and does not scroll internally. Behind everything sits a single full-screen dark panel: moving sports footage in the original, built here as a still labelled placeholder reading "Placeholder: hero film — sprinter leaving the blocks at night", composed of the near-black and slate tones with a soft pool of lighter tone described in words where the athlete would be, so the frame reads as a night stadium rather than a flat rectangle. The panel fades in on arrival with the measured timing in the motion table, then rests settled; the continuous movement of the footage itself is not reproduced, because it is driven by moving imagery whose timing was not recorded. Everything else in the hero — headline, navigation, mark, labels, ruler, cards, controls, and the giant word — sits above this panel and remains fully legible over it. The hero shows one featured project only; the neighbouring cards at the edges imply a longer sequence, but no further project replaces the featured one in this build.

## Hero — headline and studio mark

At the top centre, in white heavy capitals, the headline reads in two lines: "ATHLETE STORIES ROOTED IN HISTORY," on the smaller first line, and "BUILT FOR WHAT COMES NEXT." on the larger second line. The two lines are centred as a block, tight together, with the size jump between them clearly visible — the second line is the shout, the first is its lead-in. The headline does not wrap to a third line on a wide screen and carries no punctuation beyond the comma and full stop shown. At the top right rests the stacked studio mark: "ALL" above "HOURS" above a small rule, in the same heavy white capitals at a modest size, right-aligned against the margin, reading as a badge rather than a headline. The mark is inert text; choosing it does nothing. Neither the headline nor the mark casts a shadow, sits in a box, or carries a background fill; both are white lettering directly over the dark panel.

## Hero — vertical navigation

At the top left, a vertical stack of four small white capital items, left-aligned, one per line with even spacing: "ALLHOURS ATHLETICS", "WORKS", "ARCHIVE", and "CONTACT". The stack is built expanded, with all four items visible from arrival. "WORKS" is a link to the Works section below the hero; "ALLHOURS ATHLETICS", "ARCHIVE", and "CONTACT" render as static, inert text in the same style, because their destinations were not verified — they open nothing and navigate nowhere. On hover, a navigation item fades toward seventy percent opacity with the measured timing in the motion table; its colour, weight, size, and position do not change, and no underline, background fill, bracket, or dropdown appears. The navigation carries no numbers, icons, or dividers between items.

## Hero — live label, waveform ruler, and project labels

Near the centre of the frame, slightly above the ruler, the words "LIVE NOW" appear in small faded white capitals, low in opacity, as if broadcast furniture left on screen. Across the middle of the frame runs the waveform ruler: a horizontal line of many short vertical ticks in the slate tones, evenly spaced from near the left edge to near the right, like the teeth of a comb or a measured audio trace. One tick, at the position of the featured project, stands far taller than the rest — the single peak — and may carry the electric blue accent. The ruler is built static with the peak at the featured project; the peak does not travel, pulse, or respond to scrolling or hovering in this build, because that movement's timing was not recorded.

Small white project labels sit on either side of the peak, in the small plain sans, naming the projects around the featured one. Reading left to right, the labels are:

1. "NOVARA RUNNING BY MARA VELDT / SECOND WIND"
2. "KESTREL BY JONAH PRYCE / BACKYARD CHAMPIONS"
3. "BLOOMFIELD TOYS BY PETRA LINDQVIST / EVERYONE WANTS A TURN"
4. "VELTRA BY SOREN KADE / KILLER INSTINCTS"

The featured project's label sits nearest the peak; the others step away from it. The labels are inert text. No numbers, dates, or durations accompany them, and no label is underlined or boxed.

## Hero — neighbouring cards and the giant client word

At the left and right edges of the frame, partially cut off by the viewport, two neighbouring project cards peek in: the left card carries the word "VELTRA" and the right card carries the word "HALCYON", each in heavy white capitals over a dark placeholder face labelled "Placeholder: neighbouring project still". Only part of each card is visible — enough to read the word and sense the sequence continuing off-screen — and neither card is a link or a button. The cards rest settled; they do not slide, enlarge on hover, or swap places, because no such timing was recorded.

Along the bottom edge stands the giant client word "KESTREL" in enormous heavy white capitals, spanning most of the frame's width, its baseline at or just below the bottom edge so the letters feel cropped by the frame itself. The word is built fully visible above the edge rather than hidden behind anything; no strip, bar, or overlay covers it. It does not slide up on arrival or on scroll in this build, because that movement's timing was not recorded — it simply stands there, settled, like lettering on a stadium wall. No other word shares its line.

## Hero — playback controls

Along the bottom of the frame, above or beside the giant word's line where space allows, runs a row of three small white capital controls: "Play" at the left, "Fullscreen" near the centre, and "Sound ON" at the right, each in the small plain sans with a little vertical padding. All three are inert buttons: choosing "Play" starts no film, choosing "Fullscreen" changes no size, and choosing "Sound ON" produces no sound and does not change its own label. Their presence is broadcast furniture — the suggestion of a player — and nothing more. No progress bar, timecode, volume slider, or settings control accompanies them.

## Works view — filter row

Below the hero, the page inverts: a white ground described in words, black type, and a single centred column. The Works view opens with a filter row in small black capitals: "FILTER • ALL ◦ VIDEO ◦ PHOTO", with a filled dot after "FILTER" and open circles before "VIDEO" and "PHOTO", exactly as written. The row is static and inert — choosing "ALL", "VIDEO", or "PHOTO" filters nothing, highlights nothing, and reorders nothing, because the filtering behaviour was not verified. No counts, dropdowns, or search field accompany the row.

## Works view — the project list

Beneath the filter row runs the project list: seven entries, one per line, in large heavy black capitals, each in the form "CLIENT - TITLE (VIDEO/PHOTO) BY DIRECTOR". The entries, in order, are:

1. "NOVARA RUNNING - SECOND WIND (VIDEO) BY MARA VELDT"
2. "VELTRA - TEAR UP THE SCRIPT (VIDEO) BY DARIO FENN"
3. "ORBITAL X PAF - FW26 (VIDEO) BY LENA VERNHOLT"
4. "NORTHPEAK - REST LESS (VIDEO) BY MACKENZIE HALE"
5. "HALCYON - LET IT POUR (VIDEO) BY STEFAN AYLES"
6. "MAISON VERRE - VICTORY IS A STATE OF MIND (PHOTO) BY ANNA LINDHOLM"
7. "ORCHARD - THE RELAY (VIDEO) BY DEREK LANE"
 Each entry is inert text; choosing one opens no project page, because no project page was verified. The list is plainly longer in spirit than seven entries — the hero labels and neighbouring cards imply more work — but only these seven are built, and no further entries are invented. Entries are separated by generous vertical space rather than rules or boxes, and no thumbnails, dates, or client logos sit beside them in the list itself. As entries arrive in view they may use the measured clip reveal and label fade from the motion table; under reduced motion they appear settled at once.

## Works view — photographs and slogan lines

Interleaved with the list, large photograph placeholders break up the type: wide blocks at the column's width, each a labelled placeholder box in the slate and charcoal tones, for example "Placeholder: photograph — marathon pack crossing a bridge at dawn", "Placeholder: photograph — boxer wrapping hands in a dark gym", and "Placeholder: photograph — stadium floodlights over an empty track". No captions accompany them and they are not links. Between the photographs stand three slogan lines in the heavy black capitals, each on its own line, in this order:

1. "CRAFTING ATHLETIC HISTORY FOR TWO DECADES"
2. "BUILDING EXCELLENCE. PERFECTING EXECUTION."
3. "PUSHING BOUNDARIES. RAISING THE GAME."

The slogans are the only display lines in the Works view besides the entries themselves. The exact interleaving rhythm — which photograph follows which entry — was not pinned down; as a build decision, alternate a few entries, then a photograph, then a slogan, so the column breathes evenly from the filter row to the footer.

## Works view — footer

The column ends with a footer in small black capitals. First, a country list in one line: "Portugal Spain Turkey Argentina Brazil Chile Uruguay Italy Lithuania Poland". Then a row of links: "PART OF", "LEGAL NOTICE", "PRIVACY POLICY", "INFORMATION SECURITY POLICY", and "WHISTLEBLOWING CHANNEL". Then a button reading "WORK WITH US". Then three social labels: "PHOTO FEED", "SOCIAL PAGE", and "PROFESSIONAL NETWORK". Every footer item, including the button, is inert text; choosing one opens nothing, because no destination was verified. The legal labels are ordinary footer copy and nothing more. No address, email, telephone number, copyright line, or studio mark appears in the footer, and no form or newsletter field is present.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, hovering at each scroll step and clicking the non-anchor buttons. On desktop, 10 animations were recorded as started and 3 as cancelled; on mobile, 12 were recorded as started and 3 as cancelled. The page measured exactly one viewport tall on both sizes — 900 px on desktop and 844 px on mobile — confirming the hero is a fixed frame. The headline finding against the earlier stylesheet-only table is twofold. First, the page transition is now measured in the rendered page: opacity and filter change together over 150 ms after a 200 ms delay with cubic-bezier(0.4, 0, 0.2, 1), on both viewports — the earlier table could only cite the stylesheet's first 150 ms declaration beside an unverified unitless second declaration, and the rendered evidence settles the effective timing at 150 ms. Second, the intro overlay's fade-out is confirmed rendered at 600 ms with ease on both viewports, sampling on mobile catching its opacity falling from 1 to near 0 — but the long hold before that fade, roughly ten seconds by earlier observation, still has no recorded timing, so no loader sequence is built. The capture also recorded systems the earlier table did not name: the hero panel fading in over 300 ms, the page shell and header easing over 500 ms, and navigation items fading to seventy percent opacity over 300 ms on hover. Counts below include repeated recordings of the same systems as the capture hovered and clicked; they are evidence of the systems, not a list of distinct elements to build.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Intro overlay fade-out | Load | The black intro overlay with the studio mark | The overlay fades from fully opaque to transparent; sampling on mobile caught opacity falling from 1 to near 0, and the same system started on desktop | 600 ms | 0 ms | ease | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile, matching the measured stylesheet value; the hold before the fade is not recorded, so no loader is built and the hero shows directly |
| Hero panel fade-in | Load | The full-screen hero film panel | The panel fades from transparent toward fully opaque; sampling caught opacity rising from 0 to near 1 on both viewports | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile; built on the placeholder panel |
| Page shell ease | Load and view change | The page shell | Opacity, background colour, and text colour ease together as the shell settles and as the ground flips between dark and light; sampling caught the shell rising from 0 to 1 on mobile | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity, background colour, and colour; one iteration; fill backwards | Measured in rendered capture on desktop and mobile; built as the shell's settling ease |
| Header fade | Load and view change | The fixed header carrying navigation and mark | The header's opacity eases as it appears and as views change; sampling on desktop caught it falling toward 0 during a view change | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile; built as the header's fade |
| Navigation item hover fade | Hover | A navigation item | The item fades from full opacity to seventy percent; sampling caught opacity settling at 0.7 on both viewports | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile; built as specified |
| Page enter and leave | View change | The outgoing and incoming views | Opacity and filter change together as one view leaves and the next enters; sampling caught the incoming view rising from 0 and the outgoing view falling on mobile | 150 ms | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity and filter; one iteration; fill backwards | Measured in rendered capture on desktop and mobile; this settles the earlier stylesheet ambiguity — an additional unitless duration declaration in the stylesheet produced no separate rendered timing, so 150 ms after 200 ms is the built timing |
| Mobile menu panel colour | Tap | The small-screen menu panel | The panel's colour eases as the menu opens from its corner; only the colour change was recorded, not the panel's full movement | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Colour only; one iteration; fill backwards | Measured in rendered capture on mobile only; the panel's contents and full movement were not recorded, so the small-screen navigation is built expanded with no invented panel motion |
| Clip reveal | Scroll | Works entries and photograph placeholders | The element reveals from transparent and shifted down by 24 px to fully opaque in place | 700 ms | 150 ms | ease | Opacity and vertical shift | Measured stylesheet value only; not recorded in the rendered capture, which stayed on the hero frame — built on Works entries, settled under reduced motion |
| Label fade | Scroll | Project labels and entry details | Opacity and transform ease in after the reveal | 700 ms | 350 ms | ease | Opacity and transform | Measured stylesheet value only; not recorded in the rendered capture — built with the clip reveal |
| Plain fade | Load and view change | Fading elements generally | Opacity change | 200 ms | not recorded | ease | not recorded | Measured stylesheet value only; not separately recorded in the rendered capture — build nothing beyond the fades above |
| Generic transition utilities | Various | Elements using plain transition utilities | Transition at the utility duration | 150 ms; 200 ms; 300 ms; 500 ms variants | not recorded | not recorded | not recorded | Measured stylesheet values only; the rendered systems above already account for the visible 300 ms and 500 ms behaviour — no extra motion is built from the utilities alone |
| Intro hold | Load | The black intro overlay before its fade | The overlay rests for several seconds, roughly ten by earlier observation, before fading | not recorded | not recorded | not recorded | not recorded | Not recorded — no measured timing for the hold; no loader is built |
| Hero film crossfade | Scroll | The hero film panel | The footage crossfades to the next project as scrolling scrubs the sequence sideways | not recorded | not recorded | not recorded | not recorded | Not recorded — the hero shows one featured project; scrolling through projects is not reproduced |
| Waveform peak travel | Scroll | The tall peak of the ruler | The peak travels along the ruler to mark each new project | not recorded | not recorded | not recorded | not recorded | Not recorded — the ruler is built static with the peak at the featured project |
| Giant word slide-up | Scroll | The enormous client word | The word slides up from the bottom edge, fast, under a second by visual estimate | not recorded | not recorded | not recorded | not recorded | Not recorded — the word is built settled and fully visible |
| Navigation bracket expand | Hover | The vertical navigation | The stack expands from a single bracket mark to the full list | not recorded | not recorded | not recorded | not recorded | Not recorded — the navigation is built expanded with all four items visible |
| Work card hover enlarge | Hover | Neighbouring cards and Works entries | A card may enlarge under the pointer | not recorded | not recorded | not recorded | not recorded | Not recorded — the attempt could not be verified; cards and entries are built static |

No other motion exists in the build: no parallax, counter, marquee, carousel auto-advance, or cursor effect. The kinetic character is restraint — a panel fading in, a header settling, a view changing in a blink after a short pause — over a frame that otherwise holds still like a held breath.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. On both sizes the hero measured exactly one viewport tall, and the same systems ran with the same durations and easings: the intro fade-out at 600 ms, the hero panel fade-in at 300 ms, the shell and header eases at 500 ms, the navigation hover fade at 300 ms, and the page transition at 150 ms after a 200 ms delay. On mobile a "Menu" button appeared at the top left where the desktop shows the expanded stack, and opening it eased a small panel's colour over 500 ms; the panel's contents and full movement were not recorded, and no breakpoint values were recorded, so treat the following as build decisions rather than observed facts. On narrow screens, keep the single fixed hero frame: show the four navigation items expanded in a compact stack beneath a small "Menu" label, or as the stack alone if space is tight, keeping every item legible in the small white type; scale the two headline lines down to fit the width while keeping the second line larger; keep the stacked mark at the top right at a smaller size; let the waveform ruler span the width with its peak intact and the project labels shrink or step to two lines rather than colliding; let the neighbouring cards peek in less deeply; scale the giant word to the width; and keep "Play", "Fullscreen", and "Sound ON" along the bottom without overlap. In the Works view, let the column widen toward the screen edges, allow long entries to wrap to two lines, and stack the footer rows. Nothing scrolls horizontally at any width, and every timing is identical at both sizes.

## What does not exist

- No loader or intro sequence; the hero shows directly, despite the measured fade-out, because the hold before it was not recorded.
- No scrolling through hero projects, no film crossfade, and no second featured project; one settled frame with neighbouring cards only.
- No waveform peak travel, pulse, or response to scrolling or hovering.
- No giant-word slide-up; the word stands settled and fully visible.
- No collapsed navigation bracket state; the stack is expanded, and no menu panel motion is invented on small screens.
- No work card or entry hover enlargement.
- No individual project page, archive page, or contact page; those items are inert.
- No filtering behaviour behind the filter row.
- No working playback: no film, no sound, no full-screen change, no progress bar or timecode.
- No form, login, signup, checkout, search, or newsletter field.
- No captions under the Works photographs and no thumbnails or logos in the project list.
- No banner, popup, badge, chat widget, or prompt.
- No real photography, film, logo, or artwork; every image is a labelled placeholder box.
- No serif or monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic heavy sans-serif treatment for display type and a generic plain sans-serif for small type, and the seven measured colours only, mixing white and mid tones at partial opacity. Lay the hero out as a single fixed viewport frame: the dark film placeholder filling the screen and fading in over 300 ms with cubic-bezier(0.4, 0, 0.2, 1); the headline "ATHLETE STORIES ROOTED IN HISTORY," over "BUILT FOR WHAT COMES NEXT." at the top centre in white, the second line larger; the vertical navigation "ALLHOURS ATHLETICS", "WORKS", "ARCHIVE", "CONTACT" expanded at the top left, items fading to seventy percent opacity over 300 ms on hover; the stacked "ALL / HOURS" mark at the top right; the faded "LIVE NOW" label near the centre; the tick ruler across the middle with its single tall peak; the four project labels either side of the peak; the "VELTRA" and "HALCYON" neighbouring cards peeking from the edges; the inert "Play", "Fullscreen", and "Sound ON" controls along the bottom; and the giant word "KESTREL" standing at the bottom edge. The shell and header settle with their 500 ms eases, and moving between the hero and Works views uses the 150 ms transition after a 200 ms delay. Below the hero, build the Works view on a white ground: the inert filter row "FILTER • ALL ◦ VIDEO ◦ PHOTO", the seven project entries in order, labelled photograph placeholders interleaved with the three slogan lines, and the footer with its country list, legal labels, inert "WORK WITH US" button, and social labels. "WORKS" anchors to the Works section; everything else is inert. Works entries reveal over 700 ms with ease after a 150 ms delay, their details following over 700 ms after 350 ms. Under reduced motion, skip every fade, ease, transition, and reveal, and show all content settled at once.

## Verify

- The hero fills exactly one viewport: dark film placeholder, two-line headline at the top centre with the second line larger, expanded vertical navigation at the top left, stacked mark at the top right, faded "LIVE NOW", tick ruler with one tall peak across the middle, four project labels, neighbouring cards at both edges, three inert controls along the bottom, and the giant word "KESTREL" at the bottom edge — and nothing else.
- The film placeholder fades in over 300 ms, the shell and header settle over 500 ms, and no loader, film movement, peak travel, or word slide-up occurs.
- Hovering a navigation item fades it to seventy percent opacity over 300 ms and changes nothing else; the neighbouring cards and Works entries do not enlarge on hover.
- Choosing "WORKS" moves to the Works section with the 150 ms transition after its 200 ms delay; every other navigation item, filter item, project entry, control, and footer item is inert, and "Play", "Fullscreen", and "Sound ON" do nothing.
- The Works view shows the filter row exactly as written, the seven entries in order, labelled photograph placeholders, the three slogan lines in order, and the footer with its country list, legal labels, button, and social labels.
- Works entries reveal over 700 ms after 150 ms with their details following over 700 ms after 350 ms; under reduced motion everything appears settled with no fades or reveals.
- Only the seven measured hex values appear in the build, and no real photography, film, logo, or artwork is loaded.
- No project page, filtering, form, banner, popup, or external request appears anywhere.
- At 390 px wide the hero still fits one viewport with legible navigation, headline, ruler, labels, controls, and giant word, the Works column wraps cleanly, nothing scrolls horizontally, and every timing matches the desktop values.
