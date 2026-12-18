# Monograph House

- **URL:** https://monographhouse.example
- **Gallery:** Awwwards
- **Type:** Film & commercial production studio (Northmere & Valmarin, 25+ years). By Quillon & Rhea Marsh
- **Author:** agot
- **Source:** DPS/prompt-library (03-MGH-production)

---

You are a Senior UI/UX Designer and front-end developer. Rebuild the Monograph House film studio website exactly as described below.

COLOURS: only #000000 (black), #FF0063 (hot pink), and white. Black dominant, white text, hot pink for media blocks, the fullscreen flood, and transitions. Totally flat — no border radius, no shadows.

TYPOGRAPHY: heavy condensed bold grotesque, all-caps, very large headlines. Small uppercase labels in square brackets: "[ WORK ]", "[ DIRECTORS ]", "[ CLIENTS ]", "[ LOCATIONS ]", "[ ABOUT ]", "[ ENG ]", "[ CONTACT US ]". (No font name was published — use a similar generic condensed bold.)

LAYOUT (top → bottom):
1. Header: "MGH° PRODUCTION" logo top left; bracketed nav top right.
2. Hero: two numbered work lists side by side. Left "recent commercials": 01 VELTMANN MARLIN, 02 SNAPIT HOKUTO WIDEFLIP, 03 KAZEHA WASP 1000, 04 STATE OF CRAFT, 05 ALTAVE SNAKE HIPS, 06 GALERIAS NORTE, 07 LUMAVEX QLED. Right "recent long format": TIDE SISTERS, SIB: INTERNACIONAL, RIDE WITH NOLAN REEVE, NIGHTSHADE ACADEMY, VAULT RUN: SEASON 5, SEA OF HOURS, YOU CAN DANCE NORTHMERE. Hot-pink media block on the right as preview; BACK/NEXT controls under the lists.
3. Intro paragraph about the senior executive producers.
4. Socials strip: [ X/TWITTER ] [ FACEBOOK ] [ INSTAGRAM ].
5. Pink section: giant white headline "®WE'RE A LEADING PREMIUM FULL-SCALE [PRODUCTION] SERVICE [PARTNER]", small film stills (a dark door, a car outside), text "Film · TV · Commercials · Photography / Senior-led. Fast. Seamless" + a quote about filmmakers feeling looked after.
6. Clients: "115+ BRANDS ALL AROUND THE WORLD" with pill buttons: TMK, Elsewhere, Altillo, Tempo Films, Quay, vrnfilm, Wafer.
7. Footer/Contact: "SKIP THE HESITATION. COME SAY HI", emails hello@monographhouse.example and hello@monographhouse.example; Northmere: RUA DOS FARÓIS 16, 0000-000 PORTO ALVA, +000 200 000 660; Valmarin: PASSEIG DEL FAR 17 CORVIA 000000; Terms & Conditions, Privacy policy.

ANIMATIONS & INTERACTIONS (required):
- Hot-pink preloader/transition (pink blob/wipe following load and scroll).
- Hover on a work-list item → the pink media block changes preview + the selected item inverts (white background, black text).
- Scroll to the pink section → the whole viewport is flooded with #FF0063, the headline is revealed with white block wipes.
- Subtle parallax on the stills.
- On touch devices: tap on a work item changes the preview (do not rely on hover alone).
- Respect prefers-reduced-motion: flood and wipes become a simple fade.

RESPONSIVE: on narrow screens the two-column work list becomes one column; the pink flood effect still works but shorter.

RESULT: one HTML + CSS + JS page (GSAP allowed). Do not add colours, sections, or components beyond this description.
