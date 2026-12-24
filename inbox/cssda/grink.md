---
title: "Fizzora — New Flavours of Sparkling Soda"
sourceUrl: https://client-dviga.tilda.ws/grink
siteType: Food & Drink
author: agot
tags: beverage, product-launch, scroll-animation, bold-type, flavour-grid
foreignCopy: true
---

# Fizzora — New Flavours of Sparkling Soda

## Role

You are a senior creative developer building a single-page product-launch site for a fictional sparkling soda brand named Fizzora. You work with semantic HTML, modern CSS, and vanilla JavaScript, adding scroll-driven animation only where this specification names it. Every flavour, slogan, claim, and credit in the finished page is invented for this build; nothing refers to a real drink, bottler, or campaign. The page copy is written in English for this build, in the loud, poster-like voice of a flavour launch.

## Goal

Build one long, loud, scrolling poster page that announces new soda flavours. A fixed top bar carries three chunky navigation pills. The hero stacks enormous uppercase headlines over a full-bleed muted looping video, with a bottle placeholder rising through the type. A dark indigo section presents the flagship dark soda, then a flavour wall invites the visitor to try them all: eight flavour cards, each opening a detail popup with tasting notes and a short specification list. Fruit and bottle imagery drifts, rotates, and parallaxes as the visitor scrolls, so the page feels like a printed poster that will not sit still. The mood is playful and saturated — indigo, coral, turquoise, and off-white — never minimal, never corporate.

## Rules

- One page only. No routing, no shop, no basket, no account, no newsletter form, no cookie banner, and no chat widget.
- Every bottle, fruit, and splash is a labelled placeholder: a flat colour field or generated gradient with a centred caption such as "Placeholder image — coral soda bottle with citrus slices". Never hotlink photography and never reproduce a real label or logo.
- Two muted, looping, inline video placeholders appear: a tall hero film and a shorter mid-page film, each with a poster placeholder, or an animated gradient labelled as placeholder video when no asset exists. Video never carries sound and never autoplays with audio.
- All copy is fictional. Flavour names, tasting notes, energy values, and the footer credit are invented. No prices, no currency symbols, and no currency codes anywhere.
- Motion values in the motion table are exact. Do not round durations, do not substitute a generic ease, and do not add entrance animation to elements the table leaves still.
- The page must remain readable with JavaScript disabled: headlines, flavour cards, and footer render in document order, and popups degrade to plain sections.
- Respect prefers-reduced-motion following the fallback column of the motion table; parallax and drift stop entirely, content stays.

# Replica Specification

## §1 Palette and type

The palette is a saturated poster system built on indigo. The primary brand indigo is #5e62d0, used for large section grounds and headline fills. The deep indigo is #282e66, used for the flagship dark-soda section and footer ground. Off-white #fbfbf9 is the light section ground, with #f5f5f5 as a secondary light panel and pure white #ffffff for type on colour. Turquoise #4dced2 marks the cooling and citrus flavours. Coral red #ff4a50 and its deeper partner #e53a3f mark the berry flavours and call-to-action accents. Pale lavender #edeef8 and #cecfeb tint card backgrounds and hairlines on light sections. Near-black #131313 carries body text on light grounds. Each flavour owns one accent from this set, and a flavour's card, popup, and headline share that accent so the wall reads as a colour index.

Typography is a heavy grotesque sans throughout, with a system sans fallback stack; there is no serif and no script face. Hierarchy is scale and case, not family. Hero headlines run at 100px to 110px on desktop, uppercase, tight line height near 1.0, stacked in short lines. Section headlines run 60px to 80px uppercase. Flavour names on cards run 28px to 40px. Body copy and tasting notes run 14px to 16px with line height near 1.45. Small specification rows and badges run 12px to 14px. Rotated side labels and oversized background words repeat the flavour name at low opacity behind the bottle placeholder. Letter spacing stays normal; the loudness comes from size, weight, and colour, not tracking.

## §2 Fixed top bar

A fixed bar sits at the top of the viewport, transparent over the hero and gaining a solid ground once the visitor scrolls past it. It carries three chunky pill buttons naming the three page destinations: the creamy soda, the dark soda, and the flavour wall. Each pill is a solid colour block with white uppercase text, generous padding, and a fully rounded radius; the label repeats in a stacked double line inside the pill so it reads as a small poster rather than a menu item. Clicking a pill smooth-scrolls to its section. On entrance, the bar's elements slide and fade in over 1200ms ease-out, with the centre group arriving after the sides. On narrow screens the three pills shrink, keep one line each, and never wrap onto a second row.

## §3 Hero: new flavours announcement

The hero fills the first viewport over the tall muted looping video placeholder, darkened just enough for white type. Enormous uppercase lines announce the launch in short stacked phrases — get ready, for new flavours, of the soda — with one line in outline stroke style and the brand name filled solid. A bottle placeholder stands centre-right, overlapping the type, with fruit placeholders orbiting it at different depths. A short tasting note sits low-left in body size, and a rotated badge reads as a burst sticker near the bottle shoulder. As the visitor begins scrolling, the bottle and fruit drift downward and rotate a few degrees while the headline lines slide apart horizontally, all scrubbed to scroll position over long distances rather than triggered once. The hero never blocks scrolling, and the video pauses when it leaves the viewport.

## §4 Flagship dark soda section

A deep indigo #282e66 section presents the flagship dark soda. The flavour name repeats three times as oversized stacked lines — name, name, reversed name — filling the width behind a centred bottle placeholder. A short slogan line sits above the stack, a tasting paragraph below it, and three single-word qualities are set as a spaced row: classic, beloved, bracing, in the invented copy of this build. A second, shorter muted looping video placeholder may run behind the lower half of this section. Scrolling through the section moves the repeated name lines in alternating horizontal directions at different speeds, so the stack shears gently while the bottle stays centred. Text is white throughout; the only accent is the flavour's coral badge.

## §5 Flavour wall

A light off-white section carries the invitation headline — try them all — followed by a grid of eight flavour cards. Each card shows a bottle placeholder, the flavour name at 28px to 40px, a one-line tasting hook, and a small badge where relevant, such as a no-sugar badge or a cooling-effect badge. Cards sit on pale lavender #edeef8 or on their flavour accent at low tint, with square corners and no shadow; the loudness is colour and type, not elevation. Cards reveal in a staggered rise as the wall enters the viewport. Hovering a card lifts the bottle placeholder slightly and deepens the accent; the whole card is a button that opens that flavour's popup. The eight invented flavours span citrus, berry, tropical, herbal, and zero-sugar directions, each with its own accent from the palette in section one.

## §6 Flavour popups

Each flavour opens a full-screen popup on its accent ground. The layout mirrors the card at poster scale: a slogan line at the top, the flavour name in enormous uppercase lines, a large bottle placeholder, a tasting paragraph, and a specification list of three short rows — base, juice content, aroma note — followed by an invented energy line. A close button sits top-right, large and unmissable. The popup fades and scales in quickly, traps focus while open, closes on Escape and on backdrop click, and returns focus to the card that opened it. Only one popup exists at a time; opening a second flavour replaces the first. With JavaScript disabled, the same content renders as stacked sections after the flavour wall.

## §7 Footer

The footer is a single deep indigo band. It carries one short line of invented credit with a year, set small in white, and repeats the three navigation pills in miniature for a last jump back up the page. There are no social icons, no address block, no legal link farm, and no signup field. The band is short; the page ends with colour, not paperwork.

## §8A Motion Table

Evidence order: CDP rendered values first, then CSS-measured declarations, then JS literals. Rows marked CDP were recorded from the running page across load, hover, scroll, and mobile passes; rows marked CSS come from the served stylesheets and inline style blocks; the animation library in the bundle drives scroll-scrubbed movement whose step values live in markup data attributes, recorded behaviourally in rows 13 and 14.

| # | Element / trigger | From → To | Duration / delay / stagger | Easing | Evidence | Reduced-motion fallback |
|---|---|---|---|---|---|---|
| 1 | Top bar elements, page load | left offset and opacity 0 → rest | 1200ms | ease-out | CDP | Bar present at rest |
| 2 | Hero headline lines, page load | top offset and opacity 0 → rest | 1200ms | ease-out | CDP | Headlines at rest |
| 3 | Secondary hero elements, page load | left offset → rest | 600ms | ease-out | CDP | Elements at rest |
| 4 | Page sections, scroll into view | opacity 0 → 1 | 500ms | ease | CDP | Sections visible |
| 5 | Flavour card group, scroll into view | opacity 0 → 1 | 200ms | ease-in-out | CDP | Cards visible |
| 6 | Hero badge atom, page load | keyframed rise and fade | 1000ms, delay 500ms | linear | CDP | Badge at rest |
| 7 | Hero fruit atom, page load | keyframed rise and fade | 1000ms, delay 700ms | linear | CDP | Fruit at rest |
| 8 | Hero bottle atom, page load | keyframed rise and fade | 1000ms, delay 900ms | linear | CDP | Bottle at rest |
| 9 | Hero sticker atom, page load | keyframed rise and fade | 1000ms, delay 1100ms | linear | CDP | Sticker at rest |
| 10 | Header centre group, page load | keyframed slide and fade | 1000ms, delay 200ms | linear | CDP | Group at rest |
| 11 | Scroll-scrubbed drift wrapper, long | translate and rotate scrubbed to scroll | 10000ms scroll distance | linear | CDP | No drift |
| 12 | Scroll-scrubbed drift wrapper, short | translate and rotate scrubbed to scroll | 5600ms to 7600ms scroll distance | linear | CDP | No drift |
| 13 | Bottle and fruit parallax, scrolling | translateY up to 290px, rotate up to 5deg, scrubbed | distance set per element in markup | linear scrub | CSS | Static composition |
| 14 | Headline shear, flagship section scroll | repeated name lines translateX in alternating directions | scrubbed to section scroll | linear scrub | CSS | Lines aligned |
| 15 | Menu and pill hover state | all properties settle | 1200ms | ease-out | CSS | Instant state change |
| 16 | Card hover lift | transform and opacity settle | 500ms | ease-in-out | CSS | Instant state change |
| 17 | Small control hover | all properties settle | 250ms | ease-in-out | CSS | Instant state change |
| 18 | Popup panel, open | transform slide | 900ms, delay 120ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS | Panel present |
| 19 | Popup panel, close | transform slide back | 300ms | cubic-bezier(0.77, 0, 0.175, 1) | CSS | Panel removed |
| 20 | Accordion-style reveal inside popup | transform settle | 400ms | cubic-bezier(0.76, 0, 0.24, 1) | CSS | Content present |
| 21 | Link colour hover | opacity 300ms and colour 400ms | 300ms / 400ms | not stated | CSS | Instant colour change |
| 22 | Button press feedback | transform 300ms, opacity 100ms | 300ms / 100ms | ease-in-out | CSS | Instant feedback |
| 23 | Generic fade helper | opacity 0 → 1 | 500ms | not stated | CSS | Visible |
| 24 | Fast state toggle | all properties settle | 100ms | ease | CSS | Instant toggle |
| 25 | Headline letters, pill click | per-letter transform settle, stagger 30ms steps from 0ms to 270ms | 0ms duration steps recorded, delay 0ms to 270ms | cubic-bezier(0.76, 0, 0.24, 1) | CDP | Letters at rest |

Filled rows: 25 of 25 carry a measured duration. Scroll-scrubbed rows describe distance over which movement is mapped to scroll position, not wall-clock time; implement them with a scroll-linked transform, never a timed animation. The two video placeholders loop silently and are content, not motion-table rows.

## §8 Scroll behaviour summary

The page scrolls as one document; nothing is pinned for a full viewport and no section hijacks the wheel. Reveal rows fire once when their section crosses roughly three quarters of the viewport height, then stay revealed. Scrubbed drift is continuous and reversible: scrolling back up returns every bottle, fruit, and headline line to its earlier position along the same path. Drift distances are generous — up to 290px of vertical travel and 5 degrees of rotation for hero atoms — but always inside their section bounds, so neighbouring sections never collide. The fixed top bar is the only element that follows the visitor, and it changes ground colour rather than size as sections pass beneath it. Anchor jumps from the pills use smooth scrolling with an offset equal to the bar height, and the destination section's reveal rows still play on arrival. With reduced motion, anchor jumps become instant, reveals are pre-applied, and scrubbed elements sit at their resting composition for the whole scroll.

## Responsive

Breakpoints step the poster down rather than redesigning it. At 1200px and below, hero headlines drop from the 100px range toward 80px and the bottle placeholder narrows. At 1024px and below, the flavour wall moves from four columns to two, and popup layout stacks bottle above text. At 980px and below, the flagship name stack reduces and the quality row wraps. At 640px and below, the top bar pills shrink to single-line labels, hero type lands near 32px for the main heading at a 390px viewport, cards become one column, and parallax distances halve so nothing drifts off-canvas. At 480px and below, specification rows stack and badges move under flavour names. The page must not scroll horizontally at 390px wide; oversized background words are clipped by their sections, never by the body.

## Content inventory

The finished page contains, in order: the fixed three-pill top bar; the hero announcement over the tall video placeholder with bottle, fruit, badge, and tasting note; the flagship dark soda section with its triple name stack, slogan, tasting paragraph, quality row, and short video placeholder; the flavour wall with its invitation headline and eight cards; eight popup detail views, one per flavour, each with slogan, name stack, bottle placeholder, tasting paragraph, three specification rows, and an energy line; and the short indigo footer with credit line and miniature pills. That is the whole inventory. Copy volume stays poster-like: headlines do the talking, paragraphs never exceed three sentences, and specification rows are fragments, not sentences. If a builder finds a section needs a fourth paragraph to feel finished, the composition is wrong, not the copy.

## What does not exist

There is no shop, no price, no basket, and no delivery promise. There is no age gate, no account, and no loyalty programme. There is no flavour quiz, no voting mechanic, and no social feed embed. There is no separate page per flavour; popups are the only detail view. There is no footer link farm and no newsletter capture. Nothing on the page is beige, grey, or quiet: if a section looks calm, it is wrong.

## Accessibility notes

Every pill, card, and popup control is a real button with a visible focus ring in the flavour accent or white, whichever contrasts with the ground beneath it. Headline order follows reading order even where lines are visually sheared or overlapped by the bottle placeholder, and decorative repeated name lines are hidden from assistive technology so the flavour name is announced once. Video placeholders carry text labels and never convey information that is missing from the copy. Colour is never the only signal: each flavour card names its flavour in text, badges spell out their claim, and popup specification rows are plain text. Touch targets are at least 44px tall, including the miniature footer pills. Contrast of white type on indigo #5e62d0 and deep indigo #282e66, and of near-black #131313 on off-white #fbfbf9, must pass for large text at minimum, with body copy checked separately.

## Build

Build with semantic HTML sections, CSS custom properties for the palette, and a small scroll-animation helper: an intersection observer for reveal rows and a scroll listener with requestAnimationFrame for scrubbed parallax, or a free scroll-animation library configured to the exact durations and easings in the motion table. Keep the eight flavours in one data array that renders both cards and popups. Video placeholders use muted, looping, inline playback with poster fallbacks, paused off-screen. Every placeholder is labelled, every popup is focus-managed, and the whole page reads correctly with scripts disabled.

## Verify

Check that the top bar arrives over 1200ms ease-out and its pills reach all three sections; that hero atoms land on the 500ms, 700ms, 900ms, and 1100ms delays; that scrolling shears the flagship name stack and drifts the fruit without horizontal overflow; that all eight cards open popups with the 900ms cubic-bezier(0.77, 0, 0.175, 1) entrance and close cleanly by button, backdrop, and Escape; that the page holds together at 390px wide with the main heading near 32px; that reduced motion removes drift, shear, and stagger while keeping every flavour reachable; and that no real drink, bottler, price, or currency appears anywhere in the finished page.
