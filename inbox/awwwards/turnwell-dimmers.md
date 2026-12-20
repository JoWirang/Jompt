---
title: Turnwell
sourceUrl: https://dimwit.world
siteType: Shopping & Retail
author: tole
tags: dimmer-switches, sculptural-hardware, shop-by-colour, sample-kit, editorial-commerce
---

# Turnwell

## Role

You are a front-end developer building the website of Turnwell, a fictional maker of rotary dimmer switches with sculptural knobs and interchangeable wall plates. The site has two views. The homepage is the primary build: a slim scrolling ticker strip; a cream top bar with a heavy centred wordmark, a shop item on the left, and about, trade, and a pale yellow cart pill on the right; a dark photographic hero with a pale yellow serif headline at lower left; a pale yellow press-quote band; a pale blue-grey two-column sample-kit section with a photograph on the left and text with a pale blue button on the right; a shop-by-colour section as a three-column grid of large square plate photographs, each with a colour name above and an underlined shop link below; a trade-program band; a samples carousel band showing the first of ten slides; a large kitchen photograph carrying small dimmer and design credit labels; and a dusty pink footer with an email field at top left, three link columns at top right, and a giant italic serif wordmark spanning the full width. The second view is an about page sharing the same top bar and footer: a full-width black-and-white photograph with a dark red-brown serif headline overlaid at lower left, followed by a short manifesto section, a magnetic plate-system section, a founder quote, a collection section, and a closing sample-kit section. The about navigation item and the footer about link switch to the about view; every other control is inert, because where it leads was never verified. No real photography, logo artwork, or moving media is loaded anywhere: every image area is a labelled placeholder box describing, in words, the photograph it stands in for.

## Goal

The site should feel like a small design object sold with editorial confidence: warm cream and pale yellow grounds, one dark green-black photographic hero, a pale blue-grey middle section, a dusty pink footer, and colour arriving mainly through the product itself — mustard, dark plum, pale sage, dusty rose, dark olive, and grey-blue wall plates shown as large square photographs. A heavy bold sans-serif carries the wordmark in the top bar; an elegant serif, often with an italic second line, carries the headlines, the press quote, and the giant footer wordmark; small spaced typewriter-style monospace carries labels, colour names, and links; and a plain sans-serif carries body copy. Motion is quiet and functional rather than theatrical: a ticker strip drifts steadily leftward in a long repeating cycle, photographs fade in as they enter view, buttons and links ease their colours on hover, the shop menu and the cart drawer slide in over the page, and everything else rests settled. Nothing bounces, spins, parallaxes, or scales up on hover.

## Rules

- Build exactly two views, homepage and about, switched only by the about navigation item and the footer about link. Every other link, button, card, carousel control, and the email field renders inert: visible, hoverable where specified, but leading nowhere and submitting nothing.
- All copy is the fictional copy given in this specification, reproduced exactly, including capitalisation and punctuation. Do not add prices, product names, people, publications, or claims beyond what is written here.
- Every image area is a labelled placeholder box: a flat panel in the described tone with a small centred monospace label naming the photograph it stands in for. Load no external images, fonts, icons, or media.
- The samples carousel is a static panel showing slide one of ten with inert controls. It never advances, auto-plays, or responds to swiping.
- The email field accepts typing visually but never submits, validates, or confirms anything.
- Motion uses only the measured timings in the motion table. Anything not listed there does not move.
- No cookie banner, consent strip, popup, chat widget, or newsletter modal exists anywhere in the build.
- The only contact-style text permitted is the placeholder email address given in the footer section, on an example domain.

# Replica Specification

## §1 Palette and type

Measured grounds: warm cream `#F1EDE0` for the top bar and general page ground, and pale yellow `#FFFAEB` for the quote band, the hero headline type, and the cart pill. Those are the only two measured colour values available, so every other colour is described in words and must be matched by eye to the description, not to an invented value: the hero photograph is dark green-black; the sample-kit section ground is pale blue-grey with a slightly deeper pale blue button; the footer ground is dusty pink; the about headline is dark red-brown serif type over a black-and-white photograph; and the six wall-plate colours are mustard, dark plum, pale sage, dusty rose, dark olive, and grey-blue, shown as photographic plates rather than flat swatches. Body ink is near-black on the light grounds and pale yellow or cream on the dark hero. Type is described by character only: a heavy, tight, bold sans-serif for the top-bar wordmark; an elegant high-contrast serif for headlines, with italic used for second lines, the press quote, and the giant footer wordmark; a small spaced typewriter-style monospace, mostly uppercase, for labels, colour names, navigation, and links; and a plain neutral sans-serif for body paragraphs. Buttons are small monospace labels, some as filled pills or rounded rectangles, some as plain underlined text links with an arrow.

## Ticker strip

A slim strip runs across the very top of the page above the cream top bar, carrying a short repeating line of small monospace phrases separated by simple dividers, for example "SOLID BRASS", "CERAMIC-COATED", "SCREWLESS FINISH", and "PLAY WITH THE LIGHTS", repeated enough times to fill the width several times over. The whole strip drifts steadily leftward in one long linear cycle and repeats, so the phrases pass continuously without pausing, easing, or changing speed on hover. The exact original wording and vertical placement of this strip were not separately verified beyond its measured movement, so keep it slim, quiet, and subordinate to the top bar below it.

## Header and navigation

The top bar is cream, full width, and compact. On the left sits the single navigation item "SHOP". Centred is the wordmark "TURNWELL" in heavy bold sans-serif capitals. On the right sit "ABOUT" and "TRADE" in small spaced monospace, followed by "CART 0" inside a pale yellow pill. "ABOUT" switches to the about view. "SHOP" opens a menu panel that slides down over the page from beneath the top bar on wide screens and slides in from the left edge on narrow screens, where a hamburger control with animated bars replaces the inline items; the menu contains plain text links and nothing in it leads anywhere verified, so its items render inert. "TRADE" is inert. The cart pill opens a cart drawer that slides in from the right edge over the page, containing a close control and an empty-cart message; the count stays at zero and nothing can be added. As the page scrolls, the top bar's background eases between its at-top state and a shown-background state. The bar itself never hides, shrinks, or changes height.

## Hero

The hero is a full-width dark green-black photographic panel, represented by a labelled placeholder box describing a moody interior wall with a sculptural brass dimmer knob catching low light. At lower left, in large pale yellow serif capitals across three short lines, the headline reads "SOLID BRASS. CERAMIC-COATED. SCREWLESS FINISH." Beneath it, in smaller plain type, the line "Rotary dimmer switches with sculptural knobs. Mix, match, play, touch." Below that, an underlined monospace link reads "BROWSE THE COLLECTION →" and renders inert. A final small line reads "Artful hardware designed for standard residential wall boxes." The headline, copy, and link are present in their final positions from the first frame; the hero photograph itself fades in on load like the other photographs on the page. Hovering the browse link eases its colours gently, with no zoom, underline sweep, or movement of the arrow.

## Press quote

Directly under the hero, a pale yellow band carries one centred press quote in large elegant serif: "The humble rotary knob becomes a small sculpture here — an orb resting on the wall." Beneath it, in small spaced monospace, the attribution reads "— MARA ELLISON (THE INTERIOR REVIEW)". The band is otherwise empty: no logos, no rating stars, no carousel of quotes. The quote and attribution rest settled and do not animate on scroll.

## Sample-kit section

A pale blue-grey section in two columns. The left column is a labelled placeholder photograph of a fanned set of coloured wall plates and loose knobs arranged on a table. The right column carries the monospace heading "SHUFFLE COLLECTION SAMPLES", then the paragraph "Select the perfect combination for your space — each set contains a complete set of wall plate colours and knob options from our premier collection." Below that, a pale blue filled button reads "PURCHASE SAMPLES*" and renders inert. A final small line reads "Purchasing a sample kit entitles you to a credit towards your first dimmer order (terms apply)." The photograph fades in as the section enters view; the text column does not slide, stagger, or fade.

## Shop by colour

A cream section headed "SHOP BY COLOUR" in spaced monospace. Below it, a three-column grid of six large square placeholder photographs, each showing a single wall plate with its sculptural knob photographed straight on against a matching ground. Above each photograph, its colour name in monospace; below each, an underlined monospace link. The six cards, in order, are "MARIGOLD" with "SHOP MARIGOLD", "PLUM" with "SHOP PLUM", "FERN" with "SHOP FERN", "BLUSH" with "SHOP BLUSH", "OLIVE" with "SHOP OLIVE", and "SLATE" with "SHOP SLATE". The plate tones follow the palette descriptions: mustard, dark plum, pale sage, dusty rose, dark olive, and grey-blue respectively. Each photograph fades in as it enters view. Hovering a card or its link eases colours only; the photograph never zooms, lifts, casts a shadow, or reveals a second image, and the links render inert.

## Trade program

A quiet band, cream ground, carrying the monospace heading "TURNWELL TRADE PROGRAM", the paragraph "Join our trade program — be first in line for new product releases, and enjoy exclusive pricing, tailored support, and benefits for studios and specifiers." and a filled button reading "APPLY NOW" that renders inert. The band has no photograph, no list of perks, no logos, and no form. It rests settled; only the button's hover colour ease applies.

## Samples carousel

A band headed "SHOP SAMPLES" in monospace, with a small counter reading "1 / 10" and the caption "Shuffle Collection Sample Kit" beneath a large placeholder photograph of the sample kit box and its contents. Previous and next controls are present as simple inert marks beside the panel. The panel always shows the first slide: it does not advance on click, on swipe, on a timer, or on scroll, and the counter never changes. No slide-change animation exists in the build.

## Kitchen photograph

A large full-width placeholder photograph of a warm kitchen interior with a dimmer plate visible on the wall. Small monospace credit labels sit over or beneath the photograph in two pairs: "DIMMER" over "Single Dimmer, Marigold", and "DESIGN" over "Studio Northlight". Near the photograph, in elegant serif, the line "Play with the lights." The photograph fades in as it enters view and then rests as a still panel; there is no video, no pan, no zoom, and no hotspot interaction on the plate.

## Footer

The footer ground is dusty pink. At top left, the monospace heading "STAY CONNECTED", the line "Keep up with new releases, limited editions and more.", and an email field labelled "Your Email" with the placeholder "you@turnwell.example". The field accepts typing but never submits or confirms. At top right, three link columns in small monospace: "ABOUT" over "ABOUT US"; "INFO" over "FAQ", "SHIPPING & RETURNS", "TERMS OF USE", and "PRIVACY POLICY"; and "CONNECT" over "CUSTOMER SUPPORT", "TRADE PROGRAM", "INSTAGRAM", and "PINTEREST". "ABOUT US" switches to the about view; every other footer link renders inert. Across the bottom of the footer, the wordmark "Turnwell" is set in giant italic serif spanning the full width, cropped by nothing and overlapping nothing. A small line reads "© TURNWELL". No payment icons, address block, or social icons are drawn; the social entries are plain text links.

## About view

The about view keeps the same ticker, top bar, and footer. It opens with a full-width black-and-white placeholder photograph of a hand holding a wall plate up to the light, with the headline "Turnwell is dimmers, done differently." overlaid at lower left in large dark red-brown serif. Below, in order: a section headed "THE DETAILS SHOULD FEEL GOOD." with the paragraphs "We spend hours choosing the right light, the perfect fixture, the ideal bulb temperature. Carefully, and then we reach for a plastic switch." and "We intend to change this." and "A dimmer can now also be a complement, a statement, a wink, or a nod."; a section headed "THE SNAPWELL SYSTEM" with the paragraphs "Our magnetic wall plate system, designed for a seamless, screwless finish and effortless swapping of plates whenever the room changes its mind.", "Integrated magnets secure the wall plate to the dimmer module, while removable risers accommodate both old-work and new-work junction boxes.", and "Made to last. Designed to change with you."; a founder quote in large serif, "While renovating a ninety-year-old house, I wanted electrical hardware that could bridge old and new — something that felt considered every single day." attributed in monospace to "— Elena / Founder, Turnwell"; a section headed "SHUFFLE COLLECTION" with the paragraphs "Our debut collection takes its name from the art of rearrangement.", "Interchangeable wall plates and sculptural knobs can be mixed and matched — an invitation to literally play with the lights.", and "Six wall plate colours. Three knob shapes. Four knob colours. From quiet combinations to a little less quiet." followed by an inert filled button "SHOP THE COLLECTION"; and a closing section headed "HARDWARE IS MEANT TO BE TOUCHED." with the paragraph "Order a sample kit to feel the weight, see the colours in your space, and find your perfect combination before you commit." an inert button "PURCHASE SAMPLES", and the serif line "Play with the lights." Photographs on this view fade in as they enter view, exactly as on the homepage; headings and paragraphs rest settled.

## §8A Motion Table

All timings below were measured from the live page's rendered animation events on desktop and mobile viewports. Anything not listed is not recorded and must not be invented.

| Animation | Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|---|
| Ticker drift | Load, repeating | Ticker strip inner track | Translates steadily leftward in one long cycle, then repeats; recorded ten times per viewport | 9100 ms | 0 ms | linear |
| Photograph fade-in | Entering view | Cover and contained placeholder photographs, including the knob close-up and rounded-corner images | Opacity rises from 0 to 1 with no movement, scale, or blur | 300 ms | 0 ms | ease-in-out |
| Button hover | Hover (desktop) | Filled and plain buttons | Background colour and text colour ease together | 300 ms | 0 ms | ease-in-out |
| Button corner morph | Hover (desktop) | Link-style buttons | All four corner radii ease together, softening the button shape | 300 ms | 0 ms | ease-in-out |
| Link underline element | Hover (desktop) | Pseudo-element of text links | Transforms in place beneath the link text | 300 ms | 0 ms | ease-in-out |
| Header background | Scroll | Top bar | Background colour eases between at-top and shown-background states | 300 ms | 0 ms | ease-in-out |
| Shop menu open and close | Click | Menu panel | Slides down from beneath the top bar on desktop; slides in from the left edge on mobile | 300 ms | 0 ms | ease-in-out |
| Cart drawer open and close | Click | Cart drawer | Slides in from the right edge over the page and back out | 300 ms | 0 ms | ease-in-out |
| Hamburger bars | Click (mobile) | Hamburger icon bars and pseudo-elements | Bars rotate and shift into a close mark; inner bar 150 ms, pseudo-elements 75 ms | 75–150 ms | 0–120 ms | cubic-bezier(0.215, 0.61, 0.355, 1) and cubic-bezier(0.55, 0.055, 0.675, 0.19) on the transform steps, ease on position and opacity steps |
| Page load intro | Load | Whole page | No intro sequence recorded beyond the ticker starting and photographs fading in; content rests in final position | not recorded | not recorded | not recorded |
| Heading and text reveal | Scroll | Headings, paragraphs, quote, cards' text | No fade, slide, or stagger recorded; text appears settled | not recorded | not recorded | not recorded |
| Card hover zoom or lift | Hover | Shop-by-colour cards | No zoom, lift, shadow, or image swap recorded | not recorded | not recorded | not recorded |
| Samples carousel slide change | Click or swipe | Samples panel and counter | Never advances; stays on slide 1 / 10 | not recorded | not recorded | not recorded |
| Email signup submit | Submit | Footer email field | Never submits; no confirmation state | not recorded | not recorded | not recorded |

## Responsive

Two viewport widths were measured for motion: a wide desktop viewport and a narrow phone viewport. On the narrow viewport the page grows taller, the inline navigation gives way to the hamburger control with its animated bars, the shop menu slides in from the left edge instead of dropping from beneath the top bar, and the cart drawer slides in from the right across the full width. The ticker drift, photograph fade-ins, header background ease, and drawer and menu timings are identical at both widths. Button hover colour eases were recorded on desktop only, as expected where hover does not apply. Beyond those measured behaviours, the exact stacking order and column counts at intermediate widths were not verified: keep the layout centred and readable at narrow widths, stack the sample-kit columns and the colour grid into fewer columns as space tightens, keep the giant footer wordmark spanning the width without overflowing, and claim no specific breakpoint values.

## What does not exist

- No cookie banner, consent strip, privacy popup, or accept/deny control of any kind.
- No prices, product detail pages, checkout, account sign-in, or working cart; the cart count is always zero and the drawer is always empty.
- No carousel motion, auto-play, swipe handling, or slide counter change.
- No email submission, validation message, or success state.
- No video, animated imagery, parallax, scroll-jacking, pinned sections, or reveal animations on text.
- No hover zoom, card lift, image swap, or shadow growth anywhere.
- No search field, filter, sort control, wishlist, or review section.
- No social icons, payment badges, address block, map, or chat widget.
- No additional pages beyond the homepage and the about view.

## Build

Build a single self-contained page with two switchable views, homepage and about, sharing the ticker, top bar, menu panel, cart drawer, and footer. Use the two measured grounds from §1 and match every other colour by eye to its written description. Set type by character: heavy bold sans for the wordmark, elegant serif with italics for headlines and the footer wordmark, small spaced typewriter monospace for labels and links, plain sans for body copy. Represent every photograph as a labelled placeholder box in the described tone with a small monospace caption. Implement exactly the motion in the table: the 9100 ms linear repeating ticker, 300 ms ease-in-out photograph fade-ins on entering view, 300 ms ease-in-out hover colour and corner eases on desktop, the 300 ms header background ease on scroll, the 300 ms menu and cart drawer slides, and the mobile hamburger bar animation at its measured 75–150 ms timings. Wire only three things to respond: the about items switch views, the shop item toggles the menu, and the cart pill toggles the drawer. Everything else is inert. Respect reduced-motion preferences by stilling the ticker and showing photographs immediately.

## Verify

Check that the homepage shows, in order, ticker, top bar, hero, quote, sample-kit section, shop by colour with all six named cards, trade band, static samples panel reading 1 / 10, kitchen photograph with its two credit pairs, and the dusty pink footer with the giant italic wordmark. Check that the about view shows its black-and-white hero headline and all five sections in order, and that returning via the wordmark or navigation restores the homepage. Confirm the ticker drifts left continuously and repeats, photographs fade in over 300 ms as they enter view, buttons ease colour and corners over 300 ms on hover, the menu and cart drawer slide over 300 ms, and the mobile hamburger animates at its measured timings. Confirm the carousel never advances, the email field never submits, the cart count never leaves zero, no cookie or consent element appears at any width, and no external image, font, or media request is made.
