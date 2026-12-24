---
title: Bramble and the Endless Canopy
sourceUrl: https://play.garance.com
siteType: Music, Film & Entertainment
author: tole
tags: game, forest, arcade, interactive, leaderboard
---

# Bramble and the Endless Canopy

## Role

You are a senior front-end engineer and game-feel designer building a single-page browser game for a fictional woodland arcade title, "Bramble and the Endless Canopy". Bramble is an invented red squirrel who climbs forever through a stylised forest, gathering dewberries, snapping twigs, dodging beetles, and planting magical trees that grant lasting powers. Every name, character, tree, reward, score, and sentence in this specification is invented for the build; do not substitute any real game, brand, mascot, or slogan.

## Goal

Recreate the feeling of a polished, full-viewport, illustrated endless-climber game that lives entirely on one screen: a leafy preloader with a percentage counter, a centred game logo and tagline, a big springy play button, a slide-in menu holding achievements and tree cards, a heads-up display with berry count, height meter and personal best, bonus buttons with tooltips, pop-up notifications from the mascot, an end-of-run score panel, and a leaderboard with name entry. The page is not a scrolling document; it is a stage. Everything pops, squashes, and settles with overshoot easing, leaves sway in slow wind loops, and the forest itself is layered illustrated scenery behind the interface.

## Rules

- Build one self-contained page (semantic HTML, one style block, one script block) unless the host framework dictates otherwise; no external images, fonts, or libraries are required. The climbing scene may be drawn with layered CSS shapes, inline SVG, or a canvas — your choice — but the interface layers above it must match this specification.
- All artwork is labelled placeholder boxes or simple inline SVG silhouettes: a bordered rectangle with a centred caption such as "Placeholder — squirrel mascot, mid-leap". Never hotlink stock art or game sprites.
- Links use fictional destinations on the `.example` domain (for example `https://bramble-canopy.example/help`) and email uses `hello@bramble-canopy.example`. Never use a real domain.
- Do not add any cookie banner, consent dialog, newsletter popup, chat widget, or age gate. None of those exist in this design.
- Motion timings in §8A are measured values; reproduce them as written. Anything marked "not recorded" must be implemented with a tasteful default and must not be presented as measured.
- Keep the palette to the seven measured colours in §1. Tints must be opacity variants of those colours, not new hues.
- Type is described by character only. Use a rounded, friendly display sans stack; do not embed proprietary font files.
- Accessibility: visible focus rings in the tangerine accent, `prefers-reduced-motion` disables leaf sway, floating plants, and squash-and-stretch entrances (panels simply appear), all controls are real buttons, the menu and leaderboard close with Escape, and the game is fully playable with the left and right arrow keys as well as pointer taps.

# Replica Specification

## §1 Palette and type

Measured palette (seven colours, used exactly):

- Dew cream: `#FBFFDC` — the dominant light colour: panel fills, card faces, light text on dark teal, button faces.
- Canopy teal: `#006468` — the primary forest colour: deep background washes, headings on cream, tree-card borders.
- Tangerine: `#F47F46` — the play accent: primary buttons, berry highlights, active states, focus rings.
- Rust: `#B5441A` — the darker partner of the tangerine: button shadows, pressed states, warning text.
- Midnight pine: `#032530` — the darkest ink: body text on cream, night-sky gradient stop, outlines.
- Mint glow: `#81E4B6` — magical highlights: power icons, success flashes, selected tree glow.
- Leaf green: `#93D244` — fresh foliage accents: progress fills, unlocked achievement ticks, leaf motifs.

Derived usage: hairlines and soft shadows are midnight pine at 10–25% opacity; muted text is midnight pine at 60% opacity on cream and dew cream at 70% opacity on teal; the sky is a vertical wash from canopy teal to midnight pine. No other hex values may appear.

Type character:

- Display: a chunky, rounded, slightly condensed sans with soft corners, weight 600–800, tight line-height around 1.0, sentence case for the logo lockup and short uppercase bursts for score labels. Headlines feel hand-painted and friendly, never corporate.
- Body and UI: the same rounded family at 14–20px, line-height 1.4, used for card descriptions, achievement rows, and tooltips. Interface text scales as one unit with the stage (a single UI scale factor), so the whole HUD grows and shrinks together rather than reflowing.
- Numbers: tabular-feeling, extra-bold, oversized for the berry counter, height meter, and final score; the preloader percentage is the largest numeral on the stage.

## §2 Stage and preloader

The experience opens on a full-viewport stage with no page scroll. While assets load, a preloader covers everything: a deep teal-to-midnight wash, oversized illustrated plants anchored to the four corners (placeholder boxes with leaf silhouettes), seven small floating plant sprigs drifting at different depths with soft drop shadows beneath them, the game logo centred, and a large percentage counter beneath it inside a pill-shaped track. A wavy clip path sweeps across the preloader as it leaves, revealing the title screen beneath; the counter itself is a bold cream numeral with a percent sign. If loading stalls, the counter simply holds — there is no spinner ring and no error copy on this layer.

## §3 Title screen

Once loaded, the title screen shows the layered forest: distant canopy silhouettes, mid-ground trunks and branches, foreground leaves framing the corners, and drifting light motes. Centred is the logo lockup — "Bramble and the Endless Canopy" stacked over three lines with a leaf dotting the letterforms — above the tagline "A harvest that bears fruit." Below sits one oversized pill-shaped play button in tangerine with a cream label "Play", a thick rust drop shadow giving it a physical, pushable depth, and a small berry icon. A personal-best chip ("Personal best — 412 m") floats near the top, a berry-balance pill with a berry icon and count sits in a top corner, and a round menu button (three lines) sits in the opposite corner. A small legal link, "Legal notice", rests quietly at the bottom edge in muted cream. On wide screens a "Play on mobile" card with a QR placeholder box may appear at the side, inviting the player to continue on a phone.

## §4 Menu, achievements, and tree cards

The round menu button opens a full-height panel that slides and settles over the forest with the same overshoot easing as every other element. The panel has two regions. First, an achievements list: rows of small medallion icons with invented goals such as "Plant a tree", "Stun 10 beetles in one run", "Reach 300 metres in one run", "Gather 250 dewberries", and "Snap 20 twigs in one run", each row showing progress as a leaf-green fill bar and a tick when complete. Second, a grid of tree cards. Each card is a cream, rounded rectangle with a coloured header band, a tree illustration placeholder, a name, and a one-line power description. Trees come in cautious and daring pairs, for example:

- Misthazel the Cautious — "Earn 100 dewberries when you pass 100 metres."
- Misthazel the Daring — "Earn 400 dewberries when you pass 250 metres."
- Emberoak the Cautious — "Earn 5 dewberries for every beetle you stun."
- Emberoak the Daring — "Earn 1 to 10 dewberries for every beetle you stun."
- Orchard Apple the Cautious — "Earn 2 dewberries for every twig you snap."
- Sunalmond the Cautious — "Nearby dewberries drift toward you as you pass."
- Blossom Cherry the Daring — "Earn 50 extra dewberries for every 50 gathered."
- Tidepalm the Daring — "Survive one beetle touch per run."

Locked cards are desaturated with a small padlock chip and the cost in dewberries; unlocked cards glow mint at the edge. A close button returns to the title screen. Menu navigation links ("Open menu" / "Close menu" for assistive technology) are real buttons with clear labels.

## §5 Gameplay HUD and controls

During a run the interface shrinks to a heads-up display over the climbing scene. Top corner: the berry pill, its count ticking up as dewberries are gathered, with a small "+1" floater rising from the pill on each pickup. Opposite corner: a vertical height meter — a slim track with a leaf marker and the current height in metres, which transforms into the final-score readout at the end of the run. A personal-best flag sits on the meter track so the player can see the moment they pass their record. Controls are taught once, in a fading hint at the start of the first run: "Use the arrow keys" on keyboard devices, "Tap the left or right side of the screen" on touch devices. Steering moves Bramble between branches; snapping a twig, stunning a beetle, and gathering a berry each have their own small squash, flash, or burst feedback. Hitting a beetle or falling ends the run unless a protective power intervenes.

## §6 Bonuses and push buttons

A row of bonus buttons is available before and during runs, each a chunky circular push button with a cream face, coloured rim, deep offset shadow, and an icon: a magnet that attracts dewberries from a distance, a heart that grants one extra chance after a beetle touch, a multiplier that doubles dewberries on the next run, a rocket that skips the first 100 metres, a parachute that saves one fall per run, and a bow that neutralises a beetle for a few seconds. Hovering (or focusing) a bonus lifts its face and reveals a tooltip card above it with the bonus name, its one-line effect, and its price in dewberries. Pressing pushes the face down into its shadow. Owned bonuses show a count badge; unaffordable ones are muted but still readable. A seasonal banner may appear above the row — for example "Winter festival! All bonuses half price" — in mint with midnight text.

## §7 Mascot notifications

Bramble himself delivers news. A notification slides up from the bottom corner: the squirrel placeholder portrait pops in with a squash-and-stretch entrance (rising, stretching tall, settling with a slight rotation wobble), a speech bubble scales in beside him, and an action chip — "Claim" or "Nice!" — bounces in last. Notifications announce unlocked achievements, completed tree powers, and berry windfalls ("100 extra dewberries!"). They leave in reverse order, bubble first, mascot last, and never block the play button. Only one notification shows at a time; further events queue behind it.

## §8 End of run, score, and leaderboard

When a run ends, the height meter expands into a final-score panel: "Your score" in small uppercase, the height as a huge numeral, dewberries gathered, beetles stunned, and twigs snapped as three stat chips, and two buttons — "Play again" (tangerine) and "Menu" (cream). If the score qualifies for the leaderboard, the panel celebrates first ("Well done! You have entered the leaderboard") and asks for a name in a single rounded input with inline validation ("Required field", "Invalid entry"); if it falls short, the tone stays kind ("So close! Try once more to reach the leaderboard"). The leaderboard itself is a cream panel with a teal header, ranked rows (position medallion, invented player names such as "Fern", "Moss", "Juniper", height, and berry count), the player's own row highlighted in mint, and a close button. A connection problem shows a small error card — "Connection problem detected" with a retry button — rather than breaking the stage. A rotate-device hint (an animated phone outline turning upright) appears on narrow landscape screens.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals. Anything not observed is "not recorded" and must not be presented as measured.

| Element / trigger | Effect | Duration | Easing |
|---|---|---|---|
| Push buttons, cards, chips (state change) | transform pop with overshoot | 450–500 ms | cubic-bezier(.19,1.51,.29,.99) |
| Small UI elements (state change) | transform pop with overshoot | 330 ms | cubic-bezier(.19,1.51,.29,.99) |
| Panels and views (enter/leave) | transform slide and settle | 800 ms | cubic-bezier(.55,0,.1,1) |
| Panels and views (secondary) | transform slide | 250–400 ms | cubic-bezier(.55,0,.1,1) |
| Fades (overlays, hints) | opacity | 1250 ms | ease-in-out |
| Fades (small) | opacity | 120–300 ms | cubic-bezier(.645,.045,.355,1) / ease-out |
| Icon fills (hover/active) | fill colour | 200 ms | cubic-bezier(.645,.045,.355,1) |
| Menu and view entrances | transform with long settle | 600 ms | cubic-bezier(.19,1,.22,1) |
| Stroke drawing (icons, meter) | stroke-dashoffset | 500 ms | cubic-bezier(.19,1,.22,1) |
| Mascot notification entrance | rise, squash, stretch, rotation wobble | not recorded | not recorded |
| Mascot notification exit | reverse squash and drop | not recorded | not recorded |
| Speech bubble and action chip | scale-in sequence | not recorded | not recorded |
| Leaf sway, three leaf groups | gentle rotation in wind | 7000 ms / 10000 ms / 10000 ms (3000 ms delay) | not recorded |
| Floating plants (preloader) | slow bob, drift, and rotation, with matching shadows | 3000 ms, infinite | ease (per keyframe) |
| Star sparkle | rotate and scale | 10000 ms, infinite, linear | linear |
| Corner plants (preloader) | slow wave sway, alternating | 3000 ms / 4500 ms / 5000 ms, infinite alternate | ease (per keyframe) |
| Preloader exit | wavy clip-path sweep away | 1200 ms, forwards | cubic-bezier(.645,.045,.355,1) |
| Floating scene element | gentle bob | 3000 ms, infinite | ease (per keyframe) |
| Score bounce | vertical bounce with text echo | 1000 ms | cubic-bezier(.55,0,.1,1) |
| Line reveal (decorative strokes) | draw-in | 750 ms | cubic-bezier(.4,0,.2,1) |
| Rotating badge / dial | continuous rotation | 1000 ms and 15000 ms variants, infinite | ease-in-out |
| View leave (full-screen) | fade and slide out | 1200 ms, forwards | cubic-bezier(.645,.045,.355,1) |
| Loading spinner (QR card) | rotation | 400 ms, infinite | linear |
| Rotate-device hint | phone outline rotation | not recorded | not recorded |
| Berry pickup floater, beetle stun, twig snap | in-scene feedback | not recorded | not recorded |

The house easing is the overshoot curve cubic-bezier(.19,1.51,.29,.99): elements arrive slightly too big and settle back, which is what makes every button and card feel squashy and alive. Panel movement uses the smoother cubic-bezier(.55,0,.1,1). Ambient loops (leaf sway, floating plants, sparkle) are slow and never compete with gameplay.

## Responsive

The stage is designed to scale as one unit: a single UI scale factor shrinks or grows the HUD, cards, and type together, with layout breakpoints at roughly 1600 px, 1200 px, 768 px, 640 px, and 450 px adjusting corner anchoring, card grid columns, and panel width. At phone widths (around 390 px) the menu and leaderboard become near-full-screen sheets, the bonus row wraps to two rows, the QR card disappears, and steering switches to left/right screen taps. Hover-only tooltips become tap-to-reveal on coarse pointers; hover styles are gated behind hover-capable media queries so touch devices never get stuck states. A rotate-device hint covers narrow landscape viewports. Exact per-breakpoint values beyond this behaviour are not recorded. Capture honesty: the desktop pass remained on the preloader layer for its whole window, so desktop title-screen behaviour above is specified from the measured stylesheet rather than rendered desktop interaction; the mobile pass did reach the menu button.

## What does not exist

- No scrolling page, article, blog, or marketing sections below the fold — the stage is the whole site.
- No cookie or consent banner, newsletter popup, chat widget, or age gate.
- No account system, password field, or checkout; the only text input is the leaderboard name.
- No real-money prices; every cost is in dewberries.
- No video, audio toggle, or social feed embeds.
- No footer sitemap; only the single quiet legal link.

## Build

1. Create the stage: full-viewport, overflow hidden, teal-to-midnight sky wash, layered forest silhouettes (placeholder boxes or inline SVG), corner foliage framing, and drifting light motes.
2. Add the preloader layer with corner plants, seven floating sprigs, logo, and percentage counter; wire it to real asset loading or a short simulated progress, then sweep it away with the wavy clip.
3. Build the title screen: logo lockup, tagline, oversized push-style play button, personal-best chip, berry pill, round menu button, legal link, and the optional mobile QR card.
4. Build the menu sheet with achievements list and tree-card grid, including locked and unlocked states.
5. Implement the run: branch-climbing scene, arrow-key and tap steering, berry/twig/beetle interactions, HUD berry pill, height meter with personal-best flag, and the one-time controls hint.
6. Add bonus push buttons with tooltips, prices, count badges, and the seasonal banner slot.
7. Add the mascot notification system with queued squash-and-stretch entrances and exits.
8. Add the end-of-run score panel, name entry with validation, leaderboard panel, connection-error card, and rotate-device hint.
9. Apply the §8A motion values, the overshoot house easing, ambient leaf and float loops, focus rings, Escape-to-close, and the reduced-motion fallbacks.

## Verify

- The stage never scrolls at 1440×900 or 390×844, and the HUD scales as one unit between them.
- Preloader percentage reaches 100 and the wave sweep reveals the title screen exactly once.
- Play, menu, bonus, and close buttons all pop with the 450–500 ms overshoot easing and show a pressed depth change.
- A full run is playable with arrow keys alone and with left/right taps alone; berry count, height meter, and personal-best flag update live.
- Menu achievements and tree cards render locked and unlocked states correctly; Escape closes menu and leaderboard.
- Notifications queue one at a time and never cover the play button.
- End-of-run panel shows score, three stat chips, and the correct leaderboard message for qualifying and non-qualifying scores; empty name entry shows the required-field message.
- No cookie banner or popup of any kind appears; no real brand, domain, or artwork is referenced; all links use the `.example` domain.
- With `prefers-reduced-motion`, ambient loops stop and panels appear without squash or slide.
