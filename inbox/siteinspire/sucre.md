---
title: Hearthlight Table — Open-Fire Dining and a Cellar Bar
sourceUrl: https://sucrerestaurant.com/
siteType: Food & Drink
author: agot
tags: open-fire-dining, cellar-bar, editorial-restaurant, oxblood-amber, reservation-overlay
---

# Hearthlight Table — Open-Fire Dining and a Cellar Bar

## Role

You are a senior front-end engineer and hospitality art director building a single-page site for a fictional open-fire restaurant with a darker cocktail bar beneath it. The page reads like a printed menu crossed with a story: a full-bleed dining-room image, a large statement headline about fire and flavour, short essay-like sections for the restaurant, its menus, the cellar bar, and seasonal events, then a practical footer with opening times, a subscription form, and contact placeholders. Warmth comes from photography placeholders, an oxblood and amber palette, and slow, confident motion — never from decoration for its own sake.

## Goal

Build one self-contained page that introduces the restaurant, explains its fire-cooking story, points visitors to the menus, sells the mood of the downstairs bar, previews what is on, and closes with opening times and a subscribe form. A header carries a circular menu trigger, a centred wordmark placeholder, a horizontal navigation list, and a prominent reservation button. Activating the reservation button opens a booking overlay panel with a close control. Scroll reveals are gentle fades, rises, and word-by-word headline splits driven by a motion library; buttons and navigation use measured CSS transitions. Nothing loops except where explicitly stated, and no element moves without a reading or wayfinding reason.

## Rules

- Use only fictional names for the restaurant, the bar, people, places, streets, districts, publications, and partners. Never use a real restaurant name, a real chef name, a real street, a real district, or a real city as an identifier.
- Every photograph is a labelled placeholder box with a caption describing the intended image, for example "Placeholder: dining room with open hearth". The page must look complete with no external assets.
- Do not add a cookie banner, a shop, a testimonial slider, social-proof counters, or a third-party booking widget. The reservation overlay is a simple in-page panel with fictional form fields.
- Do not add currency symbols, prices, or financial figures anywhere. Write any amount in words if one is ever needed, which on this page it is not.
- Motion values in section 8A are measured values. Implement durations, delays, staggers, and easings exactly. Rows labelled CSS-measured or JS-measured and untriggered must be implemented as declared but never described as seen running.
- The reference stylesheet contains one reduced-motion block; it does not cover the whole page. You must still honour `prefers-reduced-motion: reduce` everywhere: remove transforms, set durations to 1ms, show all text immediately, and disable word splitting. Label this as an accessibility addition in code comments where it goes beyond the reference.
- Text must be fully readable with JavaScript disabled and before any reveal runs. Never hide essay text behind a script-only state without a no-script fallback.
- Contact details are placeholders only: an email address on the example domain, written so it never ends a sentence, and no telephone number and no postal address anywhere.

# Replica Specification

## §1 Palette and type

### Palette

Measured global custom properties from the reference kit, plus the theme ink and the sand used in section backgrounds:

- Primary black `#000000` — primary colour and body text. Rendered capture computed the body background to white and body text to black, matching this pairing.
- Oxblood `#6f2021` — the secondary colour. Use it for the cellar-bar section background, deep accents, button fills on hover, and the footer band if you band the footer. It is the emotional centre of the palette: wine-dark, warm, and quiet.
- Amber `#e0a655` — the accent colour. Use it sparingly for rules, small labels, hover underlines, the arrow beside text links, and focus outlines. Never set body text in amber on white; it fails contrast.
- White `#ffffff` — page background and text over photographs and over oxblood.
- Sand `#e4d5c2` — a warm section tint measured in the inline styles. Use it behind the menus section or as placeholder fill so the page alternates white, sand, white, oxblood.
- Theme ink navy `#181b31` — heading colour in the base theme stylesheet. In practice the hero headline rendered black; use `#181b31` only for small headings on white if pure black feels too hard, and never introduce it as a large background.
- Soft black `#101010` and charcoal `#292929` — near-black steps for image overlays, caption text, and the booking overlay scrim at partial opacity.
- Hairline grey `#dddddd` and mid grey `#777777` — borders, dividers, and muted captions. These are utility greys from the theme; keep them subordinate to black, oxblood, and amber.

There are no saturated colours beyond oxblood and amber, and no gradients except a dark photographic scrim: a vertical fade from transparent to black at roughly sixty percent opacity behind hero and bar text. If a placeholder needs a fill, use `#e4d5c2` with a `#000000` hairline border at twenty percent opacity and a centred label in `#292929`.

### Type

Two type roles. A characterful display face carries headlines and body text in the reference; a neutral humanist sans carries interface labels, navigation, and form text. In your build use free equivalents — for example "Fraunces" or "Cormorant Garamond" for the display role and "Lato" for the interface role — with stacks `"Display Serif", Georgia, serif` and `"Lato", "Helvetica Neue", Arial, sans-serif`. Load fonts with `font-display: swap` so text is never invisible.

Measured sizes:

- Body text: 18px, line-height 1.7, weight 400. Rendered capture computed exactly 18px on the body.
- Hero headline: 40px at desktop width, line-height 1.0, weight 700 in the display face. Capture computed 40px at a 1920px viewport and 30px at a 390px viewport; implement that step with a media query, not fluid scaling, so both measured values hold.
- Section headings: 40px for second-level headings and 32px for third-level headings in the base theme, line-height 1.2, weight 600. The menus and events headings sit at the 40px step; card and link headings at 30px to 32px.
- Navigation and interface labels: 14px, weight 500, letter-spacing slightly open, uppercase only where the design already shouts, such as small section labels.
- Buttons: 18px label text, weight 500, generous horizontal padding so the reservation button reads as the primary action.
- Captions and footer small print: 13px to 15px, line-height near 1.5, muted grey or white at seventy percent over dark bands.

Spacing follows an eight-point rhythm: 8px, 16px, 24px, 32px, 48px, 64px, and 96px section padding at desktop, halving the largest steps on mobile. Content width caps near 1200px with 24px side gutters on desktop and 16px on mobile. Headlines that split into words must keep normal word spacing and must not hyphenate.

## §2 Header, navigation drawer, and booking overlay

A header sits over the hero, transparent at rest. Left: a circular menu trigger, roughly 56px in diameter, containing three horizontal bars stacked with even gaps; the bars are real elements so they can morph. Centre: the fictional wordmark, for example "Hearthlight Table", as a labelled placeholder lockup, never a copied logo. Right of centre: the primary navigation list — About, Menus, Cellar Bar, What's On, Private Events, Contact — set in 14px interface type. Far right: a solid reservation button labelled "Make A Reservation". The header is sticky in behaviour: after scrolling it returns as a fixed bar sliding down from above the viewport (see 8A row 9), with a soft shadow, and it hides again on continued downward scroll if you implement the smart-sticky pattern; the slide itself is the measured part, the show and hide logic is yours to keep simple and predictable.

The circular trigger opens a side drawer from the left. In the reference the drawer links sit off-canvas at negative horizontal offsets when closed and their visibility transitions over 300ms; capture recorded eighteen such visibility transitions at 300ms ease during scrolling and hovering (8A row 3). Implement the drawer as a fixed panel, at most 420px wide, oxblood background, white 28px to 32px links stacked with 24px gaps, a close control at the top, and a scrim behind it. Opening and closing animate transform and visibility together over 300ms ease so the panel is never focusable while hidden. Focus moves into the drawer on open, Escape closes it, and focus returns to the trigger. The same six navigation labels repeat inside the drawer; do not invent extra destinations.

Activating "Make A Reservation" opens the booking overlay: a centred panel over a dark scrim, headed "Reservations", with fictional fields for date, time, party size, name, and email, a submit button, and a close control marked with a multiplication sign in the top corner. The button that opens it is itself the most precisely captured element on the page: its wrapper fades in on load with a 1250ms linear fade (8A row 1), and the button transitions background colour, border colours on all four sides, text colour, transform, outline width, box shadow, and visibility over 300ms ease on hover and state change (8A row 2). Implement the button hover as a fill sweep: background moves from black to oxblood, text from white to white, a 2px upward settle, and a soft shadow deepening, all inside that single 300ms ease. The overlay panel itself fades and rises over 300ms ease; label that panel timing as an inference from the button timing in code comments, because capture recorded the button, not the panel opening. The form must not submit anywhere real: on submit, show an in-page confirmation line with fictional wording and keep the entered values visible.

Skip links come first in the document: "Skip to primary navigation" and "Skip to content", visually hidden until focused, then appearing as a solid block at the top left. This is part of the reference structure; keep it.

## §3 Hero: the story of fire and flavour

The hero is a full-viewport photographic placeholder of a dining room with an open hearth, a dark scrim at the bottom, and text anchored low. Two actions sit above the headline block: a solid "Make A Reservation" button and a text link "Head to the Cellar Bar" followed by a rightward arrow. The arrow is a drawn line with a head, and its draw-on animation is measured in the stylesheet: the line draws over 600ms ease forwards and the head follows over 400ms ease with a 200ms delay (8A row 8). Implement the arrow as inline SVG with stroke-dashoffset animation, triggered on load and replayed on link hover; under reduced motion the arrow is simply fully drawn.

The headline reads, with fictional branding, "The Story of Fire and Flavour at Hearthlight Table", set at 40px desktop and 30px mobile, white over the scrim. Headline words split and reveal one by one: the markup marks these headings for word splitting, and the script library that performs it was present and loaded. Capture did not record the split running, because that library animates outside the browser animation timeline that capture observes, so the split timing is JS-measured and untriggered (8A row 10): each word rises and fades over 600ms on an ease-out curve with a 25ms stagger between words. Implement words as inline-block spans, opacity 0 to 1 and translateY(0.6em) to translateY(0), once on load for the hero and once on scroll entry for section headings. With JavaScript disabled or reduced motion requested, the headline is plain visible text.

Two paragraphs follow, fictionalised from the reference story. First: the restaurant celebrates the energy, warmth, and bold flavours of modern fire-led dining, inspired by a southern tradition of cooking over open flame with coastal Mediterranean influences, led by a fictional head chef, for example "Mara Ellison", bringing vibrant dishes to a fictional dining district. Second: set inside a beautifully restored three-century-old building on a fictional street, the restaurant centres on open-fire cooking, where seasonal ingredients become expressive plates designed for sharing, blending coastal and inland influences with southern flair. Keep the paragraph measure near 62 characters, white at ninety percent opacity, 18px. A text link "About Hearthlight Table" closes the block, amber underline on hover over 300ms.

Beside or behind the text, include a line-illustration placeholder: a tattooed arm reaching for a plate, drawn in a single-weight line style, labelled as placeholder artwork. It should sit at low opacity or in a sand panel so it reads as artwork, not photography. No video exists on this page; do not add a background video, an autoplaying loop, or a video poster.

## §4 Menus section

A sand-tinted section, `#e4d5c2` background, black text. Heading: "Menus at Hearthlight Table" at 40px. One paragraph: the seasonal menus are inspired by wood and charcoal grill techniques that evoke a famous fire-cooking culture of slow asado-style gatherings; designed to be enjoyed sharing-style or as a traditional meal, the curated menus offer an experience that reflects true fire-cooking traditions. A "View Menus" text link with the same drawn arrow follows. The reference markup contains this block twice, once for wider and once for narrower layouts; implement it once and let responsive rules handle both, so screen readers hear it once.

Pair the text with two photographic placeholders: a dining-room interior and a chef at the hearth, each with a caption. Images reveal on scroll with the measured card timing: opacity and transform over 650ms on cubic-bezier(0.23, 1, 0.32, 1) (8A row 5), rising 32px as they fade. Hovering an image scales it gently inside its frame over 1000ms on cubic-bezier(0.19, 1, 0.22, 1) (8A row 7); the frame itself does not move, and the scale stays at or below 1.06 so captions never shift. Menu content itself is not listed on the homepage: no dish names, no prices, no tasting-menu tiers. The section is an invitation, not a menu.

## §5 The cellar bar beneath

A dark section, oxblood `#6f2021` background or a near-black photographic placeholder with oxblood panels, white text. A small label reads "Beneath Hearthlight Table, after dark". The bar has its own fictional name, for example "Low Lantern", presented as a wordmark placeholder. Two paragraphs, fictionalised: first, the bar is the restaurant's darker, more intimate counterpart — step below into low light, dark timber, exposed brick, and textured materials, where energy builds gradually through cocktails at the bar, plates shared across the table, and music moving through the room, made for an early drink, an extension of dinner upstairs, or a night that carries on long after the last course. Second, inspired by a fictional outlaw poet and a fictional revolutionary general, the bar is shaped by a tension between instinct and discipline, rebellion and restraint; the result is a characterful, considered, and understated room. Name neither figure; the tension is the point, not the biography.

A "Head downstairs" text link with the drawn arrow closes the section. Photographic placeholders show the bar interior, a cocktail being poured, and friends raising glasses; a small line illustration of a horseman figure sits as artwork placeholder. Section reveals reuse the 650ms card timing from 8A row 5, and the heading split reuses row 10. Keep contrast honest: white text on oxblood passes, amber is for labels and arrows only, and placeholder captions sit on solid panels, never directly on busy imagery.

## §6 What's on and social strip

A white section. Heading: "What's On at Hearthlight Table" at 40px. Paragraph: discover what is on, where vibrant dining, live music, and unforgettable evenings come together in a fictional dining district; from seasonal celebrations and exclusive menus to special events and late-night experiences, explore what is happening and find a reason to join. A "Discover What's On" link with arrow follows. No event listings, dates, ticket links, or performer names appear on the homepage; do not invent a calendar. Photographic placeholders suggest a chef portrait and a saxophonist performing live, captioned as placeholders.

Below, a social strip: heading "Follow us" with a fictional handle written as plain text, for example "@hearthlight.table", above a row of square photographic placeholders suggesting a social feed. The handle is text, not a link to a real service, and the squares are labelled placeholders with no logos. Hovering a square fades an amber overlay in over 300ms, the generic opacity timing measured throughout the stylesheet (8A row 4).

## §7 Footer: times, subscription, contact

A dark footer, black or oxblood, white text, four columns on desktop stacking on mobile. Column one: the wordmark placeholder and a copyright line with the current year and "All rights reserved", plus a "Stay Connected" subscription form with an email field and a "Subscribe" button; submitting shows an in-page thank-you line and sends nothing. Column two: "Opening Times" with two blocks — the restaurant, Monday to Saturday midday to one in the morning and Sunday midday to eleven at night; the cellar bar, Tuesday to Saturday five in the evening to one in the morning. Write times in words or in a neutral twelve-hour style without implying a real venue schedule. Column three: "Find Us" with a fictional placeholder line such as "A fictional street in a fictional district" and a "Directions" link pointing to https://hearthlight.example/directions as a placeholder destination. Column four: "Contact Us" with the email placeholder reservations@hearthlight.example shown as plain text, and an "Information" list — Journal, Frequently Asked Questions, Privacy Policy, Gift Vouchers — as plain links to example-domain addresses such as https://hearthlight.example/journal for the journal entry. No telephone number, no postal address, no map embed, and no social logos appear anywhere in the footer.

Footer links transition colour over 300ms, easing not stated in the declaration, so the browser default ease applies (8A row 4). The subscription button reuses the reservation button treatment from 8A row 2 at smaller scale. Form fields have visible labels, amber focus outlines of 2px, and error text that does not rely on colour alone.

## §8A Motion Table

Trust order: CDP-rendered values first, then CSS-measured declarations, then JS literals. Rows marked untriggered were declared in code but not recorded running; implement them as declared and never describe them as seen. The motion library for script-driven rows is GSAP with its ScrollTrigger and SplitText plugins, all present in the reference; the free alternative for every script row is the Web Animations API plus IntersectionObserver, or CSS scroll-driven animations where supported. Every row honours reduced motion by removing transforms, collapsing durations to 1ms, and showing final states immediately, except where a row states a more specific fallback.

| Row | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Page load | Reservation button wrapper, opacity | 0 to 1 | 1250ms, delay 0 | linear | None, load only | CSS animation; free alternative is the same CSS | Visible immediately | CDP-rendered, recorded once |
| 2 | Hover and state change | Reservation and subscribe buttons: background colour, four border colours, text colour, transform, outline width, box shadow, visibility | Black fill to oxblood fill, translateY(0) to translateY(-2px), shadow deepens | 300ms, delay 0 | ease | None | CSS transition; free alternative is the same CSS | Colour change only, no movement, 1ms | CDP-rendered, recorded repeatedly |
| 3 | Drawer open and close, scroll state | Drawer links and navigation elements, visibility with transform | Hidden off-canvas to visible in panel | 300ms, delay 0 | ease | Follows drawer state, not scroll position | CSS transition; free alternative is the same CSS | Instant show and hide with focus management kept | CDP-rendered, eighteen visibility transitions recorded |
| 4 | Hover | Links, social squares, footer links: opacity and colour | Resting colour to amber or overlay opacity 0 to 1 | 300ms, delay 0 | Not stated in declaration, browser default ease | None | CSS transition | Instant colour change | CSS-measured, the most common declaration in the stylesheet |
| 5 | Scroll entry | Section images and cards: opacity and transform | Opacity 0 to 1, translateY(32px) to translateY(0) | 650ms, delay 0, stagger 0 | cubic-bezier(0.23, 1, 0.32, 1) | Once per element on entry, never replays on scroll up | GSAP ScrollTrigger or CSS; free alternative IntersectionObserver plus CSS class | Visible immediately, no rise | CSS-measured, untriggered in capture |
| 6 | Hover and state change | Cards and menu tiles: transform and opacity | Resting to lifted state | 450ms, delay 0 | cubic-bezier(0.23, 1, 0.32, 1) | None | CSS transition | No lift, colour change only | CSS-measured, untriggered |
| 7 | Hover | Photographic placeholders: inner scale | scale(1) to scale(1.06) inside fixed frame | 1000ms, delay 0 | cubic-bezier(0.19, 1, 0.22, 1) | None | CSS transition | No scale | CSS-measured, untriggered |
| 8 | Load and link hover | Drawn arrow: line stroke, then head stroke | Undrawn to fully drawn | Line 600ms delay 0, head 400ms delay 200ms | ease, forwards fill | None | CSS keyframe animation on SVG stroke-dashoffset; free alternative is the same CSS | Arrow fully drawn at rest | CSS-measured, untriggered |
| 9 | Scroll direction change | Sticky header bar: transform | translateY(-100%) to translateY(0) | 650ms, delay 0 | cubic-bezier(0.23, 1, 0.32, 1), both fill | Slides in when scrolling up past the hero, out on continued downward scroll | CSS keyframe animation toggled by script; free alternative is the same CSS with a scroll listener | Header simply fixed, no slide | CSS-measured, untriggered |
| 10 | Load for hero, scroll entry for section headings | Split headline words: opacity and transform | Opacity 0 to 1, translateY(0.6em) to translateY(0) | 600ms per word, stagger 25ms | power4.out family ease-out | Once per heading | GSAP SplitText; free alternative is manual word spans plus Web Animations | Plain visible headline, no splitting | JS-measured, untriggered; word-split markup present, library loaded, capture cannot observe this library timeline |
| 11 | Scroll entry | Essay paragraphs and section blocks: opacity and transform | Opacity 0 to 1, translateY(24px) to translateY(0) | 850ms to 1200ms by block size, delay 0 | expo.out family ease-out | Once per block, threshold near fifteen percent visible | GSAP ScrollTrigger; free alternative IntersectionObserver plus CSS | Visible immediately | JS-measured, untriggered; duration and easing literals present in theme script |
| 12 | State change | Search and utility dropdowns in the theme: transform and visibility | translateY(-100%) to translateY(0) | Transform 850ms, visibility 800ms | cubic-bezier(0.175, 1, 0.275, 1) for transform, step-end for visibility | None | CSS transition | Instant | CSS-measured, absent from this homepage; implement only if you add such a dropdown, otherwise omit |
| 13 | Load | Fade-up entrance elements: opacity and transform | Opacity 0 to 1, translateY(24px) to translateY(0) | 1000ms, delay 0 | Not stated, browser default ease | Load only | CSS animation; free alternative is the same CSS | Visible immediately | CSS-measured, untriggered; entrance class present in markup |

Notes on honesty: capture at desktop and mobile widths recorded forty-one animation events in the hover run, all of them rows 1 to 3; the script-driven reveals in rows 10 and 11 animate outside the observed timeline, so their values come from script literals and markup markers, not from rendered observation. Several theme components measured in the stylesheet, such as the search dropdown in row 12, shop grids, and carousel controls, do not appear on this homepage and are excluded from the build. Negative animation delays in the stylesheet belong to spinner and loader artefacts and are not replicated. Long durations of seven seconds and above belong to popup and progress artefacts and are likewise excluded.

## Responsive

Breakpoints measured in the stylesheet cluster at 479px, 767px to 768px, 991px to 992px, and 1200px. Use 992px as the main layout break, 768px for tablet stacking, and 480px for small-phone tightening. Capture at 390px by 844px recorded the hero headline at 30px, no horizontal overflow, and a page height near 3923px against roughly 5199px at desktop; treat those heights as sanity checks, not targets.

- At and below 991px: the horizontal navigation list hides, the circular trigger and reservation button remain, sections stack text above imagery, and the footer goes to two columns.
- At and below 767px: hero text anchors lower with smaller gutters, the two hero actions stack full width, the drawer covers the full viewport width, the booking overlay becomes a bottom sheet with 16px margins, and the footer stacks to one column.
- At and below 479px: headline stays at the measured 30px, body text stays 18px for readability, buttons keep a minimum 48px touch height, and social squares go to three per row.
- The booking overlay and drawer must never trap scroll behind them: lock body scroll while open, restore it on close, and keep the close control reachable without scrolling the panel.
- Images keep their aspect ratios at every width; placeholders use aspect-ratio boxes so layout never shifts as they render.

## What does not exist

- No video anywhere: no hero video, no background loop, no embedded player, no video poster. The served markup contains no video element.
- No menu listing, dish names, prices, tasting tiers, or currency of any kind on the homepage.
- No event calendar, dates, ticket links, or performer names; the what's-on section is an invitation only.
- No shop, cart, checkout, gift-voucher purchase flow, or account area, despite theme code for them existing in the reference bundle.
- No search overlay, megamenu, carousel, testimonial slider, review scores, or social-proof counters on this page.
- No real names, places, streets, districts, cities, telephone numbers, postal addresses, or real email addresses; every identifier is fictional or an example-domain placeholder.
- No cookie banner, consent wall, newsletter pop-up, or exit-intent modal. The only overlays are the navigation drawer and the reservation panel.
- No map embed and no third-party booking widget; directions and reservations are in-page placeholders.

## Build

Build a single self-contained page with semantic landmarks: header, navigation, main with one section per movement above, and footer. Use CSS custom properties for the palette in section 1 so oxblood, amber, sand, and black each have one source of truth. Implement rows 1 to 9 and 13 in CSS, rows 10 and 11 with GSAP plus ScrollTrigger and SplitText if available, otherwise with manual word spans, IntersectionObserver, and the Web Animations API at the same timings. Every image is a labelled placeholder box with an aspect ratio, a caption, and alternative text describing the intended photograph. The drawer and booking overlay are real dialogs with focus management, Escape handling, and scroll locking. Forms validate in-page and confirm in-page; nothing is sent anywhere. Keep the whole page usable with JavaScript disabled: navigation links are anchors, the reservation button becomes an anchor to the footer contact column, and all text is visible.

## Verify

- Header, wordmark placeholder, six navigation labels, reservation button, and circular trigger are present; the drawer opens, closes, traps focus, and returns focus.
- Hero headline measures 40px at desktop width and 30px at 390px width; body text measures 18px; no horizontal overflow at 390px.
- Palette values match section 1 exactly, including oxblood `#6f2021` and amber `#e0a655`; amber never carries body text on white.
- Motion rows 1 to 3 match their CDP-rendered timings; rows 4 to 13 match their declared timings and are not described anywhere as observed running.
- Word-split headlines reveal once with a 25ms stagger and are plain text with JavaScript disabled or reduced motion requested.
- No video element, no prices, no currency symbols, no real names or places, no telephone number, no postal address, and no example-domain address ending a sentence.
- Reduced-motion mode shows all content immediately with no transforms, no splitting, and a fully drawn arrow.
- Keyboard-only pass reaches skip links, trigger, navigation, reservation overlay, every section link, and the subscription form in a sensible order with visible focus.
