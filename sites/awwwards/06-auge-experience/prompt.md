# Rule & Space Studio

- **URL:** https://rulespacestudio.example
- **Gallery:** Awwwards
- **Type:** Digital experience studio site. By Rule & Space Studio (PRO)
- **Author:** agot
- **Source:** DPS/prompt-library (06-auge-experience)

---

You are a Senior UI/UX Designer and front-end developer. Rebuild the "Rule & Space Studio" studio website exactly as described below.

COLOURS: strictly 2 colours — black #000000 on warm off-white #EDEEE5. No accent colour anywhere. Project thumbnails (small, lower left) supply the only other colour.

TYPOGRAPHY: very heavy, tight, uppercase grotesque for the wordmark and project titles, tracked close and filling the width. A light, high-contrast italic serif for the word "Experience" and the softer line of the studio statement. Small uppercase grotesque labels for project names and "WEBSITE" / "INSTALLATION" tags; tiny plain sans for the counter and footer details. (No font names were published — use a heavy grotesque + italic serif pairing that matches.)

LAYOUT (top → bottom):
1. Hero: one full-screen off-white field. Giant black "Rule & Space Studio" wordmark centred, with "Experience" in italic serif directly beneath it, right-aligned under the wordmark. No visible navigation bar, no headline, no imagery. A small numeric counter ("036") at bottom centre that advances as the visitor scrolls. Add a subtle "Scroll ↓" hint that fades after the first scroll.
2. Project list (scroll-driven marquee, the core of the site): seven projects repeating in a loop — NERO GROUP, MAISON Rule & Space Studio, AC40 ROSSOVENTO, DON PIETRO, MR. SPORE, IL FARO PRODUCTION, MASSIMA FONTEVIVA. Each entry pairs a large project name with a small label — "WEBSITE" for most, "INSTALLATION" for AC40 ROSSOVENTO and MASSIMA FONTEVIVA. Titles run vertically with strong motion blur as they pass; a small project thumbnail appears at lower left.
3. Studio statement: one centred heading — "Rule & Space Studio© — An award-winning digital experience studio partnering with ambitious brands to create distinctive experiences through design, technology and creative experimentation."
4. Footer: quiet closing strip — "Rule & Space Studio XP" logo, "© 2026", "P.IVA 00000000962", PRIVACY and COOKIES links, "Unmute sound" button, "Open menu" button, LINKEDIN / INSTAGRAM links.
5. Full-screen menu (Works, About, Let's talk), opened from the footer/header button — the button must sit ABOVE any canvas layer and work without WebGL.

ANIMATIONS & INTERACTIONS (required):
- Scroll is the main interaction: the counter advances and project titles smear with motion blur as they pass.
- Hover states on project names; click-throughs to projects; scroll-driven transitions; menu open/close.
- Sound toggle ("Unmute sound"), default muted.
- Respect prefers-reduced-motion: motion blur off, counter still updates.

ROBUSTNESS (required, a fix from the audit): render project thumbnails as plain images first and enhance with WebGL after; if WebGL fails, the images and menu must still work.

RESULT: one single-page site (HTML + CSS + JS, Next.js allowed). Do not add colours, sections, or components beyond this description.
