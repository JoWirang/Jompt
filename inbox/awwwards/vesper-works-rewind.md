---
title: Vesper Works — The Rewind
sourceUrl: https://tlb.betteroff.studio/
siteType: Agency & Studio
author: tole
tags: living-archive, horizontal-timeline, entry-gate, music-player, month-index
---

# Vesper Works — The Rewind

## Role

You are a front-end developer building The Rewind, the living year-archive of Vesper Works, a small fictional design studio. The site is an entry gate leading to a horizontal timeline of image cards, with a second About view. A visitor first meets a stark white gate: the word "Loaded" at the top left, an enormous heavy black all-caps title in the centre, two underlined entry choices beneath it, a two-column index of the twelve months with their entry counts on the right, and a small music-player pill at the top right whose track title scrolls in a slow marquee. Choosing either entry option leads to the timeline: a fixed top bar with a small logo at the left, four navigation items, and the same music pill at the right; below it, one long horizontal row of image cards of staggered heights, each with a small caption underneath; and along the bottom, an article count, three filter labels, and a ruler of month names that travels with the row. Scrolling vertically moves the row sideways until it ends at a large centred title card. The About view inverts everything: a black ground, a glowing blue chrome globe carrying the studio monogram, and a huge white heavy title above numbered sections and a word of thanks. There is no login, checkout, signup, search, or form anywhere in this build.

## Goal

The page should feel like a studio's year pinned to a very long wall: mostly white, mostly black type, the photographs supplying all the colour. The typography does the shouting — very heavy, tightly packed, all-caps display lettering for the titles, set against tiny plain labels for navigation, captions, counts, and the music pill. The timeline's staggered card heights keep the row from reading as a grid; it should feel collected rather than composed, tall cards beside short ones, captions ticking along underneath like index cards. The month ruler and the filter labels along the bottom give the row a measuring-tape quality, as if the year itself were being unrolled. The About view is the same voice turned inside out — black instead of white, one electric blue object glowing in the dark, and the same heavy capitals now speaking in first person plural about highlights, influences, and what comes next. Every photograph and the globe are labelled placeholder boxes; no real imagery is loaded, and no audio ever plays.

## Rules

- Use only the fictional studio name, archive title, month counts, captions, track titles, and copy written in this prompt. Invent no further people, clients, projects, prices, or contact details.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; pure white, pure black, and the full-colour photography tones are described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The entry gate is the first view, and reloading returns to it. Both entry choices lead to the timeline view; the "with sound" choice plays no audio in this build, because no sound was verified.
- The music pill is interactive only as a label system: its title marquees, choosing it opens a short track list, and choosing a track swaps the displayed title with the measured slide. No audio is loaded or played at any point.
- All links point to in-page anchors only. "Timeline" leads to the timeline view and "About" leads to the About view; "Drift", "Index", and the About footer links are static, inert text because their destinations were not verified.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: timeline photograph — studio wall, March".
- Respect reduced-motion preferences: under reduced motion the marquee rests still, the noise overlay is omitted, fades and slides settle instantly, and the timeline row is laid out statically for ordinary horizontal scrolling.
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Near-black #1c1c1c: the heavy display titles, the active navigation item, and the body of the black About ground, deepened toward pure black described in words.
- Charcoal #3b3b3f: secondary headings, the music pill's frame and text, and the darker placeholder faces.
- Warm grey #5c5757: inactive navigation items, captions, and the month counts on the entry gate.
- Cool grey #9ca3af: the month ruler, filter labels, hairlines, and quiet metadata along the bottom of the timeline.
- Pale warm grey #d2d0cf: placeholder card faces, the pill's resting fill, and soft dividing bands.
- Light grey #e0e0e0: the faintest card faces and the track list's row separators.
- Translucent blue #3b82f680: the glow around the About globe, used at its measured translucency over the black ground; the globe's bright chrome blue core is described in words and mixed from this colour.

Colour beyond these values — the white of the gate and timeline ground, the pure black of the About ground, and the full-colour tones of the timeline photographs — is described in words only and mixed at partial opacity; no further hex value is introduced for them. The overall impression is a white room, black capitals, grey small print, and colour that arrives only inside the image cards, until the About view turns the room black and lights one blue object in it.

Typography by character only, never by name. The big titles — the entry-gate title, the end-of-timeline title card, and the About heading — use a very heavy, tightly packed, all-caps bold sans-serif, set enormous, with line breaks that stack the words into a solid block. The About body copy uses the same heavy capitals at a large size, so whole paragraphs read as posters. Everything else — navigation, captions, month index, counts, filter labels, the ruler, and the music pill — uses a small plain sans-serif, mostly in capitals for labels and sentence case for the track titles. A monospace character appears only in the smallest metadata, if at all; nothing is set in a serif face. The contrast is the identity: poster capitals against index-card small print, with nothing in between.

## Entry gate

The first view is a full-screen white page. At the top left, in small plain type, stands the single word "Loaded". In the centre, very large heavy bold black all-caps text reads "Vesper Works® THE REWIND (VW®/2026)", stacked into a tight block that dominates the screen. Beneath it, two centred underlined choices: "Enter with sound →" and "...or without". Both lead to the timeline view; neither plays audio in this build. On hover, "...or without" shows its underline clearly; no other hover change was clearly visible on the gate, so the rest of the gate rests unhovered.

On the right side of the gate stands a two-column month index with counts, in small plain capitals, reading in order: "JANUARY 14", "FEBRUARY 17", "MARCH 15", "APRIL 16", "MAY 19", "JUNE 14", "JULY 18", "AUGUST 16", "SEPTEMBER 15", "OCTOBER 14", "NOVEMBER 17", "DECEMBER 9". The index is inert text; choosing a month does nothing, because no month destination was verified. At the top right sits the small music-player pill described in its own section below, already showing its first track title in a slow marquee. On arrival the intro title's letters appear to assemble and scramble into place before settling, over roughly a second by visual estimate; that sequence's exact timing was not recorded, so build the title settled in its final form with no letter animation. Reloading the page returns to this gate. Nothing else is on the gate: no strapline, no scroll cue, no footer.

## Music-player pill

At the top right of both the gate and the timeline sits a small rounded pill: a tiny cover-art placeholder square at its left, labelled "Placeholder: track cover", and the current track title beside it, scrolling sideways in a continuous marquee when it is wider than the pill. The first track shown is "Mara Vale — Static Bloom", and the title repeats as it scrolls so the loop has no gap. The marquee runs on the measured timing in the motion table; in rendered capture it sat paused at first and ran once the pill was chosen, so build it running continuously is acceptable, and under reduced motion it rests still showing the start of the title.

Choosing the pill opens a short track list beneath it: three rows, each with the track title above the artist name in small plain type — "Static Bloom / Mara Vale", "Copper Rain / The Low Fields", and "Secondhand Sun / June Arcade". Choosing a row swaps the pill's displayed title to that track, the old title sliding out and the new one sliding in with the measured slide timing in the motion table, and closes the list. The list itself appears and disappears plainly; no separate opening timing was recorded. No audio is loaded, buffered, or played by any of this — the pill is a label system only. The displayed track may differ between visits; build the first track as the resting state.

## Timeline view — top bar

After entry, a fixed top bar spans the screen. At the left, a small studio logo: the monogram "VW®" in heavy capitals, built as plain text. Beside it, the navigation reads "Timeline, Drift, Index, About" in small plain type, with "Timeline" shown in black as the active item and "Drift", "Index", and "About" in warm grey. "Timeline" leads to the timeline view and "About" leads to the About view; "Drift" and "Index" render as static, inert text because their destinations were not verified. On hover, a navigation item's opacity shifts with the measured timing in the motion table; no colour change, underline, background, or dropdown was clearly visible, so build nothing beyond that quiet fade. The music-player pill rests at the top right of the bar, unchanged from the gate. The bar stays fixed while the row beneath it moves.

## Timeline view — the horizontal row

The body of the view is a single horizontal row of image cards of staggered heights — tall, medium, and short cards alternating without a repeating pattern, their tops and bottoms deliberately unaligned, each card carrying a small caption underneath in plain capitals. Every card is a labelled placeholder box in a varied tone mixed from the measured colours, reading for example "Placeholder: timeline photograph — workshop table, June"; the photographs themselves are full-colour in the original, and their individual subjects were not catalogued, so the labels stay generic and no subject is invented beyond a month and a plain description. Cards fade in as their imagery arrives, with the measured picture timing in the motion table; build the placeholders fading in on entry and then resting fully visible.

Three captions are given exactly, in this form: "1 NOTICE (MARCH)", "9 TEACH (MARCH)", and "15 SHOWCASE (JANUARY)" — a number, a category word, and a month in parentheses. The remaining cards follow the same caption form, numbering upward and drawing their category from the three filter words below and their month from the ruler, so the row reads as a numbered index of the year. Hovering a card produced no clearly visible change, so cards rest unhovered with no lift, zoom, or overlay. Choosing a card does nothing in this build; no article view was verified, so no card is a link.

Scrolling vertically moves the row sideways, the month ruler travelling with it, until the row ends at the title card. That scroll-linked movement's timing was not recorded — it is driven directly by the visitor's scrolling — so build it as a direct mapping from vertical scroll to horizontal travel with no invented easing or duration, and under reduced motion lay the row out for ordinary horizontal scrolling instead. The view is exactly one screen tall; the page itself does not scroll downward.

## Timeline view — bottom line and month ruler

Along the bottom of the screen runs a quiet metadata line in small plain type: "184 articles" at the left, then the three filter labels "NOTICE SHOWCASE TEACH" spaced apart. The labels are inert text in this build; whether they filter the row was not verified, so choosing one changes nothing and no active state is shown. Beneath or beside that line runs the month ruler: the twelve month names in order, "JANUARY FEBRUARY MARCH APRIL MAY JUNE JULY AUGUST SEPTEMBER OCTOBER NOVEMBER DECEMBER", in cool grey capitals, moving with the row as it scrolls so the current stretch of the year is always named. At the far end of the row the ruler shows "DECEMBER" / "NOVEMBER" as the year runs out. The ruler is a measuring tape, not a control; it has no ticks, numbers, or clickable months beyond the names themselves.

## Timeline view — end title card

The row ends with a large centred title card repeating the gate's title in the same very heavy black all-caps block: "Vesper Works® THE REWIND (VW®/2026)". It stands alone at the far end of the timeline with generous white space around it, the ruler beneath it showing "DECEMBER" / "NOVEMBER". It is not a link and carries no button; it is the full stop at the end of the year. Scrolling back reverses the row exactly as it came.

## About view

Choosing "About" opens the About view: a black background, a single centred column of large text, and near the top a glowing blue chrome globe or ring carrying the monogram "VW®" on it, built as a labelled placeholder disc reading "Placeholder: glowing blue chrome globe with VW® monogram", its halo mixed from the measured translucent blue. Beneath it, a huge white heavy bold title in the same poster capitals: ""THE REWIND" (TR/2026) YOUR LIVING ARCHIVE OF VESPER WORKS®".

The body copy follows in large white heavy capitals, built exactly as written here, clipped marks and all; the missing words are not completed and not invented:

"WELCOME TO THE REWIND — A DIGITAL REFLECTION OF OUR PULSE AND PERSONALITY. THIS IS WHERE WE LOG THE MOMENTS THAT MOVED US, INDUSTRY DR…" (cut off).

"(WHAT YOU'LL FIND HERE)".

"(1) OUR HIGHLIGHTS" — "THE WINS, THE WORK, THE MOMENTS THAT DEFINED THE YEAR — SIGNATURE PROJECTS, RECOGNITIONS, AND MILESTON…" (cut off).

"(2) WHAT INSPIRED US" — "THE INSPIRATIONAL CURRENTS, PRODUCT DROPS, COLLABORATIONS, AND SOUNDS THAT KEPT OUR THINKING SHARP A…" (cut off).

"(3) LOOKING FORWARD" — "WHAT'S NEXT. THE IDEAS IN MOTION, THE VISION IN DEVELOPMENT, AND THE DIRECTION WE'RE STEPPING TOWARD — ON PURPOSE."

"(WORD OF THANKS)" — "THANK YOU FOR TAPPING IN WITH US. THE REWIND IS ONLY PART OF THE STORY. WE'RE BUILDING WHAT'S NEXT IN REAL TIME. STAY MOVING. STAY VESPER. ©Vesper Works®/2026".

Beneath the thanks stand three links in small plain type: "Site credits", "Vesper Works Studio", and "Contact us". Their destinations were not verified, so all three render as static, inert text. A plain "Back to Timeline" link returns to the timeline view as a build device, since the view must be leavable. Page changes in the original pass through a brief black screen carrying the large title; that interstitial's timing was not recorded as a standalone value, so build the change plainly with the measured slide and fade timings in the motion table and no invented black-screen duration. The About column scrolls vertically if it exceeds the screen; the globe and title rest settled with no floating or rotation.

## Grain overlay

Across the whole site sits a fixed, pointer-transparent film-grain overlay: a fine noise texture above everything, animating in stepped jumps on the measured timing in the motion table. It never intercepts clicks and never dims the type beneath it; it is the slight roughness that keeps the white from feeling digital. Build it as a subtle repeating noise layer at low opacity, stepped rather than smooth, and omit it entirely under reduced motion. It has no label, no control, and no off switch.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, hovering at each scroll step and clicking the non-anchor buttons. On desktop, 26 animations were recorded as started and 17 as cancelled; on mobile, 6 were recorded as started and none as cancelled. Both viewports measured exactly one screen tall — 900 px on desktop and 844 px on mobile — confirming the view does not scroll downward. The headline finding against the earlier stylesheet-only table is that the marquee is live after all: the earlier inspection found the marquee class nowhere in the page markup and recorded it as unused, but rendered capture shows two marquee elements carrying the music pill's track title, paused on arrival and running once the pill was chosen, each looping over 20000 ms, linear. The same capture confirmed the noise overlay running continuously, the media-background and picture fades, and a 1000 ms slide swapping the pill's title when a track row was chosen. Counts below include repeated recordings of the same systems as the capture hovered and clicked; they are evidence of the systems, not a list of distinct elements to build.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Track-title marquee | Load, and after choosing the pill | The music pill's title strip | The track title scrolls sideways in a seamless loop, repeating so there is no gap; recorded six times on desktop, sampling caught it travelling leftward; it sat paused on arrival and ran after the pill was chosen | 20000 ms | 0 ms | linear | Marquee, 0% to 100%, both keyframes linear; iterations infinite; fill none | Measured in rendered capture; built as specified. This corrects the earlier stylesheet-only note that the marquee was unused |
| Film-grain noise | Load, continuous | The fixed grain overlay's pseudo-element | The noise texture jumps in stepped increments, never smoothing; recorded once on desktop and still running at the end of capture | 1000 ms | 0 ms | steps(2) per keyframe; the effect-level easing reads linear | Noise, 0% to 100% in 10% steps, every keyframe steps(2); iterations infinite; fill none | Measured in rendered capture and stylesheet; built as the grain overlay, omitted under reduced motion |
| Media background fade | Load | The background layer behind each image card | The card background fades as its imagery settles; recorded three times on desktop and six times on mobile, sampling caught opacity falling toward zero as the picture took over | 500 ms | 0 ms | ease-out | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile; built on the placeholder cards |
| Picture fade-in | Load | Timeline photographs | Each picture fades in from transparent; recorded eight times on desktop, sampling caught opacity rising from 0 to 1 | 500 ms | 0 ms | cubic-bezier(0.23, 1, 0.32, 1) | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop; built on the placeholder boxes. The rendered easing is the recorded curve, not the plain ease-out its class name suggests |
| Track-title slide | Click, choosing a track row | The pill's cover figure and title strip | The outgoing title slides up and away while the incoming title slides up into place, travelling roughly a line-height; recorded eight times on desktop during the click pass | 1000 ms | 0 ms | cubic-bezier(0.19, 1, 0.22, 1) | Transform only; one iteration | Measured in rendered capture on desktop; built as the track-swap slide |
| Navigation link fade | Hover | Top-bar navigation items | Opacity shifts quietly; no colour, underline, or background change was clearly visible | 350 ms | not recorded | ease-out | not recorded | Measured stylesheet value; hovering in capture produced no separately recorded animation, so build only the quiet fade |
| Mobile menu link change | Hover or tap | Bottom mobile menu items | Colour, background-colour, and border-colour change together | 350 ms | not recorded | linear | not recorded | Measured stylesheet value only; not recorded in the rendered capture — build the mobile menu settled, with this change only if a pressed state is needed |
| Mobile menu dark delay | Load or hover | Mobile menu items on a dark ground | The same colour change, delayed so the menu settles after the ground | not recorded | 350 ms | not recorded | not recorded | Measured stylesheet value, delay only; build nothing beyond the settled menu |
| Mobile menu text fade | Hover or tap | The text inside mobile menu items | Opacity change | 350 ms | not recorded | linear | not recorded | Measured stylesheet value only; not recorded in capture |
| Underline sweep | Hover | Underlined links | An underline transforms into place | 750 ms | not recorded | cubic-bezier(0.19, 1, 0.22, 1) | not recorded | Measured stylesheet value only; the one clearly visible case, "...or without", is built with its hover underline |
| Double underline, resting | Hover | Double-underlined links | Two underline layers transform in sequence, the first delayed | 750 ms | 500 ms for the first layer; 0 ms for the second | cubic-bezier(0.19, 1, 0.22, 1) | not recorded | Measured stylesheet values only; not recorded in capture — build no double underline unless the link style calls for it |
| Double underline, hovered | Hover | Double-underlined links | The two layers transform again, the second now delayed | 750 ms | 0 ms for the first layer; 200 ms for the second | cubic-bezier(0.19, 1, 0.22, 1) | not recorded | Measured stylesheet values only; not recorded in capture |
| View fade | Page change | Entering and leaving views | Opacity crossfade between views | 500 ms | not recorded | ease-out | not recorded | Measured stylesheet value only; build the view change with this fade and no invented black-screen timing |
| View slide | Page change | Entering and leaving views | Transform slide between views, the same curve as the track-title slide | 1000 ms | not recorded | cubic-bezier(0.19, 1, 0.22, 1) | not recorded | Measured stylesheet value, and the same system recorded rendered in the pill; built for view changes |
| Rising lines | Load or scroll | Decorative line elements | Lines transform into place | 1000 ms | not recorded | cubic-bezier(0.19, 1, 0.22, 1) | not recorded | Measured stylesheet value only; no element was pinned to it in capture — build nothing |
| Close-mark transform | Hover or click | A close or cross mark | Transform change | 750 ms | not recorded | cubic-bezier(0.19, 1, 0.22, 1) | not recorded | Measured stylesheet value only; no such mark is built |
| Heading scale | Load or scroll | A scaling heading element | Transform scale into place | 1000 ms | not recorded | cubic-bezier(0.19, 1, 0.22, 1) | not recorded | Measured stylesheet value only; titles rest settled |
| Generic transition utilities | Various | Utility-classed elements | Short generic transitions of colour, opacity, or transform | 150 ms | not recorded | not recorded | not recorded | Measured stylesheet values; utility classes, not a visible system — build nothing distinct |
| Delay and duration utilities | Various | Utility-classed elements | Transition delays of 0 ms, 100 ms, and 200 ms; durations of 500 ms and 700 ms; group-hover delays of 0 ms and 100 ms | 500 ms and 700 ms where set | 0 ms, 100 ms, and 200 ms where set | not recorded | not recorded | Measured stylesheet values; utility classes only, already reflected in the rows above where they apply |
| Load letter scramble | Load | Entry-gate title letters | Letters assemble and scramble into place, then settle, over roughly a second by visual estimate | not recorded | not recorded | not recorded | not recorded | Not recorded — build the title settled in final form |
| Horizontal timeline travel | Scroll | Image row and month ruler | Vertical scrolling moves the row sideways, the ruler travelling with it, ending at the title card | not recorded | not recorded | not recorded | not recorded | Not recorded — scroll-driven; build a direct mapping with no invented easing, static row under reduced motion |
| Page-change black screen | Page change | The whole view | A brief black screen carrying the large title between views | not recorded | not recorded | not recorded | not recorded | Not recorded as a standalone value — build the change with the measured slide and fade only |
| Card and link hover | Hover | Image cards and navigation links | No distinct colour, size, or lift change was clearly visible; only "...or without" showed an underline | not recorded | not recorded | not recorded | not recorded | Not recorded — build unhovered apart from the measured navigation fade and that one underline |

No other motion exists in the build: no parallax, carousel, counter, cursor follower, or scroll reveal. The kinetic character is three quiet systems — a title forever scrolling inside a pill, grain forever stepping over the white, and a year of cards sliding sideways under the visitor's scroll — punctuated by one long, soft slide whenever the track or the view changes.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. On both sizes the view measured exactly one screen tall, and the media-background fade ran with the same 500 ms ease-out timing; on mobile it was the only system recorded, six starts and no cancellations, with no gate targets and no clickable buttons found by the capture. The marquee, noise, picture fade, and track slide were recorded on desktop only, and the mobile navigation sits along the bottom of the screen — four items in a row near the foot of the viewport — rather than in the top bar. The exact small-screen arrangement of the gate, month index, and card row was not pinned down, and no breakpoint values were recorded, so treat the following as build decisions rather than observed facts. On narrow screens, keep the gate's stacked title scaled to fit the width, move the month index beneath the entry choices in its two columns, and keep the music pill at the top right at a smaller width. In the timeline, move the four navigation items to a fixed bottom bar with the active item in black, shrink the cards while keeping their staggered heights and captions, and let the bottom metadata line and ruler sit above that bar without overlap. In the About view, let the centred column widen toward the screen edges and scale the poster capitals down so no line overflows. Nothing scrolls horizontally except the timeline row's intended travel, and the recorded timings are identical at both sizes.

## What does not exist

- No audio of any kind; "Enter with sound" leads to the same silent timeline, and the music pill changes labels only.
- No article view; timeline cards are not links and open nothing.
- No filtering behaviour; "NOTICE SHOWCASE TEACH" are inert labels with no active state.
- No month destinations; the gate's month index and the ruler are inert text.
- No "Drift" or "Index" page; those navigation items are inert.
- No destinations for "Site credits", "Vesper Works Studio", or "Contact us"; all three are inert text.
- No load letter-scramble animation; the gate title rests settled.
- No standalone black-screen interstitial timing; view changes use the measured slide and fade only.
- No card hover lift, zoom, or overlay, and no navigation dropdown.
- No login, signup, checkout, search, newsletter field, or form of any kind.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography, cover art, or globe artwork; every image is a labelled placeholder box.
- No serif type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic heavy sans-serif stack for the poster capitals and a generic plain sans-serif for the small print, with the seven measured colours only, mixing white, black, and photographic tones at partial opacity. Lay the entry gate out as a full-screen white view: "Loaded" top left, the stacked title "Vesper Works® THE REWIND (VW®/2026)" centred and settled, the two underlined entry choices beneath it, the two-column month index with its twelve counts on the right, and the music pill top right with its title marqueeing over 20000 ms, linear and infinite. Build the timeline as a second view switched in place: fixed top bar with the "VW®" monogram, navigation "Timeline, Drift, Index, About" with "Timeline" in black and the rest in warm grey fading on hover over 350 ms with ease-out, the pill at the right opening its three-row track list and swapping titles with a 1000 ms slide on cubic-bezier(0.19, 1, 0.22, 1); one horizontal row of staggered-height placeholder cards with numbered category-and-month captions, fading in over 500 ms, travelling sideways under vertical scroll with the month ruler, the "184 articles" line and "NOTICE SHOWCASE TEACH" labels along the bottom, and the end title card closing the row. Build the About view as a third in-place view: black ground, glowing globe placeholder, huge white title, the clipped poster copy exactly as written, the three inert links, and a "Back to Timeline" link, switching with the 1000 ms slide and 500 ms ease-out fade. Lay the stepped grain overlay over everything at 1000 ms with steps(2), infinite and pointer-transparent. "Timeline", "About", the entry choices, the pill, and its track rows are the only working controls; everything else is inert. Under reduced motion, still the marquee, omit the grain, settle every fade and slide instantly, and lay the row out for ordinary horizontal scrolling. Contact, if a label is ever needed, is hello@vesper-works.example and nothing else.

## Verify

- The entry gate is the first view and reload returns to it: "Loaded" top left, the stacked heavy title centred and settled, "Enter with sound →" and "...or without" underlined beneath it, the twelve-month index with counts on the right, and the music pill top right; choosing either entry choice reaches the timeline and no audio plays.
- The pill's title marquees seamlessly over 20000 ms, linear and infinite; choosing the pill opens the three track rows, and choosing a row swaps the title with a 1000 ms slide on cubic-bezier(0.19, 1, 0.22, 1) and closes the list, still with no audio.
- The timeline shows the fixed top bar with "Timeline" in black and "Drift", "Index", "About" in warm grey, one staggered row of labelled placeholder cards with numbered captions including "1 NOTICE (MARCH)", "9 TEACH (MARCH)", and "15 SHOWCASE (JANUARY)", the "184 articles" line, the "NOTICE SHOWCASE TEACH" labels, and the month ruler travelling with the row to the end title card.
- Vertical scrolling moves the row sideways directly, with no invented easing, and the view stays exactly one screen tall; cards and filter labels do nothing when chosen, and hovering a card changes nothing.
- Choosing "About" switches in place to the black view: glowing globe placeholder, huge white title, the clipped poster copy exactly as written with its cut-off marks, the three inert links, and a working "Back to Timeline" link.
- The grain overlay steps over the whole site at 1000 ms with steps(2), never intercepts clicks, and disappears under reduced motion, where the marquee also rests still and the row scrolls horizontally in the ordinary way.
- Only the seven measured hex values appear in the build, and no real photography, logo, cover art, or artwork is loaded.
- No article view, filter behaviour, month destination, form, banner, popup, or external request appears anywhere.
- At 390 px wide the gate, timeline, and About views still fit one screen tall with the navigation along the bottom, legible small print, and the same recorded timings, and nothing scrolls horizontally except the timeline row's intended travel.
