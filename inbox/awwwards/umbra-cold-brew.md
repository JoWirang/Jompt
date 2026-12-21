---
title: Umbra Cold Brew — Scroll-Driven Bottled Coffee Brand Page
sourceUrl: https://www.iandmecoffee.com/
siteType: Food & Drink
author: tole
tags: cold brew, scroll-driven, dark brand page, coverflow slider, giant type
---

# Umbra Cold Brew — Scroll-Driven Bottled Coffee Brand Page

## Role

You are a senior front-end engineer and visual designer rebuilding a single-page brand site for a fictional bottled cold-brew coffee company called Umbra Cold Brew. You work from this specification alone. You do not fetch, copy, or imitate any real coffee brand, roaster, bottler, distributor, retailer, person, place, logo, wordmark, photograph, packaging artwork, quotation, or legal text. Every name in the build — the brand, the three distribution regions, the street addresses, the partner programme, and every link destination — is invented for this fictional page or is a generic placeholder. Where this specification gives a measured value, use that value exactly. Where it says a value was not recorded, do not invent a precise-looking substitute and present it as measured; choose a sensible static or scroll-linked treatment instead and leave the timing unclaimed.

## Goal

Build one long, dark, scroll-driven page that sells an attitude as much as a drink: near-black and dark-brown grounds, amber coffee imagery described through labelled placeholder panels, enormous tall narrow white display lettering, and a sequence of theatrical scenes the visitor scrolls through — wordmark panels, a bean panel whose satellite pieces scatter outward, a giant background slogan, a ninety-frame coffee-drop sequence, three benefit boxes, a hand-opening frame sequence, an auto-advancing curved coverflow slider, a closing brand statement with a muted looping video panel, and a footer with three location accordions and a partner email form. The page should feel like a poster that keeps unfolding: mostly still, mostly black, with type doing the shouting and the bottle appearing again and again like a refrain. Nothing on the page actually sells, ships, signs anyone up, or leaves the page; every control is an inert placeholder.

## Rules

- Fictionalise everything: the brand is Umbra Cold Brew, sold from three invented distribution regions (Northmere, Port Sable, and Kestrel Bay). Do not name any real coffee company, country office, city address, email domain, phone number, agency, or partner. Generic words such as "cold brew", "beans", "bottle", "store locator", and "partner with us" are fine.
- One page only. The navigation items are on-page anchors to sections of the same page; do not build shop, product, checkout, account, blog, or store-detail pages. Every link and button is an inert placeholder; clicking must not navigate away, place a call, open a mail client, or submit anything.
- No cookie, consent, or privacy banner or dialog of any kind, in any language. No announcement bar. No percentage counter, age gate, or enter gate. The reference page opens behind full-screen loading wrappers that a script later removes; the build must not reproduce a blocking loader — it opens directly on the hero, with at most a brief non-blocking fade that never traps content or focus.
- No real photography, packaging artwork, logos, wordmarks, or screenshots. Every image area is a labelled placeholder media box: a flat coloured panel with a short caption describing what would sit there, for example "Placeholder: aluminium bottle on dark brown". Never hotlink an image. The one muted looping video in the reference is rendered as a static labelled panel; do not include a video or audio element or any playback control that actually plays.
- All links are inert placeholders pointing at example destinations such as `https://umbra-cold-brew.example/` paths or `#` anchors within the page. Contact details use `.example` domains only, for example `hello@umbra-cold-brew.example`, and any phone number shown is an obviously fictional `+00 000 000 0000` style placeholder.
- Use only the measured hex values listed in §1 for colour. Amber coffee tones in the imagery are described in words only, because no measured amber value is recorded; render those panels in warm amber-brown tones derived by opacity over the listed colours and do not invent a brand hex for them.
- Typography is described by character, not by proprietary family name: a tall, narrow, condensed display sans for the giant hero type and section headings, and a small plain sans for body text and labels. Use generic system stacks with a condensed fallback character; do not load web fonts and do not name a commercial family.
- Motion timings come only from the Motion Table in §8A. Anything marked "not recorded" is either static, changes instantly, or is driven directly by scroll position with no claimed duration; do not fabricate millisecond values for it.
- The measured stylesheet contains no reduced-motion rule, but the build must still respect `prefers-reduced-motion`: with it set, the slider stops auto-advancing, scroll scenes show their final state, the bean scatter is shown already scattered or not at all, and all content is simply visible and still.
- Keep the page accessible: semantic landmarks, a logical heading order, visible focus states in the mint-teal accent, sufficient contrast for body text on black, captions on placeholder boxes, real buttons where a control is a button, and accordion headers marked up so their expanded state is announced.
- The build is a single self-contained HTML file with embedded CSS and, at most, a small amount of vanilla JavaScript for the slider, the accordions, and scroll-linked scene progress. No frameworks, no external requests, no analytics, no tracking pixels.

# Replica Specification

## §1 Palette and type

Measured palette — use these seven values and no other hexes:

- Black `#000` — the page ground, the opening view, and the deepest panels. The page is black edge to edge; sections are separated by imagery and type, not by light bands.
- Near-black `#161616` — the secondary dark surface: cards, accordion bodies, the footer ground, and panels that need to lift a fraction off pure black.
- Dark coffee brown `#362214` — the one measured brown, used for warm dark panels behind bottle imagery and as the deep end of the thin gradient separator between hero and About.
- Off-white `#f2f2f2` — the primary text colour on dark grounds and the fill of pale panels; slightly softened white, never a warm cream.
- White `#fff` — the brightest type: the giant display lettering, headings, and the scroll prompt, used where maximum contrast is wanted.
- Mint-teal `#5fbfaa` — the single bright accent: highlights, focus rings, small markers, and the loader-adjacent details. It is cool against the warm browns and must stay a small-dose accent, never a large field behind body text.
- Deep teal `#25a68e` — the darker companion of the accent, for hover states, borders, and secondary markers where the mint would be too pale.

Described in words only, with no measured hex recorded: the coffee imagery itself runs amber, copper, and roasted brown — liquid coffee, beans, and glass catching warm light; a pale grey is used for secondary text on dark panels; translucent black overlays sit over imagery where type crosses it. Render imagery panels in those warm tones derived from the listed colours and do not assign the amber a hex value presented as measured.

Typography by character: two voices. The display voice is a tall, narrow, condensed sans with tight letterforms, set very large — measured display sizes run from about 159px up to 260px for the giant hero type, with a still larger 378px class present in the stylesheet but unused on the page — and usually uppercase or title case with tight leading, so words stack like signage. Section headings use the same condensed character at smaller sizes, roughly 70px to 110px. The text voice is a small plain sans for body copy and labels, measured between 16px and 36px, with most body text at 18px to 24px and labels at 16px to 20px. A measured quirk worth knowing but not reproducing as a bug: several body-text classes in the reference declare their font through a variable that holds a colour value, so they fall back to the browser default sans; the build should simply use a clean generic sans for body text, which lands in the same place visually. Line height is comfortable for paragraphs and tight for display lines. Links are off-white or mint-teal and must be distinguishable without relying on colour alone on focus.

Shapes: rounded cards with generous radii (measured values cluster at 20px, with 50px and 60px pill-and-card radii and full circles for round imagery), a pointed-round border frame around the hero side labels, and a pill-shaped scroll prompt. Imagery is photographic in the reference — drop frames, hand frames, slider photos, bottle photos, smoke, icons — and is rendered in the build entirely as labelled placeholder panels.

## §2 Page structure at a glance

From top to bottom, one continuous dark column:

1. Header — a logo placeholder panel on the left, five nav labels (Home, About, Benefits, Store Locator, Partner with us), and a three-line hamburger icon. In the reference the header starts hidden and is revealed by script; the build renders it visible from the start.
2. Hero scenes — two large wordmark placeholder panels; a coffee-bean panel with two bean images and seven small satellite pieces that scatter outward; a floral background panel and a bottle-glass panel; a scene pairing a short uppercase label with a two-line statement and a small side label; a scene with a short line about the bottle; giant background type carrying the slogan; a smoke panel; and a pill-shaped "scroll" prompt.
3. Gradient separator — one thin gradient band between the hero and the About section.
4. About — a ninety-frame coffee-drop sequence panel with a paragraph about the brew beside or below it, and small icon rows above and below.
5. Showcase — three bottle panels arranged top-left, centre, and bottom-right; a Benefits heading with three benefit boxes, each with an icon panel; a hand-opening frame sequence; and a closing bottle panel.
6. Curve slider — eleven slides in a curved coverflow arrangement with previous and next arrow controls, auto-advancing.
7. Closing statement — the brand name as a heading, a short line positioning the drink against ordinary coffee, a static panel standing in for the muted looping video, and a bottle mockup panel.
8. Footer — three location accordions (the first open, the other two collapsed), a partner section with a heading, a short paragraph, and an email form rendered as static labelled boxes, a copyright line, a small credit logo panel, and a final bottle panel.

There is no second page. About, Benefits, Store Locator, and Partner with us are sections of this page.

## §3 Header

The header is a slim dark bar over the hero: a logo placeholder panel on the left (caption "Placeholder: brand logo"), the five nav labels in small plain sans — Home, About, Benefits, Store Locator, Partner with us — and a hamburger icon of three stacked lines. The nav items are inert anchors to the matching sections; they carry no destination beyond the page. The hamburger lines carry a measured 300ms transition (see §8A) so the icon can morph when a menu opens; the build may include a simple inert menu panel or leave the icon decorative, but if it moves it must use the measured timing. In the reference the header is initially hidden behind the loading state and never appeared in early observation; the build deliberately differs here and shows the header immediately, because a replica that hides its own navigation behind a script gate is a defect, not a feature. Keep the header quiet: no background panel heavier than the page ground, no shadow, no announcement strip above it.

## §4 Hero scenes

The hero is a stack of full-viewport-feeling scenes on black, read by scrolling:

- Two wordmark panels: large image-style lettering rendered as labelled placeholder panels (caption "Placeholder: display wordmark, part one" and "part two"), tall condensed letterforms in white, dominating the opening view.
- The bean panel: two coffee-bean placeholder panels, slightly rotated against each other (measured rotations of about −10 degrees and +5 degrees), surrounded by seven small satellite pieces that begin invisible and scatter to fixed offset positions when the scene activates. Hovering the central bean does nothing; the scatter is scroll- or script-triggered, and its timing is not recorded (§8A), so drive it from scroll progress or show the scattered state statically under reduced motion.
- A floral background panel and a bottle-glass panel layered behind and beside the type, warm and dark.
- A statement scene: a short uppercase label in the spirit of "Nothing extra", a two-line statement in the spirit of "We boiled the brew down to its core", and a small side label inside the pointed-round border frame in the spirit of "No filler, ever". All copy is invented in that spirit; do not reproduce any real slogan.
- A bottle scene: one short centred line in the spirit of "One serious bottle", large and plain.
- Giant background type: the slogan in the spirit of "Not brewed for everybody", set in the tall condensed display voice at the measured giant sizes, white on black, spanning the width behind or over bean imagery.
- A smoke placeholder panel drifting at the edge of the scene, and the pill-shaped scroll prompt with a small down arrow, labelled in the spirit of "Scroll for the experience", inviting the visitor downward. The prompt is decorative; it does not need to scroll the page, though a gentle anchor to the About section is acceptable.

The hero heading was observed fading in after load; no duration for that fade is recorded, so the build either shows the type immediately or fades it without claiming a measured timing. All hero scenes must be fully readable with JavaScript disabled and under reduced motion, in their final state.

## §5 Gradient separator and About

Between hero and About sits one thin gradient band, a horizontal seam running from black through the dark coffee brown and back, no taller than a few pixels of visual weight. It is the only gradient flourish on the page; do not add gradient backgrounds elsewhere.

The About section pairs the coffee-drop sequence with a paragraph. The sequence is ninety frames of a coffee drop falling and blooming, advanced by scroll position in the reference; the build renders it as one labelled placeholder panel (caption "Placeholder: coffee-drop frame sequence, ninety frames") or, optionally, a small set of placeholder frames cross-faded by scroll progress with no claimed duration — the frame advance timing is not recorded (§8A). Beside or below it, a short paragraph in the spirit of: "This is cold brew with a backbone. Strong, clean, and bottled without milk, sugar, or apology, from fully arabica beans in a recyclable aluminium bottle." Small icon placeholder rows sit above and below the paragraph. Keep the section dark, the text off-white, and the panel warm amber-brown in description.

## §6 Showcase and Benefits

The showcase arranges three bottle placeholder panels diagonally — top-left, centre, bottom-right — so the eye zig-zags down the page, each panel captioned "Placeholder: aluminium bottle" with a distinguishing note. Between and around them sits the Benefits block: a condensed display heading in the spirit of "Built stubborn, brewed right", followed by three benefit boxes in a row (stacking on narrow screens), each with an icon placeholder panel and a short name in the spirit of "No sugar added", "Premium beans", and "A bottle with backbone". The boxes are near-black cards with rounded corners, off-white text, and mint-teal icon accents. Below the benefits, a hand-opening sequence — a hand opening around the bottle across a run of frames — is rendered as one labelled placeholder panel (caption "Placeholder: hand-opening frame sequence") or a scroll-progress cross-fade with no claimed timing. A final bottle panel closes the showcase before the slider. Section reveals on scroll were observed in the reference but no reveal duration is recorded; the build shows sections statically or reveals them tied to scroll position without inventing a millisecond value.

## §7 Curve slider

Eleven slides — six distinct lifestyle placeholder panels, five of them repeated to make eleven — arranged in a curved coverflow: the active slide faces the visitor flat and large in the centre, neighbours rotate away in 3D on both sides with soft shadow overlays, and the whole track translates horizontally as it advances. Previous and next arrow controls sit at the sides. This is the one component with rich rendered motion evidence: in capture at both desktop and mobile widths the track, every slide, and the left and right coverflow shadow overlays transitioned transform and opacity over 300ms with ease, repeatedly, as the slider auto-advanced on a roughly 3.3-second cadence (about 3,333ms between advance starts, pausing longer while the page was being scrolled or hovered). The build reproduces exactly that: auto-advance roughly every 3.3 seconds, each advance a 300ms ease transition of track transform, slide transforms, and shadow opacity; arrows step one slide with the same 300ms ease; auto-advance pauses on hover, on focus within, and entirely under reduced motion. Slides are labelled placeholder panels (caption "Placeholder: slider photo") in warm coffee tones; no real photography. The slider must be operable by keyboard, with the active slide announced, and must not trap focus or scroll the page sideways.

## §8 Closing statement

After the slider, a closing brand statement: the brand name "Umbra Cold Brew" as a condensed display heading, one short line in the spirit of "Not your ordinary cup", a wide static panel standing in for the reference's muted autoplaying loop video (caption "Placeholder: looping brand film, muted"), and a bottle mockup placeholder panel. The video in the reference autoplays muted on a loop; the build includes no video element and no playback, by design. Keep this section spare — heading, line, panel, bottle — as a breath before the footer.

## §8A Motion Table

Evidence order: rendered capture first, then measured stylesheet values, then honest "not recorded". Durations are milliseconds.

| # | Animation | Trigger | Element | Duration | Delay | Easing | Evidence |
|---|---|---|---|---|---|---|---|
| 1 | Coverflow slider advance | Autoplay, roughly every 3,333ms between advance starts; also arrow steps | Slider track, all eleven slides, left/right shadow overlays | 300 | 0 | ease | Rendered capture, both viewports: track transform, slide transforms, and shadow opacity transitions of 300ms ease fired repeatedly (33 advances desktop, 22 mobile), with advance starts about 3,317–3,417ms apart during uninterrupted autoplay and longer gaps while scrolling or hovering. |
| 2 | Thin bar transform | Page load / intro sequence | Five thin bar elements | 90 | 0 | ease | Rendered capture, both viewports: five transform transitions of 90ms ease on bar elements early in the load sequence. The bars' exact visual role was not resolved beyond their element type; if the build includes intro bars, use 90ms ease, otherwise omit them rather than inventing a loader. |
| 3 | Thin bar fade | Page load / intro sequence | Four thin bar elements | 300 | 1,000 | ease | Rendered capture, both viewports: four opacity transitions of 300ms ease with a 1,000ms delay on bar elements, following the transform in row 2. Same caveat as row 2. |
| 4 | Location accordion expand/collapse | Tap or click on an accordion header | Accordion header, header icon, accordion body | Header 300; icon 500; body height 300 | 0 | Body ease; header and icon easing not recorded | Measured stylesheet and inline values; the expand motion itself was not captured. Build the accordion with exactly these durations. |
| 5 | Submit button hover | Hover on the Submit button | Submit button and its arrow box | 300 | 0 | ease-in-out | Measured stylesheet value; hover was not captured. |
| 6 | Hamburger line morph | Menu toggle | Three hamburger lines | 300 | 0 | Not recorded | Measured stylesheet value on the line elements. |
| 7 | Hero heading fade-in | Page load | Giant background type | Not recorded | Not recorded | Not recorded | Observed fading in after load; no measured duration exists. Show statically or fade without claiming a timing. |
| 8 | Coffee-drop frame sequence | Scroll | Ninety-frame sequence panel | Not recorded | Not recorded | Not recorded | Scroll-driven in the reference; no frame-advance duration is measurable. Drive from scroll progress or render one static panel. |
| 9 | Section reveal on scroll | Scroll | Page sections | Not recorded | Not recorded | Not recorded | Observed revealing on scroll; no measured reveal duration exists. |
| 10 | Bean satellite scatter | Scroll (class added by script) | Seven satellite pieces around the bean panel | Not recorded | Not recorded | Not recorded | Pieces start invisible and scatter to fixed positions; hovering the bean produced no change, and no transition duration exists for the scatter. |
| 11 | Hand-opening frame sequence | Scroll | Hand frame sequence panel | Not recorded | Not recorded | Not recorded | Frame sequence in the reference; no advance duration recorded. |
| 12 | Closing film loop | Page load (autoplay, muted, loop) | Closing statement panel | Not recorded | Not recorded | Not recorded | A muted looping video in the reference, not observed playing; rendered as a static panel in the build. |

Inspection-only values, recorded but not built as motion: two keyframe definitions exist in the measured stylesheet — a loader spinner rotating one turn over 1,000ms linear infinite, and a slider-library preloader spin of 360 degrees over 1,000ms linear infinite — but neither animated element occurs on the page, so neither is reproduced. Further measured transitions belong to elements that do not occur on this page (header dropdowns, social links, slider pagination) and are likewise not built. No reduced-motion rule exists in the measured stylesheet; the build adds one anyway per the Rules.

## §9 Footer: locations, partner form, copyright

The footer is near-black and holds, in order:

- Three location accordions headed with the invented region names Northmere, Port Sable, and Kestrel Bay. The first renders open, showing a fictional street address (for example "14 Foundry Lane, Northmere"), the contact email `hello@umbra-cold-brew.example`, and a fictional phone placeholder; the other two render collapsed, showing only their headers, matching the reference's initial state. Headers carry a small icon panel that rotates or swaps on toggle. Expand and collapse use the measured durations in §8A row 4, one item open at a time is acceptable, and the headers are real buttons with announced expanded state. All contact lines are inert placeholders.
- The partner section: a condensed display heading in the spirit of "Let's start brewing", a short paragraph in the spirit of "We work with partners who care about quality as much as we do, near or far, and we deliver without compromise", and an email form rendered as static labelled boxes — an input labelled "Email" and a Submit button with a small arrow box. The form submits nowhere; the button hover uses the measured 300ms ease-in-out from §8A row 5. If a real form element is used for semantics, its submission must be prevented and must not navigate.
- A copyright line in the spirit of "© 2026 Umbra Cold Brew" with no legal boilerplate reproduced, a small credit logo placeholder panel (caption "Placeholder: credit logo") as an inert example link, and a final bottle placeholder panel closing the page.

## Responsive

Both viewports were captured for this specification: desktop at 1440×900 (page height about 19,269px) and mobile at 390×844 (page height about 13,026px), and the slider motion in §8A row 1 was rendered at both widths. The measured stylesheet is heavily breakpoint-driven — the most frequent thresholds are max-width 767px, 1199px, and 991px, with further steps at 1699px, 1540px, and 1440px — and the mobile layout swaps in a dedicated mobile background panel and reflows the hero scenes. The build follows that shape: below roughly 768px the hero scenes stack in one column with the giant type scaled down but still dominant, the three benefit boxes stack, the showcase bottle panels go full-width in sequence, the coverflow shows fewer neighbours with the active slide near full width, the accordions and partner form go full-width, and the nav collapses behind the hamburger icon. Between 768px and 1199px, keep two-column moments where they fit and let the giant type step down through the measured display sizes. Nothing may overflow horizontally at 390px, tap targets stay at least 44px, and the scroll prompt remains visible in the first mobile viewport. Layout behaviour at widths other than the two captured viewports is a structural extrapolation from the measured breakpoints, not a separately verified observation.

## What does not exist

- No shop, cart, checkout, product pages, prices, or stock indicators.
- No second page of any kind; every nav item is an on-page anchor.
- No cookie, consent, or privacy banner or dialog, in any language.
- No blocking loader, splash screen, percentage counter, age gate, or enter gate; the header is visible from the start.
- No real photography, packaging artwork, logos, wordmarks, or screenshots — labelled placeholder panels only.
- No video or audio element, and no playback control that actually plays; the closing film is a static panel.
- No working form submission, newsletter signup, account, login, or search.
- No real brand, person, place, address, email, phone number, or external link; contacts are `.example` placeholders.
- No loader spinner or slider preloader animation; both measured keyframes belong to elements that do not occur on the page.
- No social feed, comments, reviews, ratings, or testimonial carousel.
- No analytics, tracking, chat widget, or third-party embed.

## Build

Build one self-contained HTML file with embedded CSS and a small amount of vanilla JavaScript for the coverflow slider, the accordions, and any scroll-linked scene progress. Semantic landmarks: header, main with one section per scene, footer. Use only the seven measured hex values from §1, deriving translucent overlays and warm imagery tones by opacity over them; imagery panels are flat labelled placeholders with captions. Type is a generic condensed display stack for giant type and headings and a generic plain sans for body text; no web fonts, no external requests. Implement the motion exactly as tabled in §8A: slider advances of 300ms ease on a roughly 3.3-second autoplay cadence with pause on hover, focus, and reduced motion; accordion header 300ms, icon 500ms, body height 300ms ease; Submit hover 300ms ease-in-out; hamburger lines 300ms. Everything marked "not recorded" is static, instant, or scroll-progress-driven with no claimed duration. All links point at `#` anchors or `https://umbra-cold-brew.example/` paths and do nothing; the email form never submits. Respect `prefers-reduced-motion` throughout, keep focus visible in the mint-teal accent, and ensure the full page reads correctly with JavaScript disabled: header visible, hero scenes in final state, first accordion open, slider slides reachable as a static strip.

## Verify

- The page opens directly on the hero with the header visible; no loader blocks content at any point.
- Only the seven §1 hex values appear as colours; amber imagery is described and derived, never assigned an invented measured hex.
- Giant type uses a tall condensed generic stack at the measured display scale; body text is a small plain sans; no proprietary font is named or loaded.
- The slider auto-advances about every 3.3 seconds with 300ms ease transitions on track, slides, and shadows; arrows step one slide; autoplay pauses on hover, focus, and reduced motion.
- Accordions start with the first region open and the other two collapsed, and toggle with header 300ms, icon 500ms, and body height 300ms ease.
- Submit hover transitions over 300ms ease-in-out; hamburger lines transition over 300ms; no other element claims a millisecond timing, and every "not recorded" row is static or scroll-driven.
- Every image area is a labelled placeholder panel; there is no video or audio element; no external request is made.
- All names, addresses, and contacts are fictional or `.example`; no real brand, place, or person is named anywhere.
- At 390px wide nothing overflows horizontally, benefit boxes and accordions stack, and the scroll prompt is visible; at 1440px the scenes breathe at full width.
- With JavaScript disabled and with reduced motion set, all content is visible, still, and readable in order.
