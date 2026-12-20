---
title: Northmere Pictures
sourceUrl: https://zauberbergproductions.com/
siteType: Music, Film & Entertainment
author: tole
tags: film-production, director-roster, fullscreen-showreel, work-grid, dark-portfolio
---

# Northmere Pictures

## Role

You are a front-end developer building the website of Northmere Pictures, a fictional film and commercial production company that presents its directors and its work. The build has two views. The homepage is a single full-screen showreel frame filling the whole viewport, with the company logo at the middle of the left edge, a small navigation at the middle of the right edge, one centred vertical column of director names laid over the picture, and the single word "Dramatization" in the bottom right corner. The Work view keeps the same logo and navigation and replaces the showreel and the name column with a three-column grid of sixty-three film thumbnails on black. There is no footer, no contact form, no account system, no shop, and no individual director page in the build. Every moving picture and every thumbnail is a labelled placeholder; no real media is loaded.

## Goal

The site should feel like a cinema screen with a roster printed over it: black ground, white type, and a tall column of names mostly dimmed to a translucent grey, with the one name at the vertical centre standing out in solid white and bold. The logo is the only serif element, set in tall, narrow old-style letters and stacked in two lines; everything else is a clean, plain sans-serif. Motion is minimal and quiet. The two measured transitions are short opacity fades: a director name brightening from dim to solid, and a navigation word brightening under the pointer or when it marks the current view. The showreel itself, the slow upward drift of the name column, and the change between views carry no recorded timing, so in the build the hero rests as a still frame, the column rests still with its centre name lit, and the views simply replace each other. Nothing bounces, parallaxes, pulses, or loops on a timer.

## Rules

- Use only the fictional company name, director names, film titles, brands, and copy written in this prompt. Invent no further directors, titles, clients, people, places, or contact details.
- Keep the palette to the two measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; black, white, grey, blue-grey, and warm skin tones are described in words only and set as named colour words or as white at partial opacity over black, never as new hex values.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The homepage hero is a still placeholder frame in its final visible state. Build no video element, no black loading screen, and no scene changes, because the showreel playback and the loading pause were observed without any recorded timing.
- The director-name column is static in the build, with the centre name in solid white bold and every other name dimmed. Build no upward scrolling loop, because the loop period was not recorded; the measured opacity transition still applies to a name changing between its dim and lit states.
- The navigation words are "Directors", "Work", and "Contact". Only "Work" switches to the Work view, and only the logo returns to the homepage view. "Directors" and "Contact" are inert plain text, because their destinations were not recorded.
- The Work grid holds exactly sixty-three thumbnails. Six carry the titles written in this prompt; the remaining fifty-seven are unlabelled still panels, and no further titles are invented to fill them.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: full-screen showreel frame".
- Respect reduced-motion preferences: under reduced motion the name and navigation opacity transitions are skipped, and every element rests settled and fully readable in its final state.
- No banner, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these two hex values:

- Signal green #00ff00: a small camera-monitor overlay mark inside the hero placeholder frame.
- Signal red #ff0000: a second small camera-monitor overlay mark inside the hero placeholder frame.

Only these two colours were measured, and their exact roles were not verified beyond belonging to the camera-monitor overlay graphics seen over the showreel picture, so in the build they appear only as two tiny monitor marks in the hero placeholder and nowhere else. Colour beyond these values is described in words only: black for the page background, the Work view ground, and the video area; white for the logo, the navigation words in their lit state, the highlighted centre director name, and the word "Dramatization"; semi-transparent grey, made from white at low opacity over black, for the non-highlighted director names and the resting navigation words; and muted blue-grey with warm skin tones inside the showreel and thumbnail placeholder faces, suggesting film stills without depicting any real scene. No other colours are asserted, and no further hex value is introduced for any of them. The overall impression is a dark cinema frame with white and grey type floating over it and two pinpoints of monitor colour.

Typography by character only, never by name. The logo is an old-style serif with tall, narrow letters, stacked in two lines with one letter stretched taller than its neighbours, giving it a carved, slightly archaic air against the plain picture. Everything else — the navigation words, the forty-six director names, the word "Dramatization", and the Work thumbnail captions — is a clean, plain sans-serif with no decorative detail. The director names are the largest text on the homepage after the logo, set one per line in a single centred column at a comfortable reading size, regular weight when dimmed and bold when lit at the centre. The navigation words are smaller, set in a short vertical stack. The Work captions are small, set in capitals in the same plain sans. Nothing is set in a monospace face, and no italic appears anywhere.

## Homepage hero frame

The homepage is one full-screen picture filling the whole viewport from edge to edge, with no margins, no frame, and no scrolling: the page measured exactly one viewport tall at both recorded sizes, and vertical scrolling did nothing. In the build this picture is a single still placeholder box labelled "Placeholder: full-screen showreel frame — a film still in muted blue-grey and warm skin tones, with camera-monitor overlay marks". The placeholder face is a flat muted blue-grey field with a warmer patch suggesting a lit face or interior, and it carries a small line of camera-monitor overlay text in a corner reading "SHUTTER 172.8 IRIS T 2.0 EI 800 WB 5600K", flanked by the two tiny measured monitor marks, one signal green and one signal red. The scenes the showreel cycles through — a figure in armour seen on a camera monitor, a man sawing wood outdoors, a child in blue pyjamas spinning against a blue patterned wall, two women laughing in bed — are named in the placeholder label's spirit only; none of them is depicted, sequenced, or timed in the build. The hero appears at once in its final visible state: no black loading screen precedes it, no fade brings it in, and no sound plays, because the loading pause was observed without a recorded duration and whether the picture carries sound was never verified. The logo, navigation, name column, and corner word all float over this frame.

## Logo and navigation

The logo sits at the middle of the left edge of the homepage, vertically centred against the picture, in white old-style serif capitals with tall, narrow letters. It reads "NORTHMERE", stacked as two lines, "NORTH" over "MERE", with the letter "O" in the first line stretched noticeably taller than the letters around it, so the wordmark reads as a small carved block rather than a line of text. Choosing the logo returns to the homepage view from the Work view; on the homepage itself it does nothing. The navigation sits at the middle of the right edge, vertically centred to match the logo, as a short vertical stack of three words in the clean plain sans, in this exact order: "Directors", "Work", "Contact". At rest each word is dimmed to a translucent grey, white at roughly a third of full opacity. Under the pointer a word brightens to solid white, and the word marking the current view also rests at solid white, each change running over the measured navigation timing in the motion table. Only "Work" is a working control: choosing it replaces the homepage with the Work view at once, with no transition. "Directors" and "Contact" are inert plain text that brighten under the pointer but lead nowhere, because their destinations were not recorded. There is no menu button, no search field, and no other chrome anywhere on either view.

## Director-name column

Over the centre of the hero frame stands a single vertical column of director names, centred horizontally, one name per line, in the clean plain sans. The column holds forty-six names in this exact order:

1. "Clara Vane"
2. "Milo Aren"
3. "Sana Pell"
4. "Jonas Krell"
5. "Harbor & June"
6. "Bruno Adler"
7. "Cleo Marchetti"
8. "Erik Sandell"
9. "fern."
10. "Alderman"
11. "Ruben Castell"
12. "Owen Lark"
13. "Hugo Ferris"
14. "Ingrid & Paul"
15. "Florian Weiss"
16. "Kenji Mori"
17. "Ilya Sorin"
18. "Nils Berger"
19. "Ruth Calloway"
20. "Mara Quinn"
21. "Lena Vogt"
22. "Sofia Brandt"
23. "Theo Marchand"
24. "The Alvaros"
25. "Aurelia"
26. "Anton Reber"
27. "Felix Arnault"
28. "Nora Lindqvist"
29. "Otto Brenner"
30. "Zara Mensah"
31. "Rudi Falk"
32. "pell"
33. "Victor Hale"
34. "Ramon Soler"
35. "Anders Holm"
36. "Iris Delacroix"
37. "Yusuf Haddad"
38. "Cole Bennett"
39. "Lucien Fabre"
40. "Grant Hollis"
41. "THE FERRERS"
42. "The Halloway Brothers"
43. "Sam & Theo"
44. "Milan Kovac"
45. "sorrel"
46. "Ellis Grant"

The names keep their mixed forms exactly as written: most are a first name and a surname in title case, a few are directing pairs joined with an ampersand, one is a pair introduced with "The", one is a pair of brothers, one stands in full capitals, and four are single lowercase or single-word mononyms, one of them ending in a full stop. The column is taller than the viewport, so its first and last names run off the top and bottom edges of the frame and are cropped by them; the visible middle of the column is what the visitor reads. Every name except one is dimmed to semi-transparent grey, white at roughly a third of full opacity. The name at the vertical centre of the screen, "The Alvaros", stands in solid white and bold, clearly brighter and heavier than its neighbours, and it is the frozen centre name of the build. A name passing between its dim and lit states changes opacity over the measured name timing in the motion table, a short fade rather than a snap. The column itself does not move in the build: no upward drift, no looping repeat of the list, and no travelling highlight, because the drift was observed without a recorded period and the highlight's journey therefore has no honest timing. The names are inert text; choosing one does nothing, and no director page opens, because no individual director page was ever recorded.

## Corner word

In the bottom right corner of the homepage, clear of the navigation stack above it, stands the single word "Dramatization" in small white plain sans. It sits alone with generous dark space around it, reads as a quiet caption or disclaimer against the picture, and does nothing when chosen. It appears on the homepage only, never over the Work grid, and it has no companion text, date, or mark anywhere else on the page. There is no footer beneath it and no further small print on either view.

## Work view

Choosing "Work" replaces the homepage with the Work view. The ground turns plain black, the hero frame and the name column and the corner word disappear, and the logo and navigation stay in their places at the middle of the left and right edges, with "Work" now resting in solid white as the current view and "Directors" and "Contact" dimmed. Between them fills a grid of film thumbnails in three columns, sixty-three thumbnails in total, each one a still placeholder panel labelled "Placeholder: film thumbnail — a muted film still", in muted blue-grey and warm tones on the black ground, with narrow dark gutters between panels. Six of the panels carry captions in small white capitals beneath or over their lower edge, in this exact order among the grid:

1. "'SISTERS' NORTHBANK THE ALVAROS"
2. "'BLOOM' VELLA CARE LENA VOGT"
3. "'ALL FOR LOVE' FRESHMART FLORIAN WEISS"
4. "'DETAIL IS THE LUXURY' SKYLINE AIR THE ALVAROS"
5. "'SNOW DAY' BRICKTOY GRANT HOLLIS"
6. "'THE PURSUIT' ORCHARD MOBILE x NORTHEL SORREL"

Each caption keeps its shape: a film title in single quotation marks, then a client name, then a director name, all in capitals except the small multiplication-style "x" joining the two client names in the last caption. The remaining fifty-seven panels are unlabelled stills with no caption, no title, and no invented client or director. The grid is taller than the viewport and scrolls vertically within the black view while the logo and navigation stay fixed at the sides; how far it scrolls and whether anything loads as it scrolls were not recorded, so the build simply presents all sixty-three panels in one scrollable column of rows. The thumbnails are inert: choosing one plays nothing and opens nothing, because no playback behaviour was recorded. Choosing the logo returns to the homepage view at once, with the hero frame, name column, and corner word restored exactly as they were, and no transition in either direction.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, loading the homepage, scrolling, and hovering the visible controls. On desktop, 9 animations were recorded as started and none as cancelled; on mobile, 23 were recorded as started and 17 as cancelled, the cancellations being interrupted repeats of the same name fade rather than separate effects. The page measured 900 px tall on desktop and 844 px tall on mobile — exactly one viewport at both sizes, confirming the homepage is a fixed full-screen frame rather than a scrolling page. No running animations were present in the snapshots taken after load, after scrolling, or at the end on either viewport, so every measured motion below is a short transition that settles; nothing loops as a recorded animation. Sampling caught a director name's opacity travelling between roughly a third and full, and a navigation word's opacity doing the same, which pins both fades to real elements. The headline findings against the earlier stylesheet-only table, in which every row was not recorded and the pooled durations could not be assigned, are threefold. First, the centre-name highlight is now measured: the selected director name fades its opacity over 200 ms with cubic-bezier(0.4, 0, 0.2, 1), fired once on desktop and repeatedly on mobile as the selection moved, assigning one of the previously pooled durations to a named element at last. Second, the navigation brightening is now measured: a navigation word fades its opacity over 150 ms with the same cubic-bezier(0.4, 0, 0.2, 1), fired five times on desktop during hovering and once on mobile, assigning the second pooled duration. Third, everything the old table could only describe stays unmeasured as timed motion: no animation was recorded for the showreel, the black loading pause, the upward drift of the name column, or the change to the Work view, and the remaining pooled stylesheet values — a 300 ms duration and a set of page fade and slide keyframes with no recorded usage — never fired in either capture, so none of them is built. A consent strip's entrance was also recorded, sliding over 400 ms, but no consent prompt is replicated in this build, so that timing is listed only to be excluded. Counts include repeats from hovering and from the moving selection, and partial interrupted durations are not built; the full durations below are.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Director-name highlight | A name becoming the selected centre name | The selected director name in the centred column | Opacity rises from roughly a third to solid white while the name stands bold at the centre, and falls back as selection moves on; recorded once on desktop and repeatedly on mobile, with sampling catching opacity between a third and full | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity only; one iteration, filling backwards | Measured in rendered capture on both viewports; built as the name state transition, column itself static |
| Navigation brightening | Hover, or marking the current view | A navigation word at the right edge | Opacity rises from roughly a third to solid white under the pointer or for the current view, and falls back on leave; recorded five times on desktop and once on mobile | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity only; one iteration, filling backwards | Measured in rendered capture on both viewports; built |
| Consent strip entrance | Load | A consent strip across the top of the page | The strip slides into place; recorded once on each viewport | 400 ms | 0 ms | cubic-bezier(0.33, 1, 0.68, 1) | Translate only; one iteration, filling backwards | Measured in rendered capture, but no consent prompt is replicated; not built |
| Black loading screen | Load and reload | The full-screen picture area | A black screen shows for several seconds while the picture loads, on first load and on reload | Not recorded | Not recorded | Not recorded | Not recorded | Observed, never recorded as a timed animation; not built, hero rests in final state |
| Showreel playback | Load, continuous | The full-screen hero picture | Scenes play continuously behind the logo, navigation, and name column | Not recorded | Not recorded | Not recorded | Not recorded | Observed, never recorded as a timed animation; not built, hero is a still placeholder |
| Name-column drift and travelling highlight | Continuous, looping | The centred director-name column | The column drifts slowly upward and loops, with the name near the vertical centre turning solid white and bold as it arrives | Not recorded | Not recorded | Not recorded | Not recorded | Observed; loop period not recorded and no column animation captured, so not built — column static with the centre name lit, only the 200 ms opacity fade above is built |
| Work view change | Choosing "Work" | Homepage view to Work view | The name column disappears and the thumbnail grid replaces the homepage; in one observed session the change took well over a minute, which was a slow load rather than a designed transition | Not recorded | Not recorded | Not recorded | Not recorded | Observed; not built as a transition, views replace each other at once |
| Pooled stylesheet duration | Unknown | Unknown | A longer duration present in the stylesheet but never assigned to an element and never recorded running | 300 ms | Not recorded | Not recorded | Not recorded | Measured stylesheet value, unassigned; not built |
| Page fade and slide keyframes | Unknown | Unknown | Fade and slide keyframe sets defined in the stylesheet with no recorded usage, never fired in either capture | Not recorded | Not recorded | Not recorded | Fade and slide sets, unused | Measured stylesheet definitions only; not built |

No other motion exists in the build: no parallax, carousel, ticker, marquee, counter, scroll-driven scaling, or hover zoom on the thumbnails. The kinetic character is two short opacity fades — a name lighting up at the centre of a still column, and a navigation word answering the pointer — over an otherwise frozen cinema frame.

## Responsive

The homepage was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop viewport only and the Work view was not captured at either size, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page measured exactly one viewport tall at both sizes, 900 px on desktop and 844 px on mobile, so the homepage is a fixed full-screen frame with nothing to scroll at either size; on desktop the logo sits at the middle of the left edge and the navigation at the middle of the right edge, both vertically centred; on mobile the logo moves to the top centre of the frame and the navigation moves to the bottom centre, as a horizontal row rather than a vertical stack, leaving the middle of the narrow frame to the picture and the name column; the director-name highlight fade of 200 ms and the navigation fade of 150 ms ran at both sizes with identical durations and easing; and no animation of the column, the picture, or the view change was recorded at either size. Build decisions for narrow screens: keep the hero placeholder filling the whole frame with its monitor overlay text and two monitor marks small in a corner; centre the stacked logo at the top, scaled down so both lines fit the width; keep the name column centred with the same forty-six names in the same order, the same centre name lit, and the column cropped by the top and bottom edges, set slightly smaller so the longest names fit on one line; keep "Dramatization" in the bottom right corner, clear of the navigation row along the bottom; and on the Work view keep the logo at the top centre and the navigation row at the bottom centre over the black ground, with the sixty-three thumbnails in two columns instead of three, the six captions unchanged and the fifty-seven unlabelled panels still unlabelled, scrolling vertically between the fixed logo and navigation. Nothing scrolls horizontally at any width, and every timing that runs at both sizes is identical.

## What does not exist

- No video element, showreel playback, scene sequence, or sound; the hero is a still placeholder frame.
- No black loading screen on load or reload; the homepage rests in its final visible state at once.
- No upward drift, looping repeat, or travelling highlight in the director-name column; the column is static with "The Alvaros" lit at the centre.
- No further director names beyond the forty-six built, and no individual director pages.
- No working "Directors" or "Contact" destination; both words are inert plain text.
- No captions on fifty-seven of the sixty-three Work thumbnails, and no thumbnail playback or detail view.
- No page transition between the homepage and the Work view in either direction.
- No footer, small print, address block, contact form, newsletter field, or social links.
- No banner, chat widget, badge, or consent prompt anywhere on either view.
- No hover zoom, parallax, carousel, ticker, or scroll-driven effect on any element.
- No real film stills or photography; every picture is a labelled placeholder box.
- No monospace or italic type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic old-style serif stack for the logo only and a generic clean sans stack for everything else, and the two measured monitor colours only, with the remaining tones described in words. Lay out the two views in exact order. The homepage is a fixed full-viewport frame: the still showreel placeholder filling the screen, labelled, in muted blue-grey and warm tones, carrying the monitor overlay line "SHUTTER 172.8 IRIS T 2.0 EI 800 WB 5600K" with its two tiny signal green and signal red marks; the stacked "NORTH" over "MERE" logo with its tall "O" at the middle of the left edge; the navigation stack "Directors", "Work", "Contact" at the middle of the right edge, dimmed at rest, brightening to solid white over 150 ms with cubic-bezier(0.4, 0, 0.2, 1) under the pointer or for the current view; the centred column of the forty-six director names in order, cropped by the top and bottom edges, every name dimmed to roughly a third opacity except the centre name "The Alvaros" in solid white bold, with any name state change fading over 200 ms with cubic-bezier(0.4, 0, 0.2, 1); and "Dramatization" alone in the bottom right corner. Choosing "Work" replaces the homepage at once with the Work view: black ground, logo and navigation fixed at the sides with "Work" lit, and the three-column grid of sixty-three thumbnail placeholders scrolling between them, six carrying their captions in order and fifty-seven unlabelled. Choosing the logo returns to the homepage at once. At mobile widths the logo centres at the top, the navigation becomes a row along the bottom centre, the name column stays centred and cropped, and the Work grid drops to two columns. Under reduced motion, show everything settled: no name fade, no navigation fade, centre name lit, current navigation word solid.

## Verify

- The homepage fills exactly one viewport with the still showreel placeholder, its monitor overlay line, and its two tiny green and red marks, with no loading screen, no video, and nothing to scroll.
- The stacked "NORTH" over "MERE" logo with its tall "O" sits at the middle of the left edge, and "Directors", "Work", "Contact" stack at the middle of the right edge, dimmed at rest and brightening over 150 ms under the pointer.
- The centred column shows the forty-six director names in order, cropped at the top and bottom edges, all dimmed except "The Alvaros" in solid white bold at the centre, and the column never drifts or loops.
- "Dramatization" stands alone in the bottom right corner of the homepage and appears nowhere on the Work view.
- Choosing "Work" shows the black Work view at once with sixty-three thumbnails in three columns, the six captions in order, and fifty-seven unlabelled panels; choosing the logo returns to the homepage at once, with no transition either way.
- "Directors", "Contact", every director name, and every thumbnail do nothing when chosen.
- At 390 px wide the logo centres at the top, the navigation rows along the bottom centre, the name column stays centred with the same centre name lit, and the Work grid shows two columns, with nothing scrolling horizontally.
- Only the two measured hex values appear in the build, no real stills or photography are loaded, and under reduced motion everything rests settled and fully readable.
