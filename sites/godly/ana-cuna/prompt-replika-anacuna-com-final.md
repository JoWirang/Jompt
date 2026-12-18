# Klara Holm Studio — Illustrator Portfolio (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding a bold, playful illustrator portfolio: white page, black rounded sans, pill-shaped links and a stack of huge overlapping project titles.

## Goal
Build a 1:1 replica of https://klaraholmstudio.example (illustrator portfolio, Spanish/English) with the homepage and the About view, in one self-contained `index.html`.

## Rules
- Copy every string verbatim, including Spanish copy and accents.
- Colours in words: white background, black text; pills are white with a thin black outline and fill mint green when active or hovered; project rows fill pale pink, lilac or mint on hover, instantly with no transition.
- Plain, bold, rounded sans-serif; generic stacks only. No external fonts, images, `<video>`/`<audio>` or requests. Illustrations become neutral grey placeholders.
- No loader and no cookie banner. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Klara Holm Studio, freelance illustrator. Languages ES / EN. Observed 27 Nov 2026 on desktop (1919×998).

## §2 Pill bar
No header bar. Top row of pill links: "KLARA HOLM STUDIO" top left; "SHOP", "PLAY", "ABOUT", "ES", "EN" and a cart icon with "0" top right. A "Prev" link with a small image sits above the list (not clicked, inert).

## §3 Hero
No separate hero; a large empty white area (about half of the first screen) where the hero illustration should be. Keep it empty.

## §4 Project list
Long vertical list; each row is a huge black title clipped at the bottom by the next row (110px measured size), with a small client pill on the right:
1. "INDIE PLAY FESTIVAL" — "INDIEPLAY"
2. "MI PSICÓLOGO ES UNA MÁQUINA" — "WESHIP"
3. "EL PERRO QUE PUDO SER" — "CLIENTE"
4. "MI BEBÉ Y YO" — "EL DIARIO SEMANAL"
5. "PLAYGRID" — "GRIDCO"
6. "HACER MÁS CON MENOS" — "MACBURGER"
7. "JAMIE BLUNTE" — "JAMIE BLUNTE"
8. "EL MUNDO DEL REVÉS" — "EL DIARIO SEMANAL"
9. "LA SUEGRA" — "YOROKO"
10. "EL PEZ" — "THE METRO TIMES"
11. "EL CÍRCULO DEL SILENCIO" — "YOROKO"
12. "QUÉ ES EL METAVERSO" — "FADO"
13. "¿QUÉ HACE UNA MATEMÁTICA COMO TÚ EN UN SITIO COMO ESTE?" — "FADO"
14. "UN DÍA DE VERANO" — "EL DIARIO"
15. "ESPERANZA" — "EL DIARIO SEMANAL"
16. "EL OJO DE CRISTAL" — "YOROKO"
17. "PROMO" — "CANAL NORTE"
18. "REBELDES" — "CERVEZA 1910"
19. "PATRIMONIO MUNDIAL" — "HERITAGE FUND"
20. "VUELVE CASA" — "MONOCULAR"
21. "EL RUIDO DE LOS SUEÑOS" — "CLIENTE"
22. "BELLA" — "BELLA"
23. "BELLA II" — "BELLA"
24. "HOLA CARACOLA" — "CERVEZA 1910"
25. "THE BEAT" — "EL DIARIO"
26. "YOROKO" — "YOROKO"
No prices.

## §5 Footer
"KLARA HOLM STUDIO ILUSTRACIÓN © 2026" left, "LEGAL | COOKIES" right.

## §6 About
"ABOUT" pill filled mint. "Soy Klara Holm Studio, ilustradora freelance y profesora de infografía.", "hello@klaraholmstudio.example", "+34 600 000 000", "BEHANCE", "INSTAGRAM", "TWITTER", "LINKEDIN", "Realizo proyectos de ilustración nacionales e internacionales.", "Suelo trabajar en proyectos de ilustración editorial, ilustración publicitaria e infografía.", "Clientes": THE METRO TIMES, PLAYGRID, WESHIP, SHOWBIZ WEEKLY, TEXTILIA, QUICK COMPANY, MONOCULAR, ADOBO, STREAMFLIX, PDX, FORTUNA, HERITAGE FUND, RAILIF, RETINO, SNAPCHATTER, EL DIARIO, VOLANDO, YOROKO, WIRELESS. Two grey placeholders stand in for the small illustrations (blue hand with flower beside the headline, pink creature bottom right). The project list follows below.

## §8A Motion Table
| # | Element | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Nav pills fill mint | Hover | Not observed as animation (instant) | not recorded |
| 2 | Project row fills pink / lilac / mint | Hover | Not observed as animation (instant, no cursor preview) | not recorded |
| 3 | Rows and thumbnails appear while scrolling | Scroll | Not observed (lazy loading) | not recorded |
| 4 | Carousel auto-slide | Homepage | Not observed | not recorded |

Documented: 0 animations.

## Responsive
Desktop only checked; scale titles with the viewport on narrow screens.

## What Does Not Exist
Hero illustration, cookie banner, loader, prices, cursor-following previews, marquees.

## Build
Inline CSS/JS; hash views (#/ and #/about); only "ABOUT" and the logo pill navigate; everything else is inert.

## Verify
26 rows in order, clipped titles, instant hover fills, About copy verbatim, no external requests.
