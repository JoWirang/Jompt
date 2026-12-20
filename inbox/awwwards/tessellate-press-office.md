---
title: Tessellate Press Office
sourceUrl: https://and2es.com/
siteType: Agency & Studio
author: tole
tags: design-office, project-carousel, pill-navigation, editorial, monochrome
---

# Tessellate Press Office

## Role

You are a front-end developer building the website of Tessellate™, an independent design office specialising in books, publications, typography, brand identity, and digital experiences. The build has two views on a plain white ground: a Work view, which is the main view, and an Information view. The Work view is a single screen that does not scroll: a row of small pill-shaped labels across the top, one large paragraph of introductory text, and a three-dimensional perspective carousel of seven project images in the centre, one large image in the middle with smaller images receding to the left and right, the current project name and a "View Case" label centred at the bottom, and a quiet footer line. The Information view keeps the same header and introductory paragraph and replaces the carousel with a "Select Clients" list, a "Capabilities" list, and a contact line. There is no shop, search, form, or case-study page.

## Goal

The site should feel like a stark white gallery sheet pinned with black and grey pills: everything is black text on white, the interface is reduced to small rounded pill labels, the introduction is set large like a poster statement, and the only imagery is a row of mostly black-and-white project photographs arranged in perspective like cards fanned on a table, with occasional colour accents inside the photographs themselves. Motion is minimal and precise — pills invert from grey to black under the pointer, and the Information view fades in quickly. Everything else rests settled and still. Every project image is a labelled placeholder box; no real media is loaded.

## Rules

- Use only the fictional office name, project names, client names, credit, dates, times, and copy written in this prompt. Invent no further projects, clients, capabilities, awards, offices, statistics, or contact details.
- No hex colour values appear anywhere in this build. Every colour is described in words only: white, black, and grey, plus the muted tones inside the placeholder imagery.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration is marked not recorded, keep that element settled in its final readable state with no invented timing.
- Only two controls switch views: "Work" shows the Work view and "Information" shows the Information view. "Index", "Social", "Email", every "View Case" label, and the contact line are static, inert labels, because their destinations were not recorded.
- The carousel is built statically with the first project centred large and the other six receding left and right. Scrolling does not move it, and no project can be selected, because the scroll-driven carousel motion was observed without any recorded timing.
- The clock in the header pill is a static text reading exactly as written in this prompt. It does not tick.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: project photograph — black-and-white portrait in a hooded sweatshirt".
- Respect reduced-motion preferences: under reduced motion the pill colour change and the Information view fade are skipped, and every element rests settled and fully opaque.
- No banner, popup, chat widget, award badge, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

No measured hex values are used; the palette is described in words only. The page ground is plain white in both views. Text is black. The header pills at the top left and top right are solid black with white text. The navigation pills at the top centre rest in a flat mid-grey with black text and invert to solid black with white text under the pointer. The project name and "View Case" pills at the bottom are likewise black and grey pill labels. The footer text is small black type on the white ground, with no panel, rule, or tint behind it. Colour lives only inside the project imagery placeholders: mostly black-and-white photography, with a chrome-silver letterform accent in one project, a white painted door in another, and a black hooded sweatshirt in a third. No gradients, shadows in colour, or tinted sections exist anywhere; the whole impression is black ink and grey pills on a white sheet.

Typography is by character only, never by name. Everything is set in one plain, neutral sans-serif family. The interface text — pills, header, footer, project labels, and list entries — is small, regular weight, and tightly set. The introductory paragraph is the same sans-serif at a much larger size, regular weight, set as a single block of running text with comfortable line spacing, reading like a poster statement rather than a headline. There is no display face, no serif, and no monospace anywhere; hierarchy comes from size and from the black and grey pills alone.

## Header

Fixed across the top of both views, on the white ground, sit three groups of small pill-shaped labels. At the top left, one solid black pill with white text holding the wordmark "TESSELLATE™" followed by a static clock reading, exactly: "09:41:07 (local time) Thursday March 12 2026". The clock never ticks; it is plain text inside the pill. At the top centre, three navigation pills in this exact order: "Work", "Index", "Information". They rest flat mid-grey with black text; under the pointer a pill inverts to solid black with white text over the measured pill timing in the motion table, and reverts on leave. "Work" and "Information" switch views; "Index" is an inert label. At the top right, two solid black pills with white text, in this exact order: "Social" and "Email", both inert. The header is built visible at all times; no entrance fade is built, because none was recorded with a timing. There is no search field, menu button, or logo image.

## Introductory paragraph

Beneath the header, set large in the plain sans-serif as one block of running text, the introductory paragraph reads in full, exactly: "Tessellate™ is an independent office specializing in books, publications, typography, brand identity, and digital experiences. Working across culture, music, and design, the studio collaborates with brands, institutions, and artists to develop communication across both physical and digital spaces." It appears in both views, in the same position, and is built in its final fully visible state. No subheading, button, or signature accompanies it.

## Project carousel — Work view

The centre of the Work view is a three-dimensional perspective carousel of seven project images: one large image centred, with smaller images receding in perspective to the left and to the right, each turned slightly as if fanned on a table. The seven projects stand in this exact order, the first centred:

1. "Harbourline / Mina Solace" — centred, largest. Placeholder face: "Placeholder: project photograph — black-and-white campaign image, model in technical outerwear against a plain backdrop".
2. "Cinder Arcade Gallery" — receding. Placeholder face: "Placeholder: project photograph — gallery interior with framed prints on white walls".
3. "Juno Vale" — receding. Placeholder face: "Placeholder: project photograph — black hooded sweatshirt against a dark background".
4. "Theo Marlowe" — receding. Placeholder face: "Placeholder: project photograph — black-and-white studio portrait of a musician".
5. "LOWFIELD.STUDIO" — receding. Placeholder face: "Placeholder: project photograph — stark monochrome streetwear still life".
6. "Rin Aoyama" — receding. Placeholder face: "Placeholder: project photograph — white painted door of a small chapel-like building".
7. "K/ORO" — receding. Placeholder face: "Placeholder: project photograph — chrome-silver sculptural letters on a pale ground".

Each project carries a small "View Case" pill label, and every one of those labels is inert. The carousel is static: it does not glide, rotate, loop, or respond to scrolling, and the side images cannot be chosen. Whether the row ends or loops was never verified, so the seven projects simply stand in order with the first centred.

## Current project label

Centred at the bottom of the Work view, two pill labels sit side by side: the centred project's name, "Harbourline / Mina Solace", and the label "View Case". Both are static text; the name never changes because the carousel never moves. Under the pointer these pills invert in colour with the same measured pill timing as the navigation, but choosing them does nothing.

## Information view

Choosing "Information" replaces the carousel with the Information view, keeping the same header, introductory paragraph, white ground, and footer. The view fades in over the measured information-fade timing in the motion table. Beneath the paragraph stand two lists in small plain black sans-serif, in this exact order. First, the heading "Select Clients" with these nine entries in this exact order: "Alder Books", "Cinder Arcade Gallery", "Theo Marlowe", "Beacon Mobile", "Mina Solace", "Fieldnote Media", "Juniper Records", "Halcyon Music Group", "Juno Vale". Second, the heading "Capabilities" with these five entries in this exact order: "Creative Direction", "Editorial & Publication Design", "Brand Identity Design", "Packaging Design", "Experiential & Spatial Design". Below the lists, one contact line reads exactly: "hello@tessellate-press.example, Social, Portfolio". The address is plain inert text on an example domain, not a working link, and the two platform labels beside it are likewise inert. Choosing "Work" returns to the carousel view. No portrait, office photograph, address block, or form appears on this view.

## Footer

Both views close with the same quiet footer in small plain black sans-serif on the white ground, three lines in this exact order: "Last updated at 14:08:31 (local time) Wednesday February 4 2026"; "Design and development by Studio Fernwick"; "© 2026, Tessellate™ All Rights Reserved". The footer is built visible at all times, with no panel or rule above it, and none of its lines is a link.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, hovering at each scroll step. The page measured exactly one viewport tall on both sizes — 900 px on desktop and 844 px on mobile — so it is a single screen with no scrollable height. On desktop, 26 animations were recorded as started and 2 as cancelled; on mobile, 6 were recorded as started and 1 as cancelled. Eight hover targets were found on desktop and six on mobile; there were no clickable non-anchor buttons and no intro gates on either viewport, and no consent control was clicked. No script-driven animations were present in any snapshot on either viewport. The headline findings against the earlier stylesheet-only table are fourfold. First, the pill hover inversion the old table listed as observed-but-not-reproduced is now measured live and is built: background colour and text colour each transition over 200 ms with ease-in-out and no delay, recorded 22 times on desktop across navigation and other pills and 4 times on mobile. Second, the information fade is confirmed live on the bottom project label: its opacity transitions over 150 ms with ease-in-out and no delay, recorded 4 times on desktop and twice on mobile, with sampling catching the label travelling between full opacity and roughly two-fifths opacity as it faded out and back; because the build's carousel is static and the centred project never changes, that label fade has no trigger in the build and is not built separately, while the same measured 150 ms fade is applied to the Information view entering. Third, the sampler caught a pill arriving from transparent and shifted slightly upward into its resting place on desktop, but no transition event or duration was recorded for it, so the header is built visible and settled. Fourth, everything else in the old table stays unrecorded live: the scroll-driven carousel glide, the word-by-word introductory fade, the header and footer scroll fade, and the ticking clock produced no recorded animation on either viewport, and the 250 ms page transition and 200 ms link-colour values remain stylesheet measurements only. Counts include repeats; the full durations above are what is built.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Pill colour inversion | Hover a pill | Navigation pills, project-name pill, and "View Case" pill | Background colour and text colour invert together — grey to black and black text to white on the navigation pills — and revert on leave; recorded 22 times on desktop and 4 times on mobile | 200 ms | 0 ms | ease-in-out | Colour only; one iteration | Measured in rendered capture on both viewports; built |
| Bottom label fade | Not isolated in capture | The current-project label at the bottom of the Work view | The label fades out and back in; sampling caught opacity travelling between full and roughly two-fifths on both viewports; recorded 4 times on desktop and twice on mobile | 150 ms | 0 ms | ease-in-out | Opacity only; one iteration | Measured in rendered capture on both viewports; not built separately, because the static carousel never changes the centred project |
| Information view fade | Choosing "Information" | The Information view | The view fades from transparent to opaque as it replaces the carousel | 150 ms | 0 ms | ease-in-out | Opacity only; one iteration | Measured stylesheet value, confirmed live on the bottom label; built for the view change |
| Page transition | View change | The whole view | Opacity fade between views from the measured stylesheet value; no such transition was recorded running on either viewport | 250 ms | Not recorded | ease-in-out | None | Measured stylesheet value, not recorded live; not built |
| Link colour | Hover or state change | Links inside body text | Colour change from the measured stylesheet value; no body-text link was recorded transitioning | 200 ms | Not recorded | ease-in-out | None | Measured stylesheet value, not recorded live; not built |
| Pill arrival | Load | A header pill | Sampling caught one pill travelling from transparent and shifted slightly upward to fully opaque at rest on desktop; no duration was recorded | Not recorded | Not recorded | Not recorded | Opacity and slight vertical shift | Sampled in rendered capture, timing not recorded; header built settled |
| Scroll-driven carousel | Scroll | The seven project images | Images glide sideways, rotate, and scale in perspective with smooth inertia, and the bottom label lags behind the centred image, observed in an earlier pass; no animation was recorded for it on either viewport and the page has no scrollable height | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; not built, carousel static |
| Introductory word fade | Load | The introductory paragraph | Words fade in one by one in grey, staggered over several seconds, observed in an earlier pass; not recorded in the rendered capture | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; paragraph built fully visible |
| Header and footer scroll fade | Scroll | Header and footer | Both start invisible at the very top and fade in once scrolled, observed in an earlier pass; not recorded in the rendered capture | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; both built visible |
| Clock tick | Every second | The header clock reading | The time ticks every second, observed in an earlier pass; no animation was recorded for it | Not recorded | Not recorded | Not recorded | Not recorded | Observed earlier, not recorded live; clock built as static text |

No other motion exists in the build: no parallax, marquee, counter, ticker, autoplay, or scroll-driven scaling. The kinetic character is a still white sheet whose only movements are pills inverting under the pointer and the Information view fading in.

## Responsive

The site was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop-sized view only, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page is exactly one viewport tall at both sizes, 900 px on desktop and 844 px on mobile, so the mobile page is the same single screen, not a longer stack; the pill colour inversion ran at both sizes at 200 ms with ease-in-out, and the bottom label fade ran at both sizes at 150 ms with ease-in-out; on desktop the navigation pills sit at the top centre and the project-name and "View Case" pills at the bottom centre, while on mobile the navigation pills and the wordmark pill sit along the bottom edge of the screen and the project-name and "View Case" pills sit at the top left. Build decisions for narrow screens: keep the single-screen composition with no scrolling; place the wordmark and clock pill and the three navigation pills in one row along the bottom edge, in the order wordmark, "Work", "Index", "Information", dropping the "Social" and "Email" pills, which were not found at this width; place the project-name and "View Case" pills at the top left; set the introductory paragraph at a reduced size so the whole statement still fits above the carousel; shrink the carousel so the centred image dominates and the receding images peek in from both edges, still in the same order with the first project centred; keep the footer lines small above the bottom pill row; and on the Information view, stack "Select Clients", "Capabilities", and the contact line in a single column in the same order. Nothing scrolls horizontally at any width, and every timing that runs is identical at both sizes.

## What does not exist

- No Index view; "Index" is an inert pill label and nothing stands behind it.
- No case-study pages behind any "View Case" label, and no way to select a side project in the carousel.
- No carousel movement of any kind: no scrolling glide, rotation, looping, autoplay, or inertia.
- No word-by-word fade of the introductory paragraph; it is shown fully visible.
- No header or footer entrance fade; both are visible from the start.
- No ticking clock; the header reading is static text.
- No destinations behind "Social", "Email", or the contact line; the one address is inert text on an example domain.
- No search box, form, newsletter field, shop, prices, or checkout anywhere.
- No audio, video, or autoplay media.
- No page transition beyond the Information view fade, and no link-colour animation.
- No real photography, logo artwork, or illustration; every image is a labelled placeholder box.
- No working external links of any kind.
- No banner, popup, badge, chat widget, or consent prompt.
- No serif or monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use one plain neutral sans-serif throughout, small for interface text and large for the introductory paragraph, and colours in words only — white ground, black text and pills, grey navigation pills — with no hex values anywhere. Lay out the Work view as a single non-scrolling screen in exact order: the header row with the black wordmark-and-clock pill at the top left reading "TESSELLATE™ 09:41:07 (local time) Thursday March 12 2026", the grey navigation pills "Work", "Index", "Information" at the top centre, and the black "Social" and "Email" pills at the top right, every pill inverting its background and text colours over 200 ms with ease-in-out and no delay on hover; the introductory paragraph exactly as written, large and fully visible; the static perspective carousel with "Harbourline / Mina Solace" centred largest and "Cinder Arcade Gallery", "Juno Vale", "Theo Marlowe", "LOWFIELD.STUDIO", "Rin Aoyama", and "K/ORO" receding left and right in that order, each a labelled placeholder face with an inert "View Case" pill; the bottom-centre pills "Harbourline / Mina Solace" and "View Case", static and inert; and the three footer lines exactly as written. The Information view keeps the header, paragraph, and footer, fades in over 150 ms with ease-in-out and no delay, and shows "Select Clients" with its nine entries, "Capabilities" with its five entries, and the contact line "hello@tessellate-press.example, Social, Portfolio", all exactly as written and inert; "Work" returns to the carousel. At narrow widths, move the wordmark and navigation pills to a bottom row, the project pills to the top left, and stack the Information lists in one column, keeping the single screen and the same timings. Under reduced motion, skip the pill inversion and the view fade and show everything settled and fully opaque.

## Verify

- The Work view opens as one non-scrolling white screen: black wordmark-and-clock pill at the top left with the static reading, grey "Work", "Index", "Information" pills at the top centre, black "Social" and "Email" pills at the top right, the large introductory paragraph exactly as written, and the perspective carousel with "Harbourline / Mina Solace" centred largest and the other six projects receding in order.
- Hovering any navigation, project-name, or "View Case" pill inverts its background and text colours over 200 ms with ease-in-out, and leaving reverts it; the bottom-centre pills read "Harbourline / Mina Solace" and "View Case" and never change.
- Scrolling does nothing: the carousel does not glide, rotate, or loop, the header and footer stay visible, the clock reading never changes, and the introductory paragraph is fully visible from the start.
- Choosing "Information" fades in the Information view over 150 ms with ease-in-out, showing "Select Clients" with nine entries, "Capabilities" with five entries, and the contact line exactly as written; choosing "Work" returns to the carousel.
- "Index", "Social", "Email", every "View Case" label, and the contact line do nothing when chosen; no Index view, case study, form, or shop appears anywhere.
- The footer shows its three lines exactly as written in both views, and no hex colour value, real photograph, or logo artwork appears anywhere in the build.
- At 390 px wide the wordmark and navigation pills sit along the bottom edge, the project pills sit at the top left, the carousel still centres the first project, the Information lists stack in one column, nothing scrolls horizontally, and under reduced motion everything rests settled and fully visible.
