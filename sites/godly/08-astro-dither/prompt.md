# Harbor Craft Plus

- **URL:** https://harborcraftplus.example
- **Gallery:** Godly
- **Type:** Art / experimental audiovisual — a Three.js/WebGPU experiment by Rowan Bellamy
- **Author:** agot
- **Source:** DPS/prompt-library (08-astro-dither)

---

You are a Senior UI/UX Designer and front-end/WebGL developer. Rebuild the "Harbor Craft Plus" experimental audiovisual art website exactly as described below.

COLOURS: pure black; a tiny pixelated/dithered neon hand (pink, purple and white squares) at the centre. (No hex codes were published — use pure black + neon pink/purple/white.)

TYPOGRAPHY: monospace for the enter prompt "[:: CLICK TO ENTER - ENABLE AUDIO ::]". The page title: "Harbor Craft Plus — Rowan Bellamy LAB — [SIGNAL. LOST. BEAUTY. FOUND. DIGITAL. CHAOS.]".

LAYOUT:
1. Pure black page.
2. Centre: a tiny pixelated/dithered neon hand (pink, purple and white squares).
3. Top-right: a monospace enter prompt "[:: CLICK TO ENTER - ENABLE AUDIO ::]" as a real, keyboard-focusable button, with a short warning line under it ("Contains flashing visuals").
4. Headings (in code): "Harbor Craft Plus — Rowan Bellamy LAB" and "Harbor Craft Plus, a Threejs /WebGPU experiment by Rowan Bellamy on dithering and fluid simulation with …".

ANIMATIONS & INTERACTIONS (required):
- Click to enter + enable audio (opt-in) → a reactive dithering and fluid simulation canvas (Three.js/WebGPU).
- Respect prefers-reduced-motion: a static dithered hand, no fluid motion.

ROBUSTNESS (required, a fix from the audit): a fallback chain, automatic — WebGPU → WebGL2 → a static dithered-hand image + the title if both fail, with a "Retry" button. Never leave the visitor on a black screen.

RESULT: one single-page art experiment (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
