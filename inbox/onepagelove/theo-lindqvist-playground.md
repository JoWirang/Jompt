---
title: Theo Lindqvist — Playground Portfolio
sourceUrl: https://michaelkolesidis.com/
siteType: Portfolio
author: tole
tags: portfolio, playful, draggable, one-page, interactive
---

# Theo Lindqvist — Playground Portfolio

## Role

You are a front-end developer rebuilding a single-page personal portfolio that behaves like a toy desktop. The visitor is not meant to read it top to bottom in silence; they are meant to poke it. Stickers can be dragged around, cards flood with candy colour on hover, a grinning face drops in from the top of the screen, a rubber duck sits in the middle of the hero waiting to be explained, and every section heading wobbles letter by letter. Build it as one long scrolling page with a fixed nameplate, a scrolling ticker across the very top, and a strict black-on-white drawing style that only breaks into colour when the visitor touches something.

## Goal

Produce a faithful, self-contained replica of the layout, hierarchy, interaction model and motion character described below, populated entirely with the fictional person, projects, awards and copy given in this specification. The result should feel like a printed zine that learned to play: hairline black borders everywhere, hard offset shadows with no blur, oversized grotesque type, handwritten margin notes, and small absurd objects scattered over the hero like stickers on a laptop lid.

## Rules

- One page only. No routing, no separate project pages; project cards link outward to placeholder destinations.
- Every person, project, award, place and address in the build is fictional and taken from this specification. Do not substitute real names or real project titles.
- All imagery is a labelled placeholder box: a bordered rectangle with a centred caption naming what belongs there, for example "[Placeholder: project screenshot — synth keyboard]". Never hotlink photographs, logos or artwork.
- Colour is rationed. The resting page is white, near-black ink and hairlines. The five candy accents appear only as hover fills, sticker fills and small highlights — never as section backgrounds.
- No cookie banner, consent bar, newsletter modal, chat widget or pop-up of any kind.
- Custom cursors are part of the character: a plain arrow normally, a pointing hand over links, and an open grabbing hand over draggable stickers. Draw simple cursor shapes or use the closest native equivalents; do not fetch cursor artwork.
- Draggable objects must actually drag with mouse and touch, come to the front when grabbed, and stay where they are dropped. Dragging must never trigger the object's click action.
- Motion timings come only from the motion table in §8A. Where the table says "not recorded", use a plain instant change or a generic short ease and do not invent a precise duration.
- Contact details use `.example` addresses only, for example `hello@theolindqvist.example`.
- The page must remain fully readable with JavaScript disabled except for dragging and the ticker, which may simply sit still.

# Replica Specification

## §1 Palette and type

### Palette (measured, seven colours maximum)

- Paper white `#ffffff` — page background, card background, window background.
- Ink near-black `#0a0a0a` — all text, all hairline borders, the ticker rule, sticker outlines. Hard offset shadows are rendered in plain black, described here in words rather than as an eighth swatch.
- Candy pink `#ff90e8` — hover fill and sticker accent.
- Signal yellow `#ffc900` — hover fill and sticker accent.
- Coral orange `#ff7051` — hover fill and sticker accent.
- Lagoon teal `#3ecfc1` — hover fill and sticker accent.
- Periwinkle `#90a8ed` — hover fill and sticker accent.

The five accents rotate in that fixed order. Each project card is assigned the next accent in sequence; hovering floods the card with its accent, and clicking a card advances it to a different accent from the same set. Nothing else on the resting page is coloured except the placeholder artwork boxes, which stay monochrome line drawings.

### Type

Two type voices only, described by character:

1. **A compact neo-grotesque sans** in regular (400) and medium (500), with a semibold cut for the giant nameplate. Tight, slightly condensed letterforms, flat terminals, generous x-height. This carries everything: nameplate, ticker, body copy, card titles, buttons, footer.
2. **A loose handwritten script** with tall ascenders and a casual marker feel, used only for margin notes and asides — the kind of thing scribbled in a notebook margin with an arrow. Never use it for body copy or headings.

### Type scale (measured)

- Nameplate: 90px at rest on desktop, semibold, letter-spacing about 1px, shrinking on scroll (see §2).
- Section headings (CONTACT, ABOUT, AWARDS): very large uppercase grotesque, roughly 10vw on desktop, each letter in its own span so it can wobble.
- Hero statement paragraphs: about 1.4em to 1.6em, medium weight, tight leading.
- Body copy: 1em to 1.1em.
- Card titles: about 1.4em; card summaries 1em; technology lines 0.9em.
- Ticker text: about 0.875rem, uppercase, medium.
- Scroll prompt chip: 2em.
- Handwritten notes: about 1.5em to 2em in the script voice.
- Footer and small print: 0.75em to 0.9em.

### Surfaces and geometry

- Borders are uniformly 1px solid ink. Corners are square almost everywhere; the exceptions are pill-shaped badges (radius about 100px), one large rounded sticker (radius about 200px), circular stickers (50%), and a single 20px-radius element.
- Shadows are hard and unblurred: a flat offset block behind the element, typically 6px right and 6px down in black. Hovering a card or window deepens or shifts this block rather than softening it.
- The page background is flat white with no gradient, texture or grid. A faint film-grain overlay is acceptable if kept near-invisible, but flat white is the safer reading.

## §2 Ticker and fixed nameplate

At the very top sits a full-width ticker strip, about 1.5rem tall, white, with a 1px ink rule along its bottom edge and hidden overflow. Inside, a single line of uppercase phrases scrolls continuously from right to left, each phrase preceded by a small 11px square bullet with about 15px of space after it. The phrases repeat many times so the line never runs out. On desktop the phrases read:

- "WELCOME TO MY PLAYGROUND"
- "FEEL FREE TO PLAY WITH THE RUBBER DUCK"
- "CLICK ON ANYTHING COLOURFUL FOR A NEW COLOUR"
- "TRY MOVING THINGS AROUND"
- "THE SMILEY IS YOUR FRIEND"

Hovering the ticker pauses it. The scroll is extremely slow — one full pass is measured in many minutes, not seconds — so it reads as a slow drift rather than a news crawl. On narrow screens the phrases are replaced by a single repeated line: "VISIT THE DESKTOP VERSION FOR THE FULL EXPERIENCE" separated by bullet dots.

Below the ticker, the nameplate "Theo Lindqvist" is fixed to the top-left, offset about 28px from the top and 18px from the left, set at 90px semibold on one line, sitting above the hero content. Once the visitor scrolls, the nameplate shrinks to a compact size and tucks closer to the corner, so it becomes a persistent signature rather than a headline. The shrink is animated (see §8A). A blank spacer band about 115px tall with a bottom hairline sits under the ticker at the top of the document so the hero content starts below the nameplate zone.

## §3 Hero — the playground

The hero is a tall, mostly empty white stage, at least one viewport high, over which a dozen small objects are scattered at absolute positions like stickers. Almost every object is draggable. The centre of the stage is occupied by a large rubber duck, rendered as a labelled placeholder box captioned "[Placeholder: 3D rubber duck, slowly rotating]"; it is the visual anchor and the joke the whole page is built around. Around it, place:

- **The smiley**: a round grinning face placeholder, about 85px wide, near the top-right (about 35px from the top, 110px from the right). It drops in from above the viewport on load and then bobs gently forever. Clicking it sends it rolling away to the left and back with multiple full rotations.
- **A welcome sign** and a small animated art sticker near the upper left, cross-fading between two frames every few seconds. Both draggable.
- **A "new" badge**: a pill-shaped sticker rotated about −10 degrees at the left edge, containing a small circular badge that spins slowly; the spin is scroll-linked, advancing as the page scrolls rather than running on its own clock.
- **A sunscreen bottle** placeholder and a **ray-disc** placeholder, small product-like cutouts, draggable.
- **A boxed note** at the top-right area, about 200px square with 15px padding, hairline border and hard shadow, containing a short paragraph; draggable by its body.
- **A Japanese-text sticker**: a small block of vertical-feeling decorative characters as a placeholder caption, draggable.
- **Handwritten margin note** in the script voice, reading "⤺ Use it for debugging", angled near the duck. Clicking it opens the duck explanation window (see §4) and the note itself fades away a few seconds later.
- **A project-request pill**: a small bordered chip that fades in after a delay, reading "Like what you see? I take on a small number of new projects each year." with a contact link inside.
- **Statement text**: two short paragraphs in the grotesque at about 1.4em, positioned left and right of the duck rather than stacked. Left: "Abolishing the static web through fluid motion and interactive storytelling." Right: "Bridging the gap between art direction and technical execution, I craft bespoke digital experiences for a small, global clientele. By working on a limited commission basis, I ensure every project receives uncompromising focus."

If the visitor has not scrolled after a long idle period (about twenty seconds), a chunky chip appears near the bottom centre reading "Scroll down for more" — white, hairline border, hard 6px shadow, 2em type — blinking on and off roughly every 700ms for about five seconds, then disappearing for good. It never appears if the visitor has already scrolled.

A sound toggle and a help button sit in the hero corners as small bordered squares with simple glyph placeholders. The sound toggle switches a playful click sound on and off; if no audio is available it simply toggles its own icon state. Neither button opens a menu.

## §4 Draggable windows

Scattered through the hero and reachable from its stickers is a family of little desktop-style windows. Each window is white with a 1px ink border, a hard 6px offset shadow, generous top padding (about 50px) to clear its title bar, a title in the top-left of the bar, and a "✕" close button at the top-right. Windows start invisible and non-interactive; opening one fades it in, closing fades it out and then removes it. Windows drag by their title bar, come to the front when touched, and stack above the stickers but below the nameplate.

The window set is:

- **Links** — a row of social icons as labelled placeholder squares (professional network, photo feed, microblog, code host, video channel), each linking to a `.example` address.
- **Duck** — explains the joke: "When programmers try to find bugs, it helps to explain their code line by line to an inanimate object. This is known as rubber duck debugging." Opened from the handwritten note.
- **Apps** — a small grid of miniature app tiles, each a bordered square with a caption, linking outward.
- **Radio** — a tiny fake radio player with a play/pause button and a station name; pressing play toggles the glyph only.
- **TV** — a bordered rectangle captioned as a tiny television screen with a channel button that cycles placeholder captions.
- **Pixel** — a small canvas-like placeholder where clicking paints ink squares on a grid.

Only the Links and Duck windows are essential; the others may be present as closed windows reachable from small sticker buttons. No window may contain a form, a login, or any real external embed.

## §5 Projects

Below the hero, the projects section is a two-column field of large cards on desktop, with generous gutters and each card capped at about 85vw. There is no section heading competing with the cards; the field simply begins. Sixteen projects are shown. Each card contains, top to bottom:

1. A large screenshot placeholder box with a hairline border and hard shadow, captioned with the project name.
2. The project title at about 1.4em, medium weight.
3. A technology line at about 0.9em, comma-separated.
4. A one- or two-sentence summary at 1em.
5. A "repository" link and a "live" link where applicable, small and underlined on hover; the repository link flashes gently to attract attention.

The whole card is a colour toy: hovering floods the card background with its assigned accent from the five-colour rotation, the screenshot's shadow deepens, and moving away returns the card to white. Clicking the card body (not its links) swaps its accent for a different one from the set. Clicking the screenshot opens the live destination in a new tab.

The sixteen fictional projects, in order, with their technology lines and summaries:

1. **Northbeam Pay** — React, Redux, WebSocket, Spring Boot — "Core team on a retail payments gateway that unlocks many deposit and withdrawal methods through a single integration, settled in real time."
2. **Waveform-01** — Tone.js, Web MIDI, TypeScript, Sass — "A powerful software synthesizer built with web technologies, playable from any keyboard."
3. **Hollow Canyon** — Three.js, GLSL, Howler.js — "An interactive 3D web experience about walking a canyon that hums back."
4. **Ledger World** — Three.js, React, React Three Fiber — "An immersive 3D platform that teaches digital payments through play."
5. **Switchback** — Three.js, React, Zustand — "A 3D zigzag game. Stay on the wall, tap to turn, and do not fall off the edge."
6. **Glyph Minesweeper** — p5.js, JavaScript, CSS — "Minesweeper made with emoji. The most fun way to play minesweeper."
7. **Plum Charm** — Three.js, React, TypeScript — "An online 3D slot machine with a plum orchard theme."
8. **Scratch Meadow** — React, TypeScript, Zustand — "An online scratchcard game. Do you feel lucky?"
9. **Boot Atelier 3D** — Three.js, React, TypeScript — "Customise and preview hiking boots in 3D before you buy them."
10. **Cube Hare** — Three.js, React, Zustand — "The story of a cube-shaped rabbit, told in twelve tiny scenes."
11. **Beachball Bay** — Three.js, React, Rapier — "A beach ball adventure. Can you make it to the end of the pier?"
12. **Chomp the Croc** — Phaser, TypeScript — "Run and jump across platforms, collecting stars and chomping snacks."
13. **Synthétique** — Three.js, JavaScript, CSS — "A retrofuturistic demo of chrome, grids and slow sunsets."
14. **Rock Paper 3D** — Three.js, React, Zustand — "The classic hand game, rebuilt in chunky 3D."
15. **Bird Generator** — p5.js, JavaScript, CSS — "A machine for the creation of all sorts of birds."
16. **Pong, But Round** — Canvas, JavaScript — "Pong on a circular court. Nobody asked for this."

A "show more" control at the end of the field reveals further rows of smaller experiment cards (generative sketches, tiny games, CSS toys) in the same card style; if omitted, the sixteen above are the complete set. Cards reveal with a soft opacity rise as they enter the viewport; the exact reveal duration is not recorded, so keep it gentle and short.

## §6 Contact, About, Awards, This Website

Four stacked sections follow the projects, each introduced by a giant wobbling uppercase heading whose letters bob up and down in sequence (see §8A), each section separated by hairline rules and large vertical padding. The headings read CONTACT, ABOUT, AWARDS and THIS WEBSITE.

**Contact.** A short invitation paragraph at about 1.4em — "Like what you see? I am always open to taking on a small number of new commissions." — followed by a large email link, `hello@theolindqvist.example`, and a row of the same social placeholder icons as the Links window. Clicking a colourful element here also cycles its accent.

**About.** A sequence of short sentences, each its own paragraph at about 1.4em to 1.6em, each sitting in a bordered block with a hard shadow that shifts on hover. The sentences read, in order: "I am Theo, a developer, designer and art director based in Gothenburg." / "I build playful websites for studios, festivals and brave brands." / "My work mixes real-time 3D, motion design and old-fashioned typography." / "I believe a website should feel like a place, not a document." / "When I am not pushing pixels, I am probably fixing a bicycle." Individual words inside the sentences may be highlighted with an accent fill on hover.

**Awards.** A list of award rows. Each row pairs a certificate placeholder box (bordered, hard shadow, captioned "[Placeholder: award certificate]") with a details column: the award title as a large link with each letter in its own span, the awarding body beneath it, and a one-line description. Hovering a row floods part of it with the next accent in rotation. Four fictional rows: "Site of the Day — The Pixel Jury — for Hollow Canyon, 2025"; "Honourable Mention — Northern Web Awards — for Waveform-01, 2025"; "Best Interaction — Festival of Small Screens — for Switchback, 2024"; "Developer Award — The Browser Club — for Ledger World, 2024".

**This Website.** A short colophon paragraph: "This website was designed and built from scratch, with no templates and no page builder. Every sticker can be moved; please put them back roughly where you found them." Beneath it, a line offering an accessible minimal version: "There is an accessible version available." with the words "accessible version" as a link.

## §7 Footer and top button

The footer is a hairline-topped band containing, left to right: a copyright line "© 2026 Theo Lindqvist", a "Source" link, and a "Privacy Policy" link, all small grotesque text, the links pointing to `.example` destinations. A fixed "TOP" button appears at the bottom corner once the visitor has scrolled well into the page; clicking it smooth-scrolls back to the top. Smooth scrolling is enabled page-wide for anchor jumps.

## §8A Motion Table

Reconciled from rendered observation first, then measured stylesheet values, then script literals. Durations are milliseconds. "Not recorded" means the motion exists but no trustworthy duration was measured; do not invent one.

| Trigger | Element | Effect | Duration | Easing |
|---|---|---|---|---|
| Page load | Ticker line | Translates from 0 to −100% of its width, looping forever | 1200000ms per pass | linear |
| Hover | Ticker line | Animation pauses while hovered | — | — |
| Page load | Smiley | Drops from above the viewport to its resting spot, holding final position | 3000ms | ease-in-out |
| Continuous | Smiley | Gentle bob, 5px up and back, looping | 2000ms | ease-in-out |
| Click | Smiley | Rolls 600px left with two full rotations, returns with two more | 2000ms | ease-in-out |
| Continuous | Boxed note / sticker | Slow levitation bob, 5px, looping | 3000ms | ease-in-out |
| Continuous | Striped sticker background | Background position drifts diagonally, looping | 20000ms | linear |
| Continuous | Circular badge in "new" pill | Rotates through many turns; scroll-linked, paused at rest | 1000ms cycle, scroll-driven | linear |
| Continuous | Rotating text ring | Very slow full rotation, looping | 180000ms | linear |
| Page load, delayed | Project-request pill | Fades from transparent to opaque after a 2000ms delay, holds | 1000ms | ease |
| Scroll | Nameplate | Font size, top and left shrink to compact signature | 300ms | ease |
| Hover | Project card | Background floods with assigned accent | 250ms | ease |
| Hover | Project card / screenshot | Hard shadow deepens and shifts | 400ms | ease-in-out |
| Hover | Project card | Slight transform lift | 500ms | ease-in-out |
| Hover | About sentence block | Transform and shadow shift together | 500ms | ease-in-out |
| Hover | Smiley image | Small scale/tilt response | 250ms | ease-in-out |
| Open / close | Draggable window | Opacity fade in or out | 350ms | default ease |
| Continuous | Section heading letters | Each letter bobs up 20px and back, staggered by letter index (100ms per step) | 1000ms loop | ease-in-out character; exact curve not recorded |
| Continuous | Repository links, social icons | Flash: opacity dips and returns, looping | 500ms | steps character; exact curve not recorded |
| Click | Sunscreen sticker | Shake: rapid ±10px rotation wobble, then settles | 500ms | ease-in-out |
| Idle 20000ms at top | Scroll prompt chip | Appears, blinks hidden/visible every 700ms, removed after 5000ms | 700ms blink interval | instant toggle |
| Interval | Welcome / art stickers | Cross-fade between two frames | 4000ms interval; fade duration not recorded | not recorded |
| Click | Handwritten note | Duck window opens; note fades out after 3000ms | fade duration not recorded | not recorded |
| Click | Colourful element | Accent colour swaps to another of the five | 250ms background transition | ease |
| Drag | Any sticker or window | Follows pointer, raised to front on grab | instant, pointer-tracked | — |
| Scroll into view | Project cards | Soft opacity rise | not recorded | not recorded |
| Click | TOP button | Smooth scroll to top | not recorded | browser smooth scroll |

Notes on honesty: the wobble, flash and several hover responses were observed rendered at the durations above; the cross-fade and note fade are known only from their timers, so their fade durations are deliberately left unrecorded. A "break and fall" keyframe sequence (a sticker wobbling, then dropping a full viewport height while rotating 360 degrees over 2000ms with ease-in) exists in the measured stylesheet; wire it to any sticker you like as an easter egg, or omit it — it was not observed firing during observation.

## Responsive

Measured breakpoints: 820px (the main mobile switch), a tablet band between 821px and 1148px, a band between 820px and 1212px, 1100px, and large-screen adjustments at 1600px and 2200px. Tablet behaviour below is inferred from those breakpoints rather than directly observed; treat it as a reasoned interpolation.

- **Desktop (above ~1212px):** the full playground. Nameplate at 90px, all stickers present and draggable, two-column project field, award rows with certificate boxes visible.
- **Tablet (roughly 821px–1212px, inferred):** nameplate steps down, hero stickers crowd closer to the edges and some decorative ones may overlap the duck, project field stays two columns with narrower cards, award certificates shrink. Nothing is removed; the playground simply gets denser.
- **Mobile (820px and below):** the playground is deliberately thinned. The smiley, art stickers, ray disc, handwritten note, boxed note, "new" badge, sunscreen, left statement, scroll prompt, sound toggle, About section, Awards section, This Website section and award certificates are all hidden. What remains is the ticker (with the desktop-version message), a smaller nameplate, the welcome sticker near the top, the duck, the right-hand statement, the project cards in a single column, contact, and the footer. Body width fits content with horizontal overflow hidden. Dragging still works on what remains, but the page reads as a portfolio first and a toy second.
- **Very large screens (1600px and 2200px and up):** type and sticker scale step up so the hero does not strand its objects in the middle of a huge empty stage.

Rendered observation was desktop-first: the desktop pass confirmed the ticker, smiley drop and bob, levitation, rotating ring, delayed pill fade, heading wobble, link flash, and the card hover transitions at the durations in §8A. The mobile layout above is taken from the measured stylesheet's 820px rules; a rendered mobile pass did not complete, so mobile motion is not recorded beyond those rules.

## What does not exist

- No navigation menu, hamburger, or header links — the nameplate and ticker are the entire chrome.
- No cookie or consent banner, and no privacy pop-up; the privacy policy is a plain footer link.
- No newsletter signup, contact form, search box, or login.
- No pricing, shop, cart, or booking flow.
- No blog, article pages, or project detail pages; cards link straight out.
- No dark mode toggle; the page is white in all states.
- No carousel or slider; the project field is a plain scroll.
- No preloader or intro gate; the playground is interactive immediately.
- No real photographs, logos, or brand marks anywhere; every image is a labelled placeholder.

## Build

Build a single self-contained page (one HTML file with embedded CSS and JavaScript is ideal). Structure it as: ticker strip, fixed nameplate, spacer band, hero stage with absolutely positioned draggable stickers and the duck placeholder, window layer, projects field, contact, about, awards, this-website, footer, and the fixed TOP button. Implement dragging with pointer events and a shared z-index counter so the most recently grabbed object is always on top. Assign project-card accents by rotating the five measured colours in order. Generate the ticker content by repeating the phrase set many times in script so the line is seamless. Split section headings into per-letter spans with an index custom property for the staggered wobble. Keep every border at 1px ink and every shadow a hard offset block. Use system grotesque and handwriting fallbacks chosen by character, not by brand name. All links point to `.example` destinations and open in a new tab where they leave the page.

## Verify

- Ticker drifts slowly, pauses on hover, and shows the desktop-version message at mobile width.
- Nameplate starts at 90px and shrinks smoothly once scrolling begins.
- Smiley drops in over about three seconds, bobs forever, and rolls away and back when clicked.
- Every sticker and window drags, comes to the front, and stays where dropped; windows open and close with a fade.
- Project cards flood with their rotating accent on hover within about a quarter second, swap accent on click, and return to white on mouse-out.
- Section headings wobble letter by letter; repository links flash gently.
- The scroll prompt appears only after long idleness at the top, blinks, and removes itself.
- At 820px and below, the hidden set listed in Responsive is gone, cards stack in one column, and nothing scrolls horizontally.
- No cookie banner, no real names or brands, no external images, and no colour outside the seven measured swatches.
