# Arjun Mehta East

- **URL:** https://arjunmehtaeast.example
- **Gallery:** Awwwards
- **Type:** Art director & designer portfolio
- **Author:** demo-author
- **Source:** DPS/prompt-library (01-artemii-lebedev)

---

You are a Senior UI/UX Designer and front-end developer. Rebuild the Arjun Mehta East portfolio website exactly as described below. One page, one fixed viewport (100vh, no scroll, no footer).

COLOURS: dark fullscreen video/photo background (near-black / teal-grey); white text; one white UI card #F1F1F1 (off-white) with black text. Do not add other colours. No shadows, no border radius anywhere.

TYPOGRAPHY: monospace / typewriter-style, uppercase, small sizes throughout the site. No large display headline. Small statement at top centre: "clarity beats volume. MAKE MEANING, NOT NOISE."

LAYOUT (absolute positioning, corner to corner):
- Top left: square white nav card containing "Arjun Mehta East / ART DIRECTOR & DESIGNER", menu WORK, ALTER-EGO, JOURNAL, INFORMATION, ARCHIVE, CONTACT, an "EXPAND" button, "7 ONGOING PROJECTS", "COMMISSIONS", email hello@arjunmehtaeast.example. The card can expand/collapse.
- Top centre: the small statement above.
- Top right: "Northmere, Valmarin & Port Ellery" + live clock (updates every second, CEST timezone).
- Centre: "SELECTED WORK" index, 8 rows — MULLION AI (SOFTWARE, 2026), TALLYARD (BUSINESS, 2026), A BRIGHTER JUNO (HEALTHCARE, 2026), CADENCE BREATHWORK (WELLNESS, 2026), PLOOM PUTTY (MUSIC, 2025), BASALT STUDIO (TATTOO, 2024), HUNGRY LYNX (FOOD & DRINK, 2025), ORO INSTRUMENTS (MUSIC INSTRUMENTS, 2025). Each row: name left, category centre, year right, all-caps.
- Bottom left: "PRESS ESC FOR EFFECTS" + text socials: Instagram, Behance, X, LinkedIn.
- Bottom right: "CLICK AND HOLD" control.

VISUAL: fullscreen background of moody cinematic video/photos (first frame: a portrait of the designer in a denim jacket and beanie under a lamp). Each work has its own background (e.g. a film-set scene with crew silhouettes and a camera dolly).

ANIMATIONS & INTERACTIONS (required):
- Hover on a work item → the fullscreen background changes to that work's visual with a smooth transition ("channel surfing" / WebGL fullscreen-to-carousel effect).
- Click-and-hold → changes the view mode.
- Press ESC → toggles the effects.
- Nav card expands/collapses with a smooth animation.
- Add a thin dark scrim under all text so contrast stays stable across all video frames.
- Respect prefers-reduced-motion: disable automatic background switching.

RESPONSIVE: on mobile, turn the index into a vertical scroll list with a small thumbnail per work; the nav card becomes a fullscreen menu overlay.

RESULT: one HTML + CSS + JS file (GSAP allowed). Do not add sections, colours, or components beyond this description.
