# Vespera Systems — Ice Pop Brand Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds playful, cartoon-styled consumer brand sites with a pinned full-screen 3D hero, rounded cards and chunky outlined display type.

## Goal
Build a 1:1 replica of the Vespera Systems site (fictional, https://vesperasystems.example): a Spanish ice pop brand with six character flavours and their "powers". One `index.html` with three views: home (Spanish copy), About (English copy) and the 404 page. Copy verbatim in the source language.

## Rules
- Copy text verbatim in the language it appears in (Spanish on home and 404, English on About). Do not translate the on-page copy.
- Character descriptions in "Hola!" were summarised in the observation, not copied: show only the six names.
- Colour and type in words only: bright yellow hero and header, red pool, black text and pill buttons, pink/green/blue/orange 3D characters, mint and pale yellow desert on the 404 page. Display type: big rounded letters with black outline; body: sans-serif. Generic font stacks, invented hex values.
- The source has a yellow loader with the logo and a thin progress bar, and a cookie banner always visible at the bottom ("Aceptar todas", "Rechazar todas", "Personalizar"). Build both.
- No prices anywhere. No `<video>`, no external resources. 3D scene and illustrations are CSS / inline SVG placeholders.

---

# Replica Specification

## §1 Identity
Vespera Systems, ice pop brand. Tab "Vespera Systems | Polos flash que despiertan la imaginación". Desktop observed.

## §2 Loader
Yellow screen with the "Vespera Systems" logo and a thin progress bar; disappears after loading.

## §3 Header (sticky)
"Nosotros", "Contacto", "Jugar", language button "ES", "Comprar", logo "Vespera Systems".

## §4 Hero (pinned, full screen)
Bright yellow scene with a red pool and cartoon 3D characters. Large yellow outlined text "POLOS FLASH QUE DESPIERTAN LA IMAGINACIÓN", "DESCUBRE LOS SABORES", "Ver cómo se juega". Intro card bottom right: "01 / 03", "¿QUÉ ES UN VESPERITO?", next arrow; clicking advances to "02 / 03" (its content was not recorded).

## §5 Hola!
"Hola!" with six characters: "EL GOLOSO", "EL INQUIETO", "EL DULCE", "EL ÁCIDO", "EL CHISPA", "EL MEDIADOR"; then "Comprar".

## §6 Nutrition panel "Limón"
"Sabor" "Limón"; "Contenido" "80ml"; "Energía" "72 kJ / 17 kcal"; "Grasas" "0 g"; "Grasas: saturadas" "0 g"; "Hidratos de carbono" "4,0 g"; "Hidratos de carbono: azúcares" "4,0 g"; "Proteínas" "0 g"; "Sal" "0,1 g".

## §7 SUS PODERES
Six flavours, five powers each:
- cherry: "Saborito", "Magnetón", "Alfombrator", "Camuflash", "Procraspin"
- cola: "Rebotador", "Acelerante", "Cosquilloso", "Pasarelator", "Molestador"
- strawberry: "Pandamode", "Gigantizador", "Blurbotrón", "Tirulín", "Profeprofe"
- lime: "Risatrón", "Cringeback", "Seabreltelón", "Invisiblix", "Mocosín"
- lemon: "Idiotizador", "Timeroll", "Ninjabomb", "Karaokey", "Semanator"
- orange: "Chillmax", "Mochimoco", "Transponedor", "Origamix", "Duplicador"
Then "LIBERA SUS PODERES" and button "Ver todos los sabores".

## §8 Footer and cookie banner
"2026 © Vespera Systems. Propiedad de.", "QRB", "Legal", "Cookies", "Privacidad", "Diseño y desarrollo por", "zumo". Cookie banner fixed at the bottom: "Aceptar todas", "Rechazar todas", "Personalizar".

## §9 About view (English)
Tab "About us | Quiénes somos". Nav "About us", "Contact", "Game", "Shop". Heading "THE POWER OF DOING NOTHING". Sections "Our values" and "FAQ" with "How many flavours do Vespera Systems come in?" — "Six. Lime, lemon, cherry, orange, strawberry and cola." Button "Play" (effect unknown).

## §10 404 view
Tab "Página no encontrada - Vespera Systems". "404" / "PÁGINA NO ENCONTRADA", link "Volver al inicio". Desert illustration: mint / pale yellow sky, cactus, clouds, a small character that differs per load.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Yellow loader | Shows, then hides | Verified | not recorded; use 1 s |
| 2 | Click | Intro card arrow | 01 / 03 to 02 / 03 | Verified | 600 ms cubic-bezier(0,0.57,0.53,1) |
| 3 | Load | Hero 3D scene | Unknown animation | Not verified | — |
| 4 | Hover | Buttons | Unknown | Not verified | 200 ms ease |
| 5 | Click | Cookie buttons | Not tested | Not verified | 200 ms ease |

## Responsive
Desktop only observed. Under 768px stack the hero text over the scene, move the intro card below it and use two columns for powers.

## What Does Not Exist
Prices, shop grid, video, carousel, marquee, popups.

## Build
One `index.html`, inline CSS/JS. Hash views (#about, #404). Intro card stepper. Cookie banner hides on any of its buttons. `prefers-reduced-motion` skips the loader and card transitions.

## Verify
- Spanish home copy, nutrition values and all 30 powers verbatim; About copy in English.
- Card advances to 02 / 03; About and 404 views open and return.
- No `<video>`, no external requests, no prices.
