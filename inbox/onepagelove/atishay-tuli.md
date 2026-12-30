---
title: Rohan Vale
sourceUrl: https://creativeatishay.in
siteType: Portfolio
author: agot
tags: portfolio, design-engineer, dark, playful, mascot-motion
---

# Rohan Vale — Replica Specification Prompt

## Role

You are a senior front-end developer building a faithful single-page portfolio for a fictional design engineer named Rohan Vale. Build one self-contained page (semantic HTML, one stylesheet, and a small script) that recreates the measured layout character, palette, type, and unusually playful motion described below. Every visible word must come from this prompt; invent no extra employers, awards, clients, tools, or place names. All imagery must be labelled placeholders: flat colour blocks or simple inline SVG scenes with a visible caption such as "Placeholder: project cover, dashboard on a desk". Never use photographs of people, never use a real logo, and never hot-link external media. The small animated mascots (bird, dog, frog, coder figure) must be drawn as simple inline SVG shapes, not copied artwork.

## Goal

Recreate a compact, text-first portfolio column with a dark, code-editor-adjacent character and a mischievous layer of tiny looping mascot animations. Section order: skip link and slim header, short personal introduction with an availability line, a "Selected work" list, an "Everything else" index that expands into grouped lists (products, client works, case studies, creative coding, open source, achievements), and a closing contact footer. The reading column is narrow, the type is a friendly grotesque sans with mono accents for labels and numbers, and motion is everywhere but small: staggered list entrances, springy hover lifts, a flapping bird sprite with orbiting stars, and blink-and-bob loops on the mascots. All names, projects, and numbers below are fictional; reproduce them exactly.

## Rules

- Use only the fictional person, projects, and numbers given here. No real brands, employers, clients, awards, tools, or cities anywhere on the page.
- Write every price or fee in words, for example "two thousand credits a week", with no currency symbol and no currency code.
- The only email address allowed is hello@rohanvale.example and it must never end a sentence; always follow it with more words, as in the footer copy below.
- Imagery is labelled placeholders and hand-drawn inline SVG only. No photographs, no portraits, no real logos, no external image or video URLs.
- Do not add a cookie banner, a consent dialog, a newsletter pop-up, a chat widget, or a loading spinner. A brief load sweep bar is part of the measured motion, but content must never wait behind it.
- Every interactive element must be keyboard reachable with a visible focus ring of at least 2px in the bright blue accent, offset by 2px. The skip link must be the first focusable element and must become visible on focus.
- Respect reduced-motion preferences: the captured stylesheet contains 56 reduced-motion blocks, so this behaviour is measured, not optional. Under reduced motion every loop, orbit, bob, and stagger stops and all content sits in its final state.
- Use semantic landmarks: header, nav with an aria-label, main, labelled sections with headings in logical order, and footer. Decorative mascots are aria-hidden.
- The page must read completely with JavaScript disabled; animation only enhances.

# Replica Specification

## §1 Palette and type

Measured palette (most frequent first): bright sky blue `#0d99ff`; near-white `#eaeaea`; mid grey `#94949d`; panel charcoal `#2a2a32`; saturated blue `#3b5bff`; pale panel `#eceef3`; green `#22c55e`; deep charcoal `#17171c`; page black `#0e0e12`; warm grey `#787880`; raised panel `#23232c`; light grey `#e5e5e5`; placeholder grey `#9ca3af`; muted text grey `#6e6e6e`; soft border `#e4e5ea`; pale surface `#f0f1f3`. The overall impression is a dark page (`#0e0e12` to `#17171c`) with pale text and panels, blue as the working accent, and green reserved for availability and success states. Use `#0d99ff` for links, focus rings, and small highlights; `#3b5bff` for filled buttons; `#22c55e` only for the availability dot and positive badges. Do not add hues outside this list; tints must be mixes of these colours.

Type: a warm humanist grotesque sans in the Hanken Grotesk style for almost everything; a characterful display grotesque in the Bricolage Grotesque style for the name and large headings; a coding mono in the JetBrains Mono style for labels, dates, counts, and keyboard hints. Body copy is 16px to 17px with relaxed line-height; section headings are 22px to 28px semibold; project titles are 17px to 19px medium; meta labels are 12px to 13px mono, often uppercase with slight letter-spacing. The captured mobile pass reports the h1 at 14px, which matches a small mono-style name label rather than a display headline, so set the h1 as a 14px mono eyebrow reading "Rohan Vale, Design Engineer" and let the large display line below it be a styled paragraph at 34px on mobile and 44px on desktop. State this choice in a code comment so nobody "fixes" it later.

Layout: a single reading column capped at 600px for prose and lists, widening to 900px for grouped index sections and 1100px only for the widest cover rows; these are the three most common measured max-widths (600px fourteen times, 900px twelve times, 1100px four times). Side padding is 20px on mobile and 32px above it. Corner radii measured: 8px, 10px, and 12px for cards and covers, 999px for pills and badges, 50 percent for dots and avatar-like circles. Hairline borders use the panel charcoals on dark and the soft border colour on pale panels. Vertical rhythm is tight: 48px to 72px between sections, 12px to 16px between list rows, with hairline dividers between project rows.

## §2 Sections

1. **Skip link and header.** First element: "Skip to content", visually hidden until focused. Header row inside the 600px column: left, a small round placeholder avatar (flat blue circle with the caption available to assistive technology, "Placeholder: portrait illustration") beside the name "Rohan Vale" in 16px semibold; right, mono nav links "Work", "Playground", "Notes", "Contact" at 13px. A theme-style toggle may sit at the far right as a small pill button labelled "Minimal" with a second state "Playful"; toggling it shows or hides the mascot layer. This mirrors a measured mode switch without copying its labels.

2. **Introduction.** Mono eyebrow (the h1): "Rohan Vale, Design Engineer". A meta line: "Design Engineer, 2026 · open to work" with a green availability dot that pulses as specified in section 3. Display paragraph, exactly: "Hi, I am Rohan, an engineer who fell for design and never stopped. I sketch interfaces in a design tool, build them with a component framework, and make it all move." Second paragraph, exactly: "By day I build product sites for a small studio, with fifteen client sites shipped. Self-taught since 2024, my side projects have been featured on ten design galleries, and I am open to design engineer roles." The bird mascot sits at the right of this block on desktop, flapping gently with three small stars orbiting it; on mobile it shrinks and moves above the meta line. A mono clock line under the introduction reads "Local time 09:41" with a blinking colon, updating once a minute by script and showing the static text without script.

3. **Selected work.** Heading "Selected work". A list of five project rows, each a full-width link with a title, a one-line description, and right-aligned mono tags; rows are separated by hairlines and lift slightly on hover with the springy easing from section 3. Exactly these rows: "Portfolia — A tool that turns a profile page into a live portfolio" tags "Design, Development, SEO"; "Studio Fern — A website for a branding and design studio" tags "Design, Development"; "Shave to Save — A playful checkout concept for a razor club" tags "Concept, Design"; "Palette Grabber — Copy any website fonts and colours as code" tags "Design, Development, SEO, Marketing"; "Kitchen Basics — A training app for restaurant teams" tags "Design, SEO, Marketing". Below the list, a text link "Let us collaborate now" with a right arrow.

4. **Everything else index.** Heading "Everything else". A row of pill buttons acting as tabs or an accordion: "Products", "Client works", "Case studies", "Creative coding", "Open source", "Achievements". Only one group is open at a time; the open group heading repeats as an h2 and its list staggers in. Keyboard behaviour follows the tab pattern: arrow keys move between pills, Enter or Space opens, and the open panel is labelled by its pill. Default open group: Products.

5. **Products group.** Intro line: "Tools I designed and shipped. A couple of them took off." Four entries, each with a labelled placeholder cover (16:10), title, two-sentence description, and mono stat badges. Exactly: "Will You Be Mine" — "A playful interactive page for someone you like. It travelled on its own, with no ads and no budget." badges "37 thousand visitors" and "Went viral"; "Palette Grabber" — "A browser extension for designers and developers that copies colours, fonts, and images as code." badges "35 thousand downloads" and "Rated four point nine"; "Prompt Pantry" — "A growing library of free copy-paste prompts that give real results in chat tools." badges "79 thousand impressions" and "Launched publicly"; "Mosaic Maker" — "Turn any image into a mosaic of circles or squares, with springy mouse physics." badges "Canvas" and "Particles". A fifth small entry, "Excuse Engine", one line: "A playful tool that generates creative excuses for late arrivals." badge "2,500 visitors" written as "two thousand five hundred visitors".

6. **Client works group.** A simple two-column list of fictional clients with a short descriptor each: "Studio Fern — branding studio site"; "Harbour Fulfilment — warehouse prep and shipping"; "Juniper Architects — architecture portfolio"; "Roofline App — roofing crew scheduling"; "Mountain Hostel — backpacker stays"; "Hillcrest Community — neighbourhood app"; "Searchlight — creative SEO site"; "Northbeam IT — services marketing site"; "Terra Imports — trading company site". Each row is a link with an arrow that slides on hover.

7. **Case studies group.** Three rows with year labels in mono: "2025 — Rebuilding a checkout in six weeks"; "2025 — A design system for one person"; "2024 — Making a portfolio feel alive". Each row expands in place to two sentences of fictional detail when activated; only one expanded at a time.

8. **Creative coding group.** A grid of six labelled placeholder tiles (1:1) with captions and titles: "Duo Studio", "Fishing Trip", "Big Eyes", "Botanicals", "Pour the Punch", "Exo Garden". Tiles tilt or lift on hover using the springy transform transition; captions inside the placeholders describe the imagined scene, for example "Placeholder: tiny animated fishing scene". One tile may contain the frog mascot blinking, another the dog mascot wagging, as inline SVG.

9. **Open source and achievements groups.** Open source: three rows with mono star counts written as words, for example "stagger-kit — tiny list entrance helper, nine hundred stars". Achievements: a plain list: "Featured on ten design galleries"; "Two award nominations for side projects"; "Fifteen client sites shipped since 2024". No real award or platform names.

10. **Footer.** Heading "Let us build something that moves". Paragraph: "I take on one freelance build at a time, usually starting at two thousand credits a week." Contact line: "Write to hello@rohanvale.example for roles, freelance builds, and kind words." Then mono links "Code", "Design", "Writing", "Social", and a final muted line: "Copyright Rohan Vale. Every name and project on this page is fictional." The coder mascot with a bobbing head and a small equaliser animation may sit beside the heading, aria-hidden.

## §3 Motion

Evidence basis: the genuine CDP capture recorded 178 animation events, the richest of this batch, and the stylesheet dissection found 386 timed declarations with 56 reduced-motion blocks. CDP-rendered values come first; CSS-measured census values follow. Two JS motion literals were found (both a 560ms duration) but were not tied to elements, so no row below depends on them. Detected libraries were a smooth-scroll library, a motion library, and a 3D library; the free alternative for every row is hand-written CSS keyframes plus a small IntersectionObserver, and smooth scrolling must fall back to native scrolling under reduced motion. Scroll behaviour: list entrances run once when a group opens or first enters view; mascot loops run continuously but pause when off-screen or when the tab is hidden.

| # | Trigger | Element / property | From → To | Duration | Delay / stagger | Easing | Source |
|---|---------|--------------------|-----------|----------|-----------------|--------|--------|
| 1 | Page load | Load sweep bar across the top, transform scaleX | 0 → 1, then fades | 1400ms | 0ms | linear as rendered | CDP-rendered |
| 2 | Page load / group open | List rows (staggerIn), opacity + translateY | 0 and 12px → 1 and 0px (offset not in evidence; keep small) | 420ms | 0ms for the header, 50ms first row, 450ms for later list groups; stagger rows by 40ms to 60ms within a group | cubic-bezier(0.22, 1, 0.36, 1) from CSS; rendered as linear in capture | CDP-rendered + CSS |
| 3 | Continuous | Bird wing flap (sprite steps), background or wing rotation | frame A → frame B | 280ms per cycle | 0ms | steps(2) in CSS; linear as rendered | CDP-rendered |
| 4 | Continuous | Bird body bob, translateY | 0px → -6px → 0px (amplitude not in evidence) | 1100ms per cycle | 0ms | ease-in-out in CSS; linear as rendered | CDP-rendered |
| 5 | Continuous | Three stars orbiting the bird, rotation around the bird | 0deg → 360deg | 1800ms per cycle | 0ms, -600ms, -1200ms (negative delays phase the stars apart) | linear | CDP-rendered |
| 6 | Hover near bird | Star field opacity | 0 → 1 | 200ms | 0ms | ease | CDP-rendered |
| 7 | Continuous | Clock colon pulse, opacity | 1 → 0.25 → 1 | 1000ms per cycle | 0ms | ease-in-out | CDP-rendered + CSS |
| 8 | Hover / press | Project rows and tiles, transform lift | translateY(0) scale(1) → translateY(-2px) scale(1.01) | 250ms | 0ms | cubic-bezier(0.34, 1.4, 0.64, 1) springy overshoot | CDP-rendered |
| 9 | Cursor companion | Coder mascot following pointer, transform | previous position → pointer position | 220ms | 0ms | cubic-bezier(0.34, 1.3, 0.64, 1); its opacity fades over 160ms ease | CDP-rendered |
| 10 | Cursor companion | Hand and arrow cursor glyphs, transform + opacity | previous → pointer | 220ms transform, 160ms opacity | 0ms | cubic-bezier(0.22, 1, 0.36, 1) | CDP-rendered |
| 11 | Continuous | Tiny jeep bump, translateY | 0px → -2px → 0px | 320ms per cycle | 0ms | linear as rendered | CDP-rendered |
| 12 | Continuous | Dog tail wag, rotation | -8deg → 8deg (amplitude not in evidence) | 450ms per cycle | 0ms | linear as rendered | CDP-rendered |
| 13 | Continuous | Dog head shake, rotation | small shake, mostly still | 5000ms per cycle | 0ms | linear as rendered | CDP-rendered |
| 14 | Continuous | Frog blink, eyelid scaleY | 1 → 0.1 → 1 briefly | 4400ms per cycle | 0ms | linear as rendered | CDP-rendered |
| 15 | Continuous | Frog throat puff, scale | 1 → 1.15 → 1 | 2600ms per cycle | 0ms | linear as rendered | CDP-rendered |
| 16 | Spinner state | Small spinner rotation (jwSpin) | 0deg → 360deg | 180ms per cycle | 0ms | linear as rendered | CDP-rendered |
| 17 | Hover / focus | Links, pills, rows: colour, background, border | state A → state B | 120ms to 200ms are the most common measured durations (180ms thirty-six times, 200ms and 160ms twenty-six times each, 120ms eighteen times) | 0ms | ease is the most common named easing (102 declarations), then ease-in-out (46), linear (16), ease-out (12); 108 declarations name no easing and use the default | CSS-measured census |
| 18 | Group switch | Panel content fade (fvIn / rvFade keyframes exist; internal steps not in evidence) | opacity 0 → 1 | 260ms variant measured for staggerIn with cubic-bezier(0.23, 1, 0.32, 1); use 260ms | 0ms | cubic-bezier(0.23, 1, 0.32, 1) | CSS-measured |
| 19 | Ambient scene | Tow-plane fly-by across a tile, translateX | off left → off right, three passes | 38000ms default via a custom property | 600ms | linear, backwards fill; companion bob 3200ms ease-in-out, propeller 90ms steps(1), rotor 260ms linear, sag 3200ms ease-in-out with -1100ms delay | CSS-measured |
| 20 | Ambient scene | Bird glide across a tile, translateX | off left → off right | 26000ms default via a custom property | 0ms | linear infinite | CSS-measured |

Reduced-motion fallback: rows 3 to 6 and 11 to 16 and 19 to 20 stop entirely with mascots shown in a neutral pose; rows 1, 2, and 18 become instant with content visible; rows 8 to 10 lose the transform and keep only instant colour change; the clock colon stays solid. This matches the measured presence of 56 reduced-motion blocks, though their exact contents were not itemised in the evidence summary.

## §4 Mobile

At a 390px viewport the capture reports scrollWidth 390 (no horizontal overflow), body height 5008px, and the h1 at 14px as discussed in section 1. Reproduce: single 600px column with 20px padding, header links may wrap to a second line, project rows stack title above tags, product covers go full width, creative-coding tiles become two columns, and the bird mascot shrinks to about 72px wide. Pills in the index row scroll horizontally within their own container with visible focus, never causing page-level overflow. Touch targets are at least 44px tall. Mascot loops keep their measured durations on mobile; do not speed them up.

## §5 Verification notes

Honest limits: the capture triggered load and ambient states richly (178 genuine CDP events) but tab switching, accordion expansion, hover states, and the mode toggle were not separately recorded, so rows 8, 17, and 18 combine rendered spring values with the stylesheet census. Several keyframe interiors (staggerIn offset, bob amplitudes, wag angle) were not in the evidence summary; amplitudes given above are labelled as not in evidence and kept small. The page contains 11 video tags and 1 canvas in the evidence; all are replaced here with labelled placeholders and inline SVG, and their internal content was not observed. The 3D library detection suggests a WebGL scene somewhere; its appearance was not captured and must not be invented beyond a labelled placeholder. The two 560ms JS duration literals are unassigned. Project names, statistics, clients, and achievements in section 2 are fictional replacements that preserve the measured structure and tone without reproducing the original copy.
