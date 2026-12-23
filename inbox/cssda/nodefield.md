---
title: Nodefield
sourceUrl: https://kubeandpill.xyz/
siteType: Portfolio
author: tole
tags: 3d-motion-portfolio, project-constellation, dark-canvas, category-colours, hold-to-start-intro
---

# Nodefield

## Role

You are a front-end developer building the one-screen homepage of Nodefield, a fictional independent practice for 3D motion, branding and creative development. This is not a scrolling page. The whole homepage is a fixed, full-viewport black canvas — a "project constellation" — in which twenty-one projects float as small glowing nodes joined by faint lines, like stars in a chart. The visitor does not scroll; they hold to start an intro, then move a pointer (or a finger) across the field, scanning node after node. Hovering or touching a node reveals its project; clicking it opens a detail panel that slides in from the right edge. A small heads-up display tracks how many projects of each kind have been discovered, and when every node has been found the field declares the constellation complete.

In live order the screen contains: a skip-to-content link that only appears on keyboard focus; a fixed navigation layer — on desktop a wordmark chip at the top left and three link chips (Works, About, Contact) at the top right, on mobile a single square menu button centred at the bottom over a black gradient fade; the full-screen constellation canvas itself, fixed and non-scrolling, with a visually hidden heading, a visually hidden explanation that the constellation is a visual experience made for mouse and touch, a focus-revealed link to browse all projects as a list, and a visually hidden list of all twenty-one project links for assistive technology; an intro sequence layered over the canvas (a hold-to-start prompt, a photosensitivity warning with Continue, Skip intro and "I just want to see projects" choices, and a Welcome beat); a "Click to scan" / "Tap to scan" prompt that teaches the core gesture; the twenty-one project nodes in three colour-coded kinds — fifteen case studies, two experiments and four collaborations; a project detail panel that slides in from the right when a node is chosen, with a close control, a media placeholder, a short description and a "see the full project" link; and a bottom heads-up bar with three focus counters (one per kind, showing discovered over total), a "Constellation complete" status chip that appears when all twenty-one are found, and replay controls for restarting the intro or generating a new simulation layout. That is the whole homepage.

Everything is fictional: the practice, every project, client, studio and collaborator named below is invented for this build. Project artwork is represented by labelled placeholder panels in the palette colours, never by embedded images, video files, 3D models or external assets; the constellation itself is drawn with plain canvas or DOM elements and CSS. Outbound links point to .example addresses or in-page anchors.

Add nothing beyond this specification: no scrolling sections below the canvas, no hero headline block, no services list, no testimonials, no pricing, no blog, no newsletter field, no search, no account area, no chat widget and no second page. In particular, do not add any consent or cookie banner, and do not add a cookie-settings control.

## Goal

One self-contained screen that feels like a star chart crossed with a game HUD: near-black warm darkness, warm off-white type, and three electric category colours — signal orange for case studies, acid green for experiments, soft lavender for collaborations. Every interface element is a squared chip: flat dark fill, one-pixel warm-grey border or inset ring, no rounded corners anywhere. Type is a tight grotesque sans at small sizes, mostly uppercase in the HUD, with kerning deliberately switched off in the navigation chips so the letters sit mechanically even. Motion is the product: a press-and-hold intro, nodes that brighten and grow as the pointer scans them, a detail panel that glides in from the right, counters that bump when a new project is discovered. The measured motion values are given in §8A; where a duration is not recorded there, do not invent one — keep the movement but leave its timing to a plain, unremarkable default. Load nothing external and play no audio.

## Rules

- Use only the fictional practice name, project titles, clients and copy written in this prompt. Do not substitute real studios, real brands, real people or real contact details anywhere. Counts are exact: twenty-one nodes — fifteen case studies, two experiments, four collaborations — three navigation links, three focus counters.
- Keep the palette to the seven measured hex values in §1. Do not add further hex values anywhere, including shadows, gradients, borders, placeholder fills, node glows and focus rings. Tints, glows and fades must be made with opacity of those seven colours over one another, not with new hex values.
- Type is described by character only. Do not name or load any proprietary font. Use a generic tight grotesque sans stack in regular, medium and bold with matching italics, plus a boxed, stencil-like variant of the same voice for small stamped labels if available; otherwise letterspace the same stack.
- Motion must follow §8A. Timings there are measured; anything marked "not recorded" must not be given an invented millisecond value in code comments or visible copy.
- Media is labelled placeholder panels only: a bordered or filled box in a palette colour with a short uppercase label such as "PROJECT STILL" or "MOTION LOOP PLACEHOLDER". No embedded photography, no video files, no external image URLs, no WebGL model files.
- No consent banner, no cookie notice, and no cookie-settings button anywhere, in any state.
- The canvas never scrolls the page: the document is exactly one viewport tall, overflow hidden, on every screen size. The only scrollable region is inside the open detail panel.
- Keep the screen usable without a pointer: the skip link, the browse-as-list link, the navigation, the intro choices, the focus counters and the panel close control are real links and buttons with visible focus; holding the Space key starts the intro from the keyboard; the visually hidden project list mirrors all twenty-one nodes.
- Respect reduced-motion preferences: when the visitor prefers reduced motion, skip the flashing intro beats and present the constellation in a calm, static state with the same controls.

# Replica Specification

## §1 Palette and type

Seven measured colours, and no others:

- `#101010` — warm near-black; the dominant ground: the constellation canvas, the detail-panel backdrop areas, the mobile bottom gradient fade, and dark text on coloured chips.
- `#191614` — warm charcoal, one step lighter; the fill of navigation chips, the menu button, the detail panel sheet and HUD chips.
- `#33312d` — warm dark grey; every one-pixel border and inset ring: chip outlines, panel edge, HUD dividers, placeholder frames.
- `#f1ede9` — warm off-white; primary text, the wordmark, node labels, and the neutral "start" accent before a category is chosen.
- `#ff2e00` — signal orange-red; the case-study category colour: its nodes, its counter, its hover and focus states.
- `#cfff54` — acid green; the experiment category colour, used the same way.
- `#dca4ff` — soft lavender; the collaboration category colour, used the same way.

Category colour is a system, not decoration: choosing or focusing a kind recolours the active accent — counters, node highlights, panel accents and focus outlines — to that kind's colour, while the resting interface stays charcoal and off-white. Hovering a navigation chip fills it with the current accent and adds a soft inset glow (a 6px inset shadow in translucent off-white); text on a filled accent chip switches to `#101010`.

Type, by character: a tight, mechanical grotesque sans — even stroke, compact apertures, slightly condensed feel — in regular (400), medium (500) and bold (700), each with a true italic. A companion "boxed" cut of the same voice, where glyphs sit inside implied rectangular cells, is used for small stamped labels such as the scan prompt; approximate it with the same stack, uppercase and letterspaced, if no boxed cut is available. Letter-spacing is −0.01em across headlines and UI text, and kerning is explicitly disabled in the navigation chips. The measured size scale: navigation and chip headlines 17px on a 24px line; body text 16px/24px and 14px/21px; UI text steps down through 14px, 13px, 12px, 11px and 10px, the smallest reserved for HUD micro-labels. Larger headline steps exist in the system — fluid sizes topping out at 40px, 24px and 20px — but on this screen they appear only inside the detail panel title and intro beats; the canvas itself stays quiet and small. HUD and counter text is uppercase. Corners are square everywhere: border-radius is 0 on chips, buttons, panel and placeholders; the only fully round shapes are the constellation nodes themselves.

## §2 Frame, skip links and navigation

The document is a fixed frame: html and body fill the viewport, the main region is fixed to all four edges with hidden overflow on the `#101010` ground, and a decorative full-screen canvas layer sits above the main region but below the navigation, ignoring pointer events. There is no page scrollbar and no scrollable content outside the detail panel.

Two accessibility links come first. "Skip to content" is visually hidden until focused, then appears fixed at the top left as a charcoal chip with off-white text and a 2px off-white outline. Inside the main region, a visually hidden heading reads "Nodefield, project constellation", followed by a visually hidden sentence: "The constellation is a visual experience made for mouse and touch." A second focus-revealed link, "Browse all projects as a list", appears below the first when tabbed to and points to the works list anchor. Behind them, a visually hidden list carries all twenty-one project links in the order given in §4, removed from the tab order, so assistive technology can enumerate the field.

The navigation layer is fixed, pointer-transparent except on its controls, and changes shape at the 768px breakpoint. On desktop it is a top bar: a wordmark chip at the left reading "Nodefield" and a right-hand cluster of three chips — Works, About, Contact — separated by 2px gaps, the bar padded 24px at the sides and 8px vertically. Each chip is 40px tall, charcoal `#191614` fill, inset 1px ring in `#33312d`, 12px horizontal padding, medium-weight 17px text with kerning off, square corners. On hover or keyboard focus a chip fills with the current accent colour, gains the inset glow, and its text turns `#101010`; focus also shows a 2px outline in the accent, offset by 2px. On mobile the wordmark and link cluster disappear; instead a 48px square menu button sits centred at the bottom, 24px above the edge, charcoal with a `#33312d` border and a geometric cube-like glyph (an isometric hexagon outline with an inner tilted ring) drawn in muted off-white at reduced opacity. Behind it, a 128px-tall gradient fades from `#101010` at the bottom to transparent so the button stays legible over the field. Tapping the button opens the same three links as a small stacked menu above it; the button carries an expanded state and a "Menu" label for assistive technology.

## §3 Intro sequence

Before the field is explorable, a short staged intro plays over the canvas. It is a sequence of beats, each replacing the last at the centre of the screen, in off-white type on the black ground, with small uppercase HUD labels. The exact staging is playful and theatrical; reproduce the beats and controls, not any flashing intensity — keep luminance changes gentle and honour reduced-motion by skipping straight to the field.

1. **Hold to start.** A centred prompt reads "Hold to start" (on keyboard, "Hold Space to start the intro."). The visitor presses and holds the pointer, a finger, or the Space key; a progress indication fills while held and drains if released early. Completing the hold advances the sequence. This press-and-hold is the signature gesture of the homepage — it must not be a plain click.
2. **Photosensitivity warning.** A labelled warning block on a light card with dark text: the label "Photosensitivity warning" and the sentence "The following animation contains flashing lights and fast-paced visuals that may affect people with photosensitive epilepsy." Below it, three choices as squared chips: "Continue", "Skip intro" and "I just want to see projects". Continue plays the remaining beats; Skip intro jumps to the explorable field; "I just want to see projects" leaves the constellation for the plain works list.
3. **Welcome.** A single centred word, "Welcome", as the final beat before the field resolves into its resting state, with the navigation and HUD fading in around it.
4. **Scan prompt.** Once the field is live, a stamped label near the centre reads "Click to scan" on pointer devices and "Tap to scan" on touch devices, teaching that clicking or tapping a node scans it. The label dismisses after the first successful scan.

During the intro, two small controls remain available: a pause control for the sequence (with a self-deprecating tooltip along the lines of "So nice of me, I added a pause button. Lucky you") and the skip choices above. After the intro, "Replay intro" and "New simulation" controls live in the HUD area: replay restarts the beats from Hold to start; new simulation reshuffles the node positions into a fresh layout and resets the discovered counters.

## §4 The constellation field

The field fills the viewport behind the navigation and HUD. Twenty-one nodes are scattered across it at irregular, hand-placed-feeling positions — denser near the centre, thinning toward the edges — each node a small filled circle in its category colour with a soft glow of the same colour at low opacity, joined to its nearest neighbours by hairline strokes in off-white at very low opacity, so the whole reads as a star chart. Undiscovered nodes are dimmer and smaller; discovered nodes stay at full brightness. The field reacts continuously to the pointer: nodes near the cursor brighten and swell slightly, the connecting lines near the cursor gain opacity, and a faint scanning ring or reticle follows the pointer. On touch devices the same reaction follows the finger, and a long press substitutes for hover.

The twenty-one fictional projects, in field order, with their kinds:

Case studies (orange, fifteen): "Nodefield Release Announcement", "DevSummit Porto 2025", "Historical 3D Atlases", "Northern Border 3D Maps", "The Eleven Million Heist", "Meridian Kardian CGI Film", "Hero Video for a Security Brand", "A Broadcaster, Rebranded", "Meridian Boreal CGI Film", "On Air: Visual Identity and Motion Design", "Survival Condo: the Luxurious Underground Complex", "Component Library 3D Branding", "Meridian R4 CGI Film", "Meridian Twingo CGI Film", "Motion Motion 2026".

Experiments (green, two): "Art and Mecha", "Pattern and Decal Tool".

Collaborations (lavender, four): "Creative development and 3D for a German design studio", "R&D on UX prototypes for AI tools", "Stream Alert Animation", "Design System for a Learning Platform".

Hovering a node (or long-pressing it) raises a project card beside it, 160px wide on small screens and 220px on desktop: the project title in 13–14px medium type on charcoal with a `#33312d` border, a tiny category glyph, and a thumbnail placeholder panel above the title — a squared box in the category colour at low opacity with the label "PROJECT STILL". The hovered node itself scales up and its glow intensifies; neighbouring nodes dim slightly so the scanned project stands out. Moving away settles everything back. Clicking or tapping a node marks it discovered, increments its category counter in the HUD, and opens the detail panel described in §5. A node that has been discovered keeps a small tick or filled core so progress is visible in the field itself.

## §5 Project detail panel

Choosing a node opens a modal detail panel anchored to the right edge: full height, full width on small screens, capped at a 672px maximum width on larger ones, with 4px of outer padding so the sheet floats just inside the viewport edge. The sheet itself is charcoal `#191614` with a 1px `#33312d` border, square corners, and its own internal scroll area with a hidden scrollbar; content is a single column with 24px padding and 8px gaps. The panel slides in from beyond the right edge and slides back out on close (timings in §8A). A dimmed backdrop covers the field behind it, and clicking the backdrop, pressing Escape, or using the close control dismisses the panel and returns focus to the node that opened it. The panel is a labelled modal dialog; a visually hidden close button appears at the top right on keyboard focus.

Panel content, top to bottom: a small uppercase category label in the category colour (for example "CASE STUDY", "EXPERIMENT" or "COLLABORATION"); the project title at the largest headline step, medium weight, tight leading; a wide media placeholder panel (16:9) in the category colour at low opacity, bordered in `#33312d`, labelled "MOTION LOOP PLACEHOLDER", with a play glyph centred on it that toggles a simple progress bar and time readout in place — presentational only, no real media; two short paragraphs of fictional description (what the project was, what the practice made: 3D motion, branding, creative development); a credits block of label/value rows — Client, Year, Expertise, Processes — separated by hairlines; and a full-width accent chip link whose label depends on the kind: "See full case", "See full experiment" or "See full collab", pointing to a .example address. While the panel is open, the HUD counters and navigation remain visible but inert behind the backdrop.

## §6 Heads-up display and completion

A HUD bar is fixed along the bottom on desktop (top on mobile, above the menu button's gradient) as a row of squared chips with 8px gaps and 8px padding, pointer-transparent except on its controls, uppercase text in muted off-white. Its core is three focus counters, one per kind. Each counter is a chip 34px tall with 12px horizontal padding, a 14px category glyph (a distinct geometric mark per kind), and a right-aligned count in the form "3/15" — discovered over total — with a minimum width so the numbers do not jitter. The chip's text and glyph take the category colour on hover and focus; the currently focused kind stays fully opaque in its colour while the others rest at reduced opacity. Pressing a counter toggles focus on that kind: nodes of the other kinds dim to near-invisibility, the focused kind's nodes brighten, and the interface accent switches to that colour. Pressing it again clears the focus. A counter whose kind is fully discovered rests at half opacity in its category colour; a counter with nothing discovered yet is still pressable. Each counter announces itself as "Focus on case studies (3/15)" and carries a pressed state. A tooltip above each counter repeats the "Focus on …" label in the category theme.

When a new project is discovered, its counter performs a small celebratory bump — rising 4px and scaling to 1.15 and back (timing in §8A). When all twenty-one projects have been discovered, a status chip appears in the HUD: charcoal fill, `#33312d` border, off-white uppercase text reading "Constellation complete", rising and fading in (timing in §8A); it is announced as a status to assistive technology. The replay controls — "Replay intro" and "New simulation" — sit at the opposite end of the HUD row as plain text chips in the same style. A "Back" control appears while a kind is focused, clearing the focus and returning the field to its neutral state.

## §7 Loading and placeholder states

While the field prepares, loading is communicated with rotating playful status lines in small uppercase type at the centre — lines in the spirit of "Subdividing the polygons...", "Unwrapping the UVs, carefully", "Baking the lighting...", "Compiling shaders, please hold", "Recalculating the normals", "Smoothing the animation curves", "Rendering frame 1 of 250...", "Denoising the last pixels", "Checking contrast ratios", "Almost there, one more keyframe". Cycle them in order; do not show a percentage. Any media area that is waiting on content shows a skeleton block: a charcoal panel with a lighter sheen sweeping across it in a continuous loop (timing in §8A). These states are brief and must never block the skip choices: "I just want to see projects" remains available throughout.

## §8A Motion Table

Measured timings only. Durations are milliseconds. Anything not listed here, or marked "not recorded", must not be given an invented millisecond value.

| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Hover / keyboard focus | Navigation chip | Fill switches to accent colour, inset glow appears, text darkens | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| Hover / keyboard focus | Focus counter chip | Text and glyph take category colour, opacity rises to full | 150ms | cubic-bezier(0.4, 0, 0.2, 1) | CSS |
| Node chosen | Detail panel | Slides in from x = 120% (beyond right edge) to rest | 500ms | cubic-bezier(0.25, 1, 0.5, 1) | JS |
| Panel closed | Detail panel | Slides out to x = 120% | 200ms | cubic-bezier(0.5, 0, 0.75, 0) | JS |
| All 21 discovered | "Constellation complete" chip | Fades in while rising 10px to rest | 500ms | cubic-bezier(0.25, 1, 0.5, 1) | JS |
| Kind focused / HUD chip appears | HUD status chip | Fades in while rising 10px to rest | 300ms | cubic-bezier(0.25, 1, 0.5, 1) | JS |
| New project discovered | Its focus counter | Bump: rises 4px, scales to 1.15, settles back | 450ms | cubic-bezier(0.25, 1, 0.5, 1) | JS |
| Content loading | Skeleton block | Sheen sweeps across (translateX to 100%), looping | 1600ms | ease-in-out, infinite | CSS |
| Page load | Photosensitivity warning card parts | Label, text and choices enter in sequence, 100ms stagger, delays 800–1100ms | 300ms | ease-out | CDP |
| Intro stage change | Full-screen intro overlay | Overlay settles into place | 1000ms | cubic-bezier(0.33, 1, 0.68, 1) | CDP |
| Field resolves | Project cards | Cards enter one by one, 60ms stagger | 500ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP |
| Field resolves | Project list items | Headline items enter one by one, 100ms stagger | 500ms | cubic-bezier(0.25, 1, 0.5, 1) | CDP |
| Node scanned | Node label | Label flashes in beside the node | 100ms | ease-out | CDP |
| Mobile menu opens | Menu items + backdrop | Items enter with 100ms stagger; backdrop fades | 300ms / 200ms | ease-out | CDP |
| Mobile menu closes | Menu items | Items leave together | 300ms | cubic-bezier(0.32, 0, 0.67, 0) | CDP |
| Press and hold | Hold-to-start progress | Progress fills while held, drains on early release | not recorded | not recorded | — |
| Pointer moves | Nodes near cursor | Brighten, swell, connecting lines gain opacity | not recorded | not recorded | — |
| Node hover / long press | Node card + thumbnail placeholder | Card rises beside node, node scales up, neighbours dim | not recorded | not recorded | — |
| Focus toggled | Non-focused kinds' nodes | Dim to near-invisibility; focused kind brightens | not recorded | not recorded | — |
| New simulation | Whole field | Nodes reshuffle to a fresh layout, counters reset | not recorded | not recorded | — |

General motion character, from the measured values: entrances are long and soft (500ms with a strong ease-out), exits are short and accelerating (200ms ease-in), micro-interactions sit at 150ms, and the one celebratory gesture is a 450ms bump. Keep that hierarchy even where exact values are not recorded.

## Responsive

Breakpoints measured in the stylesheet: 640px, 768px, 1024px, 1280px and 1536px, with the layout pivot for this screen at 768px. Below 768px: the top navigation bar is replaced by the centred bottom menu button over its gradient fade; the HUD moves to the top of the screen and stacks in reverse column order with the counters stretching full width; the detail panel takes the full viewport width; node labels and the scan prompt use touch wording ("Tap to scan", long press instead of hover); the constellation's interactive scale shrinks (a measured factor of 0.65 below 640px) so nodes remain tappable. At 768px and above: wordmark and link chips top-left and top-right, HUD along the bottom, panel capped at 672px. At every size the document remains exactly one viewport tall with no page scroll, chips keep square corners, and type sizes step only through the measured scale in §1. Hover-only effects are gated behind hover-capable pointers; touch equivalents (tap, long press) cover the same actions.

## What does not exist

No scrolling page content beneath the canvas, no hero headline, no services or expertise sections, no client logo wall, no testimonials, no pricing, no team grid, no blog or news list, no newsletter signup, no contact form on this screen (Contact is a navigation link only), no footer, no search, no language switcher visible in the interface, no account or login area, no chat widget, no audio, no real video or 3D model files, and no consent or cookie banner or cookie-settings control in any state. The works list, about page and contact page exist only as outbound .example links; do not build them.

## Build

Build one self-contained page: a fixed full-viewport frame, the constellation drawn on a canvas element (or absolutely positioned DOM nodes with an SVG line layer), the navigation layer, intro overlay, HUD and detail panel as DOM above it. Keep all state in memory: intro stage, discovered set, focused kind, open project. Node positions are generated per simulation with a seeded scatter that keeps nodes inside safe margins clear of the navigation and HUD. Pointer tracking drives node brightening with distance falloff; keyboard users get the skip links, the browse-as-list link, focusable counters and panel, and Space-hold to start. Use only the seven palette colours, opacity for every tint and glow, square corners throughout, and labelled placeholder panels for all project media. No external fonts, images, scripts or stylesheets; no audio; outbound links to .example addresses only.

## Verify

Check, in order: the page is exactly one viewport tall with no scrollbar at desktop and mobile sizes; the intro requires a genuine press-and-hold (pointer and Space) and offers Continue, Skip intro and "I just want to see projects" at the warning; the field shows twenty-one nodes — fifteen orange, two green, four lavender — with the fictional titles from §4; hovering or long-pressing a node shows its label chip and "PROJECT STILL" placeholder; clicking a node opens the right-hand panel with the correct kind label and "See full …" link, increments the matching counter, and bumps it; focus counters dim the other kinds and toggle off again; discovering all twenty-one raises the "Constellation complete" chip; Replay intro and New simulation reset the experience; below 768px the bottom menu button and top HUD appear and the panel goes full width; reduced-motion visitors skip the flashing beats; keyboard focus is visible on every control and the visually hidden list contains all twenty-one projects; no cookie banner or cookie-settings control exists anywhere; and no hex value outside the seven in §1 appears in the finished code.
