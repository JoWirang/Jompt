---
title: Practice of Soren Vale
sourceUrl: https://helioteles.com/
siteType: Portfolio
author: tole
tags: designer-portfolio, project-index, sparse-grid, white-space, hover-preview
---

# Practice of Soren Vale

## Role

You are a front-end developer building a one-page portfolio homepage for Soren Vale, a fictional multidisciplinary designer. The page is deliberately sparse: a slim header row at the top, a short availability line with a biography and contact block at mid-left, a staggered field of project images across the centre and right, one still preview panel near the centre of the page, a numbered project index at the bottom left, and a small footer beneath it. Three loose columns and very large amounts of empty white space hold the composition together; almost everything is small type, and colour arrives only through the project imagery. Build this single view only. Add no project detail pages, no about page, no services section, no testimonial block, no pricing, no form, and no newsletter prompt.

## Goal

One self-contained page that feels quiet, exact, and gallery-like: a white ground, black text for the few statements that matter, pale grey for the long index, hairline rules between rows, and a scattered set of uneven image panels in grey, yellow, and black-and-white. The single interactive gesture is hovering a row of the index, which turns that row black and bold while its neighbours stay pale. Scrolling carries the visitor past the staggered images toward the index, and the image frames settle with the one measured scroll-linked timing recorded in the motion table. Load nothing external, embed no real photography or video, and play no audio. Every image is a labelled placeholder box describing the intended picture.

## Rules

- Use only the fictional name, biography, project names, copy, and contact details written in this prompt.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Any other tone is described in words and mixed from those colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the first-load appearance, for the index-row hover, or for the centre preview panel.
- The exact property values inside the measured scroll-linked keyframes were not recorded, only their timing, offsets, and easing. Apply that timing to a restrained settle of the image frames and figures into their final positions, and invent no travel distance, rotation, scale, or blur value.
- Respect reduced-motion preferences: when reduced motion is requested, show every image settled in its final position at once and let the index hover change state instantly, as it already does.
- All links point to in-page anchors or to addresses ending in .example. The contact address is studio@soren-vale.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: cluster of matte grey spheres on a pale ground".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- White #FFFFFF: the page ground and the lightest placeholder panels.
- Black #000000: primary text, the availability line, the biography and contact headings, the hovered index row, and the darkest placeholder panels.
- Soft black #0A0A0A: near-black fills inside black-and-white placeholder artwork, so those panels are not one flat field.
- Mid grey #676767: the pale grey of the resting index rows and other secondary text.
- Hairline grey #CCCCCC: the thin rules separating index rows and the borders of light placeholder panels.
- Pale grey #F2F2F2: the lightest grey placeholder fills, including the boxed-goods panel.
- Signal yellow #FFE600: the single yellow sign panel in the image field, and nothing else.

Colour beyond these values — the warm cast of a printed label, the sheen on a vinyl record, the mid-tones of a black-and-white graphic — is described in words and mixed from the colours above at partial opacity. The page itself stays white, black, and grey; the yellow panel is the one deliberate interruption.

Typography by character only, never by name. Everything is set in a small, plain, neutral sans-serif with calm line height; there is no display face and no large headline anywhere on the page. The availability line and the contact heading are black and bold at the same modest size as the body text, so emphasis comes from weight and colour rather than scale. The biography is regular black text in a narrow measure. The index is set in pale grey at the same small size, its numbers, names, types, and years aligned in quiet columns. The header and footer are small plain text. Corners are square throughout: image panels, rules, and rows have no rounding and no shadow.

## Header

A single slim row sits at the very top of the white page. At the left it reads "Design Practice Of Soren Vale" in small black text. At the right it reads "Information". The word at the right is plain text in the build: no destination for it was verified, so it carries no action, opens nothing, and shows no hover change. There is no logo mark, no navigation list, no menu control, and no button in the header. Beneath the header the page opens into a long stretch of empty white before the biography block begins, and that emptiness is part of the design rather than space waiting to be filled.

## Availability, biography, and contact

At mid-left, in the first loose column, stands the text block. Its first line is the closest thing the page has to a headline, set black and bold: "Currently available for commissions and collaborations." Beneath it, in regular black text, the biography reads: "Soren Vale (b. 1986, Bergen), is a Rotterdam-based multidisciplinary designer bridging strategy and design." Below the biography, a bold black heading reads "New Project & Business Inquiries", followed by three contact lines, one per line: "studio@soren-vale.example", "LinkedIn", and "Instagram". The destinations of these lines were not verified, so all three render as static, inert text in the build, with no hover change and no navigation. Nothing else stands in this column: no portrait, no client list, no list of services, and no button.

## Staggered project image field

Across the centre and right of the page, project images are scattered in a staggered field rather than aligned to a tidy grid. The panels differ in width and height, sit at uneven vertical positions, and are separated by generous white gaps, so scrolling reveals them in an irregular rhythm instead of row by row. Five image subjects were recorded, and each is built as a labelled placeholder box in the measured palette:

- "Placeholder: cluster of matte grey spheres on a pale ground" — a mid-grey panel.
- "Placeholder: boxed pantry goods with a printed label" — a pale grey panel.
- "Placeholder: woven garment label sewn into a hooded sweatshirt" — a white panel with a hairline grey border.
- "Placeholder: bold yellow sign with black lettering" — the signal yellow panel.
- "Placeholder: black vinyl record with a plain white centre label" — a black panel with white text.

The exact positions and sizes of the panels were not pinned down, so arrange the five placeholders at varied sizes in a loose stagger across the centre and right columns as a build decision, keeping the left column clear for text and index. As the visitor scrolls, the image frames and their figures settle with the measured scroll-linked timing in the motion table; the page otherwise scrolls normally, with no pinned section and no horizontal movement. The panels are not links in the build, and no hover change was recorded for them, so they rest unchanged under the pointer apart from that scroll-linked settle.

## Centre preview panel

Near the centre of the page stands one still preview panel: a black-and-white graphic, built as a labelled placeholder reading "Placeholder: black-and-white graphic artwork, bold abstract shapes" on a black and soft-black field with white text. On the reference page a preview image appears in the centre when an index row is hovered, but whether the image shown belongs to the hovered row could not be verified — the same black-and-white graphic was seen after different interactions. The build therefore shows this single static panel at all times, and it does not change, swap, fade, or move when rows are hovered. No timing was recorded for the preview appearing, so invent none: the panel is simply present, settled, from the moment the page is readable. Give it a modest size, clearly smaller than the largest panels in the staggered field, and keep white space around it so it reads as one quiet object rather than a featured banner.

## Project index

At the bottom left, beneath the text column, stands the numbered project index: a table-like list in pale grey, each row carrying a number, a project name, a type, and a year in aligned columns, separated from the next row by a hairline rule. Seven entries were recorded, and only these seven are built, with fictional project names:

1. "001 NORTHLIGHT — Visual Identity — 2025"
2. "002 Alder & Fenn — Visual Identity — 2024"
3. "003 Kestrel Minerals — Visual Identity — 2024"
4. "009 First Workshop Architecture — Visual Identity — 2022"
5. "013 No Harbour Too Far From Here — Vinyl Release — 2021"
6. "014 Pantry Store — Visual Identity — 2021"
7. "025 Fieldstone Research — Visual Identity — 2011"

The numbering keeps its recorded gaps: the sequence jumps from 003 to 009, from 009 to 013, and from 014 to 025. The remaining rows of the full sequence were not recorded and are not built, and no placeholder rows, ellipses, or invented entries stand in for them; the seven rows above are the whole index. Hovering a row turns that row black and bold while every other row stays pale grey. The change is instant: no transition, no duration, and no easing were recorded for it, so build it as a plain state change with no timing at all. Moving the pointer away returns the row to pale grey just as plainly. The rows are static text in the build — clicking one was not verified to open a distinct project page, so rows carry no navigation.

## Footer

Beneath the index, at the bottom left, a single small line in black text reads: "2026 © Soren Vale / All rights reserved." Nothing else stands in the footer: no link columns, no social icons, no back-to-top control, and no secondary navigation. A final stretch of white space below the line closes the page.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering and scrolling. On each viewport, 56 animations were recorded as started: 28 on image sizing frames and 28 on figures, all sharing the one measured timing below. No intro gate was found on either viewport, and no other animation was recorded as started.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| First-load appearance | Load | Page content | On first load the page was blank white, then the content appeared after a short delay; a reload showed no such blank interval | not recorded | not recorded | not recorded | not recorded | Not recorded — build the page fully visible in its final state; reproduce no load fade and invent no timing |
| Image frame scroll settle | Scroll | Image sizing frames (28 recorded per viewport) | Scroll-linked settle of each frame into its final position; exact property values inside the keyframes were not recorded | 3000 ms | 0 ms | Linear overall, with cubic-bezier(0.45, 0.05, 0.33, 1) on each keyframe segment | Offsets at 0%, 33.333%, 49.833%, 50.167%, 66.667%, and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile |
| Figure scroll settle | Scroll | Figures inside the image frames (28 recorded per viewport) | Scroll-linked settle of each figure, paired with its frame; exact property values inside the keyframes were not recorded | 3000 ms | 0 ms | Linear overall, with cubic-bezier(0.45, 0.05, 0.33, 1) on each keyframe segment | Offsets at 0%, 33.333%, 49.833%, 50.167%, 66.667%, and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile |
| Index-row hover | Hover | Project index rows | Hovered row turns black and bold; all other rows stay pale grey | not recorded | not recorded | not recorded | not recorded | Not recorded — build as an instant state change with no transition and no duration |
| Centre preview appearance | Hover | Centre preview panel | A preview image appears near the centre of the page when a row is hovered; whether it belongs to the hovered row was not verified | not recorded | not recorded | not recorded | not recorded | Not verified — build one static panel, present from the start, unchanged by hovering |
| Page scroll | Scroll | Whole page | Scrolling moves the page upward, revealing lower panels in the staggered field and then the index | not recorded | not recorded | not recorded | not recorded | Normal scrolling only, apart from the measured frame and figure settle above |

No other motion exists in the build. There is no marquee, no carousel, no parallax layer beyond the measured settle, no cursor follower, no page-transition effect, and no looping animation of any kind. Platform chrome values that exist in the reference page's underlying stylesheet — loader, quick-view, and modal timings — were never assigned to any element of this page and are not built.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. The desktop page measured 6293 px tall and the mobile page 3882 px tall, and the same 56 started animations — 28 frame settles and 28 figure settles at 3000 ms — were recorded on both, so the scroll-linked settle applies at both sizes. No breakpoint values were recorded, and the exact small-screen arrangement was not pinned down, so treat the following as build decisions rather than observed facts. On narrow screens, let the three loose columns collapse into one: header row first, then the availability, biography, and contact block, then the staggered panels at varied widths within the single column, then the centre preview panel, then the index, then the footer. Keep the index columns — number, name, type, year — readable without horizontal scrolling, allowing the name column to wrap if needed. Keep type small at every size; nothing on the page grows into a display headline. The index-row hover has no touch equivalent recorded, so on touch devices rows simply rest in pale grey and remain static text.

## What does not exist

- No project detail pages, and no second view of any kind; the index rows do not navigate.
- No load fade, intro sequence, counter, or opening gate; the page is present and settled from the start.
- No row-to-preview image mapping; one static centre panel stands for all rows and never changes.
- The unrecorded index rows between and beyond the seven built entries; no invented rows fill the numbering gaps.
- No navigation menu, logo mark, or header button; "Information" is inert plain text.
- No portrait photograph, client list, services list, testimonial, pricing, form, or newsletter prompt.
- No real photography, illustration, video, or audio; every image is a labelled placeholder box.
- No marquee, carousel, cursor effect, page transition, or looping animation.
- No banner, popup, badge, chat widget, or consent prompt.
- No rounded corners, shadows, or gradients on panels, rows, or rules.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic sans-serif stack and the seven measured colours only. Lay the desktop page out as three loose columns with very large white gaps — text and index in the left column, the staggered placeholder panels across the centre and right, the static preview panel near the centre — and collapse to a single column on narrow screens as described in the responsive section. Implement the scroll-linked settle of image frames and figures at exactly 3000 ms with no delay, linear overall timing, cubic-bezier(0.45, 0.05, 0.33, 1) on each keyframe segment, keyframe offsets at 0%, 33.333%, 49.833%, 50.167%, 66.667%, and 100%, one iteration, fill both, settling each panel into its final position with no invented travel distance, rotation, scale, or blur. Implement the index-row hover as an instant colour and weight change with no transition property. Keep every other element static and inert: the header word, the contact lines, the image panels, and the index rows carry no navigation and no hover change beyond the row state. Under reduced-motion preferences, show all panels settled at once. All links, if any are used at all, point to in-page anchors or .example addresses.

## Verify

- The header reads "Design Practice Of Soren Vale" at the left and "Information" at the right, with no logo, menu, or button, and a long white interval beneath it.
- The left column shows the bold availability line, the biography naming Soren Vale, the bold contact heading, and the three inert contact lines including studio@soren-vale.example.
- Exactly five staggered placeholder panels appear across the centre and right, at varied sizes, including one signal yellow panel, and each carries its descriptive label.
- One static black-and-white preview panel stands near the centre and does not change when any index row is hovered.
- The index shows exactly the seven recorded rows with their numbering gaps, in pale grey, separated by hairline rules, and hovering any row turns only that row black and bold, instantly, with no transition.
- The footer line reads "2026 © Soren Vale / All rights reserved." and nothing follows it but white space.
- Scrolling settles image frames and figures at 3000 ms with the recorded offsets and easing, on desktop and mobile alike, and no other animation runs anywhere.
- Only the seven measured hex values appear in the build, type is a small plain sans-serif throughout, and corners are square with no shadows.
- No banner, popup, form, video, audio, external request, or real photograph appears anywhere on the page.
- At 390 px wide the page is a single readable column with no horizontal scrolling, and under reduced motion every panel is settled immediately.
