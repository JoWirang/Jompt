---
title: Static Mischief
sourceUrl: https://nogood.studio/
siteType: Portfolio
author: tole
tags: illustration, retro-tech, portfolio, marquee, print-shop
---

# Static Mischief — Retro-Tech Illustration Portfolio

## Role

You are a front-end developer building a single-page portfolio for a fictional independent illustrator. Build one self-contained page with semantic HTML, one stylesheet, and a small amount of vanilla JavaScript for the mobile menu, scroll-reveal states, a rotating availability line, and a fake audio-player toggle. No frameworks, no build step, no external assets: every picture is a labelled placeholder box drawn with CSS.

## Goal

Recreate the feel of a loud, print-inspired illustrator's homepage: a thin scrolling announcement ticker, a bordered navigation bar, a lime hero grid mixing a big statement with a system-log list, a near-black work section with a huge client-name marquee and project rows, a monograph sales block, a membership block, a pirate-radio block with animated sound bars, a small print shop grid, and a lime footer. The page should read like a zine crossed with a terminal window — pixel-flavoured display type, monospace micro-labels, hard 1px borders everywhere, and almost no rounded corners.

## Rules

- Every brand, person, client, product, place, price, and sentence on the page is fictional; use exactly the invented copy given in this specification.
- All imagery is a labelled placeholder box (a bordered rectangle with a centred caption such as "Placeholder — hero illustration"). Never hotlink or invent image URLs.
- Links are dummy anchors (`#work`, `#shop`, and so on). The only email shown is `hello@staticmischief.example`.
- Colours come only from the measured palette in §1. Do not introduce extra hues.
- Motion timings come only from the §8A table. Where the table says "not recorded", do not invent a duration — either omit the effect or use an instant state change.
- No cookie banner, no consent dialog, no newsletter pop-up, no chat widget.
- Keep the whole page inside a bordered column: side borders on the body wrapper, maximum width 1728px, centred.

# Replica Specification

## §1 Palette and type

Measured palette (use only these seven colours):

- Ink near-black `#1C1C1C` — body text, borders, dark section backgrounds, primary buttons.
- Warm paper `#FBFAF3` — page background and text on dark sections.
- Muted parchment `#E9E5DB` — placeholder fills, secondary panels, hover text on dark.
- Acid lime `#D0FA66` — hero background, mobile menu overlay, footer, highlight pills.
- Signal red `#E94736` — the radio block accent, live dot, small badges.
- Process yellow `#FDEB65` — sparing highlights: the "out now" tag and ticker separators.
- Slate grey `#515A63` — secondary text, metadata, muted labels.

Type, described by character only:

- Display face: a chunky pixel/blocky grotesque used in uppercase for the giant marquee words, section titles, buttons, and the ticker. Tight letter-spacing (around −0.03rem to −0.1rem at large sizes), line-height near 1.
- Body face: a neutral humanist sans for paragraphs and project descriptions, 1rem base, letter-spacing about −0.01rem.
- Mono face: a typewriter-style monospace for micro-labels, log rows, prices, and timestamps, mostly 0.6rem–0.8rem, uppercase with slight tracking.

Measured sizes to anchor the scale: giant marquee/header text 4rem on desktop (2.25rem on small screens), page headings 3rem (1.8rem small), section titles around 2rem, lead paragraphs 1.3rem–1.6rem, body 1rem, small labels 0.6rem–0.875rem. Corners are essentially square: 2px radius on cards and buttons, full circles (50%) only for the live dot and the rotating badge, and 999px pills for radio quality chips.

Layout primitives: sections are full-width bands separated by 1px ink borders; inside, a grid with a narrow sticky left column (label + intro that sticks while the right column scrolls) and a wider right column. Gaps are generous (the marquee gap variable measures 80px desktop, 50px for the top ticker). Alternate band backgrounds in this order: lime hero, ink work, ink book, paper membership, lime radio intro, paper shop, lime footer.

## §2 Announcement ticker and navigation

At the very top, a slim ink-black ticker band about 58px tall containing a horizontally scrolling marquee. Its repeated message, in pixel uppercase small type with a lightning separator glyph, reads: "Shop closed for the holidays — shipping resumes January 6 ⚡" repeated enough times to fill twice the viewport width, duplicated once for a seamless loop. Text is paper-coloured; the separator may be process yellow.

Below it, a navigation bar on paper with a bottom border: left, a small square logo placeholder captioned "SM"; then text links Work, Sketchbook, Shop, About, Now; right, a "Static Radio" link preceded by a small red live dot that blinks, and a cart link reading "cart €0.00". On mobile the links collapse behind a hamburger button that opens a full-screen lime overlay menu (see Responsive). Nav links darken/soften on hover with a colour transition (see §8A).

## §3 Hero — lime grid

A lime band split into columns. Left column: a large placeholder box labelled "Placeholder — featured illustration" on a parchment fill, with a circular rotating badge overlapping its corner; the badge text reads "UP TO MISCHIEF ⚡ UP TO MISCHIEF ⚡" set around the circle, and the badge fades/rises in on load. Middle column: a small tag "Out now", the line "The Static Mischief Book — €64", then an availability block: "Available for projects", "Get in touch: hello@staticmischief.example", "Based in Port Sable." Then the main statement in large type: "Illustration inspired by retro tech and fuelled by open-web counterculture." followed by a paragraph: "I'm Mara Venn, aka Static Mischief, an illustrator based in Port Sable. I started working under the pseudonym in 2021. It provided a space to experiment and create work I found meaningful."

Right column (hidden on small screens): a "System Log" panel — a monospace list with category labels and titles, each row separated by a hairline: PROJECT / Pocket Recorder Mk II; PRODUCT / The Static Mischief Book; ADDITION / Book press kit; UPDATE / Printed, signed, shipped; MEMBERSHIP / Release Notes / Echo — Loops. Under it, a "Now" note: "I launched a membership club and, predictably, made it my latest obsession. With client work quiet, I'm focussing on promoting the book." plus a "Read more" link. Then a "Shop > Latest" mini-row repeating the book title and price, and a "Recent supporters" label with a row of small circular placeholder avatars.

## §4 Work — dark band, client marquee, project rows

An ink-black band with paper text. Header row: a small label "featured work /" and a link "all work". A lead paragraph: "My illustrations, through the rickety hardware and clunky modded devices they feature, are informed by notions of ownership and control." plus the availability line and email repeated small.

Then a full-width client marquee in giant pixel uppercase (4rem): "VOLTFM — RODEO AUDIO — BLOCKHAUS — WIRED-UP — TABFEST — BITBOXED — FOLDLINE — VOLTAGE CLUB —" duplicated for looping. Below, a two-image slideshow strip (placeholder boxes cross-swapping on a stepped timer, §8A). Then project rows, each row a hairline-separated line with project title, slash, client, and category right-aligned in mono: "Pocket Recorder Mk II / Rodeo Audio / Social Campaign"; "Gamepop Arcade / VoltFM / Editorial"; "Quantum Resistance / TabFest / Event Poster"; "Sovereign Electronics / Blockhaus / Illustration"; "SR Mining Corp. / Satoshi FM / Event Poster"; "Run The Code / Mindcrowave / Illustration". Rows are links; on hover the row text shifts toward parchment. A wide placeholder banner labelled "Placeholder — selected work collage" closes the band.

## §5 The book — dark sales block

Continuing on ink: left sticky column with the stacked display title "The / Static / Mischief / Book" in large pixel type and a paragraph: "A self-published monograph bringing together five years of illustration projects, outlining the backdrop for and context within which my work was created." Two order-option cards with 2px radius and translucent paper fill: "Collectors edition — Sold out" (disabled-looking) and "The Static Mischief Book — Signed & numbered — / 400 available — €64 + shipping" with a lime "Purchase" button. Right column: a square slideshow of two placeholder boxes labelled "Placeholder — book cover" and "Placeholder — book spread", swapping on the slow stepped timer.

## §6 Membership block

Paper background, two columns. Left sticky column: "Support Static Mischief on the membership club and help me make more independent work." with a paragraph explaining the club shares process, thinking, and obsessions, and an ink button "Join the club". Right column: an ink placeholder panel labelled "Placeholder — membership illustration" with generous padding, then a "Latest from the club" list with mono dates: "Release Notes / Echo — Loops — A portrait study that could become the first Print Club edition. 07/12/2026"; "Monthly Wallpaper / December '26 — 01/12/2026"; "The Monthly Recap / November '26 — 30/11/2026".

## §7 Pirate radio block

A lime intro band: left, small mono stats ("24/7", "scrap parts", "basement broadcast"); centre, the stacked title "Static / Mischief / Radio" and the line "A 24/7 pirate radio station running on scrap parts and broadcasting from a basement somewhere." Right, a "Latest radio zaps" feed: three short mono chat-style messages that animate in staggered on load, each with a sender handle and a tiny lightning amount, for example "@voltfox ⚡21 — that last track rewired my brain". Below, a wide ink player panel: a placeholder labelled "Placeholder — radio visualiser", a big circular play button overlay, and a control bar that fades in on hover/focus with play/pause, a "Live" pill, an "Auto" quality pill, and three animated sound bars beside the now-playing label. The play toggle is decorative: clicking swaps the icon and starts/stops the sound-bar animation; no real audio. This whole radio section is hidden on small screens except the title and intro line.

## §8 Shop — marquee and grid

A paper band headed by another giant pixel marquee repeating "SHOP STATIC MISCHIEF MERCH —" and the intro line "Limited runs, produced locally. Shipped with care from the workshop in Port Sable." A grid of four product cards, each a placeholder image area (alternate parchment, ink, and muted fills; images zoom very slightly on hover) with a mono caption row: "The Static Mischief Book — €64"; "OffChain Ramen Print — 50×70cm — €110"; "Satstreamer Print — 50×70cm — Sold out"; "Zero Trust Tee — Black — €28". Sold-out items show the words in slate instead of a price.

## §8A Motion Table

Timings below are measured values reconciled from rendered animation events first, then the stylesheet. Anything not observed is marked "not recorded" and must not be given an invented duration.

| Trigger | Element | Effect | Duration | Easing / notes |
|---|---|---|---|---|
| Load | Top ticker track | Infinite horizontal scroll, translateX 0 → −100% minus gap | 45000ms | linear, infinite |
| Load | Client-name marquee | Infinite horizontal scroll | 30000ms | linear, infinite |
| Load | Shop marquee | Infinite horizontal scroll | 20000ms | linear, infinite |
| Load | Slowest ticker track variant | Infinite horizontal scroll | 90000ms | linear, infinite |
| Load / feed update | Ticker and zap-feed items | Fade in | 400ms | ease |
| Load | Chat/zap messages | Rise 10px and fade in, staggered delays 0/80/160/240/320ms | 400ms | ease, forwards |
| Scroll into view | Fade-in blocks (badge, video panel, section media) | Opacity 0→1, translateY 16px→0 | 600ms | ease |
| Always | Sound bars (3 spans) | Height 3px↔10px, delays 0/320/640ms | 1600ms | ease-in-out, infinite |
| Always | Live dot in nav | Opacity blink 0→1→0 | 2000ms | linear-ish, infinite |
| Always | Two-image slideshow | Stepped swap, second image delayed half cycle | 6000ms | steps(1), infinite |
| Always | Three-image slideshow | Stepped swap, delays 0/3000/6000ms | 9000ms | steps(1), infinite |
| Always | Slow home slideshow | Stepped swap, delays 0/5000ms | 10000ms | steps(1), infinite |
| Hover | Links and buttons | Background/colour change | 400ms | ease |
| Hover | Radio pills | Background change | 200ms | ease |
| Hover | Zap button | Background and colour change | 150ms | ease |
| Hover | Shop/zoom images | Scale to 1.01 | 400ms | ease |
| Hover/focus | Radio control bar | Opacity fade in | 200ms | ease |
| Tap (mobile) | Full-screen menu overlay | Slide in from the side | 500ms | ease |
| Rotating availability text | Fade/translate swap | 300ms | ease |
| Page background change | Body background-colour | 400ms | ease |
| Parallax footer image | Scroll-linked shift | not recorded | do not invent; static is acceptable |
| Rotating circular badge | Continuous rotation | not recorded | keep static or omit rotation |
| Cart drawer / checkout | Any motion | not recorded | not part of this page |

## Responsive

Breakpoints measured in the stylesheet: small up to 768px, medium 769–1279px, large from 1280px, extra-large from 1729px; hover-specific styles are gated behind a hover-capable media query. Both a 1440×900 desktop and a 390×844 mobile rendering were observed, so the following is verified at those two sizes; intermediate widths follow the breakpoint rules but were not individually rendered.

- Desktop: multi-column grids with sticky left columns, giant 4rem marquees, right-hand system-log column visible, full radio player visible.
- Mobile: single column; nav links hidden behind a hamburger that opens a full-screen lime overlay sliding in over 500ms; hero right column and radio player hidden; headings drop to about 1.8rem and marquee type to 2.25rem; project rows stack title over metadata; shop grid becomes one card per row; page height grows roughly fourfold, so keep section spacing tight and borders consistent.

## §9 Footer

A lime footer. Top: a wide placeholder banner labelled "Placeholder — footer artwork" with the tagline overlaid: "Freelance illustration inspired by retro tech and fuelled by open-web counterculture." Then a grid: left, "Get in touch — hello@staticmischief.example"; middle, menu links Work, Shop, About, Now, Radio; right, social links listed as plain text labels (Nostr, Bluesky, Membership, X, Instagram) pointing at dummy anchors. Bottom row in small mono: "node offline" status with a slate dot, then "Terms — Privacy — Stats — Static Mischief © 2026".

## What does not exist

- No cookie or consent banner of any kind.
- No real audio playback, cart, checkout, or account system — buttons are decorative.
- No search, filters, pagination, or blog index on this page.
- No rounded card shadows or gradients; surfaces are flat colour with 1px borders.
- No photography: every visual is a labelled placeholder box.

## Build

1. Write semantic HTML: header (ticker + nav), main with one section per band (§3–§8), footer (§9). Use lists for the log, project rows, and shop grid.
2. Define the seven palette colours as CSS variables and use them everywhere; square corners except dots, badge, and pills.
3. Build each marquee as a flex track containing the content twice, animated with the §8A durations, `overflow: hidden` on the wrapper, gap 80px (50px for the top ticker).
4. Slideshows: stack placeholder boxes absolutely, animate opacity with steps(1) timing and the measured delays.
5. JavaScript: IntersectionObserver adds the visible class for 600ms fade-ins; hamburger toggles the mobile overlay; play button toggles its icon and the sound-bar animation class; rotating availability line swaps text with the 300ms fade. Nothing else.
6. Respect `prefers-reduced-motion` by pausing marquees and slideshows.

## Verify

- Page renders at 1440×900 and 390×844 with no horizontal scrollbar and no overlapping text.
- All seven palette colours and no others appear; grep the stylesheet for hex values to confirm.
- Marquees loop seamlessly at 20000/30000/45000ms; sound bars pulse at 1600ms with staggered delays; fade-ins trigger once on scroll at 600ms.
- Mobile menu opens and closes; radio section collapses correctly on small screens.
- Every image area is a labelled placeholder; the only email is the `.example` address; all copy matches the fictional text in this specification.
