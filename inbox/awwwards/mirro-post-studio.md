---
title: Mirro Post
sourceUrl: https://voku.studio/
siteType: Agency & Studio
author: tole
tags: post-production, image-fan, single-viewport, minimal-nav, works-list
---

# Mirro Post

## Role

You are a front-end developer building the homepage of Mirro Post, a post-production studio. Build a single fixed viewport that does not scroll: across the upper middle of an otherwise empty white screen, eight project images overlap in a staggered fan, and below the fan sits one centred horizontal line of small text — the studio name "Mirro.Post™", a project title, and the four navigation items "Works", "Artifacts", "About", and "Contact". A second view, reached from "Works", shows the heading "Works", a vertical list of thirty-three project names at the top left, and the same centred navigation line with "Works" underlined. There is no hero headline, no paragraph of body copy, no footer, no form, no login, and no checkout. Everything the visitor sees is the fan of images, the single line of navigation, and, in the second view, the list of names.

## Goal

The page should feel like a quiet gallery wall rather than a marketing site: a white field, one cluster of vivid project imagery held in the upper half of the screen, and a single small line of type beneath it doing all the wayfinding. The restraint is the identity. The images carry strong red, blue, green, and pink accents and several sit on black, so they read as a bright, slightly unruly fan against the blank ground, while the navigation stays small, black, and plain. The Works view keeps the same restraint — a plain list of names with trailing periods, nothing illustrated. Every project image is a labelled placeholder box; no real photography, film still, or video is loaded.

## Rules

- Use only the fictional studio name, project names, and copy written in this prompt. Invent no further projects, clients, services, statistics, team members, or contact details.
- Keep the palette to the seven measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; the saturated colours inside the project images are described in words and mixed from those colours at partial opacity, or rendered as flat named tones in words only.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- The homepage is one fixed viewport with no scrolling at desktop size. The fan and the navigation line are present and settled on arrival; no loading screen, typing effect, or image cascade is built.
- Respect reduced-motion preferences: the only built motion is a short underline transition, which becomes an instant state change under reduced motion.
- All links point to in-page anchors only. "Works" leads to the Works view and "Mirro.Post™" leads back to the home view; "Artifacts", "About", and "Contact" are static, inert text because their destinations were not verified.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: blue blurred eye".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #ffffff: the page ground on both views and the light areas of the image fan.
- Warm off-white #fffdfa: the faintest warm tint at the edge of the white field and the lightest placeholder faces.
- Black #000: the navigation text, the Works list, and the black grounds inside several project images.
- Near-black #0a0a0a: the darkest image grounds and the deepest shadow tone under the overlapping fan.
- Mid grey #666: quiet secondary tones in the monochrome portrait panel and muted placeholder edges.
- Light grey #aeaeae: hairlines, the silver flower-and-bird panel's pale shapes, and soft placeholder borders.
- Pale blue-grey #e8e9ed: the coolest light tone, used for the pale areas of the blue eye panel and faint panel edges.

Colour beyond these values — the strong red of the singer silhouette and the running figure, the saturated blue of the blurred eye, the green of the moon panel, the pink accents, and the red-and-white abstract — is described in words only and mixed at partial opacity; no further hex value is introduced for them. The overall impression is a blank white wall, a fan of saturated and black-ground imagery, and small black type.

Typography by character only, never by name. Everything visible uses a plain, medium-weight sans-serif at a small size, black on white: the navigation line, the "Works" heading, and the project list all share that one quiet voice, with no display face, no serif, and no monospace anywhere in the visible design. The "™" mark follows "Mirro.Post" in the navigation line. Every project name in the Works list ends with a period, including names that already contain periods of their own, so the list reads as a column of short, closed statements. Panels in the fan are plain rectangles with square corners; nothing on the page is rounded, pill-shaped, or card-like.

## Home view — the image fan

The home view fills exactly one viewport and does not scroll. Across the upper middle of the screen, eight project images overlap in a staggered fan: each panel is offset from its neighbour, they overlap one another like prints spread by hand, and their tops and bottoms do not align on a single baseline. The cluster is centred horizontally and sits in the upper half of the viewport, leaving a large area of empty white below it where the navigation line rests. The exact panel sizes and offsets were not pinned down, so the following is a build decision: let the fan span roughly the middle two-thirds of the viewport width on a wide screen, give the panels portrait-leaning proportions with varied heights, overlap each panel over the previous one by about a third of its width, and stagger their vertical positions by small alternating amounts so the fan reads as hand-spread rather than gridded. A very soft shadow in the near-black at low opacity may separate overlapping panels; keep it faint enough that the white field stays dominant.

From left to right, the eight panels are built as labelled placeholder boxes in the described tones, each carrying its label in small text:

1. "Placeholder: blue blurred eye" — a saturated blue panel with a soft, blurred eye shape.
2. "Placeholder: singer silhouette in red" — a dark silhouette of a performer against a strong red ground, with a short capitalised title line across it.
3. "Placeholder: club crest on black" — a heraldic football-club crest centred on a black ground.
4. "Placeholder: red circular running figure" — a red-tinted circular composition with a running figure.
5. "Placeholder: silver flower and bird on black" — pale silver botanical and bird shapes on a black ground.
6. "Placeholder: green moon on black" — a green moon disc on a black ground.
7. "Placeholder: black-and-white portrait" — a monochrome portrait in black, white, and mid grey.
8. "Placeholder: red and white abstract" — an abstract composition of red and white shapes.

The panels are present and settled on arrival. No cascade, entrance sequence, hover enlargement, click-to-select, or auto-advance is built for the fan, because none of those behaviours could be verified with a measured timing; see the motion table. The panels are not links.

## Home view — the centred navigation line

Below the fan, centred horizontally in the lower portion of the viewport, stands one horizontal line of small black text. Reading left to right it contains: "Mirro.Post™", then a project title, then "Works", "Artifacts", "About", and "Contact", separated by generous spaces. The project title is built in a single settled state and reads, in full: "Maison Lueur.Azur Relic. The Nightingale. NORTHBRIDGE.Pulse. ONDA." Note the tight spacing inside the title: some names run together with no space after their period, exactly as written here, while the navigation items themselves are separated by clear gaps. The title does not cycle or change in the build; its changing behaviour in the original could not be given a measured interval, so the single state above is shown statically.

"Works" is a link to the Works view, and "Mirro.Post™" is a link back to the home view; both are build devices for moving between the two views of this page. "Artifacts", "About", and "Contact" render as static, inert text in the same style, because their destinations were not verified; they open nothing, expand nothing, and navigate nowhere. The project title likewise renders as inert text. On hover, the navigation items gain an underline that grows in with the measured transition in the motion table; that underline is the only motion on the page. Nothing else in the line changes colour, weight, or position on hover.

There is no other text on the home view: no headline, no strapline, no address, no social links, no copyright line, and no scroll cue, because the page does not scroll.

## Works view

The Works view replaces the home view when "Works" is chosen; build it as a second view of the same page, shown and hidden in place rather than as a separate document. It keeps the white ground and the same small black sans-serif. At the top left stands the heading "Works" in the same small type as everything else — it is a label, not a display headline. Beneath it, also at the top left, a vertical list gives the thirty-three project names in this exact order, one per line, each ending with its trailing period:

1. Clea Vardane.
2. NORTHBRIDGE.Pulse.
3. VELADO, – KRRNTE.
4. The Orb.
5. My Light.
6. T. Vallier & M. Corso.
7. The Nightingale.
8. L'Atelier.
9. Solenne x Marvik.
10. HVR.
11. Celeste Armand®.
12. ONDA.
13. L'Atelier.Mother's day.
14. Maison Lueur.Azur Relic.
15. Altform AI.
16. Sala Verde.
17. Marenfall Tour.
18. Vestrio.
19. Northern House Collective.
20. Used To – ELO.
21. Bram Wexler.
22. Catwalk Quarterly.
23. QZ.
24. Nïa Solmar.
25. Maison Lueur.Fleur Nocturne.
26. Kestrel Optics.
27. Civicario.Show.
28. Marenfall.Poster.
29. VALDORÍA.
30. Premios Alba.
31. PRIMARA.
32. Verdia AI.
33. Label.

The list is plain text: no thumbnails, no images, no dates, no categories, and no hover previews accompany the names, and the names themselves are inert — choosing one opens nothing. The exact line spacing was not pinned down; as a build decision, set the names on a comfortable single-column rhythm with modest gaps between lines, starting near the top-left margin of the viewport. Below the list, the same centred navigation line from the home view appears — "Mirro.Post™", the same settled project title, "Works", "Artifacts", "About", "Contact" — with "Works" shown underlined to mark the current view. Its exact vertical position was not pinned down, so place it centred below the list following the home view's pattern. "Mirro.Post™" returns to the home view; the other items behave exactly as they do there.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step. On desktop, 28 animations were recorded as started and 7 as cancelled; on mobile, 10 were recorded as started and 1 as cancelled. Every recorded animation was a CSS transition; no CSS keyframe animation and no script-driven animation was running at any snapshot on either viewport. The page measured exactly one viewport tall on both sizes — 900 px on desktop and 844 px on mobile — confirming that the home view does not scroll. No intro gate was found on either viewport. The counts below include repeated recordings of the same underline system as the capture hovered across the navigation; they are evidence of the system, not a list of distinct elements to build. Two recordings showed partial durations of about 399 ms and under 1 ms with the same easing as the underline, consistent with that transition being interrupted or reversed mid-flight; they are not separate systems.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Navigation underline | Hover | The underline pseudo-element of navigation items and links | An underline grows in beneath the hovered item by transform, and retracts when the hover leaves; recorded 24 times at full duration on desktop and 9 times on mobile, plus the interrupted partial recordings noted above | 400 ms | 0 ms | cubic-bezier(0.23, 1, 0.32, 1) | Transform only; one iteration; fill backwards | Measured in rendered capture on desktop and mobile, and matching the measured stylesheet value; this is the only motion built |
| Link opacity dim | Hover pass; the exact element was not isolated | One special link, recorded twice on desktop only | Opacity eases downward with no transform; sampling caught the link part-way through, moving from about 0.92 toward about 0.44 | 400 ms | 0 ms | ease-out | Opacity only; one iteration; fill backwards | Measured in rendered capture on desktop; not recorded on mobile and the element was not pinned down, so no opacity dim is built and no element is assigned one |
| Project title settling | Load and hover pass; exact trigger not isolated | The project title in the navigation line | Sampling showed the title's transform settling from a small offset of about 2 px downward to none, with opacity constant at 1, across a handful of sampled changes; no matching timed transition was recorded for the title itself | not recorded | not recorded | not recorded | not recorded | Observed in sampling only, with no measured duration — build the title settled in its final position |
| Loading-screen typing | Load | A loading screen with a typed studio descriptor and a faint circles graphic | In the original the descriptor appears letter by letter before the fan is revealed; no timed animation for the typing was recorded in the rendered capture and no measured stylesheet rule exists for it | not recorded | not recorded | not recorded | not recorded | Not recorded — no loading screen is built; the settled fan and navigation show directly |
| Image cascade fan-in | Load | The eight project panels | In the original the panels arrive one by one from the right into the overlapping fan; no timed animation for the cascade was recorded in the rendered capture and no measured stylesheet rule is tied to it | not recorded | not recorded | not recorded | not recorded | Not recorded — build the fan in its static final arrangement |
| Project title cycling | Automatic | The project title in the navigation line | In the original the title changes between project names on its own; no interval was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build the single settled title state given in this prompt |
| Cursor-follow target | Pointer movement, presumed | A cursor-follow element | A measured stylesheet rule gives a transform transition of 500 ms with cubic-bezier(0.165, 0.84, 0.44, 1), but no cursor-following behaviour was observed on screen and nothing matching it was recorded in the rendered capture | 500 ms | not recorded | cubic-bezier(0.165, 0.84, 0.44, 1) | Transform only | Measured stylesheet value only; not observed — build no cursor follower |
| Marquee | — | No element | A measured stylesheet rule describes an 8000 ms linear infinite marquee, but no marquee element exists in the page and none was recorded | 8000 ms | not recorded | linear | Looping; iterations infinite | Measured stylesheet value only; not assigned to any element — build no marquee |
| Hero video playback | Automatic, presumed | A hero video in the page structure | The video never played during observation and no playback animation was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build no video and no video controls |
| Panel hover or selection | Hover or click | The eight project panels | No enlargement, lift, or selection behaviour was recorded for the panels | not recorded | not recorded | not recorded | not recorded | Not recorded — build the panels static and inert |
| Page transition between views | Choosing "Works" or "Mirro.Post™" | The home and Works views | No transition between the two views was recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — switch views plainly with no invented timing |

No other motion exists in the build. There is no scroll reveal, because the home view does not scroll; no parallax, no carousel, no counter, and no auto-playing media. The page's whole kinetic character is the single 400 ms underline easing in and out beneath small navigation text, against an otherwise completely still white screen.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. On both sizes the page measured exactly one viewport tall, the same navigation underline system ran with the same 400 ms duration and easing, and the same navigation items were present and hoverable. The desktop-only opacity dim was not recorded on mobile. No breakpoint values were recorded, and the exact small-screen arrangement of the eight-panel fan — whether it narrows, restacks, or crops — was not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens, keep the single-viewport composition: scale the fan down to fit the width while preserving the overlap and stagger, letting panels shrink rather than wrap into a grid, and keep the navigation line centred below it, allowing the line to wrap to two centred rows if the project title cannot fit on one. In the Works view, keep the heading and the thirty-three names in one left-aligned column with the navigation line centred beneath, and let that view scroll vertically if the list exceeds the viewport height. Nothing scrolls horizontally at any width, and the underline transition behaves identically at both sizes.

## What does not exist

- No loading screen, typing effect, or loading graphic; the settled fan shows directly.
- No image cascade or entrance sequence; the fan is static in its final arrangement.
- No cycling project title; one settled title state only.
- No video, film still, or video controls of any kind.
- No overlay menu, category filter, or secondary navigation; the single centred line is the whole navigation.
- No thumbnails, dates, or categories in the Works list; names only, all inert.
- No headline, strapline, body copy, footer, address, or social links on either view.
- No form, login, signup, checkout, or search.
- No cursor follower, marquee, carousel, counter, parallax, or page transition.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography or artwork; every panel is a labelled placeholder box.
- No serif or monospace type, and no rounded or pill-shaped elements, anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic plain sans-serif stack throughout, with the seven measured colours only. Lay the home view out as a single fixed viewport with no scrolling: the eight labelled placeholder panels overlapping in a staggered fan across the upper middle, in the order and tones specified, and beneath them the centred navigation line — "Mirro.Post™", the settled project title "Maison Lueur.Azur Relic. The Nightingale. NORTHBRIDGE.Pulse. ONDA.", then "Works", "Artifacts", "About", and "Contact". Build the Works view as a second view of the same page, switched in place: the "Works" heading and the thirty-three fictional project names, in order, each with its trailing period, at the top left, and the same centred navigation line below with "Works" underlined. "Works" and "Mirro.Post™" switch between the views; every other item is inert text. Implement the navigation underline exactly as measured: on hover, an underline grows in beneath the item by transform over 400 ms with cubic-bezier(0.23, 1, 0.32, 1), no delay, one iteration, fill backwards, retracting on hover-out; under reduced-motion preferences it appears and disappears instantly. Build nothing else that moves: no loading screen, no cascade, no cycling title, no cursor follower, no marquee, and no video.

## Verify

- The home view fills exactly one viewport with no scrolling, showing the eight labelled placeholder panels overlapping in a staggered fan across the upper middle of a white field, in the specified order and tones.
- Beneath the fan, one centred line of small black text reads "Mirro.Post™", the settled project title with its tight internal spacing, then "Works", "Artifacts", "About", and "Contact", with nothing else on the screen.
- Hovering a navigation item grows an underline beneath it over 400 ms with the specified easing, and it retracts on hover-out; no other element moves, dims, or changes.
- Choosing "Works" switches in place to the Works view: the "Works" heading, the thirty-three fictional project names in order with trailing periods at the top left, no thumbnails, and the same navigation line centred below with "Works" underlined.
- Choosing "Mirro.Post™" returns to the home view; "Artifacts", "About", "Contact", the project title, the panels, and the list names are all inert.
- Only the seven measured hex values appear in the build, type is plain small sans-serif throughout, and no real artwork is loaded.
- No loading screen, typing effect, cascade, cycling title, video, cursor follower, marquee, banner, popup, form, or external request appears anywhere.
- At 390 px wide the composition remains a single viewport with the fan scaled to fit and the navigation centred below it, nothing scrolls horizontally, and under reduced motion the underline changes state instantly.
