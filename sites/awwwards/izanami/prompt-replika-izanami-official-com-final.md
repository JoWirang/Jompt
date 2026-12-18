# ClearLedger — Harmony Architecture Studio (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who builds quiet, contemplative architecture studio sites: elegant light serif, small widely spaced capitals, misty imagery and a lot of stillness.

## Goal
Rebuild the site of ClearLedger, a fictional architecture and design studio joining Japanese craft with the fictional desert city of Mirado (clearledger.example), as one `index.html` with the home page and `#/philosophy`.

## Rules
1. Copy text verbatim; capitals typed literally, no CSS `text-transform`.
2. Keep the oddities: "Rooted in ancient Mayan plant", lower-case "centered in mirado", header "ClearLedger" vs footer "clearledger", duplicated footer links.
3. The loader "0" stays static; do not count it up.
4. Do not build a menu panel, cookie banner, forms or newsletter.
5. Photographs are labelled placeholder boxes; do not draw forests or gardens.
6. Colours and fonts are described in words; use a generic mincho-like serif.

---

# Replica Specification

## §1 Look
Black loader and bars, white text; misty muted green-grey forest hero with rainbow fringes on the trees; dark sections with pale grey text (#D9D7D4 on #0A0801, accent #CAA100). Light serif headings; small light spaced capitals for labels.

## §2 Loader
Black with a static "0" bottom left, then home (shortened).

## §3 Header
Top left a tall white labyrinth-like stacked logo with "ClearLedger" below. Top right "EN", "JA" (a small dot above each) and "MENU" with a dot.

## §4 Hero
Full-screen forest photograph; large "Remember who you are" centre-left. Bottom bar: "©2026", live clocks "HH:MM:SS GST, MIRADO" and "HH:MM:SS JST, KISARAGI JPN", "SCROLL". On scroll the photo stays pinned, zooms very slightly and the heading fades away.

## §5 Sections in order
1. "Harmony is not something to be created. It is something to be remembered." / "ClearLedger is the force that remembers what the world has forgotten. Through craft, art, and architecture — we bring back the balance within ourselves and the world around us." / "View Philosophy" (side label "philosophy").
2. "Designing the Dimensions of Life" / "Life is made of many dimensions — inside and outside, past and future, self and others. Through architecture and design, ClearLedger brings these dimensions into harmony, letting people live as themselves and live more deeply." / "View Projects" (label "our projects"), with a zen-garden photo.
3. Project cards "MAYA — 2026", "WORLD — 2026", "SPACES — 2026".
4. "A Japanese spirit of harmony, reimagined through architecture and design. We create spaces shaped by nature — where light, material, and time invite you to return to what is essential." / "View Company".
5. "the art of japanese craftsmanship" / "In the heart of every creation lies a sacred process — the weaving of bamboo, the shaping of clay, the patient drying of wood — that carries the spirit of harmony. Rooted in ancient Mayan plant, craftsmanship is not merely technique — it is a dialogue with nature and a way of living." / "ClearLedger was born from the union of Japan and Mirado — two cultures meeting across the sea. Inspired by the quiet beauty of Nanto's zen gardens and the dynamic energy of the desert, we create spaces where tradition and innovation live in harmony. Our studio in Mirado brings Japanese craftsmanship to the world — a bridge between East and West, rooted in respect for nature and the pursuit of inner balance. Our philosophy, centered in mirado, remains the same: to create spaces where people can return to their true selves, and remember what it means to be truly alive." / "View Craft" (label "our company").
6. "From Mirado to the world, we continue to seek new ways to share the spirit of Wa — creating spaces that inspire, heal, and connect." / "View Company".

## §6 Footer
"clearledger", then "Projects" "Projects", "home" "home", "philosophy" "philosophy", "projects" "projects", "company" "company", "contact" "contact", "whatsapp" "whatsapp", "Instagram" "Instagram", "privacy policy" "privacy policy"; "mirado", "office k4-110", "sand tower,", "al marja,", "mirado"; "kisaragi", "hino bldg. 6f,", "2-8-1 aoba,", "naka-ku,", "kisaragi, jpn"; "©2026", clocks in lower case "gst, mirado" / "jst, kisaragi jpn", "top" "top".

## §7 Philosophy
Same forest image, side label "PHILOSOPHY", heading "Sharing / the Japanese Spirit / of Harmony".
"There was once a time in Japan — more than 10,000 years without war. A way of living in which all was received as a gift from nature — mountains, forests, seas, and land. And people knew themselves as part of the same living whole. To live without destroying nature. To honor life. To care for others as oneself. This way of being has long been carried as "和" Wa — the spirit of harmony. And it was never Japan's alone. Across the world, there have always been those who lived in harmony with all life."
"Today, as material abundance accelerates, it is easy to forget our natural way of being. With "和" Wa as one guiding thread, we seek to nurture it once again — joining hands with people everywhere who share the same aspiration. A world of love — for oneself, for others, for the Earth. Not led by one, but lived by many. We believe these small acts will become a greater harmony."
"our value":
- "01 / ESSENCE / 本質 / The ultimate essential." "Nature has never stopped giving. Neither do we. Not in pursuit of what is new - but of what has always been true. In an ever-changing world, we offer what is essential."
- "02 / EARTH / 地球 / Our stage is the Earth." "The shared home of all humanity - a beautiful, living planet that sustains us as we sustain it. As part of this living whole, we weave together cultures and wisdom to leave a gentle mark on the world we share."
- "03 / JOURNEY / 冒険 / A beautiful journey." "No maps. No fixed answers. Only the beauty of moving forward - savoring each step, embracing the unknown with open hands, with the quiet hope of leaving something worth remembering."
Footer as on home.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero heading fades, photo stays and zooms slightly | scroll | verified |
| 2 | Clocks tick every second (UTC+4 and UTC+9) | time | verified |
| 3 | Static "0" loader | load | observed, no motion |
| 4 | Section reveals | scroll | no motion observed (none built) |

## Responsive
Breakpoint 768px; fluid vw type. Below it the bottom bar wraps and cards stack.

## What Does Not Exist
Cookie banner, forms, search, newsletter, menu panel.

## Build
One `index.html`, inline CSS/JS, hash view, labelled placeholders. Reduced motion: no loader, no heading fade or zoom.

## Verify
- Clocks advance every second with the GST and JST labels.
- Footer links appear twice each.
