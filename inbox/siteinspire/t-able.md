---
title: Broth & Index — A Field Guide to Island Flavour
sourceUrl: https://t-able.org/en
siteType: Food & Drink
author: agot
tags: food-culture, sticker-peel, red-on-offwhite, podcast-rail, flavour-atlas
foreignCopy: true
---

# Broth & Index — A Field Guide to Island Flavour

## Role

You are a senior front-end engineer and motion designer building a single-page homepage for Broth & Index, a fictional independent food-culture platform rooted at the table of an invented island. The design language is editorial and playful at once: an off-white paper field, pure red ink, black text, enormous tight-tracked section words, white sticker labels with red borders that peel at one corner, full-bleed food photography, and a podcast rail of frosted cards. Motion is physical and scroll-driven — a crossfading hero, a red rule that draws itself beside the manifesto, sticker titles dropped at random angles, cards that flip from a scattered wall into a grid, and a footer that stretches elastically when the visitor pushes past the bottom. You implement measured timings exactly and invent no decorative effect this specification does not name.

## Goal

Build one self-contained page in this order: a fixed top bar with a centred wordmark, a search link, a two-language switch, and a two-bar hamburger that opens a full-screen pastel menu; a full-viewport hero carousel of food photographs under a dark scrim with a large peelable sticker title; an about block whose red vertical rule and paragraphs reveal by scroll scrub; a podcast section with an oversized red section word, seven episode cards in a draggable rail, and a frosted player card that slides up per episode; a featured-content section where article cards flip from a scattered wall into a two-column grid around a centrepiece sticker; a flavour-index article list of ten story cards; and a footer with a giant red navigation index, a support link, two social links, and a copyright line. Every brand, story, episode, and person is fictional.

## Rules

- Use only fictional names, fictional stories, fictional episodes, and labelled placeholder media. The island, its dishes, and its writers are invented; never name a real place, publication, podcast host, or social platform as a brand. Write the two social links as plain text labels such as "Photo feed" and "Social page".
- Every photograph is a placeholder panel with a visible label such as "Placeholder — hero food photograph" so the page is complete without external assets. Podcast players are placeholder panels labelled "Placeholder — episode player", never embedded third-party frames.
- Do not add a cookie banner, a chat widget, a newsletter form, prices, a shop, star ratings, or a search results page. The search link and language switch are present as controls; their destinations are out of scope.
- Motion values in section 8A are measured values, not suggestions. Rows marked CDP-rendered were observed running in a rendered capture at 1920 by 1000; rows marked CSS-measured or JS-literal were read from the shipped stylesheet and inline scripts, and several script-driven effects use requestAnimationFrame, so they do not appear as browser animation events even when they run. Implement every row faithfully without claiming an unobserved row was seen.
- Respect `prefers-reduced-motion: reduce`: the reference stylesheet carries no reduced-motion block, so this is an accessibility addition — stop the hero autoplay, show all paragraphs and cards at rest, disable scrub, flip, peel, and elastic effects, and set every transition duration to 1ms.
- Keep the page readable with JavaScript disabled: the first hero slide, all article titles, and all footer links must be visible without any script.
- Any contact address uses the reserved example domain inside a sentence, for example write to hello@brothandindex.example for the programme desk, and never end a sentence with that address.

# Replica Specification

## §1 Palette and type

### Palette

Measured colours, in order of role:

- Off-white paper `#f4f4f4` — the page background, menu tile base, podcast and featured section fields, and footer field. The captured body background is exactly this value.
- Pure red `#ff0000` — the single ink accent: wordmark, sticker text and borders, section words, the about rule, primary buttons, article hover colour, and the active episode marker. It is a fully saturated signal red; do not soften it toward coral or crimson.
- Black `#000000` — body text, secondary buttons, and menu text on the pastel tile.
- White `#ffffff` — sticker faces, button text on red, the frosted player card base, and navigation text while over the dark hero.
- Black at ten percent `#0000001a` — the resting track behind the red about rule and the menu cover wash.
- Black at twenty percent `#00000033` — the hero scrim over photographs.
- Frosted card grey `#dfdfdfcc` — the podcast player card, always paired with a 10px backdrop blur.
- Pastel menu tiles `#ffc8f9` (pink), `#eff1b9` (pale lime), and `#b8eaed` (pale cyan) — one is chosen at random each time the full-screen menu opens, never repeating the previous choice.
- Current-page lime `#d0ff00` — the active item inside the full-screen menu only.
- Supporting greys `#333333`, `#dddddd`, and `#cccccc` — hairlines, disabled states, and placeholder panel edges. No other hues appear; photography supplies all remaining colour.

Selection is inverted: black background, white text. There are no gradients in section backgrounds; the only patterned fill is a 3px dot pattern clipped inside one oversized section word, fading its red toward transparent.

### Type

One grotesque sans family carries everything, in regular and semibold weights, with a CJK-capable sans as fallback for the second language. Substitute a free grotesque such as Inter or Archivo and keep the sizes and tracking below.

- Body: 16px, weight 400, line-height 1.5, black on off-white.
- Oversized section words: grotesque, weight 400, letter-spacing minus 0.06em, line-height 1.0, size `clamp(3rem, 25vw, 22rem)`, red, centred. These words are wider than the viewport and may crop at the edges; that cropping is the design.
- Full-screen menu links: size `calc(4vw + 4vh)`, weight 400, letter-spacing minus 0.04em, line-height 1.1, off-white `#f4f4f4` on the pastel tile, current item in `#d0ff00`. Each link carries a duplicated text line offset exactly 1.1em below via text-shadow, so a hover roll reveals the copy.
- Footer index links: 4rem red uppercase words with a duplicated line that rolls upward; 2rem at small widths. The smaller navigation words beside them are 2rem, uppercase, in a 1.5em-high overflow-hidden slot.
- About paragraph: 2vw, letter-spacing minus 0.02em, width 30em, pretty text wrapping. A secondary paragraph style is 1.5rem with a 33rem maximum width, widening to 50rem in the English layout.
- Sticker labels: 1.25rem, weight 600, line-height 1, letter-spacing 0.02em, red on white, inside a 2px red border with 4px radius and 1px by 2px by 3px padding; the outer sticker face has 7px radius and 2px padding.
- Buttons: 1rem, weight 600, white on red, 5px radius, padding 6px 10px 4px, no border.
- Article card titles: 1rem to 1.2rem, weight 400 to 600, with a small category sticker above; card meta text is 0.875rem at line-height 1.2 on small screens.
- Micro-labels and the footer bottom row: 0.75rem. Episode numbers on the podcast rail are 0.875rem.

## §2 Fixed bar and full-screen menu

A fixed layer covers the viewport at z-index 2000 with pointer events disabled except on its controls. Inside, a top bar with 30px padding (20px on small screens) holds three groups: on the left a "menu" word beside the two-bar hamburger; in the centre the wordmark, 200px wide with a 5-to-1 aspect ratio, absolutely centred, red, overflow hidden; on the right a search link and the two language labels, one of them marked current. While a dark section passes under a probe point 32px from the top, the bar switches to white text; otherwise it is black and red. The wordmark also slides vertically with scroll direction: scrolling down moves it to minus 44 percent of its height, scrolling up or returning within 8px of the top restores it to plus 10 percent, ignoring deltas under 4px. That slide is a 1200ms transform on cubic-bezier(0.19, 1, 0.22, 1), confirmed in the rendered capture.

The hamburger is two bars, each 1.5em wide and 2px tall, in current colour. On hover the top bar moves down 1px and the bottom bar up 1px. When the menu opens, the bars move 3px toward each other and rotate plus 15 degrees and minus 15 degrees into a shallow cross; hovering in the open state returns them to the 1px hover offset with no rotation. Bar transforms transition over 200ms ease, confirmed rendered.

Opening the menu sets a status attribute to active. A full-screen tile behind the bar reveals by clip-path from `polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)` to `polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)` over 1000ms on cubic-bezier(0.9, 0, 0.1, 1), and its background is one of the three pastel colours chosen at random without repeating the last. Centred on the tile, a vertical list of five huge links — About, Podcast, Flavour Index, Programme, Support — each in an overflow-hidden row with the duplicated-line roll. Hovering a menu link also crossfades a full-bleed cover photograph behind the list: the matching cover fades in over 250ms and out over 200ms, both power2.out, with a 120ms buffer before hiding so moving between links does not flicker; on touch, a tap shows the cover. Seven small sticker labels are scattered around the menu links at fixed rotations between minus 15 and plus 12 degrees with hand-placed translations. A bottom row inside the menu, 30vw wide at the lower left, holds the copyright line and the two social labels at 0.75rem. Escape closes the menu; the tile clip reverses over the same 1000ms.

## §3 Hero

The hero is exactly one viewport tall (100vh, 100svh on small screens), full width, overflow hidden, marked as a dark section for the bar theme. Five placeholder food photographs fill it as carousel slides under a black-at-twenty-percent scrim. The carousel shows one slide at a time, loops, crossfades with a 900ms speed, and autoplays every 4200ms without stopping on interaction. The rendered capture recorded twenty 900ms opacity transitions on the slides, matching this configuration exactly. There are no arrows, dots, or captions on the hero.

Centred over the scrim sits one large sticker: a white rounded label with red semibold text naming the platform in the spirit of "the island at the table", sized by an invisible sizer with a 268-to-73.5 aspect ratio at 12em wide. The sticker peels as the visitor scrolls through the hero: a scroll-scrubbed peel at minus 20 degrees with a 0.7em corner radius and a white back face, driven from the top of the hero. The same peel system serves every sticker on the page: on hover a sticker peels to half its travel over 500ms power2.out at minus 20 degrees, and returns on leave. Build the peel with three stacked layers — a clipping layer, a front face, and a white back face — translated and counter-rotated so the corner appears to lift; a simpler rotate-and-translate approximation is acceptable only if the white back and shadow-free flat look are preserved.

## §4 About

Below the hero, an about block with 20px gaps and 0 by 5vw padding aligns its content to the right. A small red sticker reads "About Us". The manifesto paragraph, about forty invented words, states in your own wording that the platform is independent, rooted at the table, born from a community that cooks and eats together, and explores the island's flavours through research, conversation, and storytelling. A red button below reads "More about the platform".

A vertical rule system runs beside the text: a black-at-ten-percent track at full height, and a red line over it that scales from 0 to 1 on the Y axis with transform-origin at the top centre. The whole block is scroll-scrubbed between "top 70%" and "bottom 70%" of the viewport with linear easing: first the red line draws (timeline weight 1), then the first paragraph fades in (weight 0.35), then the second paragraph if present (weight 0.35), then a second red line draws (weight 1), then the button fades in (weight 0.35). Paragraphs and the button start at opacity 0 only when scripting runs; without scripting they are simply visible. The section title sticker for this and later sections is dropped at a random offset within its wrapper and a random rotation between minus 10 and plus 10 degrees on each load — implement the randomisation, bounded by the wrapper so the sticker never leaves its section.

## §5 Podcast

The podcast section has 200px top padding (100px at tablet width, 40vw on small screens) and a 30vw bottom margin (40vw on small screens), on the off-white field. Its oversized red section word reads "Podcast" at the clamp size from section 1, with the dot-pattern fade variant. A sticker above it carries an invented series name in the spirit of "Island Food Stories".

Seven episode cards, labelled EP07 down to EP01 in that order, sit in a horizontal rail with 10vw side padding. Each card shows a 4-to-5 portrait placeholder cover 180px wide with 3px radius, the episode number, and an invented episode title. The rail is draggable with inertia; a parallel number rail of the same seven labels moves in sync, and the active episode's number chip fills red. Previous and next controls step the rail. Clicking an episode opens its player: a frosted card (`#dfdfdfcc`, 10px backdrop blur, 10px radius, 10px padding) containing a placeholder player panel and a round white close button 40px across whose plus mark is rotated 45 degrees. The player sheet starts translated 100 percent down at opacity 0 and rises into place; opening one episode pushes the previously open card sideways by `translateX(calc(50vw + 100px))` (35px instead of 100px on small screens). Card transforms transition over 400ms and flex over 200ms; the scripted open and close tweens run 350ms to 1000ms on power3.out and power3.inOut, with the close sequence allotted 600ms. Episode titles are invented and food-led, for example a brittle sweet, a festival cake, a mountain grain drink, a jelly dessert, a sponge cake, a crumble bun, and a scallion bun.

## §6 Featured content and flavour index

The featured section, headed by a "Featured Content" sticker and a "Pickup" label, is a flip stage on wide screens (992px and up). Ten article cards begin scattered as a tilted wall — each card offset and rotated at random within plus or minus 32 percent of the wall width horizontally and plus or minus 24 percent of its height vertically — around a centrepiece sticker. When the stage top reaches the viewport centre, the cards flip into a two-column grid with 20px column gaps and 50px row gaps over 2000ms, staggered 100ms apart; the centrepiece sticker and the small photo credit lines then fade over 220ms, staggered 12ms apart. The flip plays once. Below 992px there is no scatter: cards render directly in the grid. Each card is 385px wide on desktop, 30vw at tablet width, and `calc(50vw - 25px)` on small screens, with a cover placeholder, a category sticker reading "Flavour Index", and a title group 95 percent wide with 10px left padding. Hovering a card turns its text red over 200ms; the category sticker nudges by transform over 200ms.

The flavour-index list below repeats the card pattern as a simple index of ten invented stories with question-led titles in the spirit of: which style of a brittle sweet you prefer; how a festival cake became what it is; a grain drink that is not about getting drunk; what a jelly dessert actually tastes like; the little cake that became the island's macaron; a crumble bun and the afterlife of food aid; a palace pastry turned convenience-store staple; an egg roll that became a new-year tradition; a scallion bun finding new life; and a red-bean bun's colonial introduction, reinvention, and uncertain future. Write all ten titles in your own fictional wording. Each card links to a story page that is out of scope; the link itself is the whole card.

## §7 Footer and idle stickers

The footer sits on the off-white field. Its top area repeats the five navigation words as the 4rem red rolling index, each word duplicated so hover rolls it upward over 600ms ease — the rendered capture recorded this 600ms transform on the navigation word bodies. A "Read more" label in the second language's slot is rendered in English as "Read more" repeated per index row. The bottom row spans the full width with 30px side padding (20px on small screens): copyright line naming the fictional platform, a support link, and the two social labels, all at 0.75rem, space-between, aligned to the baseline. A 200px empty band follows, inside a stretch wrapper whose transform-origin is the bottom centre. When the visitor is already at the very bottom and keeps scrolling down with a delta over 50, the footer stretches on the Y axis up to 1.8 times, growing by delta times 0.002 per event over 100ms; 120ms after the last push it springs back over 1000ms on elastic.out(1, 0.8).

After ten minutes without any pointer, keyboard, touch, or scroll activity, small stickers begin spawning on a two-layer offset grid across the viewport every three minutes, each 124px by 34px with jitter, until activity resumes. This idle behaviour is part of the design; implement it with the same timings and clear all spawned stickers on the next interaction.

## §8A Motion Table

Trust order: CDP-rendered values win over CSS-measured, which win over JS-literal. "Scroll" states whether the effect is scroll-triggered, scrubbed, or independent. Library names the reference implementation; the free alternative is what you may substitute.

| # | Element / trigger | From → to | Duration / delay / stagger | Easing | Scroll | Library + free alternative | Source |
|---|---|---|---|---|---|---|---|
| 1 | Hero slide crossfade, autoplay | opacity 0 → 1, previous 1 → 0 | 900ms, autoplay delay 4200ms, loop | ease | independent | Swiper fade + crossFade; free: Embla or hand-rolled opacity stack | CDP-rendered, 20 events |
| 2 | Wordmark scroll-direction slide | translateY(10%) ↔ translateY(-44%) | 1200ms | cubic-bezier(0.19, 1, 0.22, 1) | scroll direction, 4px dead zone, 8px top threshold | CSS transition + scroll listener; free: same, no library | CDP-rendered |
| 3 | Hamburger bars hover / open | offset 0 → ±1px hover; → ±3px and rotate ±15deg open | 200ms | ease | independent | CSS; free: same | CDP-rendered |
| 4 | Menu tile reveal | clip-path top edge → full polygon | 1000ms | cubic-bezier(0.9, 0, 0.1, 1) | independent, click and Escape | CSS; free: same | CSS-measured |
| 5 | Menu link cover crossfade | opacity 0 → 1 in, 1 → 0 out | 250ms in, 200ms out, 120ms hide buffer | power2.out | independent, hover or tap | GSAP; free: WAAPI or CSS opacity | JS-literal |
| 6 | Navigation word roll (footer index, menu) | translateY(0) → translateY(-50%) of duplicated line | 600ms | ease | independent, hover | CSS transition; free: same | CDP-rendered |
| 7 | Link and label colour / opacity hovers | colour or opacity to hover state, sticker links to opacity 0.7 | 200ms | ease | independent, hover | CSS; free: same | CDP-rendered |
| 8 | Hero sticker peel | flat → peeled corner at -20deg, radius 0.7em | scrubbed across hero scroll | linear scrub | scroll-scrubbed from hero top | GSAP ScrollTrigger; free: scroll listener + transform | JS-literal |
| 9 | Sticker hover peel (all stickers) | flat → half-travel peel at -20deg | 500ms | power2.out | independent, hover | GSAP; free: WAAPI | JS-literal |
| 10 | About rule and paragraphs | line scaleY 0 → 1, paragraphs and button opacity 0 → 1, weights 1 / 0.35 / 0.35 / 1 / 0.35 | scrubbed, trigger top 70% to bottom 70% | none (linear) | scroll-scrubbed | GSAP ScrollTrigger; free: IntersectionObserver + CSS | JS-literal |
| 11 | Section title sticker placement | random offset in wrapper, rotation -10deg to 10deg | instant on load | n/a | independent | GSAP set; free: inline transform | JS-literal |
| 12 | Podcast rail drag and step | horizontal translate with inertia, number rail in sync | drag-driven; step tweens 350ms to 1000ms | power3.out, power3.inOut, power2.out | independent, drag and buttons | GSAP Draggable + Inertia; free: Swiper free-mode | JS-literal |
| 13 | Episode player open / close / push | sheet translateY(100%) opacity 0 → 0 / 1; previous card → translateX(calc(50vw + 100px)) | card transform 400ms, flex 200ms; close allotted 600ms | ease; scripted power3.out | independent, click | CSS + GSAP; free: CSS classes only | CSS-measured |
| 14 | Featured cards flip to grid | scattered rotated wall → two-column grid, then credits fade | 2000ms, stagger 100ms; credits 220ms, stagger 12ms | power3.out for credits | scroll-triggered once at top centre, 992px and up | GSAP Flip + ScrollTrigger; free: FLIP by hand or WAAPI | JS-literal |
| 15 | Article card hover | text black → red; sticker nudge | 200ms | ease | independent, hover | CSS; free: same | CSS-measured |
| 16 | Button hover | filter brightness(100%) → brightness(90%) | 200ms | ease | independent, hover | CSS; free: same | CSS-measured |
| 17 | Footer elastic stretch | scaleY 1 → up to 1.8 at page bottom, spring back | grow 100ms per push, release after 120ms idle, return 1000ms | elastic.out(1, 0.8) on return | scroll overscroll at bottom | GSAP Observer; free: wheel listener + WAAPI spring | JS-literal |
| 18 | Idle sticker spawning | stickers appear on two-layer jittered grid | starts after 600000ms idle, one batch every 180000ms | n/a | independent, cancelled by activity | timers; free: same | JS-literal |
| 19 | Bar theme switch | black/red text ↔ white text over dark sections | instant class toggle at 32px probe | n/a | scroll position | scroll listener; free: IntersectionObserver | JS-literal |

Reduced motion: under `prefers-reduced-motion: reduce`, rows 1, 8, 10, 14, 17, and 18 are disabled entirely with final states shown; rows 2 to 7, 9, 13, 15, and 16 collapse to 1ms; row 11 places stickers unrotated; row 19 still applies. This fallback is an accessibility addition, as the reference ships no reduced-motion rules.

## Responsive

Breakpoints are 991px, 767px, and 479px, with the flip stage gated at a minimum of 992px. At 991px and below the hero is 100svh, the podcast top padding drops to 100px, article cards are 30vw, footer index words drop to 2rem, and the wordmark is 150px with a 1.2rem hamburger. At 767px and below the bar padding is 20px, the about block padding is 20px, the podcast section uses 40vw top padding and 40vw bottom margin, and cards are 29vw. At 479px and below cards are `calc(50vw - 25px)`, card titles are 0.875rem at line-height 1.2, the player card radius is 6px at full width with the push offset reduced to `calc(50vw + 35px)`, the close button is 36px, and the menu sticker translations tighten. The oversized section words scale by their clamp at every width and may crop horizontally; the page itself must not scroll horizontally. The rendered capture's mobile pass did not complete, so mobile values here are CSS-measured, not rendered; verify at 390 by 844 that the hero sticker, bar, and first article card fit without overlap.

## What does not exist

No video anywhere on the page — the hero is still photographs and the podcast players are audio placeholders. No cookie banner, consent dialog, chat widget, newsletter signup, pricing, shop, cart, comments, ratings, author avatars, dates on cards, pagination, breadcrumbs, sidebar, or back-to-top button. No hero arrows or dots. No dark mode toggle; the bar theme switch is automatic. No search overlay is specified — only the search link. The second language is a label and a switch only; do not build a translated copy of the page. Article, episode, programme, and support destination pages are out of scope.

## Build

Build a single self-contained page with semantic landmarks: header bar, main with hero, about, podcast, featured, and index sections, and footer. Use CSS custom properties for the palette (`--off-white`, `--red`, `--black`, `--white`, `--black-10`) and the sticker size (124px by 34px). Implement the hero as an opacity stack with a 4200ms interval and 900ms crossfade, pausing when the tab is hidden. Implement scrub effects with a scroll listener computing progress between the stated trigger points, or with a free scroll-animation library; either must produce the same weights and linear easing. Implement the flip with a hand-rolled FLIP measurement or a free flip helper, gated to 992px and up and playing once. The podcast rail needs pointer drag with momentum, a synced number rail, and one open player at a time. All placeholder media are labelled panels with the aspect ratios stated; no external requests are required for the page to look complete. Keep every control keyboard reachable: the hamburger is a button with expanded state, menu links are anchors, episode cards are buttons, and Escape closes the menu and any open player.

## Verify

Check at 1920 by 1000 and 390 by 844. The hero crossfades every 4200ms over 900ms with no controls visible. Scrolling down slides the wordmark up over 1200ms and scrolling up restores it; over the hero the bar text is white. The hamburger bars offset 1px on hover and cross at 15 degrees when open; the menu tile clips down over 1000ms in a pastel colour that differs from the previous opening, and hovering each menu word crossfades its cover. The about red line draws with scroll and the paragraphs fade in sequence. Podcast cards drag with inertia, numbers stay in sync, and opening a second episode pushes the first player sideways. On a wide screen the featured cards flip from a scattered wall into the grid once; on a narrow screen they start in the grid. Footer words roll on hover over 600ms, and pushing past the bottom stretches the footer and springs it back. With reduced motion emulated, everything is visible at rest with no autoplay, scrub, flip, or stretch. With JavaScript disabled, the first hero slide, all titles, and all footer links are readable. No real brand, place, or person is named anywhere, and no placeholder panel is left unlabelled.
