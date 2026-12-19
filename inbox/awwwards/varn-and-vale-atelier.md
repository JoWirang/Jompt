---
title: Varn & Vale Atelier
sourceUrl: https://hs68.la/
siteType: Fashion & Beauty
author: tole
tags: bespoke-tailoring, entry-splash, fashion-house, archive-grid, appointment-banner
---

# Varn & Vale Atelier

## Role

You are a front-end developer building a homepage for Varn & Vale, a fictional independent fashion house built around a historic bespoke tailoring practice, with ready-to-wear, custom collections, objects, and art alongside it. Build one long scrolling homepage that opens behind a full-screen entry splash: a sticky numbered header with click-opened dropdowns, a full-width hero panel with a house name, founding year, and an "UNMUTE" control, one long intro paragraph, two large side-by-side photographs, a large product image with a heading, a two-column photograph row, a four-column bespoke archive grid, one full-width behind-the-scenes photograph, a dark blue appointment banner fixed at the bottom-right, giant fixed frame letters at the page edges, and a simple left-column footer. Add one second view, a history page reached from the atelier dropdown, with a founding heading, two paragraphs, an appointment button, a contact block, a four-step process list, a measurement-document link, and a "PLAY" control. Add no shop checkout, no account flow, no search results page, and no further pages.

## Goal

One self-contained page like a tailor's ledger crossed with a gallery wall: white ground, deep blue monospace-style capitals, enormous pale frame letters at the viewport edges, and photography doing the visual work. The splash is a dark olive-grey blurred screen with giant pale corner letters and one "[ENTER]" control; entering fades it away and fades the house in. Motion is quiet: corner letters fade in, blocks fade and settle a few pixels into view, underlines sweep, and the banner fades in and can be closed. Load nothing external; every photograph and the hero film are labelled placeholder boxes.

## Rules

- Use only the fictional brand, people, products, places, counts, and copy written in this prompt. Invent no further clients, garments, prices, testimonials, or history.
- Keep the palette to the six measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Any other tone — the olive-grey splash ground, photographic tones, hairlines — is described in words and mixed from those colours at partial opacity.
- Motion must follow the measured values in the motion table. Rendered capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing.
- Dropdowns open on click, never on hover. The fourth header item, the search control, the bag control, and every unverified link render static and inert.
- Respect reduced-motion preferences: when reduced motion is requested, show the splash text, homepage, and every section settled in final position at once, with the "[ENTER]" control still working as a plain state change.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@varnvale.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: photograph — woman in a black blazer and white tank".
- No cookie banner, consent prompt, popup, chat widget, or award badge appears anywhere on the page.

# Replica Specification

## §1 Palette and type

Measured colours, and only these six hex values:

- Deep house blue #051E82: all body text, headings, header lettering, the appointment banner ground, and every link.
- White #FFFFFF: the page ground, banner text, hero overlay text, and the lightest placeholder faces.
- Black #000000: the darkest photographic placeholder tones and the deepest shadow mixes.
- Pale grey #DDDDDD: the giant fixed frame letters, splash corner letters at reduced opacity, and quiet placeholder fills.
- Lighter grey #EEEEEE: active-menu highlighting, hairline rules, and the palest section separations.
- Translucent mid grey #7B7B7B66: blurred overlay veils and soft photographic placeholder washes.

Other tones are described in words and mixed from these at partial opacity: the dark olive-grey blurred splash, black-and-white and colour photography, a bright blue suit on a film set, a gold sequinned stage suit, a plaid dress. The impression is a white page ruled in deep blue, framed by huge pale letters, the dark blue banner its single saturated block.

Typography by character only, never by name: a monospace, typewriter-style face in deep blue, small, mostly capitals, wide letter spacing. Headings use the same voice — hierarchy comes from scale and spacing. Frame and corner letters are giant, thin, and pale. Numbers lead navigation and footer lists, like an indexed ledger. Buttons are bracketed or plain capital text; corners are square.

## Entry splash

The first screen on every load is a full-viewport splash on a dark olive-grey blurred ground. Giant pale letters stand at the four corners: "V" top-left, "V" top-right, "7" bottom-left, and "2" bottom-right. Centred on the screen, in small spaced capitals, four lines read:

- "VARN & VALE"
- "VV 72 OLD TRADITIONS"
- "NEW DETAILS"
- "PORT SABLE"

Beneath them sits one bracketed control: "[ENTER]". The corner letters fade in shortly after load, as recorded in the motion table. Clicking "[ENTER]" fades the splash out and the homepage in; reloading returns to the splash and "[ENTER]" must be clicked again. Nothing else stands on the splash — no menu, no skip link, no small print.

## Header and dropdowns

Beneath the splash, a sticky header runs across the top of the white page in small deep-blue capitals. At the left stands the spaced house mark "V V 7 2". The navigation follows as four numbered items: "1 COLLECTION", "2 ATELIER", "3 ARCHIVE", and "4 EDITORIAL". At the right stand a search icon control and the text "BAG [0]".

The first three items open dropdowns on click, not on hover; hovering them shows nothing. The open item takes a pale highlight and a sweeping underline, timed as recorded in the motion table. The dropdown contents are:

- Collection: "38 WOMAN", "33 MAN", "14 ARTIST SERIES", "128 OBJECTS".
- Atelier: "APPOINTMENTS", "THE SALON", "VV72 HISTORY".
- Archive: "MUSIC & FILM", "SELECT PROJECTS".

"4 EDITORIAL" has no recorded dropdown and renders static and inert, as do the search control and "BAG [0]". Every dropdown item renders static and inert except "VV72 HISTORY", which opens the history view described below; that link is the build device that makes the second view reachable. Dropdown panels are plain white with deep-blue capital text and no shadow theatre.

## Hero

The hero is a full-width film panel, built as one labelled placeholder box reading "Placeholder: hero film — a figure walks along a plank toward a window in a derelict building with rubble and timber". The placeholder ground is a dark mixed tone; no looping video is built and no sound plays. Overlaid on the panel, in white spaced capitals, stand the house name "VARN & VALE" and beneath it "EST. 1972". A small white control reading "UNMUTE" stands on the panel and renders static and inert, because its behaviour was not verified. Nothing else overlays the hero — no headline sentence, no call-to-action button, no scroll cue.

## Intro paragraph

Below the hero, one wide left-aligned paragraph in deep-blue capitals carries the whole introduction. It reads, in full:

"VARN & VALE is an independent fashion house with a versatile approach. Alongside the historic bespoke tailoring practice established by Elias Varn in 1972, Varn & Vale designs both ready-to-wear and custom collections utilising a traditional tailoring experience with a modern lens, blending features for greater functionality, sustainable production practices, and aesthetic forms. Additionally, curated accessories, functional objects, and art are available as an invitation further into the house's world. At the heart of the Varn & Vale vision is a future moulded by both experimentation & collaboration; fabricating clothing and curating objects that uncover the edges of self expression."

The paragraph is set wide, close to the full measure of the page, with no heading above it and no button below it. It arrives with the measured fade-and-settle reveal.

## Two large side-by-side photographs

Two large photographs stand side by side with a narrow gutter. Build each as a labelled placeholder box: "Placeholder: photograph — woman in a black blazer and white tank" on the left, and "Placeholder: photograph — man in a charcoal blazer and olive shirt" on the right. The placeholders use quiet mixed photographic tones, carry no captions, no prices, and no links, and fade in as they enter view as recorded in the motion table.

## Clockwork choir figures

A heading in spaced deep-blue capitals reads "CLOCKWORK CHOIR FIGURES". Beneath it stands one large image, built as a labelled placeholder box reading "Placeholder: photograph — clockwork choir figures". The heading itself serves as the caption; no further caption text was recorded, so none is invented. The image spans most of the page width and rests still apart from its measured entrance fade.

## Two-column photograph row

A two-column row follows: a dark stage photograph on one side and a woman's portrait on the other, each a labelled placeholder box — "Placeholder: photograph — dark stage" and "Placeholder: photograph — woman's portrait". A small tag reading "MUSIC & FILM" is shown as a label on the dark stage placeholder. No captions, dates, or links accompany the pair.

## Bespoke archives

A heading reads "VV72 BESPOKE ARCHIVES", with a small tag reading "BESPOKE" shown as a label on the section and a quiet line reading "24 SEE ALL" that renders static and inert. Beneath stands a four-column grid of archive entries, each a labelled placeholder photograph with a numbered name beneath it:

- "01 MARA VOSS" — placeholder: a singer in a gold sequinned suit on stage.
- "02 JULES HARROW" — placeholder: a performer in a white tuxedo, black-and-white.
- "03 NINA CORDEL" — placeholder: a musician in a plaid dress.
- "04 THE LANTERN ROOM" — placeholder: a 1930s black-and-white film still.

The grid is even and ledger-like: equal columns, small capital labels, no prices, no dates, and no hover zoom. Entries fade in as the grid enters view.

## Behind-the-scenes photograph

One full-width photograph closes the main column, built as a labelled placeholder box reading "Placeholder: photograph — behind the scenes, a model in a bright blue suit with a film crew". It carries no caption and no link, and its bright blue is the single saturated photographic note on the page.

## Appointment banner

A dark blue banner is fixed at the bottom-right of the viewport, above the page, in small white capitals. Its full text reads: "SCHEDULE AN APPOINTMENT WITH ONE OF OUR DESIGNERS FOR A PERSONALISED CONSULTATION ON OUR BESPOKE SUITING, EXCLUSIVE COLLECTIONS, AND CUSTOM PROJECTS." Two controls stand with it: "[CLOSE]" and "BOOK NOW". The banner fades in on load as recorded in the motion table and reappears on every page load. "[CLOSE]" hides it; "BOOK NOW" renders static and inert because its destination was not verified. The banner never covers the header and carries no form field.

## Fixed frame letters

Giant thin pale letters are fixed at the page edges and stay visible while scrolling: "V" at the left edge, "V" at the right edge, "7" at the bottom-left, and "2" at the bottom-right. They sit behind or beside the content as a frame, never intercepting clicks on text, and they do not move, rotate, or change colour on scroll. On the splash they appear as the corner letters described above; on the homepage they persist as the quiet frame. Their colour may shift gently when the side edges are hovered, as recorded in the motion table.

## History view

The history view is a second view reached from the atelier dropdown's "VV72 HISTORY" item, reusing the same sticky header, frame letters, appointment banner, and footer, with a "Back to Home" link returning to the homepage. Its heading reads "SINCE 1972". Two paragraphs follow, in full:

"For over fifty years, Varn & Vale has been dedicated to the art of bespoke tailoring, creating handcrafted garments that are made to fit — not just in size, but in style and purpose. Our process happens over a series of appointments to ensure the perfect fit."

"Schedule an appointment with one of our designers for a personalised consultation on our bespoke suiting, exclusive collections, and custom projects."

An outlined button reading "BOOK AN APPOINTMENT" stands beneath the paragraphs and renders static and inert; a bracketed "[BOOK AN APPOINTMENT]" text also appears on the view, static and inert, its exact placement not recorded. A contact block follows in small capitals:

- "A. 18 COPPERLINE ROW, PORT SABLE"
- "P. STORE 555-014-1972"
- "E. HELLO@VARNVALE.EXAMPLE"
- "H. MON - SAT 10A - 5P"

A section headed "OUR PROCESS" lists four step tabs:

- "1 / 4 INITIAL CONSULTATION" — "Through an intimate sitting at our atelier in Port Sable, your voice and vision direct an open dialogue guided by our skilled experts to establish design, fabric, colour, budget, and occasion, if applicable. We..." — keeping the trailing truncation exactly.
- "2 / 4 FIRST FITTING"
- "3 / 4 SECOND / FINAL FITTING"
- "4 / 4 FINAL FITTING"

Only the first step carries recorded body text; the other three show their tab labels only, and the tabs render static and inert — no click-to-select behaviour was verified. A "MEASUREMENT PDF" link and a "PLAY" control also stand on the view, both static and inert; the film behind "PLAY" was not played and no video is built.

## Footer

The footer is a simple left column of small deep-blue capital links, numbered like the header:

- "1 SIZE GUIDE"
- "2 ACCOUNT"
- "3 CONTACT"
- "4 SHIPPING AND RETURNS"
- "5 TERMS OF SERVICE"
- "6 PRIVACY POLICY"
- "INSTAGRAM" with the handle "@varn.and.vale"
- "SIGN UP TO OUR NEWSLETTER" with an "Email Address" field
- "18 COPPERLINE ROW, PORT SABLE"

The email field is an inert input with no submit button, because no signup flow was verified, and every footer link renders static and inert. The footer's exact visual arrangement beyond this left column was not verified, so build the column plainly with generous white space and invent no further columns, badges, or small print.

## §8A Motion Table

Rendered capture at 1440 by 900 desktop and 390 by 844 mobile, hovering at each scroll step, stepwise scroll, intro gates clicked early: 292 animations started on desktop, 112 on mobile; page heights 13397 px and 5796 px. Desktop clicked "[ENTER]" and the homepage sequence fired. Mobile never reached the gate — early clicks landed on header controls — so its splash stayed in place; mobile timings cover the splash, banner, and underlying animations that still started, and mobile scroll past the splash is not recorded. Snapshots after load, scroll, and at the end were empty on both, the animations being short-lived; started events and the opacity/transform sampler are the evidence. Corner letters rose from opacity 0 at large scale with an 80 px offset on desktop; revealing blocks settled a few pixels; images faded through opacity alone.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
|---|---|---|---|---|---|---|---|---|
| Splash corner letters | Load | The four giant corner letter spans | Each letter fades from opacity 0 toward full; on desktop the letters are held at 4.5 times scale with an 80 px vertical offset, top letters offset downward and bottom letters upward | 500 ms | 600 ms | linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile, 4 recordings on each |
| Splash exit | Click "[ENTER]" | The full-screen splash overlay | The splash fades from opacity 1 toward 0 and leaves the homepage visible | 600 ms | 600 ms | cubic-bezier(0.75, 0.01, 0.11, 0.98) | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop only; the mobile gate was not entered, so the mobile exit is not recorded |
| Full-screen veil fade | Load, then again around entering | A fixed full-screen veil layer | The veil fades through opacity, once on load and once with a later delay on desktop as the gate sequence runs | 700 ms | 0 ms on load; 400 ms for the second desktop recording | ease-in-out | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture; 2 recordings on desktop, 1 on mobile |
| Scroll reveal blocks | Scroll into view | Text and image blocks across the page, 10 recorded on desktop and 5 on mobile | Each block fades from opacity near 0 to 1 while settling from a small vertical offset of roughly 12 px to no offset | 600 ms | 0 ms, 100 ms, 200 ms, or 250 ms depending on the block | cubic-bezier(0.75, 0.11, 0.11, 0.9) | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile |
| Heading line reveal | Scroll into view, and around entering | Full-width heading lines, 4 timed recordings on each viewport | Each line fades from opacity 0 to 1 while settling from a 2 px downward offset to none, staggered line by line | 700 ms | 250 ms, then 285 ms, 320 ms, and 355 ms — a 35 ms stagger | cubic-bezier(0.16, 1, 0.3, 1) | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile |
| Heading line instant set | Load and scroll | The same heading lines, 9 recordings on each viewport | A zero-duration state application with the same 35 ms stagger pattern and no visible motion | 0 ms | 0 ms, 35 ms, 70 ms, or 105 ms | cubic-bezier(0.16, 1, 0.3, 1) | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture; build nothing for it |
| Staggered item fade, slower set | Scroll into view and menu opening | Small list and menu items, 26 recordings on each viewport | Items fade from opacity 0 to 1 with a small horizontal offset of about 4 px settling to none, staggered across the set | 400 ms | 270 ms to 370 ms across the set | ease-out | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile; exact item attribution not recorded, so apply it to dropdown and list items only |
| Staggered item fade, faster set | Scroll into view and menu opening | Small list and menu items, 8 recordings on desktop and 10 on mobile | The same fade-and-settle at a faster duration, staggered across the set | 300 ms | 170 ms to 230 ms across the set | ease-out | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile; exact item attribution not recorded |
| Image placeholder fade | Scroll into view | Photograph placeholders with a soft blurred wash, 20 recorded on desktop and 10 on mobile | The blurred wash fades through opacity as the photograph settles, with no transform | 300 ms | 0 ms | ease-out | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop and mobile |
| Photograph hover fade | Hover | Photograph panels and their overlays, 40 recordings of each layer on desktop | Panel and overlay layers cross-fade through opacity while hovered | 250 ms | 0 ms | linear | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop only; not recorded on mobile, consistent with hover being absent on touch. A paired zero-duration recording accompanies each panel |
| Link underline sweep | Hover, and on the active menu item | The underline pseudo-element of text links, 57 recordings on desktop and 27 on mobile | The underline transforms into place beneath the link text; the active menu item keeps its pale highlight with the same sweep | 400 ms | 0 ms | cubic-bezier(0.7, 0, 0.1, 0.9) | Transition, not keyframes; one iteration | Measured in rendered capture on desktop and mobile, and matching the measured stylesheet underline rule |
| Frame letter colour shift | Hover | The fixed side frame-letter controls, 6 recordings on desktop | The letter colour transitions gently while the side edge is hovered, with no movement | 500 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Transition, not keyframes; one iteration | Measured in rendered capture on desktop only |
| Appointment banner entrance | Load | The fixed bottom-right banner | The banner fades from opacity near 0 to full in place | 300 ms | 0 ms | ease-in-out | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture; 1 recording on desktop, 2 on mobile |
| Page container fade | Load and entering | The main page column | The column fades from opacity near 0 to full as the house is entered | 300 ms | 0 ms | ease-in-out | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture; 3 recordings on desktop, 1 on mobile |
| Overlay panel fades | Click | Full-screen overlay panels opened by header controls during the capture click pass | Blurred overlay veils fade through opacity at a small family of durations | 250 ms, 300 ms, 450 ms, and 500 ms recordings | 0 ms, with one 300 ms delayed recording | ease-out | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture, but the overlay contents were not recorded; build no search or menu overlay beyond the dropdowns specified, and treat these timings as the fade character if a panel is needed |
| Grid entrance fade | Scroll into view | Archive and listing grids, 1 recording of each on desktop | The grid fades from opacity near 0 to full as it enters view | 200 ms and 250 ms recordings | 0 ms | ease-out and cubic-bezier(0.16, 1, 0.3, 1) respectively | Offsets at 0% and 100%; one iteration; fill both | Measured in rendered capture on desktop only |
| Dropdown opening | Click | Header dropdown panels | Panels open on click with their items running the staggered item fades above; no separate panel slide was isolated | not recorded | not recorded | not recorded | not recorded | Not recorded as a panel motion — open the panel plainly and run the item stagger |
| Hero film loop | Auto | Hero film panel | The reference film plays continuously; no loop timing was captured and no video is built | not recorded | not recorded | not recorded | not recorded | Not recorded — build the labelled placeholder still |
| Fixed frame letters on scroll | Scroll | Giant edge letters | The letters stay fixed and visible while scrolling, with no scroll-linked motion recorded | not recorded | not recorded | not recorded | not recorded | Not recorded — build them static and fixed |
| History step tabs, "PLAY", and appointment buttons | Click | History view controls | No selection, playback, or booking behaviour was verified | not recorded | not recorded | not recorded | not recorded | Not recorded — build them static and inert |

Measured stylesheet values agree where they overlap: the underline rule is 400 ms with cubic-bezier(0.7, 0, 0.1, 0.9), as rendered. A global token of 350 ms with cubic-bezier(0.9, 0.1, 0.1, 0.9), a 150 ms default, and pooled utilities of 200/300/400/500/700 ms were tied to no observed element — build nothing for them. The stylesheet has no keyframes of its own; every motion above is a rendered fade, settle, or transition. No marquee, carousel, parallax, cursor follower, counter, or page transition exists.

## Responsive

Captured at 1440 by 900 (13397 px tall) and 390 by 844 (5796 px), but mobile never entered past the splash, so its height and scroll arrangement are not a verified picture of the entered mobile homepage. Mobile did verify the same corner-letter, banner, heading, item, image, and underline timings; hover cross-fades were desktop-only. One 300 ms width transition with cubic-bezier(0.4, 0, 0.2, 1) on a mobile header element suggests a compacting mark; behaviour not pinned down, and no breakpoints were recorded. As build decisions: stack photograph pairs and the archive grid to one or two columns, wrap the numbered header items beneath the mark, shrink frame letters, let the banner span the bottom, and keep the splash centred. Nothing scrolls horizontally.

## What does not exist

- No checkout, account, login, search results, or booking flow; every unverified control is inert.
- No further pages beyond the homepage and the history view, and no editorial index behind "4 EDITORIAL".
- No real photography, film, audio, or external assets; every visual is a labelled placeholder box and "UNMUTE" and "PLAY" do nothing.
- No prices, product names, or garment details beyond the headings, counts, and archive names specified.
- No caption text beyond the headings specified, and no completion of the truncated first process step.
- No hover-opened dropdowns, hover zoom on photographs, marquee, carousel, parallax, cursor effect, counter, or looping animation.
- No cookie banner, consent prompt, popup, chat widget, or award badge.
- No serif or display typeface; the monospace capital voice and the giant thin frame letters carry the whole design.

## Build

Build one self-contained page plus the history view, with no external requests: no web fonts, no image files, no libraries, and no audio. Use a generic monospace stack and the six measured colours only, mixing every other tone from them at partial opacity. Open on the splash on every load: dark olive-grey blurred ground, giant pale corner letters fading in at 500 ms after a 600 ms delay, the four centred lines, and "[ENTER]"; clicking it fades the splash out at 600 ms after a 600 ms delay with cubic-bezier(0.75, 0.01, 0.11, 0.98) while the page column fades in at 300 ms ease-in-out, and reloading returns to the splash. Lay the homepage out as a single column in the order specified — sticky numbered header, hero placeholder with overlay and inert "UNMUTE", intro paragraph, side-by-side photographs, clockwork choir figures, two-column row, bespoke archive grid, behind-the-scenes photograph, left-column footer — with the dark blue appointment banner fixed bottom-right fading in at 300 ms ease-in-out and closing plainly on "[CLOSE]", and the giant frame letters fixed at the edges. Open dropdowns on click only, with the active item highlighted and its underline sweeping at 400 ms with cubic-bezier(0.7, 0, 0.1, 0.9), and run the staggered item fades at 400 ms with 270 ms to 370 ms delays and 300 ms with 170 ms to 230 ms delays, both ease-out. Reveal blocks on scroll at 600 ms with cubic-bezier(0.75, 0.11, 0.11, 0.9) and delays of 0 ms to 250 ms, heading lines at 700 ms with a 35 ms stagger and cubic-bezier(0.16, 1, 0.3, 1), image placeholder washes at 300 ms ease-out, grids at 200 ms to 250 ms, photograph hover cross-fades at 250 ms linear on pointer devices, and the frame-letter colour shift at 500 ms with cubic-bezier(0.4, 0, 0.2, 1). Keep every other control static and inert, the history tabs label-only beyond the first step, and the email field without a submit button. Under reduced-motion preferences, show everything settled at once.

## Verify

- The splash opens every load with the four corner letters, the four centred lines, and "[ENTER]"; entering fades it away and reloading brings it back.
- The sticky header shows "V V 7 2", the four numbered items, the search control, and "BAG [0]"; the first three items open their dropdowns on click only, with the exact contents specified, and "VV72 HISTORY" reaches the history view.
- The hero placeholder carries "VARN & VALE", "EST. 1972", and an inert "UNMUTE"; the intro paragraph stands in full beneath it.
- The side-by-side photographs, clockwork choir figures, two-column row with its "MUSIC & FILM" tag, bespoke archive grid with its four numbered entries and "24 SEE ALL", and the behind-the-scenes photograph appear in order as labelled placeholders.
- The dark blue banner shows its full text with "[CLOSE]" and "BOOK NOW", fades in on load, closes on "[CLOSE]", and returns on reload; the giant frame letters stay fixed at the edges while scrolling.
- The history view shows "SINCE 1972", both paragraphs, the appointment buttons, the contact block, the four process steps with only the first carrying its truncated text, "MEASUREMENT PDF", and "PLAY", plus a working "Back to Home" link.
- The footer is one left column with the six numbered links, the social handle, the newsletter line with its inert email field, and the address line.
- Scrolling triggers the 600 ms block reveals, 700 ms staggered heading lines, and 300 ms image fades; hovering a link sweeps its underline at 400 ms; no other motion runs.
- Only the six measured hex values appear in the build, type is monospace capitals throughout, and corners are square.
- No banner beyond the appointment banner, no popup, form flow, video, audio, external request, or real photograph appears anywhere.
- At 390 px wide the splash, header, banner, and stacked columns fit without horizontal scrolling, and under reduced motion everything is settled immediately.
