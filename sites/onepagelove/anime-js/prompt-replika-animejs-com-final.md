# Halcyon Co 36.js — JavaScript Animation Library Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds dark, motion-heavy developer documentation homepages exactly as observed.

## Goal
Build a 1:1 replica of the Halcyon Co 36.js homepage (halcyonco36.example), a fictional all-in-one JavaScript animation engine, plus its Documentation page as a second view. One self-contained `index.html` with inline CSS and JS, no external assets, no images, no `<video>` or `<audio>`.

## Rules
- Copy text verbatim, including capitals as written; do not complete cut-off text; do not use CSS text-transform.
- Palette (measured tokens): charcoal background `#252423`, off-white text `#f6f4f2`, greys `#cccac8` / `#85827e` / `#5b5855` / `#3b3936`, red accent `#ff4b4b` (SPONSOR button, headings), rainbow ring tokens corail `#ff7d36`, orange `#ffa828`, yellow `#ffcc2a`, lime `#b7ff54`, turquoise `#00ffaa`, sky `#05dbe9`, king `#4d9cff`. Toolbox section uses a light warm grey.
- Type: generic sans-serif for body, generic monospace for code. Sizes: 2.5rem → 4rem at 900px for the largest headings, body 1rem → 1.125rem. Radii .25–1rem.
- Only motions marked verified in §8A move; everything else is static. Durations were not measured: a 2-second step in the build is a stand-in, not a claim.
- Never build a cookie banner, pop-up or chat widget (none was seen).
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
"Halcyon Co 36" — marketing and documentation site for a JavaScript animation library. English. No login, no age gate, no cookie modal.

## §2 Header
Logo "Halcyon Co 36.js", links "DOCS", "EASINGS", "LEARN", red button "SPONSOR"; "Sponsored by" bottom right.

## §3 Hero
Large centred dial: a rainbow ring with a red dotted shape inside that morphs (leaf → diamond → heart/blob → scattered squares/circles) in an auto-play loop. Copy: "All-in-one animation engine." / "A fast and flexible JavaScript library to animate the web" / "npm i Halcyon Co 36" / "LEARN MORE ↓".

## §4 Toolbox (scroll-pinned)
"The complete animator's toolbox" / "Break free from browser limitations and animate anything on the web with a single API." A dark 3D lens/cylinder in the centre rotates, then bursts into a line wireframe as you scroll; the background moves from dark to light warm grey; a segmented progress bar bottom right advances with a red marker.

## §5 Intuitive API
"Intuitive API" / "Animate faster with an easy-to-use, yet powerful animation API." Labels "PER PROPERTY PARAMETERS", "FLEXIBLE KEYFRAMES SYSTEM", "BUILT-IN EASINGS". Dial on one side with a red square rotating inside it; code block on the other:
```
animate('.square', {
  rotate: 90,
  loop: true,
  ease: 'inOutExpo',
});
```

## §6 Middle features
Not captured during observation — do not build.

## §7 Start animating
"Get started quickly with our in-depth documentation." Grid of 12 tiles: "GETTING STARTED", "TIMER", "ANIMATION", "TIMELINE", "ANIMATABLE", "DRAGGABLE", "SCOPE", "SCROLL", "SVG", "UTILS", "EASINGS", "WAAPI".

## §8 Footer
Columns "SPONSORS", "SITE", "SOCIALS" ("X / TWITTER", "BLUESKY", "GITHUB", "CODEPEN"), "BECOME A SPONSOR", newsletter "STAY IN THE LOOP", ad slot text "$300 Free Credits to Build on Nimbus Cloud", credit "Halcyon Co 36.js © 2026 MARLOW ADEYEMI".

## §8A Motion Table
| # | Motion | Status | Duration / Easing |
|---|---|---|---|
| 1 | Hero dial auto-play loop (ring + red dotted shape morph) | Verified | not recorded |
| 2 | Scroll-pinned toolbox (lens rotates → wireframe, dark → warm grey, progress advances) | Verified | not recorded |
| 3 | Intuitive API red square rotating in the dial | Verified | not recorded |
| 4 | Hover on "DOCS" | Not observed (no visible change) | link colour .1s ease-out in CSS |
Small UI transitions measured in CSS: .1s / .125s / .5s ease-out.

## §9 Second view — Documentation
Opened by clicking "DOCS"; clicking "Halcyon Co 36.js" returns home. Red H1 "Documentation". "This documentation is brought to you with the help of our incredible sponsors." "Platinum sponsors" / "Become a sponsor" / "Silver sponsors" / "Testwell". "You can support the project and promote your product or service specifically to Halcyon Co 36.js's audience of web developers by becoming a sponsor on Patronhub." Left nav: "GETTING STARTED", "TIMER", "ANIMATION", "TIMELINE", "ANIMATABLE", "DRAGGABLE", "LAYOUT", "SCOPE", "EVENTS", "SVG", "TEXT NEW", "UTILITIES", "EASINGS", "WAAPI", "ENGINE", "ADAPTERS NEW". Version "4.5.0", "SEARCH".

## Responsive
Only desktop was checked. Breakpoints in CSS: 900px, 1200px, 1500px; stack to one column below 900px.

## What Does Not Exist
No cookie modal, pop-up, chat widget, audio or video. The middle feature section is not built.

## Build
One `index.html`; JS runs the dial loop, the scroll-driven toolbox stages, the rotating square and the DOCS view switch.

## Verify
- Header, hero, toolbox, Intuitive API, 12 tiles and footer appear in that order with verbatim copy.
- The toolbox changes stage with scroll position, not with a timer.
- DOCS opens the Documentation view and the logo returns home.
- No external requests, no `<video>`, no `<audio>`.
