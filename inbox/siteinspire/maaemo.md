---
title: Northfjord Table — A Seasonal Tasting Room
sourceUrl: https://maaemo.no/
siteType: Food & Drink
author: agot
tags: restaurant, tasting menu, minimal, fullscreen, reservations
---
# Northfjord Table — A Seasonal Tasting Room

## Role

You are a senior front-end engineer recreating a single, near-empty restaurant homepage: a full-viewport black stage, a centred wordmark, three small star marks beneath it, and four quiet text links pinned to the corners. Work only from the measurements in this specification. Every name, line of copy, and detail below is fictional. Do not add real restaurant names, real chef names, real cities, real booking services, real guide or award branding, external fonts, external images, or links to real services.

## Goal

Build one viewport-height page for Northfjord Table, a fictional seasonal tasting room. The entire experience is restraint: black background, white serif-style lettering, a slow choreographed entrance in which the corner links slide in from above and below, the background image fades up, the wordmark rises and fades in, and finally three star marks appear. There is no scrolling content on the homepage, no menu list, no prices, no photographs beyond one full-bleed background placeholder, and no footer. The four corner links are the whole navigation: Information and Reservations at the top, Gift cards and Contact at the bottom. Hovering a link dims it from white to mid grey over 200ms. That is the site; resist adding anything else.

## Rules

- One self-contained page, exactly one viewport tall, with body overflow hidden so the page never scrolls at any size.
- No external assets. The background is a labelled placeholder panel with a dark photographic-style gradient; the wordmark and stars are inline SVG or styled text drawn in code.
- Use the exact hex values, pixel sizes, millisecond timings, and easing names given. Entrance timings come from script literals and are labelled as such.
- Fictional copy only. Any contact address uses the reserved example domain, for example table@northfjord.example, placed mid-sentence and never at the end of a sentence before a full stop.
- No currency symbols or currency codes anywhere. If a gift card value must be mentioned, write the amount in words.
- Respect reduced-motion preferences: the entrance choreography collapses to an immediate, fully visible final state with no sliding or fading.
- Links must be real anchors with visible focus states that mirror the hover dimming.
- No video element exists on the reference homepage, so add none. No cookie banner, no pop-up, no chat widget, no social icons.
- The page must work at 390 by 844 with no horizontal overflow; the measured reference had a 390px scroll width and an 844px height there, exactly one viewport.

## Replica Specification

The reference homepage is a fixed, non-scrolling stage. The document body is absolutely positioned, 100 percent wide and tall, overflow hidden, black background #000000, white text #ffffff, base font size 20px (1.25em on a 16px root), line-height 1.4. A header layer covers the full height with pointer events disabled except on the links themselves, stacked above the background image. Two horizontal bars, top and bottom, hold the corner links. The centre holds the wordmark and, beneath it, three star marks. A visually hidden top-level heading carries the restaurant name for assistive technology at 20px.

Evidence labels: CDP means recorded rendered in a headless browser session at 1920 by 1000 with a scripted pointer pass, plus a 390 by 844 mobile pass. CSS means measured in the served stylesheet. JS means read from served script literals. The entrance choreography is driven by a script animation library writing inline styles frame by frame, so it produces no browser animation events; the recording therefore captured only the four link hover transitions, seven events in total including hover-out returns. Entrance values below are JS-measured and labelled honestly rather than claimed as rendered recordings. No live, human-operated browser session was available during measurement.

## §1 Palette and type

Palette, measured from the served stylesheet:

- Stage black: #000000. Text white: #ffffff.
- Link hover grey: #b4b4b4. Secondary grey text: #727272. Hairline grey: #c4c4c4.
- Panel off-white, used by the off-canvas menu on other pages: #f8f8f8. Pale grey: #e6e6e6.
- Charcoal steps for article pages, not needed on the homepage but part of the system: #262626, #222222, #1a1a1a, #121212, #111111.
- Accent colours present in the wider stylesheet: muted red #d16c61, deep red #8f2e24, success green #1a7f42, pale blue #8acfdd. None of these appear on the homepage stage; keep the stage strictly black, white, and grey.

Type:

- One custom serif-style family in regular and italic, weight 400 only. Substitute a local Georgia-style serif stack; do not load the original typeface.
- Body base: 20px, line-height 1.4.
- Corner links: 16px at every width, white, no underline, 30px horizontal margin from the screen edge.
- Wordmark: drawn as SVG paths, 70px tall on small screens, 110px tall from 720px up, width 100 percent of its centred container, fill current colour white.
- Star marks: three identical ornamental star shapes in a row, total width 95px and height 27px on small screens, 130px by 44px from 720px up, fill #ffffff.
- The visually hidden heading is 20px. A subtitle line under the wordmark exists in the stylesheet at 16px, rising to 20px from 720px up, but no subtitle element is present in the homepage markup; do not render one.

Layout measurements:

- Top and bottom bars: 72px tall on small screens, 80px from 720px up, 110px from 1200px up. On the homepage their background is transparent; the black stage shows through.
- Wordmark container: absolute, top 50 percent, translated up by half its height, with a negative top margin of 46px on small screens and 51px from 720px up, so the wordmark sits slightly above true centre to leave room for the stars.
- Stars container: absolute, top 50 percent, full width, centred text, top margin 40px on small screens and 80px from 720px up.
- Background image block: absolute, full width and height, image object-fit cover, centred.

## §2 The stage and background

The stage is a single relative container filling the viewport. Its background layer is a full-bleed placeholder panel labelled Seasonal produce, dark and photographic in feel: build it from layered CSS gradients in near-black greens and browns, for example a radial highlight at 30 percent from the left over a base of #000000, dark enough that white text stays perfectly legible. The panel starts at opacity 0 when scripting is available and fades to full opacity over 800ms after a 300ms delay with linear easing, a script-measured value. Without scripting, and under reduced motion, it is simply visible. The panel carries no text, no caption, and no controls. It must never cause scrolling: the body clips everything.

An important honesty note: in the served homepage markup the background image element itself is not present as a visible photograph; the image block is an empty container that the entrance script fades in, and the stage reads as pure black with white lettering. Recreate that reading: a near-black placeholder so dark it is almost indistinguishable from the stage, labelled only for the builder in code comments, with no visible label text on screen. If you prefer a visible placeholder label during development, remove it for the final state.

## §3 Corner navigation

Four links, one per corner, inside the top and bottom bars:

- Top left: Information.
- Top right: Reservations.
- Bottom left: Gift cards.
- Bottom right: Contact.

Each link is 16px white text, absolutely positioned 30px from its side edge, vertically centred in its bar. All four point to fragment placeholders on the same page, for example #information, #reservations, #gift-cards, and #contact. There are no other navigation elements on the homepage: no menu button, no logo link in the bars, no language switcher. The header layer itself ignores pointer events; only the links receive them, so the centre of the stage is inert.

Hover and focus behaviour, recorded rendered: colour transitions from #ffffff to #b4b4b4 over 200ms with ease-out, and back over the same 200ms ease-out when the pointer leaves. The recording captured seven such transitions across the four links during a scripted hover pass, two each for Information, Reservations, and Gift cards including their returns, and one for Contact. The underlying stylesheet rule is a global anchor transition of colour 200ms ease-out, with a hover colour of #b4b4b4 for these corner links specifically.

Entrance: the top bar starts translated 100px above its resting place and the bottom bar 100px below, both fully opaque, and both slide to rest over 1400ms after a 500ms delay with a quartic ease-out, a script-measured value. The bars are transparent, so the visible effect is the four links gliding in from the top and bottom edges. Under reduced motion the links are simply present.

## §4 Wordmark and stars

The wordmark is the fictional name Northfjord Table set as large letterforms, centred, white, 70px tall on small screens and 110px tall from 720px up. Build it as styled text in the serif stack with generous letter spacing, or as inline SVG paths if you prefer; either way it must read as a quiet, widely tracked wordmark, not a logo badge. There is no tagline beneath it.

Entrance, script-measured: the wordmark starts 50px above its resting position at opacity 0. After a 1600ms delay it fades to full opacity over 1100ms linear, while simultaneously settling down to rest over 1600ms with a quintic ease-out. The two tracks share the same delay, so the fade completes 500ms before the movement fully settles. The centre block as a whole, wordmark and stars together, starts at opacity 0 in the stylesheet when scripting is available, which prevents any flash before the script runs.

Beneath the wordmark, three identical ornamental star marks in a row, white, 95px wide in total on small screens and 130px from 720px up, positioned with a 40px or 80px top margin from the centre line. Entrance, script-measured: the stars fade from opacity 0 to 1 over 1000ms linear after a 2500ms delay, the last element to arrive. No text accompanies the stars; do not add a guide name, a year, or the word stars anywhere visible. For assistive technology, give the star row an aria-label such as Three star marks, and keep the visually hidden heading as the page title.

## §5 Entrance choreography

The full entrance is a single scripted timeline with no user input. In order:

1. At 300ms, the background panel begins fading in over 800ms linear, completing at 1100ms.
2. At 500ms, the top and bottom bars begin sliding to rest over 1400ms quartic ease-out, completing at 1900ms. The top bar travels from 100px above rest; the bottom bar from 100px below.
3. At 1600ms, the wordmark begins fading in over 1100ms linear and settling from 50px above rest over 1600ms quintic ease-out, completing at 2700ms and 3200ms respectively.
4. At 2500ms, the stars begin fading in over 1000ms linear, completing at 3500ms.

Total choreography: three and a half seconds from load to stillness. After that, nothing on the page moves except link hover colour. There is no looping animation on the homepage, no parallax, no scroll effect, because there is no scroll. Implement the timeline with the Web Animations API or CSS animations with delays and backwards fill; either reproduces the script-measured values exactly. The original uses a general-purpose animation library writing inline transforms each frame; a free equivalent is the Web Animations API, which needs no library at all. Under reduced motion, skip the timeline entirely and render the final state immediately. Also render the final state if scripting is unavailable, by only applying the initial hidden states from script or behind a scripting-available class, exactly as the reference stylesheet does with its js-gated opacity rules.

Easing translations for implementation: linear is linear. Quartic ease-out corresponds to cubic-bezier(0.165, 0.84, 0.44, 1). Quintic ease-out corresponds to cubic-bezier(0.23, 1, 0.32, 1). These are the standard equivalents of the named curves in the script literals.

## §6 What the linked pages would hold

The homepage links to four destinations that are not part of this recreation, but the builder should understand their weight so the homepage stays correctly empty. Information holds the story of the kitchen, its focus on a complete experience and the relationship between raw produce and the finished plate. Reservations hands off to an external booking flow; in this recreation it is a fragment placeholder only. Gift cards leads to a small shop page. Contact holds address and enquiry details; in this recreation, if a contact line is ever shown, it reads Write to table@northfjord.example for private dining enquiries, with the address mid-sentence. None of these pages, forms, or flows are to be built. The homepage must not preview menus, dishes, dates, or prices.

## §7 Stylesheet system beyond the homepage

The served stylesheet contains a full article and shop system that the homepage never uses. Record it here so the recreation is honest about scope, and do not build any of it: an off-canvas menu panel 170px wide on small screens and 450px wide from 720px up, sliding from off-screen right when targeted, with 28px links rising to 38px; article headers 1500px tall with a description block at 21px; frontpage article lists with large ingress text at 1.4em rising to 1.9em, image wrappers, and a hover wash at 20 percent white fading in over 600ms ease; a lightbox with control buttons; checkout checkboxes and radio buttons with 200ms ease-out opacity ticks; a footer with a to-top button whose arrow fill and position transition over 200ms ease-out; and a loader whose two halves slide sideways 6px on small screens or 16px from 720px up over 500ms with cubic-bezier(0.645, 0.045, 0.355, 1). None of these elements exist in the homepage markup. The loader in particular must not be added: the homepage entrance has no spinner, and the recording captured no loader artefact.

## §8A Motion Table

Evidence key: CDP rows were recorded rendered in a headless browser at 1920 by 1000 with scripted hover, plus a 390 by 844 mobile pass; the recording totalled seven events, all link colour transitions, with no consent, loader, spinner, or skeleton artefacts to exclude. JS rows are script literals from the served bundle; the entrance library animates inline styles per frame and emits no browser animation events, which is why the entrance does not appear in the recording. CSS rows are stylesheet measurements for states absent from the homepage.

| # | Source | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced-motion fallback |
|---|---|---|---|---|---|---|---|---|---|
| 1 | CDP | Hover or focus | Corner links colour | #ffffff to #b4b4b4, and back on leave | 200ms, no delay, seven recorded transitions | ease-out | No scroll exists | CSS transition; no library needed | Instant colour change |
| 2 | JS | Page load | Background panel opacity | 0 to 1 | 800ms, delay 300ms | linear | No scroll exists | Animation library in the reference; free alternative Web Animations API or CSS animation | Panel visible immediately |
| 3 | JS | Page load | Top bar transform | translateY minus 100px to 0, opacity held at 1 | 1400ms, delay 500ms | Quartic ease-out, cubic-bezier(0.165, 0.84, 0.44, 1) | No scroll exists | Animation library; free alternative Web Animations API | Bar at rest immediately |
| 4 | JS | Page load | Bottom bar transform | translateY plus 100px to 0, opacity held at 1 | 1400ms, delay 500ms | Quartic ease-out, cubic-bezier(0.165, 0.84, 0.44, 1) | No scroll exists | Animation library; free alternative Web Animations API | Bar at rest immediately |
| 5 | JS | Page load | Wordmark opacity | 0 to 1 | 1100ms, delay 1600ms | linear | No scroll exists | Animation library; free alternative CSS animation with backwards fill | Visible immediately |
| 6 | JS | Page load | Wordmark transform | translateY minus 50px to 0, relative to its centred position | 1600ms, delay 1600ms | Quintic ease-out, cubic-bezier(0.23, 1, 0.32, 1) | No scroll exists | Animation library; free alternative Web Animations API | At rest immediately |
| 7 | JS | Page load | Star marks opacity | 0 to 1 | 1000ms, delay 2500ms | linear | No scroll exists | Animation library; free alternative CSS animation | Visible immediately |
| 8 | CSS | Hover | Article list image wash opacity, absent from homepage | 0 to 1, white at 20 percent | 600ms, no delay, only from 720px up | ease | Article pages only | CSS transition | Instant |
| 9 | CSS | Loading state | Loader halves transform, absent from homepage | translateX 0 to minus 6px and plus 6px, or minus 16px and plus 16px from 720px up | 500ms | cubic-bezier(0.645, 0.045, 0.355, 1) | Overlay only | CSS keyframes | No loader shown |
| 10 | CSS | Hover | Footer to-top arrow fill and position, absent from homepage | Fill colour and top offset change | 200ms | ease-out | Article pages only | CSS transition | Instant |
| 11 | CSS | State change | Checkout tick opacity, absent from homepage | 0 to 1 | 200ms | ease-out | Shop pages only | CSS transition | Instant |
| 12 | CSS | Menu targeted | Off-canvas panel right offset, absent from homepage | Off-screen right to 0, panel 170px or 450px wide | No transition declared; the offset changes instantly in the served CSS | Not stated | Fixed panel | CSS target selector; free alternative a class toggle | Instant, already the case |
| 13 | JS | Article page load | Article heading and scroll block opacity and transform, absent from homepage | translateY 40px to 0, opacity 0 to 1 | Opacity 1000ms delays 200ms and 300ms; movement 1400ms same delays | linear for opacity, quartic ease-out for movement | Article pages only | Animation library; free alternative Web Animations API | Visible immediately |
| 14 | CSS | Autofill | Form fields background colour, absent from homepage | Held unchanged | 0ms | Not stated | Forms only | CSS transition | Not applicable |

Global stylesheet census for honesty: twenty-two transition declarations in total, fifteen of them at 200ms, three at 600ms, easings split between ease-out, ease, and linear, and no keyframe animation on any homepage element. The homepage motion is exactly rows one to seven.

## Responsive

Breakpoints measured in the served stylesheet, converted from em at a 16px root: 576px, 720px, 992px, 1200px, 1328px, and 1600px, plus a small-device query at 600px. Homepage-relevant changes:

- Bars grow from 72px to 80px at 720px and to 110px at 1200px. Corner links stay 16px with 30px side margins at every width.
- Wordmark height grows from 70px to 110px at 720px; its negative top margin moves from 46px to 51px.
- Stars grow from 95 by 27px to 130 by 44px at 720px; their top margin moves from 40px to 80px.
- At 390 by 844 the recording confirmed a 390px scroll width, an 844px page height, and a 20px hidden heading: exactly one viewport, no overflow, no scroll.
- The stage never scrolls at any size because body overflow is hidden and the body is fixed to the viewport. On very short landscape screens the wordmark and stars remain centred and the corner links remain in their bars; allow the wordmark to shrink with viewport height rather than overlap the bars, using a maximum height of 18 percent of viewport height.

## What does not exist

- No scrolling content, no sections below the fold, no footer on the homepage.
- No menu, no dish list, no prices, no opening hours, no address on the homepage.
- No visible photograph, no video, no audio, no canvas, no parallax.
- No menu button, no off-canvas panel, no lightbox, no loader, no spinner on the homepage, despite styles for all of them existing in the stylesheet.
- No social icons, no newsletter form, no cookie banner, no pop-up.
- No tagline or subtitle under the wordmark, and no text beside the stars.
- No real booking flow, shop, or contact form; the four links are fragment placeholders.

## Build

Build a single HTML file with embedded CSS and a small script. Structure: a header layer containing a visually hidden heading, a top bar with Information and Reservations links, and a bottom bar with Gift cards and Contact links; a main stage containing the background panel, the centred wordmark, and the star row. Set the body to fixed positioning, full viewport, overflow hidden, black background, white text, serif stack, 20px base. Position bars and centre block absolutely with the measurements given. Apply initial hidden states only when scripting is available and reduced motion is not preferred, mirroring the reference js-gated opacity rules, then run the entrance timeline with the Web Animations API using the exact durations, delays, and easing equivalents in the motion table. Link hover and focus use a plain CSS colour transition of 200ms ease-out to #b4b4b4. Draw the three stars as inline SVG paths filled #ffffff. Keep the script under a hundred lines; no libraries are required.

## Verify

- The page is exactly one viewport tall at 1920 by 1000 and at 390 by 844, with no scrollbar and no horizontal overflow.
- Entrance timing measured from load: background fade 300ms to 1100ms, bars sliding 500ms to 1900ms from 100px offsets, wordmark fading 1600ms to 2700ms and settling 1600ms to 3200ms from 50px above rest, stars fading 2500ms to 3500ms.
- After 3500ms nothing moves except link hover colour.
- Each corner link transitions colour #ffffff to #b4b4b4 over 200ms ease-out on hover and focus, and back on leave.
- Wordmark height is 70px below 720px width and 110px above it; stars measure 95 by 27px and 130 by 44px at the same breakpoint; bars measure 72px, 80px, and 110px across the 720px and 1200px breakpoints.
- Reduced-motion pass: the final state renders immediately with no sliding or fading, and all four links are visible and operable.
- No-script pass: the final state renders with no hidden elements.
- No currency symbols or codes appear anywhere; the only email address uses the example domain and is not sentence-final; no real names, cities, or services appear outside the source address in the file header.
- Keyboard pass: tab order reaches Information, Reservations, Gift cards, and Contact with a visible focus change on each.
