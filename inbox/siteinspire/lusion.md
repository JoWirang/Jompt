---
title: Vantrel Studio — Interactive 3D Web Experiences
sourceUrl: https://lusion.co
siteType: Agency & Studio
author: tole
tags: 3d, interactive, agency, portfolio, webgl
---

# Vantrel Studio — Interactive 3D Web Experiences

> Rendered-motion capture completed at 1440x900 and 390x844. Timings in §8A marked as rendered capture are measured from that session; other rows remain measured stylesheet values, and anything not observed in either source is marked "not recorded" rather than estimated.

## Role

You are a senior creative developer building a single-page marketing site for Vantrel Studio, a fictional award-style studio that designs 3D visual storytelling and interactive web experiences for brands. You care about the feeling of the page as much as its layout: a full-screen animated canvas behind everything, oversized grotesque typography, hairline rules, small monospace labels, and project tiles that behave like physical objects rather than flat cards.

## Goal

Recreate the reference homepage's structure, visual character, and measured motion as a fictionalised replica: a fixed header with a full-screen menu, a canvas hero with one large statement line, a showreel section, a twelve-project featured-work grid, an approach section with a "tunnel" headline moment, a closing call to action, a dense footer, and a scroll-driven "next page" tail. All brand names, project names, people, places, prices, and copy in your build must be invented; only the design system and motion character carry over.

## Rules

- One page only. Navigation items may exist as labels, but no additional pages need to be built.
- Every image, video, and 3D scene is a labelled placeholder box (for example "Placeholder: showreel poster, 16:9") with a flat fill from the palette; never hotlink or invent external media URLs.
- Contact addresses use the `.example` suffix only, for example `hello@vantrel.example`.
- Use at most the seven measured colours listed in §1. Do not introduce extra hues for hover states, badges, or charts.
- Type is described by character, not by proprietary family name: a clean grotesque sans for display and body, and a monospace for labels, counters, and metadata.
- Never add a cookie banner, consent bar, newsletter popup, or marketing modal. A newsletter field appears only as an inline form in the menu and footer, exactly as specified.
- Motion timings must match §8A where a measured value exists. Where §8A says "not recorded", choose a restrained default and do not present it as measured.
- Respect `prefers-reduced-motion`: freeze the canvas scene, disable looping arrow/text cycles, and make reveals instant.
- Keep the page usable with the canvas disabled: all copy, project tiles, and calls to action must remain readable on the off-white ground.

# Replica Specification

## §1 Palette and type

Measured colours (the only seven permitted):

- Off-white ground: `#f0f1fa` — the page background and the light surface behind most sections.
- White: `#ffffff` — raised surfaces, menu panel, and text on dark areas.
- Black: `#000000` — primary text, hairlines at full strength, and the darkest section grounds.
- Grey-blue: `#2b2e3a` — secondary dark surface, circular icon buttons, and muted panels.
- Header blue: `#0016ec` — the accent used by the header call-to-action hover and active states.
- Signal green: `#c1ff00` — a sparing highlight for dots, markers, and small status details; never a large fill.
- Dark white: `#e4e6ef` — dividers, tile placeholders, and quiet panel fills on the off-white ground.

The overall impression is light and airy at rest — off-white ground, black type — with saturated blue and acid green used in pinpoints, and near-black reserved for the closing and footer zones so the page darkens as it ends.

Typography: a grotesque sans with tight letter-spacing for headlines, set very large and often spanning the full measure in two stacked lines; the same sans at text sizes for paragraphs with generous line-height. A monospace face handles eyebrows, project metadata, counters, footer labels, and button microcopy, usually uppercase with slight tracking. Headline lines are frequently split into two physical lines with independent reveal behaviour, so build headlines as stacked line elements, not single wrapped blocks.

Layout constants measured from the stylesheet: a 12-column grid with a 2vw gutter, horizontal page padding of `max(5vw, 40px)`, vertical section padding clamped between 30px and 50px, and a global corner radius of 20px on panels, tiles, and the menu surface. Small plus/cross decorations sit at section corners and around the reel frame — tiny crosshair marks that reinforce the technical, lab-like character.

## §2 Preloader

The page opens behind a preloader showing a large percentage counter built from three digit columns, each digit rolling vertically as the value climbs, with six small zero glyphs in the initial state. The counter is monospace and oversized, centred or anchored low on an off-white field. When loading completes the preloader exits and the hero statement reveals. The exit choreography and counter duration were not captured in a rendered session, so they are not recorded; implement a clean fade/slide exit and do not claim a measured timing. The preloader must never block content if assets fail: add a hard timeout that dismisses it.

## §3 Header and full-screen menu

A fixed header floats over the canvas. Left: the studio wordmark as a compact SVG-style logo lockup. Centre: contextual space that can host a "back" pill when a project detail state is active. Right: a sound toggle, a "Let's talk" pill button with a small dot and arrow, and a "Menu" button with two dots that morphs its label to "Close" when open.

Opening the menu reveals a full-screen panel on the white surface with four oversized navigation rows — Home, About us, Projects, Contact — each row carrying a background wash, an inner text layer, a cloned text layer for a rollover effect, and a small arrow glyph. Below the rows sit a newsletter block ("Subscribe to our newsletter" over two lines, with an inline email field, arrow submit, and a feedback message line), a "Let's talk" block, and a playful "Labs" row with a small mascot mark and duplicated label layers. Menu rows use the measured colour and transform transitions in §8A; the panel's own open/close timing is not recorded. The header call-to-action fills with header blue on hover in hover-capable environments.

## §4 Hero

The hero is a full-viewport stage: a WebGL canvas fills the screen behind the UI layer, carrying an abstract animated 3D scene (placeholder: a labelled full-bleed canvas area with a slow-moving abstract form; the exact scene content is not recorded). Over it, one large statement headline in the grotesque sans reads, in your fictional copy, along the lines of "We create 3D visual storytelling and interactive web experiences that help brands stand out". The headline sits low-left with the canvas visual occupying the remaining space. A "scroll to explore" prompt with a small animated arrow and four corner crosses anchors the bottom of the viewport. The scroll prompt arrow and its label use the measured 3000ms looping keyframe cycles in §8A. Canvas motion, pointer parallax, and headline reveal timing are not recorded.

## §5 Showreel section

A two-line display headline — fictional copy such as "Bold Ideas," / "Brought to Life" — introduces the reel. Beside or below it, a paragraph explains the studio's blend of design, motion, 3D, and development, followed by an "Our Approach" text link with a dot and arrow. The centrepiece is a large rounded video frame (20px radius) decorated with crosshair marks at its corners and edges, a thumbnail placeholder, a title line, and a circular "Play Reel" watch button with its own background disc and play glyph. Activating play opens a full-screen video overlay (see §9). The frame scales and its decorations shift on scroll in the reference; the exact scroll-linked values are not recorded, so use a gentle scale/translate tied to scroll progress without claiming measured numbers.

## §6 Featured work

A section header pairs the display title "Featured Work" with a short disclaimer paragraph about immersive experiences for ambitious teams. Below, a grid of twelve project tiles. Each tile contains a media placeholder area, a footer with two lines — line one the project name, line two a monospace metadata string of disciplines separated by bullet points (for example "concept • web • design • development • 3d • animation") with a small arrow icon — and the whole tile is one large target. Invent twelve fictional projects across categories such as an AI assistant launch, a motion-design tool, a botanical brand world, a swap platform, a dream-machine configurator, a synthetic-human demo, a spatial-computing showcase, a marketplace, an event site, a playful game world, and a drinks experience. Discipline strings vary per tile: some omit "concept", one is illustration/motion/video only, one adds "web3", one is "AR • development • 3d". Tiles reveal on scroll and respond to hover with the measured transform and colour transitions; per-tile stagger values are not recorded. A centred "See all projects" pill with dot and arrow closes the section.

## §7 Approach and tunnel headline

A statement section headed, in fictional copy, "Where Creative Ideas Become Immersive Experiences", followed by two paragraphs: one rejecting trend-chasing in favour of distinctive, memorable work, and one describing a process that blends creative direction, 3D craft, and interactive development. Then the page's signature moment: a three-line tunnel headline — "Step into a new world / and let your / imagination run wild" — flanked by two image placeholders, one entering and one exiting, suggesting passage through a portal as the visitor scrolls. The scroll-linked tunnel behaviour is not recorded; implement a pinned or progress-driven scale/translate approximation and label it as such in code comments. Keep the copy fully readable if the effect is disabled.

## §8 Closing call to action and footer

The end section darkens. A subtitle asks, in fictional copy, "Is your big idea ready to go wild?", above a huge two-line link headline "Let's work / together!" decorated with corner ornaments top, bottom-left, and bottom-right, plus crosshair marks. Beneath it, a repeating "CONTINUE TO SCROLL" marquee-style strip with small arrows loops as the visitor keeps scrolling; its loop timing is not recorded.

The footer sits on the darkest ground with: a fictional studio address block (invented street, city, and postcode — never a real address); social rows for three networks, each with a small arrow glyph; "General enquiries" and "New business" blocks with `.example` email links; an inline newsletter form mirroring the menu's; and a bottom bar with a copyright line for the fictional studio, a "R&D" labs link, a "Built by" tagline, and a back-to-top control. Footer links use the measured 500ms colour transition.

After the footer, a scroll-navigation tail invites the visitor onward: a subtitle ("Keep scrolling to learn more"), the next page name ("About Us"), a progress bar that fills with continued scroll, an arrow, and crosshair line decorations. Filling the bar would transition to the next page in the reference; in this replica it may simply complete and reset, since only one page is built. Its fill timing is not recorded.

## §8A Motion Table

Evidence priority used here: rendered capture first, then measured stylesheet values, then script literals, then impression. A rendered capture at 1440x900 (6 genuine animation events) and 390x844 (7 genuine animation events) confirmed the looping scroll-prompt arrow and label cycles below and one 300ms transform transition on mobile; the page reported a document height equal to the viewport in both passes, so scroll-linked effects were not observed and remain "not recorded". Durations are given in milliseconds.

| Trigger | Element | Effect | Duration | Easing | Evidence |
|---|---|---|---|---|---|
| Hover / state change | Links and footer rows | Colour change | 500ms | default | Measured stylesheet |
| Hover | Tiles, buttons, menu rows | Transform shift | 400ms | cubic-bezier(.4,0,.1,1) | Measured stylesheet |
| Hover | Small controls and icons | Transform shift | 300ms | cubic-bezier(.4,0,.1,1) | Measured stylesheet |
| Hover | Menu rows and pills | Background wash plus transform | 500ms background, 400ms transform | cubic-bezier(.35,0,0,1) | Measured stylesheet |
| Hover | Compact buttons | Background change | 200ms | cubic-bezier(.35,0,0,1) | Measured stylesheet |
| Close | Menu / overlay layers | Transform and opacity out, after a variable close delay | 500ms | cubic-bezier(.4,0,.1,1) | Measured stylesheet |
| Hover / reveal | Large panels | Transform shift | 600ms | cubic-bezier(.35,0,0,1) | Measured stylesheet |
| Hover | Fine interactive details | Transform shift | 300ms | cubic-bezier(.16,1,.3,1) | Measured stylesheet |
| Loop | Scroll prompt arrow | Drops 1em by the 33% mark, holds, repeats | 3000ms, infinite, delays of 0ms and 300ms on paired arrows | cubic-bezier(.1,0,.1,1) per keyframe | Rendered capture (desktop and mobile) + measured stylesheet keyframes |
| Loop | Scroll prompt label | Drops 1.5em by the 33% mark, holds, repeats | 3000ms, infinite, 200ms delay | cubic-bezier(.1,0,.1,1) per keyframe | Rendered capture (desktop and mobile) + measured stylesheet keyframes |
| Interaction (mobile capture, hover/click pass) | Pseudo-element (::before) of an interactive control | Transform transition | 300ms | cubic-bezier(.4,0,.1,1) | Rendered capture (mobile only) |
| Load | Preloader counter and exit | Digit roll, then reveal | not recorded | not recorded | No rendered capture |
| Load / pointer | Hero canvas scene | 3D scene motion and parallax | not recorded | not recorded | No rendered capture |
| Scroll | Reel frame, tiles, tunnel headline | Scroll-linked scale/translate and reveals | not recorded | not recorded | No rendered capture |
| Click | Menu open/close panel | Full-screen panel transition | not recorded | not recorded | No rendered capture |
| Scroll | "Continue to scroll" strip and next-page progress bar | Loop and fill | not recorded | not recorded | No rendered capture |

Script literals were checked and yielded no usable duration/easing pairs for page motion, so no script-derived timings are claimed.

## §9 Video overlay

Playing the reel opens a full-screen overlay: the video placeholder centred, a play/pause button, a mute button, a progress track with an active fill and background rail, a mobile close button, and a custom cursor disc with a glyph that follows the pointer over the video. Labels "PLAY" and "MUTE" appear as overlay microcopy. Overlay open/close and cursor-follow timings are not recorded. The overlay must be dismissible by keyboard and must return focus to the watch button.

## Responsive

Measured breakpoints in the stylesheet: 1200px, 1000px, 812px (the dominant mobile switch, used far more than any other), 560px, 480px, 400px, and 380px, plus an ultra-wide rule at a 21/9 aspect ratio, hover-capability guards, and short-viewport rules at 650px height. Honest limits: these breakpoints are measured from the stylesheet only. A rendered mobile capture confirmed the §8A loop timings at 390px wide but did not verify layout, so the exact small-screen arrangement — tile stacking order, headline scaling, menu layout, and canvas behaviour at 390px wide — is not verified. Implement sensibly: single-column tiles under 812px, headline sizes clamped down, header reduced to logo plus menu button, the "Let's talk" pill shortened or hidden, and the reel frame keeping its radius and crosshair decorations. Verify against a real rendered capture before claiming fidelity at mobile sizes.

## What does not exist

- No cookie banner, consent bar, or privacy popup anywhere on the page.
- No pricing table, checkout, cart, or account system.
- No blog index, article pages, or search.
- No testimonial carousel or logo wall in the measured homepage structure.
- No additional built pages: About, Projects, and Contact exist only as menu labels and as the next-page tail's destination name.
- No real photography or video: every media area is a labelled placeholder.

## Build

Build a single static page with semantic landmarks: header, nav (menu overlay), main with hero, reel, featured work, approach, and closing sections, footer, and the scroll-navigation tail. Layer order: canvas fixed behind, UI layer above, header above that, menu and video overlays on top. Use CSS custom properties for the seven palette colours, the 2vw grid gutter, page padding, and the 20px radius. Implement the measured transitions exactly as tabled, the two 3000ms keyframe loops for the scroll prompt, and restrained approximations — clearly commented as unmeasured — for canvas motion, scroll-linked effects, and overlay transitions. All twelve project tiles, the newsletter forms (with inline feedback text, no submission), and the sound toggle (a visual state only) must be keyboard operable with visible focus states in header blue.

## Verify

- Palette audit: search the built styles for hex values; only the seven colours in §1 may appear.
- Copy audit: no real brand, project, person, place, or email from the reference appears anywhere; emails end in `.example`.
- Motion audit: every timed transition matches §8A; nothing labelled "not recorded" is presented as measured.
- Structure audit: header, menu with four rows, hero with scroll prompt, reel with watch button, twelve tiles with discipline strings, approach with tunnel headline, closing call to action, footer, next-page tail, video overlay.
- Responsive audit: check 1440px and 390px widths for overlap and readability, remembering mobile fidelity is unverified against the reference.
- Accessibility audit: keyboard path through menu, tiles, forms, and overlay; reduced-motion mode freezes loops and canvas; content readable with canvas removed.
- Capture status: rendered capture backs the §8A rows marked as such; rows still marked "not recorded" were not observed in that session and must not be presented as measured.
