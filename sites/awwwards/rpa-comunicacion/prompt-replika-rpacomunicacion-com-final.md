# Type & Grid — Event & Brand Experience Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, colour-shifting agency sites with giant rotating words, blob shapes and scroll-spy labels.

## Goal
Build a 1:1 replica of the Type & Grid site (fictional, https://typegrid.example; wordmark "TYG"): a Spanish event and brand-experience agency. One `index.html`: the home page and a second view "Manifiesto" (Menu > "Nosotros" > "Manifiesto", with a way back). Site copy stays in Spanish, verbatim; truncated words stay truncated.

## Rules
- Copy text verbatim (Spanish). Do not add sections or forms.
- Colours (from terminal inspection): navy #01065B, lime #D0F95F / green #92FF73, pink #FF58AC, lilac #868EFF, coral #FF514D, dark red #560900, dark green #1A3526. Accents shift with the rotating hero slide.
- Type in words: a heavy display sans for the wordmark and giant words; plain sans body. Generic font stacks only.
- Photos and the showreel are labelled CSS placeholders. No `<video>`, no external resources.
- A large privacy panel sits bottom-left on most views; it is not a full-page cookie wall. No login or age gate.

---

# Replica Specification

## §1 Identity
Type & Grid — "TYG es una Agencia de Eventos y Experiencias de Marca". Language: Spanish. Desktop observed.

## §2 Header
Wordmark "TYG" top left; menu button top right. Menu panel: "Home", "Nosotros", "Servicios"; under "Nosotros" the submenu "Equipo", "Manifiesto", "Clientes" with a photo. Fixed bottom-right label "Vamos con …" changes per section: "Vamos con todo.", "Vamos con servicios.", "Vamos con proyectos.", "Vamos con las noticias.", "Vamos con las marcas."

## §3 Hero
A large tilted photo in the centre with giant words around it: "Vamos con" + rotating word "ideas" (chandelier photo) / "eventazos" (robotics stage) / "garra" (catering), then "Vamos con todo." Small coloured geometric shape bottom right. Navy background with a repeating pale-lilac "TYG" pattern.

## §4 Intro (dark red)
"TYG es una Agencia de Eventos y Experiencias de Marca. Llevamos más de 20 años creando momentos que se quedan. La experiencia nos ha enseñado a hacer que todo salga bien, muy bien. Pero, sobre todo, nos ha dado la sensibilidad para ayudar a cada marca a que suene con su" [truncated] — "¡Bienvenido! Somos TYG, y crear experiencias únicas es nuestra pasión. ¿Quieres saber qué nos hace diferentes? Pues no te cortes y ¡echa un buen vistazo!" — pill "Conócenos".

## §5 Showreel
Full-width event photo with a lime play button: "TYG® Showreel", clipped "REDLIN", "TH AVENUE N".

## §6 Services (navy)
"Vamos" / "con" / "soluci" [truncated]. One huge irregular blob in the centre whose colour and label change on scroll: "Producción", "Planificación", "Comunicación", "Estrategia", "Medición de resultados".

## §7 Events (dark red, repeating "TYG" pattern)
"Eventos" / "con" / "vib" [truncated] — "¡A ver!" — "Si no lo recuerdas, es como si jamás lo hubieras vivido. Echa un vistazo a algunas de las cosas que sabemos hacer, ¡y vívelo con nosotros!" Three project photos then two: "MARE" / "Arcani"; "Northbeam Digital Conference" / "Northbeam"; "Voltaris Transform Day" / "Voltaris"; "I Feria del Voluntariado FUNDAVIDA" / "FUNDAVIDA"; "Tengo FOMO".

## §8 News (navy, pink blob)
"¡Extra, extraaaa!" — "¿Aún no te has enterado de lo último que se comenta en el sector? Pues ya que estás por aquí, quédate un rato y te ponemos al día ;)" — "¡Hablemos!" Two news cards: "6 preguntas que debes hacerte para evitar sustos en tu próximo evento corporativo." — "Ver más"; "Qué deberías esperar de la agencia de eventos que organiza la fiesta de Navidad de tu empresa." — "Ver más".

## §9 Brands (dark green)
"Marcas" / "que" / "impactan" — "El mundo de los eventos ha evolucionado. Si tú también lo sientes y quieres ser uno de los que están marcando la diferencia, llámanos y… ¡vamos!" White logos: "BANCOVA" [clipped], "PETRONA", "ocafon" [clipped], "VOLTARIS", "Sanmarco", "Salutia". Then a ribbon of concert photos.

## §10 Footer (navy, lime text, lime blob)
"Vamos" / "a hablar" / "¡Hola!" — "Aviso legal", "Política de cookies", "Política de privacidad", "Mapa del sitio" — "C/ Ejemplo, 12", "28000 Madrid", "+34 900 000 066", "hello@typegrid.example" — "Instagram", "Linkedin", "TikTok", "Youtube".

## §11 Second view: Manifiesto
"Eventos" / "con garra" / "y vibra." — "Manifiesto" — "Llevamos años en esto. Y cada evento sigue acelerándonos el pulso. Porque la experiencia no nos ha acomodado, nos ha hecho imparables. Cuanta más ambición, mayor convicción de que todo saldrá bien. Muy bien. Porque detrás de cada idea hay garra. Detrás de cada montaje, precisión. Y al frente de cada evento está la certeza de que va a emocionar. Vibrar con esa adrenalina del directo. Con lo que se siente, con lo que se queda, con lo que se recuerda. Acabar con la indiferencia en ese instante en el que todo cobra vida. En TYG no concebimos otra forma de crear experiencias. En TYG ¡Vamos con todo!" The paragraph fades from lime to grey-green as you scroll.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Auto | Hero word + photo | Rotate ideas / eventazos / garra | Verified | 2.5 s per word |
| 2 | Load | Intro screen | Navy, then "TYG" pattern, then hero | Not verified | — |
| 3 | Scroll | Services blob | Colour and label change | Verified | 0.33 s transform + 0.75 s morph |
| 4 | Scroll | "Vamos con …" label | Text changes per section | Verified | instant |
| 5 | Click | Menu / submenu | Appears instantly | Not verified | — |
| 6 | Scroll | Manifiesto paragraph | Lime to grey-green gradient with scroll | Not verified | continuous |
| 7 | Section | Privacy panel | Background colour follows section | Not verified | — |

## Responsive
Desktop only observed; stack columns under 900px.

## What Does Not Exist
No forms, login, age gate or full-page cookie wall; no playing showreel.

## Build
One self-contained `index.html`, inline CSS/JS, labelled placeholders, `prefers-reduced-motion` support.

## Verify
Hero word rotates every 2.5 s; services blob changes on scroll; "Vamos con …" label tracks sections; Manifiesto view opens from the menu.
