---
title: Halfdone Club — Small Projects, Finished Just Enough
sourceUrl: https://www.mediumrare.site/
siteType: Art, Culture & Media
author: agot
tags: project mosaic, theme toggle, rarity slider, playful grid, newsletter
---

# Halfdone Club — Small Projects, Finished Just Enough

## Role

You are a front-end engineer with a graphic designer's eye, building a single playful page for a fictional club that ships small, odd, mostly-for-fun projects. Every colour, size, duration, delay, stagger, and easing in this specification is a measured value. Reproduce the numbers exactly, keep the tone dry and cheerful, and resist adding polish that the specification does not ask for: the charm of the page is that it feels handmade, slightly tilted, and one click away from a neon accident.

## Goal

Build one self-contained page for Halfdone Club. A visitor lands on a huge condensed wordmark, a one-line joke about sameness and difference, a slider that changes how finished the club claims to be, and a mosaic grid of numbered project tiles, each tilted a degree or two, each revealing with a spring as it scrolls into view. A round logo button in the top row cycles the whole page through light mode, dark mode, and a randomised neon mode, with a wiggle, a flash, a ring, and a short glass-breaking sound. The footer answers three questions, offers a newsletter form, shows a live clock, and cycles a row of tiny symbols four times a second. The page should feel like a noticeboard in a shared studio: organised enough to read, loose enough to smile at.

## Rules

- One page only. Project tiles link to placeholder addresses on the example domain, for example https://halfdone.example/projects/advice-line, and such addresses must never be sentence-final.
- No real brand names, people, place names, prices, or copied sentences. All project titles, descriptions, and answers in this specification are fictional and are used verbatim.
- Every project image is a labelled placeholder box with the exact aspect ratio given. No external image files and no icon fonts; the logo and the soon-card artwork are inline SVG shapes.
- No currency symbols or currency codes anywhere. Amounts, if ever needed, are written in words.
- No telephone numbers. The single contact address is knock@halfdone.example and it must never be the last thing in a sentence; follow it with a word or punctuation that is not a full stop.
- Motion values are exact. The spring curve cubic-bezier(0.34, 1.56, 0.64, 1) is the house easing; do not replace it with a generic ease-out.
- The neon mode is randomised within the measured palette and gradient recipes. It must never produce unreadable body text: card text stays near-black on its card colour.
- Respect reduced motion everywhere, as specified per row in the motion table, including stopping the symbol cycler and the hue rotation.
- The newsletter form must validate in the browser, include a hidden honeypot field, and report success or failure inline without navigating away. It must not post to any real endpoint in this build; simulate the submission locally.

# Replica Specification

## §1 Palette and type

Light mode tokens, measured exactly:

- Background: #f8f8f6, a warm off-white, with a repeating noise texture over it at low contrast. In this build the noise is generated with an inline SVG turbulence filter or a tiny data-URI pattern; it must read as paper grain, not as a visible pattern.
- Foreground and ink: #121212 for text, borders, and the slider track.
- Accent pink: #ff1fcb, used for plain links in light mode and almost nothing else.
- Hairline: rgba(0, 0, 0, 0.1). Muted text: rgba(18, 18, 18, 0.6). Form field fill: rgba(0, 0, 0, 0.1).
- Card borders in light mode: 2px solid rgba(0, 0, 0, 0.05), deepening to rgba(0, 0, 0, 0.2) on hover and in dark contexts. Card shadows: 0 1px 2px rgba(0, 0, 0, 0.06) with 0 8px 22px rgba(0, 0, 0, 0.09) at rest, deepening to 0 1px 2px rgba(0, 0, 0, 0.08) with 0 10px 28px rgba(0, 0, 0, 0.14) on hover.

Dark mode tokens: background #080808, foreground #ffffff, hairline rgba(255, 255, 255, 0.18), muted rgba(255, 255, 255, 0.62), field fill rgba(255, 255, 255, 0.12), slider thumb #ffffff. Plain links stop being pink in dark and neon modes and take the foreground colour instead.

Neon mode palette, chosen at random per activation: #39ff14, #ff10f0, #00e5ff, #ccff00, #ff3131, #b026ff, #ff6ec7, #00ff9f, #fdff00, and #fe59d7. Three recipe families exist. The first picks a neon background, layers three to six hard-stop linear gradient bars with twelve to eighteen radial gradient blobs of radius six to sixteen percent, animates a hue rotation, and gives each card a random neon fill. The second uses a deep violet background #2b1055 with a 160-degree gradient through #ff6ad5, #c774e8, #8795e8, and #94d0ff, and cards drawn from that same ramp. The third uses a near-black background #111111 with a 120-degree gradient. In neon mode cards gain a 2px solid black border and a hard offset shadow of 6px 6px 0 0 rgba(0, 0, 0, 0.85) plus a soft white glow of 0 0 22px rgba(255, 255, 255, 0.45). The hue rotation runs from 0 degrees to 360 degrees over 9000ms, linear, infinitely, on the page background layer.

Type system, three families:

- Display: "Oswald", "Arial Narrow", Impact, sans-serif, weight 500, for the wordmark artwork, tile titles, the soon-card title, and uppercase labels. Tile titles range from 15px on small tiles to 56px on the largest, always with tight letter-spacing of minus 0.0375em. The soon-card title is clamp(30px, 46 units, 46px) with line-height 0.95. Uppercase labels in the top row reach 72px at the widest layout step, stepping down through 60px and 56px to 20px and 17px on narrow screens.
- Body: Inter, system-ui, sans-serif, weight 500, 14px, line-height 1.85, letter-spacing minus 0.01em. The generous line-height is deliberate; do not tighten it.
- Mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace, for numerals, the clock, and small metadata.

Layout tokens: container maximum width 1200px, centred, side padding the larger of 20px and the safe-area inset, dropping to 16px on small screens. Grid gutter 20px, stepping to 16px and then 12px at narrower widths. Caption height allowance 52px, stepping to 48px and 50px. A fluid unit custom property scales display sizes inside tiles so titles grow with tile width rather than viewport width alone.

## §2 Top row and wordmark

The top row sits 16px below the page top with 22px of space beneath it, a flex row with space between three groups. On the left, two stacked uppercase lines read "Same same" and "but different" in the display face. In the centre, absolutely positioned, is the round logo button: an inline SVG mark that is also the theme toggle, described in section 4. On the right, the contact address knock@halfdone.example as an uppercase link, with the rarity slider beneath or beside it, described in section 3. On narrow screens the top row gains 40px of top padding, an 18px gap, top alignment, and the centre logo shifts up by 8px so it overlaps the padding zone.

Below the top row, the headline block is a grid, bottom-aligned, overflow hidden, with its own stacking context. It holds four stacked wordmark artworks, one per rarity level, each a wide SVG-style placeholder labelled with the level name, aspect ratio 950 by 198. Only one is active at a time; switching crossfades opacity over 240ms with the spring curve, and the newly active artwork plays a wipe: clip-path from inset(0 100% 0 0) to inset(0 0 0 0) over 860ms with cubic-bezier(0.45, 0, 0.55, 1) and a 120ms delay, filling both ways. A sheen layer sweeps across during the same window: translateX from minus 100 percent to 556 percent over 860ms with the same easing and delay, while its opacity rises to 0.7 between 12 percent and 82 percent of the timeline and returns to 0 at both ends, fading on a linear curve. A visually hidden heading carries the club name for assistive technology, since the wordmark itself is artwork.

## §3 Rarity slider

The slider is a native range input, 48px wide and 16px tall, widening to 68px on larger screens, with appearance reset, a transparent background, and a pointer cursor. The track is a thin line in the foreground colour; the thumb is a 12px circle filled with the background colour and ringed with the foreground colour, inverting in dark mode. Dragging or keyboard-stepping the slider selects one of four levels, labelled in the artwork as barely started, halfdone, nearly there, and suspiciously finished. Each level swaps the active wordmark artwork with the crossfade, wipe, and sheen described in section 2, and updates an accessible label announcing the current level. The slider value persists only for the session; the theme, by contrast, persists across visits through local storage. The slider must be fully keyboard operable with visible focus: a 2px solid foreground outline offset by 3px, the same focus style used by every interactive element on the page.

## §4 Theme toggle: light, dark, neon

Clicking the centre logo button cycles the theme in the fixed order light, then dark, then neon, then back to light. The choice is stored in local storage and restored on the next visit; a stored neon choice re-randomises its recipe on each load rather than restoring the exact previous colours. The body crossfades background colour and text colour over 180ms ease on every switch, and tile borders follow over 200ms ease.

The button itself performs a small routine on each click, all starting together. A pop keyframe runs 460ms on the spring curve: from translateX minus 36px at scale 1, through a hop at 38 percent with translateY minus 3px, rotate 12 degrees, and scale 1.26, then a squash at 68 percent with rotate minus 8 degrees and scale 0.92, settling back to scale 1. A flash pseudo-element scales from 0.24 to 1 while its opacity goes from 0.85 to 1, over 420ms ease-out. A ring pseudo-element scales from 0.92 to 1.75 while fading from opacity 0.9 to 0, over 460ms ease-out. The logo mark wiggles over 460ms on the spring curve: scale 1.22 with rotate minus 12 degrees at 34 percent, scale 0.94 with rotate 10 degrees at 68 percent, rest at both ends. At rest the button and logo still transition transform over 220ms and 180ms respectively on the spring curve, so hover lifts feel elastic. Each click also plays a short glass-breaking sound from a pool of three preloaded copies so rapid clicks can overlap; the sound file is a placeholder in this build, volume is modest, and the sound never plays before the first user gesture. In neon mode the background hue rotation of 9000ms linear infinite begins; leaving neon mode removes it immediately.

## §5 Project mosaic

The mosaic is an ordered list rendered as a twelve-column grid with dense flow, 20px gutters, and six explicit rows whose height is computed from the column width: two columns plus a gutter, minus 4px, divided by 1.6, plus 4px, plus the 52px caption allowance. Each project occupies a rectangle of columns and rows in one of four size classes, small, medium, large, and extra large, with a measured mix of five small, six medium, three large, and two extra-large placements across sixteen projects. Tiles are links with a 16px border radius, a 2px border, a per-project background colour, near-black text, and a resting tilt of a degree or two in either direction, set per tile. Inside each tile, an image placeholder at 800 by 500 sits above a caption row holding the project title in the display face, a two-digit index numeral in mono, and, on larger tiles, a one-line description and a host label. Tiles are numbered in descending order from 018 down to 003, with 018 reserved for the soon card and the lowest numbers for the oldest projects.

The sixteen fictional projects, newest first, with size class and description where shown: 018, the soon card, extra large, described in section 6. 017 Advice Line, medium, "Young makers are nervous. What do you tell them?" 016 Parcel Post, small, "Essays about the long way round." 015 Book Swap, medium, "We mail you a book, then gather four strangers to argue about it kindly." 014 Chicken or Egg, small. 013 Judge a Cover, large, "Rating books by their jackets, on purpose." 012 One Picture, small, "A thousand words, give or take." 011 Ask Your Parents, medium. 010 Curious Cats, large, "Field notes on neighbourhood cats." 009 Dear Strangers, small. 008 Writing Club, medium, "A weekly letter you have to finish." 007 Next Pudding, small. 006 Bad Reviews, medium, "One-star opinions, lovingly archived." 005 Cookbooks for Aliens, large. 004 Adventure Capital, medium. 003 Free Ideas, extra large, "Take one. They are not being used."

Reveal behaviour: tiles start translated down 34px, scaled to 0.96, and transparent. An intersection observer with a bottom root margin of minus 8 percent and a threshold of 0.18 reveals each tile once: opacity over 520ms ease, transform over 680ms on the spring curve, both delayed by the tile index capped at six, times 70ms, so the stagger runs 0ms, 70ms, 140ms, 210ms, 280ms, 350ms, and 420ms and never grows beyond that. Tiles already in view on load reveal immediately with the same stagger. After the reveal completes, the delay custom property resets to 0ms so later hover transitions are never delayed. Hovering a tile on a fine pointer lifts it by 6px, straightens or tips its tilt by two degrees away from its resting angle, deepens its shadow, and darkens its border, all on the same 680ms spring transform with a 200ms ease border. The description text inside a tile fades with opacity over 200ms on the spring curve. On narrow screens the mosaic becomes two columns with automatic rows, tiles may switch to a horizontal internal layout, and the resting tilt is removed so nothing clips.

## §6 Soon card and newsletter

The first and largest tile is not a link but a soon card: an inline SVG artwork, the numeral 018, and the title "What's next?" in the display face at up to 46px, uppercase, line-height 0.95. Beneath it sits the newsletter form: an email input with a translucent field fill, 8px padding, no border radius, and inherited font at 13.3333px, plus a submit button. A hidden honeypot text field, removed from tab order and autofill, catches bots. Submitting validates the address against a simple pattern requiring one at-sign and a dot in the domain; invalid input shows an inline status message and shakes nothing. Valid input disables the button, simulates a request, then replaces the status line with a thank-you message. A second copy of the same form appears in the footer area as the final mosaic-adjacent block, titled "What's next?" again, sharing the same validation and status behaviour. Both forms must be labelled for assistive technology, and status changes must be announced politely.

## §7 Footer, clock, and symbol cycler

The footer begins with a hairline top border and 24px of vertical padding, 40px at the bottom on wider screens, arranged in three columns with 40px gaps. The columns answer three questions in the club's voice. First: "Who made this?" answered by "Mainly two friends, and whoever was nearby." Second: "Why?" answered by "Why not?" Third: "Comments, questions, proposals" followed by a waving-hand glyph and the contact address knock@halfdone.example followed by further text so the address is never sentence-final. A legal row beneath holds the line "Copyright Halfdone Club" on the left and, on the right, the live clock and the symbol cycler.

The clock shows local time in twelve-hour format with hours, minutes, and seconds, for example 4:54:07PM with no spaces, updating every 1000ms. Beside it, a single symbol cycles through a fixed set of twenty-four glyphs: smiling and frowning faces, circled dots, pie-slice circles, stars, and flowers, advancing every 250ms. Each advance re-triggers a tick keyframe on the symbol: opacity 0.85 at both ends and 1 at the midpoint, over 140ms with steps(2, jump-none) timing, so the glyph appears to blink rather than fade. The cycler is decorative, hidden from assistive technology, and stops entirely under reduced motion, leaving the first glyph in place. The clock keeps running under reduced motion because it is information, not animation.

## §8A Motion Table

Source labels: CDP means rendered in the captured browser session, CSS means measured in the stylesheet, JS means measured in the inline script. CDP values win where they differ. One capture quirk matters: the browser session reports linear easing for several keyframe animations whose stylesheet easing is the spring curve or cubic-bezier(0.45, 0, 0.55, 1); the stylesheet values are the ones to implement, and the table lists them.

| # | Trigger | Element / property | From → To | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Page load and slider change | Wordmark artwork, clip-path wipe | inset(0 100% 0 0) → inset(0 0 0 0) | 860ms / 120ms | cubic-bezier(0.45, 0, 0.55, 1), fill both | Top of page, no scroll link | CSS keyframes; no library needed | Artwork fully visible, no wipe | CDP |
| 2 | Page load and slider change | Sheen layer, transform | translateX minus 100 percent → 556 percent | 860ms / 120ms | cubic-bezier(0.45, 0, 0.55, 1) | Top of page | CSS keyframes; no library needed | No sheen | CDP |
| 3 | Page load and slider change | Sheen layer, opacity | 0 → 0.7 at 12–82 percent → 0 | 860ms / 120ms | linear | Top of page | CSS keyframes; no library needed | No sheen | CDP |
| 4 | Slider change | Wordmark artworks, opacity crossfade | active 1 → 0, next 0 → 1 | 240ms / 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Top of page | CSS transition; no library needed | Instant swap | CDP |
| 5 | Theme toggle click | Logo button, pop keyframe | scale 1 → 1.26 and rotate 12deg at 38 percent → scale 0.92 and rotate minus 8deg at 68 percent → scale 1, translateX minus 36px throughout | 460ms / 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Fixed top row | CSS keyframes; no library needed | No pop, theme still switches | CDP |
| 6 | Theme toggle click | Flash pseudo-element, transform and opacity | scale 0.24, opacity 0.85 → scale 1, opacity 1 | 420ms / 0ms | ease-out | Fixed top row | CSS keyframes; no library needed | No flash | CDP |
| 7 | Theme toggle click | Ring pseudo-element, transform and opacity | scale 0.92, opacity 0.9 → scale 1.75, opacity 0 | 460ms / 0ms | ease-out | Fixed top row | CSS keyframes; no library needed | No ring | CDP |
| 8 | Theme toggle click | Logo mark, wiggle keyframe | scale 1 → 1.22 rotate minus 12deg at 34 percent → 0.94 rotate 10deg at 68 percent → 1 | 460ms / 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Fixed top row | CSS keyframes; no library needed | No wiggle | CDP |
| 9 | Theme switch | Body background and text colour | light tokens → dark or neon tokens | 180ms / 0ms | ease | Whole page | CSS transition; no library needed | Instant switch | CDP |
| 10 | Theme switch | Tile and soon-card borders | resting border colour → themed border colour | 200ms / 0ms, per side | ease | Whole mosaic | CSS transition; no library needed | Instant switch | CDP |
| 11 | Neon mode active | Background layer, hue-rotate filter | 0deg → 360deg | 9000ms, infinite | linear | Whole page background | CSS keyframes; no library needed | Static neon colours, no rotation | CDP |
| 12 | Tile enters viewport | Tile, opacity | 0 → 1 | 520ms / index capped at 6 × 70ms, maximum 420ms | ease | IntersectionObserver, threshold 0.18, bottom root margin minus 8 percent, once | CSS transition plus JS observer; free alternative is the same with no library | Tiles visible immediately, no stagger | CDP |
| 13 | Tile enters viewport | Tile, transform | translateY 34px scale 0.96 → resting tilt at scale 1 | 680ms / same stagger as row 12 | cubic-bezier(0.34, 1.56, 0.64, 1) | Same observer as row 12 | CSS transition; no library needed | Resting position immediately | CDP |
| 14 | Tile hover, fine pointer | Tile, transform lift and tilt | resting tilt → lift minus 6px, tilt tipped 2deg further | 680ms / 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Hover only, wrapped in hover and fine-pointer media query | CSS transition; no library needed | No lift or tilt change | CSS |
| 15 | Tile hover, fine pointer | Tile border colour and shadow | rgba(0, 0, 0, 0.05) → rgba(0, 0, 0, 0.2), shadow deepens | 200ms / 0ms | ease | Hover only | CSS transition; no library needed | Instant border change | CSS |
| 16 | Tile state change | Tile description, opacity | 0 → 1 or reverse | 200ms / 0ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Inside mosaic | CSS transition; no library needed | Instant | CDP |
| 17 | Logo button hover and rest | Button and logo, transform | rest → slight lift | 220ms button, 180ms logo | cubic-bezier(0.34, 1.56, 0.64, 1) | Fixed top row | CSS transition; no library needed | No lift | CDP |
| 18 | Every 250ms | Footer symbol, glyph swap plus tick keyframe | glyph n → glyph n plus 1, opacity 0.85 → 1 → 0.85 | 140ms tick, 250ms interval | steps(2, jump-none) | Footer, runs regardless of scroll | JS interval plus CSS keyframes; no library needed | Cycler stopped, first glyph static | CDP |
| 19 | Every 1000ms | Footer clock, text | previous second → current second | 1000ms interval, no transition | none | Footer | JS interval; no library needed | Keeps running, it is information | JS |
| 20 | Newsletter submit | Status line, text and button state | idle → sending → thank-you or error | simulated, under 1000ms | none | In place, no navigation | JS fetch simulation; free alternative is a local promise | Same, with instant status | JS |
| 21 | Focus visible | Any interactive element, outline | none → 2px solid foreground, offset 3px | instant | none | Keyboard navigation | CSS; no library needed | Same | CSS |

Notes on sources: the captured session rendered several hundred genuine animation events across load, slider sweeps, three theme cycles, tile hovers, and scrolling, including the 860ms wipe with 120ms delay, the 460ms pop, ring, and wiggle, the 420ms flash, the 9000ms hue rotation, tile reveals at every stagger step from 0ms to 420ms, and the 180ms body colour crossfade through light, dark, neon, and back to light. The footer symbol tick rendered continuously and is counted as a designed detail, not a loading artefact, because it never stops and belongs to the footer. Rows 14, 15, and 21 are stylesheet-measured states for hover and focus that the capture touched only briefly; implement them as written.

## Responsive

Breakpoints are measured at 1179px, 959px, 640px, and a narrow band between 960px and 1279px with sub-bands at 1099px and 1179px, plus a very narrow step at 374px. The container caps at 1200px with 20px side padding, dropping to 16px padding at 640px and below. Grid gutters step 20px, 16px, 12px. At 959px and below the mosaic becomes two columns with automatic row heights, tiles may lay out horizontally inside, resting tilts are removed, and tile titles step down through the measured sizes. The top row gains 40px top padding and an 18px gap at 640px and below, with the centre logo shifted up 8px. Uppercase top-row labels step from 72px through 60px and 56px to 20px and 17px. The slider widens from 48px to 68px on larger screens. Hover lift and tilt exist only inside a hover-capable, fine-pointer media query. Nothing may scroll horizontally at 390px width; the measured page is about 3939px tall at 1920px desktop width and about 4629px tall at 390px phone width. Safe-area insets are respected on both sides at every width.

## What does not exist

There is no navigation menu, no about page, no search, no filtering or sorting of projects, no project detail pages in this build, no comments, no likes, no pricing, no shop, no cookie banner, and no loading screen. The theme toggle has no label text and no dropdown; clicking is the whole interface. The slider has no tick marks and no numeric readout. Tiles never open a modal; they are plain links. The clock has no date and no timezone label. Do not add any of these.

## Build

Build as one self-contained HTML file with embedded CSS and JavaScript; the reference design is a single file and this build should honour that. Render the mosaic from a JavaScript data array of sixteen projects with title, index, size class, colour, tilt, and optional description, so the grid placement logic, stagger cap, and descending numerals stay consistent. Use CSS custom properties for every token in section 1, a body class per theme, and local storage for the theme choice only. Generate the neon gradients in JavaScript from the measured palette and recipe ranges. Use an intersection observer for tile reveals with the exact threshold and root margin given, and reset each tile delay after its reveal. Keep the sound pool to three copies, created lazily, and never autoplay. The wordmark artworks and soon-card art are inline SVG placeholders with visible level labels. The noise texture is an inline generated pattern, never an external file.

## Verify

Check the following before delivery. Light mode background is #f8f8f6 with #121212 text and #ff1fcb plain links. The slider swaps all four wordmark levels with an 860ms wipe, 120ms delay, sheen sweep, and 240ms crossfade. The logo button cycles light, dark, neon, light, with the 460ms pop and wiggle, 420ms flash, 460ms ring, 180ms body crossfade, and a stored theme that survives reload. Neon mode shows randomised gradients from the measured palette, hard 6px offset card shadows, and a 9000ms hue rotation that stops under reduced motion. Tiles reveal once with 520ms opacity and 680ms spring transform, staggered 70ms per index capped at 420ms, and hover lifts 6px with a two-degree tip on fine pointers only. The newsletter validates, honours the honeypot, and reports status inline. The clock updates every second in twelve-hour format and the symbol cycler advances every 250ms with a 140ms stepped tick, stopping under reduced motion. At 390px width there is no horizontal scroll, the mosaic is two columns, and tilts are removed. Keyboard focus shows the 2px outline offset by 3px on the slider, toggle, tiles, and form controls.
