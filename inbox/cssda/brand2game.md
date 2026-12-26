---
title: "LoopPlay — Match-Three Branded Game Demo"
sourceUrl: https://www.brand2game.com/games/Playbox.html?lang=en#match3
siteType: Games & Sports
author: tole
tags: match-three, branded-game, dark-violet, lime-accent, game-demo
---

# LoopPlay — Match-Three Branded Game Demo

## Role

You are a front-end developer rebuilding a single-screen branded browser-game demo page as a faithful, self-contained, playable replica. Work from this specification only. Recreate the dark violet stage, the compact studio header, the match-three intro overlay, the six-by-six product-tile board, the heads-up display, the pause and result panels, the full-screen menu, and the small footer, using fictional placeholder content throughout. Do not fetch, copy, or hot-link any asset, logo, illustration, product image, copy, or code from the reference; every name, product, address, and link in the build is invented for this exercise and points at an `.example` destination or a locally drawn placeholder.

## Goal

Build one dark, playful, almost app-like page for a fictional studio, "LoopPlay", that sells short branded browser games. The page is not a long marketing scroll: it is a demo shell. A slim header carries the wordmark, six small navigation links, a language selector, an order call to action, and a menu button. Below it, one large rounded stage fills most of the viewport. The stage opens on an intro overlay: a small glowing status chip, a monospace eyebrow, a huge tight headline for the fictional game "Shelf Shuffle", one short instruction line, a rules summary separated by a hairline, and a chunky lime Play button with a hard offset shadow, all over a dimmed illustrated cover scene anchored to the right. Pressing Play swaps the overlay for a working match-three board: a goal meter, a six-column grid of rounded product tiles drawn as simple icons, a notice line, and a hint button. Matching three tiles pops them, drops replacements in, and fills the meter; finishing a level shows a result panel with a giant score and a next-level button. A full-screen menu dialog offers six numbered studio sections and a grid of ten fictional game cards. The whole interface is deep violet-black with warm off-white text and one acid-lime accent; corners are generously rounded, buttons feel physical with hard bottom shadows that compress on press, and small monospace labels give it a technical, arcade-cabinet character.

## Rules

- Fictional content only. The studio is "LoopPlay", the featured game is "Shelf Shuffle", and every other game title, product, client, price, address, and email is invented. Every outbound link uses an `.example` host (for example `https://loopplay.example/games/`). Never reproduce a real studio, game, client, product, or place name.
- No cookie, consent, privacy, or tracking banner of any kind, and no cookie-settings control. Do not build one, do not reserve space for one, and do not mention one in the UI.
- No external fonts, icon fonts, analytics, maps, form services, game engines, or third-party scripts. Use the system font stacks described in §1, inline SVG for icons and tile artwork, and CSS gradients for every cover scene. The board, scoring, and level flow are plain local JavaScript.
- Motion must follow the §8A table exactly: durations, delays, and easings are measured values, not approximations to be "improved". Where the table says "not recorded", do not invent a duration — implement the state change without a timed transition or leave it static.
- Respect `prefers-reduced-motion`: disable the intro rise, the status glow, tile pop/shake/swap/fall animation, cover-art idle loops, and hover lifts; state changes still happen instantly and the game remains fully playable.
- The page must degrade readably with JavaScript disabled: header, intro copy, rules, and footer visible, with a note that the playable board needs JavaScript. JavaScript enhances; it must not gate the explanation of what the page is.
- Keep the document to one HTML file with embedded CSS and JS unless the host project dictates otherwise. Semantic landmarks (`header`, `nav`, `main`, `footer`), a real `dialog` for the menu, descriptive labels on icon buttons, visible keyboard focus, and a live region announcing score and level changes are required.
- The board must be playable by keyboard and touch as well as mouse: tiles are real buttons, selection is visible without hover, and no action depends on a fine pointer.
- Sound is off by default and never autoplays. If a sound toggle is included, it only enables short locally generated tones after an explicit press.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven values maximum)

The reference is a dark violet shell with one acid accent and soft pastel support colours used inside game artwork. Use only these measured values for chrome, text, borders, and controls; tile and cover artwork may tint these same hues at reduced opacity or mixed toward the ink, but must not introduce new interface hues. Hairlines and quiet fills are the paper value at low opacity (roughly 10–20%), not separate greys — implement them with opacity or `color-mix` from the paper token so no extra hex enters the build.

| Token | Value | Measured role |
|---|---|---|
| Ink | `#171325` | Page background, menu background, text on lime and paper fills |
| Paper | `#f7f5ee` | Primary text, wordmark, icon colour on dark grounds |
| Lime | `#c5fa59` | The single accent: Play and primary buttons, status dot, goal meter, selected tile ring, hover states, price figures |
| Surface | `#211a33` | Stage and card ground, raised panels, menu game-card body |
| Lavender | `#bba0f5` | Secondary accent inside artwork, muted highlights, result-score glow |
| Peach | `#ffab83` | Warm support colour inside cover and tile artwork only |
| Muted | `#afa8bf` | Secondary text, navigation at rest, captions, footer copy |

The page ground is not flat: two very soft radial washes of lavender-tinted violet sit fixed behind everything, one toward the top-right corner and one toward the left at roughly two-thirds height, each fading to transparent before mid-page. The stage and cards use a diagonal gradient from a slightly lighter violet at the top-left into the surface token. Focus is a 3px lime outline offset 5px on buttons and links; inside the menu the outline is paper with a dark halo so it survives on card artwork. Disabled controls drop to roughly 37% opacity with shadows removed.

### Type character

Two voices carry the page. Substitute system stacks that preserve their character; do not load webfonts.

**Studio grotesque** — a plain, sturdy humanist sans with even stroke weight, used heavy (800–900) and tightly tracked for headlines and the wordmark, bold (700–800) for buttons and card titles, and regular for body copy. It should feel like packaging and arcade signage, never elegant or condensed. Fallback stack: `system-ui, "Segoe UI", Roboto, sans-serif` — any sturdy system grotesque. Headlines track in hard, roughly −2px at display size and −0.5px at card-title size; body copy is untracked with generous 1.65–1.8 line-height.

**Technical mono** — a plain monospace used only for eyebrows, status chips, level labels, numbers, and tiny captions, always uppercase with wide tracking (1.4–2px) at 7–10px. It reads like cabinet labelling and score readouts. Fallback stack: `ui-monospace, monospace`. Scores and goals use tabular figures so digits never jitter.

One serif italic accent word may appear inside a marketing headline in the menu or offer area — a conventional text serif at regular weight, coloured lime, contrasting with the heavy grotesque around it. Use it at most once per view.

### Type scale (measured steps)

- Display headline (intro overlay): fluid `clamp(34px, 4.3vw, 57px)`, line-height 0.99, weight 800–900, letter-spacing −2.2px, balanced wrapping, maximum width about 490px.
- Menu headline: 45px, line-height 1.03, weight 800, letter-spacing −2px, stepping down to 40px then 35px at the narrower breakpoints.
- Result score: 65px, weight 900, line-height 1, letter-spacing −3px, lime, with a soft lavender glow.
- Section and card headings: 23–27px, line-height 1.06–1.2, letter-spacing −0.5 to −1.1px. Menu game-card titles are 18px over two lines.
- Wordmark: about 35px in the menu top bar, 28px on small screens, weight 900, letter-spacing −2px, with a tiny 7px monospace tagline tucked under its left side, tracked out 3px.
- Body and instruction copy: 12–14px, line-height 1.65–1.8, muted or paper at reduced strength. Intro description is 13px; rules summary 11px; card descriptions 10–11px.
- Buttons: 12–14px, weight 700–850. Primary Play is 14px; quiet header actions 12px; hint 12px.
- Eyebrows and chips: 8–10px monospace, weight 700, uppercase, letter-spacing 1.4–2px. The smallest level chips on card artwork are 7px.
- Footer: 10px, line-height 1.6, muted.

Preserve the contrast between the huge tight headline, the small airy body copy, and the tiny tracked mono labels; that three-step rhythm is the page's identity.

## §2 Header

A single header row, maximum width about 1360px, centred, with 20–40px side padding, at least 74px tall, separated from the stage by a paper hairline at low opacity. Left: the fictional wordmark as inline SVG letterforms or heavy grotesque text with a small lime gamepad-like symbol, linking to `https://loopplay.example/`, with the tiny mono tagline beneath it. Centre-right on wide screens: a desktop navigation of six 12px links — fictional labels along the lines of "Branded games", "Expo games", "QR promos", "Stickers & emoji", "About", "For agencies" — untracked, paper at rest, warming to lime on hover over 180ms. Right: a compact language selector showing a two-letter code with a chevron, an "Order a game" call to action, and a square menu button (44×44px, 12px radius, surface fill, hairline border) with a hamburger icon that swaps to a close icon while the menu is open.

The header does not shrink, gain a background, or invert on scroll; the page is short enough that it simply sits at the top. Below roughly 1100px the desktop navigation disappears and the call to action and menu button carry the row; below 700px the wordmark shrinks and padding tightens to about 20px. Every control keeps a minimum 44px touch target. Hover lifts on quiet buttons are a 2px upward translate with a brighter border and fill, all over 180ms; pressing any button translates it down 2px, like a physical key.

## §3 Stage and intro overlay

The main column matches the header width with about 28px top padding and generous bottom padding before the footer. Its centrepiece is the stage: a relatively positioned, overflow-clipped panel, 26px corner radius, hairline lavender border, deep soft shadow, surface-gradient ground, about 540px tall on desktop. The stage is the game viewport; everything playable happens inside it, and nothing inside may scroll the page.

On load the stage shows the intro overlay. A locally drawn cover scene fills the stage behind the copy — oversized rounded product tiles, a shopping-bag silhouette, a bottle, headphones, a shoe, and soft halo rings in lavender, peach, and lime tints, composed toward the right two-thirds — dimmed by a left-to-right ink gradient that is nearly opaque at the left edge, about 60% at mid-stage, and faint at the right, plus a bottom fade. The copy column sits left, vertically centred, maximum width about 510px and never more than three-quarters of the stage: first a small status chip (mono 8px uppercase, hairline border, 7px radius, translucent surface fill, a 5px lime dot with a soft glow that pulses on a 3-second ease-in-out loop), then a lime mono eyebrow such as "CORPORATE GAME DEMO", then the display headline naming the fictional game, then a 13px instruction line ("Line up three matching products." in spirit — invent equivalent fictional copy), then a rules summary in 11px muted copy above a hairline, explaining swaps, matches, and the level goal in two or three short lines.

Below the copy, an actions row: the primary Play button — lime fill, ink text, minimum 54px tall and 190px wide, 15px radius, a hard 5px offset shadow in a darkened lime, label left and a play-triangle icon right — and optionally a quiet secondary button. Hovering Play lifts it 3px, deepens the hard shadow to 8px, and lightens the fill slightly; pressing drops it 3px and compresses the shadow to 2px. The whole copy column rises and fades in on load over 450ms ease-out. A tiny muted live-note under the actions may state that the demo runs in the browser on mobile and desktop. There is no percentage counter, no separate enter gate, and no banner of any kind; Play is the only gate.

## §4 The match-three board

Pressing Play replaces the overlay with the game view inside the same stage. The game column is centred, maximum width about 560px, padded fluidly between 10px and 22px. At its top, a status row: left, the fictional brand or collection name in lime, weight 850, 12px, allowed to wrap; right, the goal readout in muted tabular figures, for example a collected count against a target. Beneath it a goal meter: a 7px tall pill track in near-black ink with a hairline border, filled by a lime bar whose width transitions over 250ms ease as matches land. A level line in 10px mono uppercase lavender sits above or below the status row, and an optional collection strip — a small bordered pill with an icon and warm paper text — announces a special item to collect this level.

The board itself is a square six-by-six grid inside a padded frame: 8px padding, 22px radius, hairline lavender border, diagonal violet gradient, a hard 7px bottom shadow plus a soft drop shadow, so it reads as a physical tray. Cells are separated by 5px gaps (3px on very small screens). Each cell is a button with 12px radius (8px small), a translucent violet gradient fill, an inset top highlight, a 3px hard bottom shadow, and a centred inline-SVG product icon — invent six fictional product glyphs such as a bottle, a bag, a shoe, headphones, a cup, and a box — each tinted one of the palette hues, sized to about 91% of the cell, with a soft drop shadow. Hovering a cell brightens its fill and border over 140ms. Selecting a cell gives it a 2px lime border, a lime-tinted fill, an inner ink ring, and a faint lime glow. A hinted cell pulses its background on a 1-second ease-in-out loop with a pale inner ring.

Interaction: select a tile, then an orthogonal neighbour, to swap them. A successful swap animates the two icons sliding from each other's positions over 180–240ms ease-out. If the swap makes no match of three or more, both tiles shake horizontally (±4px) over 150–260ms ease-in-out and swap back. Matched tiles pop: scale to about 1.12 with a brightening fill at mid-point, then collapse to 0.15 scale and fade out over 320–400ms ease-in. Tiles above fall into the gaps, translating down about 15px while fading from 65% opacity over 230–300ms ease-out, and fresh tiles enter from the top the same way. Cascades repeat automatically until the board settles. A score burst — a rotated (−6deg) lime pill with a 3px paper border, 18px radius, hard shadow, and heavy 25–44px fluid text — pops at board centre showing points or praise, scaling from 0.65 to 1 with an overshoot curve `cubic-bezier(0.2, 1.7, 0.3, 1)` over 200ms while fading in over 120ms, then fades out. The exact hold time before the burst fades is not recorded; keep it brief.

Below the board, a bottom row: a 12px notice line in pale lavender announcing moves, matches, or remaining goal, and a hint button (surface fill, hairline border, 10px radius, minimum 42px tall, weight 750) that highlights a possible move. Under that, a centred 10px muted controls line explaining tap-or-click swapping. Eight levels are implied by the demo copy; each level raises the collection target. Level transitions and any move counter beyond the goal readout are not recorded in detail — keep them simple and consistent with the panels in §5.

## §5 Pause, result, and level panels

Panels appear inside the stage or board frame, never as browser alerts. A level-complete or level-failed panel covers the board frame: translucent ink-violet fill at about 96% opacity, 20px radius, centred column — a large status glyph (a lime check for success, a peach mark for failure) at about 40px, a heading at fluid 21–30px, a 13px muted paragraph capped near 300px, and a next-level or retry button in the primary style (lime, 13px radius, minimum 48px tall, hard 4px shadow compressing to 1px on press). A fuller result overlay may instead cover the whole stage with a radial lavender wash over translucent ink and a 10px backdrop blur: mono result kicker, giant 65px lime score, a small bordered team or collection line, and actions for play-again and view-collection. A pause panel follows the same centred pattern with resume, restart, and quit-to-intro actions. A small round mascot badge — 96×96px, 29px radius, gradient fill, rotated −7deg with its icon counter-rotated 7deg — may head the pause and result overlays. Panel entrance timing beyond the intro rise is not recorded; do not invent a cinematic duration — appear them plainly or reuse the 450ms rise only where §8A allows. Escape closes pause and the menu; focus moves into an opened panel and returns to the invoking control on close.

## §6 Full-screen menu

The menu button opens a native dialog filling the viewport: ink ground with a soft radial lavender wash toward the right, its own scroll, overscroll contained, backdrop near-black at high opacity. Inside, a shell up to 1440px wide with 68px side padding (40px, then 22px as width falls). A sticky top bar, minimum 112px (88px small), holds the wordmark left, a tiny mono note right of centre, and a 48×48px close button (11px radius, surface fill, hairline border) whose hover brightens over 180ms and whose press drops 2px.

Below, a two-column body: a 300px primary column and a flexible catalog column, 65px apart. The primary column opens with a mono eyebrow, a 45px headline with one lime serif-italic word (in the spirit of "Your next move." — invent fictional equivalent), then six numbered link rows, each at least 76px tall with a hairline bottom border: a 9px mono number, a 21px bold label, a 10px muted description, and a small arrow icon. The current section row is filled with a lighter violet and its label and icon turn lime. Hover fills the row and turns label and icon lime over 180ms. A bordered request row beneath links to ordering.

The catalog column is headed by a mono eyebrow, a 26px heading, and an "all games" lime link. Under it, a three-column grid (15px gaps) of ten fictional game cards. Each card: surface-violet fill, hairline border, 12px radius, clipped; a cover area at roughly 1.35 aspect ratio with a locally drawn scene, a 7px mono level chip top-left on translucent paper, and a 34px paper circle with a play triangle bottom-right; then padded info — 9px genre label, 18px two-line title, 10px muted description, and a bottom row above a hairline with the level count left and a lime "Play" with arrow right. Hovering a card on a fine pointer lifts it 4px, turns its border lime, brightens its fill, and scales the cover art to 1.04, all over 180ms (art 300ms). Below the grid, an offer band: bordered, 12px radius, diagonal gradient, a heading, one muted line, a huge lime price figure (about 50px, tight tracking) with a smaller currency mark, and a full-width primary order button. A quiet note row and a bottom bar with a lime wordmark line and muted legal links close the menu. At 1100px and below the menu body stacks: primary links become a two-column grid beside the headline, and the offer rearranges; at 700px and below padding tightens, the headline drops to 35px, link rows stay two-column with icons hidden, and cards reflow to fewer columns. Opening the menu locks page scroll; closing restores it. Menu open/close animation timing is not recorded — do not invent one.

## §7 Footer and language selector

Beneath the stage, a compact footer separated by a hairline: wordmark and social icon links (44×44px targets, lavender icons about 21px, colour and border transitioning over 150ms on hover) on one side; on the other, a language selector and small legal copy. The selector is a button showing a globe or code and chevron; opening it shows a small raised panel (the panel entrance is a 140ms ease-out rise) listing fictional language options — invent six or seven language names — with the current one marked; option rows highlight over 100ms and the chevron rotates over 160ms. Choosing a language updates the selector label; full translation of the page is out of scope unless the host project provides it, and any untranslated state must be honest rather than faked. The legal block is 10px muted copy: an invented operator name, an invented two-line address, a copyright line with the current year, and privacy and terms links to `.example` pages. There is no newsletter field, no map, and no back-to-top button.

## §8A Motion Table

Evidence priority: live CDP capture first, then measured stylesheet values, then script literals, then visual observation. "Not recorded" means no timed value was observed in any source; do not invent one. Consent-banner, spinner, and zero-duration artifacts observed during capture are excluded from this table and from the build. The dominant measured rhythm is a snappy 180ms ease for controls, with game feedback between 140ms and 450ms and two slow ambient loops.

| # | Trigger | Element | Effect | Duration | Delay | Easing | Source |
|---|---|---|---|---|---|---|---|
| 1 | Page load | Intro copy column | Rise and fade into place, fill both | 450ms | 0ms | ease-out | CDP |
| 2 | Page load, looping | Status-chip dot | Soft glow pulse, infinite | 3000ms | 0ms | ease-in-out | CDP |
| 3 | Hover / leave | Header nav links, quiet buttons, order action | Colour, background, border, shadow, 2px lift | 180ms | 0ms | ease | CDP + CSS |
| 4 | Hover / leave | Primary Play button | Lift 3px, hard shadow 5px → 8px, fill lightens | 180ms | 0ms | ease | CDP + CSS |
| 5 | Press | Any button | Translate down 2px (primary 3px, shadow compresses) | 180ms | 0ms | ease | CSS |
| 6 | Hover / leave | Footer social links | Colour and border warm | 150ms | 0ms | ease | CDP |
| 7 | Open language selector | Selector panel | Rise/fade in | 140ms | 0ms | ease-out | CDP + CSS |
| 8 | Open / close selector | Chevron, trigger | Rotate chevron; trigger state colours | 160ms | 0ms | ease | CDP |
| 9 | Hover language option | Option row | Highlight fill | 100ms | 0ms | ease | CDP |
| 10 | Ambient, looping | Cover-art bicycle glyph | Gentle float, infinite | 2600ms | 0ms | ease-in-out | CDP + CSS |
| 11 | Ambient, looping | Cover-art wheel glyph | Continuous spin, infinite | 1100ms | 0ms | linear | CDP + CSS |
| 12 | Ambient, looping | Cover-art star glyph | Glow pulse, infinite | 2000ms | 0ms | ease-in-out | CDP |
| 13 | Hover menu game card (fine pointer) | Card | Lift 4px, border to lime, fill brightens | 180ms | 0ms | ease | CSS |
| 14 | Hover menu game card | Cover art | Scale 1 → 1.04 | 300ms | 0ms | ease | CSS |
| 15 | Hover catalog card (marketing grid) | Card / art | Lift 6px; art scale 1 → 1.045 | 240ms / 600ms | 0ms | ease / cubic-bezier(0.2, 0.7, 0.2, 1) | CSS |
| 16 | Match scored | Goal meter fill | Width grows to new proportion | 250ms | 0ms | ease | CSS |
| 17 | Hover / select board tile | Tile cell | Fill, border, shadow brighten; selected ring | 140ms | 0ms | ease | CSS |
| 18 | Successful swap | Two tile icons | Slide from each other's cells | 180–240ms | 0ms | ease-out | CSS |
| 19 | Invalid swap | Both tiles | Shake ±4px, then swap back | 150–260ms | 0ms | ease-in-out | CSS |
| 20 | Match of three or more | Matched tiles | Pop to 1.12, collapse to 0.15, fade out | 320–400ms | 0ms | ease-in | CSS |
| 21 | After a clear | Falling and entering tiles | Drop about 15px, fade from 65% opacity | 230–300ms | 0ms | ease-out | CSS |
| 22 | Hint requested, looping | Hinted tile | Background pulse with pale inner ring | 1000ms | 0ms | ease-in-out | CSS |
| 23 | Score event | Score burst pill | Scale 0.65 → 1 rotated −6deg; fade in | 200ms / 120ms | 0ms | cubic-bezier(0.2, 1.7, 0.3, 1) / ease | CSS |
| 24 | Score burst hold and fade-out | Score burst pill | Hold, then disappear | not recorded | not recorded | not recorded | — |
| 25 | Open / close menu dialog | Menu | Appear / disappear; scroll lock | not recorded | — | — | — |
| 26 | Play pressed | Intro overlay → board | View swap inside stage | not recorded | — | — | — |
| 27 | Level complete / failed | Result panel | Appear over board or stage | not recorded | — | — | — |
| 28 | Scroll | Page sections | Scroll-triggered reveal | not recorded — none exists; do not add | — | — | — |
| 29 | Reduced motion | Intro, glow, tile animation, idle loops, lifts | Disabled; final states immediately | n/a | n/a | n/a | CSS |

Notes: live capture (desktop 102 genuine started events, mobile 78, consent/spinner/zero-duration excluded) confirms the 450ms intro rise, the 3000ms status glow, the 180ms control rhythm, 150ms social-link transitions, the language-selector timings, and the ambient cover-art loops. Tile-level timings are stylesheet values for the board states; where a range is given, the shorter value is the base rule and the longer is a per-level override — pick one value inside the range and keep it consistent. Script duration literals for other game types on the same page were not used; only match-three and shell values above belong in this build.

## Responsive

Breakpoints measured in the stylesheet cluster around 1200px, 1100px, 900px, 760px, 700px, 680px, 600px, 520px, 480px, 420px, 389px, 380px, and 375px, plus hover/pointer queries gating card hovers, orientation queries for short landscape screens, and a reduced-motion query disabling animation. The shell does most of its work at 1100px, 760px, and 700px; the board at 380px.

- **Above 1100px:** full header with desktop navigation; stage about 540px tall with copy left and cover scene right; menu in two columns with three-column card grid; content capped near 1360px (menu shell 1440px) and centred.
- **1100px and below:** desktop navigation hides; menu body stacks with primary links in two columns; cover scene shifts right and softens; offer band rearranges so its button sits beside the price.
- **760px and below:** the stage intro stacks — copy first, cover scene becomes a full-bleed band beneath it at roughly 3:2 aspect with top and bottom ink fades, floating labels reposition; header padding tightens; footer stacks into a grid with social links wrapping.
- **700px and below:** menu shell padding 22px, top bar 88px, headline 35px, link rows two-column without arrow icons, card grid fewer columns, note rows stack.
- **480–380px:** board padding and gaps shrink (frame padding 5px, gaps 3px, cell radius 8px), hint and notice text step down to 11px, goal readout 11px; the six-column board always fits the width without horizontal scrolling, minimum page width 320px.
- **Short landscape (max-height about 480px):** stage and panels scroll internally with overscroll contained; the board scales to height rather than cropping controls.
- **Touch:** hover lifts and card art scaling simply do not trigger; selection, hint, and Play are tap targets of at least 42–44px; no first-tap hover emulation anywhere.
- **Reduced motion:** no intro rise, glow, idle loops, or tile animation; matches clear instantly with a brief opacity change only.

Verify at 390×844, 768×1024, 1100×800, 1440×900, and 1920×1080, checking the 1100px and 760px boundaries from both sides and a full level played by touch and by keyboard alone.

## What does not exist

- No cookie/consent banner, privacy notice bar, tracking prompt, or cookie-settings control — excluded deliberately; do not build one.
- No long marketing scroll on this demo view: no hero carousel, testimonial rotator, client logo wall, statistics counters, pricing table, or FAQ accordion. The stage is the page.
- No search box, account sign-in, cart, checkout, or user profile in the header.
- No autoplay sound, background music, or video; cover scenes are drawn, not streamed.
- No scroll-triggered reveals, parallax, pinned sections, progress bars, or back-to-top button.
- No light theme or theme toggle; the violet shell is the only theme.
- No real names, real games, real clients, real products, real addresses, or links to real domains — everything is fictional and `.example`-based.
- No external game engine, sprite sheet, webfont, or analytics script.

## Build

1. Scaffold: header (wordmark, nav, language selector, order action, menu button), `main` with the stage, footer, and the menu `dialog`. Intro copy readable without JavaScript.
2. Tokens: seven palette values, opacity-derived hairlines, grotesque plus mono stacks, radial ground washes, 26px stage radius, hard-shadow button system.
3. Intro overlay: drawn cover scene right, ink gradient left, status chip with pulsing dot, eyebrow, display headline, instruction, rules hairline, Play and secondary actions, 450ms copy rise.
4. Board: six-by-six button grid in a tray frame, six fictional SVG product glyphs in palette tints, status row, goal meter, level line, notice and hint row, controls line.
5. Game logic: selection, orthogonal swap, invalid shake and swap-back, match detection, pop, fall, refill, cascades, score burst, goal tracking across eight levels, hint finder.
6. Panels: pause, level-complete, level-failed, and result overlays inside the stage with focus management and Escape handling.
7. Menu dialog: sticky top bar, numbered primary links, ten fictional game cards, offer band with price figure, note and bottom rows, scroll lock.
8. Footer: social links, language selector with raised panel, invented legal copy, `.example` links throughout.
9. Motion per §8A exactly; reduced-motion disables loops and tile animation while keeping the game playable.
10. Responsive steps at 1100/760/700/380px; verify both sides of 1100px and 760px, touch play, and keyboard-only play.

## Verify

- Load at 1440×900: slim header, one large rounded stage, intro copy rising in over 450ms on the left, dimmed cover scene right, glowing status chip pulsing slowly, lime Play button with hard shadow. No banner, counter, or sound appears.
- Press Play: the board replaces the overlay inside the same stage; goal meter, level line, six-by-six tray of product tiles, notice, and hint are all present without page scroll.
- Play a level: select and swap neighbours; invalid swaps shake and return; matches pop, tiles fall and refill, cascades resolve, the meter fills over 250ms, score bursts pop with overshoot; hint pulses a valid move; finishing shows the result panel with giant score and next-level action; pause and resume work; Escape closes panels.
- Hover controls with a mouse: nav and quiet buttons warm and lift over 180ms, Play lifts with a deepening hard shadow, pressing any button drops it like a key; social links transition over 150ms.
- Open the menu: full-screen violet dialog, sticky top bar, six numbered rows with the current one highlighted, ten game cards that lift with lime borders and scaling art, offer band with large lime price; close returns focus and restores scroll.
- Open the language selector: panel rises over 140ms, chevron rotates, options highlight, choosing one updates the label honestly.
- Resize 390×844 / 768×1024 / 1100×800 / 1920×1080: navigation collapses at 1100px, intro stacks at 760px, board gaps shrink at 380px, nothing scrolls horizontally, touch targets stay at least 42px.
- Keyboard only: header, Play, every tile, hint, panels, menu, and footer reachable in logical order with visible lime focus; score changes announced politely.
- Disable JavaScript: header, intro copy, rules, and footer readable with an honest note. Enable reduced motion: no rise, glow, loops, or tile animation; the game still completes.
- Inspect the source: only the seven palette values appear in interface CSS, every link is `.example`, no real names or domains appear anywhere, and no external assets are requested.
