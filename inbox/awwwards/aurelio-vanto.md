---
title: Aurelio Vanto
sourceUrl: https://www.eladiodieste.com/
siteType: Real Estate & Architecture
author: tole
tags: architect-archive, brick-vaults, works-timeline, oversized-type, dark-portfolio
---

# Aurelio Vanto

## Role

You are a front-end developer building a dark archive site for Aurelio Vanto, a fictional architect known for thin brick vaults and reinforced-ceramic shells. The build has two views. The home view is a long scrolling page: a slim text header, a full-screen hero photograph panel carrying the architect's name in two oversized lines, a short intro statement, a centred "Works" timeline of nineteen entries alternating left and right of a vertical line, a "Life" biography block with a large portrait panel, a wide film panel, and a wide multi-column footer topped by the name again at very large size. The second view is a single project page: a full-screen tower photograph panel with the project heading and a small block of project details, over the same header and footer. Add nothing beyond this specification: no services grid, no news section, no team page, no contact form, no shop, and no newsletter prompt.

## Goal

One self-contained page that feels like walking through a dark gallery of brick architecture: a mostly black ground, cream lettering at monumental scale, warm brown-red brick photography described through labelled placeholder panels, and small quiet sans-serif text for everything else. The name itself is the main visual event, appearing huge over the hero and again huge at the top of the footer. Motion is restrained and exact where it was measured: photograph panels reveal through a slow clip as they come into view, headline words and body lines rise in masked staggers, divider rules draw across, timeline entries reveal as they enter the viewport and dim their siblings on hover, and a small pale dot scales in beside a hovered navigation item. Where a duration was not recorded, the element rests in its final readable state. Load nothing external and play no audio.

## Rules

- Use only the fictional architect name, project titles, places, people, and copy written in this prompt.
- Keep the palette to the three measured hex values in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. The black ground, pale grey timeline line, and photographic tones are described in words and set as named colour words or mixed from the measured colours at partial opacity, never as new hex values.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show the hero, timeline entries, and second view settled and sharp at once, with no clip reveal, no fade, and no slide.
- All links point to in-page anchors or to addresses ending in .example. The contact address is archive@aurelio-vanto.example.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: undulating brick vault interior, warm brown-red courses curving overhead".
- No banner, popup, newsletter prompt, award badge, or chat widget appears anywhere on the page. In particular, build no consent or cookie banner of any kind.

# Replica Specification

## §1 Palette and type

Measured colours, and only these three hex values were confidently measured:

- Brick brown #a55f2d: the warm accent of the brickwork, used sparingly for small marks and for tonal fields inside placeholder panels at partial opacity.
- Cream #eadfd2: the oversized hero and footer lettering, headings, and primary text on the black ground.
- Pale cream #f1ece8: secondary text, navigation items, dates, and quiet detail lines.

Everything else is described in words: the page ground is black, the timeline's central line and smallest text are pale grey, and the photographs move between warm brown-red brick and grey-green shadow. Set black and pale grey as named colour words or mix them from the measured colours at partial opacity; introduce no further hex values. Placeholder panels should read as dark warm fields — brick brown and cream mixed at low opacity over black — with the label carrying the photographic description.

Typography by character only, never by name. Display type is a very large, plain, narrow sans-serif in capitals with tight leading, used for the hero name, section headings, and the footer name. Everything else — navigation, dates, body text, footer columns — is a small, plain sans-serif at a calm reading size. There is no serif and no decorative face anywhere. Corners are square throughout; panels, images, and rules have no rounding.

## Header

A slim header stands across the top of both views. Its navigation items read, in order, "Home", "Works", "Life", and "Career", set in small plain sans-serif in pale cream, with the language label "English" at the right edge. The navigation items and the language label are static and inert in this build: they navigate nowhere and open nothing. Hovering or focusing a navigation item shows a small pale dot beside that item, scaling and colouring in at the measured 150 ms timing; no colour change on the text itself was recorded, so the text keeps its resting colour under the pointer. On narrow screens the items collapse behind a "Menu" button, and the opened menu carries a "Close" control; the menu's own opening timing was not pinned down, so it opens and closes plainly. Nothing else stands in the header: no logo image, no tagline, no social icons, and no search.

## Hero

The home view opens with one full-screen photograph panel: a labelled placeholder reading "Placeholder: sweeping brick vault interior, warm brown-red courses rising into shadow". Over it, the architect's name stands in two huge lines of cream capitals — "Aurelio" toward the top left and "Vanto" toward the bottom right — so the two words frame the photograph diagonally. The photograph panel reveals through the measured clip animation described in the motion table: on first load the page is black with only a narrow horizontal strip of the brick photograph visible at the centre, and the strip opens until the full hero stands revealed, the image settling from a slight enlargement to natural size as it opens. The two name words rise into place from below their masks at the measured 1600 ms timing, staggered word by word. No parallax movement of the hero on scroll was recorded, so the hero itself rests still once revealed.

## Intro

Below the hero, a short intro block on the black ground. Its heading reads "Aurelio Vanto, an architect who turned brick into structural poetry." Beneath it, one paragraph: "Through his inventive vaults and reinforced-ceramic structures, Vanto changed how space is understood and built, leaving a legacy that crosses every border." Only this heading and this single paragraph stand in the intro; no button, statistic, or further paragraph follows it. The intro text is set as masked lines that rise and fade in line by line at the measured 1400 ms timing with a short stagger between lines, and thin divider rules elsewhere on the page draw themselves across at the same measured 1400 ms timing.

## Works timeline

A section headed "Works" holds the archive's spine: a single central vertical pale-grey line running down the page, with nineteen entries alternating left and right of it. Each entry shows its year and title in small cream text with a small photograph placeholder panel beneath, labelled for that building — a chapel vault, a gymnasium shell, a house wall, and so on. Entries and their small panels reveal as they enter the viewport on scroll: photograph panels open through the measured 1200 ms clip, small captions fade in at 300 ms, and quiet blocks fade in at 600 ms. On wide screens, hovering or focusing one entry dims its sibling entries to thirty percent opacity at the measured 750 ms timing while the hovered entry stays full; its photograph panel clips inward by five percent on every side at 700 ms, and a caption line hidden below its mask rises into place at 800 ms after a 200 ms delay, settling back at 600 ms when the pointer leaves. The first entry, "1958 — Chapel of the Shore Workers", is the one working doorway: activating it switches the build to the second view. The remaining entries are plain list entries and open nothing. The nineteen entries, in order:

1. "1958 — Chapel of the Shore Workers"
2. "1958 — Gymnasium of the Coastal Town"
3. "1960 — Vanto House"
4. "1960 — Chapel of the Maren Family"
5. "1961 — Church of Saint Brigid"
6. "1962 — Art Gallery of the National Museum of Visual Arts"
7. "1963 — Church of Saint Anton"
8. "1965 — Maren House"
9. "1966 — Church of Saint Francis of the Fields"
10. "1971 — Parish of the Assumption"
11. "1975 — Warehouse of the M. Corval Company"
12. "1979 — Church of the Transfiguration"
13. "1982 — Bellandi House"
14. "1984 — Church of Saint Joseph the Worker"
15. "1991 — Church of the Miraculous Medal"
16. "1993 — Church of Saint Mary"
17. "1994 — House of O. Maral"
18. "1997 — Church of Saint Paul"
19. "2000 — Bus Terminal of Cala Serena"

## Life

A section headed "Life" presents the biography: a large portrait placeholder panel on the left, labelled "Placeholder: portrait of the architect beside a brick vault model", with text on the right. The text reads "Vanto transformed architecture by showing that a humble material, brick, could reach forms of extraordinary beauty and structural efficiency." Only this sentence stands in the build; no further biography paragraphs, dates list, or awards row follow it.

## Film panel

After the biography stands one wide film panel: a labelled placeholder reading "Placeholder: slow pan across undulating brick vaults in warm light", covered at rest by a half-black overlay with a centred circular play button. On hover or focus the overlay fades away at the measured 1000 ms timing, the image beneath coming up to full saturation as described on the label, and the play button scales up to one hundred and forty percent at the measured 300 ms timing. No playback was recorded, so the button is inert in this build and no video or audio plays.

## Footer

The footer is a wide multi-column block on the black ground, topped by the name again at very large size: "Aurelio" and "Vanto" in huge cream capitals. Below the name, four columns in order. "Contact" holds the address archive@aurelio-vanto.example and the line "14 Prado Walk, Cala Serena". "Menu" repeats "Home", "Works", "Life", and "Career" as inert items, their opacity easing to sixty percent on hover at the measured 300 ms timing. "Social" lists "Instagram", "Facebook", and "LinkedIn" as plain inert labels. "Languages" lists "English" and "French". A bottom line closes the page: "© 2025 Aurelio Vanto — All rights reserved", "Developed by", "Legal notice", and "Privacy policy", all small and quiet. The same footer closes the second view.

## Second view: Chapel of the Shore Workers

Activating the first timeline entry switches to the project view. It opens with a full-screen tower photograph panel, labelled "Placeholder: slender brick bell tower rising against a grey-green sky", revealing through the same measured clip as the hero. Over or beneath it stands the project heading "Chapel of the Shore Workers" in large cream capitals, followed by a small detail block: the tag "Coast", the year line "→1958", the address "Route 14 Km 82,400, Brisa Alta, Cala Serena", and three credited lines — architect "Aurelio Vanto", structural engineer "Aurelio Vanto", and photography "Mara Solen". A small "Home" control at the top of the view switches back to the home view. The header and footer are the same as on the home view. No further project sections, gallery, or next-project link stand in this view.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 638 started animations and the mobile capture at 390 by 844 recorded 198, on pages roughly 14,025 and 10,152 pixels tall respectively, with no errors and no infinitely looping animation in either capture. The headline findings confirm the older reading of the photograph reveal and overturn its silences: the clip reveal is real at 1200 ms with a 200 ms stagger, headline words rise at 1600 ms, body lines rise and fade at 1400 ms in a 50 ms stagger, divider rules draw across at 1400 ms, and the timeline has a rich desktop hover state — siblings dimming at 750 ms, the hovered photograph clipping inward at 700 ms, and its caption rising at 800 ms — none of which the older static reading recorded. The navigation dot, previously an unmeasured stand-in, is rendered at 150 ms. An older stylesheet fade of 700 ms was not seen in either rendered capture and is not built as a separate effect. Fractional durations in the raw capture are interrupted transitions caught mid-flight; the nominal values below are the build values. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load / scroll into view | Photograph panels, hero first | Panel opens from a narrow central strip through a clip reveal, image settling from about one hundred and ten percent scale to natural size; staggered by 200 ms per panel where several reveal together | 1200 ms | cubic-bezier(0.41, 0.35, 0.2, 1) |
| Load | Hero name words | Each word rises from below its mask into place, staggered by 75 ms per word | 1600 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Scroll into view | Body text lines | Each line rises and fades in, staggered by 50 ms per line, delays running from 50 ms upward through the block | 1400 ms | cubic-bezier(0.33, 0, 0, 1) |
| Scroll into view | Divider rules | Rule draws across from zero width to full width | 1400 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Scroll into view | Quiet text blocks | Block fades from transparent to full | 600 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll into view | Small captions on photograph panels | Caption fades from transparent to full | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Load / scroll into view | Photograph image inside its panel | Image opacity settles to full as the panel reveals | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Navigation item dot | Small pale dot beside the item scales and colours in, and back out on leave | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus, wide screens | Timeline sibling entries | Siblings dim to thirty percent opacity while the hovered entry stays full; all return on leave | 750 ms | cubic-bezier(0.33, 0, 0, 1) |
| Hover / focus, wide screens | Hovered entry photograph panel | Panel clips inward by five percent on every side, and back out on leave | 700 ms | cubic-bezier(0.33, 0, 0, 1) |
| Hover / focus, wide screens | Hovered entry caption line | Caption rises from below its mask into place after a 200 ms delay; on leave it settles back at the shorter duration | 800 ms in / 600 ms out | cubic-bezier(0.41, 0.35, 0.2, 1) |
| Hover / focus | Film panel overlay | Half-black overlay fades away, image rising to full saturation | 1000 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Film panel play button | Button scales up to one hundred and forty percent | 300 ms | cubic-bezier(0.33, 0, 0, 1) |
| Hover / focus | Footer menu items | Item opacity eases to sixty percent | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click, narrow screens | Mobile menu | "Menu" opens the navigation and "Close" dismisses it; no opening timing was pinned down, so it changes state plainly | not recorded | not recorded |
| Click | Film panel play button | No playback was recorded; the button is inert | not recorded | not recorded |
| Scroll | Hero photograph | No parallax was recorded; the hero rests still once revealed | not recorded | not recorded |
| Auto | Looping or automatic motion | No looping animation and no automatic advance recorded in either capture | not recorded | not recorded |

## Responsive

Rendered timings take priority, then measured stylesheet values, then script literals. The desktop rendered capture at 1440 by 900 recorded 638 started animations and the mobile capture at 390 by 844 recorded 198, on pages roughly 14,025 and 10,152 pixels tall respectively, with no errors and no infinitely looping animation in either capture. The headline findings confirm the older reading of the photograph reveal and overturn its silences: the clip reveal is real at 1200 ms with a 200 ms stagger, headline words rise at 1600 ms, body lines rise and fade at 1400 ms in a 50 ms stagger, divider rules draw across at 1400 ms, and the timeline has a rich desktop hover state — siblings dimming at 750 ms, the hovered photograph clipping inward at 700 ms, and its caption rising at 800 ms — none of which the older static reading recorded. The navigation dot, previously an unmeasured stand-in, is rendered at 150 ms. An older stylesheet fade of 700 ms was not seen in either rendered capture and is not built as a separate effect. Fractional durations in the raw capture are interrupted transitions caught mid-flight; the nominal values below are the build values. Anything marked not recorded must stay in its final state or change state plainly; do not invent a value for it.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load / scroll into view | Photograph panels, hero first | Panel opens from a narrow central strip through a clip reveal, image settling from about one hundred and ten percent scale to natural size; staggered by 200 ms per panel where several reveal together | 1200 ms | cubic-bezier(0.41, 0.35, 0.2, 1) |
| Load | Hero name words | Each word rises from below its mask into place, staggered by 75 ms per word | 1600 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Scroll into view | Body text lines | Each line rises and fades in, staggered by 50 ms per line, delays running from 50 ms upward through the block | 1400 ms | cubic-bezier(0.33, 0, 0, 1) |
| Scroll into view | Divider rules | Rule draws across from zero width to full width | 1400 ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Scroll into view | Quiet text blocks | Block fades from transparent to full | 600 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Scroll into view | Small captions on photograph panels | Caption fades from transparent to full | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Load / scroll into view | Photograph image inside its panel | Image opacity settles to full as the panel reveals | 500 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Navigation item dot | Small pale dot beside the item scales and colours in, and back out on leave | 150 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus, wide screens | Timeline sibling entries | Siblings dim to thirty percent opacity while the hovered entry stays full; all return on leave | 750 ms | cubic-bezier(0.33, 0, 0, 1) |
| Hover / focus, wide screens | Hovered entry photograph panel | Panel clips inward by five percent on every side, and back out on leave | 700 ms | cubic-bezier(0.33, 0, 0, 1) |
| Hover / focus, wide screens | Hovered entry caption line | Caption rises from below its mask into place after a 200 ms delay; on leave it settles back at the shorter duration | 800 ms in / 600 ms out | cubic-bezier(0.41, 0.35, 0.2, 1) |
| Hover / focus | Film panel overlay | Half-black overlay fades away, image rising to full saturation | 1000 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Hover / focus | Film panel play button | Button scales up to one hundred and forty percent | 300 ms | cubic-bezier(0.33, 0, 0, 1) |
| Hover / focus | Footer menu items | Item opacity eases to sixty percent | 300 ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Click, narrow screens | Mobile menu | "Menu" opens the navigation and "Close" dismisses it; no opening timing was pinned down, so it changes state plainly | not recorded | not recorded |
| Click | Film panel play button | No playback was recorded; the button is inert | not recorded | not recorded |
| Scroll | Hero photograph | No parallax was recorded; the hero rests still once revealed | not recorded | not recorded |
| Auto | Looping or automatic motion | No looping animation and no automatic advance recorded in either capture | not recorded | not recorded |_RESPONSIVE

## What does not exist

- No consent or cookie banner, floating consent icon, popup, newsletter prompt, award badge, or chat widget anywhere.
- No real photography, video, audio, logos, or external media; labelled placeholder panels and text only.
- No hero parallax, no looping animation, no automatic advance, no count-up, and no marquee. No film playback behind the play button.
- No navigation behind "Home", "Works", "Life", "Career", or "English" in the header, and no destinations behind the footer menu, social, or language labels; they render inert. The working controls are the first timeline entry, which opens the second view, the "Home" control on the second view, which returns, and the narrow-screen "Menu" and "Close" controls.
- No project pages behind the other eighteen timeline entries.
- No further intro paragraph beyond the one specified, and no further biography text beyond the one sentence specified.
- No services grid, news section, team page, contact form, shop, or search.

## Build

One self-contained page with semantic landmarks: a header holding the inert navigation and language mark, a main region holding the hero, intro, works timeline, and life sections in that order, the project view as its own section switched in place, and the footer with its oversized name and four columns. Custom properties for the three measured colours, with black and pale grey as named colour words, and transform, opacity, and clip-path for all animation at the measured durations in the motion table. The first timeline entry and the second view's "Home" control are real buttons or links with visible focus outlines; every placeholder panel carries a text alternative; the navigation dot appears on focus as well as hover; and the page remains fully readable with scripting disabled because the hero, timeline, biography, footer, and project details are present in their final state.

## Verify

Check the finished page against this prompt: a slim header with "Home", "Works", "Life", and "Career" and "English" at the right, all inert, with a small pale dot scaling in beside a hovered or focused item at 150 ms and no text colour change, collapsing behind "Menu" and "Close" on narrow screens; a full-screen hero placeholder panel with "Aurelio" toward the top left and "Vanto" toward the bottom right in huge cream capitals, revealing through the 1200 ms clip while the name words rise at 1600 ms; the intro heading and single paragraph exactly as specified, its lines rising and fading at 1400 ms in a 50 ms stagger; a "Works" timeline on a central pale-grey line with the nineteen entries in order, alternating sides, each with a small labelled placeholder revealing on scroll, siblings dimming to thirty percent at 750 ms on wide-screen hover while the hovered panel clips inward at 700 ms and its caption rises at 800 ms, and only the first entry opening the second view; a "Life" section with the large portrait placeholder and the single biography sentence; a film panel whose half-black overlay fades at 1000 ms on hover while its inert play button scales to one hundred and forty percent at 300 ms; a footer with the huge two-line name, the four columns in order, and the bottom line; a second view with the full-screen tower placeholder, the heading "Chapel of the Shore Workers", the tag "Coast", the year "→1958", the fictional address, the three credit lines, and a "Home" control returning to the home view; only the three measured hex values anywhere, with black and pale grey carried as named colour words; no external media, no real architect, project, place, or person names, and no addresses other than .example; and reduced-motion mode showing everything settled with no clip reveal, fade, or slide.
