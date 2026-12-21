---
title: Fairway Ember
sourceUrl: https://www.barenagolf.com/
siteType: Games & Sports
author: tole
tags: interactive-golf, dark-green, orange-accents, bar-restaurant, group-events
---

# Fairway Ember

## Role

You are a front-end developer building a one-page marketing site, plus a simple linked leaderboard view, for Fairway Ember, a fictional covered interactive-golf club with a bar and restaurant in the invented harbour town of Port Ellery. The page is a deep dark-green, after-dark clubhouse poster brought to the web: a bright orange announcement bar, a dark-green navigation bar, a full-screen hero panel standing in for a looping film of golf bays, drinks and friends, an orange ticket pill, three small feature markers, an introduction with three feature blocks, four audience cards, a restaurant section, four group-event cards, a practical-information list, a ticket panel, an eight-photo social grid, a come-and-play location section, a frequently-asked-questions section hidden behind a show button, and a footer with partner names and social links. Everything named on the page is invented for this build: the venue, the town, the address, the partners, the prices, the hours, the handle, and every line of copy. Add nothing beyond this specification: no shop, no membership checkout, no login, no chat widget, and no banner of any kind beyond the slim announcement bar described below.

## Goal

One self-contained page that feels like a warm, noisy, floodlit driving range at night: a deep green ground, cream lettering, bright orange calls to action, white cards, tall condensed capital headlines, clean sans-serif body copy, small spaced capitals for labels, pill-shaped buttons and generously rounded cards and image panels. Photography is represented throughout by labelled placeholder boxes in full colour fields. Motion is restrained and honest: a short opacity fade as sections arrive, the announcement bar and header settling over a measured interval on the small screen, the mobile menu cover and content easing in, the round scroll-to-top button appearing, the FAQ block expanding, and quiet measured colour transitions on buttons and footer links. Where no timing was recorded, elements rest in their final readable state. Nothing external is loaded, no audio plays, and no real brand, person, place, or product is referenced anywhere.

## Rules

- Use only the fictional venue name, town, address, partners, handle, prices, hours, and copy written in this prompt. Never substitute a real venue, city, ticketing company, sports brand, tracking company, or social network.
- Keep the palette to the seven measured colours in the palette section; do not add further hex values anywhere, including shadows, gradients, borders, and placeholder fills. Any other tone is described in words only and mixed from the measured colours at partial opacity, or carried by label text alone.
- Motion must follow the measured values in the motion table. Rendered-capture timings take priority, then measured stylesheet values, then script literals. Where a duration is marked not recorded, keep that element in its final readable state or change state plainly with no invented timing. In particular, never invent a timing for the hero film loop, a ticket purchase, a map, or a leaderboard refresh.
- Respect reduced-motion preferences: when reduced motion is requested, every transition and fade in the motion table is removed and all content rests fully visible, including the FAQ block in its expanded state and the scroll-to-top button as a plain static circle.
- All links point to in-page anchors or to addresses ending in .example. The booking address is bookings@fairway-ember.example and the general address is hello@fairway-ember.example. Ticket, learn-more, itinerary, group-reservation, and social links are inert labelled controls; they open nothing external.
- Placeholder panels carry a short label naming what belongs there, for example "Placeholder: friends laughing in a covered hitting bay at night".
- No consent or cookie banner, popup, floating consent icon, or settings prompt appears anywhere on the page, in any language. The only bar at the top is the orange announcement bar carrying the closure notice.
- There is no form anywhere on the page: no booking form, no newsletter input, no search field. Booking is described in words and pointed at the .example address.
- The hero film is a still labelled placeholder panel. It does not play, autoplay, loop visibly, or show controls, and no sound ever starts.

# Replica Specification

## §1 Palette and type

Measured colours, and only these seven hex values:

- Deep fairway green #022f2a: the page ground, the navigation bar, the hero surround, and the leaderboard view's ground.
- Warm cream #e9dfd3: the main text colour on the green ground, headings, labels, and quiet panel fields.
- Ember orange #f95e2c: the announcement bar, the ticket pills, the group-reservations button, and other primary calls to action.
- Moss green #1f503f: secondary panels, card fields that sit one step lighter than the ground, and placeholder fills.
- White #ffffff: card and panel surfaces that lift off the green, and text on the orange pills where contrast needs it.
- Marigold #ffa639: small warm accents — feature icons, price flashes, challenge badges on the leaderboard view, and sticker-like highlights.
- Pale sand #eed19c: soft highlight fields behind the practical-information icons, the FAQ group titles, and gentle placeholder tones.

Any other tone the design suggests — a near-black shadow green, a muted sage, a photographic sky — is not carried by a measured hex value in this list: mix it from the colours above at partial opacity or describe it in placeholder label text. Never introduce an eighth hex value. Shadows are soft and dark, made from deep fairway green at partial opacity; there are no hard offset sticker shadows here. Corners are generously rounded on cards and image panels, buttons are fully rounded pills, and the scroll-to-top control is a circle.

Typography by character only, never by name. Headlines use a tall, condensed, capitalised display sans with tight leading, set large enough to read as signage: the hero headline spans two or three lines, and section headings are single emphatic lines. Body copy is a clean, neutral sans-serif at a comfortable reading size with relaxed line height. Navigation links, eyebrow labels, card category names, and button labels are small spaced capitals in the same clean sans, bold enough to hold against the green. Prices and hours may use the display face at modest sizes so they read as clubhouse signage. Nothing is set in a serif face, and no handwritten face appears anywhere.

## Announcement bar

A slim, fixed orange bar runs across the very top of the page, above the header, carrying one short centred line of invented copy in small bold capitals: "Closed for the harbour lights festival on 24 and 25 December, and again on 31 December and 1 January — see you under the floodlights." The bar is ember orange with white or deep-green lettering, whichever reads better, and it stays put while the page scrolls beneath it. It carries no close button, no countdown, and no link. On the captured mobile size the bar and the header below it were rendered settling their top position over 300 ms with the default ease as the page loaded and scrolled; apply that measured settling to both elements together, and remove it under reduced motion. No other announcement motion was recorded, so the text itself never slides, fades, or rotates.

## Header

Directly under the announcement bar sits a dark-green navigation bar on the deep fairway green ground. On the left is the wordmark "Fairway Ember" in the tall condensed capital face, cream coloured, with a small marigold flag-and-ember mark drawn with simple shapes or a labelled placeholder disc. To the right, six navigation links in small spaced capitals, in this order: "Tickets", "Groups", "Restaurant", "Experience", "FAQ", and "Leaderboard". The first five are in-page anchors to their sections; "Leaderboard" points to the leaderboard view described later. A small language selector reading "EN / FR" sits at the far right as inert text — it switches nothing. Hovering the navigation links produced no dramatic change in observation, so keep them visually still on hover; do not invent an underline sweep, lift, or colour swap for the header links. At the captured desktop size the header rests in place under the announcement bar; at the captured mobile size the links collapse behind an icon-only menu button at the top right, and opening it brings in a cover layer and a content panel, each rendered easing in over 200 ms linear. The opened menu holds the same six links stacked, plus the language selector, on the deep green ground. No other menu behaviour was recorded.

## Hero

The hero fills the first screen. Behind everything is a full-bleed labelled placeholder panel — "Placeholder: looping film of covered hitting bays, shared plates, and friends celebrating a long drive" — rendered as a still, dark, photographic-feeling field mixed from deep fairway green and moss green at partial opacity, with a soft dark gradient described in words so the cream lettering stays readable. The panel does not play and shows no controls. Over it, left-aligned or centred with generous margins, sits a small spaced-capital city label, "Port Ellery · Harbour Quarter", then the headline in the tall condensed capital face across two lines: "Interactive golf and late, loud evenings". Beneath it, a supporting line in the clean sans: "A new way to play, eat, and go out — no handicap, no dress code, and no checking the weather, because every bay is covered and heated." Below that, a solid ember-orange pill button with white spaced-capital lettering reading "Tickets", inert. Under the button, a small quiet line of invented partner credit, "Booking handled by Lantern Ticket Co.", set small in cream at partial opacity, as text rather than a logo. Along the bottom of the hero, three feature markers in a row, each a small marigold icon drawn with shapes or a labelled placeholder disc above a short cream label: "Covered, heated lounges", "For the whole family", and "Bar and restaurant". No entrance animation timing was recorded for the hero, so every hero element rests in its final position on load; the film loop's duration is not recorded and the placeholder never moves.

## Introduction

The introduction opens on the deep green ground with the page's main heading in the tall condensed capitals: "Port Ellery's premium playground". Two short paragraphs of invented copy follow in cream: the first explains that in the Harbour Quarter, Fairway Ember brings together interactive golf, a bar, a restaurant, and weekend DJ sets in one covered, heated, festive room; the second invites visitors from brunch through to late evening to play with friends, family, or colleagues, name-checking after-work drinks, team building, and made-to-measure company nights. Below the paragraphs, three feature blocks sit in a row on wide screens, each with a small marigold eyebrow label, a condensed capital title, and two or three lines of invented description. The three blocks, in order, are: "Golf, reinvented", about unlimited connected balls, giant interactive targets, and real-time challenges turning every shot into a game that stays simple and playful; "Social play, kept warm", about settling into a hitting bay, ordering food and drink straight to the space, and challenging friends while the covered, heated bays keep play going all year, rain or cold; and "The after-golf", about the bar-restaurant carrying the evening on with shared plates and cocktails, so people come to play and stay for the atmosphere. As each block scrolls into view it may fade its opacity in over the rendered 200 ms linear fade recorded for arriving page elements; nothing slides, scales, or staggers beyond that plain fade.

## Who comes to Fairway Ember

A section heading in condensed capitals asks "Who comes to Fairway Ember?" with a short cream subline noting that friends, family, colleagues, and solo players each do it their own way, warm all year round. Four audience cards follow in a grid, each a rounded panel with a labelled placeholder photograph at the top, a spaced-capital category name, and a short invented description. The four cards, in order, are: "Families", an outing for young and old where no level is required, everyone plays at their own pace, and the interactive targets turn every shot into a game; "Golfers", keeping the swing in shape all winter with unlimited balls and shots tracked in real time, with a solo bay from 9 credits, open all day; "Companies", team building, seminars, and after-work drinks with challenges between bays, service in the space, a dedicated meeting room, or a quick lunchtime game to bring the team together; and "Brunch and golf", Sundays that start with brunch in the restaurant and roll into a game with friends or family, open 11:00 to 17:30, with table and bay booked for the whole day. Card photographs are placeholder boxes labelled with their scenes. No card hover timing was recorded, so cards rest still under the pointer; their arrival uses only the plain 200 ms linear opacity fade.

## Restaurant

The restaurant section pairs text with a large rounded placeholder photograph labelled "Placeholder: the restaurant at dusk, long shared tables and the rooftop terrace beyond". The heading reads "The Fairway Ember restaurant" in condensed capitals. A paragraph of invented copy describes it as a premium alternative to a classic bar or restaurant: quality cooking, festive hospitality, and an immersive room where visitors may come to play, or simply for a drink, a shared meal, or the atmosphere. It mentions a rooftop terrace, an independent seminar room, and flexible spaces for after-work drinks, seminars, and private events in the Harbour Quarter, and fresh, generous, friendly cooking from an experienced team. One quiet learn-more link in spaced capitals, "Find out more", sits under the paragraph as an inert control carrying the measured button colour transition of 300 ms ease on background and colour; keep any hover change to a gentle deepening, and remove the transition under reduced motion.

## Groups and private events

The groups section opens with the heading "Groups and private events" and a short invented introduction: birthdays, team building, stag and hen parties, or a night out with friends — the venue turns every event into an experience to share. Four cards follow in a grid, each with a labelled placeholder photograph, a condensed capital title, a short invented description, and an inert "Find out more" link. The four cards, in order, are: "Team building", challenges between bays that get a whole department swinging, laughing, and keeping score; "Large groups", the full room or a long run of bays for the biggest celebrations, with service that never makes anyone queue; "Birthday parties", a bay, a table, and a cake-friendly crew who keep the games and the plates coming; and "Stag and hen parties", friendly rivalry, shared platters, and a leaderboard nobody is allowed to take too seriously. Beneath the grid, a wide ember-orange pill button reads "Group reservations" with a small note that it is for groups of more than fifteen people; the button is inert and carries the same measured 300 ms ease background-and-colour transition as the other buttons.

## Practical information

A section headed "Practical information" lists six items in a two- or three-column grid on wide screens, each with a small icon on a pale sand disc, a spaced-capital label, and invented details in cream. The six items are: "Opening hours" — Monday to Wednesday 11:00–23:00 with the last session at 22:00, Thursday and Friday 11:00–23:30 with the last session at 22:30, Saturday 14:00–23:30 with the last session at 22:30, and Sunday 11:00–17:30 with the last session at 16:30; "Address" — 14 Lantern Quay, Harbour Quarter, Port Ellery; "Getting here" — free parking on site with 140 places and electric charging points; "Accessibility" — the experience is on the ground floor and is not recommended for pregnant visitors or anyone with back problems; "Contact" — bookings@fairway-ember.example or 555-0142 for any question about a visit; and "Changes and refunds" — for changes, refunds, or a lost ticket, contact the Lantern Ticket Co. help desk through the booking address. Weekend DJ sets from 18:00 to 23:00, Thursday to Saturday, may be noted inside the opening-hours item. The list is static text; no item expands, and no timing was recorded for it beyond the plain arrival fade.

## Tickets

A ticket section shows a wide rounded placeholder photograph — "Placeholder: a group mid-celebration as a ball finds the giant target" — with a single ember-orange pill button centred over or beneath it reading "Tickets". A short line of invented copy above the button invites visitors to pick a bay, bring their people, and let the targets keep score. The button is inert, opens no booking flow, and carries the measured 300 ms ease background-and-colour transition. No prices, date picker, or session grid appears here; pricing lives only in the audience cards and practical information as invented figures.

## Photo grid

A section headed "Much more than golf, in pictures" shows the invented social handle "@fairwayember" in spaced capitals and a grid of eight square placeholder photographs, four across on wide screens and two across on the small screen. Each box is labelled with its scene: a first swing, a shared platter, the rooftop at golden hour, a birthday bay, a leaderboard celebration, brunch plates, a DJ set, and friends under the floodlights. The grid is a still gallery: no carousel, no lightbox, no autoplay, and no link out to any real network. Tiles arrive with the plain 200 ms linear opacity fade and otherwise rest still.

## Come and play

The location section is headed "Come and play in the Harbour Quarter" and repeats the invented address, 14 Lantern Quay, Harbour Quarter, Port Ellery, beside an inert itinerary link labelled "Get directions". The map area is a static rounded panel, not an embedded map: a labelled placeholder reading "Placeholder: street map of the Harbour Quarter with a marigold pin on Lantern Quay", drawn as a quiet moss-green field with a simple pin shape. No map tiles load, nothing pans or zooms, and no timing was recorded for this section beyond the arrival fade.

## FAQ

The FAQ section is headed "Frequently asked questions" with a short subline inviting visitors to find their answer here. A pill button labelled "Show the FAQ" sits under the subline; activating it expands the FAQ content from zero height and zero opacity to full height and full opacity over the measured 300 ms ease-in-out, and activating it again collapses it the same way. Inside, questions are grouped under four pale-sand group titles — "The experience", "Tickets", "Access and conditions", and "Age and safety" — with twenty-two questions in total across the groups. Each question is a native disclosure element: the question in bold cream, the answer in regular cream beneath it when opened, opening and closing plainly with no invented height or fade timing. Write all twenty-two questions and short answers in invented words, covering at least: how long a game lasts (about thirty minutes solo, twenty to thirty minutes per player in a group); whether food and drink are available on site (two bars and the restaurant, with service directly in the bays); whether a ticket can be changed or refunded (contact the help desk); how to book for a group (group bookings are offered, and groups over fifteen use the group-reservations route); what time to arrive (five to ten minutes before the session, and late play time cannot be extended); whether photos are allowed (yes, encouraged, with regular photo contests); what age is required (minimum five years, children accompanied); and whether there are restrictions (not recommended for pregnant visitors or people with back problems). Fill the remaining questions with invented practicalities in the same spirit — what to wear, whether clubs are provided, how scoring works, what happens in bad weather, parking, gift cards, and the like. Under reduced motion the FAQ content rests expanded and the toggle changes state plainly.

## Leaderboard view

The linked leaderboard view shares the announcement bar, header, and footer with the homepage. Its body is a deep-green scoreboard panel headed "This month's challenges" in condensed capitals, holding three live monthly challenge cards — "Precision", "Distance", and "First ball" — each with a marigold badge, a short invented description, an invented closing date at the end of the month, and a short ranked list of invented player handles with invented scores. Below them, a collapsed-looking section titled "Finished challenges" lists five past challenges by invented name and month, rendered as plain rows that do not expand. The scoreboard is static content in this build: no live feed, no refresh, no spinner, and no timing was recorded for it. Player handles are clearly invented, such as "quaywalker", "embernine", and "sundaydriver".

## Footer

The footer sits on the deep green ground under a thin cream rule at partial opacity. A row of four invented partner names appears as quiet spaced-capital text rather than logos: "Lantern Ticket Co.", "Harbour Secret", "Northlight Tracking", and "Fairway Athletics". Social links labelled "Photo feed", "Video channel", and "Community page" point to .example addresses. A user-assistance line invites visitors with questions to write to hello@fairway-ember.example. A small-print line carries an invented copyright notice for the fictional venue and its fictional booking partner, with an inert "Privacy policy" link beside it. Footer links carry the measured colour transition of 300 ms ease; keep hover changes to a gentle brightening toward marigold, and remove the transition under reduced motion. No consent banner, floating consent icon, or settings popup is built, whatever the footer contains.

## Scroll-to-top button

Once the page is scrolled, a circular ember-orange button with a cream upward arrow appears at the lower right. In rendered capture its appearance ran as a short scripted animation of 150 ms linear, filling forwards, at both captured sizes; use exactly that for its entrance, and let it rest fully visible afterwards. Activating it returns to the top plainly; no scroll duration was recorded, so invent none. Under reduced motion it is simply present as a static circle whenever the page is scrolled.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Delay | Easing | Keyframes / notes | Status |
|---|---|---|---|---|---|---|---|
| Scroll into view | Section blocks, cards, photo tiles, and other arriving page elements | Opacity fades in to fully visible | 200 ms | 0 ms | linear | Rendered repeatedly at both captured sizes on plain wrapper elements; nothing translates or scales | Rendered |
| Load and scroll, mobile size | Announcement bar and header | Top position settles as the bar and header take their places | 300 ms | 0 ms | ease | Rendered on the announcement bar and header elements at the mobile size | Rendered |
| Click, mobile size | Mobile menu cover and content panel | Cover and panel ease in as the menu opens | 200 ms | 0 ms | linear | Rendered on both menu layers, filling forwards | Rendered |
| Scroll | Scroll-to-top button | Button appears at the lower right | 150 ms | 0 ms | linear | Rendered at both captured sizes, filling forwards; supersedes any stylesheet guess | Rendered |
| Click | FAQ content block | Expands from zero height and zero opacity to full height and full opacity, and collapses back | 300 ms | not recorded | ease-in-out | Measured stylesheet transition on the FAQ content element | Measured |
| Hover | Pill buttons and learn-more links | Background and colour deepen gently | 300 ms | 0 ms | ease | Measured stylesheet transition; keep the visible change subtle | Measured |
| Hover | Footer links and social icons | Colour brightens gently | 300 ms | 0 ms | ease | Measured stylesheet transition on footer link rules | Measured |
| Click | Individual FAQ questions | Answer opens and closes | not recorded | not recorded | not recorded | Native disclosure behaviour; change state plainly | Not recorded |
| Load, continuous | Hero film placeholder | Rests as a still labelled panel; nothing plays | not recorded | not recorded | not recorded | A looping film exists on the reference page; its loop duration was not recorded | Not built as film |
| Hover | Header navigation links | No dramatic change | not recorded | not recorded | not recorded | Hovered in observation with no obvious change | Observed still |
| Load | Leaderboard scoreboard | Rests as static content | not recorded | not recorded | not recorded | No live feed or refresh timing recorded | Not recorded |

Inspection-only values that must not be built: a one-second linear infinite spin belonging to a loading spinner that never appears on the page, skeleton-loading shimmers, carousel pagination fades, dropdown and tab transitions from components this page does not use, and a cluster of small transitions on booking-widget form controls that are not part of this build. Do not add a spinner, skeleton, carousel, dropdown, or tab set, and do not borrow those values for any element above.

## Responsive

Only two viewport sizes were captured for this specification: a desktop size of 1440 by 900 and a mobile size of 390 by 844. Claim nothing beyond those two. At the desktop size the layout is as described: full-screen hero with three feature markers in a row, three feature blocks side by side, four audience cards and four group cards in grids, practical information in columns, and the photo grid four across. At the mobile size, stack every multi-column region into a single column, keep the announcement bar and header with the icon-only menu button at the top right whose cover and content ease in over 200 ms linear, let the hero headline and ticket pill sit above the three feature markers stacked or wrapped, run the photo grid two across, and keep tap targets comfortably large. The announcement bar and header settle their top position over 300 ms ease at the mobile size. No intermediate breakpoints or tablet layout were verified, so do not present any as observed; simple fluid stacking between the two captured sizes is a build convenience, not a claim.

## What does not exist

- No consent or cookie banner, popup, or floating consent icon, in any language.
- No booking flow, checkout, date picker, session grid, account area, or login.
- No form of any kind: no newsletter input, no search field, no contact form.
- No embedded map, live leaderboard feed, spinner, skeleton loader, carousel, dropdown menu, or tab set.
- No autoplaying film, audio, intro sequence, countdown timer, or scroll-jacking; the hero is a still labelled panel.
- No real brand names, venue names, city names, partner names, handles, prices, or copy from any existing business; everything is fictional and written for this build.
- No chat widget, award badge, exit-intent prompt, or age gate.

## Build

Build one self-contained page plus the simple leaderboard view, with no external requests: no web fonts, no image files, no scripts loaded from elsewhere, and no network calls of any kind. Use generic font stacks chosen by character — a tall condensed capital sans for headlines and signage, a clean neutral sans for body and spaced-capital labels. Draw feature icons, the flag-and-ember mark, the map pin, and the scroll-to-top arrow with inline shapes or labelled placeholder discs. Every photograph and the hero film are labelled placeholder boxes using only the seven measured colours at full or partial opacity. The arrival fade, the bar-and-header settling, the mobile menu easing, the scroll-to-top appearance, the FAQ expansion, and the button and footer colour transitions use exactly the durations in the motion table; everything marked not recorded changes state plainly or rests still. Links point only to in-page anchors or .example addresses. The page must remain fully readable with motion disabled and with every placeholder unfilled.

## Verify

- Check that the only hex values anywhere in the build are the seven listed in the palette section.
- Check that arriving elements fade opacity over exactly 200 ms linear, the announcement bar and header settle over 300 ms ease at the mobile size, the mobile menu layers ease in over 200 ms linear, and the scroll-to-top button appears over 150 ms linear.
- Check that the FAQ block expands and collapses over 300 ms ease-in-out, buttons and footer links transition colour over 300 ms ease, and no other invented durations appear anywhere.
- Check that no banner, popup, form, film, audio, map embed, spinner, or chat widget exists in the build.
- Check that every name, place, partner, handle, price, hour, and line of copy is the fictional one written in this prompt, and that the only email addresses end in .example.
- Check the layout at 1440 by 900 and at 390 by 844, and make no claim about any other size.
- Check that all placeholder boxes carry descriptive labels and that the page reads coherently with placeholders unfilled.
