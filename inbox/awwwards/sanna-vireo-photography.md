---
title: Sanna Vireo Photography
sourceUrl: https://julianoni.com/
siteType: Portfolio
author: tole
tags: photographer-portfolio, minimal-white, photo-feed, intro-fade, bracket-navigation
---

# Sanna Vireo Photography

## Role

You are a front-end developer building the portfolio website of Sanna Vireo, a photographer and director. The build has two views: a homepage that is a single-column vertical feed of full-width photographs, and an About view with one short paragraph, two contact rows, and website credits. The homepage opens with a brief intro screen — the photographer's name and role fading in on plain white — which then clears to reveal the feed. A fixed header carries the name at the left and three bracketed navigation labels at the right, and a fixed caption bar above the feed names the current editorial series in the centre with a position counter at the right. Only the first photograph of the feed is built, as a labelled placeholder box. The About view keeps the same header and is otherwise mostly empty white space, with its text gathered in a narrow block at the top right and the credits pinned at the bottom right.

## Goal

The site should feel like a quiet white gallery wall that happens to be a web page: plain white everywhere, black text, mid-grey for whatever is inactive, and nothing competing with the photograph. Type is small, plain, and uppercase in the header; the only large moment is the intro name. Motion is restrained to three gestures — the intro lines fading in one after the other, the intro clearing away, and navigation labels warming from grey to black under the pointer. Everything else rests still. The photograph itself is a labelled placeholder box; no real media is loaded.

## Rules

- Use only the fictional photographer, magazine name, people, places, contact details, and copy written in this prompt. Invent no further photographs, series, clients, exhibitions, awards, or biography.
- No hex colour values appear anywhere in the build. The palette is described in words only — plain white, black, and mid-grey — because no distinct colour value was confidently measured.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- Only one control switches views: "[ ABOUT ]" opens the About view, and the "SANNA VIREO" name returns to the homepage. "[ SELECTED ]" and "[ WORKS ]" are static, inert labels, because their destinations were not recorded.
- Only the first photograph of the feed is built. The remaining photographs implied by the counter, any section below the feed, and any footer were not observed, so none of them is built, and the counter never changes.
- The caption counter reads "1 | 58" at all times; it is static text, not a working position indicator.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: editorial photograph — a model in a scarlet patterned dress reclining on a white sheet, a scarlet chair at the top of the frame".
- Respect reduced-motion preferences: under reduced motion the intro screen is skipped entirely and the homepage opens settled on the photo feed, and navigation labels change colour instantly with no timed transition.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

No hex values are used, because none was confidently measured; colour is described in words only. The page ground is plain white throughout both views and on the intro screen. Text is black: the photographer's name, the active navigation label, the caption, the counter, the About paragraph, and the credits. Mid-grey is reserved for what is inactive or quiet: the inactive navigation labels and the email address on the About view, each warming to black on hover with the measured timing in the motion table. The intro name begins as very faint grey and deepens to solid black as it fades in. The photograph placeholder is full colour in spirit — its label describes a scarlet dress and chair against white — but the box itself is a neutral pale block with its label in small black sans; no other colour family appears in the interface.

Typography by character only, never by name. Everything is set in a small, plain sans-serif with even strokes and no decoration. The header is all uppercase: the name at the left and the three bracketed labels at the right, all at the same small size. The intro name is the one exception — larger and bolder than everything else, uppercase, with the role line beneath it smaller. The caption and counter match the header's small uppercase sans. The About paragraph and contact rows use the same small sans, left-aligned in a narrow block, in ordinary sentence case for the paragraph. Nothing is set in a serif or monospace face.

## Intro screen

On load, before the feed, a plain white intro screen fills the viewport. Centred on it, two lines in black uppercase sans: "SANNA VIREO" in the larger, bolder size, and beneath it "PHOTOGRAPHER & DIRECTOR" in the smaller size. The name fades in first, from transparent — reading at first as very faint grey — to solid black over the measured intro timing in the motion table, and the role line follows with the same duration after its measured stagger delay. The whole intro then clears: the screen fades away over the measured clearing timing after its measured hold delay, revealing the homepage feed beneath with the header and caption bar already in place. The intro plays once on load and never returns; there is no button, progress indicator, or skip control on it. Under reduced motion it does not appear at all.

## Header

Fixed across the top of both views, on the white ground, sits the header. At the top left, "SANNA VIREO" in small uppercase black sans; choosing it returns to the homepage. At the top right, three bracketed labels in this exact order: "[ SELECTED ]", "[ WORKS ]", "[ ABOUT ]", in the same small uppercase sans. The current view's label is black and the others are mid-grey: on the homepage "[ SELECTED ]" is black, and on the About view "[ ABOUT ]" is black. This active marking is a build assignment inferred from the observed grey-inactive, black-active pattern; which label was active on the homepage was not directly recorded. Hovering a label — and the name itself — warms its colour from grey toward black over the measured hover timing in the motion table, and leaving reverses it. "[ SELECTED ]" and "[ WORKS ]" are inert; only "[ ABOUT ]" and the name act. There is no search field, menu button, or social row in the header.

## Caption bar

Fixed above the photo feed on the homepage only, beneath the header, runs a quiet caption bar in small uppercase sans. In the centre, the series name "LUMEN QUARTERLY EDITORIAL" in black. At the right, the counter "1 | 58" in black. The left of the bar is empty. The counter stayed fixed throughout observation and never changes in the build; scrolling does not advance it, and the caption does not change either. The caption bar does not appear on the About view.

## Homepage photo feed

Below the caption bar, the homepage is a single-column vertical feed of full-width photographs, one image centred per view on the white ground. Only the first photograph is built, as a large labelled placeholder box filling the width of the feed: "Placeholder: editorial photograph — a model in a scarlet patterned dress reclining on a white sheet, a scarlet chair at the top of the frame". The remaining photographs implied by the counter were not observed — sustained scrolling never moved past the first photograph and the counter never changed — so no further images, captions, section below the feed, or footer are built. A very slow upward drift of the first photograph while scrolling was observed in an earlier pass, but no transform or duration was recorded for it in the rendered capture, so the photograph is built static. Hovering the photograph could not be tested, so it has no hover behaviour and is inert.

## About view

Choosing "[ ABOUT ]" replaces the homepage with the About view, keeping the same fixed header, with "[ ABOUT ]" now black and the other labels mid-grey. The caption bar and photo feed are gone. The view is mostly empty white space. In a narrow block at the top right, left-aligned in small plain sans, one short paragraph reads in full: "Sanna Vireo is a Finnish-Portuguese photographer. She studied visual arts in Veldra and is now based in Corvina." Below the paragraph, two contact rows in the same small sans, in this exact order: "Email" with "contact@sanna-vireo.example" beside it in mid-grey, and "Instagram" with "@sanna.vireo" beside it. Both values warm from grey to black on hover with the measured hover timing; both are inert labels, not working links. Pinned at the bottom right, the credits read "Website Credits" with "Theo Lindqvist / Clara Fontana" beneath or beside it, in small plain sans. No portrait, client list, exhibition history, or form appears anywhere on the view. Returning home is done through the "SANNA VIREO" name, with no transition timing recorded for the view change.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling and hovering through the homepage. On desktop, 11 animations were recorded as started and 1 as cancelled; on mobile, 5 were recorded as started and 1 as cancelled. The page measured exactly one viewport tall on both sizes — 900 px on desktop and 844 px on mobile — so the feed does not scroll as an ordinary document, which matches the earlier observation that sustained scrolling never moved past the first photograph. No consent control was clicked on either viewport, and no non-anchor button existed to click. The headline findings against the earlier stylesheet-only table are fourfold. First, the intro is now measured exactly and identically on both viewports: two lines fade in over 1200 ms with ease-in-out, the second delayed 500 ms behind the first, with sampling catching the fade travelling from opacity 0 to 1; the old table had the 1200 ms duration but could not resolve the stagger delay, which it listed as an unknown variable. Second, the intro clearing is confirmed live: the intro screen fades over 800 ms with ease-in-out after a 2000 ms hold delay on both viewports, sampling catching its opacity falling from 1 to effectively 0, although the transition event itself was recorded as cancelled as the screen left the page. Third, the navigation hover is confirmed rendered on desktop: the name and navigation labels transition colour over 200 ms with ease, recorded six further times during the hover pass, while on mobile only the initial selected-label colour transition ran and no hover transitions followed, as expected without a pointer. Fourth, a page-transition layer fading opacity over 800 ms with ease-in-out and no delay ran on both viewports, sampling catching it falling from 1 to effectively 0; it could not be tied to a named visible element, so it is listed but not built separately. Conversely, the header-menu, work-category, and loading-indicator values from the stylesheet were not recorded running on either viewport and stay unbuilt, and the slow photograph drift produced no recorded transform, so the photograph rests static. The About view was not part of the rendered capture; its hover timing reuses the measured link value from the stylesheet, which the desktop capture confirmed on the header.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intro name fade-in | Load | The "SANNA VIREO" intro line | Fades from transparent, reading as very faint grey, to solid black; sampling caught opacity travelling from 0 to 1 on both viewports | 1200 ms | 0 ms | ease-in-out | Opacity only; one iteration | Measured in rendered capture on both viewports; built |
| Intro role fade-in | Load | The "PHOTOGRAPHER & DIRECTOR" intro line | Fades from transparent to solid black, staggered behind the name; sampling caught opacity travelling from 0 to 1 on both viewports | 1200 ms | 500 ms | ease-in-out | Opacity only; one iteration | Measured in rendered capture on both viewports; built |
| Intro screen clear | Load | The whole white intro screen | Fades from opaque to effectively transparent, revealing the feed; sampling caught opacity falling from 1 to near 0 on both viewports, and the transition event was then recorded as cancelled as the screen left | 800 ms | 2000 ms | ease-in-out | Opacity only; one iteration | Measured in rendered capture on both viewports; built |
| Page-transition fade | Load | An unnamed page-transition layer | Opacity falls from 1 to effectively 0 on both viewports; the visible element it belongs to was not identified, so no separate behaviour is assigned | 800 ms | 0 ms | ease-in-out | Opacity only; one iteration | Measured in rendered capture on both viewports; not built separately |
| Navigation and name colour | Hover | The "SANNA VIREO" name and the bracketed navigation labels | Colour warms from mid-grey to black on hover and reverses on leave; recorded six further times during the desktop hover pass, never on mobile | 200 ms | 0 ms | ease | Colour only; one iteration | Measured in rendered capture on desktop; built |
| Selected label colour | Load | The active "[ SELECTED ]" label | A single colour transition as the homepage settles, recorded once on each viewport | 200 ms | 0 ms | ease | Colour only; one iteration | Measured in rendered capture on both viewports; built |
| About contact colour | Hover | The email address and social handle on the About view | Colour warms from mid-grey to black on hover; observed in an earlier pass, with the timing from the measured stylesheet link value that the desktop capture confirmed on the header | 200 ms | Not recorded | ease | Colour only; one iteration | Measured stylesheet value, About view not captured rendered; built |
| General fade-in | Load | Unnamed fading blocks | Opacity fade-in from the measured stylesheet value with a variable delay; no separate instance was recorded beyond the intro lines | 800 ms | Variable, not recorded | ease-in-out | Opacity only; one iteration | Measured stylesheet value, not recorded live separately; not built separately |
| Header menu opacity | Not recorded | The header menu container | Opacity change from the measured stylesheet value; not recorded running on either viewport | 300 ms | Not recorded | ease | Opacity only; one iteration | Measured stylesheet value, not recorded live; not built |
| Work-category media and hover label | Hover | Category tiles and their hover labels | Media opacity easing toward a partial fade and a label fading in, from measured stylesheet values; no such tiles were observed on the homepage and none ran in capture | 300 ms | Not recorded | ease | Opacity only; one iteration | Measured stylesheet value, not recorded live; not built |
| Loading indicator opacity | Load | A loading indicator over lazy media | Opacity change from the measured stylesheet value; not recorded running on either viewport | 400 ms | 100 ms | ease-in-out | Opacity only; one iteration | Measured stylesheet value, not recorded live; not built |
| First-photograph drift | Scroll | The first photograph | A very slow upward drift while scrolling, observed in an earlier pass; no transform or duration was recorded in capture and the counter never changed | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; photograph built static |
| Photograph hover | Hover | The first photograph | Could not be tested; the image was reported as covered during observation | Not recorded | Not recorded | Not recorded | Not recorded | Not verified; no hover behaviour built |
| View change | Click | Homepage to About view and back | No transition timing was recorded for switching views | Not recorded | Not recorded | Not recorded | Not recorded | Not recorded; views simply replace each other |

No other motion exists in the build: no parallax, carousel, counter animation, ticker, or scroll-driven scaling. The kinetic character is a name materialising on white, a pause, the white dissolving into a photograph, and then stillness broken only by labels warming under the pointer.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page measured exactly one viewport tall at both sizes, so the composition is a single fixed screen rather than a scrolling document; the intro sequence ran identically at both sizes — both lines fading over 1200 ms with the 500 ms stagger, the screen clearing over 800 ms after the 2000 ms hold, and the page-transition fade over 800 ms; the selected label's 200 ms colour transition ran at both sizes, while hover colour transitions ran on desktop only; and at the mobile size the name and the three navigation labels sat along the bottom edge of the screen rather than the top, with the photograph centred in the upper portion. Build decisions for narrow screens: keep the intro centred with the same two lines at a reduced size and identical timings; move the header row — name at the left, the three bracketed labels at the right — to a fixed bar along the bottom edge, in the same order; keep the caption bar above the photograph with "LUMEN QUARTERLY EDITORIAL" centred and "1 | 58" at the right, shrinking the type before allowing any wrap; let the photograph placeholder fill the width above the bottom bar; and on the About view, widen the narrow text block to most of the screen width while keeping it toward the top, with the credits still pinned at the bottom right above the navigation bar. Nothing scrolls horizontally at any width, and every timing is identical at both sizes. The About view at mobile width was not captured, so its narrow arrangement is a build decision only.

## What does not exist

- No photographs beyond the first, and no way to advance the feed; the counter "1 | 58" never changes.
- No destinations behind "[ SELECTED ]" or "[ WORKS ]"; both stay inert, and no separate pages are built for them.
- No footer, section below the feed, or closing block on the homepage.
- No portrait, client list, exhibition history, biography beyond the one paragraph, or contact form on the About view.
- No working email or social link; both contact values are inert labels, the email on an example domain.
- No photograph drift, parallax, carousel, or hover effect on the photograph.
- No header-menu fade, category tiles, hover labels, or loading indicator, despite their measured stylesheet values; none was recorded running.
- No page transition between the homepage and the About view.
- No shop, prices, search, newsletter field, or address block anywhere.
- No real photography or logo artwork; the one image is a labelled placeholder box.
- No banner, popup, badge, chat widget, or consent prompt.
- No serif or monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic small plain sans stack throughout, larger and bolder only for the intro name, and no hex colour values anywhere — plain white, black, and mid-grey described in words. On load, show the white intro screen: "SANNA VIREO" fading in over 1200 ms with ease-in-out and no delay, "PHOTOGRAPHER & DIRECTOR" beneath it fading in over 1200 ms with ease-in-out after a 500 ms delay, then the whole screen clearing over 800 ms with ease-in-out after a 2000 ms hold, revealing the homepage. The homepage in exact order: the fixed header — "SANNA VIREO" at the top left, "[ SELECTED ]", "[ WORKS ]", "[ ABOUT ]" at the top right, the selected label black and the others mid-grey, name and labels warming from grey to black over 200 ms with ease on hover; the fixed caption bar with "LUMEN QUARTERLY EDITORIAL" centred and "1 | 58" at the right; and the single full-width photograph placeholder, static and inert, labelled with the scarlet-dress description. The About view keeps the header with "[ ABOUT ]" black, and shows the one paragraph exactly as written in a narrow block at the top right, the "Email" and "Instagram" contact rows beneath it warming from grey to black over 200 ms with ease on hover, and the "Website Credits" line pinned at the bottom right, everything else empty white. "[ SELECTED ]" and "[ WORKS ]" do nothing; "[ ABOUT ]" opens the About view and the name returns home, with no view transition. At narrow widths the header row moves to a fixed bottom bar and the intro, caption, photograph, and About block follow the responsive decisions above with identical timings. Under reduced motion, skip the intro entirely, open settled on the feed, and change label colours instantly.

## Verify

- On load the white intro shows "SANNA VIREO" fading in over 1200 ms, "PHOTOGRAPHER & DIRECTOR" following over 1200 ms after a 500 ms delay, then the screen clears over 800 ms after a 2000 ms hold to reveal the feed.
- The homepage shows the fixed header with the name at the left and "[ SELECTED ]", "[ WORKS ]", "[ ABOUT ]" at the right, the selected label black and the others mid-grey; hovering the name or a label warms it from grey to black over 200 ms.
- The caption bar reads "LUMEN QUARTERLY EDITORIAL" in the centre and "1 | 58" at the right, and neither ever changes.
- One full-width photograph placeholder fills the feed, labelled with the scarlet-dress description, static and inert, with no further images, footer, or section below.
- Choosing "[ ABOUT ]" opens the About view: the paragraph exactly as written in a narrow top-right block, the "Email" and "Instagram" rows beneath it warming to black over 200 ms on hover, and "Website Credits" pinned at the bottom right; the name returns home with no transition.
- "[ SELECTED ]" and "[ WORKS ]" do nothing when chosen, and no banner, form, shop, or search appears anywhere.
- No hex colour values and no real photography appear in the build.
- At 390 px wide the intro timings are unchanged, the name and navigation labels sit in a fixed bottom bar, the caption and counter stay on one line, and nothing scrolls horizontally; under reduced motion the intro is skipped and the feed opens settled.
