---
title: Verdant Loop — A Living Brand Laboratory
sourceUrl: https://infinitegarden.ai/
siteType: Tech & SaaS
author: agot
tags: research lab, scroll journey, canvas, editorial, monochrome
---

# Verdant Loop — A Living Brand Laboratory

## Role

You are a senior front-end engineer building a single-page site for a fictional research laboratory, from measured values only. Where a value could not be measured directly it is labelled with its evidence source, never guessed. Favour restraint: near-monochrome page, hairline rules, one drawn line threading the story, motion that arrives slowly and leaves quickly.

## Goal

Build a one-page site for Verdant Loop, a fictional laboratory that treats consumer brands as living systems: it senses demand signals, grows several brand concepts in parallel, keeps the ones the market feeds, and prunes the rest. The page opens on a quiet full-viewport hero inside a tall sticky scroll journey with a generative canvas behind it. Scrolling past the journey reveals a long editorial story in five numbered beats, told beside a continuous vertical spine line with node dots, diagram cards, an expandable index panel, engine cards with live-looking status indicators, a contact beat, two rows of supporter logo placeholders, and a footer built around a large line-drawn flower. The whole experience must feel like one organism being drawn in real time, not like a stack of marketing sections.

## Rules

- Use only fictional content. Every brand name, statistic, label, and sentence in the finished page is invented for Verdant Loop; do not reproduce copy, names, numbers, or artwork from any real site.
- Media are labelled placeholders only, never hotlinked or imitated real photography, logos, or video; no autoplay sound ever.
- No currency symbols or currency codes anywhere. If an amount is ever needed, write it in words, for example "forty thousand a year".
- Contact details use a reserved example domain and never end a sentence, for example: write to hello@verdantloop.example for the full dossier. No phone numbers.
- Motion values are not negotiable decoration. Implement the durations, delays, staggers, and easing curves in the motion table exactly as written, and label each one in code comments with its source tag.
- Honesty caveat: assembled from raw HTML, CSS, and JavaScript plus headless rendered-motion capture, with no live human browser observation. Untriggered states are labelled CSS or JS in the motion table; implement from those declarations, then check by hand.
- Respect reduced motion completely: under a reduced-motion preference every reveal is already in its final state, pulses stop, and the canvas renders one static frame.
- With JavaScript disabled, hero text and all five beats must still be readable.

# Replica Specification

## §1 Palette and type

### Palette (light scheme, default)

- Surface: `#ffffff`
- Ink, strongest neutral: `#000000`
- Neutral 09: `#232323`
- Neutral 08: `#5a5a5a`
- Neutral 06 (muted copy, kickers, hero statement): `#696969`
- Neutral 04 (faint text, neutral status dot): `#8b8b8b`
- Neutral 02 (hairlines on tinted panels, placeholder art ground): `#d9d9d9`
- Neutral 01 (tinted panel ground, logo tiles, index rows): `#f2f2f2`
- Accent red (warning status only): `#ff5500`
- Accent green (success status only): `#6ba300`

### Palette (dark scheme, prefers-color-scheme: dark)

The neutral ramp inverts rather than being re-picked: surface becomes `#000000`, strongest neutral `#ffffff`, then `#f2f2f2`, `#d9d9d9`, `#8b8b8b`, `#5a5a5a`, `#232323` down the ramp, accent red stays `#ff5500`, and accent green brightens to `#c1fd50`. Implement this as a token swap under the media query; no component may hard-code a colour outside the token layer.

### Type system

Three families, all with system fallbacks so the page never depends on a webfont arriving:

- Sans (headlines, navigation, cards): a neutral grotesque, weight 500 to 600, fallback system sans.
- Serif (story body copy): an old-style serif, weight 400, fallback Georgia-style serif.
- Mono (labels, kickers, eyebrows): a plain monospace, weight 400, uppercase with wide tracking for labels, fallback system mono.

Type tokens, exact:

- Headline large: 56px size, 50px line-height, weight 600, tracking -0.01em. Used for index stat values.
- Headline medium: 32px size, line-height 1, weight 600, tracking -0.01em. Used for the hero intro, hero statement, and index title.
- Headline small: 16px size, line-height 1.2, weight 500, tracking 0. Used for navigation links, card titles, logo names.
- Paragraph large (serif): 22px size, line-height 1.5, weight 400. Used for story beat copy.
- Paragraph medium (serif): 18px size, line-height 1.4, tracking 0.01em.
- Paragraph small (sans): 16px, line-height 1.2.
- Paragraph extra small (sans): 14px, line-height 1.2.
- Label large (mono): 14px, line-height 1.2, tracking 0.05em, uppercase.
- Label small (mono): 12px, line-height 1.2, tracking 0.06em, uppercase.

### Spacing, radius, and layout tokens

- Padding steps: 8px, 16px, 32px, 64px.
- Page gutter: 20px on desktop, 16px in the compact layout.
- Radii: 1px small, 4px medium, 12px large. Story cards take the 12px radius in the wide layout and 4px in the compact one.
- Border width: 1px everywhere; the index panel uses a 0.5px border.
- Node size (spine dots, ports): 16px divided by 3, about 5.33px diameter.
- Motion distances: 5px small, 8px medium, 12px large.
- Page maximum width in the wide layout: the smaller of 1536px and a fluid value that grows at 0.45 times the viewport beyond 1440px from a 1312px base.

## §2 Hero inside the sticky journey

The page opens with a journey container exactly 310svh tall on desktop (100svh compact). Inside, a scene sticks at 100svh, overflow hidden, surface background. The story is revealed as the journey completes, so the first screen is almost empty by design.

Hero composition, all absolutely positioned inside the scene:

- Top bar: 16px from the top, page gutter from both sides, flex row, space-between, aligned to the start, 32px gap, z-index 2. Left: the intro sentence in headline medium, muted neutral 06, with the brand name "Verdant Loop" set in full ink at the same weight, reading as one sentence: the brand name in black, then "is a research laboratory growing brands that learn." in grey. Text wraps balanced. Right: a navigation row, gap 20px, three secondary links at headline small weight 600: "Notes", "Join us", "Contact". The nav starts at opacity 0 and is animated in (see motion table); it must never flash visible before its entrance.
- Bottom block: page gutter from both sides, 16px from the bottom, z-index 2. A statement in headline medium, muted, balanced wrap, starting at opacity 0 with will-change on opacity and transform, ending with an inline primary link "Explore" in full ink at 30px weight 500 with a 2px underline bar. Fictional statement copy: "Most brands are planted once and left alone. Ours keep sensing, adapting, and compounding what the market teaches them." followed by the Explore link pointing at the story anchor.
- Canvas: a full-bleed canvas element, z-index 3, pointer-events none, inset 0, width and height 100 percent. It draws a symmetric field of fine curved lines converging toward a single point — think of a seed head or a fingerprint rendered in hairlines — in neutral ink at low opacity, with a soft dotted falloff toward the edges. The drawing develops as the visitor scrolls through the 310svh journey and reacts gently to pointer position (the gaze behaviour in the motion table). It is decorative: aria-hidden, never focusable, and the hero text must remain legible over it at every scroll position.
- The hero has no image, no logo lockup beyond the brand name inside the sentence, no call-to-action button, and no scroll indicator arrow. The emptiness is the design.

Entrance choreography (source CDP): nav fades in 1000ms after 1150ms delay; statement 1000ms after 1400ms; Explore 1000ms after 1550ms. Statement and link run two parallel easings — opacity neutral, transform enter — as two simultaneous animations per element.

## §3 Story spine and beats

After the journey, the story section carries the rest of the page. Desktop padding: 200px top and bottom, page gutter right, and a left column offset that clamps between 56px and 138px at 9.6vw. A continuous vertical spine line runs down the section at 28px from the left in the base layout; in the wide layout (min-width 1024px) the spine moves to 50 percent, the section padding becomes 80px top with fluid inline padding clamped between 32px and 64px, and each beat becomes a two-column grid with a 128px column gap: text in column one, graphic in column two, vertically centred. Beat spacing is generous and irregular by design: base gap between beats 176px (180px wide), with specific larger margins before particular beats in the wide layout — 376px before the role beat, 328px before the system beat, 254px before the approach beat, 184px before the cycle beat, 220px before the parallel beat. Preserve that irregular rhythm; do not normalise it.

Spine mechanics:

- An SVG layer fills the section, pointer-events none, overflow visible, drawing the spine as a 1px non-scaling stroke in ink, with circular nodes of about 5.33px diameter at beat anchor points, transform-box fill-box, origin centre.
- A fixed tip dot follows scroll progress: a 5.33px ink circle, border-radius 50 percent, with a 180px hairline tail rising above it, positioned fixed at the spine x, starting at opacity 0. It reads as the growing tip of a stem.
- Branch lines leave the spine horizontally toward each graphic; in the wide layout the branch length token is 64px, and individual beats adjust their reach (50px, 24px, 0px) so graphics overlap the spine by different amounts.

Each beat has the same anatomy: a kicker row (mono label, gap 10px, the number in neutral 06 and the word in ink, for example "01" then "HISTORY"), then serif copy at paragraph large, max-width 540px (fluid up to 600px wide layout), then a graphic. Text block gap 20px, beat internal gap 72px. Five beats with fictional copy:

1. History. Copy explains the old way: one team, one conviction, months of spend before a single answer arrives. Graphic: a small network diagram of four insight cards chained by hairlines with port dots — "One hunch / a founder's conviction", "One company / built around a single guess", "Years of spend / making, marketing, retail", "One answer / arriving after the money is gone". Cards sit on the spine with surface background and centred content.
2. Vision. Copy: the brands that matter will behave like living things, sensing and responding, carrying lessons from one product to the next. Graphic: a hub network diagram — a central node labelled with the brand, spokes to input cards (trend signals, market data, field research, visual styles) and output cards (products, labels, audiences, creative work), each card with a status dot. Below it, an innovation engine card with invented counts written as plain numbers, for example evidence packets in the low thousands, updated trends in the hundreds, active personas in the dozens, opportunity spaces in the twenties, formulas in development in single digits, and a row of seven formula chips.
3. Approach. Copy: research, product development, and brand design run as one integrated process steered by market response. Graphic: a grid of engine cards, each with a header (name plus status word "Active" or "Idle" with a pulsing status dot), a summary line in 14px neutral 06, and list rows with counts. Invent six engines: signal, strategy, identity, packaging, content, and learning. One card shows a concept count and a list of identity deliverables (mark, mood board, typography, voice, art direction, palette); one shows live variation counts with winners scaled and losers retired, all as invented plain numbers.
4. Generational learning. Copy: every brand shares what it learns; strong performers get more room, weak ones are pruned, each generation is fed by the last. Graphic: the expandable index panel described in section 4.
5. Coevolution. Copy: each evolution produces live brands and real data; the market response flows back through the whole system. Graphic: a wide cycle diagram, width clamped between 1088px and 1232px in the wide layout, centred, showing the loop from sensing to making to selling to learning. A closing statement at max-width 440px: "The result is bigger than one organism. It is a living system that learns, adapts, and evolves alongside the people it serves." followed by the brand name as a sign-off line.

Contact beat, after the fifth beat, grid gap 24px: a short heading "We are hiring." in serif copy, one sentence inviting the reader to talk about advancing how brands are built, the example-domain email written mid-sentence, and a primary call-to-action pill "View roles" (section 5). In the wide layout the contact block sits in column one of the parallel beat, aligned to the end, while the cycle graphic spans both rows beside it.

## §4 Expandable index panel

A bordered panel, 0.5px ink border, 12px radius, surface background, padding 32px, flex column gap 54px. Contents:

- Eyebrow in label small mono, neutral 06, uppercase: "Portfolio index".
- Title in headline medium, flex wrap with 8px column gap, part ink and part neutral 04 muted, with a count in neutral 06 — for example "Seven living brands" with "and counting" muted.
- A stats row: four equal columns, each stat min-height 136px, padding-block 20px, label in headline small neutral 06 above a value in headline large with an optional small tag chip (neutral 01 ground, 2px radius, 2px by 4px padding, label small mono). Invent the four stats.
- A list of rows, gap 2px. Each row: neutral 01 ground, padding 16px, 4px radius in compact. The row header is a full-width button, space-between, title in headline small with a muted suffix and a status pill (surface ground, 4px radius, 4px padding, a pulsing status dot plus a 10px uppercase label). Clicking expands a panel using the grid-template-rows technique: 0fr to 1fr over 450ms on the standard curve, overflow hidden, inner min-height 0.
- Expanded detail: three columns (artwork up to 325px, insight, outputs), gap 32px, margin-top 32px. Artwork is a labelled placeholder panel 170px tall on neutral 02. Insight column: meta row in label small mono, then 14px copy. Outputs: a two-column definition list, terms in label small mono, values in headline medium.
- Compact variant: padding 16px, gap 32px, title clamped 28px to 32px, row titles 14px, detail becomes two columns with a 91px by 104px artwork placeholder, insight copy 12px, outputs span full width in four columns.

Rows start hidden behind the reveal system (opacity and translate transitions, motion table) and the expanded state is a class toggle; only one row needs to be open at a time, and the first row may start expanded.

## §5 Links and calls to action

Two link species and two button species, all with a 1px ink focus-visible outline offset by 4px:

- Primary link (Explore, footer emphasis): 30px, weight 500, ink, no underline text-decoration; instead a pseudo-element bar, full width, 2px tall, sitting 1px below the baseline. On hover or focus the bar shrinks over 220ms on the enter curve into a 4px dot centred under the word, radius 2px. On active it becomes a 6px dot over 100ms, radius 3px, top aligned to the baseline. Transitioned properties: left, top, width, height, border-radius.
- Secondary link (nav, footer): headline small, weight 600. Its pseudo-element is a 4px dot centred under the word at 1.2em, opacity 0. On hover or focus it fades in over 150ms on the enter curve and drops 3px. On active it grows to 6px over 60ms and sits 1px below the 1.2em line. In the footer the dot rests lower: top calc(8px + 1.2em), hover calc(11px + 1.2em), active calc(9px + 1.2em), because footer links carry 8px vertical padding in the compact layout.
- Primary call-to-action pill: inline-flex, gap 32px, padding 16px, headline small, 1px neutral 08 border, 12px radius, surface ground, with a 20px icon slot holding two stacked arrows cross-fading over 250ms. Hover inverts it: surface text on ink ground, ink border, over 250ms for colour, background, and border, while padding and gap ease over 150ms. Active state tightens: gap 24px, inline padding 20px.
- Secondary call-to-action: same label, but the pill is a pseudo-element behind the text, 125px wide and 51px tall, centred, 1px neutral 08 border, 12px radius, surface ground, isolation isolate. On hover it grows to a 125px circle (height 125px, radius 100px) over 250ms; on active the circle fills ink and the text turns surface colour.

All four species also accept a data-state attribute mirroring hover and active, so scripted or touch states match pointer states exactly.

## §6 Supporters and footer

Supporters block, margin-top 176px base (560px in the wide layout, width capped at 1312px, two columns): two groups, "Built by teams from" and "Backed by", each a label row (ink, gap 10px, with the end-dot described below) above a logo grid. Grid: two columns, gap 16px base; wide layout width capped at 464px, column gap 34px, row gap 47px. Each tile is aspect-ratio 215/81 on neutral 01; tiles holding a name centre it in headline small; tiles holding a mark contain it at 62 percent width and 52 percent height. Every tile is a fictional supporter name in plain text — invent eight plausible studio and fund names, never real ones. Tiles reveal with a stagger: 1200ms opacity and translate, delay computed from row times 170ms plus column times 60ms, starting 12px low and transparent.

The end-dot: a 5.33px ink circle that scales from 0.75 to 1 and fades in over 230ms (opacity on the neutral curve, scale on the editorial curve) when revealed, and fades out over 400ms on the exit curve when hidden. It sits beside the supporter labels, offset 10px from the label text in the wide layout.

Footer: margin-top 283px, padding 0 gutter 64px, two-column grid gap 40px. Left column is a large line-drawn flower: an SVG of fine ribs radiating from an origin dot, 1px non-scaling strokes, height the smaller of 66vw and 949px. Right panel is the same height, grid rows 45 percent, auto, 1fr: a wordmark at the top (the brand name set large in the sans, drawn or typeset, full width), a links grid in the middle (two columns, two rows, column flow, gap 16px by 20px, secondary links), and a legal row at the bottom, space-between, neutral 08, with invented legal text and links that underline on hover. Footer items reveal staggered: delay is the item index times 55ms, capped at 240ms, over the information-in transition; hidden state is opacity 0, translated 10px down, exiting over 400ms on the exit curve. A finale variant pins the footer fixed inset 0, visibility hidden until live, panel positioned from 56 percent left to 9.5 percent right — implement it as the end-of-scroll state where the flower completes its drawing over the page.

## §7 Canvas and diagram behaviour

- Convergence canvas: draw with the 2D context, device-pixel-ratio aware, resizing with the scene. Lines are 1px, ink at low alpha, curved toward a convergence point that drifts with scroll progress through the journey and eases toward the pointer. Pointer gaze timings from the token layer: dwell 800ms before the field responds to a resting pointer, line dwell 400ms, develop 1700ms for lines to fully form, release 2550ms to relax after the pointer leaves, idle 1200ms before fading to the resting state, resting opacity factor 0.55 for the field and 0.7 for lines, firm core at 45 percent. These gaze values are CSS token evidence (source CSS); the frame-by-frame drawing itself was not captured, so implement it as a smooth interpolation toward those timings and label it as such in code.
- Network diagrams (history chain, vision hub, cycle): SVG hairlines with port dots at card edges. Ports pulse continuously: a custom property oscillates between 0.9076 and 1 over 2400ms linear, repeating, with the peak at 7 percent of the cycle and a secondary value 0.9131 at 30 percent, driving fill-opacity. Rendered capture recorded this on 150 port elements at once; keep the pulse subtle and synchronised, and stop it under reduced motion.
- Status dots pulse over 2700ms, repeating: opacity 0.45 and scale 0.9375 at the ends, opacity 1 and scale 1.0625 at the midpoint. The stylesheet declares the signal curve cubic-bezier(0.45, 0, 0.55, 1) for this animation; rendered capture reported the timing as linear, which is how the browser exposes keyframed custom timing — implement the declared curve and note the discrepancy in a comment.
- Reveal system: story elements carry a reveal attribute; hidden state opacity 0, translate 0 12px, exit transition 240ms on the exit curve in the story context (400ms in the footer context). Revealed state uses the information-in transition: opacity and translate over 480ms, opacity on the neutral curve, translate on the enter curve, with a per-element delay token defaulting to 0s. Outline-reveal children start 8px low. Card outlines draw themselves: children fade and rise over 1000ms once the outline completes. A scripted scale-in exists for diagram nodes: scale 0 to 1 over 520ms, delay 110ms times the Euclidean distance from a grid origin, editorial easing, fill backwards (source JS).
- Smooth scrolling: a lenis-style inertial scroll is present in the bundle evidence (source JS). Implement gentle smoothing that never traps the visitor, disables itself under reduced motion, and leaves anchor jumps and keyboard scrolling intact.

## §8A Motion Table

Source labels: CDP means measured in rendered-motion capture; CSS means declared in the stylesheet but not triggered during capture; JS means a literal found in the script bundle. Trust order is CDP over CSS over JS. Every row states trigger, element, from-to, duration and delay in milliseconds, easing, scroll behaviour, library plus free alternative, and the reduced-motion fallback.

| # | Source | Trigger | Element and from-to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion |
|---|--------|---------|---------------------|----------------------------|--------|------------------|----------------------------|----------------|
| 1 | CDP | Page load, after hero settles | Nav row, opacity 0 to 1 | 1000ms, delay 1150ms | cubic-bezier(0.5, 0, 0.5, 1) | Fixed inside sticky scene, no scroll link | Web Animations API; free alternative: CSS animation with fill backwards | Visible immediately, no fade |
| 2 | CDP | Page load | Hero statement, opacity 0 to 1 and translateY rise to 0 | 1000ms, delay 1400ms | Opacity cubic-bezier(0.5, 0, 0.5, 1); transform cubic-bezier(0, 0, 0.2, 1) | Inside sticky scene | Web Animations API; free alternative: two CSS animations | Final state at once |
| 3 | CDP | Page load | Explore link, opacity 0 to 1 and translateY rise to 0, pointer-events enabled at end | 1000ms, delay 1550ms | Opacity cubic-bezier(0.5, 0, 0.5, 1); transform cubic-bezier(0, 0, 0.2, 1) | Inside sticky scene; click scrolls to story | Web Animations API; free alternative: CSS animation | Visible and clickable at once |
| 4 | CDP | Scroll through journey, continuous | Canvas field develops, lines converge and dotted falloff shifts | Scrubbed across 310svh; gaze develop 1700ms, release 2550ms (CSS tokens) | Interpolated, no single curve | Directly scrubbed by scroll progress; pointer gaze eases with 800ms dwell, 1200ms idle | Canvas 2D by hand; free alternative: SVG paths with stroke-dashoffset scrub | One static frame, no pointer response |
| 5 | CDP | Always, in diagrams | Network port dots, fill-opacity factor 0.9076 to 1 to 0.9131 to 0.9076 | 2400ms, repeating, no delay | Linear | None; runs in view and out | CSS keyframes on a custom property; free alternative: opacity keyframes | Static at full opacity |
| 6 | CDP | Always, on status indicators | Status dot, opacity 0.45 to 1 to 0.45, scale 0.9375 to 1.0625 to 0.9375 | 2700ms, repeating | Declared cubic-bezier(0.45, 0, 0.55, 1); capture reported linear | None | CSS keyframes; free alternative: WAAPI loop | Static dot, full opacity |
| 7 | CDP | Hover or focus on secondary link | Dot under link, opacity 0 to 1, top 1.2em to 1.2em plus 3px | 150ms | cubic-bezier(0, 0, 0.2, 1) | None | CSS transition; no library needed | Instant state change |
| 8 | CSS | Hover or focus on primary link | Underline bar full width 2px to 4px centred dot, radius 0 to 2px | 220ms | cubic-bezier(0, 0, 0.2, 1) | None | CSS transition on pseudo-element | Instant |
| 9 | CSS | Active press, primary link | Dot 4px to 6px, radius 2px to 3px, top to baseline | 100ms | cubic-bezier(0, 0, 0.2, 1) | None | CSS transition | Instant |
| 10 | CSS | Active press, secondary link | Dot 4px to 6px, top 1.2em plus 3px to 1.2em plus 1px | 60ms | cubic-bezier(0, 0, 0.2, 1) | None | CSS transition | Instant |
| 11 | CSS | Hover on primary pill | Ground surface to ink, text ink to surface, border neutral 08 to ink; arrows cross-fade | 250ms colours, 150ms padding and gap | cubic-bezier(0, 0, 0.2, 1) | None | CSS transition | Instant invert |
| 12 | CSS | Hover on secondary pill | Backing pill 51px tall radius 12px to 125px circle radius 100px | 250ms | cubic-bezier(0, 0, 0.2, 1) | None | CSS transition on pseudo-element | Instant circle |
| 13 | CSS | Story element enters viewport | Reveal block, opacity 0 to 1, translateY 12px to 0 | 480ms, per-element delay token default 0ms | Opacity cubic-bezier(0.5, 0, 0.5, 1); translate cubic-bezier(0, 0, 0.2, 1) | IntersectionObserver threshold, once | CSS transition plus observer; free alternative: scroll-driven animations where supported | Already revealed |
| 14 | CDP | Story element leaves or resets | Reveal block, opacity 1 to 0, translateY 0 to 12px | 240ms in story, 400ms in footer | cubic-bezier(0.4, 0, 1, 1) | Observer exit | CSS transition | No exit motion |
| 15 | CSS | Outline card finishes drawing | Card children, opacity 0 to 1, translateY 12px to 0 | 1000ms | Opacity cubic-bezier(0.5, 0, 0.5, 1); translate cubic-bezier(0, 0, 0.2, 1) | Observer, once | CSS transition | Children visible |
| 16 | CSS | Supporter grid enters viewport | Logo tiles, opacity 0 to 1, translateY 12px to 0 | 1200ms, delay row times 170ms plus column times 60ms | Opacity cubic-bezier(0.5, 0, 0.5, 1); translate cubic-bezier(0, 0, 0.2, 1) | Observer, once | CSS transition with custom-property delay | Tiles visible |
| 17 | CSS | Supporter label enters viewport | End-dot, opacity 0 to 1, scale 0.75 to 1 | 230ms in, 400ms out | In: opacity cubic-bezier(0.5, 0, 0.5, 1), scale cubic-bezier(0.22, 1, 0.36, 1); out cubic-bezier(0.4, 0, 1, 1) | Observer | CSS transition | Dot shown static |
| 18 | CDP | Footer enters viewport | Footer items, opacity 0 to 1, translateY 10px to 0 | 480ms, delay item index times 55ms capped at 240ms | Opacity cubic-bezier(0.5, 0, 0.5, 1); translate cubic-bezier(0, 0, 0.2, 1) | Observer, once | CSS transition | Items visible |
| 19 | CSS | Index row header clicked | Row panel, grid-template-rows 0fr to 1fr | 450ms | cubic-bezier(0.4, 0, 0.2, 1) | None; page reflows below | CSS grid transition; free alternative: WAAPI height animation | Panel opens instantly |
| 20 | JS | Diagram node appears | Node scale 0 to 1, fill backwards | 520ms, delay 110ms times grid distance from origin | Editorial cubic-bezier(0.22, 1, 0.36, 1) | Triggered by diagram reveal | WAAPI; free alternative: CSS animation with per-node delay | Nodes at scale 1 |
| 21 | CSS | Call-to-action inside story revealed | Pill reveal plus hover colours combined | Reveal 480ms; colours 250ms; padding and gap 150ms | Enter cubic-bezier(0, 0, 0.2, 1) | Observer, once | CSS transitions | Visible, instant hover |
| 22 | JS | Wheel and touch scroll | Inertial smooth scrolling of the whole page | Continuous, lerp-based | Exponential ease-out | The scroll itself; journey progress reads smoothed position | Lenis-style library; free alternative: native scroll with CSS scroll-behavior smooth for anchors only | Native scrolling, no smoothing |

Token reference for implementers: entrance 1000ms, exit 400ms, fast 120ms, normal 200ms, instant 100ms, slow 800ms, hero 1700ms, information duration 480ms (twice the 240ms exit token), staggers 55ms, 80ms, 120ms, 170ms. Easing library: neutral cubic-bezier(0.5, 0, 0.5, 1), enter cubic-bezier(0, 0, 0.2, 1), standard cubic-bezier(0.4, 0, 0.2, 1), exit cubic-bezier(0.4, 0, 1, 1), feature-reveal cubic-bezier(0.16, 1, 0.3, 1), expressive cubic-bezier(0.2, 0, 0, 1), editorial cubic-bezier(0.22, 1, 0.36, 1), line-draw cubic-bezier(0.3, 0.3, 0.65, 1), node cubic-bezier(0.25, 0.8, 0.3, 1), node-exit cubic-bezier(0.7, 0, 0.75, 0.2), signal cubic-bezier(0.45, 0, 0.55, 1).

## Responsive

Breakpoints measured in the stylesheet: max-width 1023px and min-width 1024px split compact and wide; max-width 760px is the phone layout; 761px to 919px and 761px to 1023px are tablet bands; max-width 360px and 240px are last-resort guards. Hover styles only apply under a hover-capable pointer query.

- Wide, 1024px and up: two-column beats, spine at 50 percent, fluid inline padding 32px to 64px, page max as tokenised, supporter block two columns capped at 1312px, footer panel finale positioning available, hero intro and statement at headline medium 32px, nav visible.
- Compact, up to 1023px: single column beats, spine at 16px, story column offset 40px, beat gap 160px, story top padding 112px, copy 20px serif. Journey height drops to 100svh so the hero is one screen and the story follows without the long scrub; the canvas still renders behind the hero.
- Phone, up to 760px: hero top bar becomes a block at top 12px; nav hidden entirely; intro and statement max-width 345px at weight 500, size clamped 20px to 24px at 5.4vw, line-height 1.15; bottom block sits at max(16px, 100svh minus 689px) so the statement rides above the fold line on tall phones; Explore becomes inline within the statement at inherited size with a 1px underline. Story: spine x clamped 16px to 24px at 4.3vw, column offset spine plus 20px to 32px, beat gap clamped 104px to 160px, internal gap 36px to 56px, padding 180px top, 104px bottom; kicker 13px mono line-height 1.5; copy clamped 18px to 21px serif line-height 1.45 max 36ch; statement clamped 23px to 32px sans max 22ch; engine graphic bleeds full width beyond the column; footer becomes a column — wordmark, links, flower, legal — flower height the smaller of viewport width minus gutters and 560px, links 16px with 8px vertical padding.
- Rendered capture at 390px wide: no horizontal overflow, hero headline computed at about 21px, document height about 2616px before the story expands. At 1920px the hero headline computed at 32px and the journey measured 3100px tall at a 1000px viewport, matching 310svh.
- Dark scheme follows the operating system token swap at every width; there is no manual theme toggle.

## What does not exist

- No hero image, hero video, logo lockup, or call-to-action button above the fold; the Explore text link is the only hero action.
- No top navigation bar with background, no sticky header, no menu button, no dropdowns. The three nav links live only inside the hero scene.
- No pricing, no product grid, no testimonials, no client logo wall beyond the two supporter placeholder grids, no newsletter form, no search, no cookie banner in the captured page, no chat widget, no social icons.
- No colour photography and no saturated colour anywhere except the two status accents; if a section looks colourful, it is wrong.
- No cards with drop shadows; separation comes from hairlines, tinted grounds, and space.
- No second page is in scope; point Notes, Join us, and Contact at anchors or placeholder routes. No spinner or skeleton: hero delays are choreography, and content must not wait on the canvas.

## Build

Build one static page with semantic landmarks. Suggested stack: plain HTML, CSS custom properties for every token in section 1, vanilla JavaScript for canvas, reveal observer, accordion, and smooth scroll. A framework is acceptable if measured values survive; pre-render story text so it exists without JavaScript.

Implementation order:

1. Token layer first: colours for both schemes, type, spacing, radii, motion durations, staggers, and easings as custom properties with the exact values above.
2. Hero scene and journey: sticky positioning, absolute hero blocks, entrance animations with fill backwards so nothing flashes, Explore pointer-events gated until its entrance completes.
3. Canvas: convergence field with scroll progress input and pointer gaze using the token timings; cap pixel ratio at 2; pause when the scene is off-screen; static frame under reduced motion.
4. Story spine SVG and beats: generate the spine path from measured beat anchor positions on resize, place nodes, wire the fixed tip to scroll progress.
5. Diagram cards, engine cards, index panel, supporter grids, footer flower SVG.
6. Reveal system with one IntersectionObserver, per-element delay tokens, and the reduced-motion override that forces final states.
7. Link and pill species with pseudo-element choreography and data-state mirroring for touch.
8. Responsive passes at 1024px, 760px, and 390px, then the dark scheme check.

Accessibility: visible focus outlines, accordion headers as real buttons with expanded state, status never by colour alone, canvas aria-hidden, full keyboard reachability.

## Verify

- Measure the hero entrance with the browser animation inspector: nav 1000ms at 1150ms delay, statement 1000ms at 1400ms, Explore 1000ms at 1550ms, two easings on statement and link.
- Scroll the full journey slowly and confirm the canvas develops without jank, the story appears after the journey, and the spine tip tracks progress with its 180px tail.
- Hover every link species and confirm the dot and bar choreography, including footer dot offsets and the 60ms and 100ms active states.
- Open and close each index row; panel motion is 450ms on the standard curve with no content jump.
- Confirm port pulses run at 2400ms linear and status dots at 2700ms, and that both stop under reduced motion along with every reveal and the canvas animation.
- Check 1920px, 1440px, 1024px, 768px, and 390px widths for overflow; at 390px the nav is hidden, hero type is about 21px, and nothing scrolls sideways.
- Toggle the operating system dark scheme and confirm the token inversion with the brightened green accent.
- Search the finished page text for currency symbols, phone patterns, and any non-fictional name; there must be none. Confirm the contact email uses the example domain and is not sentence-final.
- Disable JavaScript and confirm the hero sentence and all five beats remain readable.
