---
title: Apex Lens Duo — Automotive Photographers and Directors
sourceUrl: https://benandmartin.com/
siteType: Portfolio & Agency
author: tole
tags: automotive, photography, portfolio, black, motion
---

# Apex Lens Duo — Automotive Photographers and Directors

## Role

You are a front-end developer and creative technologist building a single long scrolling portfolio homepage for a fictional two-person automotive photography and directing duo. You work with a fixed top navigation on desktop, a bottom-centre three-bar menu button on mobile, an enormous sticky wordmark that shrinks as the visitor scrolls, a full-screen intro film placeholder that fades and scales away under scroll, and a very long sequence of full-bleed project blocks, each pairing a huge client name with a smaller project title over or beside large image and film placeholders. Every photograph and film is a labelled placeholder box; you do not fetch, hotlink, or embed real media of any kind.

## Goal

Recreate the feeling of a black gallery wall that never ends: pure black background, white uppercase type, and one enormous automotive image after another, separated only by the next client's name set at headline size. The visitor arrives under a wordmark so large it occupies most of the first viewport, scrolls, and watches the wordmark compress toward the top while the intro film dissolves and grows slightly, handing over to the first project. From there the page is a procession of roughly twenty-two projects. Some fill the whole screen height, some sit side by side in pairs, some are portrait, some landscape, some centred at partial width, but all share the same grammar: a rounded-corner media block on black, a huge name, a smaller title, and occasionally a short line of copy. Hovering a project on a fine-pointer device slowly rounds its corners far beyond their resting radius while the whole block settles to 95% scale and the image inside grows to 110%, a slow luxurious squeeze. Success means the page feels expensive and quiet: no cards, no shadows, no accent colour, no explanatory marketing copy, just scale, black, white, and slow expo easing everywhere.

## Rules

- Fictional content only. The duo is "Apex Lens Duo", the fictional photographers "Arlo Venn" and "Mira Solace". Invent every car marque, model, client, project title, place, and credit. Do not use any real brand, real studio, real person, real car model, or real place name anywhere in the interface, the code comments, or the placeholder labels.
- All media are labelled placeholder boxes, for example `[IMAGE PLACEHOLDER — silver electric coupe in coastal fog, landscape]`, `[VIDEO PLACEHOLDER — tracking shot along a matte black grand tourer, muted loop]`, `[IMAGE PLACEHOLDER — portrait of a rally car under sodium light]`. Placeholder boxes may carry a subtle animated gradient or slow internal scale so motion can be judged, but they must remain clearly labelled placeholders.
- Any email or link shown in the interface must be fictional and use a `.example` address, for example `studio@apexlens.example`, `https://apexlens.example/contact`, and `https://social.apexlens.example/duo`. Never show a real-looking phone number; if a contact line needs one, write `+00 000 000 0000`.
- No cookie banner, consent dialog, privacy notice, newsletter modal, chat widget, or tracking prompt of any kind, even as a visual imitation.
- No proprietary font names. Describe and implement type by character only (see §1) using a variable grotesque sans-serif or an openly licensed equivalent with a weight axis.
- Colour is restricted to the measured palette in §1: black, white, and one mid grey used for text selection. Do not invent accent colours or additional greys as hex values. Intermediate tones come only from opacity over black or white.
- Motion timings must come from the §8A Motion Table. Where the table says "not recorded", choose a tasteful value and mark it in code comments as an estimate; never present an estimate as measured.
- The page scrolls natively as one long document. The wordmark is sticky and scroll-scrubbed; do not pin the whole page, hijack the wheel, or snap between projects.
- Sound is off by default and nothing autoplays audibly. Film placeholders may animate silently and loop; there is no visible play/pause control on the homepage.
- The whole experience must remain usable with a keyboard, with touch, and on a 390px-wide phone. Hover-only effects need tap and focus equivalents, and project blocks must remain reachable links.

# Replica Specification

## §1 Palette and type

Measured palette — exactly three colours; everything else is opacity:

| Role | Hex | Usage |
|---|---|---|
| Void / background | `#000` | Page background, project block background, text on light media |
| Paper / ink | `#fff` | All interface type, menu bars, underlines, wordmark fill |
| Selection grey | `#999` | Text-selection background only; never a surface or text colour |

Opacity system measured from the reference: secondary elements sit at 40%, 50%, or 70% opacity steps; the mobile menu overlay backdrop fades to 50% opacity when open; fully hidden chrome uses 0%. The interface does not invert: it is white on black from top to bottom, and light imagery simply sits inside its rounded block without changing the chrome.

Type character, one variable grotesque voice:

- A neutral grotesque sans-serif with a variable weight axis. The resting weight is 400; headline characters can be driven between weight 400 and weight 900 by pointer proximity (see §6). There is no italic and no second family in the chrome.
- The root font size is set to 62.5%, so 1rem equals 10px. Body type is 1.2rem (12px) below the large breakpoint and 1.4rem (14px) at large widths and above. Line-height is a tight 1.3.
- Body type is uppercase by default with wide letter-spacing of 0.06em. Buttons inherit the same uppercase, wide-tracked treatment. Long-form copy opts out of uppercase only where a project carries a sentence or two.
- Headline type (project client names) is 6rem (60px) on small screens and 8.5rem (85px) at large widths, line-height 0.78, with very tight negative tracking: -0.6rem on small screens, -0.9rem at large widths. Headlines are not uppercase-forced; they keep the case they are written in, which is usually all caps for marque names and sentence case for project titles.
- A giant display size of 40vw exists in the measured system for oversized wordmark-style moments; use it sparingly, only where a single word must fill the viewport width.
- Text selection is grey (`#999`) behind the selected glyphs. Antialiasing is on; there is no text shadow anywhere.

Layout constants measured from the reference: media blocks rest at a 15px corner radius, clipped with `clip-path: inset(0% round 15px)` so the radius can animate. Desktop navigation padding is 40px horizontal and 24px vertical (expressed in the 10px-rem system as 4rem / 2.4rem equivalents). Project text rows use 16px padding on small screens and 40px on large. The mobile menu bars are 40px wide and 2px tall, stacked with 8px gaps. Underlines under the active nav link and inline copy links are 2.5px tall, sitting 1px below the baseline. There are no drop shadows and no borders except the hairline rules inside the mobile menu overlay.

## §2 Fixed desktop navigation

On large screens (1024px and above) a fixed header spans the top of the viewport, above everything else. Inside it, a 24-column grid carries four links in the small uppercase body type: "Selected" at the far left (spanning roughly the first five columns, with a generous right margin), "Automotive" next (around columns 6–9), then a deliberate empty gulf across the middle, "Directors" right-aligned around columns 17–20, and "Contact" right-aligned in the final four columns. The asymmetry is the design: two links clustered left, two pushed right, nothing in the centre.

The current page link carries the 2.5px underline described in §1. Other links have no underline at rest. The header itself transitions over 200ms when its state changes, and the nav container carries an 800ms duration with the expo-out easing `cubic-bezier(0.16, 1, 0.3, 1)` for its show/hide movement; the exact trigger that hides and reveals the nav on scroll was not separately recorded, so implement a restrained version — nav visible at the top of the page and while scrolling up, easing away while scrolling down through projects — and mark the trigger logic as an estimate in code comments. The timings themselves are measured and must be kept.

Below the large breakpoint the desktop nav is removed entirely; there is no hamburger in the header on mobile. Mobile navigation lives at the bottom of the screen instead (§3).

## §3 Mobile bottom menu button and overlay

On screens below the large breakpoint, a fixed bar sits at the bottom centre of the viewport containing a single button: three white horizontal bars, each 40px wide and 2px tall, stacked with 8px gaps, inside 16px of padding. The button has a screen-reader-only "Menu" label and reports its expanded state. The outer bars have transform origins at their left ends (top-left and bottom-left respectively) so they can rotate into a close cross; the middle bar has no special origin. Each bar transitions over 200ms with the quart-out easing `cubic-bezier(0.25, 1, 0.5, 1)` — this is the one motion confirmed in rendered capture on the mobile viewport, firing twice per toggle cycle across all three bars. The bar container starts invisible and is revealed once the intro sequence hands over to the project list; it fades with the same 200ms timing as the other chrome (see §8A).

Pressing the button opens a full-screen menu overlay. The measured choreography, from script values, is:

1. A backdrop layer fades to 50% opacity over 400ms.
2. Each of the four menu items ("Selected", "Automotive", "Directors", "Contact") reveals in sequence: a hairline rule under the item grows from 0% to 100% width over 800ms with expo-out character, and the item title slides up into place (from below its clip) over the same 800ms, both delayed by 100ms per item index, so the fourth item starts 300ms after the first.
3. A social-links row at the bottom of the overlay slides up over 800ms with expo-out character after a 400ms delay.

Closing reverses the same values: backdrop to 0% over 400ms, rules shrink to 0% width and titles slide back up out of their clips over 800ms with the same 100ms-per-item stagger, social row slides down over 800ms after 400ms. Menu item type is the headline size from §1; the overlay background is black. Social links are fictional `.example` destinations. Choosing an item closes the overlay and navigates; the page itself cross-fades as described in §9.

## §4 Sticky shrinking wordmark and intro film

The homepage opens with a tall empty spacer — 70svh on small screens, 40svh on large — followed by the duo's wordmark rendered as a huge vector-style word spanning the full width, sticky at 16px from the top on small screens and 32px on large, with 32px horizontal padding and 32px bottom padding. Its resting height is 30svh on small screens and 60svh on large. The wordmark is white filled letterforms on black, pointer-events disabled so it never blocks project links beneath it, and it sits above the media layer.

As the visitor scrolls the first 500px, two scroll-scrubbed motions run together, each with a scrub smoothing factor of 0.5 (the animation chases the scroll position with half a second of catch-up):

- The wordmark's height compresses from its resting height to a compact header height. The exact compact height values were not recorded as numbers, so choose a compact height that reads as a masthead — roughly a sixth of the resting height — and mark it as an estimate.
- The intro film placeholder directly beneath fades from full opacity to 0 while scaling from 1 to 1.2, so it dissolves and grows as it leaves.

Chrome visibility is tied to the same scroll range: while the visitor is still in the intro zone, the mobile menu button and any auxiliary widget stay hidden; once scrolled past, they fade in over 200ms with a power4-out character, and scrolling back into the intro fades them out over the same 200ms. The intro sequence arms itself after a 200ms delay on load. The intro film placeholder is a muted, looping, inline film block filling its frame with cover behaviour; in the replica it is a labelled placeholder with a slow internal pan, silent, with no controls.

## §5 Project procession — block grammar

After the intro, the page is a single column of about twenty-two project blocks on black, each block a link to a fictional project page. Every block follows the same grammar, with layout variations:

- **Media area**: one or more rounded placeholder blocks (15px resting radius, clipped as in §1), image or film, cover-filled. Measured aspect ratios cluster around 0.67–0.8 (portrait), 1.29–1.51 (landscape), and full-screen-height blocks for hero projects. Some projects are side-by-side pairs: two media blocks with an 32px horizontal gap, the second sometimes hidden below the large breakpoint so mobile shows a single image. Some media sit centred at 60%, 80%, or 90% width. A placeholder in its loading state holds a minimum width of 33vw so the layout does not collapse.
- **Text row**: beneath or overlaid at the block's foot, a flex row with the client or marque name as the huge headline (§1) on one side and the project title right-aligned on the other, vertically centred, padded 16px on small screens and 40px on large, with 32px top and bottom padding rhythm between blocks. A few projects add a short copy paragraph between name and title — two or three lines maximum, sentence case, for example a fictional line about a night drive or a vanishing coastline. One project may carry a quoted line in the copy position.
- **Order and variety**: alternate full-screen landscape, portrait pair, centred partial-width, side-by-side, and film blocks so the scroll rhythm keeps changing. Roughly a third of the blocks should feel monumental (full viewport height), the rest quieter.

Suggested fictional procession (marque — title): "VELMARA — Aurora Concept", "Kestrel Motors — Dune Runner", "ORTO — Night Freight", "The Atlas Book — Of Roads", "HALDEN — The 4", "Halden — Vision Meridian X", "Solenne — The Vanishing of Light", "KAVEL — Traverse", "NORDLYS — Fjord Line", "Pietra — Pietra", "BRUMA — No Problem", "FALCO — Mach Line", "Vantia — iD Concept", "Kestrel — Crossfield", "Lumen Works — Harbour City", "Kestrel — Vale", "Havel — South Coast", "BRUMA — Pere and Cheche", "Xen Tourer — 500", "Bruma — 4D-Kite". Invent the remaining titles in the same terse register. Every name above is fictional; do not substitute real marques.

## §6 Variable-weight headline interaction

Headline characters are individually wrapped so each glyph carries its own variable-font weight, resting at 400. On fine-pointer devices, moving the pointer across or near a headline drives each character's weight between 400 and 900 according to its distance from the pointer: characters nearest the pointer approach 900, distant characters settle back toward 400. Each character's weight change animates over 1000ms with expo-out character, so the boldness ripples and relaxes rather than snapping. The measured mapping uses different distance ranges for headline type versus body type (headline characters respond over a longer range), but the exact pixel radii were not recorded as clean numbers; implement a smooth distance falloff, clamp weights to 400–900, and mark the radii as estimates. On touch devices headlines simply rest at weight 400; do not simulate the effect from scroll position. Respect reduced-motion settings by disabling the weight play entirely.

## §7 Project hover squeeze

On non-tablet, fine-pointer devices, hovering a project block triggers the signature slow squeeze, all with expo-out character:

- The media wrapper's clip radius grows from `inset(0% round 15px)` to `inset(0% round 80px)` while the wrapper scales down to 0.95, over 1600ms.
- Each image or film inside scales up to 1.1 over 1000ms, counteracting the wrapper shrink so the picture grows while its frame contracts and rounds.

On pointer leave, the wrapper returns to `inset(0% round 15px)` and scale 1 over 1600ms, and the inner media return to scale 1 over 1000ms. The effect is disabled on tablet-class and touch devices, where blocks rest at 15px radius and scale 1. Keyboard focus on a project link should trigger the same state as hover. The long durations are the point: a quick pass across a block barely starts the motion, and only a deliberate hover completes the squeeze. Do not shorten these values.

## §8 Auxiliary chrome and page furniture

Beyond the nav, wordmark, and project procession, the homepage is deliberately bare. There is no footer block, no contact section, no about text, and no call-to-action on the homepage itself; "Contact" and "Directors" are separate pages reached from the nav. An auxiliary floating widget element exists in the measured page and shares the 200ms fade behaviour of the mobile menu button (§4), but its content was not recorded; in the replica, either omit it or render a minimal fictional badge (for example a small "Selected work 2019–2026" pill linking to a `.example` address) that fades with the same timing. Do not invent a chat widget, award badge wall, or social rail. Scrollbars are not styled into visibility; the page relies on native scrolling.

## §8A Motion Table

Evidence priority: rendered animation events first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the value was not observed; do not invent a measured claim for it. Script-driven animation on this page runs through a requestAnimationFrame ticker rather than the Web Animations API, so most motion does not surface as rendered CSS animation events; the mobile menu bars are the exception and were confirmed in rendered capture. No consent or loading-spinner artifacts were observed, and no consent UI is replicated.

| # | Element / trigger | Effect | Duration | Delay / stagger | Easing | Evidence |
|---|---|---|---|---|---|---|
| 1 | Mobile menu bars (×3), toggle | Visibility/transform transition, origins top-left / centre / bottom-left | 200 | 0 | cubic-bezier(0.25, 1, 0.5, 1) | Rendered, mobile (6 started events = 3 bars × 2 toggles) |
| 2 | Header container, state change | Transition (property not separately recorded) | 200 | 0 | not recorded | Stylesheet measured |
| 3 | Desktop nav container, show/hide | Movement/opacity transition | 800 | 0 | cubic-bezier(0.16, 1, 0.3, 1) | Stylesheet measured |
| 4 | Page enter/leave (stylesheet layer) | Opacity fade | 400 | 0 | ease (effect-level) | Stylesheet measured |
| 5 | Mobile menu backdrop, open/close | Opacity to 50% / to 0% | 400 | 0 | not recorded (script default) | Script literal |
| 6 | Mobile menu item rules, open/close | Width 0% ↔ 100% | 800 | 100 per item index | expo.out character | Script literal |
| 7 | Mobile menu item titles, open/close | Slide into / out of clip (y to 0 / to -100%) | 800 | 100 per item index | expo.out character | Script literal |
| 8 | Mobile menu social row, open/close | Slide y to 0 / to 100% | 800 | 400 | expo.out character | Script literal |
| 9 | Wordmark, scroll first 500px | Height compress, scrubbed | scrub 0.5 over 500px scroll | 0 | scroll-linked | Script literal |
| 10 | Intro film, scroll first 500px | Opacity 1 → 0, scale 1 → 1.2, scrubbed | scrub 0.5 over 500px scroll | 200 arm delay | scroll-linked | Script literal |
| 11 | Mobile menu button / auxiliary widget, leaving intro | Fade in (autoAlpha) | 200 | 0 | power4.out character | Script literal |
| 12 | Mobile menu button / auxiliary widget, re-entering intro | Fade out (autoAlpha) | 200 | 0 | power4.out character | Script literal |
| 13 | Project media wrapper, hover | Clip radius 15px → 80px, scale 1 → 0.95 | 1600 | 0 | expo.out character | Script literal |
| 14 | Project inner image/film, hover | Scale 1 → 1.1 | 1000 | 0 | expo.out character | Script literal |
| 15 | Project media wrapper, pointer leave | Clip radius 80px → 15px, scale 0.95 → 1 | 1600 | 0 | expo.out character | Script literal |
| 16 | Project inner image/film, pointer leave | Scale 1.1 → 1 | 1000 | 0 | expo.out character | Script literal |
| 17 | Headline characters, pointer proximity | Variable weight 400 ↔ 900 by distance | 1000 | 0 | expo.out character | Script literal |
| 18 | Page transition, enter | Opacity 0 → 1 | 400 | 0 (800 after project leave) | power4.out character | Script literal |
| 19 | Page transition, leave | Opacity 1 → 0 | 400 | 0 | power4.out character | Script literal |
| 20 | Return from project page | Smooth scroll to saved position | not recorded | 300 before scroll starts | browser smooth | Script literal (delay only) |
| 21 | Utility duration steps present in stylesheet | 200 / 400 / 800 transition durations | 200, 400, 800 | 0 | quart-out / expo-out / in-out-expo variants | Stylesheet measured |
| 22 | Easing tokens present in stylesheet | quart-out, expo-out, in-out-expo curves | — | — | cubic-bezier(0.25, 1, 0.5, 1); cubic-bezier(0.16, 1, 0.3, 1); cubic-bezier(0.87, 0, 0.13, 1) | Stylesheet measured |
| 23 | Desktop rendered CSS animation events | None observed; script ticker drives motion | — | — | — | Rendered capture, desktop (0 events) |
| 24 | Wordmark compact height value | — | not recorded | — | — | Not observed as a number |
| 25 | Nav hide/show scroll trigger | — | not recorded | — | — | Not observed |
| 26 | Headline weight falloff radii | — | not recorded | — | — | Not observed as clean numbers |
| 27 | Intro film internal content motion | Placeholder-defined loop | not recorded | — | — | Placeholder-defined |

Notes: the timing system is built from doublings — 200, 400, 800, then the hover pair 1000/1600 — all with expo or power4 out character. Nothing on the page bounces, springs, or loops except the muted film placeholders. Scrubbed motions (rows 9–10) have no fixed duration; they are bound to the first 500px of scroll with 0.5 smoothing.

## Responsive

Measured breakpoints: 640px, 768px, 1024px, 1280px, and 1536px (40/48/64/80/96rem media queries), a max-width 1024px query for media contain behaviour, and hover-capability queries.

- **1024px and above (large)**: desktop nav grid appears; mobile bottom menu button disappears; body type rises to 14px; headline type rises to 85px with -0.9rem tracking; intro spacer shortens to 40svh; wordmark resting height grows to 60svh, sticky offset 32px; project text padding grows to 40px; side-by-side second images appear; top padding on text-led sections grows (a 16.5rem step was measured).
- **Below 1024px**: desktop nav is removed; bottom-centre three-bar menu button appears (revealed after the intro); body type 12px; headline type 60px with -0.6rem tracking; intro spacer 70svh; wordmark 30svh, sticky offset 16px; project text padding 16px; side-by-side pairs collapse to a single media block; some media switch from cover to contain so portrait work is not cropped.
- **640 / 768 / 1280 / 1536px**: measured as available steps in the stylesheet; no homepage-specific behaviour at these widths was separately recorded, so use them only for gradual padding or media-width adjustments and mark any such use as an estimate.
- **Hover capability**: the project squeeze (§7) and headline weight play (§6) apply only on hover-capable, non-tablet pointers. On coarse pointers, blocks rest at 15px radius, headlines rest at weight 400, and every project remains a full-block tap target with the mobile menu reachable at the bottom of the screen.
- Honest limits: behaviour in landscape phones, foldables, and very tall desktop windows was not separately verified; svh units are used for the intro so replicate with small-viewport units and test against mobile browser chrome collapsing. The wordmark must never overlap the desktop nav links illegibly; if the compact height estimate causes collision, reduce the compact height rather than moving the nav.

## What does not exist

- No hero headline, tagline, about section, services list, pricing, testimonials, or client logo wall on the homepage.
- No cookie/consent banner, no privacy notice, no newsletter form, no chat widget, no social share buttons, no search.
- No footer, sitemap, blog, or news section on the homepage; Contact and Directors are separate pages.
- No real photography, real film, real marque names, real model names, or real contact details — labelled placeholders and fictional copy only.
- No accent colour, no gradients in the chrome, no drop shadows, no card borders; media corners and black space do all the framing.
- No autoplay sound, no background music, no sound toggle; film placeholders are silent loops.
- No light-mode/dark-mode switch; the page is always white on black.
- No pagination, progress bar, scroll percentage, or "scroll down" arrow graphic.

## Build

Single-page app or static page, any modern framework or vanilla modules. Structure: a fixed header with the 24-column desktop nav, a mobile bottom menu button plus full-screen overlay menu, a sticky scroll-scrubbed wordmark, an intro film placeholder, and a long project procession component rendering roughly twenty-two blocks from a fictional data list with layout variants (fullscreen, portrait, landscape, side-by-side, centred partial-width, film). Coordinate through a small state store: `menuOpen`, `pastIntro`, `navVisible`, and per-block hover state.

Implementation notes: drive scroll-scrubbed wordmark/intro motion from scroll position with 0.5 smoothing over the first 500px (a scroll-linked animation library or a hand-rolled rAF lerp both work; do not use CSS scroll-timeline if it cannot reproduce the smoothing). Use the measured easing tokens — `cubic-bezier(0.25, 1, 0.5, 1)`, `cubic-bezier(0.16, 1, 0.3, 1)`, `cubic-bezier(0.87, 0, 0.13, 1)` — and expo-out/power4-out character for script tweens. Clip media wrappers with animated `clip-path: inset(0% round …)` exactly as specified; do not substitute border-radius animation, which clips differently. Fonts: one variable grotesque with a 400–900 weight axis, root font-size 62.5%, body 12/14px uppercase at 0.06em tracking, headlines 60/85px at line-height 0.78 with the measured negative tracking. Respect `prefers-reduced-motion`: replace scrubbed scaling with simple opacity, disable headline weight play and the hover squeeze (keep a focus outline), and shorten menu choreography to 200ms fades. Keyboard: Tab order is nav links, menu button, overlay items when open, then project blocks in order; Escape closes the overlay; focus rings must be visible white on black. Performance: lazy-load placeholder media below the fold, cap internal placeholder animation when off-screen or when the tab is hidden, and keep the wordmark as vector/text so it stays crisp while compressing. All copy fictional; all links and emails `.example`; all media labelled placeholders.

## Verify

1. Load: black page, huge white wordmark below a tall empty spacer (70svh mobile / 40svh desktop), desktop nav links "Selected / Automotive / Directors / Contact" in the asymmetric 24-column arrangement with "Selected" underlined; no banner, no headline copy, no footer.
2. Scroll the first 500px: wordmark height compresses with 0.5 scrub smoothing and sticks at 16px (mobile) / 32px (desktop) from the top; intro film fades to 0 while scaling to 1.2; mobile menu button fades in over 200ms power4-out once past the intro, and fades out again when scrolling back.
3. Mobile menu: three 40×2px white bars transition over 200ms with `cubic-bezier(0.25, 1, 0.5, 1)`; overlay backdrop reaches 50% opacity over 400ms; item rules grow to 100% and titles slide in over 800ms expo-out staggered 100ms per item; social row arrives over 800ms after 400ms; closing reverses with identical values.
4. Procession: roughly twenty-two project blocks, each a rounded 15px media placeholder (or side-by-side pair on desktop) with a 60/85px headline name and right-aligned title; aspect ratios vary across portrait, landscape, and full-screen; occasional short copy lines appear; no two consecutive blocks share the same layout variant.
5. Hover squeeze: on a fine pointer, a project wrapper rounds from 15px to 80px and scales to 0.95 over 1600ms expo-out while inner media scale to 1.1 over 1000ms; leaving reverses both; on touch/tablet nothing squeezes.
6. Headline weight: moving the pointer across a headline thickens nearby characters toward weight 900 and relaxes distant ones toward 400, each character animating over 1000ms expo-out; touch devices rest at 400.
7. Page transitions: navigating fades the page out over 400ms power4-out and the next page in over 400ms; returning from a project restores the saved scroll position after a 300ms delay with an 800ms enter delay.
8. Responsive: at 390px there is no desktop nav, the bottom menu button is centred, headlines are 60px, side-by-side pairs show one image; at 1024px and above the nav grid appears, body type is 14px, headlines 85px, wordmark rests at 60svh.
9. Content audit: no real marque, model, studio, person, or place names anywhere; every email/link is `.example`; every image and film is a labelled placeholder; palette contains only `#000`, `#fff`, and `#999` plus opacity variants; no consent or newsletter UI exists.
