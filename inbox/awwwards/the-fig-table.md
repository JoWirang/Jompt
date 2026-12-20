---
title: The Fig Table
sourceUrl: https://club54.framer.website/
siteType: Food & Drink
author: tole
tags: cafe, restaurant, menu, minimal, breakfast
---

# The Fig Table

## Role

You are a front-end developer building the single-page website of The Fig Table, a cosy neighbourhood café and restaurant built around slow breakfasts, plates made for sharing, and wood-fired flatbreads. The page is one calm scroll: a split hero with a tall food photograph panel on the left and a white panel on the right carrying the café name in large thin lower-case type, a three-word subline, the opening hours, and three numbered links into the page; then a centred mission statement with small food photographs scattered around the text, one of them overlapping the words; then a dark menu section holding a white menu card with five category tabs, a list of breakfast dishes with prices, and small thumbnail panels beside the card; then a continuously looping row of short guest testimonials; then a centred invitation to reserve a table with one very large black circular button; and finally a dark footer with hours, contact lines, and a small credit line. Every photograph is a labelled placeholder panel in a flat measured colour or a tone described in words; no real photography, video, or audio is loaded anywhere.

## Goal

The site should feel quiet, warm, and unhurried: white grounds, black text, pale grey secondary lines, one deep dark-green band behind the menu and again in the footer, and warm orange, salmon, and toasted-brown tones inside the placeholder food panels. Type is a thin, light sans-serif throughout — very large and lower-case for the café name, medium for the mission sentence and section lines, and small and plain for labels, hours, menu items, and prices. Nothing on the page shouts; the only strong shapes are the tall hero photograph panel, the white menu card floating on the dark band, and the oversized black circle of the reservation button. Motion is gentle and mostly a matter of arrival: the hero content fades and slides into place on load, the scattered mission photographs drift at different speeds as the page scrolls, and the testimonial cards loop sideways without stopping. Exact timings are given only where they were recorded, in the motion table; where a timing is not recorded, keep the element settled rather than inventing a number.

## Rules

- Use only the fictional café, dishes, prices, hours, testimonials, and contact details in this prompt. Invent no further dishes, prices, people, dates, or addresses.
- Keep the palette to the seven measured hex values below. Add no further hex anywhere, including shadows, gradients, borders, and placeholder fills; every other colour is black, white, the dark green described in words, or one of the seven at partial opacity.
- Motion must follow the motion table exactly. Where a duration is not recorded, keep the element settled or change it instantly, and never invent a timing to make a section feel livelier. The single disclosed exception is the testimonial loop, which uses a stand-in duration stated in the motion table notes.
- The three numbered hero links scroll to sections on the same page. There are no separate about, menu, or contact pages.
- Only the breakfast tab carries a dish list. The other four menu tabs are present as labels and are inert; invent no dishes for them and build no tab-switching behaviour.
- The large circular reservation button is inert. It opens no form, submits nothing, and shows no hover change.
- Every photograph area is a labelled placeholder panel. Load no real image, logo file, icon font, video, or media file.
- The only contact address allowed is the placeholder address given in the footer section, on an `.example` domain.
- No cookie, consent, privacy, or age prompt of any kind appears, at any width.

# Replica Specification

## §1 Palette and type

Seven measured colours, and no others:

- `#cf7231` — warm burnt orange. The strongest tone inside the food placeholder panels, suggesting roasted and baked dishes.
- `#f8dda3` — pale cream. Light placeholder fills and soft highlights beside the orange panels.
- `#91260e` — deep brick red. A darker warm accent inside one or two placeholder panels; never a full section.
- `#471205` — very dark brown. The darkest placeholder tone, for shadowed corners of the food panels.
- `#240700` — near-black brown. Used sparingly where a placeholder panel needs an almost-black depth.
- `#d6d6d6` — pale grey. Hairlines, quiet panel grounds, and thumbnail placeholders beside the menu card.
- `#f3f3f3` — off-white grey. The lightest panel ground and the fill behind testimonial cards if a fill is needed.

Black and white may be used plainly — white for the page ground, the hero's right panel, and the menu card; black for the main text and the circular reservation button. The menu section and the footer sit on a deep dark green, the colour of a dark marble café table; that green is described in words only and mixed without adding any hex. Pale grey secondary text may be black at partial opacity. Add no further hex for any of these.

Type has one character with three registers: a thin, light, plain sans-serif throughout. The café name in the hero uses it very large, light, and lower-case, with generous space around it. The mission sentence, the reservation line, and the menu tab labels use it at a medium size with comfortable line-height. The numbered links, opening hours, dish names, prices, testimonial lines, and footer lines use it small and plain, with the numbers and hours set quietly so they read as metadata rather than headlines. No proprietary font name is specified; choose a freely available face with that thin, even character and use its light and regular weights only. Nothing is set in a serif, a script, or a display face anywhere on the page.

## Hero

The hero fills the first screen and is split into two panels. The left panel, about forty percent of the width and the full height of the hero, is a placeholder panel standing for a tall food photograph in warm orange-salmon tones, captioned "Photograph: a shared breakfast table seen from above, warm and crowded". The right panel is white and holds, with generous white space: the headline "the fig table" in very large thin lower-case type; directly beneath it the subline "breakfast sharing flatbreads", also lower-case and much smaller; the opening hours as two quiet lines, "Mon–Fri 7:30AM–9:30PM" and "Sat–Sun 9:00AM–9:30PM"; and three numbered links stacked in order, "01 about us", "02 menu", and "03 contact", each scrolling to its section on the same page. On first load the hero begins mostly blank white and its content fades and slides into place; the timing of that arrival is given in the motion table, and with scripting disabled the hero is simply present in its final state. No navigation bar, logo, search, or booking button belongs in the hero; the numbered links are its only controls, and no hover change is specified for them beyond the ordinary cursor.

## About us — mission

Below the hero sits a centred mission section on white. At its centre, in medium thin type across a few lines, is the sentence: "Our mission is to make more than a meal — we set a table where mornings slow down, plates travel around, and nobody is in a hurry to leave." Around the sentence, small placeholder photograph panels are scattered at different heights and offsets, as if prints had been laid loosely around the words; caption them, in order, "Photograph: a flatbread blistering in a wood-fired oven", "Photograph: coffee poured over a marble counter", "Photograph: hands passing a shared plate", and "Photograph: figs and cream on a small dish". One panel — the flatbread — overlaps the edge of the mission text slightly, and that overlap is deliberate: keep it in the settled layout. As the page scrolls, the scattered panels drift at different speeds so they pass the text at different rates; the timing character of that drift is recorded in the motion table, and no panel ever covers the sentence so far that it cannot be read. No button, link, statistic, or further paragraph belongs to this section.

## Menu

The menu section sits on the deep dark-green band described in the palette. At its centre is a white menu card with softly squared corners and generous padding. Across the top of the card are five tab labels in a row, in this order: "Breakfast", "Sharing", "Flatbreads", "Drinks", and "Ice Cream". "Breakfast" is the active tab. Beneath the tabs, the breakfast list stands in a single quiet column, each line giving a dish name on the left and its price as a plain number on the right, in this order: "Spiced tomato eggs — 16", "Smashed avocado on sourdough — 14", "Brown-butter croissant — 6", "Croissant with ham and aged cheese — 9", "Croissant with cured trout — 10", "Buttermilk pancakes — 14", "Thin crêpes with lemon — 10", and "Warm croissant and fig jam — 5". Prices carry no currency symbol and no decimal places. The other four tabs are labels only: they are inert, they switch nothing, and no dishes are listed under them. Beside the white card, on the dark band, stand two or three small thumbnail placeholder panels in pale grey and warm tones, captioned "Photograph: a croissant on a small plate" and "Photograph: a bowl of tomato eggs"; they are static, open nothing, and carry no captions beyond those placeholder labels. No dietary icons, descriptions, allergen notes, or ordering controls appear anywhere in the section.

## Testimonials

Below the menu, back on white, a single row of testimonial cards drifts sideways in a continuous loop, the sequence of cards duplicated so the loop never shows a seam or a gap. Each card is plain: one short line of guest praise in medium thin type on a white or off-white ground, with no portrait, name, star rating, or logo. The five lines, in order, are: "We come here every weekend…", "The perfect place for a lazy Saturday breakfast…", "Simply wonderful!", "Best croissants on our side of town!", and "The tomato eggs were unforgettable…". The row moves at a steady, unhurried pace and does not pause, reverse, or respond to dragging; its loop duration is the disclosed stand-in given in the motion table notes, because the original pace was observed but never measured. No heading, button, or link belongs to this section.

## Contact — reserve a table

The contact section is centred on white with generous space above and below. One line of medium thin type reads: "Reserve your table and let us take care of the rest." Beneath it sits the section's only control: a very large black circle, several times wider than the line of text is tall, with the words "Reserve a table" set in white at its centre. The circle is a real, focusable button, but it is inert: it opens no form, submits no booking, and leads nowhere, because no booking behaviour was ever verified. Hovering it changes nothing — no colour shift, no growth, no shadow — and it renders exactly the same at rest, on hover, and on focus apart from a visible focus outline for keyboard users. No form fields, date picker, phone prompt, or map appear in this section.

## Footer

The footer sits on the same deep dark-green band as the menu, with white and pale grey text. It carries, in a quiet stacked arrangement: an hours line, "Tuesday: 7:30AM – 9:30PM"; the contact address "hello@thefigtable.example"; the phone line "+1 (555) 010-2846"; the street line "12 Fig Lane, Alderwick"; the copyright line "© 2026 The Fig Table. All rights reserved."; and a small credit line, "Designed & built with care". Nothing in the footer is a working link, nothing animates, and no newsletter form, social icons, map, or back-to-top control appears. The footer closes the page; there is no further section beneath it.

## §8A Motion Table

| Animation | Trigger | Element | Effect | Duration | Delay | Easing | Keyframes |
|---|---|---|---|---|---|---|---|
| Hero content arrival | Load | Hero headline, subline, hours, and numbered links, in staggered groups | Each group fades from transparent to opaque; some groups also settle downward into place from about 32 to 64 pixels above their final position, over a mostly blank white hero | 500 ms per group | 800 ms for the first group, 1,200 ms for the main group, 1,600 ms for the last group | cubic-bezier(0.44, 0, 0.56, 1) | Opacity, and translateY on the settling groups |
| Slow hero layer | Load | Hero link area layer | A long linear layer recorded running alongside the hero arrival; its visible effect was not isolated, so it is recorded only and not built as separate motion | 10,000 ms | 0 ms | linear | Not isolated |
| Mission photograph drift | Scroll | Scattered mission placeholder panels | Panels move at different speeds as the page scrolls; the flatbread panel overlaps the mission text. No scroll-linked timing was isolated, so build the drift as a gentle scroll-linked offset with no claimed duration, or keep the panels settled if scripting is unavailable | not recorded | not recorded | not recorded | not recorded |
| Testimonial loop | Continuous | Testimonial card row | Cards drift sideways in a seamless duplicated loop; no loop timing was isolated in rendered observation | not recorded | not recorded | not recorded | not recorded |
| Paired container cross-fade | Scroll / ambient | Two paired content containers | The pair cross-fades, one fading out as the other fades in, with a slight scale on one container; which section owns the pair was not isolated, so it is recorded only and not built as separate motion | 800 ms | 0 ms | Sampled linear() ease-out curve | Opacity, slight scale |
| Paired hover fade | Hover | Two paired elements, identity not isolated | The pair fades between partial and fuller opacity on hover at desktop width; because the elements could not be isolated, this is recorded only and no hover fade is assigned to any named control | 400 ms | 0 ms | Sampled linear() ease-out curve | Opacity |
| Menu tab switching | Click | Menu tabs: Breakfast, Sharing, Flatbreads, Drinks, Ice Cream | Never verified; the four non-breakfast tabs are inert and switch nothing | not recorded | not recorded | not recorded | not recorded |
| Reservation button hover | Hover | Large black circular "Reserve a table" button | No visible colour or shape change | not recorded | not recorded | not recorded | not recorded |
| Numbered link scroll | Click | Hero links "01 about us", "02 menu", "03 contact" | Scrolls within the page to the named section; the scroll's own duration was not recorded, so use the browser's native smooth scrolling and claim no number | not recorded | not recorded | not recorded | not recorded |

Notes on the table: the built timings come from rendered observation at desktop and phone widths, where the hero arrival held identically at both — 500 ms fades in staggered groups delayed 800 ms, 1,200 ms, and 1,600 ms with cubic-bezier(0.44, 0, 0.56, 1) easing, some groups settling down from about 32 to 64 pixels above their final position. The 800 ms paired cross-fade and the 400 ms paired hover fade were recorded at desktop width only and their owning elements could not be isolated, so both are recorded honestly and deliberately not built; likewise the 10,000 ms hero layer is recorded and not built. The testimonial row is the one continuous movement on the page; because its pace was observed but never measured, build it with a disclosed stand-in duration of 30 seconds per full loop of the duplicated sequence, linear and endless — that figure is a stand-in chosen for calm, not a recorded value, and no other element may borrow it. Under a reduced-motion preference the testimonial row stands still with all five cards readable, the hero is present at once, and the mission panels sit in their settled positions.

## Responsive

Two widths were exercised in rendered observation, a desktop width of 1,440 by 900 and a phone width of 390 by 844, and the hero arrival timings held identically at both; the paired 800 ms cross-fade and 400 ms hover fade were recorded at desktop width only. No exact breakpoint values are claimed, so choose breakpoints that achieve the following layouts and keep the hero timings the same across widths. On a wide screen, the hero keeps its split: the tall food panel holds the left forty percent at full hero height while the white right panel carries the name, subline, hours, and numbered links; the mission sentence stays centred with its scattered panels around it and the flatbread panel overlapping its edge; the white menu card sits centred on the dark band with thumbnail panels beside it; the testimonial row runs edge to edge; the reservation circle stays large and centred; and the footer lines stack quietly on the dark band. On a narrow, phone-width screen, the hero stacks: the food panel becomes a shorter band across the top and the white panel follows beneath it with the name, subline, hours, and numbered links still in that order and still fully readable; the mission panels shrink and gather closer to the sentence without covering it, keeping only a slight overlap from the flatbread panel; the menu card takes nearly the full width, its five tab labels wrap or shrink to fit on one or two lines, the dish-and-price lines keep their left-right pairing, and the thumbnail panels move below the card or drop away; the testimonial row keeps looping at the same pace with narrower cards; the reservation circle shrinks proportionally but remains unmistakably a large black circle with its label centred; and the footer lines stack and scale down whole. No banner, prompt, or overlay appears at any width, and nothing gains further animation on the narrow screen.

## What does not exist

- No cookie, consent, privacy, or age banner or prompt, at any width.
- No separate about, menu, or contact page; the numbered hero links only scroll within the one page.
- No dish lists under the Sharing, Flatbreads, Drinks, or Ice Cream tabs, and no tab-switching behaviour; those tabs are inert labels.
- No booking form, submission, confirmation, or destination behind "Reserve a table"; the circular button is inert and shows no hover change.
- No navigation bar, logo file, search, account area, shop, or online ordering anywhere.
- No newsletter signup, map, social icons, or back-to-top control in the footer.
- No portraits, names, star ratings, or logos with the testimonials.
- No video, audio, autoplay media, ticker, or marquee other than the testimonial loop itself.
- No invented dishes, prices, hours, testimonials, or contact details beyond those specified.
- No real photography, logo files, or icon fonts; every image area is a labelled placeholder panel.
- No contact details beyond the single `.example` placeholder address, the fictional phone line, and the fictional street line.
- No colours beyond the seven measured hex values, black, white, the dark green described in words, and tones mixed from those at partial opacity.

## Build

Build one self-contained page with plain scripting and no page reload: the split hero, the centred mission section, the dark menu section with its white card, the looping testimonial row, the centred reservation section, and the dark footer, in that order. Placeholder panels are flat fills in the measured colours or in tones described in words, each with a centred caption naming the photograph it stands for, and they never load real media. Implement the recorded motion exactly as tabled: hero groups fade in over 500 ms with cubic-bezier(0.44, 0, 0.56, 1) easing after delays of 800 ms, 1,200 ms, and 1,600 ms, the settling groups starting about 32 to 64 pixels above their final position; the mission panels drift gently against the scroll with no claimed duration; and nothing else animates — the recorded 10,000 ms hero layer, 800 ms paired cross-fade, and 400 ms paired hover fade are not built, because their visible effects or owning elements were not isolated. The testimonial row loops its duplicated sequence over the disclosed 30-second stand-in, linear and endless, and pauses for no one. Elements start transparent or offset only when scripting is active, so with scripting disabled everything is simply visible in its final state; under a reduced-motion preference every movement becomes instant, the testimonial row stands still, and all content is present at once. The three numbered links are real anchors to their sections using native smooth scrolling with no claimed duration; the four inert menu tabs and the circular reservation button are real, focusable elements with a visible focus state that simply do nothing when activated. Use semantic landmarks, one top-level heading, alt-style captions for placeholders, and keep the seven measured hex values as the only hex in the stylesheet.

## Verify

- The page opens on the split hero: the tall warm food placeholder panel on the left, and on the white right panel the headline "the fig table", the subline "breakfast sharing flatbreads", the two hours lines, and the links "01 about us", "02 menu", and "03 contact" in order.
- Clicking each numbered link scrolls within the page to its section; no other page opens.
- The mission section shows its sentence centred, with four scattered placeholder panels around it and the flatbread panel overlapping the text edge.
- The menu section sits on the dark-green band with the white card centred, the five tabs in order with "Breakfast" active, the eight breakfast dishes with their plain-number prices in order, and thumbnail panels beside the card; the other four tabs do nothing when activated.
- The testimonial row loops continuously and seamlessly through the five lines in order, duplicated so no gap or seam shows, at the disclosed stand-in pace.
- The contact section shows "Reserve your table and let us take care of the rest." above one very large black circular "Reserve a table" button that does nothing and does not change on hover.
- The footer shows its hours line, the `.example` contact address, the fictional phone and street lines, the copyright line, and the credit line on the dark band.
- The hero groups arrive in sequence — 500 ms fades delayed 800 ms, 1,200 ms, and 1,600 ms — and then sit settled; nothing loops except the testimonial row.
- At a phone width of 390 by 844 the hero stacks with the food panel as a top band, the mission panels gather without covering the sentence, the menu card takes nearly the full width with its dish-and-price pairing intact, and the reservation circle shrinks but stays a large black circle; at 1,440 by 900 the wide layouts hold, with identical hero timings at both widths.
- No banner, form, video, real media, extra colour, or invented copy appears anywhere, and the only hex values in the build are the seven measured ones.
