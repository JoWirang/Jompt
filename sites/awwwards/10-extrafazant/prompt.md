# Aperture Journal

- **URL:** https://aperturejournal.example
- **Gallery:** Awwwards
- **Type:** Video and animation studio site. By Daan Verhoef (PRO)
- **Author:** agot
- **Source:** DPS/prompt-library (10-Aperture Journal)

---

You are a Senior UI/UX Designer and front-end developer. Rebuild the "Aperture Journal" video & animation studio website exactly as described below.

COLOURS: near-white #f4f4f4 and near-black #101010 as the base; a bright, saturated blue as the accent throughout — script wordmark, navigation links, client-logo marquee, "CONTACT" dot, work-card backgrounds. One work card uses a vivid blue field with a pink bird sticker ("AJ RUN CLUB"). (No hex was published for the blue — use a bright, saturated blue.)

TYPOGRAPHY: deliberately mixed — a heavy, condensed, uppercase grotesque for "BRENGT JE MERK" against a light, high-contrast, almost Didone-style serif for "IN BEWEGING" (two lines of the same headline in two opposite voices). A small serif line above ("Social content, video's & animatie"). The logo is a loose blue script. Labels and navigation are small, plain, uppercase sans ("OVER / WERK / WAT WE DOEN / CONTACT"). (No font names were published — use a heavy condensed grotesque + high-contrast serif + loose script that match.)

LAYOUT (top → bottom):
1. "HELLO WORLD" marquee: a thin repeating ticker at the very top, in the accent blue.
2. Header (persistent): left the blue script "Aperture Journal" logo; centre a white pill navigation — OVER / WERK / WAT WE DOEN; right CONTACT with a blue dot. Stays visible while scrolling.
3. Hero: pale near-white field. Top, in small serif: "Social content, video's & animatie". Then the giant two-line headline: "BRENGT JE MERK" (heavy condensed grotesque), "IN BEWEGING" (light high-contrast serif). Below: "Ontdek meer ↓" with a blue hand-drawn underline squiggle.
4. Client logo marquee: one row of client wordmarks in blue — zen, Stadsarchief Noord, Hartaid, OBIDA, Source, Fontaine, REUZ (plus Jansma and Hendrik FC) — repeated three times in a continuous loop.
5. Intro — "Wie wij zijn": small label "Wie wij zijn", heading "De creatives van Aperture Journal", paragraph in Dutch — "Geen loggggg bureauproces. Wij zijn een club makers die snel schakelt en meedenkt. Gevat, voordat je…" — with a "MEER OVER ONS" link. Keep the stretched "loggggg" joke exactly.
6. Recent Werk: label "Niet te missen, wel te delen. Hier een greep uit wat we maken.", heading "Recent Werk", three large project cards — P. VAN DER WEL, OBIDA, HENDRIK FC — on vivid blue with playful sticker artwork (a pink bird for "AJ RUN CLUB"), followed by a "BEKIJK ONS WERK" button.
7. Wat we Doen: label "Onze diensten", heading "Wat we Doen", three service cards each with a video poster and a short line: ANIMATIE — "2D, 3D en motion graphics die blijven hangen"; VIDEO — "Jouw verhaal, op beeld"; SOCIAL — "Social content die je laat stoppen met scrollen". A second "Ontdek meer" link follows.
8. Team — "ABCDEF-Team": label "De creatives van Aperture Journal", heading "ABCDEF-Team", six portrait photos in a row — Bas, Joris, Femke, Sem, Noor, Luuk — with an "Ontdek meer over ons" button.
9. Closing CTA: heading "Ook iets in Beweging brengen?" with the line "Zeg waar je mee zit. Wij maken het zichtbaar."
10. Footer: three columns — NAVIGATIE (Over, Werk, Wat we doen, Contact, FAQ); CONTACT — Kanaalkade 15, 0000 AA Valmarin, hello@aperturejournal.example, (000) 203 21 18; SOCIALS — Instagram, Vimeo, LinkedIn. Closing line: "©2026 Aperture Journal", Privacyverklaring, Algemene voorwaarden, "© Design by Daan". Cookie banner ("Zone 1 | Notitie", "Accepteer") at lower right on first visit.

ANIMATIONS & INTERACTIONS (required):
- Loader + hero variable-font interaction: the hero letters assemble and shift weight and shape on load and on mouse movement; the "IN BEWEGING" line is still assembling on first paint. Respect prefers-reduced-motion (static final state).
- Hero pinned while the next section slides over it — keep the pin SHORT so the page does not feel stuck; "Ontdek meer ↓" smooth-scrolls to the intro.
- Client logos loop continuously; service cards are video-led (play on tap); team section is scroll-driven.

ROBUSTNESS (required, a fix from the audit): service-card videos must have strong posters that work as stills, tap-to-play, and mp4/webm fallbacks with a static image fallback. Add a small EN/NL toggle in the header next to CONTACT.

RESULT: one single-page site (HTML + CSS + JS, GSAP/Webflow allowed). Keep all Dutch copy as written, including the jokes. Do not add colours, sections, or components beyond this description.
