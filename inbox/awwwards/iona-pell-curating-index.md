---
title: Iona Pell — Curating Index
sourceUrl: http://fionavilmer.com/
siteType: Art, Culture & Media
author: tole
tags: typographic-index, curator-portfolio, serif-titles, halftone-dividers, black-footer
---

# Iona Pell — Curating Index

## Role

You are a front-end developer building the portfolio index of Iona Pell, an independent curator and art writer. The build has two static views in one page: a homepage with all four sections expanded, and a Curating view with only the Curating section expanded while the other three sections collapse to their labels. The page is a full-screen typographic index on a white ground: a small name at the top left, a close symbol, three large serif intro lines, then four labelled sections of huge black serif title lines with small inline thumbnails between the titles, grey halftone dotted bands separating the sections, and a black footer bar. There is no navigation menu, search, shop, or contact form.

## Goal

The site should feel like a printed contents page enlarged to fill the screen: white ground, black old-style serif type at a very large scale, small plain sans-serif labels, and almost nothing else. Thirteen linked titles run in one continuous sequence under the four section labels — "Curating", "Texts", "Publications", and "Programming / talks" — punctuated by small mostly black-and-white thumbnails and dotted halftone bands. The only colour accent is a blue language label in the black footer bar. On load a black intro screen holds, then transforms away to reveal the white page, and the index sections collapse and expand by height; there are no hover underlines and no other motion. Every thumbnail is a labelled placeholder box; no real media is loaded.

## Rules

- Use only the fictional name, people, organisations, place, titles, dates, and copy written in this prompt. Invent no further projects, exhibitions, publications, talks, biographies, or contact details.
- No hex value is measured for this site, so no hex value appears anywhere in the build. Colour is named in words only: white, black, blue, and grey.
- Typography is described by character only, never by name. No font name appears anywhere.
- The homepage shows all four sections expanded. The Curating view shows only Curating expanded, with "Texts", "Publications", and "Programming / talks" present as labels only. Switching between the two views is the only working control besides returning home through the name; the sections that change state collapse or expand over 900 ms as specified in the motion table.
- The thirteen titles appear in the exact order given, distributed under the four labels as specified. That distribution is a build placement, not a verified mapping, and must not be rearranged.
- The title lines are inert labels in the build: their destinations were not recorded, so no project page, article page, or external link is built behind any of them. Hovering a title produces no underline and no other change.
- The "×" symbol is a static element. What it closes was not verified, so it does nothing when chosen.
- The footer language label is inert, because its destination was not recorded.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: small black-and-white thumbnail — a gallery interior with one framed work".
- Motion must follow the motion table. Only the two rendered-confirmed motions are built — the intro transform and the section collapse and expand; the remaining measured stylesheet values are recorded for honesty but are not built. Under reduced-motion preferences the page rests settled and fully visible, with no intro screen and each view in its fixed state.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

No hex value was measured for this site, and none is invented. The palette is described in words only: a white page ground throughout both views; black for all text, the huge serif title lines, and the footer bar; blue for the single language label in the footer; grey for the halftone dotted bands between sections; and mostly black-and-white tones inside the inline thumbnails. The overall impression is a stark black-on-white printed index with one small blue accent at the foot.

Typography by character only, never by name. The intro lines and all thirteen titles are set in a large old-style serif with classical proportions and generous line spacing, in black. The name at the top left, the four section labels, and the footer text are a small plain sans-serif. The contrast between the very large serif lines and the small sans labels is the whole visual system; nothing is set in a monospace face, and no display or decorative face appears.

## Header — name and close symbol

At the top left of both views sits the name "Iona Pell" in small plain sans-serif, black on the white ground. Choosing it returns to the homepage view. A "×" symbol is present on the page as a static element; what it closes was not verified, so it is built inert, with no panel, overlay, or dismissal behaviour behind it. There is no menu button, no search field, and no social row in the header.

## Intro

Beneath the name, three intro lines in large old-style serif, exactly as written:

1. "Iona Pell is an independent curator and art writer based in Alderport. She works with institutions and…"
2. "Co-founder of Four Matches, a bilingual publishing collection founded in 2024 with Tomas Reyer."
3. "Research project on the work of the artist Mira Solen (1968–2019), supported by the Northlight Arts Council"

The trailing ellipsis on the first line is preserved exactly, and the third line carries no closing full stop, exactly as written. No portrait, signature, or button accompanies the intro.

## Curating

The first section opens with the label "Curating" in small plain sans-serif at the left. On the homepage and on the Curating view alike, this section is fully expanded. Its title lines, in huge black old-style serif with a small inline thumbnail between titles, read in this exact order: "Soft Evidence ;", "Mira Solen 'Holding the Room' ;", "Kitchen Films ;", "Lena Arvo 'Quiet Hours' ;". Each title ends with a spaced semicolon, exactly as written. The titles are inert; no destination is built behind any of them.

## Texts

A grey halftone dotted band separates Curating from the second section, labelled "Texts" in small plain sans-serif at the left. On the homepage it is expanded; on the Curating view it collapses to its label only. Its title lines, in the same huge serif with inline thumbnails between them, read in this exact order: "A Faint Signal ;", "Jonas Krell 'Borrowed Names' ;", "Harbour Tone ;". The titles are inert.

## Publications

A grey halftone dotted band separates Texts from the third section, labelled "Publications" in small plain sans-serif at the left. On the homepage it is expanded; on the Curating view it collapses to its label only. Its title lines read in this exact order: "Ruth Calloway 'ALL WEATHER' ;", "Daydreamers ;", "someone else's coat, Alderport ;". The lowercase opening of the third title is preserved exactly. The titles are inert.

## Programming / talks

A grey halftone dotted band separates Publications from the fourth section, labelled "Programming / talks" in small plain sans-serif at the left, slash and lowercase "talks" exactly as written. On the homepage it is expanded; on the Curating view it collapses to its label only. Its title lines read in this exact order: "someone else's coat ;", "The Glass Orchard ;", "Stay Awake .". The final title ends with a spaced full stop instead of a semicolon, exactly as written, closing the index. The titles are inert.

## Inline thumbnails and halftone bands

Small inline thumbnails sit between the title lines throughout the index, interrupting the huge serif text at reading height. In the original they are mostly black-and-white; in the build each one is a small labelled placeholder box in neutral black, white, and grey tones, carrying a short label such as "Placeholder: small black-and-white thumbnail — an installation view with two plinths" or "Placeholder: small black-and-white thumbnail — a printed spread held open". The thumbnails are still and settled; no fade-in is built, because that fade was measured in the stylesheet but not recorded rendered. Between each pair of sections runs a grey halftone dotted band, a horizontal strip of fine dots acting as the only divider on the page. No rules, boxes, cards, or background panels separate the sections besides these dotted bands.

## Footer bar

The page closes with a black footer bar across the bottom. At its left, in small plain sans-serif, exactly: "Design & Code Studio Fern". At its right, in blue, exactly: "Italiano". The language label is inert, because its destination was not recorded; no translated view is built. There is no address block, newsletter field, social row, or second footer beneath the bar.

## Curating view

The second view keeps the same white ground, the same "Iona Pell" name at the top left, the same "×" symbol, the same three intro lines, and the same black footer bar. The difference is the state of the index: the Curating section is fully expanded with its four title lines, while "Texts", "Publications", and "Programming / talks" are collapsed to their small sans-serif labels only, with no title lines beneath them. The halftone dotted bands remain between the labels. No further content area, article body, or project detail appears on this view; the index itself is the page. Returning home is done through the name. Sections changing state collapse or expand by height over 900 ms with cubic-bezier(0.5, 0.08, 0, 0.99), as recorded rendered; no other view-change transition is built.

## §8A Motion Table

A rendered capture succeeded at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, landing on the site's language path on both. It recorded 20 animations started on desktop and 36 on mobile, with page heights of 1059 px and 977 px respectively; seven hover targets were collected on desktop and eleven on mobile, no click targets, and no consent control was clicked. Two motions are now rendered-confirmed on both viewports. The intro transform ran once per viewport: a transform transition on the intro element, 1500 ms duration after a 1500 ms delay, cubic-bezier(0.72, 0, 0.01, 1), carrying the black screen a full viewport height away to reveal the white page. The section collapse and expand ran repeatedly on both viewports as max-height transitions on the index sections, 900 ms, no delay, cubic-bezier(0.5, 0.08, 0, 0.99); a few starts carried shorter partial durations where a running transition was interrupted and reversed, which is the same transition restarting, not a separate timing. Everything else stays as it was: the main slide, the close-symbol change, and the lazy thumbnail fade remain measured stylesheet values that were not recorded running, and the hover underline and the stillness of the title lines remain observations without measured durations. Only the two rendered-confirmed motions are built; the rest of the page rests settled.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intro transform | Load | The intro screen | A black screen holds, then transforms a full viewport height away to reveal the white page | 1500 ms | 1500 ms | cubic-bezier(0.72, 0, 0.01, 1) | None recorded | Rendered-confirmed on desktop and mobile; build it |
| Section collapse and expand | Scroll and view change | The four index sections | Sections collapse and expand by max-height as the reader scrolls and between views; interrupted transitions restart with a shorter partial duration | 900 ms | 0 ms | cubic-bezier(0.5, 0.08, 0, 0.99) | None recorded | Rendered-confirmed on desktop and mobile; build it |
| Main slide | State change | The main content region | The main region slides by its top position when the index state changes | 900 ms | Not recorded | cubic-bezier(0.5, 0.08, 0, 0.99) | None recorded | Measured stylesheet value, not recorded rendered; not built |
| Close symbol change | Interaction | The "×" symbol | An all-property change on the close symbol; what it closes was not verified | 900 ms | Not recorded | cubic-bezier(0.5, 0.08, 0, 0.99) | None recorded | Measured stylesheet value, not recorded rendered; symbol built static and inert |
| Lazy thumbnail fade-in | Load | The inline thumbnails | Each thumbnail fades from transparent to opaque as it loads | 900 ms | Not recorded | cubic-bezier(0.5, 0.08, 0, 0.99) | None recorded | Measured stylesheet value, not recorded rendered; not built, thumbnails shown settled |
| Hover underline | Hover a title | The title lines | An underline appears quickly beneath the hovered title | Not recorded | Not recorded | Not recorded | None recorded | Observed, not recorded rendered; not built, titles carry no underline |
| Title auto-motion | None | The title lines | No auto-motion was seen over more than five seconds of watching; the lines held identical positions between views | Not recorded | Not recorded | Not recorded | None recorded | Observed stillness; titles built static |
| View change | Choosing the Curating view or the name | The whole index | Sections changing state collapse or expand by max-height; no other transition timing was recorded for the switch itself | 900 ms | 0 ms | cubic-bezier(0.5, 0.08, 0, 0.99) | None recorded | Rendered-confirmed through the section transitions above; no separate page transition built |

No other motion exists in the build: no parallax, carousel, counter, ticker, marquee, or scroll-driven scaling. Apart from the intro transform and the section collapse and expand, the kinetic character is deliberate stillness — a printed index that does not move.

## Responsive

A rendered capture succeeded at 1440 by 900 and at 390 by 844, with page heights of 1059 px and 977 px, and the intro transform and section max-height transitions ran at both sizes with identical timing, so the motion is confirmed at desktop and mobile widths alike. The capture does not record narrow-screen layout details, so the following narrow-screen arrangement is a build decision, not an observed fact: keep the name at the top left and the "×" symbol in place; run the three intro lines and the thirteen title lines in the same order at a reduced serif scale so each line still reads as one large statement; keep the four section labels at the left above their titles; keep the inline thumbnails small and inline between titles, shrinking with the type rather than stacking; keep the grey halftone dotted bands between sections; and keep the black footer bar in one row, with "Design & Code Studio Fern" at the left and the blue "Italiano" at the right, wrapping to two stacked lines only if the width forces it. On the Curating view the same collapse pattern holds at every width, with the same 900 ms section timing. Nothing scrolls horizontally at any width.

## What does not exist

- No hover underline on any title, and no other hover change.
- No destinations behind the thirteen titles; no project, article, or publication pages are built.
- No behaviour behind the "×" symbol, and no panel or overlay for it to close.
- No translated view behind the blue footer language label.
- No biography page, portrait, contact form, email address, or social row.
- No menu, search field, shop, checkout, prices, or newsletter field.
- No page transition between the homepage and the Curating view beyond the sections collapsing and expanding by height.
- No real photography or artwork; every thumbnail is a labelled placeholder box.
- No working external links anywhere.
- No banner, popup, badge, chat widget, or consent prompt.
- No hex value, no named font, and no monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic old-style serif stack for the intro and titles and a small plain sans-serif for the name, labels, and footer, with colour named in words only — white ground, black text and footer bar, blue language label, grey halftone bands — and no hex value anywhere. Lay out the homepage in exact order: "Iona Pell" in small sans-serif at the top left with the static "×" symbol; the three intro lines exactly as written, ellipsis and missing final full stop preserved; the "Curating" label and its four titles — "Soft Evidence ;", "Mira Solen 'Holding the Room' ;", "Kitchen Films ;", "Lena Arvo 'Quiet Hours' ;"; a grey halftone dotted band; the "Texts" label and its three titles — "A Faint Signal ;", "Jonas Krell 'Borrowed Names' ;", "Harbour Tone ;"; a dotted band; the "Publications" label and its three titles — "Ruth Calloway 'ALL WEATHER' ;", "Daydreamers ;", "someone else's coat, Alderport ;"; a dotted band; the "Programming / talks" label and its three titles — "someone else's coat ;", "The Glass Orchard ;", "Stay Awake ."; small labelled black-and-white thumbnail placeholders inline between the title lines throughout; and the black footer bar with "Design & Code Studio Fern" at the left and "Italiano" in blue at the right, inert. The Curating view repeats the name, symbol, intro, and footer, expands Curating with its four titles, and collapses "Texts", "Publications", and "Programming / talks" to their labels only, dotted bands retained. Build exactly two motions: on load, a black intro screen that holds for a 1500 ms delay, then transforms a full viewport height away over 1500 ms with cubic-bezier(0.72, 0, 0.01, 1) to reveal the white page; and section collapse and expand by max-height over 900 ms with no delay and cubic-bezier(0.5, 0.08, 0, 0.99) when sections change state between views or on scroll, with an interrupted transition restarting from its current height. Build no other animation or transition: no main slide, no close-symbol change, no thumbnail fade, and no hover underline. Under reduced-motion preferences, skip the intro screen and show each view settled in its fixed state.

## Verify

- On load the black intro screen holds, then transforms away after a 1500 ms delay over 1500 ms to reveal the homepage on the white ground with "Iona Pell" at the top left, the static "×" symbol, and the three intro lines exactly as written, followed by the four labelled sections in order with grey halftone dotted bands between them.
- All thirteen titles appear in the exact order and grouping specified, spaced semicolons and the final spaced full stop preserved, with small labelled thumbnail placeholders inline between them and no underline on hover.
- The black footer bar closes the page with "Design & Code Studio Fern" at the left and "Italiano" in blue at the right, and choosing the language label does nothing.
- The Curating view expands only Curating and collapses "Texts", "Publications", and "Programming / talks" to their labels; the name returns home, with the sections collapsing and expanding by height over 900 ms in either direction and no other transition.
- The titles and the "×" symbol do nothing when chosen; no menu, form, or shop appears anywhere.
- No hex value, named font, real photograph, or external link appears in the build.
- At 390 px wide the index stacks in the same order at a reduced serif scale with labels, thumbnails, dotted bands, and footer intact, nothing scrolls horizontally, and the intro and section timings are the same as at desktop width.
