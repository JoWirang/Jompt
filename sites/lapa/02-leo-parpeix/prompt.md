# Julian Weber Craft

- **URL:** https://julianwebercraft.example
- **Gallery:** Lapa
- **Type:** Portfolio / 3D / Creative / Design — art director & interactive designer. Categories: Portfolio, 3D, Creative, Design. Colours: White/Multiple. Typefaces: grotesk display sans, geometric sans
- **Source:** prompt-library (02-leo-parpeix)

---

You are a Senior UI/UX Designer and front-end/WebGL developer. Rebuild the "Julian Weber Craft" portfolio website exactly as described below.

COLOURS: warm beige/cream 3D room with arched windows, sky-blue light, a giant cream flower sculpture, dark 3D "©2026 Julian Weber Craft" type. (No hex codes were published — use warm beige/cream + sky blue.)

TYPOGRAPHY: grotesk / geometric sans; the line "Driven by detail. Obsessed with seamless motion." with a "Scroll down" prompt.

LAYOUT:
1. Preloader: minimal white, "CLICK TO ENABLE SOUND" centre (with a visible "Enter without sound" option next to it), "Julian Weber Craft — Art director & interactive designer" bottom-left, "Work / About / Playground" bottom-right, "World building" loading bar.
2. 3D room: warm beige/cream room with arched windows, sky-blue light, a giant cream flower sculpture, dark 3D "©2026 Julian Weber Craft" type, the line "Driven by detail. Obsessed with seamless motion." with a "Scroll down" prompt.
3. Top nav: Julian Weber Craft left, "Art director" centre, Work / About / Playground right. The nav links must work even if the 3D scene fails.
- No pricing — portfolio; contact CTA implied via About/Playground.

ANIMATIONS & INTERACTIONS (required):
- Immersive 3D scene with a scroll prompt and a sound toggle (sound is opt-in only).
- Respect prefers-reduced-motion: a static room image, no camera drift.

ROBUSTNESS (required, a fix from the audit): the loader MUST have a 15-second timeout — if the 3D scene fails, show a static fallback (room image + the actual work list) with a "Retry 3D" button. Never leave the visitor on a white screen.

RESULT: one single-page 3D portfolio (HTML + CSS + JS). Do not add colours, sections, or components beyond this description.
