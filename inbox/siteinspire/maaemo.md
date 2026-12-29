---
title: Fjellbord — One Quiet Table
sourceUrl: https://maaemo.no
siteType: Restaurant
author: tole
tags: restaurant, splash, minimal, fullscreen-photo, fine-dining
---

# Fjellbord — One Quiet Table

## Role

You are a front-end developer building a single-screen restaurant splash page. The entire experience is restraint: one full-viewport photograph, one centred wordmark, three small star marks beneath it, and four text links pinned to the four corners of the screen. There is no scrolling story, no menu, no gallery, and no marketing copy on this page. Your job is to make the emptiness feel deliberate and expensive rather than unfinished, and to choreograph a slow, calm entrance in which the photograph, the corner links, the wordmark, and the stars arrive in that order.

## Goal

Recreate the reference layout as a fictional fine-dining restaurant called Fjellbord, set in the invented harbour town of Brattvik. A visitor should understand in under five seconds that this is a serious, quiet, reservation-led restaurant, and should be able to reach exactly four destinations: Information, Reservations, Gift Cards, and Contact. Everything else — the story of the kitchen, the menu, the room — lives behind those links and must not leak onto this screen. The page succeeds when it feels like the pause before a door opens: dark, still, and confident enough to say almost nothing.

## Rules

- Build one screen only. The page must not scroll on desktop or mobile; the photograph fills the viewport exactly.
- Use the fictional name Fjellbord everywhere. Invent all copy; do not copy any real restaurant name, chef name, address, or wording.
- Media is a labelled placeholder box, not a real photograph: a full-bleed rectangle labelled "Placeholder — moody dining-room photograph, dark timber and candlelight" that behaves like a cover image.
- The wordmark is typeset text or simple vector letterforms you draw yourself, never a copied logo.
- The three star marks are small generic five-pointed stars drawn as inline SVG shapes.
- Corner links are plain text. No buttons, pills, underlines, icons, or background panels behind them.
- No cookie banner, consent dialog, newsletter popup, chat widget, or announcement bar may appear, ever.
- No prices, menus, opening hours, reviews, or social-media icons on this screen.
- All links point to fictional destinations on a .example domain, for example https://fjellbord.example/information and hello@fjellbord.example for mail.
- Motion must be slow and linear or gently decelerating. Nothing bounces, spins, or loops.
- Respect prefers-reduced-motion by showing the final state immediately with no entrance sequence.

# Replica Specification

## §1 Palette and type

The palette is almost monochrome, measured from the reference stylesheet. The page background behind the photograph is pure black, #000. All text and the star marks are white, #fff. The single interactive colour change is a mid grey, #727272, used when a corner link is hovered or focused. Two further measured tones belong to the wider site system and may be used only if a linked sub-page is later built: an off-white panel tone, #f8f8f8, and a soft near-black, #262626, for body text on light pages. Do not introduce any accent colour — no gold, no green, no red — on this splash screen; the photograph supplies all the colour the page is allowed.

Typography is a quiet humanist sans-serif with a slightly hand-drawn, unhurried character: even stroke weight, open apertures, and no geometric stiffness. Use one family in a regular weight, with a true italic reserved for occasional emphasis on sub-pages. Corner links are set at 16px on small screens and 20px on larger screens, in sentence case with normal letter-spacing — not uppercase, not tracked out. The wordmark is large, light, and widely spaced, rendered as artwork rather than live text so its proportions stay fixed. Base font size for the document is 20px with a line-height of 1.4, although almost no body text is visible on this screen. Antialiased rendering is applied to the small star row so the tiny shapes stay crisp against the photograph.

## §2 The full-screen photograph

The foundation of the page is a single image that covers the entire viewport with object-fit: cover, centred both ways, at 100 percent width and 100 percent height. In this replica it is a labelled placeholder box in a dark, desaturated tone suggesting a candlelit dining room: deep brown-black shadows, a long timber table, soft window light from one side. The placeholder must be sized with responsive sources in mind — the reference serves crops from roughly 672px wide up to 1920px wide — so the box should declare that it swaps to a larger crop on wide screens rather than stretching a small one. There is no overlay gradient, no darkening scrim, and no caption. If the image fails to load, the black page background shows through and the white wordmark and links remain fully legible; the layout must never depend on the photograph for contrast of its essential elements, even though in practice the chosen photograph is dark enough at the corners and centre.

The image container clips its contents with overflow hidden, and the whole composition is positioned absolutely within a main region that spans the viewport. Nothing sits below the fold because there is no fold: the document body itself is fixed to the viewport height with overflow hidden.

## §3 The centred wordmark

At the exact centre of the screen sits the restaurant wordmark, Fjellbord, in white. It is an SVG-style artwork roughly 70px tall on small screens and 110px tall on larger screens, spanning the full width of its container with the letterforms centred, so the name floats in the middle of the photograph with generous dark space on every side. Its vertical position is the true centre of the viewport, nudged up slightly — a negative top margin of about 46px on small screens and 51px on larger ones — so that optical centre, including the stars below, reads as balanced. The letterforms are slender, custom-feeling capitals with uneven, almost carved terminals; when you draw them, keep strokes thin and spacing wide, and avoid any standard bold sans-serif look. A visually hidden top-level heading carries the name Fjellbord for assistive technology, since the artwork itself is decorative text.

## §4 The three star marks

Directly beneath the wordmark, centred on the same axis, is a row of three small white five-pointed stars. The row is about 95px wide and 27px tall on small screens, growing to about 130px wide and 44px tall on larger screens. It sits below the wordmark with a top margin of roughly 40px on small screens and 80px on larger ones, measured from the centre line. The stars are plain filled shapes with no text, no label, and no tooltip; they quietly signal a rating without naming any guide or awarding body. Do not add a fourth star, a year, or the name of any real guide. For accessibility, give the row an aria-label such as "Rated three stars" or hide it from assistive technology entirely, since the Information page carries the details.

## §5 Top corner navigation

Two links occupy the top corners. Top-left reads Information and leads to https://fjellbord.example/information. Top-right reads Reservations and leads to https://fjellbord.example/reservations. Each is positioned absolutely inside a top bar that spans the full width of the screen, 72px tall on small screens, 80px at medium widths, and 110px on large screens. The links sit 27px from the top on small screens and 45px on larger screens, with side margins that grow from 30px to 50px, then 85px, then 98px as the viewport widens, so the text drifts further from the edges on big monitors and the composition breathes. There is no header background, border, or shadow; the bar is transparent and the photograph shows through. The header layer itself ignores pointer events except on the links, so it never blocks the image beneath.

## §6 Bottom corner navigation

The bottom corners mirror the top. Bottom-left reads Gift Cards and leads to https://fjellbord.example/gift-cards. Bottom-right reads Contact and leads to https://fjellbord.example/contact. They live in a bottom bar with the same heights as the top bar — 72px, 80px, then 110px across breakpoints — anchored to the bottom edge of the viewport, with the same growing side margins of 30px, 50px, 85px, and 98px, and the same 27px or 45px offset from the edge. Together the four links frame the photograph like the corners of a picture mount. That framing is the entire navigation design: no menu button, no hamburger, no footer, no breadcrumb. On the fictional sub-pages these same four destinations would persist, but on this screen they are simply four quiet words in four corners.

## §7 The entrance sequence

The page loads dark and assembles itself slowly. At first, the photograph, the wordmark, the stars, and both corner bars are invisible. The photograph fades in first, beginning after a short pause of about 300ms and taking about 800ms, easing linearly so it feels like eyes adjusting to a dim room. The top and bottom bars then slide into place: the top bar starts 100px above its resting position and the bottom bar 100px below, and both glide to rest over about 1400ms after a delay of about 500ms, with a strong ease-out so they settle rather than stop. The wordmark follows later and more slowly: it starts 50px above its final position, fades in over about 1100ms, and drifts down into place over about 1600ms, both beginning at about 1600ms after load, the movement easing out very gently. Finally the three stars fade in over about 1000ms beginning at about 2500ms, the last element to appear, like a signature added after the name. The full sequence takes roughly three and a half seconds and then the page is completely still. Nothing loops, pulses, or parallaxes afterwards.

If JavaScript is unavailable or fails, every element must simply be visible in its final position; the hidden initial states are applied only when scripting is confirmed working, so the page can never be trapped blank.

## §8 Hover and focus states

The only interactive feedback on the page is the corner links changing colour from white #fff to mid grey #727272 on hover, with a 200ms ease-out colour transition. There is no underline, no movement, no background change, and no cursor trickery beyond the standard pointer. Keyboard focus must produce the same grey colour plus a visible focus outline that does not rely on colour alone, since white-to-grey is subtle against a photograph. Links keep generous hit areas through their margins and positioning even though the visible text is small. No other element on the screen responds to hover: the photograph does not zoom, the wordmark does not react, and the stars do not twinkle.

## §8A Motion Table

| Trigger | Element | Effect | Duration | Easing / delay |
| --- | --- | --- | --- | --- |
| Page load | Full-screen photograph | Fades from opacity 0 to 1 | 800ms | Linear, 300ms delay |
| Page load | Top corner bar | Slides down from 100px above into place | 1400ms | Strong ease-out, 500ms delay |
| Page load | Bottom corner bar | Slides up from 100px below into place | 1400ms | Strong ease-out, 500ms delay |
| Page load | Centred wordmark | Fades from opacity 0 to 1 | 1100ms | Linear, 1600ms delay |
| Page load | Centred wordmark | Drifts down 50px into final position | 1600ms | Very gentle ease-out, 1600ms delay |
| Page load | Three star marks | Fade from opacity 0 to 1 | 1000ms | Linear, 2500ms delay |
| Hover / focus | Any corner link | Text colour changes white to mid grey | 200ms | Ease-out, no delay |
| Scroll | Whole page | No scroll-driven motion exists; the page does not scroll | not recorded | not recorded |
| Click | Wordmark, stars, photograph | No click behaviour | not recorded | not recorded |

## Responsive

The composition is identical at every size — photograph, centred wordmark, stars, four corner links — and only scale and spacing change. Corner link text grows from 16px to 20px, side margins step through 30px, 50px, 85px, and 98px, the top and bottom bars grow from 72px to 80px to 110px tall, the wordmark artwork grows from about 70px to about 110px tall, and the star row grows from about 95 by 27px to about 130 by 44px, with its offset below centre doubling from roughly 40px to 80px. Breakpoints in the reference sit near 36em, 45em, 62em, 75em, 83em, and 100em, and the photograph swaps to wider crops as the viewport grows so it never looks soft on a large monitor. On a narrow phone the four links remain in their corners at 16px; the words Information and Reservations must not collide in the middle, which they will not at 360px wide with 30px margins. Because the layout is a fixed single screen, test that mobile browser chrome collapsing or expanding does not crop the bottom links: use a viewport-height unit that accounts for dynamic toolbars, and keep the bottom bar anchored to the visible bottom edge.

## What does not exist

There is no menu, price list, or tasting-menu description on this page. There is no chef portrait, team section, story, or philosophy statement. There is no booking widget, date picker, or availability calendar — Reservations is only a link. There is no address, map, phone number, email address, or opening-hours table; Contact is only a link. There are no social-media icons, press quotes, award logos beyond the three plain stars, newsletter form, gift-card prices, footer, copyright line, language switcher, search box, or cookie banner. There is no scroll indicator, because there is nowhere to scroll. If an element is not named in this specification, do not add it.

## Build

Build a single static page with semantic landmarks: a header containing a nav with the four corner links, and a main region containing the photograph placeholder, the wordmark artwork, and the star row. Use a visually hidden h1 with the restaurant name and a visually hidden heading for the navigation. Position the top and bottom bars absolutely over the full-viewport main region, keep the header layer pointer-events none except on links, and fix the body to the viewport with overflow hidden. Implement the entrance with CSS animations or a small script that adds a loaded class; apply the initial hidden states only under a scripting-enabled class so no-JavaScript visitors see the finished page. Use inline SVG for the wordmark letterforms and the three stars, filled white. Serve the photograph placeholder as a labelled box with cover behaviour and wider crops at larger breakpoints. All links use .example destinations. Keep the whole page dependency-free: no frameworks, no icon fonts, no external requests beyond the placeholder image.

## Verify

Check that the page does not scroll at 1440 by 900 and at 390 by 844, and that all four corner links are visible, correctly labelled, and clickable. Confirm the entrance order — photograph, corner bars, wordmark, stars — and that the page is completely still after about three and a half seconds. Hover and keyboard-focus each link and confirm the 200ms fade to grey and a visible focus outline. Disable JavaScript and confirm the finished composition appears immediately. Enable reduced-motion and confirm no entrance animation plays. Resize from a narrow phone to a wide monitor and confirm margins, bar heights, wordmark, and stars step up smoothly with no overlap. Finally, search the built page for any real restaurant name, real domain, or copied wording and confirm none exists; only the fictional Fjellbord identity and .example links may appear.
