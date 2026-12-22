---
title: Voltine — Clean Energy, Six Flavours
sourceUrl: https://www.ciaoenergy.com/
siteType: Food & Drink
author: agot
tags: energy drink, flavour carousel, 3d can, video backgrounds, loader
foreignCopy: true
---

# Voltine — Clean Energy, Six Flavours

## Role

You are a senior front-end engineer and motion designer building a single-page product site for a fictional sparkling energy drink with six fruit flavours. The page is a showroom, not a shop: a loader with a percentage counter, a full-screen flavour carousel with a rotating three-dimensional can and looping video backgrounds, a benefits sequence, a frequently-asked-questions block, and a newsletter capture. You care about black grounds, flavour-driven colour that floods the whole interface, huge uppercase type, smooth scrolling, and exact measured motion values rather than decorative guesses.

## Goal

Build one self-contained page that recreates the reference homepage structure and behaviour: a video loader counting to one hundred percent, a fixed heads-up display with sound toggle, language switch, menu, and contact actions, a six-flavour hero carousel whose primary and secondary taste colours retint the interface and the can, a scroll prompt, six flavour profile panels, four benefit sections that each cross out an unwanted ingredient, an argument section, a full-range section, nine questions with answers, a closing statement, and a newsletter form with a compact footer. All copy, flavour names, claims, and links in your build are invented for the fictional brand in the title above. The can and flavour imagery are labelled placeholder treatments, never copied or hotlinked assets, and the looping backgrounds are muted placeholder video panels.

## Rules

- Invent every word of visible copy, in English. Do not reuse any real brand name, flavour name, slogan, ingredient claim, statistic, question, or sentence from the reference, and do not carry over its French copy. The only place the reference address may appear is the sourceUrl field in the header of this specification, and it must never appear in the built page.
- Use placeholder boxes and panels with short text labels for the can render, flavour photography, and poster frames. A placeholder states what belongs there, for example a rotating can placeholder tinted with the active flavour colours, and keeps the aspect ratio and layering specified below.
- Every email address and link in the built page uses the reserved example domain, written so the address is never the final token of a sentence. Write amounts and counts in words or plain numerals with no currency symbol and no currency code anywhere on the page.
- Motion values in section 8A are measured, not decorative guesses. Implement them as written, including durations in milliseconds, delays, staggers, and easing names. Rows labelled CSS-measured or JS-measured were read from served code rather than triggered in a rendered session, so implement them faithfully but do not invent extra states around them.
- Honest evidence note for the builder: this specification was assembled from fetched homepage HTML, CSS, and JavaScript plus rendered capture sessions that loaded the page, scrolled it in steps, and recorded the animations the browser actually started. There was no freehand live browsing session. The flavour colour transitions, benefit icon state transitions, and subhead icon transitions were recorded rendered. The larger choreography runs on a JavaScript animation library driven by requestAnimationFrame, which the rendered capture does not record as browser animation events, so those rows are labelled JS-measured from the served script literals, including durations, easings, and staggers. The three-dimensional can is a WebGL scene; its rotation and tint behaviour are described from the served module code and initial rendered state, not from frame-by-frame sampling. Hover and click sessions timed out or closed early under the heavy video and WebGL payload, so menu opening, carousel arrows, and question expansion are described from code, not from operated states. The loader percentage was observed at zero and ninety percent in rendered text.
- Reduced motion is a first-class requirement, not an afterthought. Every animated row in section 8A names its reduced-motion fallback, and the global rule in the Responsive section applies on top of each row. The reference ships no reduced-motion branch that could be found in its served CSS, so your build adds one rather than copying that omission.

## §1 Palette and type

Base palette, sampled from rendered computed styles and served custom properties:

- Page background pure black `#000000`; body text pure white `#ffffff`.
- Neutral ramp for borders, muted text, and form surfaces: `#eeeeee`, `#cccccc`, `#aaaaaa`, `#666666`, `#444444`, `#222222`.
- White at 20 percent opacity for hairline borders on black; white at 0 percent for transparent gradient stops.

Flavour colour pairs, measured from the carousel slides. Each pair retints the interface custom properties and the can environment when its flavour becomes active, in this order:

- Flavour one: primary `#3d2b68`, secondary `#9089d3`.
- Flavour two: primary `#27326b`, secondary `#00a6e2`.
- Flavour three: primary `#024a44`, secondary `#71bd96`.
- Flavour four: primary `#ba5200`, secondary `#efb36b`.
- Flavour five: primary `#9b0984`, secondary `#e6a0e8`.
- Flavour six: primary `#800035`, secondary `#ff659d`.

The resting default before any slide change is primary `#800035` with secondary `#ff659d`. Colour changes animate over 600ms ease-in-out on the two custom properties, recorded rendered, so gradients, icons, and the can tint cross-fade together instead of snapping.

Type system: one geometric-humanist sans family for both headings and body, with Arial as fallback. The hero headline renders at 71.97px on a 1920px viewport and 35px at 390px, uppercase, tight leading. Flavour names, benefit headings, and the questions heading are large uppercase display lines, often split across two lines with masked line and character reveals. Body copy is white on black at a comfortable reading size, sentence case, inside narrow measures. Heads-up display labels, the scroll prompt, and footer links are small uppercase meta text with wide letter spacing. The loader percentage is large tabular numerals.

Layout constants: full-viewport hero and flavour panels, black ground throughout, flavour video backgrounds filling their panels edge to edge, a fixed heads-up display above all sections, and breakpoints at 991px, 767px, and 479px in the served stylesheet.

# Replica Specification

## §2 Loader

The page opens on a loader: a muted, looping, autoplaying placeholder video panel filling the screen, a percentage counter climbing from zero to one hundred, and the brand headline held behind it. The counter is partly theatrical, advancing on a timed fake-progress routine while assets load, then completing when the scene is ready. Sound starts with an on-off toggle in the heads-up display; audio never plays without a user gesture in your build, whatever the toggle label says. When loading finishes, the loader exits, smooth scrolling unlocks, and the hero carousel becomes interactive. Keep the loader skippable by time alone: it must never trap a visitor whose video fails.

## §3 Heads-up display and menu

A fixed heads-up display frames every section: sound toggle and language switch at one corner, a menu button, a contact action, and the fictional wordmark. The menu opens a full-screen overlay listing invented destinations for the range, benefits, questions, and newsletter, plus social placeholder links and a copyright line. Language options are decorative in your build; both keep the invented English copy. The display stays legible over every flavour video, using white text and the active taste colours for accents.

## §4 Flavour carousel hero

The hero is a six-slide carousel, one slide per flavour, each with a full-bleed muted looping placeholder video background, a poster placeholder, the flavour name in huge uppercase type, and one short invented paragraph. A three-dimensional can placeholder sits centre stage above the video, tinted by the active flavour pair, and a scroll prompt invites the visitor downward. Navigation includes arrows, pagination, pointer dragging, and keyboard support; changing slide retints the interface over 600ms ease-in-out, swaps the active video, and updates the can tint. Only the active video plays; inactive videos stay paused on their posters. A gradient wash in the taste colours sits between video and type so white text always passes contrast.

## §5 Flavour profiles

Below the hero, six profile panels repeat the flavours in order, each with the flavour name and two invented sentences describing its character, for example an exotic burst, a tropical pause, the most refreshing of the range, a floral softness, a garden-fruit balance, and a sunny duo. Panels alternate alignment, keep the black ground, and let the taste colours carry the accent. Headings reveal with masked lines as they enter.

## §6 Benefits sequence

Four benefit sections follow, each built on a crossed-out unwanted ingredient: an invented claim such as eleven grams of sugar crossed out in favour of less sugar, artificial flavourings crossed out for natural flavourings, synthetic caffeine crossed out for coffee-bean caffeine, and synthetic sweeteners crossed out for a plant-derived sweetener. Each section pairs a large two-line uppercase heading with one invented explanatory paragraph and an icon in a bordered wrapper. A benefits navigation of icon buttons tracks the active section; the active and current icon states transition border colour over 200ms and colour plus box shadow over 400ms, both ease, recorded rendered. Subhead icons transition background colour over 400ms ease.

## §7 Argument, full range, questions, newsletter, footer

An argument section makes the case for the recipe with animated line artwork that draws in and out on scroll. A full-range section shows all six flavours together as a row or grid of can placeholders in their taste colours. The questions section carries nine invented questions with answers covering what makes the drink different, carbonation, sugar and calorie content in plain numerals, vitamins, colourings, taurine, who should avoid caffeine, where it is bottled, and storage after opening; answers expand in place. A closing statement section leads into the newsletter block: an invented invitation, an email field, a subscribe button, a privacy note, and success and error messages. The footer is compact: copyright line, social placeholder links, and invented legal links, all on the example domain.

## §8A Motion Table

Evidence key: CDP-rendered means the animation was recorded starting in a rendered capture session. CSS-measured means the value was read from served stylesheets. JS-measured means the value was read from served script literals, which is where the requestAnimationFrame choreography lives. Unmeasured rows are named so the builder does not invent timings for them.

| # | Element and trigger | Property, from to | Duration, delay, stagger | Easing | Evidence | Reduced-motion fallback |
|---|---|---|---|---|---|---|
| 1 | Interface taste colours, flavour slide becomes active | the two taste custom properties between the previous and next flavour pairs | 600ms, delay 0ms, debounced 150ms after slide change | ease-in-out | CDP-rendered in load and document-ready sessions; debounce JS-measured | colours change instantly |
| 2 | Benefit icon wrapper, becomes active or current | border colours on four sides | 200ms, delay 0ms | ease | CDP-rendered, repeated across icon states | instant state change |
| 3 | Benefit icon wrapper, becomes active or current | colour and box shadow | 400ms, delay 0ms | ease | CDP-rendered | instant state change |
| 4 | Subhead icons, state change on scroll | background-color | 400ms, delay 0ms | ease | CDP-rendered, four transitions | instant state change |
| 5 | Section opacity fades, entering | opacity 0 to 1 | 400ms, delay 0ms | ease | CDP-rendered, two transitions; matching opacity 400ms declaration CSS-measured | content visible immediately |
| 6 | Headline line and character reveals, section entry | masked lines and characters rising into place | 400ms to 900ms per element, staggers of 40ms, 50ms, 80ms, 100ms, 150ms, and 250ms depending on block | power2.out, power3.out, power4.out, and one back.out(2) accent | JS-measured duration, ease, and stagger literals across the served script; not recorded rendered because the library animates outside browser animation events | text shown whole, no masking |
| 7 | Carousel text change, slide change | outgoing flavour text fades and shifts, incoming text reveals | 300ms to 600ms, stagger 80ms to 100ms | power2.inOut and power2.in | JS-measured | text swaps instantly |
| 8 | Menu overlay open and close | overlay height and link reveal | 500ms to 800ms | power3.inOut and power2.inOut | JS-measured; menu was not operated in capture | overlay appears and disappears instantly |
| 9 | Loader percentage and exit | counter zero to one hundred, then loader fades and hero enters | counter paced by asset readiness with a fake-progress routine; hero entry 900ms to 1200ms, one 2500ms ambient move | power2.inOut, power3.out | percentage observed at zero and ninety in rendered text; durations JS-measured | loader dismissed immediately, hero static |
| 10 | Scroll-triggered section timelines | headings, icons, and artwork play on entry and reverse on exit, trigger start bottom bottom or top bottom to bottom top | 400ms to 600ms per tween | power2.inOut, power1.inOut | JS-measured scroll trigger configuration with play, reverse toggle actions | final states shown, no reversal |
| 11 | Argument line artwork, scroll entry and exit | stroke drawing in, then out | 800ms to 1500ms | power2.inOut | JS-measured | artwork shown fully drawn |
| 12 | Smooth scrolling, whole page | eased scroll position following wheel and touch, infinite loop structure with sections wrapping | continuous; library defaults with automatic animation frame disabled and driven by the page render loop, touch sync enabled | library easing | JS-measured configuration; rendered page carried the smooth-scroll classes | native scrolling, no smoothing, no wrap |
| 13 | Three-dimensional can, continuous and on slide change | rotation, float, and environment tint between flavour pairs | continuous render loop; tint follows the 600ms colour transition | linear rotation; ease-in-out tint | JS-measured module code with post-processing passes; frame timing unmeasured | static can placeholder in the active colours |
| 14 | Buttons, links, and form fields, hover and focus | colour 200ms; background-color and colour 100ms; border and background-color 400ms; box shadow 200ms; colour 400ms with border-color 200ms and box shadow 400ms; font-size and transform 200ms on one growing label | as listed, delay 0ms | default ease where unstated | CSS-measured | instant state change |
| 15 | Loading spinner, if shown | rotation | 800ms, infinite | linear | CSS-measured | static indicator or none |

Library note: the reference combines a JavaScript animation library with scroll triggers and text splitting, a smooth-scroll library, and a WebGL renderer with bloom and antialiasing passes. Free equivalents exist for each layer; whichever you choose, keep the measured durations, easings, and staggers above, drive smooth scrolling from the same render loop as the can, and pause off-screen videos. Scroll behaviour: section timelines play and reverse with scroll direction rather than scrubbing, the carousel is pointer and keyboard driven rather than scroll driven, and the page structure loops infinitely under smooth scrolling in the reference; your build may end at the footer instead, provided the wrap is not faked with duplicated content.

## Responsive

Desktop reference viewport 1920 by 1000 renders the page at 14457px tall; a 390 by 844 mobile emulation renders 12077px tall with no horizontal overflow, scroll width equal to the 390px viewport. The hero headline drops from 71.97px to 35px. Breakpoints in the served stylesheet sit at 991px, 767px, and 479px. Below 991px the heads-up display compacts, flavour panels stack, and the can placeholder shrinks above the flavour name; below 479px meta labels shorten and pagination moves under the carousel. Touch dragging drives the carousel on mobile, and the can render uses a capped pixel ratio for performance. Global reduced-motion rule: under prefers-reduced-motion reduce, dismiss the loader at once, stop smooth scrolling and the infinite wrap, freeze the can, pause background videos on their posters, show all masked text whole, and make every colour and state transition instant, while keeping all content and actions available.

## What does not exist

No prices, shop, cart, checkout, or stock indicator appear on the homepage. No account, login, or age gate was observed. No blog, press section, retailer list, or map was observed. No light theme exists; the ground is black throughout. The flavour paragraphs inside the carousel slides are placeholder filler in the reference itself, so no real tasting copy exists there to recreate. Sound is present as a toggle but no audio content was captured. The menu overlay, carousel arrows, and question expansion were not operated in capture, so their exact open states are described from code only. No reduced-motion branch was found in the served CSS.

## Build

Build a single self-contained page with semantic landmarks: header for the heads-up display, main, and footer; one h1 for the brand headline; flavour names as headings inside carousel slides with proper carousel roles, aria-live announcements for slide changes, and keyboard arrow support. Use CSS custom properties for the taste pair so one 600ms transition retints every accent, labelled placeholder panels for videos with poster labels, and a can placeholder whose tint follows the active pair. Keep every link on the example domain and every word of copy invented in English. The loader must dismiss on a timer even if media fails, content must never depend on an animation completing to become visible, and the page must remain readable with JavaScript disabled, showing the first flavour and all sections in order.

## Verify

Check the built page at 1920 by 1000 and 390 by 844: no horizontal overflow, hero headline near 72px and 35px respectively, loader counting and dismissing, six flavours cycling with the interface retinting over 600ms ease-in-out, only the active background video playing, four benefit sections with icon state transitions at 200ms and 400ms, nine questions expanding, and the newsletter form showing success and error states. Emulate reduced motion and confirm the loader, smoothing, can rotation, and masked reveals all rest while content stays complete. Search the built page for the reference brand, its flavour names, its French copy, and any non-example email domain, and confirm zero matches. Confirm no currency symbol or code appears anywhere.
