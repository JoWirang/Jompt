---
title: Casa Lume Vineria
sourceUrl: https://afianco.ie/
siteType: Food & Drink
author: tole
tags: wine-bar, restaurant, full-screen-film, serif-navigation, cycling-headline
---

# Casa Lume Vineria

## Role

You are a front-end developer building a one-page homepage for Casa Lume, a fictional small wine room and seasonal kitchen. This is not a long marketing page and it is not a menu page. The entire desktop composition fits one viewport: a full-screen, muted, looping background film sits behind everything; a fixed navigation list occupies the top-left; the wordmark sits at the bottom-left; and in the right-hand half of the screen, near the top, two large serif headlines take turns fading in and out in the same position. There is no hero button, no booking form, no food photography grid, no testimonial, no newsletter field, and no footer on the desktop view. The page's job is atmosphere and wayfinding: the film supplies the room, the type supplies the voice, and the eight navigation words supply every route onward.

On a narrow screen the composition changes rather than merely shrinking. The left column disappears. A three-line burger control appears at the top-right, the wordmark moves to the bottom-left corner, and the cycling headline spans the width of the screen with room reserved on its right so it never runs beneath the burger. Opening the burger replaces the view with a plain white full-screen menu: the same eight navigation words in large serif, then contact details, a social link, a street address, and a privacy link arranged below. That mobile menu is the only place contact details appear.

Add nothing beyond this specification. Do not invent opening hours, a wine list, dish names, prices, reviews, a map, a reservation widget, or extra sections below the fold. The homepage is deliberately almost empty, and that emptiness is the design.

## Goal

One self-contained page that feels like standing in the doorway of a quiet, sunlit wine room: a pale, still composition of near-black extended serif type over a soft full-screen film, with white showing wherever the film does not reach. Everything is set in one elegant wide serif family in two light weights. Navigation words and headlines share the same large fluid size, so the menu reads as part of the editorial statement rather than as interface chrome. Motion is slow and restrained: the whole page fades in over a full second, the background film fades in over half a second, the headline block fades in after a short delay, and the two headlines cross-fade over a full second every four seconds. The only quicker gestures are the navigation words sliding a little to the right on hover and the burger lines folding into a cross, both over 300 ms. Where a duration is not recorded in §8A, do not invent one. The background film is represented by a labelled placeholder panel, never by embedded media, and no audio ever plays.

## Rules

- Use only the fictional brand, navigation labels, headlines, and contact details written in this prompt. Do not substitute any real business name, real address, real telephone number, or real social account anywhere.
- Keep the palette to the four measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, and the placeholder panel. The single gradient on the page fades from transparent to the measured white.
- Type is described by character only. Do not name or load any proprietary font; use a generic serif stack with a wide, light, elegant character for everything.
- Motion must follow §8A, whose timings are measured from the page's own styles and scripts, with the page fade, headline entrance and cycle, and navigation slide confirmed in rendered capture at both sizes. Anything not listed is not recorded and must rest settled: no invented parallax, reveals, marquee, or hover zoom.
- Respect reduced-motion preferences: when reduced motion is requested, show the page settled at once, keep the first headline visible without cycling, and make the burger and menu changes instant.
- All links point to in-page anchors or to addresses ending in .example. The contact address is hello@casa-lume.example, the social link points to a .example address, and the privacy link is an in-page anchor.
- The background film is a labelled placeholder panel reading "Placeholder: full-screen muted looping film of a calm wine-room interior". It is decorative, sits behind all text, and never captures clicks.
- No banner, popup, award badge, chat widget, or consent or cookie banner of any kind appears anywhere on the page. The mobile menu is the only overlay, opened by its burger control.
- The two headlines are exact and alternate in the order given. Do not add a third headline, a subheading, or a call to action beneath them.
- Keep the navigation order exact in both the desktop column and the mobile menu: About, Wine, Dine, Book, Gallery, Vouchers, Private Parties, Sister Kitchen.

# Replica Specification

## §1 Palette and type

Measured colours, and only these four hex values:

- White #ffffff: the page ground wherever the film does not cover it, the mobile menu ground, the end colour of the bottom fade gradient, and text colour when text is selected.
- Near-black #141414: all navigation words, headlines, the wordmark, contact details, and the burger lines.
- Dark grey #2e2e2e: the background colour behind selected text only.
- Pale grey #f2f2f2: a barely-there neutral reserved for quiet placeholder shading; use it sparingly, if at all, and never as a text colour.

No other colours appear: no wine red, no bottle green, no gold, no link blue. The warmth of the page comes from the film placeholder's described scene, not from coloured interface elements. Text selection inverts to white on dark grey; that is the only colour event on the page besides the film itself.

Typography by character: one extended serif typeface with wide letterforms, fine hairline strokes, and a calm, slightly formal bearing, used in a thin weight for headlines and navigation and a slightly firmer light weight for the wordmark, the active navigation word, and the mobile wordmark. A generic serif stack is the fallback character. Line height is tight: exactly 1em for headlines, navigation, and the wordmark, so multi-line headlines stack as a compact block with no airy leading. Body-sized text, which appears only in the mobile menu details, uses a looser 1.5em line height.

Type sizes are fluid. Headlines, navigation words, the wordmark, and mobile menu words share one scale: 32 px on narrow screens, then growing with viewport width from the 720 px breakpoint (about 43 px at a 1440 px viewport), capped at 48 px from 1800 px upward. Detail text in the mobile menu sits at the body scale: 18 px on narrow screens, growing gently with width, capped at 22 px. Nothing on the homepage is set in uppercase, letter-spaced small caps, or bold; hierarchy comes from size, position, and the thin-versus-light weight contrast alone.

Layout character: the page is a fixed, non-scrolling-feeling composition. The film layer is fixed to all four edges. The desktop text layer splits the screen into a left half that carries navigation and wordmark and a right half that carries the headline. Padding is a consistent 1.5rem at the screen edges on desktop and 1rem on mobile. There are no cards, borders, dividers, or corner radii anywhere in the homepage composition; the only rounded shape in the wider system, a 30 px pill outline, does not appear on this page and must not be introduced.

## Background film layer

A fixed layer covers the whole viewport behind everything else, centred both ways, and ignores pointer events entirely. Inside it, the film placeholder panel covers the viewport while preserving its aspect, cropped rather than stretched, so on very wide or very tall screens white ground may show at the uncovered edges. The placeholder is labelled "Placeholder: full-screen muted looping film of a calm wine-room interior" in small near-black serif text, but the label should sit quietly and never compete with the headlines; treat the panel itself as a pale, soft, photographic field. The film is muted, loops, and plays inline in spirit, but in this build it is a still placeholder: no playback controls, no poster frame chrome, no sound toggle, and no click target. It fades in on load (timing in §8A) and then does not move, scale, or react to scrolling or hovering in any recorded way.

## Desktop left column

At viewport widths above the mobile threshold, a left column occupies the left half of the screen with 1.5rem padding and sits above the film layer. It contains exactly two things, pinned far apart: the navigation list fixed at the top-left, 1.5rem from the top edge, and the wordmark fixed at the bottom-left, 1.5rem from the bottom edge. The middle of the left half is empty film. Nothing else belongs in this column: no address, no opening hours, no social icons, no booking button. The column itself has no background panel, border, or shadow; the words sit directly on the film.

## Navigation list

Eight words stacked vertically, one per line, in this exact order: About, Wine, Dine, Book, Gallery, Vouchers, Private Parties, Sister Kitchen. Each word is a link to an in-page anchor or a .example address, set at the large fluid headline size in the thin weight, near-black, line height 1em, with no bullets, numbers, underlines, or separators. The list reads as a column of quiet statements rather than a toolbar.

On hover, a navigation word slides right by 1rem of left padding (timing in §8A) and slides back when the pointer leaves. The word for the current page, when one is marked active, rests further right at 2rem of left padding and switches to the firmer light weight; hovering an active word does not move it further. On this homepage no word needs to be marked active, but the active state must exist in the build so the behaviour is demonstrable. No colour change accompanies hover or the active state; movement and weight are the whole signal.

## Wordmark

The wordmark reads "Casa Lume" in the firmer light weight at the same large fluid size as the navigation, fixed at the bottom-left of the desktop view, 1.5rem from the left and bottom edges. It is a link back to the top of the page. It has no symbol, monogram, underline, or tagline, and it does not change size or position while the page is at rest. Its transition behaviour is recorded in §8A, but no hover movement is specified for it, so it rests still under the pointer.

## Right column and cycling headlines

The right column is positioned against the right edge of the screen, above the film. On desktop it is exactly half the viewport width, with 1.5rem padding at the top and sides and a deeper 4rem of padding at the bottom. At the top of this column sits the headline block: two headlines occupying the same stacked position, one visible at a time, cross-fading in place.

The headlines, exact and in order, are:

1. "A small wine room full of lively bottles from small growers, tucked into the old market quarter."
2. "Wines brought in from the south, and seasonal plates made to let them shine."

Each headline is set in the thin weight at the large fluid size with 1em line height, near-black, left-aligned, wrapping naturally within the right half. The block starts invisible, fades in shortly after load, and then the two headlines alternate every four seconds with a one-second cross-fade (full timing in §8A). There are no controls, dots, arrows, or progress indicators for the cycle, and hovering does not pause it in any recorded way. Below the headline block the right column is empty; do not add supporting copy, a button, or an image.

## Bottom fade gradient

A fixed white gradient strip, 100 px tall, runs along the bottom edge of the viewport beneath the text layer's content but above the film's lower edge in effect, fading from fully transparent at its top to solid white at the bottom 90 percent point. It softens the film where it meets the bottom of the screen, so the wordmark zone and the lower right corner feel washed toward white. It carries no text, captures no clicks in spirit, and must use only the measured white with transparency. Do not extend it, colour it, or add a matching top gradient; the top of the screen has none.

## Mobile burger control

At narrow widths the desktop left column is removed and a burger control appears fixed at the top-right, 1.5rem from the top and right edges, above everything else. It is a stack of three horizontal near-black lines, each 1 px tall, spanning a control about 2.5rem wide and 2rem tall, with the lines spread evenly from top to bottom. There is no label, circle, or background behind it.

When the menu opens, the three lines fold into a cross: the top line rotates 45 degrees from its top-left origin, the middle line fades out, and the bottom line rotates minus 45 degrees from its bottom-left origin, with the lines widening slightly to 115 percent so the cross reaches the corners. Closing the menu reverses the fold. Timing is in §8A. The control toggles the menu on each press and remains visible above the open menu so it can close it.

## Mobile menu overlay

Opening the burger shows a full-screen white overlay, fixed to all edges, with 1rem padding, sitting above the film and headlines but below the burger control. It fades in and out rather than sliding (timing in §8A). At its top, the same eight navigation words appear in the same order, one per line, at the large 32 px narrow-screen size in the thin weight, near-black, with the current page's word in the firmer weight. Pressing a word is a link press like any other; in this build the links point to anchors or .example addresses and go nowhere.

Below the word list, after generous space, the contact details appear in two side-by-side columns of body-sized text with 1.5em line height. The left column holds the email address hello@casa-lume.example as a link, with the telephone number (01) 555 0142 beneath it. The right column holds a single social link labelled "Instagram" pointing to a .example address. Below those columns, a full-width block holds the address "12 Lantern Court, Market Street," on one line and "North Quarter" on the next, followed by a "Privacy Policy" link as an in-page anchor. No other details, hours, or buttons belong in the menu.

## Mobile wordmark and headline

On narrow screens the wordmark "Casa Lume" appears fixed at the bottom-left, 1rem from the left and bottom edges, in the firmer light weight at 32 px, above the film and below the open menu overlay. It remains visible while the menu is closed and is covered when the menu opens. The headline column becomes full width with 1rem padding and a deep 6rem of bottom padding, and the headline block reserves 4rem of right padding so the text never runs under the burger control. The same two headlines cycle with the same timing as desktop. No page title word is shown above the headline on this homepage; that slot exists in the wider system for inner pages and stays empty here.

## §8A Motion Table

All timings below are measured from the page's own styles and scripts. Rendered capture at desktop and mobile sizes confirmed the 1000 ms page fade, the 700 ms headline-block fade, the repeating 1000 ms headline cross-fades, and, on desktop, the 300 ms navigation padding-left slide, all on the recorded easing curve. The background-film fade, burger fold, and mobile-menu fade are measured from the page's styles and script values rather than from that capture, so build them exactly as tabled and no further. The page uses no keyframe animations at all; every movement is a transition or a scripted cycle. The recurring easing curve is cubic-bezier(0.645, 0.045, 0.355, 1), a smooth in-out curve used by nearly every transition on the page.

| Element | Trigger | Effect | Duration | Easing / delay |
|---|---|---|---|---|
| Whole page | Load | Fades from transparent to fully visible | 1000 ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Background film layer | Load, homepage only | Fades in over the white ground | 500 ms | Opacity only; curve not separately recorded |
| Headline block | Load | Fades from invisible to visible | 700 ms | cubic-bezier(0.645, 0.045, 0.355, 1), starting after a 700 ms delay |
| Each headline | Every 4000 ms | Cross-fades with the other headline in the same position | 1000 ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Desktop navigation word | Hover | Slides right by 1rem of left padding, returns on leave | 300 ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Active navigation word | Resting state | Rests at 2rem left padding in the firmer weight; no extra hover slide | 300 ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Burger lines | Menu open / close | Top and bottom lines rotate to plus / minus 45 degrees, middle line fades, lines widen to 115 percent | 300 ms | cubic-bezier(0.645, 0.045, 0.355, 1) |
| Mobile menu overlay | Burger press | Fades in; fades out on close | 150 ms in, 75 ms out | cubic-bezier(0.4, 0, 0.2, 1), opacity only |
| Page content on navigation | Following a link in the wider system | Fades out before the next page fades in | 300 ms | Default easing; not separately recorded |
| Wordmark | Any | No recorded movement; rests still | not recorded | not recorded |
| Background film | Scroll, hover, time | No recorded movement beyond its load fade; placeholder rests still | not recorded | not recorded |
| Headline cycle pause on hover | Hover | No recorded pause behaviour | not recorded | not recorded |

The four-second headline interval is measured from the script that drives the cycle: the first headline shows first, the swap repeats every 4000 ms, and each cross-fade takes 1000 ms, so a headline is fully settled for roughly three seconds before the next fade begins. The headline block's own entrance is separate: it stays invisible for the first 700 ms after load, then fades in over 700 ms. Do not merge these into a single fade, and do not shorten the interval. Under reduced motion, none of these movements run: the page, film placeholder, and first headline are simply present, and the menu and burger change instantly.

## Responsive

Two thresholds govern the page, and they are close but distinct, so keep both honest. The layout and type scale change at 720 px: at and above it, the right column is half width, edge padding is 1.5rem, and type sizes grow fluidly with viewport width until they cap at 1800 px. The choice between the desktop left column and the mobile burger, menu, and wordmark is made at 760 px: at or below it, the mobile chrome shows and the desktop column hides, and this is re-evaluated when the window resizes. Between 721 px and 760 px both rules apply at once, so the mobile chrome sits over a half-width right column; reproduce that overlap rather than tidying it into a single breakpoint.

At desktop size, around 1440 by 900, the composition is: film everywhere, eight navigation words stacked at the top-left at roughly 43 px, wordmark at the bottom-left, and the cycling headline occupying the top of the right half, wrapping to a few lines. At mobile size, around 390 by 844, the composition is: film everywhere, burger at the top-right, headline across the top with right-side clearance, wordmark at the bottom-left, and the white menu with its details when the burger is pressed. The page does not scroll in any meaningful way at either size; there is no content below the fold to reveal. Behaviour at in-between tablet widths beyond the two thresholds above is not separately recorded, so let the fluid type and the two thresholds decide it.

## What does not exist

- No footer, on desktop or mobile. Contact details live only inside the mobile menu.
- No booking form, date picker, or reservation button on the homepage, despite "Book" being a navigation word.
- No wine list, menu items, dish names, or prices anywhere on this page.
- No photographs besides the background film placeholder: no gallery grid, no portrait, no bottle shots.
- No logo symbol or icon set; the wordmark is plain serif text and the burger is three plain lines.
- No search box, language switcher, account area, cart, or newsletter field.
- No headline controls: no dots, arrows, counter, or pause button for the cycling headlines.
- No scroll-triggered reveals, parallax, marquee, or sticky header bar; the fixed elements simply stay where they are.
- No consent or cookie banner, popup, award badge, or chat widget of any kind.
- No second page in this build: every link is an anchor or a .example address.

## Build

Build one self-contained page with no external requests: no web fonts, no scripts from elsewhere, no embedded film or images. Structure it as a fixed film placeholder layer at the back, a desktop left column with the navigation list and wordmark, a right column holding the two stacked headlines, a bottom white gradient strip, and the mobile chrome of burger, overlay menu, and wordmark, showing exactly one of the desktop or mobile arrangements according to the 760 px threshold while the 720 px threshold governs column width, padding, and fluid type. Use a generic wide, light serif stack, the four measured hex values only, and the exact fictional copy given above.

Implement the entrance as three layered fades: the page over 1000 ms, the film layer over 500 ms, and the headline block after a 700 ms delay over 700 ms. Implement the headline cycle as a 4000 ms interval swapping which headline is visible, each cross-fade lasting 1000 ms with the recorded easing curve. Implement navigation hover and the active state as padding-left changes over 300 ms, the burger fold as rotations, a fade, and a width change over 300 ms, and the mobile menu as an opacity fade of 150 ms in and 75 ms out. Honour reduced motion by settling everything immediately and stopping the cycle on the first headline. Keep every link pointed at an anchor or a .example address, and keep the placeholder label on the film layer.

## Verify

Check the finished page at a desktop size near 1440 by 900 and a mobile size near 390 by 844. On desktop, confirm the film placeholder fills the screen, the eight navigation words stack at the top-left in the exact order, the wordmark rests at the bottom-left, the headline sits in the right half, and nothing else is on the page. Wait through at least two headline swaps and confirm the four-second rhythm and one-second cross-fade, with no controls appearing. Hover each navigation word and confirm the 1rem slide, and mark one word active to confirm the 2rem resting offset and firmer weight. On mobile, confirm the burger and bottom-left wordmark replace the left column, the headline clears the burger, the menu opens as a white full-screen fade with the word list and the two-column details plus address and privacy link, and the burger folds into a cross and back. Finally, confirm only the four measured hex values appear, no proprietary font is named or loaded, no real business name, address, or number appears anywhere, every link ends in .example or is an in-page anchor, and reduced motion leaves the page settled with the first headline showing.
