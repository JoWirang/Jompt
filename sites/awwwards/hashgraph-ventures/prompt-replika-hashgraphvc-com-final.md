# Stackline — Venture Capital Ocean Scene (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds cinematic, scroll-driven single-scene sites with a loader, an entry gate and a camera that dives from a night sea into a glowing cave.

## Goal
Build a 1:1 replica of the Stackline site, a fictional venture capital firm. One self-contained `index.html` (inline CSS and JS, no external assets, no images, no audio) containing the black loader, the entry gate, the full-screen ocean scene with a glowing cracked monolith, and the MANIFESTO and INVESTORS sections reached by scrolling.

## Rules
- Copy all text verbatim, including contradictions noted in §7. Show the hero as "THE NEXT WAVE OF VENTURE CAPITAL" with normal spacing (the screenshot version).
- Describe colours in words and use only standard colour names or computed values; fonts are generic `sans-serif`, `serif` or `monospace` only.
- Capital text is typed literally in capitals in the HTML — never `text-transform`.
- The sound was never switched on: build NO audio, no `<audio>` tag. Both entry buttons enter the sea scene silently, and the sound control shows "SOUND OFF" and does nothing.
- No form, no login, no footer. Animation durations were not recorded: do not invent exact figures for the loader, the entry transition or the camera flight.
- The "Cardrail" company page text and the heading "//02 INVESTORS — Early access permanent advantage" exist only in the page markup of the original and are NOT shown in the build.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Site name: **Stackline**. One page. Page title "Stackline".

## §2 Loader and Entry Gate
- Black loader: a large thin rounded outline shape rotating behind the centre text; the word "Stackline" in plain white capitals with wide letter-spacing, some letters flickering between normal and glitched or struck-through glyphs (the H and X flicker); small white "LOADING" above a thin horizontal progress line; below it small grey capitals: "THIS EXPERIENCE INCLUDES SOUND." and "FOR THE INTENDED ATMOSPHERE, ENABLE AUDIO."
- When loading ends, two buttons appear in the centre: "ENTER WITH AUDIO" and "ENTER WITHOUT AUDIO".
- On the first load the original ignores a click while "LOADING" is still shown; entry only works after a wait (about 15 seconds in the original, shortened to a few seconds in the replica and noted as such).
- Entering cuts or fades from the black loader to the sea scene.

## §3 Home Scene (full screen, scroll driven)
- Almost everything is a canvas; very little real text. Top left: a white geometric mark and the small capital word "Stackline". Top right: the sound control "SOUND OFF" (non-functional).
- Hero text, bottom left, large white capitals: "THE NEXT WAVE OF VENTURE CAPITAL". Bottom right: "SCROLL DOWN TO DISCOVER MORE" (a click starts the camera flight: the hero heading fades and the monolith moves up in the frame).
- Scene: dark blue sea under a dark blue sky; a cracked dark monolith in the middle with bright blue-white light in its cracks.

## §4 Scroll
1. The camera dives through the water into a glowing blue cave: dark shards float, columns of light and particles rise, and a thin vertical progress line appears at the right edge.
2. A dark particle transition leads to the section "//01" / "MANIFESTO" (bottom left) with the large white capital heading "Capital with conviction" (letters of "CAPITAL WITH" briefly scramble into glitch glyphs when it scrolls in, then settle on the clean text).
3. Manifesto paragraph, verbatim: "We back companies building the next layer of the internet - where AI makes decisions and the distributed ledger keeps them honest. We are not tourists in this space. Stackline is built by people who have spent a decade inside the Ledgerline ecosystem - the developers, operators, and founders who turned Stackline from theory into the rails for real-world applications. We invest early, operate as partners, and leverage our network to create unfair advantages for the companies we back. We believe the convergence of AI and distributed ledger technology is not a trend; it's a structural shift. Our focus is on founders building infrastructure for AI agents, tokenized economies, and systems where trust is built into the code."
4. A further dark particle transition reaches "//02" / "INVESTORS" with the link "EXPLORE OUR PORTFOLIO" (non-functional, marked `data-dead`).

## §5 Colour (words only)
Black loader; dark blue sea and sky; bright blue-white glow in the monolith cracks and the cave; plain white wide-spaced capitals; thin grey progress lines.

## §6 Typography (words only)
Plain white capitals with wide letter-spacing everywhere; small capitals for labels and controls.

## §7 Edge Controls and Contradictions
- Edge buttons "Go to next company page" and "Go to previous company page" exist at the screen edges but do nothing (in the original the click is blocked by the canvas); show them with those labels, non-functional.
- The sound control reads "SOUND ON" in the original markup but "SOUND OFF" in the screenshot: show "SOUND OFF".
- The original markup heading reads "The next waveof venture capital" (no space); the screenshot shows a normal space: show the spaced version.
- Entering "without audio" still leaves the sound control on screen.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Loader letters flicker | load | normal and glitched glyphs, outline shape behind | not recorded | verified |
| 2 | Loader progress line | load | fills as the scene loads | not recorded | verified |
| 3 | Entry transition | click an entry button | cut or fade from loader to sea | not recorded | verified |
| 4 | Camera flight | vertical scroll | dive from sea to cave, shards float, light columns and particles rise, hero fades | not recorded | verified |
| 5 | Manifesto heading scramble | scroll in | some letters scramble then settle | not recorded | verified |
| 6 | Company edge buttons | click or keyboard | blocked by canvas, no visible change | not recorded | unverified |

## Responsive
Fluid type scales with viewport width on desktop (breakpoints around 375, 768 and 1024px). Mobile layout was not mapped; keep the same single scene and stack text to the left margin.

## What Does Not Exist
Footer, audio, forms, visible company pages, any content for "//02" other than the label and the portfolio link.

## Build
One `index.html`, CSS shapes for the sea, monolith, cave, shards and light columns; JS for the loader, entry gate, scroll-driven camera and heading scramble.

## Verify
- Clicking an entry button before loading finishes does nothing; after it, both buttons enter the scene with no audio.
- The hero reads "THE NEXT WAVE OF VENTURE CAPITAL"; the sound control reads "SOUND OFF".
- Scrolling plays hero → cave → "//01 MANIFESTO" → "//02 INVESTORS" and the right-edge progress line fills.
- No `<audio>`, no `<video>`, no external requests.
