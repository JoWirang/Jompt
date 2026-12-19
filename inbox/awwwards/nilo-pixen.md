---
title: Nilo Pixen
sourceUrl: https://jld2nd.dev
siteType: Portfolio
author: tole
tags: pixel, portfolio, retro, game, black
---

# Nilo Pixen

## Role

You are a front-end developer building a single-page portfolio for Nilo Pixen, a fictional designer and developer who works in chunky pixels: a black page with a fixed pixel wordmark at the top, small pixel icons docked at the bottom left, a vertical row of dots at the right edge, a hero pairing a large pixel portrait and a typing speech bubble with a huge white headline and two mode options, then a long scroll of single-screen pixel scenes — pixels, ideas, brain, a red helix, emotion, beauty, hands, draggable windows, a falling-blocks game, and a world map contact finale — plus a second projects view with a sidebar, a claw machine control, and fifteen project rows. Add nothing that is not specified.

## Goal

One self-contained page that feels like a tiny retro operating system crossed with a poster: everything is built from visible square cells on a black ground, lime-yellow marks the interactive chrome, white carries the headlines, and one large red helix supplies the single warm shock of colour. The visitor is greeted by the portrait, chooses a mode, scrolls through short pixel statements in system-style dialog boxes, plays at the falling-blocks panel, and ends at a slowly drifting world map with a blinking email arrow. The projects view swaps the theatre for a tidy grid table. All imagery is labelled placeholder boxes made of coloured cells; load nothing external.

## Rules

- Use only the fictional person, projects, years, and copy written in this prompt.
- Keep the ground black from top to bottom; colour arrives through lime chrome, white type, the red helix, and the coloured cells of the portrait and scene placeholders.
- Motion must follow the measured values in the motion table. Where a duration is marked not recorded, keep that element still or use a plain state change with no invented timing.
- Respect reduced-motion preferences: when reduced motion is requested, show every scene, bubble, and map in its settled state with no looping movement, no typing, and no blinking.
- All links point to in-page anchors or to addresses ending in .example. The one contact address is hello@nilo-pixen.example.
- Placeholder boxes carry a short label naming what belongs there, for example "Placeholder: pixel portrait" or "Placeholder: world map strip".
- The game panel, claw machine, and contact dialog are visual shells; they play no real game, award no prize, and send no data anywhere.

# Replica Specification

## §1 Palette and type

Measured colours, used exactly for the ground, chrome, and helix:

- Pure black `#000`: the page ground behind every scene.
- Soft ink black `#121212`: raised panels, dialog boxes, and window bodies sitting on the ground.
- White `#fff`: headlines, body text, and the speech bubble fill.
- Acid lime-yellow `#ceff00`: the pixel wordmark, mode labels, dock icons, selection arrows, and the projects call-to-action button.
- Signal red `#ee3b3e`: the large pixel helix and small alert accents.
- Dark panel grey `#212121`: hairlines, inactive dots, and secondary panel edges.

Around those, describe the rest in words: the portrait placeholder is a mosaic of warm skin tones, deep plum shadows, and near-black hair cells; scene placeholders use muted greys with one accent each; the world map strip is a field of pale dots on black. No other colour values are needed.

Typography by character only: the wordmark, mode labels, dock labels, and dialog titles use a blocky pixel face with hard square corners, set small and uppercase with tight spacing. Headlines use a large heavy clean grotesque in white, tight leading, sentence case, scaled fluidly so the hero line dominates the right half of the screen. Body copy and project rows use a small plain grotesque. Corners are square everywhere; a small radius of about four pixels appears only on a few panels and buttons. Pixel edges stay crisp — never blur, round, or anti-alias the cell artwork into softness.

## Fixed chrome

Three pieces of chrome stay fixed over the black ground for the whole scroll. At the top left, the pixel wordmark "NILO PIXEN" sits in acid lime, small against the darkness. At the bottom left, a dock of small pixel icons — a phone, a folder, a game pad, and a mail envelope, drawn as labelled placeholder glyphs — builds in piece by piece on load at the measured stagger, each icon snapping up through its clip mask. At the right edge, a vertical row of small dots marks the scenes, the active dot filled lime and the rest dark grey, with tiny pixel companions beside the row that scale in two hard steps when the active scene changes. The dock and the dot row fade and slide together in three hard steps when a scene takes over the screen, so the chrome briefly dims while the pixel dissolve runs. A small "Projects" label in pixel type sits with the chrome and switches to the projects view.

## Hero

The hero fills the first viewport. On the left, a large pixel portrait placeholder — a head and shoulders built from hundreds of square cells in warm skin tones and plum shadow, labelled "Placeholder: pixel portrait" — faces the visitor, and beside it a white speech bubble with a stepped pixel tail types out short greetings one character at a time, a block cursor blinking at the measured rate while greetings such as "Hello there", "Nice pixels, right?", and "Scroll slowly" replace one another in a loop. On the right, the headline reads "I build tiny worlds out of squares." in huge white type, with a short supporting line beneath: "Designer and developer for playful interfaces, retro games, and brands that refuse to be smooth." Below sit the two mode options as pixel-type rows with lime selection arrows: "Developer Mode" and "Creative Mode". Choosing a mode re-skins the accent details of the scenes that follow — orderly grids in one, wilder colour cells in the other — while the layout stays identical. Floating pixel bubbles drift up and down around the portrait at their own slow periods, and a small beating pixel heart pulses near the bubble. Before the hero settles, a black loading screen shows three pixel icons above two columns of loading boxes that step upward in sixty-pixel jumps, then the whole loader fades away at the measured timing.

## Pixels section

The first scene is almost empty: a sparse field of single lime and white cells scattered on black, gathering toward the centre, above one large white statement, "It all starts with the pixels." A small system-style dialog box in ink black with a pixel title bar reading "PIXELS.EXE" sits under the statement, its body copy reading "One square is nothing. Ten thousand squares are a face, a city, a game you cannot put down." The cells arrive through the pixel dissolve, each cell fading in quickly as the scene takes the screen.

## Ideas section

A cluster of overlapping system-style dialog boxes floats on the black ground, each with a pixel title bar, a close glyph, and one short statement: "Ideas arrive as pop-ups", "Most of them are spam", and "Keep the one that blinks". Small pixel icons — a light bulb, a folder, a warning triangle — sit inside the boxes as labelled placeholders. The boxes are arranged like a messy desktop, slightly rotated in feel but with square corners, and the heading above them reads "Ideas" in large white type.

## Brain section

A large pixel brain placeholder built from pink-grey cells fills the centre of the screen, labelled "Placeholder: pixel brain", with two dialog boxes pinned to its sides. The left box is titled "LEFT" and reads "Grids, systems, shipping dates." The right box is titled "RIGHT" and reads "Noise, colour, happy accidents." The heading reads "One brain, two modes", tying back to the hero choice, and small pixel sparks drift between the boxes.

## DNA section

The darkest scene carries the loudest colour: an enormous double helix built from red pixel cells twists down the centre of the screen, labelled "Placeholder: red pixel helix". Its cells breathe — each cell fades in and out on a slow three-second pulse, staggered in bands so a wave of light travels along the helix, and when the scene leaves, the cells fade out in the same staggered bands at the measured timing. The heading reads "It is in the code", and a single dialog box adds "Every project inherits the same squares. The trick is what they grow into."

## Emotion section

A row of large pixel faces as labelled placeholders — joy, anger, love, and sleep — sits above the heading "Feelings, at low resolution". A dialog box titled "EMOTION.EXE" reads "You do not need a million colours to make somebody feel something. Eight pixels can cry." The beating pixel heart from the hero returns here at larger scale, pulsing at the measured rate, and the faces swap their expressions in hard steps as the visitor scrolls through the scene; the exact swap timing is not recorded, so keep the expressions as plain state changes if the measured step timing does not apply.

## Beauty section

A pixel flower placeholder in soft pinks and lime stems opens petal by petal in stepped stages above the heading "Beauty is a grid that behaves". The supporting dialog reads "Retro is not a filter. It is a decision about how much detail a feeling needs." Floating bubbles return here, drifting at their slow individual periods, and the scene keeps more empty black space than any other, so the flower reads like a single lit window.

## Hands section

Two large pixel hands as labelled placeholders reach toward each other across the centre of the screen, fingertips nearly touching, one rendered in warm skin cells and the other in cool grey cells. The heading reads "Made by hand, placed by grid", and the dialog beneath adds "Every cell in this page was put somewhere on purpose. Even the empty ones." A small pixel cursor arrow hovers near the fingertips.

## Windows section

A desktop of overlapping pixel windows fills the screen, each window a labelled placeholder panel with a title bar, minimise and close glyphs, and a tiny scene inside: a mountain, a city skyline, a game screen, and a blank document. The windows can be dragged by their title bars and grow very slightly on hover at the measured timing. The heading reads "Windows within windows", and one small dialog in the corner reads "Drag me. Everything here is a toy until it ships."

## Falling-blocks game section

A tall playfield placeholder framed in lime holds a stack of coloured pixel blocks with one piece falling, labelled "Placeholder: falling-blocks playfield". Beside it sit a score readout in pixel type reading "SCORE 012340", a next-piece box, and a lime button labelled "Play the game". A small tip bubble appears above the playfield reading "Tip: leave one column open", and the score highlight pulses its outline at the measured rate. The heading reads "One more level". The panel is a visual shell: pressing play starts no real game, and the falling piece may loop as a plain stepped descent only where the measured timings apply.

## World and contact section

The finale is a wide world map strip built from pale dots on black, labelled "Placeholder: world map strip", drifting sideways in an endless slow slide at the measured period so continents pass like a ticker. Above it the heading reads "Find me anywhere the grid reaches", and below it a large pixel-type contact row shows a lime selection arrow blinking at the measured rate beside the address hello@nilo-pixen.example. Small pixel social icons sit in a row beneath, linking to .example addresses, and the ringing pixel phone from the dock appears once more beside the heading, buzzing with its ring waves at the measured timings. A contact dialog shell with name, email, and message fields can open from the address row, fading in at the measured timing with a spinning pixel loader on its send button; it sends nothing.

## Projects second view

Switching to projects replaces the theatre with a tidy grid table on the same black ground. A left sidebar carries the name "Nilo Pixen", pixel-type links labelled "Projects", "Game", and "Contact", and small social icons. Two controls sit at the top of the listing: a "Play claw machine" label with a small pixel claw placeholder whose prize and arms shift in hard steps when pressed, and a solid lime button labelled "Creative website" with black pixel type. Fifteen project rows run from 2016 to 2026, each row showing a year, a fictional project name, role labels, and a preview placeholder that fades in at the measured timing while gallery slots slide and fade at their measured timing. The fictional rows are: 2026 "Square Garden" — design, code; 2025 "Pocket Arcade" — game design; 2025 "Lime District" — brand, web; 2024 "Dialog City" — interface; 2024 "Helix Toys" — interactive; 2023 "Cursor Club" — web, motion; 2023 "Eight-Bit Bakery" — brand; 2022 "Window Farm" — installation; 2021 "Bubble Post" — social tool; 2021 "Grid Radio" — web audio shell; 2020 "Pixel Postman" — game; 2019 "Mono Market" — commerce; 2018 "Tiny OS" — experiment; 2017 "Block Poems" — generative; 2016 "First Squares" — portfolio. A sticky masthead condenses over the listing on scroll, changing its background and position at the measured timings.

## §8A Motion Table

Rendered timings take priority, then measured stylesheet values. Delays are part of the effect where listed. The pixel dissolve, the loader columns, and the dock stagger below were all observed in rendered form, which also attached real durations to the loader steps and the per-cell dissolve that earlier notes left unrecorded.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Load | Loading-box columns | Two columns of boxes step upward in 60 px jumps, two iterations, one column reversed | 1000 ms | linear |
| Load | Loading screen | Whole loader fades out in opacity | 500 ms | ease |
| Load | Dock icons | Each icon builds in through a clip mask, delays 900 ms, 1050 ms, 1200 ms, and 1350 ms across the dock | 400 ms | steps(4) |
| Auto | Speech bubble cursor | Block cursor blinks while greetings type | 1000 ms loop | steps(1) |
| Auto | Floating bubbles | Bubbles drift up and down about 10 px, each at its own period; observed periods 3680 ms and 4170 ms on desktop, 3760 ms and 4780 ms on mobile, with negative delays so they start mid-drift | 3680–4780 ms loop | ease-in-out |
| Auto | Beating pixel heart | Scales from 1 to 1.05 and back | 1000 ms loop | ease |
| Auto | World map strip | Map slides sideways and loops seamlessly | 100000 ms loop | linear |
| Auto | Contact email arrow | Lime selection arrow blinks | 1000 ms loop | steps(1) |
| Auto | Ringing phone | Phone buzzes with a stepped shake, four iterations | 300 ms | steps(1) |
| Auto | Phone ring waves | Inner wave pulses twice; outer wave pulses twice after a 150 ms delay | 600 ms | steps(3) |
| Scroll | Scene pixel cells | Each cell of the incoming scene fades its fill opacity in, thousands of cells across a dissolve | 150 ms | ease-out |
| Scroll | Portrait pupils | Pupil cells shift fill opacity as scenes change | 150 ms | ease-out |
| Scroll | Helix cells | Cells pulse fill opacity in staggered bands, delays 100 ms to 1200 ms | 3000 ms loop | ease-in-out |
| Scroll | Helix cells leaving | Cells fade out in the same staggered bands, delays 100 ms to 1200 ms | 1000 ms | ease-out |
| Scroll | Dock and dot row | Chrome fades and slides while a scene takes over | 200 ms | steps(3) |
| Scroll | Script-driven stepped pieces | Eleven stepped reveal pieces stagger in, delays 0 ms to 700 ms in 70 ms steps, desktop only | 200 ms | steps(4) |
| Hover / scroll | Dot row companions and dock icons | Icons scale or transform in two hard steps | 120 ms | steps(2) |
| Hover | Draggable window | Window grows to 1.02 scale; transform settles, stylesheet value | 300 ms | not recorded |
| Auto | Game tip bubble | Tip fades and rises into place, stylesheet value | 200 ms | steps(3) |
| Auto | Game score highlight | Outline pulses to transparent, stylesheet value | 500 ms loop | steps(1) |
| Hover / scroll | Loose pixel elements | Opacity, transform, and background colour change, stylesheet value | 250 ms | not recorded |
| Load | Project preview | Preview fades in, stylesheet value | 200 ms | steps(3) |
| Scroll | Project gallery | Gallery fades in, stylesheet value | 250 ms | steps(4) |
| Scroll | Project gallery slots | Slots slide and fade, stylesheet value | 560 ms | cubic-bezier(0.65, 0, 0.35, 1) |
| Click | Claw machine prize | Prize shifts in hard steps, stylesheet value | 300 ms | steps(4) |
| Click | Claw machine arms | Arms open and close in hard steps, stylesheet value | 120 ms | steps(2) |
| Click | Contact dialog | Dialog fades in with visibility, stylesheet value | 300 ms | not recorded |
| Click | Contact send loader | Pixel loader spins a full turn, stylesheet value | 1000 ms loop | linear |
| Click | Popup backdrop | Backdrop fades, stylesheet value | 1000 ms | ease-in-out |
| Scroll | Projects masthead | Background colour changes in 200 ms and transform settles in 400 ms, stylesheet values | 200 ms / 400 ms | not recorded |
| Auto | Page base | Base transition for general property changes, stylesheet value | 200 ms | not recorded |
| Scroll | Heading letter scramble | Headings scramble letter by letter before settling | not recorded | not recorded |
| Load | Whole loading sequence | Total time from first paint to settled hero | not recorded | not recorded |

## Responsive

The design was rendered and measured at a desktop viewport of 1440 by 900 and at a mobile viewport of 390 by 844. At the mobile size the loader columns, loader fade, dock build-in stagger, typing cursor, floating bubbles, beating heart, world map slide, email arrow blink, ringing phone, helix pulse and fade-out bands, per-cell dissolve, and dock icon steps were all observed in rendered form, so those behaviours must exist on small screens; the eleven script-driven stepped reveal pieces were observed on desktop only, so keep their content settled on mobile rather than claiming the desktop stagger. Measured stylesheet breakpoints sit near 478 px, 767 px, and 991 px, with wider steps at 1440 px, 1920 px, and 2560 px, plus coarse-pointer and reduced-motion variants. Below 767 px stack the portrait above the headline, keep the dock at the bottom left and the dot row at the right edge, let dialog boxes span most of the width, and collapse the projects sidebar into a top bar above the rows. Exact mobile spacing, scene composition, and dialog sizing beyond those observations were not verified; make conservative choices that preserve the order and hierarchy above, and do not claim pixel-level mobile fidelity.

## What does not exist

- No light theme and no theme switch; the ground stays black.
- No real game, claw prize, checkout, account area, or booking flow; the game and claw panels are visual shells and links are .example addresses.
- No real photography, film, logos, or external media; cell placeholders only.
- No projects beyond the fifteen fictional rows, and no scenes beyond the order above.
- No invented timings for the heading letter scramble or the total loading sequence.
- No smooth rounded illustration style; every graphic is square cells with crisp edges.

## Build

One self-contained page with semantic landmarks, the scenes in the stated order, and the projects view as a switchable second view. Custom properties for the six measured colours, fluid viewport-scaled headline type, and transform, opacity, clip-path, and fill-opacity for all animation. The pixel dissolve is one per-cell fill-opacity transition reused by every scene; the loader, dock, cursor, bubbles, heart, map, and arrow each run their measured loop or stagger. Mode switching, window dragging, and the projects switch degrade to a readable static page without scripting. The contact dialog traps focus while open, closes on escape, and returns focus; visible focus states throughout.

## Verify

Check the finished page against this prompt: black ground throughout with lime chrome and one red helix; loader columns stepping in 1000 ms twice before a 500 ms fade; dock icons building in at 900 ms to 1350 ms delays; typing cursor, heart, and email arrow each looping in 1000 ms; world map sliding in 100000 ms; scene cells dissolving at 150 ms each; helix cells pulsing in 3000 ms with 100 ms to 1200 ms band delays; fifteen fictional project rows from 2016 to 2026; no external media, no real brand names, and no addresses other than .example; reduced-motion mode showing everything settled; and a 390 px wide layout with no horizontal scrolling and every scene still reachable in order.
