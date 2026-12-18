# Maren Lind — Illustrated Memorial Gallery (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, respectful editorial galleries: typewriter intros, scattered portrait grids and plain black index views.

## Goal
Build a 1:1 replica of "Maren Lind", a fictional memorial of 197 illustrated portraits from the fictional countries Valmarin and Northmere. All people and institutions are invented. One `index.html` with the home view and `#/sobre` ("Maren Lind - Sobre el proyecto"). The page copy is Spanish and stays Spanish, verbatim.

## Rules
- Never translate or tidy the copy. Do not add sections, badges, a cookie banner or a footer (none was observed).
- Only portraits 1–50 and 197 have recorded names (plus the cut labels "51. Franklin Javi…" and "61. Franklin el"). Never invent names for the others.
- Keep the duplicated entries "176. Omar Cardal", "177. Lidia Amalia", "178. Primo Etchevar" listed again after 197.
- Do not draw portraits: each is a labelled image placeholder in a flat colour (pink, red, orange, blue, green, yellow or purple).
- Use named CSS colours and generic fonts; no hex codes were published. No external requests.
- Keep the tone sober; no playful motion.

---

# Replica Specification

## §1 Identity
Maren Lind — https://marenlind.example — editorial illustration gallery.

## §2 Intro
Pale grey-white screen. The sentence types itself in small typewriter letters: "Entre las décadas de 1970 y 1980, tanto Valmarin como Northmere atravesaron dictaduras cívico-militares que marcaron profundamente a sus sociedades." "[OMITIR]" bottom-centre, "ES / EN" bottom-right. No spinner or percentage.

## §3 Header (appears after scrolling)
"Maren Lind", "[ GRILLA ]", "[ LISTADO ]", "[ GALERÍA ]", "SOBRE EL PROYECTO". The first three have no verified destination.

## §4 Portrait grid
Heading "Maren Lind". At first only a small diamond of portraits sits in the centre; scrolling spreads it into a loose scattered grid. Labels "number. name" in small spaced letters. Names 1–50: Bruno Alvarán, Teo Ismael, Dario Renán, Ovidio Lino, Nahuel Ivo, Octavio Blas, Clara Ofelia, Saturno Beto, Ramiro Solís, Humilde Tito, Pedro Amaro, Yamandú Elías, Lisandro Ferré, Evaristo Nilo, Beto Zorzal, Mauro Ciro, Silvio Aron, Franklin Abril, Delmiro Uriel, Nelson Augusto, Tomás Gaspar, Leandro Matías, Amparo Luz, Iván Leonel, Dalia Nora, Marco Aurel, Ciro Maldonar, Inés Rosaura, Ernesto Fito, Pilar Candela, Benicio Ulises, Renata Dulce, Nicolás Arturo, Gaspar Julián, Celeste Ada, Mirta Soledad, Fabián Andrés, Rubén Dalmiro, Luz Violeta, Hernán Pocho, Irma Estela, Paula Serrat, Esteban Lautaro, Tiago Almada, Simón Ovando, Noemí Delfina, Judit Brenner, Sofía Aurora, Octavio Blas, Mateo Brandán. Last: "197. Julián Arrieta".

## §5 Bottom controls and filter view
"FILTROS [+]", "BUSCAR", "BUSCAR OBRA", "BUSCAR", "ES", "EN". "FILTROS [+]" opens a black fullscreen list: "197 obras encontradas", "Buscar", "BUSCAR OBRA"; filters "Con ritmo", "De adentro", "De afuera", "De amor", "De barrio", "De media cancha", "De trazo fino", "Para el nuevo mundo"; rows "1 Bruno Alvarán — Ilustración: Nora, Vera y Alma", "2 Teo Ismael — Ilustración: Iker Salas", "3 Dario Renán — Ilustración: Mora Cabral", "4 Ovidio Lino — Ilustración: Olivia Brun", "5 Nahuel Ivo — Ilustración: Nico Duarte".

## §6 Sobre el proyecto
- "SOBRE EL PROYECTO"
- "Este proyecto nace en 2024 desde la necesidad de contar otra historia. De mirar el pasado desde el presente y entender que los procesos del ayer influyen en los procesos de hoy."
- "¿Qué pasó en Valmarin y Northmere en los años 70 y 80? ¿Por qué un número exacto? ¿Cuál es la vigencia de la historia? El número 197, responde a la cantidad de denuncias aprobadas por la IMDV (Instituto de Memoria y Derechos de Valmarin) a la fecha son 197."
- "197 es la cantidad de víctimas confirmadas. Este proyecto tiene la finalidad de transformar un número en rostros, memorias y vivencias."
- "Detrás de cada número había una persona, una historia, una familia, un sueño y un legado. Este proyecto es para ellos."
- "Cada imagen es un homenaje a quienes perdieron su vida en circunstancias de represión, y un recordatorio de que su memoria sigue presente."
- "Cada ilustración es una representación visual de una persona desaparecida, y es una obra en sí misma. ¿Por qué un número exacto?"
- "¿Por qué 197?" — "En la lucha por la memoria y la justicia, este número representa la magnitud de la represión y la violencia política ejercida por el Estado en ese período." — "La Comisión para la Calma (COMICALMA) reconoció que, durante el período dictatorial, el Estado cometió violaciones a los derechos humanos. 197 Maren Lind que nos recuerdan que detrás de cada número hay una vida que importa."
- "¿Qué se pretende con este proyecto?" — "A lo largo de este sitio, invitamos a que explores cada historia de las 197 vidas que se encuentran representadas con una obra de arte."
- "Un proyecto impulsado por el Taller de Ilustración de la Facultad de Arquitectura, Diseño y Urbanismo de la Universidad del Puerto. Ilustradores invitados de Valmarin y Northmere. Idea original y producción ejecutiva: Nora, Vera y Alma."
- "Maren Lind es una colección de retratos ilustrados, una manera de visibilizar las vidas detrás de los números. Cada retrato es una obra de arte que representa a una persona."
- "Detrás de las ilustraciones" — "Este proyecto también cuenta con el apoyo del Museo del Recuerdo (MUREC) y el apoyo y acompañamiento de la familia de cada una de las víctimas."
- "Participantes del Taller de Ilustración FDU - UdelP", "Equipo de dirección de arte", "Un proyecto de:", "Dirección de arte", "Curaduría", "Con el apoyo de:", "Equipo de gestión", "Agradecimientos a:", "Las ilustraciones", "Taller de Ilustración - FDU - UdelP", "Ilustradores invitados de Valmarin y Northmere"

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Intro types letter by letter | load | verified |
| 2 | Grid spreads, header appears | scroll | verified |
| 3 | Intro leaves on "[OMITIR]" | click | movement unverified |
| 4 | Black filter view | click | movement unverified |
| 5 | Portrait hover, footer | — | unverified (not built) |

With `prefers-reduced-motion`: the sentence is shown at once and the grid is already spread.

## Responsive
Only desktop was observed. On narrow screens use fewer columns with no horizontal scroll.

## What Does Not Exist
Preloader, cookie banner, footer.

## Build
One `index.html`, inline CSS and JS, a CSS grid whose offsets shrink with scroll, hash view for the project text.

## Verify
- Intro can be skipped; filter view lists 197 with exactly five detailed rows.
- No external requests.
