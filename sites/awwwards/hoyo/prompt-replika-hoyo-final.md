# Alder Systems Prime — Nightclub Scroll Tour (1:1 Replica Prompt)

## Role
You are a creative front-end developer who builds loud, neon, single-page nightclub tours: fixed full-screen rooms, posters and graffiti revealed by scrolling.

## Goal
Rebuild the site of Alder Systems Prime, a fictional nightclub in the fictional town of Valdecala del Mar (aldersystemsprime.example), as one `index.html`. Title: "Alder Systems Prime Valdecala · Discoteca en Valdecala del Mar". Copy is Spanish and stays Spanish.

## Rules
- Copy text verbatim, including accents. Keep all dates and times.
- No prices or currency symbols anywhere.
- No top navigation bar and no conventional footer.
- 3D scenes and TV footage are CSS/SVG stand-ins; no video tags, no audio.
- Keep the loader, the entry gate and the cookie panel (all three were observed).
- Hex values are visual estimates; use generic condensed and wide sans stacks.

---

# Replica Specification

## §1 Identity
Nightclub site presented as a scroll-driven 3D tour. Observed on desktop only.

## §2 Site map
Home only. `/pricing`, `/about`, `/blog`, `/contact`, `/careers` show the same plain black framework 404: "404: Not found", "Path: /…" and a triangular framework mark.

## §3 Colours
Black #000000; acid green #39FF14 (giant letters, aliens, glowing buttons; token #5BE010); hot pink #FF2E9A (neon signs, "HORARIOS" board, TV, alien); red #E30613 (herringbone floor, buttons, rings); violet #8A2BE2 (entry-room lines); white.

## §4 Fixed chrome
Lower-case wordmark "alder systems prime." centred at the top (link label "Alder Systems Prime, inicio"); round menu button "Abrir menú" centred at the bottom; cookie panel bottom left.

## §5 Loader and gate
Loader "Cargando el Alder Systems Prime" counts up (it often paused at 99). Then the gate: "PÚLSALO.", "Entra en el Alder Systems Prime", and "Entrar sin sonido".

## §6 Tour, in order
1. Dark entry room: red herringbone floor, violet neon lines, a green alien beside a glowing green button.
2. Neon tunnel: a pink TV showing a filmed person (labelled panel), graffiti, alien figures.
3. "Eventos": giant green neon "EVENT" and event posters:
   - "EL ARCHIVO-Zambomba Universitaria · Jueves, 26 de noviembre 2026 · 22:00 · comprar entradas"
   - "SIGILO CLUB · Viernes, 27 de noviembre 2026 · 00:00 · comprar entradas"
   - "Suena a Navidad - Pepín Marisol y Rubén Calero · Sábado, 28 de noviembre 2026 · 23:00 · comprar entradas"
   - "Staff Party Noviembre · Domingo, 29 de noviembre 2026 · 00:00 · comprar entradas"
   Detail panels: "Jueves 26 de noviembre 2026", "22:00-05:00", "ZAMBOMBA UNIVERSITARIA", "COMPRAR"; "28.11.26 SUENA A NAVIDAD", "PEPÍN MARISOL & RUBÉN CALERO", "COMPRAR".
4. "Galería": neon "GALERÍA", a ball covered in party photos, sticker "HE VENIDO CON LOS RAROS", link "Ver la galería".
5. "Proyección": green pixel static wall, a UFO disco ball marked "LLÉVAME", graffiti "NO PUEDO SALIR DE ESTE Alder Systems Prime" and "GOOD PEOPLE BAD DECISIONS".
6. Contact: giant green "CONTACTO"; pink board "HORARIOS": "LUNES CERRADO", "MARTES CERRADO", "MIÉRCOLES CERRADO", "JUEVES 20:00 — 06:00", "VIERNES 20:00 — 06:00", "SÁBADO 20:00 — 07:00", "DOMINGO 20:00 — 06:00", "MISMAS NOCHES, MÁS HISTORIAS."; contact wall "AV. DEL FARO, 19 VALDECALA", "600 00 00 00", "@PRIME.VALDECALA"; graffiti "GOOD PEOPLE BAD NIGHTS".
7. Final room: floating retro TVs repeating "NO PUEDO SALIR DE ESTE Alder Systems Prime". Scrolling further returns to the events.

## §7 Cookie panel
"Alder Systems Prime / TU PRIVACIDAD", "TÚ ELIGES EL RITMO.", a line naming the operator "Avenida Prima SL" and optional analytics and advertising cookies, buttons "Rechazar", "Aceptar todas", "Configurar", link "Política de cookies".

## §8 Menu
"Abrir menú" opens an overlay with "Eventos", "Galería", "Proyección", "Horarios y contacto", "Instagram de Alder Systems Prime".

## §8A Motion Table
| # | Motion | Trigger | Values | Status |
|---|---|---|---|---|
| 1 | Loader counts up, can pause at 99 | load | not timed | verified |
| 2 | Camera travels through rooms | scroll | not recorded | verified |
| 3 | Scene changes tunnel → events → gallery → projection → contact | scroll | not recorded | verified |
| 4 | Retry state "No se pudo cargar el Alder Systems Prime" + "REINTENTAR" | one reload | — | observed once, not rebuilt |
| 5 | Menu overlay | click | 600ms fade; panel 550ms/400ms cubic-bezier(.2,.85,.25,1) | measured |
| 6 | Gate fade | enter | 700ms cubic-bezier(.22,1,.36,1) | measured |
| 7 | Link colour | hover | 300ms | measured |

## Responsive
Desktop only observed; CSS breakpoints 767px, 1100px, 475px. On phones the posters stack and the cookie panel spans the bottom.

## What Does Not Exist
Prices, forms, video controls, carousels, marquee, typing effects, top navigation, conventional footer.

## Build
One `index.html`, inline CSS/JS/SVG, hash route for the plain 404. Reduced motion: no loader count, no camera zoom, no flicker.

## Verify
- Loader → gate → tour; "Entrar sin sonido" enters.
- Four events and the full opening hours are present; no currency symbol anywhere.
- The end of the tour loops back to "Eventos".
