---
title: Cathode Workbench
sourceUrl: https://bryangarage.dev/
siteType: Portfolio
author: agot
tags: portfolio, 3d scene, terminal, product design, interactive
---

# Cathode Workbench

## Role

You are a senior front-end engineer and interaction designer building a single-page portfolio that behaves like a small, explorable room. You will reproduce the layout, section order, interaction states, and measured motion values in this specification, using only the fictional brand, person, projects, employers, places, and copy given here. Every image, render, photograph, and screen capture is a labelled placeholder box with fixed dimensions and a caption; do not hotlink media, do not invent image addresses, and do not use a real person's likeness.

## Goal

Build "Cathode Workbench", the personal portfolio of Kian Sorel, a senior product designer. The opening view is a dim workshop scene built around a chunky cathode-ray monitor running a playful command line. The premise, stated in the visible intro paragraph, is that software agents draft the work and the designer finishes it by hand. Below the long pinned hero, the page continues with a horizontal work timeline, four numbered projects, two writing notes, and a prototype contact sheet. Linked views cover a project showcase chain, a chart-kit page, a live-DOM annotation tool page, a writing index, one long-form note, and a paper-plane contact form. There is no shop, no price, no account, no checkout, and no newsletter anywhere in the build.

## Rules

1. Use the fictional names and copy in this specification exactly. Do not substitute real brands, real employers, real cities, or real product names.
2. Keep one visually hidden level-one heading on the homepage with the text "Cathode Workbench". The long visible intro paragraph is ordinary paragraph text, never a heading element.
3. The hero is a pinned, scroll-driven scene. Scrolling advances the scene first; the lower sections are reached after the pin releases or through the command menu.
4. Every animation must carry the duration, delay, stagger, and easing stated in the motion table. Do not replace a stated value with a generic fade.
5. Media is always a labelled placeholder box: a solid fill, a 1px dashed inner border, and a centred caption naming what belongs there, for example "Placeholder: monitor render, 1200 by 900px".
6. Contact details use reserved example domains only, written mid-sentence inside parentheses, for example (hello@cathodeworkbench.example). Never print a telephone number or a postal address.
7. No currency symbol and no currency code appears anywhere, because nothing is sold. Counts, years, percentages, and version numbers are the only numerals besides measurements.
8. Keyboard access is mandatory: the command menu opens with the Command-K shortcut, arrow keys travel the showcase chain, Enter focuses a card, and Escape closes every overlay.
9. Honour the reduced-motion branch described in the motion table. With reduced motion requested, ambient loops stop, the ASCII video layer is removed, and reveals become instant state changes.
10. The build is self-contained. It must not reference any external design file, capture tool, or source document.

# Replica Specification

## §1 Palette and type

Colour tokens, used as CSS custom properties:

- `--ink`: #141414, page background and deepest shadow.
- `--panel`: #17181c, raised panels, menu surface, timeline cards.
- `--paper`: #fff1d2, warm paper for sticky notes and the contact sheet.
- `--paper-bright`: #ffe06f, highlighted sticky note and focus accents.
- `--amber`: #ff8a2a, primary call-to-action fill and disk labels.
- `--amber-deep`: #ff7a17, hover state of amber elements.
- `--signal`: #39d98a, terminal success text and live-clock dot.
- `--phosphor`: #3fff6a, terminal caret and typed prompt text.
- `--sky`: #71dbea, secondary links and chart series two.
- `--coral`: #ff5d48, destructive or playful accents, pet badge.
- `--slate`: #263044, chart gridlines and muted borders on dark panels.
- `--mist`: #7d8187, secondary text on dark backgrounds.
- `--note-yellow`: #f4dd6f, default sticky-note fill.

Type system:

- Monospace stack for terminal text, labels, timestamps, and buttons: "Departure Mono", Monaco, "Courier New", monospace. Terminal body is 15px with 1.55 line height; micro-labels are 11px, uppercase, letter-spacing 0.14em.
- Handwritten stack for sticky notes and margin scribbles: a casual marker face with a cursive fallback, 17px, line height 1.35, rotated between -3deg and 3deg per note.
- Serif display for the visible intro paragraph and article headings: an editorial serif with a Georgia fallback. Intro paragraph is 34px on desktop, line height 1.28, maximum width 880px.
- Sans stack for project descriptions and form labels: system sans, 16px, line height 1.6.
- Project numerals (04, 03, 02, 01) are monospace, 13px, colour #7d8187, followed by a category label in the same style.

Spacing rhythm: 8px base unit. Section padding is 96px top and bottom on desktop, 56px on mobile. Content column maximum width is 1240px with 32px side padding on desktop and 20px on mobile. Cards use 18px corner radius; pills use 999px radius; sticky notes use 2px radius with a soft 0 10px 24px shadow at 35 percent black.

## §2 Header chrome

A slim fixed header sits above the scene: left, a monospace wordmark "CATHODE WORKBENCH" at 13px with 0.18em letter-spacing; centre, a terminal-style status pill showing a green dot (#39d98a, 8px circle) and the live local time with a timezone label in the form "14:32:05 — GLASS BAY TIME", updating once per second; right, two text buttons, "JUMP TO" with a Command-K hint chip, and "SAY HI" in amber #ff8a2a. A vertical side tab on the right edge reads "HONOURS" rotated 90 degrees; it is present in the layout but its panel behaviour is not recorded, so render it as a button that opens an empty honours drawer with the heading "Honours" and one line, "Award list placeholder", and give it no invented award names. The header background is transparent over the hero and gains a #17181c fill at 88 percent opacity with a 12px backdrop blur once the pin releases. Header border colour transitions over 150ms with the ease keyword when that fill appears.

## §3 Hero: the workshop scene

The hero occupies a pinned stage of 100vh inside a scroll track of approximately 600vh. The stage shows a dim room: back wall in #141414 with a faint pegboard grid of 24px squares at 6 percent white, a desk surface along the bottom third, and the cathode-ray monitor centred slightly left of middle, roughly 560px wide and 460px tall on a 1920px viewport. The monitor is a labelled placeholder render ("Placeholder: cathode monitor render, 1120 by 920px") with a curved glass overlay carrying scanlines (repeating 3px lines at 8 percent black), a vignette, and a soft phosphor bloom in #3fff6a at 12 percent opacity.

On the monitor screen, a terminal window titled "Workbench CLI v2.4" shows:

- A boot line: "Type help, or ask me anything about Kian."
- Two chunky buttons, "HELP" and "ASK KIAN", 44px tall, monospace 13px, amber fill #ff8a2a with #141414 text for HELP and transparent fill with a 1px #39d98a border for ASK KIAN.
- A tip line in #7d8187: "Tip: it is 1984 somewhere. Try the command screen retro."
- An auto-typed demo prompt that types itself character by character, for example "ask why 'cathode workbench'?", then clears and types the next example. The visitor never needs to type for the demo to run.
- A blinking block caret in #3fff6a after the prompt.

Around the monitor, six sticky notes in #f4dd6f and #ffe06f carry handwritten lines: "Welcome to the bench!", "Tip: leave a note — note hi", "Tip: put on music — radio on", "Tip: too many ideas — panic", "Tip: play a game — play", and "Tip: talk to him — chat on". Each note is 148px wide, padded 14px, rotated between -3deg and 3deg, with a tape strip across the top edge.

A row of five floppy-disk placeholders leans against the monitor base, each 92px square with a label: "Retro System", "Twin Phone", "Cavern Dash", "Multi-Agent", and "whoami". An "Eject the disk" button sits under the drive slot in a disabled state, 40 percent opacity, not focusable. A small desk pet named Pip, a round placeholder sprite 72px across ("Placeholder: desk pet sprite, 144 by 144px"), sits right of the monitor with a coral badge reading "+6". Hovering Pip opens a tip bubble: "Want me to talk back? Type chat on, then click me." with two small buttons, "Nap time" and "Next". The bubble is 240px wide, #fff1d2 fill, #141414 text, 14px radius, with a 10px tail pointing down-left.

The visible intro paragraph overlays the lower-left of the stage once the boot sequence finishes: "CATHODE WORKBENCH by Kian Sorel. Born in Port Lissane, now in Glass Bay by way of Tavira City and Alto Mesa. Ten years in: designing future mobility at Zelva Mobility. Now at Morra Devices through Craftline, and currently building Bench Charts. I believe software is the most malleable medium we have, and agents are the most interesting thing to happen to it." Employer names inside the paragraph are underlined links with a 1px underline offset by 4px; their hover colour moves from #fff1d2 to #ffe06f over 150ms.

Scroll behaviour inside the pin: the first 15 percent of the track runs the boot sequence (screen ignites, terminal lines arrive). From 15 to 55 percent, the camera dollies toward the monitor, scaling the scene from 1.0 to 1.35 while sticky notes drift outward by up to 40px. From 55 to 85 percent, the intro paragraph words arrive in the staggered reveal described in the motion table and the monitor dims to 70 percent brightness. The final 15 percent fades the whole stage to the page background and releases the pin into the work timeline. Reloading the page replays the intro from the boot state; there is no cookie, storage flag, or skip control that suppresses the replay.

## §4 Work timeline

A horizontal timeline band, 420px tall on desktop, scrolls sideways with the page scroll once pinned, or with a drag on touch devices. Entries, left to right:

1. "Senior Product Designer — Zelva Mobility (2022 to 2026)" with a "Case study" link and a lock note, "Password protected, key on request". The case-study content itself does not exist in this build; the link opens a small dialog repeating the lock note and a close button.
2. "Product Designer — Morra Devices via Craftline (Now)".
3. "UX Engineer — Alpen Motors".
4. "UX Designer — Orra Motors".
5. "Multidisciplinary design work — front-end, graphics, motion".
6. "Hardware prototyping — microcontrollers, 3D print, AR, VR, XR".

Each entry is a 320px card on #17181c with a year label in monospace 12px #7d8187, a role line at 20px, and an employer line at 16px. A chevron strip runs along the top of the band: fourteen small chevron glyphs, 12px each, spaced 18px apart, running the wave animation in the motion table with negative delays so the wave is already mid-travel on arrival. Cards enter with opacity 0 to 1 and translateY 16px to 0 over 260ms with cubic-bezier(.22,1,.36,1) when the band first enters the viewport, staggered 60ms per card.

## §5 Projects

Four project rows, numbered in descending order, each row split into a text column (42 percent) and a placeholder media column (58 percent, 16 by 10 ratio, caption naming the project screen). Rows are separated by a 1px #263044 rule and 72px of vertical padding.

- "04 — TOOL, OPEN SOURCE — Bench Charts". Copy: "Component charts built for agent answers. When a tool returns numbers, the answer shows a chart that says what they mean." Tags: "component registry, MIT licence".
- "03 — TOOL, PACKAGE, WORK IN PROGRESS — Pointerworks". Copy: "The live DOM layer for prompt-driven builders. Click what is running, annotate or tweak it visually, and hand your agent the exact change." Tags: "components, typed scripts, tool protocol".
- "02 — PROTOTYPE, MOBILE — Murmur Voice". Copy: "A conversational voice interface: an animated mesh gradient that feels like a voice, glass controls, and swipeable responses." Tags: "native mobile toolkit, WebGL, agent-prototyped".
- "01 — PROTOTYPE, MOBILE — North Dial". Copy: "A signpost that points home. Tilt the phone and the gyroscope swings a giant arrow around a dial of the nearest capitals." Tags: "native mobile toolkit, agent-prototyped".

Row hover: the media placeholder scales from 1.0 to 1.02 over 260ms with cubic-bezier(.22,1,.36,1), the title colour moves from #fff1d2 to #ffe06f over 150ms, and a "View project" pill fades in at the media corner over 160ms. Bench Charts and Pointerworks rows link to their dedicated views in §8 and §9. Murmur Voice and North Dial have no dedicated page in this build; their rows link to the showcase view with that card focused.

## §6 Notes

Two writing rows under the heading "Notes", each row showing a numeral, a title, a month, and a reading time:

- "02 — How the 3D monitor was made — Nov 2026 — 7 min read".
- "01 — The bottleneck was never building — Jul 2026 — 7 min read".

Rows are 88px tall, title at 24px serif, metadata in monospace 12px #7d8187. Hover moves the title 8px right over 200ms with ease-out and shows an arrow glyph at the right edge fading in over 150ms. The first row links to the article view in §10; the second links to the writing index.

## §7 Prototype contact sheet

A strip headed "PROTOTYPE-FIRST — AGENT EXPERIMENTS" with the line "Build the interaction. Put it in motion. Learn what holds up with real behaviour." Below it, a contact sheet of eight frames labelled 00A to 07A in a 4 by 2 grid, each frame a placeholder box with a caption: "The 3D timeline", "The contact prototype: a paper plane over the harbour bridge", "Murmur Voice", "North Dial", "Twin Phone", "Twin game mode", "Pip", and "A sea otter floating on its back in kelp — Gull Cove, 35 degrees 22 minutes north, 120 degrees 51 minutes west". A footer line under the grid reads "scroll to explore, hover to develop". Hovering a frame lifts it 6px, removes a 40 percent grayscale filter, and sharpens its caption colour from #7d8187 to #fff1d2, each property over 250ms with ease-out. The strip ends with a full-width link, "Open Showcase: every project on one 3D timeline", styled as a terminal prompt line, "kian@bench ~ % scroll to run", followed by a quiet award line, "Honourable mention, design awards 2026". There is no copyright line anywhere on the page; do not add one.

## §8 Showcase view

A separate view reached from the contact sheet link or the command menu. Heading level one: "Showcase". Instruction line in monospace 12px: "SCROLL OR LEFT AND RIGHT ARROWS TO TRAVEL — CLICK OR ENTER TO FOCUS". Project cards stand in a shallow 3D chain receding to the right, each card 420px wide and 300px tall, rotated -18deg on the Y axis, spaced 300px apart, on a timeline labelled 2022, 2024, 2025, NOW along the bottom. Cards cover Pointerworks, North Dial, Murmur Voice, Bench Charts, and the two motor-industry roles. ArrowRight pans the chain left by one card spacing over 520ms with cubic-bezier(.22,1,.36,1); the focused card straightens to 0deg, scales to 1.06, and its heading updates above the chain, for example "Pointerworks — Live-DOM editing for agents" or "Murmur Voice — A conversational voice interface". Clicking a card, or pressing Enter while it is focused, opens that project's row or page. A "Back to bench" link returns home.

## §9 Bench Charts view and Pointerworks view

Bench Charts view: heading level one, "A chart in an agent answer should point at the answer." Intro copy: "Bench Charts is a component chart kit made for agent answers. It turns tool results into charts that point at the answer, using a small set of components that a model can assemble without a designer." A question switcher offers two radio options, "Which region ran highest on unit cost in Q2?" and "Did every unit stay inside spec?". Selecting a radio puts the chart area into a loading state (skeleton bars pulsing, see motion table) and then renders a placeholder chart box captioned with the chosen question and three labelled bars in #ff8a2a, #71dbea, and #39d98a. Supporting lines: "Free, open source, MIT licence." and "Built as a component registry, so the pieces drop into any component project." Two links close the view: "Open Bench Charts" and "Source code", both pointing at reserved example addresses written mid-sentence, for example (benchcharts.example) and (code.example).

Pointerworks view: the visually hidden heading reads "Cathode Workbench" and the visible headline reads "I got tired of describing pixels to my agent." Copy blocks: "Pointerworks is the live DOM layer for prompt-driven builders. Click what is running, annotate or tweak it visually, and hand your agent the exact change." Feature list: "Works on live DOM, not screenshots", "Click what is running", "Annotate or tweak it visually", "Hand your agent the exact change". A flow diagram in four labelled boxes: "describe, click, inspect, tweak". Closing line: "Point at the problem, not at the code." A work-in-progress note states the current build runs as a local prototype while annotations and tool transport are being finished.

## §10 Writing index and article view

Writing index: heading level one, "Notes from the bench". The two notes from §6 listed with month and reading time. Footer line: "Writing, 2026", with no copyright symbol.

Article view for "How the 3D monitor was made": heading level one with that title, metadata "Nov 2026, 7 min read", and a theme toggle button labelled "Switch to light mode" that flips the article surface from #141414 to #f8f7f4 and text from #fff1d2 to #17181c over 300ms, then relabels itself "Switch to dark mode". Opening line: "The agent wrote the code that builds the 3D monitor on my home page. I took the last 10 percent into the modelling tool by hand." Section headings in order: "A box that already turned", "One command", "The corners that poked out", "Cut and uncut", "The last 10 percent", "The part that was not the monitor", "What went wrong", "What I actually did". Body copy is invented in the same voice and may cite these figures: 825 lines of modelling script, 45ms response time, 2.4k tokens, 40 percent, 18 minutes of print time, a first monitor aspect of 1.4. One before-and-after figure pair carries an "Enlarge image" button opening a lightbox: dim backdrop at 80 percent black fading in over 200ms, image scaling from 0.96 to 1.0 over 260ms with cubic-bezier(.22,1,.36,1), Escape or backdrop click closes it. Closing line of the article: "The frame is the part I hand off. The finish is the part I keep."

## §11 Contact view

A terminal-styled form over a sky scene placeholder ("Placeholder: harbour bridge sky scene, 1920 by 1080px") with a day and dusk switch in the top-right corner. Dusk is the default: deep indigo sky #263044 with warm window lights. Day switches to a bright sky gradient from #71dbea to #fff1d2. The switch crossfades the scene over 600ms with ease-in-out. The form card is #17181c at 92 percent opacity, 520px wide, 18px radius, monospace labels. Fields: name (optional), email (required), message (required), each 52px tall with a 1px #263044 border that turns #39d98a on focus over 150ms. Submit button: "send" with a right-arrow glyph, amber fill. Helper lines in #7d8187: "A design collaboration, a coffee chat, or just a hello." and "Tip: click anywhere to launch a plane." Clicking anywhere outside the card launches a small paper-plane glyph that arcs across the scene over 2400ms with cubic-bezier(.25,.55,.25,1) and fades out. Submitting with valid fields shows an inline confirmation, "Message queued. Kian replies within two working days." and clears the fields; no message leaves the browser. A plain email alternative is printed under the form mid-sentence, for example (hello@cathodeworkbench.example). There is no level-one heading on this view.

## §12 Command menu

Pressing Command-K, or clicking "JUMP TO", opens a centred command palette, 560px wide, #17181c fill, 16px radius, over a 60 percent black backdrop. Options in order: Showcase, Bench Charts, Writing, Contact, Professional profile, Resume PDF. Each option is a 48px row with a monospace label and a right-aligned hint. Arrow keys move the highlight; Enter navigates; Escape closes. The professional-profile option points at a reserved example address, for example (profile.example). The resume option downloads nothing in this build and shows a toast, "Resume placeholder". Menu opening motion is in the table.

## §8A Motion Table

Source labels rank as follows: CDP rendered values govern where they exist, then CSS measured values, then JS literal values, then live observation. A row marked "not recorded" must be built as an instant state change or a static element; never invent a timing for it. Library guidance for every row: plain CSS transitions and keyframes plus the Web Animations API cover the whole table; a free alternative for scroll-linked work is a small scroll-progress listener driving CSS custom properties, and a free alternative for spring work is a cubic-bezier overshoot curve. Reduced-motion fallback for every row: durations collapse to 0ms, ambient loops are removed, staggered reveals appear in final state, and the ASCII video layer is display none.

| # | Movement | Trigger | Element and property | From to | Duration, delay, stagger | Easing | Scroll behaviour | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Intro word reveal, first wave | Boot sequence completes | Intro paragraph word spans, opacity and translateY | opacity 0 to 1, translateY 14px to 0 | 950ms each, delays from 900ms, stagger 50ms per word | cubic-bezier(.22,1,.36,1) | Runs once inside the pin; replayed on reload | CDP rendered |
| 2 | Intro word reveal, second wave | First wave reaches its midpoint | Remaining intro word spans, opacity and translateY | opacity 0 to 1, translateY 10px to 0 | 750ms each, delays from 3100ms, stagger 55ms per word | cubic-bezier(.22,1,.36,1) | Runs once inside the pin; replayed on reload | CDP rendered |
| 3 | Terminal caret blink | Always while terminal is visible | Block caret, opacity | opacity 1 to 0, stepped | 1100ms, infinite | step-end | Unaffected by scroll | CDP rendered |
| 4 | Showcase caret blink | Showcase link in view | Prompt caret after the scroll-to-run line, opacity | opacity 1 to 0, stepped | 1100ms, infinite | step-end | Unaffected by scroll | CDP rendered |
| 5 | Header terminal pulse | Always | Status pill dot, scale and opacity | scale 1 to 1.35, opacity 1 to 0.55 | 1400ms, infinite | linear | Unaffected by scroll | CDP rendered |
| 6 | Intro stamp time entry | Boot sequence | Timestamp stamp, opacity and translateY | opacity 0 to 1, translateY 6px to 0 | 500ms, delay 0ms | linear | Inside the pin | CDP rendered |
| 7 | Intro stamp separator pulse | After stamp entry | Stamp separator glyph, opacity | opacity 0.35 to 1 | 1000ms, infinite | linear | Inside the pin | CDP rendered |
| 8 | Intro stamp placeholder shimmer | Before stamp content loads | Stamp placeholder bar, background position | position 0 percent to 100 percent | 1200ms, infinite | linear | Inside the pin | CDP rendered |
| 9 | Monitor glass flicker | Always | Glass overlay, opacity | opacity 0.94 to 1 with irregular steps | 4000ms, infinite | linear | Unaffected by scroll | CDP rendered |
| 10 | No-signal roll | Boot, before terminal locks | Screen noise band, translateY | translateY -100 percent to 100 percent | 1600ms, once per boot | linear | Inside the pin | CDP rendered |
| 11 | Scene roll band | Ambient loop | Wall light band, translateX | translateX -20 percent to 120 percent | 7000ms, infinite | linear | Unaffected by scroll | CDP rendered |
| 12 | Cabinet base nudge | Ambient loop | Monitor base, translateX | translateX 0 to 3px and back | 7000ms, delay 3000ms, infinite | linear | Unaffected by scroll | CDP rendered |
| 13 | Drive slot height settle | Disk inserted state | Drive slot, height | height 6px to 14px | 380ms, delay 0ms | cubic-bezier(.3,1.7,.5,1) | Unaffected by scroll | CDP rendered |
| 14 | Header border colour | Pin releases | Header borders, border colour | transparent to #263044 | 150ms | ease | Scroll-triggered state change | CDP rendered |
| 15 | Timeline chevron wave | Always in band | Fourteen chevrons, opacity and translateY | opacity 0.25 to 1, translateY 0 to -3px | 1050ms each, negative delays in 250ms steps, infinite | linear | Band scrolls sideways; wave continues | CDP rendered |
| 16 | Room entry | First paint | Scene layers, opacity | opacity 0 to 1 | 260ms, both fill | ease-out | Before pin travel | CSS measured |
| 17 | Retro screen welcome | Command screen retro | Welcome banner, clip reveal | hidden to shown in 3 steps | 240ms, both fill | steps(3,end) | Unaffected by scroll | CSS measured |
| 18 | Cell grid entry | Boot sequence | Pegboard cells, opacity | opacity 0 to 1 | 120ms per cell group | ease-out | Inside the pin | CSS measured |
| 19 | Pet fog breathe | Ambient loop | Fog sprite behind Pip, scale and opacity | scale 1 to 1.08, opacity 0.5 to 0.8 | 5200ms, both fill, infinite alternate | ease-in-out | Unaffected by scroll | CSS measured |
| 20 | Pet fog rise | Ambient loop | Fog sprite, translateY | translateY 8px to -8px | 5200ms, both fill, infinite | cubic-bezier(.2,.7,.3,1) | Unaffected by scroll | CSS measured |
| 21 | Wall breathe | Ambient loop | Back wall gradient, opacity | opacity 0.85 to 1 | 34000ms, infinite | ease-in-out | Unaffected by scroll | CSS measured |
| 22 | Dust motes | Ambient loop | Mote sprites, translate and opacity | drift 24px diagonally, opacity 0 to 0.6 to 0 | 12000ms, infinite | ease-in-out | Unaffected by scroll | CSS measured |
| 23 | Dock pan | Ambient loop | Desk edge highlight, background position | position 0 to 200px | 8000ms, infinite | linear | Unaffected by scroll | CSS measured |
| 24 | Highlight sweep | Ambient loop | Monitor bezel highlight, translateX | translateX -100 percent to 200 percent | 8000ms, infinite alternate | ease-in-out | Unaffected by scroll | CSS measured |
| 25 | Link colour hover | Pointer hover | Text links, colour | #fff1d2 to #ffe06f | 150ms | ease | None | CSS measured |
| 26 | Border colour hover | Pointer hover | Cards and inputs, border colour | #263044 to #39d98a | 150ms to 180ms | ease | None | CSS measured |
| 27 | Background hover | Pointer hover | Buttons, background colour | #ff8a2a to #ff7a17 | 150ms to 180ms | ease | None | CSS measured |
| 28 | Opacity reveal | Element enters viewport | Section blocks, opacity | opacity 0 to 1 | 160ms to 250ms | ease-out | Intersection triggered, once | CSS measured |
| 29 | Transform lift | Pointer hover | Project media and cards, transform | scale 1.0 to 1.02 or translateY 0 to -6px | 260ms | cubic-bezier(.22,1,.36,1) | None | CSS measured |
| 30 | Scale press | Pointer down | Buttons, scale | scale 1.0 to 0.97 | 200ms | ease-out | None | CSS measured |
| 31 | Command menu open | Command-K or JUMP TO click | Palette, opacity and scale | opacity 0 to 1, scale 0.97 to 1.0 | 180ms | cubic-bezier(.22,1,.36,1) | Page scroll locked while open | CSS measured |
| 32 | Toast entry | Resume option chosen | Toast, opacity and translateY | opacity 0 to 1, translateY 8px to 0 | 240ms | cubic-bezier(.22,1,.36,1) | None | CSS measured |
| 33 | Pet tip bubble | Hover Pip | Bubble, opacity and scale | opacity 0 to 1, scale 0.94 to 1.0 | 200ms | cubic-bezier(.3,1.4,.5,1) | None | Live observed, timing from CSS family |
| 34 | Showcase chain pan | ArrowRight or ArrowLeft | Card chain, translateX | one 300px spacing per press | 520ms | cubic-bezier(.22,1,.36,1) | Horizontal travel replaces page scroll in this view | Live observed, timing from CSS family |
| 35 | Chart loading skeleton | Radio question switch | Skeleton bars, opacity | opacity 0.35 to 0.8 | 1200ms, infinite | ease-in-out | None | CSS measured |
| 36 | Lightbox open and close | Enlarge button, Escape | Backdrop opacity, image scale | opacity 0 to 1, scale 0.96 to 1.0 | 200ms backdrop, 260ms image | ease-out and cubic-bezier(.22,1,.36,1) | Page scroll locked while open | Live observed, timing from CSS family |
| 37 | Article theme switch | Theme toggle click | Article surface and text colour | dark pair to light pair | 300ms | ease | None | Live observed, timing from CSS family |
| 38 | Contact sky switch | Day and dusk toggle | Sky scene, opacity crossfade | dusk layer to day layer | 600ms | ease-in-out | None | Live observed, timing from CSS family |
| 39 | Paper plane arc | Click outside contact card | Plane glyph, translate along arc, opacity | bottom-left to top-right, opacity 1 to 0 | 2400ms | cubic-bezier(.25,.55,.25,1) | None | CSS measured family |
| 40 | Spring micro-interactions | Various presses and drags | Small controls, transform | rest to pressed with overshoot | stiffness 100 to 550, damping 10 to 32, exact pairing per control not recorded | spring | None | JS literal |
| 41 | Short JS transitions | Various state changes | Panels and labels, opacity and transform | state A to state B | 120ms, 150ms, 200ms, 300ms, 450ms, 800ms values present, element mapping not recorded | cubic-bezier(.22,1,.36,1), cubic-bezier(.25,.1,.35,1), cubic-bezier(.4,0,.1,1) | Mixed | JS literal |
| 42 | JS stagger values | List entries | List items, opacity and translateY | opacity 0 to 1, translateY 8px to 0 | stagger 35ms and 45ms values present, element mapping not recorded | cubic-bezier(.22,1,.36,1) | Intersection triggered | JS literal |
| 43 | Disk drag to drive | Drag a floppy disk | Disk position | not recorded | not recorded | not recorded | not recorded | Not recorded |
| 44 | Cavern Dash game | Run button | Game canvas | not recorded | not recorded | not recorded | not recorded | Not recorded |
| 45 | Radio and vinyl playback | Play buttons | Audio state and disk spin | not recorded | not recorded | not recorded | not recorded | Not recorded |
| 46 | Terminal help and ask commands | Typing in terminal | Terminal output lines | not recorded | not recorded | not recorded | not recorded | Not recorded |
| 47 | Honours drawer content motion | Side tab click | Drawer, transform | not recorded | not recorded | not recorded | not recorded | Not recorded |
| 48 | Resume download | Menu option | File delivery | not recorded | not recorded | not recorded | not recorded | Not recorded |

Ambient pixel check for calibration: across a roughly 2 second window on the resting hero, about 2.49 percent of sampled pixels changed, concentrated in the auto-typed terminal prompt, the live clock, and faint screen shimmer. The room, notes, and disks stay still at rest. Match that restraint: no idle bouncing, no parallax drift without scroll input.

## Responsive

Desktop reference viewport is 1920 by 1000px. At 390 by 844px the page must show no horizontal overflow: document scroll width equals the 390px viewport width. The visually hidden heading computes to 34px at that width and stays hidden. Mobile rules: hero stage keeps 100vh with the monitor scaled to 92 percent of viewport width; sticky notes shrink to 112px and two of the six notes hide below 480px; the intro paragraph drops to 24px with 1.35 line height; the timeline band becomes a native horizontal swipe strip with 260px cards; project rows stack text above media with 40px gaps; the contact sheet becomes 2 columns; the command palette becomes full-width with 16px side margins; the contact form card becomes full-width with 20px side margins. Breakpoints: 1100px, 900px, 700px, and 480px. Touch targets stay at least 44px tall. The pinned hero track shortens to approximately 400vh on mobile so the lower sections remain reachable.

## What does not exist

- No prices, no currency, no shop, no cart, no checkout, no payment step.
- No copyright line and no legal entity name anywhere.
- No email address printed as a mailto link on the homepage, no telephone number, no postal address, no booking link.
- No cookie banner and no consent dialog.
- No password-protected case-study content; only the lock note and dialog exist.
- No dedicated Murmur Voice or North Dial page; only showcase focus states and contact-sheet frames.
- No working game, radio, or vinyl playback; those controls are presentational, with motion not recorded.
- No account creation, sign-in, or form submission that leaves the browser.

## Build

Build as a component-based single-page application with client-side routing for the six views: home, showcase, bench-charts, pointerworks, writing index plus article, and contact. The 3D room may be a layered 2D composition of placeholder renders with CSS transforms; a WebGL scene is optional and must degrade to the layered version when unavailable. Scroll pinning uses a sticky stage inside a tall track, with scroll progress written to CSS custom properties once per animation frame. The intro word reveal uses the Web Animations API so the 950ms and 750ms waves with 50ms and 55ms staggers match the table exactly. Terminal auto-typing uses a timer at 55ms per character with a 900ms pause between example prompts. The live clock updates once per second from the visitor timezone and labels itself with a fictional place name from §2. All placeholder media boxes carry role img and an aria-label matching their caption. Focus outlines are 2px solid #ffe06f with 2px offset on every interactive element.

## Verify

1. Homepage has exactly one level-one heading, visually hidden, reading "Cathode Workbench", and the intro paragraph is a paragraph element.
2. Reload replays the boot and both word-reveal waves; measured stagger is 50ms in the 950ms wave and 55ms in the 750ms wave.
3. Command-K opens the palette, arrow keys move the highlight, Escape closes it, and each option navigates or toasts as specified.
4. Showcase ArrowRight pans the chain one spacing in 520ms and updates the focused heading; clicking the Murmur Voice tab focuses that card.
5. Bench Charts radio switch shows the loading skeleton, then the chart placeholder for the chosen question.
6. Article theme toggle flips surface and text colours and relabels itself; lightbox opens from Enlarge image and closes on Escape.
7. Contact sky switch crossfades day and dusk; clicking outside the card launches the plane; valid submit shows the confirmation and sends nothing.
8. At 390 by 844px there is no horizontal overflow and every touch target is at least 44px tall.
9. With reduced motion requested, ambient loops stop, the ASCII layer is removed, and reveals land in final state instantly.
10. Search the finished build for currency symbols, telephone numbers, postal addresses, and real brand or place names; every search returns zero results outside the reserved example addresses.
