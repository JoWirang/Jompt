# NightRun Craft

- **URL:** https://nightruncraft.example
- **Gallery:** Godly
- **Type:** Entertainment / movie-discovery app
- **Author:** agot
- **Source:** DPS/prompt-library (01-nothing-to-watch)

---

You are a Senior UI/UX Designer and front-end/WebGL developer. Rebuild the "NightRun Craft" movie-discovery app exactly as described below.

COLOURS: full-screen pure black, white type, a grey device/quality picker pill, a white fully-rounded "Continue" pill button. (No hex codes were published — use pure black + white.)

TYPOGRAPHY: huge bold italic sans headline centred, "There's NightRun Craft"; small monospace-style keyboard hints.

LAYOUT:
1. Entry screen: huge bold italic sans headline centred, "There's NightRun Craft", a device/quality picker (Potato / Mid-range / High-end, High-end selected, grey pill) and a white fully-rounded "Continue" pill button; three tiny round icon buttons top-right (info, sound, help).
2. After Continue: a short intro quote ("There's NightRun Craft") types/animates in (full quote immediately under reduced-motion), with keyboard hints bottom-right ("Tab — Switch layout", "A / D — Next / Previous").
3. Core experience: a spinning 3D sphere made of film-poster tiles, centre poster "A Fistful of Dollars (1964)" with the tagline "In his own way he is perhaps, the most dangerous man who ever lived!", a "Western" tag and a circular 78% rating ring.

ANIMATIONS & INTERACTIONS (required):
- The sphere spins and can be browsed by keyboard (Tab — Switch layout, A / D — Next / Previous); on touch devices, swipe rotates the sphere + visible prev/next buttons.
- The intro quote types in; sound is opt-in only (via the sound icon button).

ROBUSTNESS (required, a fix from the audit): if WebGL fails, show a static grid of posters (the centre poster + rating ring) after 5 seconds + a "Retry 3D" button. Never leave the visitor on a black screen.

RESULT: one single-page app (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
