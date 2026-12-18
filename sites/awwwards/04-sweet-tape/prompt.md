# Clearway Lab

- **URL:** https://clearwaylab.example
- **Gallery:** Awwwards
- **Type:** Product/brand site — tape brand (Clearway Adhesives). By paperfox
- **Author:** agot
- **Source:** DPS/prompt-library (04-sweet-tape)

---

You are a Senior UI/UX Designer and front-end/WebGL developer. Rebuild the "Clearway Lab" tape brand website exactly as described below.

COLOURS: exactly 2 colours — #B6FE00 (acid lime, dominant, background) and #0D470C (dark green, text/accents). Do not add any other colour. Flat, high contrast, no drop shadows.

TYPOGRAPHY: very heavy condensed grotesque for display; handwritten/marker script for annotations; small uppercase sans for nav/labels. Display headlines are split per letter (each letter a separate element). (No font name was published — use a heavy condensed + handwritten script pairing that matches.)

LAYOUT (top → bottom):
1. Header nav: ABOUT, OUR FAMILY, NEWS, CONTACT, pull-down menu button "PULL ME" (with a small "Menu" label), sound toggle, Awwwards SOTD badge link.
2. Hero: eyebrow "STICK WITH YOU THROUGH THREE GENERATIONS", giant H1 "STICK BY YOU" (split per letter), sub-headline "DIY FAIL, MOVING DAY CHAOS, SCHOOL PROJECT EMERGENCY, LAST-MINUTES FIXES. WE ALWAYS STICK BY YOU.", handwritten note "we built for everyday moment not industrial—just real life." Decorative masking-tape strip in the corner, round "OPP" badge.
3. Product family "THE CREATIVE / MEET THE ONE WHO STICKS": six pill selector buttons — Masking tape, Double-sided tissue tape, Stationery tape, Cloth tape, OPP tape, OPP tape low noise — use-case labels LABELING / PAINT WORK / BUNDLING, description "Always ready for school projects, quick labels, and weekend crafts. Easygoing. Comes off clean. No drama.", EXPLORE link; a 3D tape model (WebGL) as centrepiece.
4. "WHY WE EXIST / WE'RE HERE FOR THE EVERYDAY MOMENTS." with three big lines TO CREATE / TO FIX / TO PROTECT, a photo of six tape rolls held in arms.
5. CTA: "LET'S MAKE IT STICK! / For everything that matters."
6. Footer: nav OUR FAMILY, ABOUT, NEWS, CONTACT; giant "STICK BY YOU" wordmark; TikTok, Facebook, Instagram; "Copyright © 2026. Clearway Adhesives Sdn Bhd".

ANIMATIONS & INTERACTIONS (required):
- Headlines reveal letter by letter on scroll (staggered reveal).
- The product selector swaps the 3D tape model + description + use-case labels.
- "PULL ME" pull-down menu (like pulling tape down), page transitions, interactive slider, pop-up content, horizontal scroll in places, directional scroll.
- Hover on text triggers interaction (e.g. colour/position change of letters).

ROBUSTNESS (required, a fix from the audit): content + static product photos must render FIRST; the 3D model loads later (lazy-load). If WebGL fails, the site still renders fully with static photos. Respect prefers-reduced-motion: letter-split becomes a simple reveal.

RESPONSIVE: on small screens the 3D model shrinks / becomes a static photo; the letter-split headline stays readable when wrapping; pill selectors can scroll horizontally.

RESULT: one HTML + CSS + JS page (GSAP + Three.js/WebGL allowed for the tape model). Do not add colours, sections, or components beyond this description.
