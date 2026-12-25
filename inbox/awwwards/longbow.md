---
title: Featherline — Hand-Built Featherweight Electric Sports Cars
sourceUrl: https://db-longbow.webflow.io/
siteType: Automotive
author: agot
tags: electric-sports-car, featherweight, marquee, video-hero, preloader
---

# Featherline — Hand-Built Featherweight Electric Sports Cars

## Role

You are a senior front-end engineer and motion designer building a single-page launch site for Featherline, a fictional maker of hand-built featherweight electric sports cars. The page must feel like a printed broadsheet crossed with a film: a grey field, hairline rules, oversized condensed marquee headlines that never stop moving, elegant serif chapter headings, mono-spaced uppercase body copy, full-viewport video cards for two models, numbered philosophy chapters, a sticky gallery with a mouse-following caption, a team section, and a footer built around one enormous scrolling wordmark. Every brand, model, person, place, price, and quotation in this specification is fictional placeholder content. Reproduce the structure, proportions, palette, and motion exactly, and use labelled placeholder boxes wherever photography, video, logos, or portraits would appear.

## Goal

Build one self-contained page, desktop-first at 1920 by 1000px and fully responsive to 390 by 844px. It opens with a short geometric preloader, then reads as a stack of near-viewport-height sections: hero at 990px, two model cards at 980px each, three numbered philosophy chapters at 980px each, a marquee interlude at 980px, a 1500px manifesto section, a 2002px sticky gallery followed by four 1000px gallery beats, two 1500px vision and team sections, and a 958px footer. Total rendered desktop height is about 18362px; mobile height is about 13142px with no horizontal overflow. Within ten seconds the visitor should understand that these are very light electric sports cars, that lightness is the whole philosophy, and that a reservation can be placed from either model card.

## Rules

- Fictional content only. The brand is Featherline; the models are the Dart and the Tourer. People, places, prices, press names, and the company registration line in this specification are invented; never substitute real ones.
- No currency symbols anywhere. Write amounts as words, for example "one hundred and twenty-five thousand credits per reservation". Never use a symbol or a three-letter currency code.
- Media is labelled placeholder boxes: grey or dark rectangles with a small centred label such as "Hero video placeholder", "Model video placeholder", "Gallery image placeholder", or "Portrait placeholder". The original page carries nineteen video elements, mostly muted looping boomerang clips with posters; in the replica each becomes a placeholder panel that still carries the described poster composition, autoplay-muted-loop behaviour notes, and hover behaviour, but no external media files and no hotlinked assets.
- Links and emails use the reserved example domain, for example enquiries@featherline.example, and a sentence never ends directly after that domain.
- Motion values in section 8A are measured, not decorative guesses. Implement the stated duration, delay, stagger, and easing per row. Rows labelled CDP rendered were observed in a headless rendered capture with scripted scrolling, hovering, and clicking, and those values win over stylesheet values. Rows labelled CSS measured or JS literal were measured in the stylesheet, the injected widget styles, or the widget modules, but not triggered in capture; implement them anyway and label them in code comments.
- Honest caveats: this specification was assembled from fetched HTML, CSS, and JavaScript, including the dynamically loaded widget modules, plus headless rendered captures. There was no live human browser session. The capture recorded 84 genuine animation events in the standard variant and 119 in the interact variant; several marquee animations reported a zero duration at capture time because their duration is computed from content width at runtime, so marquee timing is specified from the data attributes and module code instead, and that substitution is stated openly. Scroll-scrubbed parallax and gallery follower motion produce no discrete animation events and are specified from JS literals. The preloader is specified from its timeline code; its minimum display time is three seconds.
- Reduced motion is mandatory even though the measured code only guards the header menu explicitly: marquees stop, the binary text scramble resolves instantly to final text, split-character entrances resolve to final state, parallax and the gallery follower disable, smooth scrolling turns off, and hover transitions shorten to 0ms.
- Accessibility: visible focus outline in currentColor at 1px with 0.25em offset, semantic landmarks, the menu button exposes aria-expanded, the navigation panel exposes aria-hidden while closed, placeholder boxes carry role img with an aria-label, and marquee duplicates are aria-hidden so screen readers hear each headline once.

# Replica Specification

## §1 Palette and type

Palette, measured from stylesheet custom properties and rendered computed styles:

- Page field, mid warm grey: #888C8F. This is the dominant background; most sections sit directly on it.
- Primary text and hairlines on the grey field: #FFFFFF, with translucent steps #FFFFFF0D, #FFFFFF1A, #FFFFFF26, #FFF3, #FFF6, and #FFF9 for rules, overlays, and quiet text.
- Dark ground for alternating bands, the gallery, and the footer: #000000, with translucent steps #00000003, #0000000D, and #00000040.
- Deep grey for secondary panels: #191919, with #3A3A3A33 as its translucent step.
- Selection colours: background #000000, text #FFFFFF.

There is no accent hue anywhere; the entire identity is grey, black, and white, with colour arriving only inside the video and image placeholders. Corners are square by default. The single radius gesture is on hover, when card media and buttons round to 20px, that is 1.25rem, over 300ms.

Type uses three families described by character. A condensed grotesque display sans, weight 400, carries the giant marquee headlines at clamp(170px, 21.5px + 14.51vw, 300px) with 0.8em line height and -0.06em letter spacing; the footer wordmark variant reaches clamp(210px, 21.88vw - 14px, 406px). An elegant high-contrast serif carries chapter headings at 40px with 34px line height and -1.2px letter spacing, mini-card headings at 24px with 20.4px line height, and team names at 32px with 27.2px line height; italic serif is used for emphasised phrases inside headings and for the doubled navigation word. A mono-spaced sans carries body copy at 16px with 24px line height and -0.48px letter spacing, almost always uppercase, plus small tag labels. Mobile display headings switch to a bold mono at 32px to 38px. Every section is framed by hairline rules and small square markers at grid intersections; a fixed header height variable of 64px is maintained by script.

## §2 Preloader

On load, a fixed full-viewport overlay in #888C8F sits above everything, body scroll locked, native cursor hidden. A small tag follows the pointer with a progress fill, labelled with a loading word; the tag chases the pointer over 900ms on power2.out, fades in over 300ms, and its fill width eases over 200ms on power1.out as simulated progress advances in random steps of up to fifteen points every 200ms. Centre stage, a geometric mark assembles: the wrapper fades in over 300ms, a horizontal rule draws from the left over 500ms, a vertical rule draws from the bottom over 500ms overlapping by 100ms, a second vertical draws from the top over 500ms, and a second horizontal draws from the right over 500ms, all on power1.inOut. Four small squares pop from scale 0 and 45 degree rotation to rest over 400ms on back.out(1.5), triggered at sixty, forty, and fifty percent progress of their neighbouring rules, the last two staggered by 100ms. The square logo fades in over 1300ms on power1.inOut. The preloader shows for a minimum of 3000ms, then fades out over 300ms on power2.inOut while the main content, held at opacity 0, fades in over 300ms ease-in-out and the loading tag fades away over 300ms. A five-second failsafe forces the reveal if anything stalls. In the replica the preloader is decorative: content must be present in the DOM and reachable if scripts fail.

## §3 Header and navigation

A fixed header, 64px tall, transparent over the grey field, with a backdrop blur of 20px behind it that deepens to 40px on hover and 100px while the menu is open. Left, a small square logo placeholder. Right, a two-line menu button whose lines are 350ms ease-in-out transforms; open state rotates them to 45 and -45 degrees forming a cross. The navigation panel below the header starts at height 0 and opacity 0, opening to its natural height with height transitioning over 400ms ease-in-out and opacity over 300ms ease; closing reverses both, and the panel is pointer-events none while aria-hidden.

Menu contents: a "Models" group with two mini-cards, each showing a small video placeholder about 173 by 105px, a serif heading "Dart, Limited edition" and "Tourer, Luminary edition" at 24px, then plain links "Gallery" and "Team", and a contact email line reading "enquiries@featherline.example, for reservations". Navigation words use a doubled-word roll: each word is split into characters with a 400ms ease-in-out transform transition, and an italic copy of the word sits offset below at translateY(125%) and opacity 0; on hover or active state the italic copy rises to place and opacity 1 over 300ms ease-in-out while the upright copy fades to opacity 0 over 300ms. In capture this produced 43 character transform events at 400ms. On mobile the mini-cards stack and hover states are forced visible below 768px.

## §4 Hero

The hero section is 990px tall, minimum height just under the viewport, with 10px top padding, on the grey field. A full-bleed video placeholder panel, about 1900 by 980px, carries the poster composition: a low three-quarter view of a small open sports car in a pale studio, labelled "Hero video placeholder, muted looping boomerang". Over it, a tag chip near the top carries a small marquee with a three-second base duration. The giant wordmark marquee crosses the middle: the brand name in condensed display type, uppercase, repeating and translating continuously, base duration five seconds scaled by content width, linear, infinite. Below right, a serif heading in a 366px column at 40px: "Be moved — at the speed of lightness", with "lightness" in italic serif. Beneath it, uppercase mono body copy in fictional wording: "Craftsmanship that does not distract, uniting a trinity of driver, road, and machine. Inspired by a rich history, engineered for the future, the Dart and Tourer feature tactile cockpits that define time to become timeless." Hairline rules and square markers frame the composition. The hero fades as a whole over 300ms ease-in-out during the preloader reveal, and its content blocks reveal with the mask treatment described in section 8A.

## §5 Model cards

Two full-viewport sections, 980px each, one per model. Each is a large card with a video placeholder filling most of the frame, a tag marquee chip at the top, a serif heading at 40px, "Dart, Limited edition" then "Tourer, Autograph edition", a price line in uppercase mono written in words, "one hundred and twenty-five thousand credits per reservation", and a "Reserve +" button. Hovering a card fades a hover overlay to opacity 1 over 300ms ease and rounds the media and button corners to 20px over 300ms ease; on touch devices below 768px the overlay and rounded corners are forced on. The second card mirrors the first with its heading column on the opposite side. Card entrances use the card-animation pattern: from opacity 0, translateY(50px), scale 0.85 to rest over 1200ms on power2.inOut when half visible, with an optional per-card delay attribute in milliseconds. Images and video inside cards carry the parallax treatment: the media is scaled to 1.2, 1.3, or 1.4 times the frame height depending on viewport height bands above 900px and 1200px, and scrubs from negative half-overflow to positive half-overflow as the card crosses the viewport, ease none, scrubbed to scroll.

## §6 Philosophy chapters and marquee interlude

A marquee interlude section, 980px, opens the philosophy: stacked condensed lines reading "A new species is born" in mixed case display type, each line a marquee with a three-second base duration, alternating direction, with a bold mono mobile variant at 32px. Then three numbered chapters, 980px each, alternating heading columns left, right, and centre at x positions near 50px, 1475px, and 1000px on desktop. Each chapter has a small mono index, ".01", ".02", ".03", a serif heading at 40px, and uppercase mono body copy. Fictional chapter content:

1. Heading "The lightness doctrine". Body: "Our motto, meaning speed through lightness, is at the core of everything we do. Instead of chasing excessive power, we focus on reducing weight. This makes our cars incredibly responsive and agile, reviving the pure driving pleasure of classic lightweight sports cars."
2. Heading "Creating a new class". Body: "Our Dart weighs just eight hundred and ninety-five kilograms, making it almost half the weight of many modern electric sports cars. This approach not only dramatically improves dynamics but also allows for more compact and energy-efficient batteries."
3. Heading "The soul of a classic, the heart of the future". Body: "Featherline is the spiritual successor to the great lightweight open-top cars of the past, inspired by their less-is-more principle. We combine that heritage with advanced electric technology to create a twenty-first-century sports car, hand-built in small numbers."

Chapter body text uses the binary scramble reveal: characters flicker as random zeroes and ones, updating every 80ms, each character settling after a random delay of up to 600ms plus a 500ms run, triggered on intersection; some labels use the same effect on hover instead. Headings use split-character entrances: characters rise from translateY(150%) and 1 degree rotation, fading in, over a data-set duration, default 500ms, with stagger spread across an amount, default one tenth of the character count in seconds, on power2.out, triggered when the heading centre reaches the viewport bottom. One manifesto paragraph uses the line variant with a 1000ms duration, 800ms stagger amount, and starting opacity 1 so lines slide within their masks without fading.

## §7 Manifesto, featured strip, and sticky gallery

A 1500px manifesto section on the dark ground. A serif paragraph at large size, fictional copy: "Lightness, pursued honestly, speaks not just of modern capability but of nimble agility and near-weightless poise, evoking the effortless thrill that defined the most legendary lightweight sports cars." Below it, a tag chip marquee reading ".As featured in" and a slow logo marquee, base duration ten seconds, carrying six press emblem placeholders in a row, each about 82 to 90px tall. Three numbered sub-chapters follow in a row, serif headings "Adding lightness", "Precision and weight elimination", and "The art of lightweight engineering", each with uppercase mono copy about speed through subtraction, weight removed from every turn and manoeuvre, and safety through low mass. A full-width marquee line repeats a fictional slogan, "Driving like it used to feel, an escape from the mediocre", separated by slashes.

Then the sticky gallery: a 2002px section with a split background, dark for the top half and transparent below, containing a sticky viewport-height stage, followed by four 1000px beats. Gallery image placeholders crossfade on the dark ground while a caption marquee, base duration ten seconds, follows the pointer vertically: the follower fades in over 300ms, chases the pointer over 500ms on power2.out in one mode and 1000ms on power3.out in another, and settles to the top or bottom of its stage over 500ms on power3.out with a 200ms delay as beats change, inactive captions dimming to opacity 0.5 over 300ms. Section and background opacity transitions run 300ms ease-in-out throughout, and content blocks reveal through the mask treatment at 1250ms.

## §8 Vision, team, and footer

A 1500px vision section: giant stacked marquee lines, "A vision born of spirit, forged by reason", three-second base duration, followed by uppercase mono copy: "A steadfast commitment to delivering the antidote to autonomy. A passion anchored in the immutable truths of physics and first principles. The creation of a machine driven by pure spirit and timeless dedication." A team section of the same height lists three fictional people with portrait placeholders and serif names at 32px: "Mara Ellison", "Jonas Keil", and "Priya Nair". Roles are given in small mono labels such as "Founder", "Chief Engineer", and "Design Director".

The footer is 958px on the dark ground. A tag marquee chip reads ".Contacts". Link columns list "Main", "Tourer", "Dart", "Gallery", and "Team". A fictional address block reads "Unit 7, Featherline Works, Millbrook Lane, Ashcombe", followed by two email lines, "enquiries@featherline.example, for reservations" and "press@featherline.example, for media", and a fictional registration line, "Featherline Motorcar Company Limited, company number 00000000". The giant footer wordmark marquee, base duration five seconds, crosses near the bottom in the largest display size. A final info marquee, base duration ten seconds, carries the copyright line with a fictional year, "Climate statement", "Terms and conditions", "Privacy policy", and a maker credit written generically as "Made by an independent studio". The scrollbar is hidden globally; selection is white on black.

## §8A Motion Table

Source labels: CDP rendered means observed in the headless capture; CSS measured means read from the main stylesheet or the injected widget styles; JS literal means read from the widget modules. CDP values win where both exist. The standard capture recorded 84 genuine events and the interact capture 119. Marquee animations reported zero duration at capture time for ten of eleven marquees because duration is computed from cloned content width at runtime; one marquee rendered at 15000ms. Marquee rows therefore cite the data-attribute base durations from the markup and the module formula, stated openly rather than presented as rendered values. GSAP-driven motion produces no discrete CDP animation events, so preloader, split, scramble, card, parallax, and follower rows are JS literal by necessity.

| # | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Source |
|---|---|---|---|---|---|---|
| 1 | Page load | Preloader wrapper, opacity | 0 to 1 | 300ms | power1.inOut | JS literal |
| 2 | Page load | Preloader rules, scaleX and scaleY with origins left, bottom, top, right | 0 to 1, each overlapping the previous by 100ms | 500ms each | power1.inOut | JS literal |
| 3 | Preloader progress thresholds | Four centre squares, opacity, scale, rotation | Scale 0, rotation 45deg to scale 1, rotation 0, last two staggered 100ms | 400ms | back.out(1.5) | JS literal |
| 4 | Page load | Preloader square logo, opacity | 0 to 1 | 1300ms | power1.inOut | JS literal |
| 5 | Pointer move during load | Loading tag position | Chases pointer | 900ms per move | power2.out | JS literal |
| 6 | Simulated progress, every 200ms | Loading tag fill, width | Random steps up to fifteen points to full | 200ms per step | power1.out | JS literal |
| 7 | Load complete, minimum 3000ms shown | Preloader, opacity; main content, opacity | Preloader 1 to 0; main 0 to 1 | 300ms each | power2.inOut; ease-in-out | JS literal and CDP rendered |
| 8 | Scroll and reveal | Sections, dark backgrounds, gallery, containers, opacity | 0 to 1 | 300ms | ease-in-out | CDP rendered, 22 events |
| 9 | Intersection, half visible | Content blocks, mask-size and opacity, mask origin from a nine-position grid, random when unset | Mask 0% 0% and opacity 0 to mask 101% 101% and opacity 1, optional delay attribute | 1250ms | ease-in-out | CDP rendered, 14 events in interact capture |
| 10 | Continuous | Marquee lines, transform | translateX(-50%) to translateX(0), or the reverse for opposite-direction lines, infinite | Base durations 3000ms for tag and headline lines, 5000ms for hero and footer wordmarks, 10000ms for logo, gallery caption, and footer info lines, scaled by cloned content width at runtime; one rendered at 15000ms | linear | JS literal and markup data, with one CDP rendered value |
| 11 | Hover or active | Navigation word characters, transform | Upright word out, italic double from translateY(125%) to place | 400ms characters, 300ms word opacity and position | ease-in-out | CDP rendered, 43 character events |
| 12 | Menu button click | Navigation panel, height and opacity; button lines, rotation | Height 0 to natural, opacity 0 to 1; lines to 45 and -45 degrees | Height 400ms, opacity 300ms, lines 350ms | ease-in-out, ease, ease-in-out | CDP rendered in interact capture |
| 13 | Hover | Card overlay, opacity; card media and button, corner radius | Opacity 0 to 1; radius 0 to 20px | 300ms | ease | CDP rendered in interact capture |
| 14 | Intersection | Split heading characters, translateY, rotation, opacity | translateY(150%), rotation 1deg, opacity 0 or 1 per data attribute, to rest | Default 500ms, stagger amount default one tenth of character count in seconds; manifesto line variant 1000ms with 800ms stagger amount | power2.out | JS literal |
| 15 | Intersection, or hover for labelled items | Scramble text, character content | Random zeroes and ones flickering every 80ms, settling per character | 500ms run plus random delay up to 600ms per character | Stepped, no easing | JS literal |
| 16 | Intersection, half visible | Cards, opacity, translateY, scale | Opacity 0, translateY(50px), scale 0.85 to rest, optional delay attribute | 1200ms | power2.inOut | JS literal |
| 17 | Scroll, scrubbed | Card and gallery media, translateY | Negative half-overflow to positive half-overflow, media scaled 1.2, 1.3, or 1.4 by viewport height band | Scrubbed across the element crossing the viewport | none | JS literal |
| 18 | Pointer move in gallery | Caption follower, position and opacity | Fades in, chases pointer, settles to stage top or bottom with inactive captions at opacity 0.5 | Fade 300ms, chase 500ms or 1000ms, settle 500ms with 200ms delay | power2.out, power3.out | JS literal |
| 19 | Continuous | Small status spinner, rotation | Full turn loop | 800ms, infinite | linear | CSS measured |
| 20 | Hover | Links and buttons, background-color and colour | Surface shift | 100ms | Default ease | CSS measured |
| 21 | Hover | Generic interactive elements, all properties and opacity | State shift | 300ms | Default ease | CSS measured |
| 22 | Hover | Text links, text-decoration-color | Underline colour shift | 200ms | Default ease | CSS measured |
| 23 | State change | Sliding indicators, transform | Slide to place | 350ms | ease-in-out | CSS measured |
| 24 | Page scroll | Whole page, smooth scrolling | Inertial smoothing, lerp 0.1, wheel and touch multipliers 1 | Continuous | Lerp-based | JS literal |

Implementation library: use GSAP with ScrollTrigger, or the free equivalent of a tween engine plus intersection observers, for rows 1 to 7, 14, 16, 17, and 18; CSS keyframes cover rows 10 and 19; CSS transitions cover rows 8, 9, 11, 12, 13, and 20 to 23; a small script covers row 15; Lenis or an equivalent free smooth-scroll helper covers row 24. Scroll behaviour: reveals fire once, parallax is scrubbed with no smoothing beyond the page-level lerp, and the gallery stage is sticky while its four beats scroll past. Reduced-motion fallback: rows 5, 6, 10, 15, 17, 18, and 24 disable; rows 1 to 4 collapse to an instant reveal with no minimum display time; rows 8, 9, 11, 14, and 16 resolve instantly; hover rows shorten to 0ms.

## Responsive

Breakpoints measured in CSS: max-width 991px, 767px, and 479px, with min-width steps at 768px, 1280px, 1440px, and 1920px, plus a max-height 600px guard for the open menu. At 390 by 844px the rendered capture shows no horizontal overflow, total height about 13142px, and the giant wordmark still large at about 120px. Below 991px chapter heading columns stop alternating and stack left-aligned, the menu mini-cards stack, and hover overlays are forced visible on touch. Below 767px display headlines switch to the bold mono mobile variant at 32px to 38px, model cards keep full-viewport height with heading and price stacked over the media, the featured logo marquee keeps its ten-second base duration, and the gallery follower disables in favour of a static caption. Below 479px tag chips shrink, footer columns stack, and the footer wordmark marquee remains the dominant closing gesture. The preloader mark scales down proportionally and the loading tag stops following the pointer on touch, sitting centred instead.

## What does not exist

- No light theme and no accent colour; grey, black, and white only outside media placeholders.
- No cookie banner, consent wall, newsletter pop-up, or chat widget in the captured state.
- No working reservation flow, configurator, account system, or checkout; Reserve buttons are visual.
- No visible scrollbar at any width.
- No real car photography, video files, press logos, portraits, or people; every such element is a labelled placeholder or a fictional name from this specification.
- No horizontal scroll at any measured width, despite the constant marquee motion.
- No sound, and video placeholders never imply audio.

## Build

Build a single page with semantic landmarks: preloader overlay, fixed header with navigation panel, main containing hero, two model cards, marquee interlude, three philosophy chapters, manifesto, sticky gallery with four beats, vision, and team sections, then footer. Use CSS custom properties for the palette in section 1 and the 64px header height variable maintained by script. Marquees clone their list content until the line exceeds twice the container width, set animation duration from the base data duration scaled by cloned width, and mark clones aria-hidden. Split headings into character spans at runtime, preserving the original text for assistive technology. The scramble effect must restore exact final text and never run under reduced motion. All placeholder boxes are divs with role img, an aria-label, and a visible centred label describing the intended media and its muted looping behaviour where relevant. No external requests of any kind: no fonts, images, video, scripts, or stylesheets from a network. System font stacks only, described by character in section 1.

## Verify

- Header fences carry the fictional title, the exact sourceUrl, a valid siteType, author agot, and five comma-separated tags on one line.
- The fictional brand, models, people, places, and prices differ from any real ones; amounts are words with no currency symbols or codes.
- Desktop height is near 18362px and mobile near 13142px with no horizontal overflow at 390px.
- Preloader assembles rules at 500ms on power1.inOut, squares pop at 400ms on back.out(1.5), shows at least 3000ms, and fades over 300ms.
- Marquee base durations read 3000ms, 5000ms, and 10000ms by line type, linear and infinite, with clones aria-hidden.
- Navigation characters transition transform over 400ms ease-in-out and the italic double rises over 300ms.
- Menu panel height transitions over 400ms ease-in-out with opacity at 300ms, and button lines rotate over 350ms.
- Content blocks reveal through mask-size and opacity over 1250ms ease-in-out.
- Cards enter from opacity 0, translateY(50px), scale 0.85 over 1200ms on power2.inOut at half visibility.
- Scramble text flickers every 80ms and settles within 500ms plus up to 600ms random delay, restoring exact text.
- Reduced motion stops marquees, scramble, parallax, follower, and smooth scrolling.
- Every media area is a labelled placeholder and the page makes zero external requests.
