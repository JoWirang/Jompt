---
title: Saffra — A Family of South Asian Restaurants
sourceUrl: https://www.chutnify.com/
siteType: Food & Drink
author: agot
tags: restaurant group, ordering cards, marquee headings, wobbling food imagery, location cards
---

# Saffra — A Family of South Asian Restaurants

## Role

You are a senior front-end engineer and motion designer building a single-page marketing and ordering site for a fictional family of South Asian restaurants. The page has one job: get a hungry visitor from the headline to a pickup, delivery, or reservation action for the nearest kitchen, while making the food feel fresh, handmade, and a little playful. You care about warm cream surfaces, a deep teal and burnt orange palette, pill-shaped actions, oversized scrolling section headings, and exact measured motion values rather than decorative guesses.

## Goal

Build one self-contained page that recreates the reference homepage structure and behaviour: a compact header with a cart count, a hero built around a family headline and two translucent ordering cards whose food imagery gently wobbles, a scrolling marquee heading introducing the brand story, a short three-paragraph story block, a second marquee heading introducing four location cards with addresses, contact lines, and reserve, order, and menu actions, plus a repeated location footer. All copy, names, places, dishes, and links in your build are invented for the fictional brand in the title above. Media is shown as labelled placeholder boxes, never as copied or hotlinked assets.

## Rules

- Invent every word of visible copy. Do not reuse any real brand name, restaurant name, street address, phone number, email address, dish name, slogan, or sentence from the reference. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes with short text labels for every photograph, logo mark, and illustration. A placeholder box states what belongs there, for example a stacked tiffin carrier illustration placeholder, and keeps the aspect ratio, corner radius, and border treatment specified below.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence. Write amounts and counts in words or plain numerals with no currency symbol and no currency code anywhere on the page. Telephone numbers, where a location card needs one, are clearly fictional example numbers.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, and easing curves. Rows labelled CSS-measured or JS-measured were read from served code rather than triggered in a rendered session, so implement them faithfully but do not invent extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML, CSS, and JavaScript plus rendered capture sessions that loaded the page, scrolled it in steps, hovered its actions, and recorded the animations the browser actually started. There was no freehand live browsing session. The wobbling card imagery and the 100ms button hover transitions were recorded rendered across several sessions. The marquee headings were present and populated in the rendered text, but their travel speed is driven by script and was not timed, so no marquee duration is claimed. One interaction session ended early when a click navigated away from the homepage, and the reservation, ordering, and menu destinations themselves were not opened. Page load never reached the browser load event inside the capture timeout because of the heavy third-party ordering and reservation embeds, so sessions proceeded after the timeout with the page already rendered.
- Reduced motion is a first-class requirement, not an afterthought. Every animated row in section 8A names its reduced-motion fallback, and the global rule in the Responsive section applies on top of each row. The reference itself disables the wobble under a reduced-motion media query, and your build must do the same.

## §1 Palette and type

Measured palette, sampled from rendered computed styles and served custom properties:

- Page background warm cream `#f3eed6`, the dominant surface behind every section.
- Body and headline burnt orange `#c7680c`, the default text colour on the cream ground.
- Card cream `#fcf2e0` at 70 percent opacity for the two translucent ordering cards, so the illustrated backdrop shows through them.
- Card border gold `#e0a500`, drawn as a 1.5px solid border around each ordering card.
- Deep teal `#004653` for the ordering-card headings and supporting line.
- Widget teal `#245c72` behind the pale cream `#fcf2e0` text of the small ordering widget strip.
- Pure white `#ffffff` and near black `#272727` appear in the underlying theme for form fields, overlays, and utility surfaces; keep them out of the main marketing surfaces.
- A soft dark shadow, black at roughly 27 percent opacity, sits under the ordering cards and location panels.

Type system, three voices:

- Display headings use a rounded, hand-drawn-feeling display face. Substitute a freely available rounded display font with soft terminals; the reference face itself must not be copied or hotlinked. Hero headline renders at 42px on desktop and 30px at a 390px viewport. Ordering-card headings use clamp(40px, 3.5vw, 54px) at weight 400, line height 1.08, letter spacing 0, centred, in deep teal.
- Body copy uses a monospace-leaning text face at 17px to 18px, line height 1.4, centred inside the cards. The story paragraphs run left aligned at a comfortable reading measure.
- Meta and button labels use a clean humanist sans, uppercase, letter spaced. The small widget strip sets 13px uppercase text with 2px letter spacing and line height 1.3, centred.
- Marquee headings are display face at roughly twice the base size, line height 1.4, repeated with a bullet separator.
- Location names are display face; addresses are uppercase meta text; action links are uppercase pill buttons.

Layout constants: content max width 1500px, site gutter 4vw on desktop and 6vw on mobile, an 11px grid gap in the fluid block grid, 24 columns on desktop and 8 on mobile, pill buttons throughout, and a generous 50px corner radius on the stacked ordering cards.

# Replica Specification

## §2 Header and cart

A slim header sits over the cream ground: the fictional wordmark on the left as a text placeholder, a small set of navigation links in uppercase meta type, and a cart indicator showing a count of zero on the right. The header is quiet; the hero cards carry the conversion work. On mobile the header collapses to wordmark, cart, and a menu affordance, and a custom quick-navigation strip appears near the ordering cards so pickup and reservation stay one tap away. Keep the header height compact, around 64px to 80px, with no drop shadow; separation comes from the cream ground and spacing alone.

## §3 Hero and ordering cards

The hero opens with the family headline in burnt orange display type, followed immediately by a primary pill action labelled with an invented order-now phrase. Below and beside it sit two large translucent ordering cards on an illustrated backdrop placeholder of a patterned tabletop scene. Each card is cream at 70 percent opacity, 1.5px gold border, 50px radius, 20px internal padding, and a soft dark shadow.

The first card leads with an invented freshly-made favourites heading in deep teal, one supporting line about ordering from the regular menu, a food illustration placeholder that wobbles as specified in section 8A, and a row of three pill actions for pickup, delivery, and reserving a table, plus a quieter about link. The second card promotes reusable packaging with an invented heading, one supporting line about fresh food and pickup only, its own wobbling food illustration placeholder, a pickup pill action, and a small plus-info link. Card headings scale with container width on narrow screens, reaching clamp(21px, 18cqw, 32px), body lines clamp(9px, 7cqw, 14px), and action labels clamp(9px, 6.8cqw, 13px) with nowrap, so the cards stay legible instead of overflowing.

## §4 Marquee heading and brand story

A full-width scrolling marquee repeats an invented behind-the-brand phrase separated by bullet characters, display face, burnt orange on cream, moving horizontally in a continuous loop. The marquee is script-driven in the reference and its speed was not timed; choose a calm constant speed, duplicate the phrase enough times to cover twice the viewport width, and pause it under reduced motion. Under it, three short story paragraphs in invented copy explain that everything starts in the kitchen, that cooking is rooted in technique, balance, and time, that seasonal produce and whole spices are prepared in house, and that a small family of kitchens shares the same standards across two countries. Keep the measure near 720px, left aligned, with generous paragraph spacing.

## §5 Locations marquee and location cards

A second marquee, identical in construction to the first, repeats an invented our-restaurants phrase. Below it, four location cards in a two-by-two grid on desktop and a single column on mobile. Each card carries an invented neighbourhood and city name in display type, an invented street address in uppercase meta text, a fictional example telephone number, an email address on the example domain followed by further text so it is never sentence-final, and three pill actions for reserving a table, ordering online, and viewing the menu. One card is the overseas location and may order its actions differently, with the booking action first. Under the grid, a strip of invented signature dish names in uppercase, separated by wide spacing, ends with a catering link. A find-us label may sit above the overseas card. Cards share the cream surface, gold border, and soft shadow language of the hero, with slightly smaller radius if needed for density.

## §6 Footer location repeat

The footer repeats the four locations in compact columns: name, address, telephone, and email, without action buttons, on the same cream ground with a hairline separation from the section above. Add invented legal and social placeholder links in meta type. No newsletter form, no payment marks, and no app badges were observed on the homepage, so do not invent them here.

## §7 Ordering and reservation embeds

The reference loads third-party ordering and reservation embeds behind its pill actions; the homepage itself stays a marketing surface. In your build, every order, reserve, and menu action is a plain link to an example-domain destination. Do not embed a real ordering widget, map, or reservation frame, and do not simulate a checkout. The cart count in the header is static at zero.

## §8A Motion Table

Evidence key: CDP-rendered means the animation was recorded starting in a rendered capture session. CSS-measured means the value was read from served stylesheets or inline custom code. JS-measured means the value was read from served script literals. Unmeasured rows are named so the builder does not invent timings for them.

| # | Element and trigger | Property, from to | Duration, delay, stagger | Easing | Evidence | Reduced-motion fallback |
|---|---|---|---|---|---|---|
| 1 | Food illustration inside each ordering card, runs continuously from page load | transform rotate, rest at 0deg, then a sampled wobble through -0.4352deg, -0.99262deg, -0.46524deg, 1.12457deg, 2.25832deg, 1.48959deg, -0.84563deg, -2.72257deg, -2.35622deg, 0deg, 2.25833deg, 2.50097deg, 0.74444deg, -1.25658deg, -1.82522deg, -0.87064deg, 0.34494deg, 0.70461deg, 0.29567deg, back to 0deg; transform origin 50 percent 89.3229 percent; rest holds from 0 to 23.9362 percent and from 64.3617 to 100 percent of each cycle | 1880ms per cycle, delay 0ms, infinite iterations, both cards in phase | linear | CDP-rendered, two events per session across load, document-ready, and hover sessions; keyframe stops CSS-measured | animation none, illustration rests at 0deg, exactly as the reference custom code does |
| 2 | Primary pill buttons, hover in and out | opacity between resting and hover values | 100ms, delay 0ms | linear | CDP-rendered, ten transitions in the hover session | instant state change, no transition |
| 3 | Secondary large pill buttons, hover in and out | background-color and color between resting and hover values | 100ms each, delay 0ms | linear | CDP-rendered, two transitions of each property in the hover session | instant state change, no transition |
| 4 | Scroll-reveal blocks, entering the viewport | opacity 0 to 1 with transform settling to none | 800ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS-measured, the most frequent reveal declaration in the served theme; not separately recorded rendered because reveals had completed or did not fire under stepped scrolling | content visible immediately, no transform |
| 5 | Masked image reveals, entering the viewport | clip-path from inset to full frame | 800ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS-measured | image shown unmasked immediately |
| 6 | Secondary reveal family, entering the viewport | transform and opacity settling together | 800ms, delay 0ms | cubic-bezier(0.2, 0.6, 0.3, 1) and a cubic-bezier(0, 0, 0.2, 1) variant | CSS-measured | content visible immediately |
| 7 | Slow fade reveals, entering the viewport | opacity 0 to 1 with transform settling | 1000ms, delay 0ms | ease | CSS-measured | content visible immediately |
| 8 | Navigation underline, hover in and out | underline slide in, then slide out on leave | 600ms each direction, delay 0ms, forwards fill | cubic-bezier(0.19, 1, 0.22, 1) | CSS-measured | underline appears and disappears instantly |
| 9 | Image fade-in on load | opacity 0 to 1, forwards fill | 600ms, delay 0ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS-measured | image visible immediately |
| 10 | Form and field focus states | background-color and opacity shifts | 100ms, delay 0ms | ease-in-out, with ease-out and ease-in variants at 100ms | CSS-measured | instant state change |
| 11 | Marquee headings, continuous | horizontal translation of the repeated phrase track | unmeasured, script-driven; implement a calm constant loop and label the speed as chosen, not measured | linear by construction | present and populated in rendered text; no CSS duration exists to measure | marquee static, phrase shown once |
| 12 | Gallery image enter and exit, if a gallery is added later | slide and fade between frames | 500ms, both fill | ease-in-out | CSS-measured in the theme, but no gallery was observed on the homepage; do not add a gallery to this page | instant frame change |

Library note: the reference is a hosted site-builder theme with custom code blocks; no animation library needs to be adopted. Implement rows 1 to 10 in plain CSS. If a JavaScript helper is preferred for reveals, use IntersectionObserver with the same durations and easings, and keep the wobble as a CSS keyframe animation so the reduced-motion rule can switch it off cleanly. Scroll behaviour: reveals fire once on entry and do not scrub with scroll position; the wobble and marquees run independent of scroll.

## Responsive

Desktop reference viewport 1920 by 1000 renders the page at 6662px tall; a 390 by 844 mobile emulation renders 5805px tall with no horizontal overflow, scroll width equal to the 390px viewport. The hero headline drops from 42px to 30px. Breakpoints in the served theme cluster at 767px and 768px, with an additional small-screen step near 432px to 433px. Below 768px the fluid grid switches from 24 columns to 8, the gutter widens from 4vw to 6vw, ordering cards stack, location cards form a single column, and card type follows the container-query clamps in section 3. A mobile quick-navigation strip keeps pickup and reservation reachable. Global reduced-motion rule: under prefers-reduced-motion reduce, disable the wobble, stop both marquees, remove reveal transforms, and make every hover transition instant, while keeping all content and actions available.

## What does not exist

No video element, no canvas, and no WebGL scene were present in the served homepage. No prices, menu items with amounts, or checkout flow appear on the homepage itself. No testimonial slider, review carousel, blog index, newsletter form, loyalty programme, gift-card section, or app download badges were observed. No dark mode toggle and no language switcher were observed. The gallery enter and exit keyframes exist in the theme but no gallery was observed on this page. Reservation, ordering, and menu destinations live off-page and were not captured, so their layouts must not be invented here.

## Build

Build a single self-contained page with semantic landmarks: header, main, and footer; one h1 for the family headline; marquee phrases marked aria-hidden with a single accessible heading for each section. Use CSS custom properties for the section 1 palette, container queries for card type scaling, and labelled placeholder boxes with fixed aspect ratios for the backdrop, food illustrations, and any location imagery. Keep every link on the example domain and every word of copy invented. The page must work with JavaScript disabled except for the marquee loop and scroll reveals, and content must never depend on an animation completing to become visible.

## Verify

Check the built page at 1920 by 1000 and 390 by 844: no horizontal overflow, hero headline near 42px and 30px respectively, both ordering cards translucent cream with gold borders and wobbling illustration placeholders, marquees looping without gaps, four location cards with three actions each, and a footer repeating the locations. Hover every pill button and confirm a 100ms linear transition. Emulate reduced motion and confirm the wobble stops, marquees rest, and reveals are instant. Search the built page for the reference brand, real addresses, real telephone numbers, and any non-example email domain, and confirm zero matches. Confirm no currency symbol or code appears anywhere.
