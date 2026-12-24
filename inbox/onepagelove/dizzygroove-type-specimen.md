---
title: Dizzygroove — A Psychedelic Display Typeface Specimen
sourceUrl: https://vertigo.amandapiotrowski.com/
siteType: Landing Page
author: tole
tags: typography, type-specimen, psychedelic, interactive, one-page
---

# Dizzygroove — A Psychedelic Display Typeface Specimen

## Role

You are a front-end developer and interaction designer rebuilding a single-page, first-person type-specimen experience for a fictional display typeface called Dizzygroove. The page is narrated by the typeface itself, in a playful, slightly trippy voice, and it exists to do three things: introduce the letterforms at enormous scale, tell the story of how the face was drawn, and let the visitor play with it — typing their own words, swapping between the swirly display cut and its calmer sister cut, recolouring the canvas, and browsing the full character set. Treat this as a poster that happens to be a website: typography is not decoration here, it is the entire subject, the imagery, and the interface.

## Goal

Build one long scrolling page on a black ground where oversized animated letterforms, saturated acid colours, and a working type tester carry the whole experience. The visitor should feel mildly disoriented in a delightful way — letters spin, bob out of phase with each other, and drift across a very tall quotation section — while every control remains obvious and usable. The page must end with a designer credit block and a clear specimen-download call to action, so the play session converts into a takeaway.

## Rules

- One page only. No routing, no additional views, no modal dialogs, no sign-up form, no shop, no pricing table.
- All copy, names, and credits are fictional. The typeface is Dizzygroove, its sister cut is Dizzygroove Sans, and the designer is Mara Quinn, a fictional final-year graphic design student. Contact, if shown at all, uses a `.example` address such as `hello@dizzygroove.example`.
- Colours come only from the measured palette in §1. Do not introduce additional hues, gradients, or soft pastel tints; the acid contrast against black and white is the identity.
- Letterform artwork is represented by labelled placeholder boxes (for example `[Placeholder: animated letter D artwork]`) sized and positioned exactly as specified. Do not hotlink external images, animated files, or font files.
- The display lettering should be evoked with a generic, widely available heavy rounded display style and tight, swirling presentation; do not name or load any proprietary typeface. Body and interface text uses a clean geometric sans-serif character.
- Never add a cookie banner, consent bar, newsletter popup, chat widget, or marketing overlay of any kind.
- Motion must match the measured timings in §8A. Where a timing is marked "not recorded", choose a restrained equivalent and do not present invented numbers as measured fact.
- Audio is optional and off by default. If included, it starts only from the explicit sound toggle in the navigation and stops on a second press. Never autoplay sound.
- Keep every interactive control keyboard reachable with a visible focus state, and honour `prefers-reduced-motion` by stilling the looping spins and bobs while keeping all content readable.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours, used flat with no gradients:

- Ink black `#000000` — page ground, tester text on light grounds, borders.
- Paper white `#ffffff` — navigation bar, tester canvas default, body text on black, tile grounds.
- Acid magenta `#de02e0` — primary call-to-action ground, one chapter band, tester swatch.
- Electric cyan `#0de1e2` — offset hard shadow behind calls to action, chapter accents, tester swatch.
- Signal yellow `#ffe31a` — chapter band, hover shadow swap, tester swatch.
- Deep violet `#800ae8` — chapter band, hover ground for the download button, tester swatch.
- Acid green `#69f506` — tester swatch and small accents only; use sparingly so it stays shocking.

Type character, described rather than named:

- Display cut: extremely heavy, rounded, swirling letterforms whose counters and terminals curl like a spiral; set at viewport-relative sizes (roughly 8vw to 45vw depending on section) so letters behave like architecture. Uppercase only in display settings.
- Sister sans cut: the same DNA calmed down — still chunky and rounded, but upright, even, and legible at tester sizes. This is the default face inside the type tester.
- Interface/body face: a neutral geometric sans-serif, small (about 1.25vw to 2vw on desktop, never below a readable floor on mobile), modest letter-spacing, used for navigation labels, control labels, chapter body copy, and credits.
- Chapter titles are large display settings (about 4vw on desktop) in white or in the chapter's band colour; body copy sits in a measure of roughly 60–72% of the viewport width with generous line-height.
- Hard offset shadows (about 0.4vw in both axes, no blur) in a contrasting acid colour are the signature elevation treatment for buttons. No soft drop shadows anywhere.

Layout system: a single column on black, sections stacked with very large vertical breathing room (chapter blocks separated by spacers, the quotation section several viewport-heights tall). Content aligns to a left margin of about 7% of viewport width. Almost everything is sized in viewport-width units so the composition scales like a poster; the fixed navigation bar is the exception, holding a constant height of about 55px.

## §2 Animated letter hero

The page opens with no navigation visible and no headline text in the conventional sense. Instead, the letters of the wordmark are set as enormous overlapping animated letter placeholders — the full name stacked and interlocked across two loose rows — filling the first viewport as labelled placeholder artwork. Each letter is its own absolutely positioned block, sized between roughly 60% and 80% of the container width with matching top padding to hold its aspect, and offset with negative margins so the letters interlock and crop against each other and the viewport edges. The effect is a wall of swirling glyphs, not a line of text: a visitor reads the name by recognising shapes, not by scanning a baseline.

Beneath the letter wall, after a deliberate pause, a circular scroll cue fades in: a round placeholder badge with a downward arrow glyph, positioned at the lower centre of the hero. It is a link to the introduction section. Its entrance timing is measured in §8A (a long delay, then a quick fade), so the hero first presents as pure artwork and only then offers a way down. Clicking it triggers the slow, bouncy smooth-scroll described in §8A rather than a native jump.

The hero section carries a very large bottom margin (on the order of 80% of viewport width) so the letter wall scrolls away into blackness before the introduction begins. That empty black interval is intentional pacing; do not fill it with content, dividers, or decoration.

## §3 Fixed navigation bar

Once the visitor has scrolled past the hero and into the introduction, a fixed top bar fades in and stays for the rest of the page. It is white, about 55px tall, full width, with a 4px solid black bottom border, and it sits above all section artwork.

From left to right it contains: the wordmark "DIZZYGROOVE" in the sister sans cut at about 25px, black, vertically centred on a 50px line; a small square sound-toggle placeholder (labelled `[Placeholder: sound on/off icon]`) beside the wordmark, which toggles the optional looping background track and flips its own icon state; and, pinned to the right edge, a magenta download button with cyan hard offset shadow, labelled "DOWNLOAD" in spaced geometric sans. On hover the button's ground swaps to deep violet and its shadow swaps to signal yellow, instantly, with no transition — the swap itself is the feedback.

Clicking the wordmark smooth-scrolls back to the hero over a long, expo-eased duration (measured in §8A). Scrolling back up into the hero hides the bar again. The bar must never cover section headings when anchor scrolling lands: the scroll cue's destination is offset upward by about 75px to compensate.

## §4 Introduction — "About Me"

The introduction is written in the typeface's own voice. A display heading "ABOUT ME" sits at the 7% left margin, followed by two paragraphs of white geometric-sans body copy at a comfortable measure. The fictional copy should introduce Dizzygroove as a groovy display face drawn for a university typography course, explain that its swirls imitate the path the eye travels through a letterform, and invite the visitor to enjoy the dizziness. Keep the tone warm, first-person, and slightly psychedelic without becoming unreadable.

To the right of, or below, the text block sits one large animated letter placeholder (a single swirling glyph, roughly square) that loops continuously. On desktop the text and glyph share a flex row; on mobile they stack, glyph after text. This section is where the navigation bar first appears, so its top padding must clear the fixed bar.

## §5 Three story chapters

Three chapters tell the making-of story, each with the same anatomy: a full-width coloured title band, a spacer, then a flex row pairing a text column with one animated letter placeholder, and a sub-heading plus paragraph inside the text column. Each chapter block reveals on scroll with the measured fade-up treatment in §8A.

Chapter one, band in signal yellow with black display text: title "MY CREATION", sub-heading "CHAOS REIGNS". Copy: the face began as messy sketchbook lines until one swirling round glyph broke through and set the attitude for the rest of the alphabet. The paired placeholder is a round letterform.

Chapter two, band in deep violet with white display text: title "MY EVOLUTION", sub-heading "AGAINST ALL ODDS". Copy: persistence, eraser marks, and sleepless nights; angled forms joined the round ones; the face grew bolder and more confident with each iteration. The paired placeholder is an angled letterform.

Chapter three, band in acid magenta with white display text: title "MY CONCLUSION", sub-heading "TWO SIDES OF THE SAME GROOVE". Copy: the designer had an epiphany and drew a calmer sister cut, so the family now has two personalities — wild display and steady sans. The paired placeholder is a third glyph, visually distinct from the first two.

Chapter title bands run edge to edge with the title text inset to the 7% margin, set in the display cut at about 4vw on desktop. Body copy stays white on black below each band; only the band carries colour. Do not add chapter numbers, dates, pull-quotes, or side navigation — the bands themselves are the wayfinding.

## §6 Tall quotation section

After the chapters comes the page's showpiece: an extremely tall section (about 430vh on desktop, taller in viewport-width terms on smaller screens) containing a single sentence set as scattered, individually positioned words and letters across coloured vertical bars. The fictional sentence reads: "DIZZYGROOVE IS A SENSATION OF MOTION OR SPINNING THAT IS OFTEN DESCRIBED AS DIZZINESS". Words alternate between white display text on black and black or white text riding on tall narrow bars of violet, cyan, yellow, and magenta. Font sizes swing wildly — connective words small, key nouns enormous (20vw and beyond) — and the final word is broken into single letters, D-I-Z-Z-I-N-E-S-S, each absolutely positioned down the section so scrolling assembles the word letter by letter.

Several of these scattered letters are animated: a subset spins continuously in place, and the letters spelling the key motion word bob vertically out of phase with each other, each on its own measured duration and easing curve (§8A). One large glyph counter-rotates against the others. The section has no heading, no caption, and no controls; it is pure scroll-driven poster. Because positions are absolute, the section must reserve its full height in flow so following content never overlaps it, and text must remain selectable and readable by assistive technology in sentence order regardless of visual scatter.

## §7 Type tester

The tester section opens with a display heading: "TYPE TO EXPERIENCE THE HYPNOTIC POWER OF DIZZYGROOVE". Below it, a large editable text area, full width and about 60vh tall, white ground, black text, no border except a 2px white top rule, padded by about 20px, prefilled with that same invitation sentence in uppercase. The default setting is the sister sans cut at about 8vw, left aligned. The visitor can delete the text and type anything; the area grows no scrollbars and shows no character count.

Beneath the canvas, a control deck offers, in order:

- Two typeface options, "DIZZYGROOVE" and "DIZZYGROOVE SANS", as text buttons in spaced geometric sans; the active option is marked with a filled indicator state. Switching changes only the canvas font, never the typed text.
- A size slider: a thin 3px white track with a round thumb, ranging from 5 to 90, mapped directly to viewport-width font size on the canvas. Moving it resizes the typed text live.
- Font colour swatches: seven square swatches in the measured palette order — white, black, magenta, green, cyan, yellow, violet — each labelled for assistive technology ("Font colour: magenta", and so on). Clicking sets the canvas text colour.
- Background colour swatches: the same seven colours, setting the canvas ground.
- Alignment options: left, centre, right, shown as small placeholder icon buttons with an active state.
- A reset button returning the canvas to white ground, black left-aligned sister-sans text at 8vw, restoring the invitation sentence and the default active states.

Control labels ("SIZE", "FONT COLOR", "BG COLOR") appear in small spaced geometric sans above their groups. The deck is duplicated in markup for desktop and mobile arrangements — one arrangement shows on wide screens, the other on narrow — but both must drive the same canvas and stay in sync. Colour changes, alignment changes, and resets apply instantly with no transition; the immediacy is part of the toy-like feel. Guard against invisible text: if the visitor picks identical font and background colours, the page simply obeys — do not add warnings or auto-correction.

## §8 Character grid

Next, the full character set: 52 square tiles in a flex-wrapped grid, each tile about one-ninth of the row width on desktop (11.111% with equal top padding), white ground, separated by hairline black gaps, each containing a labelled placeholder for one glyph. The first 26 tiles are the display cut A–Z; the second 26 are the sister sans A–Z. Tiles have a pointer cursor.

A large focus placeholder, about 35% of the section width, is centred over the grid with pointer events disabled. On desktop, hovering a tile loads that glyph enlarged into the focus placeholder, and moving away clears it. On tablet and mobile widths, tapping a tile loads the glyph instead, since hover is unavailable. The focus glyph swaps instantly with no fade. While the grid is on screen the focus placeholder is visible; scrolling beyond the grid clears its image so no stale glyph floats over later sections. Each tile is a real button with an accessible name such as "Display letter Q" or "Sans letter Q".

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is "not recorded" and must not be invented.

| # | Trigger | Element | Effect | Duration | Easing | Repeat |
|---|---------|---------|--------|----------|--------|--------|
| 1 | Page load, after delay | Hero scroll cue badge | Fade in from transparent | 200 ms, after a 3800 ms delay | not recorded | Once |
| 2 | Continuous | Scattered quotation letters (subset) | Rotate 0deg to 360deg in place | 2000 ms, staggered delays of 0/200/400/600/800/1000/1200/1400/1600 ms across letters | ease-in-out per keyframe | Infinite |
| 3 | Continuous | Hero scroll cue and one large quotation glyph | Slow full rotation 0deg to 360deg | 10000 ms | linear at effect level; ease-in-out per keyframe where recorded | Infinite |
| 4 | Continuous | One large quotation glyph | Counter-rotation 0deg to -360deg | 10000 ms | linear | Infinite |
| 5 | Continuous | Motion-word letter M (desktop) | Vertical bob, translateY 11vw to 0 to 11vw | 2500 ms | cubic-bezier(0, 0, 0.2, 1) family; exact per-letter curve recorded in stylesheet | Infinite |
| 6 | Continuous | Motion-word letter O (desktop) | Vertical bob | 2000 ms | cubic-bezier(0, 0, 0.44, 1) | Infinite |
| 7 | Continuous | Motion-word letter T (desktop) | Vertical bob | 2300 ms | cubic-bezier curve in the same family | Infinite |
| 8 | Continuous | Motion-word letter I (desktop) | Vertical bob | 1600 ms | cubic-bezier curve in the same family | Infinite |
| 9 | Continuous | Motion-word second O (desktop) | Vertical bob | 1900 ms | cubic-bezier curve in the same family | Infinite |
| 10 | Continuous | Motion-word letter N (desktop) | Vertical bob | 2300 ms | cubic-bezier(0, 0, 0.4, 1) | Infinite |
| 11 | Continuous | Motion-word letters (mobile) | Vertical bob, same pattern, retimed: M 2000 ms, O 1800 ms, T 2000 ms, I 1800 ms, second O 1400 ms, N 2000 ms | 1400–2000 ms per letter | cubic-bezier(0, 0, 0.3, 1) family | Infinite |
| 12 | Continuous, while nav visible | Navigation wordmark | Rotate 0deg to 360deg while cycling colour violet to yellow to cyan | 750 ms | ease-in-out | Infinite |
| 13 | Scroll into view | Each of the three story chapters | Fade up: opacity 0 to 1, translateY 100px to 0 | 500 ms, 0 ms delay | ease-in-out | Once per chapter |
| 14 | Scroll past hero | Fixed navigation bar | Fade in | 300 ms | not recorded | Each time the threshold is crossed downward; hides instantly scrolling back |
| 15 | Click hero scroll cue | Whole page | Animated scroll to introduction, landing 75px above the section top | 2500 ms | easeOutBounce | Once per click |
| 16 | Click nav wordmark or return-to-top | Whole page | Animated scroll to hero top | 4000 ms | easeInOutExpo | Once per click |
| 17 | Hover | Download button | Ground magenta to violet, hard shadow cyan to yellow | Instant; no transition recorded | n/a | Per hover |
| 18 | Input | Tester size slider | Canvas font size follows slider value in vw, live | Instant | n/a | Continuous while dragging |
| 19 | Click | Tester colour, alignment, typeface, reset controls | Canvas restyles immediately | Instant; no transition recorded | n/a | Per click |
| 20 | Hover (desktop) / tap (touch widths) | Character grid tiles | Enlarged glyph swaps into centred focus placeholder; clears on mouse-leave | Instant; no transition recorded | n/a | Per tile |
| 21 | Click | Sound toggle | Background track plays or pauses; icon state flips | Instant | n/a | Per click |

Notes: the spinning wordmark (row 12) restarts frequently in practice because the bar is shown and hidden by scroll position; implement it as a plain infinite animation on the wordmark and let visibility govern perception. Animated letter artwork placeholders (hero, chapters, introduction) loop their internal artwork continuously; their internal timing is part of the placeholder artwork and is not recorded here. No loader, spinner, or entrance gate exists on this page.

## §9 Designer credit and specimen download

The final section returns to a calmer register. A display heading "ABOUT MY DESIGNER" introduces a paragraph of white body copy about Mara Quinn, a fictional final-year graphic design and interactive media student with a double concentration in print and interactive design and a particular love of typography. Keep it third-person, warm, and brief — three to four sentences.

Below the credit, a large download call to action labelled "DOWNLOAD PDF SPECIMEN" repeats the magenta ground, cyan hard shadow, and violet/yellow hover swap of the navigation button, at poster scale. It links to a specimen document; in this rebuild it may point to a placeholder `#specimen` anchor, but it must be a real, focusable link with a download affordance. A return-to-top control sits near the end of the page and triggers the long expo-eased scroll of §8A row 16.

The footer is a single line on black: a copyright line for the fictional designer and year, in small geometric sans with left padding aligned to the 7% margin. No footer navigation, no social icons, no newsletter field.

## Responsive

Three measured breakpoint bands govern the layout: mobile up to 767px, tablet 768px to 1024px, and desktop from 1025px up. Both desktop (1440×900) and mobile (390×844) renderings were verified, so the behaviours below are observed, not assumed.

- Hero: letter placeholders restack with larger relative widths and deeper overlaps on mobile so the name still fills the first screen; the scroll cue remains centred and tappable.
- Navigation: the bar keeps its 55px height at all widths; the wordmark, sound toggle, and download button compress but never wrap to a second line.
- Introduction and chapters: flex rows become single columns on mobile, text first, glyph placeholder after; chapter band titles scale up in vw terms so they stay poster-like.
- Quotation section: height grows in viewport-width terms on smaller screens, scattered positions are re-plotted per breakpoint, and the motion-word bob timings switch to the mobile set in §8A row 11. Tablet uses its own intermediate position set.
- Type tester: the mobile control deck arrangement replaces the desktop one; the canvas stays about 60vh tall with the same 8vw default text; swatches remain large enough to tap.
- Character grid: tiles widen per row on smaller screens; the focus placeholder repositions (higher on tablet, centred on desktop) and interaction switches from hover to tap at and below 1024px.
- Body copy: vw-based sizes are floored so paragraphs never drop below a readable size on a 390px-wide phone, even though display sizes continue to scale with the viewport.

## What does not exist

- No cookie or consent banner, no marketing popup, no newsletter capture, no chat widget.
- No shop, cart, pricing, licensing tiers, or checkout; the specimen download is the only conversion.
- No blog, news, case-study index, or secondary pages; everything lives on this one scroll.
- No search field, filter bar, or account/login affordance.
- No social feed embeds, follower counts, or share buttons.
- No loader screen, percentage counter, or click-to-enter gate; content is present immediately, with only the scroll cue delayed.
- No footer sitemap, legal links row, or language switcher.
- No autoplay audio; sound exists only behind the explicit toggle.

## Build

Build a single static page with semantic landmarks: header for the fixed bar, main wrapping the hero, introduction, chapters, quotation, tester, grid, and credit sections, and a footer for the copyright line. Use CSS custom properties for the seven palette colours and reference them everywhere; no other colour values should appear. Size display type and section spacing in vw units with readable floors via `clamp()` for body text. Position hero letters, quotation words, and the grid focus placeholder absolutely inside relatively positioned sections that reserve their full height in flow.

Implement motion exactly as tabled: CSS keyframes for the spins, counter-spin, colour-cycling wordmark, and per-letter bobs (with the mobile retiming inside the mobile breakpoint); an intersection-observer reveal for the three chapters matching the 500 ms ease-in-out fade-up from 100px; scripted smooth scrolling for the cue (2500 ms, bounce-out easing, 75px offset) and wordmark/return-to-top (4000 ms, expo in-out); and a scroll listener that fades the navigation bar in over 300 ms once the introduction threshold is passed and hides it back in the hero. The tester is plain DOM state: typeface buttons, slider, swatches, alignment, and reset all write directly to the canvas element's style, with both control-deck arrangements bound to the same handlers. The character grid binds hover on wide screens and click at touch widths, writing the chosen glyph placeholder into the focus element and clearing it on leave or when the grid leaves the viewport.

All artwork is labelled placeholder boxes with the correct aspect ratios and background colours from the palette; the page must look composed and intentional with placeholders alone. Respect `prefers-reduced-motion` by pausing infinite animations and replacing scripted scrolls with instant jumps. Ensure focus order follows visual order, every control has an accessible name, swatch buttons announce their colour, and the scattered quotation remains a single readable sentence to assistive technology.

## Verify

- Palette audit: exactly the seven measured hex values appear in the stylesheet, each used flat, with no gradients and no additional hues.
- Hero fills the first viewport with overlapping letter placeholders; the scroll cue appears only after its delay and fade, and clicking it lands at the introduction with the navigation bar clear of the heading.
- Navigation bar is hidden in the hero, fades in over 300 ms in the introduction, stays fixed thereafter, and its download button swaps ground and shadow colours instantly on hover; the wordmark spins and cycles colour while visible.
- All three chapters reveal once with the 500 ms fade-up; bands read yellow, violet, magenta in order.
- Quotation section occupies several viewport heights; scattered letters spin at 2000 ms with staggered delays, the motion word bobs out of phase at the tabled per-letter durations, and one glyph counter-rotates at 10000 ms.
- Tester: typing works, both typeface options switch the canvas face, the slider resizes text live between 5vw and 90vw, all seven font and background swatches apply instantly, alignment toggles, and reset restores the default sentence and styling. Desktop and mobile decks stay in sync.
- Character grid shows 52 tiles; hover or tap enlarges the correct glyph in the focus placeholder and clearing behaves as specified.
- Responsive checks at 1440×900 and 390×844: no horizontal scrolling, no overlapping text, navigation never wraps, body copy stays readable, and mobile bob timings differ from desktop as tabled.
- No banner, popup, or overlay appears at any scroll depth; no audio plays before the sound toggle is pressed; reduced-motion mode stills the loops while keeping every section readable.
