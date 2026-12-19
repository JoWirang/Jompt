---
title: Bramo Objects
sourceUrl: https://wakawaka.world/
siteType: Shopping & Retail
author: tole
tags: furniture, chairs, minimal, wordmark, masonry-grid
---

# Bramo Objects

## Role

You are a front-end developer building a homepage and one collection view for Bramo Objects, a fictional studio making functional furniture and everyday objects. Build the homepage in this order: a sticky header with the studio name at the left, three navigation words in the centre, and a place-and-time line with a small black dot button at the right; a giant one-word wordmark filling the viewport width; one full-bleed black-and-white chair photograph shown as a labelled placeholder panel with a centred catalogue number, a chair name, and a small photo credit; the giant wordmark again; and a single row of small footer columns beneath that repeated wordmark. Build one second view, reached from the first navigation word, holding a filter row, a chair counter, and a staggered masonry grid of fifteen labelled chairs. There is no login, no signup, no checkout, no cart, no form, no search, and no chat widget.

## Goal

The page should feel almost empty in a deliberate way: a warm cream ground, black type, one enormous heavy wordmark, and one large monochrome photograph doing nearly all of the visual work. Nothing competes with the word. The collection view keeps the same restraint, letting a row of small filter words, a plain counter, and fifteen unevenly staggered chair panels carry the page. Motion is minimal and exact: a fast underline under navigation words on hover, a small round menu dot that scales, and photographs that fade in once. Every photograph is a labelled placeholder box; no real photography, video, or audio is loaded.

## Rules

- Use only the fictional studio, chair names, place, credit, and contact details written in this prompt. Invent no further chairs, prices, dimensions, materials lists, stock claims, or studio history.
- Keep the palette to the five measured colours in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; any other tone, including the one warm yellow chair panel, is described in words and mixed from those colours at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element settled in its final readable state or change state plainly with no invented timing.
- The place-and-time line in the header is a static snapshot exactly as written below. It does not tick, update, or read the visitor's clock.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@bramo-objects.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: black-and-white photograph of a plywood chair".
- No banner, popup, award badge, chat widget, or consent prompt appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these five hex values:

- Black #000: the giant wordmark, all body and navigation text, the small round dot in the header, and the footer text.
- Soft charcoal #28282A: secondary dark text, chair labels, and the darkest placeholder panels.
- Warm mid grey #C9C7C4: mid-tone placeholder panels standing in for monochrome photographs, and quiet hairlines.
- Warm light grey #D4D1CB: lighter placeholder panels and soft dividing tones.
- Warm cream #EDEAE4: the page ground on both views, and the blank field behind the wordmark.

Colour beyond these values — the warm yellow of the single yellow-laminate chair panel, the full range of greys inside the monochrome photographs, and any soft shadow — is described in words and mixed from the colours above at partial opacity. The overall impression is a warm cream page, black type at extreme scale, and grey photographic panels, with one muted yellow panel as the only colour accent in the collection grid.

Typography by character only, never by name. The giant wordmark is an extremely heavy, tight, geometric sans-serif, set so large that the single word fills the viewport width edge to edge, in sentence case with a capital first letter. Navigation words are a bold plain sans-serif. The header place-and-time line, catalogue numbers, chair names, filter words, counter, photo credit, and footer columns are a small plain sans-serif, mostly uppercase where specified below. There is no serif and no monospace anywhere in the visible design. Panels and placeholder boxes have square corners; nothing on the page is rounded except the small round dot button in the header and the small round button at the lower left.

## Sticky header

A sticky header stays at the top of the viewport on both views, on the cream ground, with three groups on one line. At the left stands the studio name in bold uppercase: "BRAMO BRAMO". In the centre stands the navigation, three bold words with their punctuation kept exactly: "Furniture," then "Index," then "Studio" — the first two carry a trailing comma and the third does not. At the right stands the static place-and-time line "MARLOW BAY, MB 21:51" followed by a small solid black round dot button. The time is a fixed snapshot and never updates.

"Furniture," is the one working navigation item: it leads to the collection view described below, as an in-page view switch with a plain "Back to Home" link on that view to return. "Index," and "Studio" render as static, inert text, because their destinations were not verified; they navigate nowhere and open nothing. All three navigation words gain an underline on hover, growing in with the exact measured timing in the motion table. The black dot at the right is a real button in shape and it scales with the measured timing in the motion table when pressed or hovered, but no menu panel was verified, so pressing it opens nothing in the build; it is a scaling dot only, with an accessible label such as "Menu".

## Giant wordmark hero

Below the header, the single word "Bramo" stands alone in the extremely heavy geometric sans-serif, black on cream, sized to fill the full viewport width from edge to edge. There is no strapline, no paragraph, no button, and no image in this section; the word is the whole hero. The word is present and settled when the page is read. An opening fade from a blank cream screen was observed in earlier observation, but no timing for the wordmark itself was measured in the stylesheet or recorded in rendered capture, so no load fade is built for it and no duration is invented; see the motion table.

## Full-bleed chair photograph

Directly after the hero wordmark comes one full-bleed photograph panel spanning the entire width of the page, edge to edge with no margin. Build it as a labelled placeholder box in the warm grey tones of the palette, reading "Placeholder: black-and-white photograph of a plywood chair". Centred on the panel, in small uppercase plain sans-serif, stand two label lines: "N°0002" and "ROUND BACK". A small photo credit line reads "Photo Mara Ellison". No price, dimensions, description, or buy button accompanies the photograph. The panel fades in once with the measured photographic fade in the motion table and then rests fully opaque; it does not slide, scale, or parallax.

## Repeated wordmark and footer

After the photograph, the giant word "Bramo" appears again at the same full-viewport-width scale, black on cream, exactly as in the hero. Beneath it, the footer is a single row of small text columns in the small plain sans-serif, spread across the width. The columns read, in order: "FUNCTIONAL OBJECTS", "● MARLOW BAY, MB", "hello@bramo-objects.example", "BRAMO STUDIO", "INSTAGRAM", "EMAIL", "Bramo Bramo", and "©2026". The exact column grouping beyond these recorded lines was not pinned down, so a single even row is a build decision. Every footer item renders as static, inert text, including the contact address and the two social words; none of them navigates. No newsletter field, legal small print, or social icons are built.

## Collection view: filter row and counter

The second view, reached from "Furniture,", keeps the same sticky header and cream ground, and adds a plain "Back to Home" link as a build device for returning to the homepage. Below the header stands a filter row of fifteen small uppercase filter words, in exactly this order: "ALL", "CHAIR COLLECTION", "DINING + MEETING TABLES", "COFFEE + SIDE TABLES", "COMMERCIAL", "DESKS", "SEATING", "SOLD", "BEDS", "AVAILABLE", "METAL", "EXHIBITIONS", "COLORS", "TEAHOUSE", and "STORAGE". Beneath or beside the filter row stands the plain counter "15 Chair", with that exact capitalisation and singular noun. The filters render static and inert: selecting one does not filter, sort, hide, or reorder the grid, because filtering behaviour was not observed. A measured opacity transition exists for filter items in the stylesheet, but it was not recorded in rendered capture and no filtering state change is built, so the row rests settled; see the motion table.

## Collection view: masonry grid of fifteen chairs

Below the counter, fifteen chairs stand in a staggered masonry grid: columns of uneven height, panels offset against one another rather than aligned in neat rows, with generous cream space between them. Each chair is a labelled placeholder panel in the warm grey tones of the palette, reading "Placeholder: black-and-white photograph of a chair", with its catalogue label in small uppercase text directly above its panel. The fifteen labels, in order, are:

- N°0001 CUBBY CHAIR
- N°0002 ROUND BACK
- N°0003 ROUND BACK ARM
- N°0004 COUNTER HEIGHT LADDER BACK
- N°0005 FLAT BACK DINING
- N°0006 ROUND BACK HIGH ARM
- N°0007 LEANING ROUND BACK
- N°0008 DOUBLE ROUND BACK
- N°0009 FLAT BACK ARM
- N°0010 MINI ROUND CHAIR
- N°0011 DOUBLE ROUND ROCKER
- N°0012 LEANING FLAT BACK DINING
- N°0013 LADDER BACK
- N°0014 SPOOL STOOL
- N°0015 LEANING BACK DOUBLE ROUND CHAIR - YELLOW LAMINATE

Fourteen panels are grey, standing in for black-and-white photographs. The fifteenth, the yellow-laminate chair, is the single colour panel, a muted warm yellow mixed at partial opacity from the palette and described in words only. No prices, dimensions, availability badges, or descriptions accompany any chair. Each panel fades in once with the measured photographic fade in the motion table as it is reached, then rests fully opaque. Clicking a chair does nothing; no product page, lightbox, or enlarged view was verified, and none is built.

## Small round button

A small round button sits fixed at the lower left of the viewport on both views. Its function was not verified, so it is built as a static, inert round button with an accessible label such as "Accessibility" and no panel, menu, or text-size change behind it. Rendered capture recorded an opacity transition on this button, described in the motion table, but no dependable trigger or end state was isolated, so the build keeps the button visible and settled rather than hiding it. A further text-size control exists in the page structure of the original but is not visible on screen and has no measured styling; it is not built.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, with hovering at each scroll step and a stepwise scroll through the page. On desktop, 42 animations were recorded as started; on mobile, 5. An intro state on the page was entered early in both passes before scrolling, and no consent control was touched. The desktop page measured 2985 px tall. The mobile page measured 844 px tall, exactly one viewport, so the mobile pass recorded the opening state and its few transitions but did not expose a scrollable below-the-fold arrangement; the small-screen layout below is therefore partly a build decision. No keyframe animations were recorded on either viewport, and no script-driven animation snapshots were present after load, after scroll, or at the end of either pass: every recorded motion is a stylesheet transition. The in-page sampler watched computed opacity and transform: the hero photograph moved from opacity 0 to effectively 1, the small round lower-left button moved from opacity 1 toward 0 during the pass, and the header dot's scale settled at about 0.75 of its starting size on desktop while growing from 0 to 1 on mobile. Counts below include repeated recordings of the same systems as the capture hovered; they are evidence of the systems, not a list of distinct elements to build.

Two findings update earlier stylesheet-only observation. The header dot scaling and the photographic fade, previously recorded only as measured stylesheet rules with no on-screen motion assigned, were both recorded running in rendered capture on desktop and mobile, so both are built here with their measured timings. The navigation underline, already observed on hover, was recorded repeatedly on desktop and not at all on mobile, where there is no hover.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Navigation underline | Hover | The underline pseudo-element under each header navigation word, recorded 30 times on desktop | The underline grows in under the word by transform, with no movement of the word itself; leaving the word reverses it | 200 ms | 0 ms | cubic-bezier(0.645, 0.045, 0.355, 1) | None; a transition, one iteration | Measured in rendered capture on desktop; not recorded on mobile, where hover does not apply |
| Header dot scale | Press and hover pass on the dot button; the exact trigger per recording was not isolated | The small round black dot button at the right of the header, recorded 9 times on desktop and once on mobile | The dot scales by transform; sampled scale settled at about 0.75 on desktop and grew from 0 to 1 on mobile, with opacity unchanged | 600 ms | 0 ms | cubic-bezier(0.165, 0.84, 0.44, 1) | None; a transition, one iteration; a few desktop recordings were interrupted slightly short of 600 ms, consistent with the transition reversing | Measured in rendered capture on desktop and mobile; no menu panel was verified, so the dot scales and opens nothing |
| Photograph fade-in | Load for the hero photograph; scroll into view in the collection grid | Photograph panels, recorded once on desktop and twice on mobile | The panel fades from opacity 0 to 1 with no transform | 400 ms | 0 ms | cubic-bezier(0.77, 0, 0.175, 1) | None; a transition, one iteration | Measured in rendered capture on desktop and mobile; sampled opacity rose from 0 to effectively 1 |
| Small round button opacity | Not isolated; recorded once on each viewport during the pass | The small round button at the lower left | Opacity eases out; sampling showed the button moving from opacity 1 toward 0 during the pass, alongside a zero-duration visibility change after a 500 ms delay | 500 ms | 0 ms for the opacity change; 500 ms delay on the companion visibility change, which itself runs 0 ms | ease-out for opacity; plain ease for the visibility change | None; transitions, one iteration | Measured in rendered capture on desktop and mobile, but trigger and intended end state were not isolated, so the build keeps the button visible and settled and invents no hiding behaviour |
| Header information opacity | Not recorded | Header information text | An opacity transition exists in the measured stylesheet | 300 ms | Not recorded | cubic-bezier(0.445, 0.05, 0.55, 0.95) | None | Measured stylesheet value only; not recorded running in rendered capture and not assigned to an observed motion, so nothing is built for it |
| Filter item opacity | Not recorded | Filter words in the collection view | An opacity transition exists in the measured stylesheet | 500 ms | Not recorded | cubic-bezier(0.645, 0.045, 0.355, 1) | None | Measured stylesheet value only; the collection view was not part of the rendered capture and filtering was not observed, so the filter row rests settled and inert |
| Custom cursor fade | Not recorded | A cursor layer present in page structure | An opacity transition exists in the measured stylesheet | 300 ms | Not recorded | cubic-bezier(0.445, 0.05, 0.55, 0.95) | None | Measured stylesheet value only; no custom cursor was observed on screen or recorded in capture, so none is built and the ordinary pointer is used |
| Giant wordmark load fade | Load | The giant hero wordmark | Earlier observation saw a blank cream screen, then the wordmark and photograph fading in over a few seconds | Not recorded | Not recorded | Not recorded | None | Not recorded — no measured stylesheet rule exists for the wordmark itself and rendered capture recorded no wordmark fade, so the wordmark is built settled with no load fade and no invented duration |
| Header clock update | Automatic in the original | The place-and-time line in the header | The original line shows a live local time and updates | Not recorded | Not recorded | Not recorded | None | Not recorded — the updating behaviour has no measured rule, so the build shows the static snapshot "MARLOW BAY, MB 21:51" and never updates it |
| Scroll reveal beyond the photograph fade | Scroll | The repeated wordmark and footer columns | Earlier observation suggested sections fade or slide in as they enter view | Not recorded | Not recorded | Not recorded | None | Not recorded — rendered capture recorded no such motion for the wordmark or footer, so those sections are built fully visible with no scroll motion |
| Keyframe animation, marquee, carousel, or counter | — | Whole page | None exists; the measured stylesheet contains no keyframe rules and capture recorded transitions only | Not recorded | Not recorded | Not recorded | None | Not recorded — build none of these |

No other motion exists in the build. There is no page-transition effect, no parallax, no cursor follower, no looping animation, and no auto-playing media. The page's character comes from stillness at extreme scale, punctuated by three short measured transitions: the 200 ms navigation underline, the 400 ms photograph fade, and the 600 ms dot scale.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile. On desktop the homepage measured 2985 px tall: header, giant wordmark, full-bleed photograph, repeated wordmark, and footer in one column. The same core transitions ran at both sizes: the photograph fade at 400 ms, the dot scale at 600 ms, and the small round button's opacity change were recorded on mobile as well as desktop. The navigation underline was recorded only on desktop, as expected without hover. Two limits must be stated plainly. First, the mobile page measured 844 px, exactly one viewport tall, so the mobile pass did not expose how the photograph, repeated wordmark, footer columns, or collection grid arrange below the fold on a narrow screen. Second, no breakpoint values were recorded at either size. The following small-screen arrangement is therefore a build decision, not an observed fact: keep the sticky header on one line with the studio name, navigation words, and place-and-time line reduced to fit, or let the place-and-time line drop below the navigation if space runs out; keep the giant wordmark sized to the viewport width so the single word still spans edge to edge; keep the photograph full-bleed; let the footer columns wrap into two or three rows; and let the collection grid fall to a single staggered column with each label still above its panel, the filter row wrapping onto several lines. Nothing scrolls horizontally at any width. Under reduced-motion preferences, show every photograph settled at full opacity, keep the dot and underlines changing state plainly with no transition, and keep all content readable in place.

## What does not exist

- No live clock; the header shows the static snapshot "MARLOW BAY, MB 21:51" only.
- No load fade for the giant wordmark, and no scroll reveal for the repeated wordmark or footer.
- No menu panel behind the header dot; the dot scales and opens nothing.
- No filtering, sorting, or searching in the collection view; the fifteen filter words are inert.
- No product pages, lightbox, prices, dimensions, cart, checkout, login, or signup.
- No destinations behind "Index,", "Studio", or any footer item; all render inert.
- No custom cursor, marquee, carousel, counter animation, parallax, or looping motion.
- No visible text-size control; the hidden structural control is not built.
- No banner, popup, badge, chat widget, or consent prompt.
- No real photography, video, or audio; every visual is a labelled placeholder box or a simple shape.
- No serif or monospace type anywhere in the visible design.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic extremely heavy geometric sans-serif stack for the wordmark and a generic plain sans-serif for everything else, with the five measured colours only. Lay the homepage out as a single full-width column: sticky header with "BRAMO BRAMO" at the left, "Furniture,", "Index,", and "Studio" in the centre, and "MARLOW BAY, MB 21:51" with the small black dot button at the right; the giant word "Bramo" filling the viewport width; the full-bleed placeholder photograph panel labelled "N°0002", "ROUND BACK", and "Photo Mara Ellison"; the giant word "Bramo" again; and the single footer row reading "FUNCTIONAL OBJECTS", "● MARLOW BAY, MB", "hello@bramo-objects.example", "BRAMO STUDIO", "INSTAGRAM", "EMAIL", "Bramo Bramo", and "©2026". Build the collection as a second in-page view reached from "Furniture," with a "Back to Home" link, the fifteen filter words in order, the counter "15 Chair", and the staggered masonry grid of the fifteen labelled chair panels in order, fourteen grey and the fifteenth muted warm yellow. Keep the small round button fixed at the lower left on both views, visible, settled, and inert. Implement the three built transitions exactly as measured: navigation underlines growing by transform over 200 ms with cubic-bezier(0.645, 0.045, 0.355, 1) on hover; photograph panels fading from opacity 0 to 1 over 400 ms with cubic-bezier(0.77, 0, 0.175, 1) once when loaded or reached; and the header dot scaling over 600 ms with cubic-bezier(0.165, 0.84, 0.44, 1). Build nothing for the stylesheet-only header, filter, and cursor transitions, nothing for the wordmark load fade, and nothing that updates the header time. Under reduced-motion preferences, settle everything at once.

## Verify

- The sticky header shows "BRAMO BRAMO" at the left, "Furniture,", "Index,", and "Studio" in the centre with their commas intact, and "MARLOW BAY, MB 21:51" with a small black dot button at the right, and the time never changes.
- The giant word "Bramo" fills the viewport width above the photograph and again below it, settled with no load fade.
- The full-bleed placeholder photograph panel carries "N°0002", "ROUND BACK", and "Photo Mara Ellison", and fades in once over 400 ms.
- The footer row shows its eight small columns in order, all inert.
- "Furniture," opens the collection view with a "Back to Home" link, the fifteen filter words in order, the counter "15 Chair", and the fifteen labelled chair panels in order in a staggered masonry grid, the last one muted warm yellow; the filters change nothing when selected.
- Navigation underlines grow over 200 ms on hover, the header dot scales over 600 ms and opens nothing, and no other motion appears anywhere.
- Only the five measured hex values appear in the build, type is heavy geometric or plain sans-serif throughout, and no real photography is loaded.
- No banner, popup, form, cart, video, audio, or external request appears anywhere.
- At 390 px wide the page remains one column with the wordmark still spanning the width, the footer and filter rows wrapping, the grid in a single staggered column, and no horizontal scrolling; under reduced motion everything is settled immediately.
