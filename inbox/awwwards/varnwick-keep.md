---
title: Varnwick Keep
sourceUrl: https://kronborg.dk/
siteType: Art, Culture & Media
author: tole
tags: castle-museum, arched-hero-frame, event-calendar, navy-and-gold, opening-hours
---

# Varnwick Keep

## Role

You are a front-end developer building the website of Varnwick Keep, a fictional historic fortress and museum above a narrow strait. The build has two views in one self-contained page: a long homepage and a calendar view reached from the header. The homepage opens with a header laid over a full-bleed photographic hero: a wordmark inside a thin white outline box at the top left, three navigation labels, today's opening line, and a gold ticket button. Inside the hero, an arched white outline frame on the right holds the featured seasonal event, with a small slide indicator and a place caption. Below the hero, in order, come an introduction with a large heading on the left, an event list headed "What you can experience", two image-led story sections, a donation callout, a visit callout offering a ticket discount, an opening-hours strip, and a footer. The calendar view replaces the homepage body under the same header: one enormous blue heading, a short row of shortcut links, a date strip running from early December into early January, an empty-day message, and previous/next paging. There is no shop, account system, search, booking form, newsletter field, or comment area; the ticket button is a visual call to action, not a checkout. No real photography is loaded: the hero, the event-row images, and the story-section images are all labelled placeholder panels.

## Goal

The site should feel like a fortress that has learned museum manners: monumental imagery and large elegant lettering, held in check by a strict navy, white, and gold system and by very practical visitor information. The first screen does the persuading — a full-bleed image, a boxed wordmark like a stamp in the corner, and the featured event presented inside a tall arched outline that echoes a castle doorway. After that, the page becomes a calm sequence of lists and image-led chapters: what is on, the walls, the kings and queens, a plea to keep the resident prince's story alive, a small discount, and the hours. Motion is present but ceremonial rather than playful. Hero slides change with a slow fourteen-hundred-millisecond ease while a background layer settles over two seconds; a text ribbon somewhere on the page travels sideways in an endless fifteen-second linear loop; the menu panel and its dimming overlay arrive in a few hundred milliseconds; navigation and button colours cross-fade quickly; and one link type dims to sixty percent opacity on hover. Everything else rests settled and readable, and several areas whose copy could never be verified are left as honest labelled space rather than filled with invented prose.

## Rules

- Use only the fictional keep name, place name, event names, headings, and copy written in this prompt. Invent no further people, dates, prices, exhibits, or contact details.
- Keep the palette to the seven measured hex values in the palette section. Do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills; any other colour is described in words only and set as a named colour word or as black or white at partial opacity.
- Motion must follow the motion table. Rendered timings take priority, then measured stylesheet values. Where a duration or effect is marked not recorded, keep that element settled in its final readable state, or change it instantly, with no invented timing.
- The hero is built with its first slide in the final visible state. A slide-change timing was measured, but the interval between automatic changes and the exact visual property animated were not, so no automatic rotation interval is invented; if a builder adds manual slide switching, it uses the measured slide timing and easing.
- Several areas were covered during observation and their copy was never verified: the introduction's body text, the middle columns of the event rows, the centres of the two story sections, the centres of the donation and visit callouts, and the centre of the calendar view. None of that copy is invented; those areas carry only the verified headings, lines, and placeholder panels specified here.
- The menu panel's list contents beyond the verified navigation labels, opening line, and ticket button were not verified, so no extra menu entries are built.
- The travelling ribbon's wording was not verified, so the ribbon is recorded in the motion table but not built with invented text.
- Every photograph is a labelled placeholder panel with a flat named-colour field. No real media is loaded, and no placeholder is given photographic texture or invented detail.
- Respect reduced-motion preferences: under reduced motion the hero rests on its first slide, the menu and overlay appear instantly, colour and opacity changes are instant, and nothing loops.
- No banner, chat widget, award badge, or consent prompt appears anywhere on either view.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Bright blue #0b11a0: the saturated blue of the enormous calendar heading, the single loudest colour on the site.
- Dark navy #1c2340: the site's principal dark colour, used for text and dark grounds against the pale page.
- Navy grey #303652: a softer navy for secondary dark surfaces and supporting text.
- Navy grey #3c425b: a second, slightly lighter navy grey for layered dark areas and muted labels.
- Gold mustard #c79b00: the ticket button's ground, the one warm accent, reserved for buying and giving actions.
- Mid grey #9ca3af: a neutral grey for quiet metadata, rules, and secondary labels.
- Pale grey #e5e7eb: a very light grey for hairlines, dividers, and the palest panel fills.

Beyond these, colours are described in words only: white for the wordmark box outline, the arched hero frame, and text over the hero image; a pale cream for the page background beneath the content sections; and black at partial opacity for the dimming layer behind the open menu. The overall impression is a pale, paper-like page carrying navy text, interrupted by full-bleed imagery, one gold button that follows the visitor through the header, and — on the calendar view — a single huge word in saturated blue. Placeholder panels use flat named-colour fields in navy, navy grey, and pale grey, never new hex values.

Typography by character only, never by name. The wordmark and the hero event title use large, elegant serif-style capitals with generous letter spacing, the kind of lettering that belongs on a gatehouse. Navigation labels, the opening line, the ticket button, event rows, and body text use a plain, even sans style at modest sizes. Section headings such as the story titles use large capitals, and the calendar heading is the largest type on the site: huge, bold, tightly leaded letters in bright blue, filling the width of the view. Small labels — the slide indicator, the place caption, the shortcut heading — use small sans capitals or small plain sans. Nothing is set in italic. The contrast of the whole site is ceremonial serif capitals and one enormous blue word against quiet, practical sans information.

## Header and menu

The header sits over the full-bleed hero on the homepage and remains at the top of the calendar view. At the top left, inside a thin white outline box, the wordmark reads exactly "VARNWICK" in large elegant serif-style capitals. Beside it, in plain sans, are three navigation labels in this exact order: "Experiences", "Calendar", and "Practical". At the right are the opening line, reading exactly "Open today 10:00 - 16:00", and a gold mustard button reading exactly "Buy tickets →". Clicking "Calendar" switches to the calendar view; clicking the wordmark switches back to the homepage; "Experiences" and "Practical" are inert labels with no verified destination. A menu control also belongs to the header: activating it opens a menu panel that slides into place over 300 ms while a black dimming layer at partial opacity fades in behind it over 200 ms on wide screens, the panel's lists reveal with a clipping and visibility change over 200 ms after a 100 ms delay, and a bottom panel rises over 700 ms after a 200 ms delay. The panel contains only the verified items — the three navigation labels, the opening line, and the ticket button — because its fuller list contents were never verified. Closing the menu reverses the panel movement, with the bottom panel leaving on the shorter 150 ms timing recorded in the motion table. The header itself is sticky: a sticky header layer fades in over 100 ms after a 200 ms delay as it takes over during scrolling, the navigation bar's background and text colours cross-fade over 300 ms when its theme changes between the hero and the pale page, the wordmark's colour cross-fades over 150 ms, and the ticket button's background and text colours cross-fade over 200 ms on hover or focus. One link type on the page dims to sixty percent opacity on hover over 150 ms on wide screens; other hover effects were not verified, so no other hover change is built.

## Hero

The first screen is a full-bleed photographic hero, built as a labelled placeholder panel reading "Placeholder: the keep above the strait at first light", a flat navy field with its label small and pale where it stays readable. The header described above is laid over its top edge. On the right side of the hero stands a tall arched white outline frame — straight sides rising into a semicircular arch, like a doorway drawn in one thin line — holding the featured event text in white. Inside the frame, the eyebrow reads exactly "SPECIAL EVENT", the title reads exactly "WINTER MARKET AT VARNWICK KEEP", and the dates read exactly "5 Dec 2026 — 20 Dec 2026". A small slide indicator reads exactly "1 of 3", and a small caption reads exactly "Varnwick, Northmere". The hero is a three-slide carousel in behaviour: it was observed advancing on its own from the first slide to a second slide announcing a winter concert, and rendered capture recorded the slide layer animating five times on desktop during the visit, each change taking 1400 ms with a strong ease, the arched-frame column following on the same timing after a 50 ms delay, and a background layer settling over 2000 ms. The exact visual property those animations move was not captured — sampled opacity and transform stayed constant — and the interval between automatic advances was not measured. The build therefore rests on the first slide in its final visible state, with the indicator reading "1 of 3"; no second or third slide content is built, and no rotation interval is invented. If manual switching is added, it uses the measured 1400 ms timing, the 50 ms column delay, and the 2000 ms background settle. The centre of the hero was covered during the original observation, so no further hero text, button, or scroll prompt is built.

## Introduction

Below the hero, the introduction pairs a large heading on the left with a body-text column on the right. The heading reads exactly "Varnwick Keep - a world heritage fortress by the sound", set large in the elegant serif style against the pale cream ground. The right-hand column exists in the layout, but its copy was covered during observation and never verified, so it is built as honest empty space at the same measure; no paragraph is invented to fill it. The section rests settled when reached, with no entrance animation recorded.

## What you can experience

The event list is headed, in large type, exactly "What you can experience". Beneath the heading are five event rows, each row laid out with its date at the left, its title in the centre, and a small image panel at the right. The five events, in exact order, are:

- "Winter market at Varnwick Keep — 5 Dec - 20 Dec"
- "Winter concert with the Alder Brothers — 14 Dec - 16 Dec"
- "Everyday winter at Varnwick Keep — From 1 Dec"
- "Programme for the winter market at Varnwick Keep — From 5 Dec"
- "Guided tour of the keep"

Each row's image is a labelled placeholder panel reading "Placeholder: event image", a flat pale grey field. The middle columns of the rows were covered during observation, so beyond the dates, titles, and image panels above, no description, price, or booking label is built into any row. Beneath the list, a link reads exactly "See the full calendar →" and switches to the calendar view. The rows rest settled; no row hover or entrance motion was verified.

## Enduring walls

The first story section is image-led: a large photographic area, built as a labelled placeholder panel reading "Placeholder: the fortress walls from the water", with the heading exactly "ENDURING WALLS" in large capitals. The centre of this section was covered during observation, so beyond the heading and the image panel, no body text, caption, or button is built. The section rests settled when reached.

## Kings and queens

The second story section follows the same image-led pattern: a large photographic area, built as a labelled placeholder panel reading "Placeholder: the great hall", with the heading exactly "KINGS & QUEENS" in large capitals. As with the section above, the centre was covered during observation, so no body text, caption, or button is invented. The section rests settled when reached.

## Donation callout

A callout band carries the line exactly "HELP KEEP THE PRINCE'S STORY ALIVE — Donate 50 or more", set in large capitals with the gold accent reserved for its action. The centre of the callout was covered during observation, so beyond that line no further text, amount selector, or form is built. The callout rests settled.

## Get more from your visit

The visit section is headed exactly "GET MORE FROM YOUR VISIT" in large capitals, with the supporting line exactly "Get 10% off the ticket". Its centre was likewise covered during observation, so no further copy, form, or button is invented. The section rests settled.

## Opening hours

An opening-hours strip closes the homepage content, headed exactly "Opening hours". It lists three lines, in exact order:

- "Monday 7 December — Closed"
- "Tuesday–Friday — 10:00 - 16:00"
- "Saturday–Sunday — 10:00 - 17:00"

The strip is a quiet, ruled band in navy text on the pale ground, and it rests settled. No further days, holiday notes, or last-entry times are built, because none were verified.

## Footer

The footer carries three items: exactly "Address — Varnwick, Northmere", exactly "Buy tickets", and exactly "Part of the Northmere Museum Trust". All three are inert text or labels; no email address, telephone number, map, newsletter field, legal menu, or social row is built, because none was verified. The footer rests settled at the foot of both views.

## Calendar view

The calendar view keeps the same header and replaces the body. Its heading is the single word exactly "Calendar", set enormous in bold bright blue letters that dominate the top of the view. Beneath it, a shortcut row is headed exactly "SHORTCUT TO" and lists three shortcuts in exact order: "Winter market at Varnwick Keep", "Winter concert with the Alder Brothers", and "Winter at Varnwick Keep". Below the shortcuts runs a date strip covering 7 December to 7 January, one cell per day. For 7 December, the day area shows the empty-day message exactly "UNFORTUNATELY THERE ARE NO EVENTS THIS DAY." in large capitals. A pager reads exactly "Previous" and "Next". The centre of this view was covered during observation, so beyond the heading, shortcuts, date strip, empty-day message, and pager, no event cards, filters, or descriptions are built; selecting other days in the strip is not verified behaviour, so the strip rests showing the empty-day message for 7 December, and the pager is inert. Clicking the wordmark in the header returns to the homepage.

## §8A Motion Table

Rendered capture was taken at a desktop viewport of 1440 by 900 and a mobile viewport of 390 by 844, scrolling through the full page, hovering links and controls at each scroll step, and activating the non-anchor controls, with no consent control ever touched. On desktop, 51 animations were recorded as started and none as cancelled; on mobile, 55 were recorded as started and 20 as cancelled. The page measured 9969 px tall on desktop and 11548 px tall on mobile. No capture errors occurred at either size. The headline findings against the earlier stylesheet-only table are sixfold. First, the hero carousel's slide change is now timed: the slide layer animates over 1400 ms with cubic-bezier(0.55, 0.01, 0, 1), the arched-frame column over the same 1400 ms after a 50 ms delay, and a background layer over 2000 ms with cubic-bezier(0, 0.22, 0, 0.98), recorded five times on desktop as the carousel advanced and once on mobile; sampled opacity and transform stayed constant, so the animated property itself remains not recorded, and the advance interval remains not recorded. Second, an endless ribbon exists: a strip travels sideways, its horizontal offset sampled moving steadily, over 15000 ms linear with infinite iterations, recorded six times at each size; its wording was never verified, so it is measured but not built. Third, the menu is now mapped: the panel slides over 300 ms, a dimming overlay fades over 200 ms on desktop only, the panel lists reveal by clip-path and visibility over 200 ms after a 100 ms delay, and a bottom panel rises 255 px on desktop and about 200 px on mobile over 700 ms after a 200 ms delay, leaving on a 150 ms timing. Fourth, the sticky header behaviour is timed: a sticky layer fades over 100 ms after a 200 ms delay, the navigation bar cross-fades its background and text colours over 300 ms, and the wordmark cross-fades colour over 150 ms, repeatedly at both sizes. Fifth, small interaction timings are confirmed: the ticket button cross-fades background and text colour over 200 ms, and one link type dims to sixty percent opacity over 150 ms on desktop, the hover effect the earlier observation could not verify. Sixth, the accordion height transition of 300 ms ease-out found in the stylesheet was not seen in rendered capture and was never pinned to an observed element, so it stays recorded and unbuilt.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hero slide change | Automatic advance | The hero slide layer | Slide changes to the next featured event; sampled opacity and transform stayed constant, so the animated property is not recorded | 1400 ms | 0 ms | cubic-bezier(0.55, 0.01, 0, 1) | Not recorded beyond timing | Measured in rendered capture, five times on desktop and once on mobile; built resting on slide one, timing kept for any manual switch |
| Hero frame column follow | Automatic advance | The arched-frame column | Column follows the slide change; animated property not recorded | 1400 ms | 50 ms | cubic-bezier(0.55, 0.01, 0, 1) | Not recorded beyond timing | Measured in rendered capture at both sizes; as above |
| Hero background settle | Load and slide change | The hero background layer | Background settles behind the slide; animated property not recorded | 2000 ms | 0 ms | cubic-bezier(0, 0.22, 0, 0.98) | Not recorded beyond timing | Measured in rendered capture at both sizes; as above |
| Hero advance interval | Automatic | The hero carousel | Time between automatic slide changes | Not recorded | Not recorded | Not recorded | Not recorded | Observed advancing; no interval invented, hero rests on slide one |
| Ribbon travel | Continuous | A sideways travelling strip whose wording was not verified | Horizontal offset moves steadily, sampled from about -679 px toward -184 px on desktop | 15000 ms | 0 ms | linear | Transform only; infinite iterations | Measured in rendered capture at both sizes, six times each; not built, wording unverified |
| Menu panel slide | Menu control | The menu panel | Panel slides from offset into place, travelling about 300 px on desktop and about 281 px on mobile | 300 ms | 0 ms | cubic-bezier(0, 0.55, 0.45, 1) | Transform only; one iteration | Measured in rendered capture at both sizes; built |
| Menu dimming overlay | Menu control, desktop | The black layer behind the menu | Opacity fades between 0 and 1 | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity only; one iteration | Measured in rendered capture on desktop only; built for wide screens |
| Menu list reveal | Menu opening | The menu panel lists | Lists reveal by clip-path and visibility | 200 ms | 100 ms | cubic-bezier(0, 0.55, 0.45, 1) | Clip-path and visibility; one iteration | Measured in rendered capture at both sizes; built |
| Menu bottom panel rise | Menu opening | The panel's bottom band | Rises from 255 px below rest on desktop and about 200 px on mobile to its resting position | 700 ms | 200 ms | cubic-bezier(0, 0.55, 0.45, 1) | Transform only; one iteration | Measured in rendered capture at both sizes; built |
| Menu bottom panel leave | Menu closing | The panel's bottom band | Band leaves downward | 150 ms | 0 ms | cubic-bezier(0.55, 0.01, 0, 1) | Transform only; one iteration | Measured in rendered capture at both sizes; built |
| Fixed navigation shift | Scroll and menu state | The fixed navigation wrapper | Wrapper shifts vertically, sampled moving up 130 px on desktop and 77 px on mobile when the menu opens | 300 ms | 0 ms | ease | Transform only; one iteration | Measured in rendered capture at both sizes; built as part of header behaviour |
| Sticky header fade | Scroll | The sticky header layer | Opacity fades between 0 and 1 | 100 ms | 200 ms | cubic-bezier(0.4, 0, 0.2, 1) | Opacity only; one iteration | Measured in rendered capture at both sizes; built |
| Navigation colour change | Scroll and theme change | The navigation bar | Background colour and text colour cross-fade | 300 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Colour only; one iteration | Measured in rendered capture at both sizes; built |
| Wordmark colour change | Scroll and theme change | The wordmark | Colour cross-fades | 150 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Colour only; one iteration | Measured in rendered capture at both sizes; built |
| Ticket button colour change | Hover or focus | The gold ticket button | Background colour and text colour cross-fade | 200 ms | 0 ms | cubic-bezier(0.4, 0, 0.2, 1) | Colour only; one iteration | Measured in rendered capture at both sizes; built |
| Link dim on hover | Hover, desktop | One link type | Opacity dims from 1 to 0.6 and returns | 150 ms | 0 ms | ease-in-out | Opacity only; one iteration | Measured in rendered capture on desktop; built |
| Accordion height | Not recorded | An accordion element never pinned to an observed control | Height transition found in the stylesheet only | 300 ms | Not recorded | ease-out | Not recorded | Measured stylesheet value; not built |
| Pooled stylesheet durations | Not recorded | Not recorded | Short and long durations found in the stylesheet that could not be mapped to an observed element | Not recorded | Not recorded | Not recorded | Not recorded | Measured stylesheet values, unassigned; not built |

No other motion exists in the build: no marquee besides the recorded but unbuilt ribbon, no counter, no parallax, no scroll-triggered reveals in the content sections, no hover lift or shadow on the event rows, and no endless loop besides the ribbon. The kinetic character is a slow ceremonial hero, a quick and practical menu, and a page that otherwise stands still like the walls it describes.

## Responsive

The page was captured rendered at 1440 by 900 on desktop and 390 by 844 on mobile, while the earlier observation covered one desktop size only, so small-screen arrangement beyond the recorded facts below is a build decision. Recorded facts: the page measured 9969 px tall on desktop and 11548 px tall on mobile, so the homepage remains a long scroll at both sizes; the hero slide timing of 1400 ms, the 50 ms frame-column delay, the 2000 ms background settle, the ribbon's 15000 ms loop, the menu timings, the sticky header fade, and the colour cross-fades all run at both sizes with identical timings; the menu panel travels about 281 px on mobile against about 300 px on desktop, its bottom band rises about 200 px against 255 px, and the fixed navigation shifts up 77 px against 130 px; the menu dimming overlay and the link-dim hover appear on desktop only. Build decisions for narrow screens: keep the boxed wordmark, the opening line, and the gold ticket button in the header, letting the three navigation labels move into the menu panel rather than crowding the bar; keep the arched frame inside the hero, narrowing it and stacking its eyebrow, title, dates, and indicator in the same order; stack the introduction heading above its empty body column; keep each event row's date, title, and image panel in order, with the image panel shrinking or moving beneath the title; keep the story headings over their image panels at full width; stack the opening-hours lines; let the footer items stack; and on the calendar view, keep the enormous blue heading scaling with the width, the shortcuts stacking, and the date strip scrolling sideways within its own band rather than widening the page. Nothing scrolls horizontally at any width.

## What does not exist

- No second or third hero slide content; the hero rests on the first slide with the indicator "1 of 3", and no automatic rotation interval is invented.
- No introduction body text, event-row descriptions, story-section body copy, callout body copy, or calendar event cards; those areas were covered during observation and their copy was never verified.
- No extra menu entries beyond "Experiences", "Calendar", "Practical", the opening line, and the ticket button.
- No travelling ribbon in the build; its motion is measured and recorded, but its wording was never verified.
- No accordion in the build; its height timing is a stylesheet value never pinned to an observed element.
- No shop, checkout, booking form, account, search box, newsletter field, email address, telephone number, map, or social row.
- No working external links; the only working switches move between the homepage and the calendar view.
- No real photography or moving media; every image area is a labelled placeholder panel with a flat named-colour field.
- No banner, chat widget, award badge, or consent prompt anywhere on either view.
- No visible colour beyond the seven measured hex values and the named colours described in words.

## Build

Build one self-contained page with no external requests: no web fonts, no image files, no libraries, and no audio or video files. Use a generic elegant serif stack for the wordmark, hero title, and introduction heading; a generic plain sans stack for navigation, event rows, and body text; and a generic bold sans stack at enormous size for the calendar heading. Hold the seven measured hex values exactly as specified, and describe white, pale cream, and black at partial opacity in words. Build the homepage in exact order: the header over the hero with the boxed wordmark "VARNWICK", the labels "Experiences", "Calendar", and "Practical", the line "Open today 10:00 - 16:00", and the gold button "Buy tickets →", with the menu panel sliding in over 300 ms with cubic-bezier(0, 0.55, 0.45, 1), the dimming overlay fading over 200 ms on wide screens, the lists revealing over 200 ms after a 100 ms delay, the bottom band rising over 700 ms after a 200 ms delay and leaving over 150 ms, the sticky header layer fading over 100 ms after a 200 ms delay, the navigation colours cross-fading over 300 ms, the wordmark colour over 150 ms, the ticket button colours over 200 ms, and the one link type dimming to sixty percent opacity over 150 ms on hover; the full-bleed hero placeholder with the arched white outline frame holding "SPECIAL EVENT", "WINTER MARKET AT VARNWICK KEEP", and "5 Dec 2026 — 20 Dec 2026", the indicator "1 of 3", and the caption "Varnwick, Northmere", resting on the first slide with the measured 1400 ms slide timing, 50 ms frame-column delay, and 2000 ms background settle kept for any manual switch and no invented rotation interval; the introduction heading "Varnwick Keep - a world heritage fortress by the sound" with its body column left as honest empty space; the event list "What you can experience" with the five events in order, each row date left, title centre, placeholder image right, and the link "See the full calendar →"; the story sections "ENDURING WALLS" and "KINGS & QUEENS" as image-led placeholder panels with headings only; the donation line "HELP KEEP THE PRINCE'S STORY ALIVE — Donate 50 or more"; the visit section "GET MORE FROM YOUR VISIT" with "Get 10% off the ticket"; the opening-hours strip with its three lines in order; and the footer "Address — Varnwick, Northmere", "Buy tickets", and "Part of the Northmere Museum Trust". Build the calendar view under the same header: the enormous bright blue heading "Calendar", the "SHORTCUT TO" row with its three shortcuts, the date strip from 7 December to 7 January, the message "UNFORTUNATELY THERE ARE NO EVENTS THIS DAY." for 7 December, and the inert pager "Previous" and "Next"; "Calendar" and "See the full calendar →" switch to this view and the wordmark switches back. At small widths, move the navigation labels into the menu panel, narrow the arched frame, stack the introduction, event rows, hours, footer, and shortcuts, and keep every recorded timing identical. Under reduced motion, rest the hero on its first slide, show and hide the menu instantly, and make every colour and opacity change instant.

## Verify

- The hero fills the first screen at 1440 by 900 and at 390 by 844, showing the boxed wordmark "VARNWICK", the three navigation labels, "Open today 10:00 - 16:00", the gold "Buy tickets →" button, and the arched frame holding the winter market title, its dates, "1 of 3", and "Varnwick, Northmere".
- The hero rests on its first slide with no automatic rotation; any manual slide switch uses 1400 ms with cubic-bezier(0.55, 0.01, 0, 1), the frame column delayed 50 ms, and the background settling over 2000 ms.
- Opening the menu slides the panel in over 300 ms with the overlay fading over 200 ms on wide screens, the lists revealing over 200 ms after 100 ms, and the bottom band rising over 700 ms after 200 ms; closing reverses it with the 150 ms leave.
- Scrolling fades the sticky header layer over 100 ms after 200 ms and cross-fades the navigation colours over 300 ms and the wordmark colour over 150 ms; the ticket button cross-fades over 200 ms and the one link type dims to sixty percent opacity over 150 ms on hover.
- The introduction heading reads exactly as specified with its body column empty; the event list shows the five events in order with placeholder images and the "See the full calendar →" link.
- "ENDURING WALLS" and "KINGS & QUEENS" appear as image-led sections with headings only, followed by the donation line, "GET MORE FROM YOUR VISIT" with "Get 10% off the ticket", the three opening-hours lines, and the three footer items.
- The calendar view shows the enormous blue "Calendar", the "SHORTCUT TO" row with three shortcuts, the 7 December to 7 January date strip, the empty-day message for 7 December, and "Previous" and "Next"; the wordmark returns to the homepage.
- At 390 by 844 the navigation labels sit in the menu panel, the arched frame narrows inside the hero, sections stack in order, and every recorded timing matches the desktop values.
- No invented body copy, extra menu entries, ribbon text, accordion, shop, form, banner, consent prompt, working external link, or real media appears anywhere.
