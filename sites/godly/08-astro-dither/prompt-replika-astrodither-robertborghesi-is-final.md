# Harbor Craft Plus — Interactive Dithering Experiment (1:1 Replica Prompt)

## Role
You are a creative front-end developer and interaction designer experienced with real-time graphics experiments. You rebuild faithfully; you do not redesign.

## Goal
Rebuild the Harbor Craft Plus experience (harborcraftplus.example), an R&D experiment on dithering and fluid simulation by Rowan Bellamy, as a single full-screen page: an entry gate, then a dithered neon hand on pure black with a "LEARN MORE" overlay, a live timer and a "HOLD FOR SPEED 1:00x" control.

## Rules
- Copy text verbatim, including the bracket-and-colon gate text.
- One experience on one page. No header, menu, footer, hero, features or pricing.
- Monospace text only (generic monospace stack, regular weight).
- The original is WebGPU with audio; the replica uses a 2D canvas dither effect and no audio files. Keep the click-to-enter gate.
- Do not invent extra panel copy or links.

---

# Replica Specification

## §1 Identity
Page title: "Harbor Craft Plus — Rowan Bellamy LAB — [SIGNAL. LOST. BEAUTY. FOUND. DIGITAL. CHAOS.]". Heading in code: "Harbor Craft Plus — Rowan Bellamy LAB" and "Harbor Craft Plus, a Threejs/WebGPU experiment by Rowan Bellamy on dithering and fluid simulation with …" (truncated as recorded). Style: experimental, interactive, animation, textured; colour: dark, vibrant, neon.

## §2 Entry gate
Pure black full screen. Monospace text top-right, verbatim: "[:: CLICK TO ENTER - ENABLE AUDIO ::]" (a "+" variant "[:: CLICK TO ENTER + ENABLE AUDIO ::]" was also recorded). Clicking anywhere enters. Nothing else on the gate.

## §3 Experience canvas
A small pixelated, dithered neon hand in the centre made of pink (~#FF2E9A), purple (~#8B5CF6) and white squares on black. It reacts to the pointer with a fluid-like ripple and slight glitching.

## §4 "LEARN MORE" overlay
A panel labelled "LEARN MORE" with three links: @harborcraftplus on Chirper, harborcraftplus.example and an article in the Metro Review.

## §5 Live timer
A running timer visible after entering.

## §6 Speed control
A control labelled "HOLD FOR SPEED 1:00x". Holding it speeds the simulation up; releasing returns to 1:00x.

## §7 Colour and Type
Black #000000, neon pink #FF2E9A, purple #8B5CF6, white #FFFFFF. Monospace, regular weight, small size.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | Gate dismiss | click | Gate text disappears; experience starts |
| 2 | Dither hand | continuous | Hand pixels shimmer through an ordered-dither threshold |
| 3 | Fluid ripple | pointer move | Pixels near the pointer are displaced and recover |
| 4 | Glitch | random | Short horizontal slice offsets |
| 5 | Speed hold | press and hold | Simulation speed ramps up; label shows the current multiplier |
| 6 | Timer | continuous | Counts up from entry |

## Responsive
Canvas fills the viewport at any size; text stays in the corners; touch supports press-and-hold.

## What Does Not Exist
No navigation, footer, legal pages, maps, video embeds, 3D model viewers, language picker, login, cookie banner or loader beyond the gate.

## Build
One self-contained HTML file with inline CSS/JS and a canvas; no audio files, no external libraries. Under prefers-reduced-motion, render a static dithered hand and disable glitches.

## Verify
Check gate text and position, the hand colours, overlay links, timer and speed control against this spec; report differences ordered by severity.
