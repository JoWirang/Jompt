# Verdant Market Two — Café / Madeleine Shop Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds warm, photo-led café sites 1:1, with burgundy and cream branding and outline display type.

## Goal
Rebuild Verdant Market Two (https://verdantmarkettwo.example), a French madeleine café in Chamberí, Madrid, as one `index.html` with the homepage plus the CAFÉ menu tab as a second view. Spanish copy is kept verbatim (it is the site's language).

## Rules
1. Copy text verbatim; write capitals literally in the HTML (no `text-transform`). Keep cut-offs: "Una elaboraci", "Visual, diferente", and "EXPRESSO" (not "ESPRESSO").
2. Keep numbers exactly: "4,9", "01/04", "1365", "03", "11", "04", "06", "13:00–20:30", "11:00–20:30", "14:30–20:30", "+34 600 000 149", "C/ DE LOS ALMENDROS, 14", "CHAMBERÍ, 28099 MADRID", "© 2026 Verdant Market Two".
3. Add nothing: no prices anywhere, no cookie modal, no newsletter, no marquee.
4. The "SIGUE BAJANDO" badge is static. Tabs swap MADELEINES ↔ CAFÉ; PARA LLEVAR is inert. "SOBRE EL CAFÉ" scrolls to `#story`. The history carousel is static (counter "01/04"). The Instagram count stays 1365.
5. All other links (order, IG, maps, privacy, terms, EN/FR) are inert.
6. Colours: cream / off-white page, dark wine-red / burgundy headings, a curved burgundy history band and burgundy map, pink active tab and Instagram button, dark brown-grey body text. Measured CSS values: burgundy #500018 / #63001e, dark #3d0012, cream #f6efe6, tan #c4a484. Fonts: generic stacks only (italic serif for "Nuestras", "reinventada", "Chamberí"; bold capitals for headings; spaced small capitals for "— CARTA —"-style labels; a script logo).
7. Photos are CSS-gradient placeholders. No audio, no video.
8. Sections fade in on scroll: 0.9s cubic-bezier(.2,.7,.3,1), translateY(14px), delays 80/160/240/320ms; force-visible after 1.4s.

---

# Replica Specification

## §1 Identity
Verdant Market Two — madeleines and specialty coffee, Chamberí, Madrid. No login, no forms, no cookie modal, no prices.

## §2 Header and hero
Header: hamburger icon, script logo "Verdant Market Two", language links "ES" (selected, cream pill) "EN" "FR".
Hero over a full-bleed photo (iced coffee with a red sticker, yellow-glazed madeleine on wood, dark red tiles): "G ★★★★★ 4,9" (low contrast) | "MADELEINES FRANCESAS. MAÑANAS DE MADRID." (first two lines hollow outline, third solid cream) | "Algo nuevo se hornea en Chamberí. Madeleines recién horneadas cada día, maridadas con cafés de especialidad. Un sabor nuevo cada semana, los clásicos de siempre y un pequeño capricho para los peludos." | buttons "ENCUENTRA TU FAVORITA →" and "SOBRE EL CAFÉ" | round badge "SIGUE BAJANDO · SIGUE BAJANDO · SIGUE BAJANDO ·" around a down arrow, bottom right.

## §3 History (#story)
"— NUESTRA HISTORIA —" | "UNA TRADICIÓN" / "reinventada" | "En Verdant Market Two creemos que una madeleine puede contar mucho más que una receta." | "Todo empieza con una receta francesa tradicional, transmitida de generación en generación. Una elaboraci" | "Esa receta original es el corazón de Verdant Market Two." | "Verdant Market Two también nace de la idea de reinterpretar lo clásico. De mezclar tradición con creatividad, París con Madrid, lo artesanal con lo inesperado." | stacked overlapping photo cards, "ARRÁSTRAME →", "01/04", "Previous card" / "Next card" (inert). Cream ground with a burgundy curved band.

## §4 Menu — "— CARTA —" (tab MADELEINES)
"Nuestras" / "MADELEINES" | "Una selección de madeleines recién horneadas, cada una con su propia personalidad." | tabs "MADELEINES" "CAFÉ" "PARA LLEVAR". Two-column list, each item with a small square photo.
- "CLÁSICOS" "03": "VAINILLA" — "La clásica y favorita de siempre. Suave, esponjosa y con un toque de vainilla natural que nunca falla."; "CHOCOLATE" — "Intenso, jugoso y con chocolate de verdad. Para los que creen que nunca hay suficiente cacao."; "MARMOLEADA" — "Un mármol de vainilla y chocolate en cada bocado. La más bonita de la vitrina y una de las favoritas."
- "ESPECIALES" "11": "WHITE PISTACHO" "Best seller" — "Pistacho cremoso con chocolate blanco. El dúo que nos hace famosos — y nuestro best seller."; "ROSA" — "Rosa y frambuesa con un toque floral. Dulce, elegante y con el color más instagrameable."; "MATCHA" "Best seller" — "Matcha de grado ceremonial con el equilibrio justo de dulzura. Para los amantes del té verde."; "ARÁNDANOS" — "Arándanos frescos y un toque de limón. La más jugosa y afrutada de la carta."; "LIMÓN" — "Ácida, fresca y muy madrileña. Con ralladura de limón y un glaseado que brilla."; "COCO CON CARBÓN ACTIVO" — "Coco y carbón activo. Negra por fuera, sorprendente por dentro."; "CHAI" — "Especias chai con un fondo cálido y dulce. Perfecta con un café."; "FRESA" — "Fresa fresca con un dulzor natural y un color precioso."; "NARANJA" — "Naranja natural con ralladura y un toque de miel."; "MANGO" — "Mango tropical con un dulzor suave y un aroma que enamora."; "SPIRULINA AZUL" — name only.

## §5 CAFÉ tab view
"Nuestras" / "BEBIDAS" | "Espresso y café de especialidad. Matcha de grado ceremonial. Fruta de verdad, sin siropes."
- "CAFÉ DE ESPECIALIDAD" "04": "LATTE" — "Café espresso combinado con leche cremosa y suave latte art. Equilibrado, cálido y perfecto para cualquier momento."; "CAPUCHINO" — "Espresso intenso con espuma cremosa y un toque de cacao o canela. Clásico, elegante y reconfortante."; "EXPRESSO" — "Café espresso de sabor intenso y aroma profundo. Corto, potente y lleno de carácter."
- "BEBIDAS PREMIUM" "06": "COCO MATCHA" — "Matcha japonés de sabor suave y equilibrado combinado con leche cremosa. Refrescante, delicado y perfecto para amantes del té verde."; "CHAI LATTE" — "Bebida cremosa con especias chai como canela, vainilla y cardamomo. Dulce, aromática y muy reconfortante."; "UBE MATCHA LATTE" — "La mezcla más especial de Verdant Market Two: ube dulce y cremoso combinado con matcha japonés. Visual, diferente"
Active tab becomes a pink pill.

## §6 Catering
"— CATERING —" | "DÍAS GRANDES, MÁS DULCES CON Verdant Market Two" | "Bodas, inauguraciones, un martes en la oficina que quiere parecer menos un martes. Preparamos pedidos especiales y experiencias personalizadas para cualquier ocasión." | "PEDIR AHORA →" | pink gift-box photo.

## §7 Instagram
"— Verdant Market Two EN INSTAGRAM —" | "MIRA QUÉ SE ESTÁ HORNEANDO ANTES QUE NADIE." | "Únete a las 1365 personas que nunca se pierden una hornada — cada creación y bebida de temporada se estrena primero en nuestro Instagram." | pink button "@verdantmarkettwo.MADRID EN IG →" | six-photo grid.

## §8 Visit
"— PÁSATE A VERNOS —" | "ENCUÉNTRANOS EN" / "Chamberí." | "C/ DE LOS ALMENDROS, 14" / "CHAMBERÍ, 28099 MADRID" | "ABRIR EN MAPAS →" | burgundy map with "HOLD CTRL + SCROLL TO ZOOM" and "+" "−" "⌖".
"HORARIO": "Lun–Mar · 13:00–20:30" | "Mié · Cerrado" | "Jue–Vie · 13:00–20:30" | "Sáb · 11:00–20:30" | "Dom · 14:30–20:30". "TELÉFONO" "+34 600 000 149" | "EMAIL" "hello@verdantmarkettwo.example" | "PEDIDOS" "hello@verdantmarkettwo.example" | "SÍGUENOS" "Instagram" "WhatsApp".

## §9 Footer
Large script logo "Verdant Market Two" | "© 2026 Verdant Market Two — TODOS LOS DERECHOS RESERVADOS" | "PRIVACIDAD" "TÉRMINOS".

## §8A Motion Table
| # | Motion | Status | Duration / easing |
|---|---|---|---|
| 1 | Section fade-in on scroll | verified | 0.9s cubic-bezier(.2,.7,.3,1), delay 80–320ms |
| 2 | Badge rotation | not observed (build static) | not recorded |
| 3 | Hero button hover | none visible | not recorded |
| 4 | Tab swap MADELEINES → CAFÉ | content swap | not recorded |
| 5 | History carousel drag | untested (static) | not recorded |
| 6 | Instagram live counter | static 1365 | not recorded |

## Responsive
Only desktop (1919×998) observed. Under 800px: single column, menu list in one column, map below hours.

## What Does Not Exist
Prices, cookie modal, newsletter, marquee, PARA LLEVAR content, SPIRULINA AZUL description, audio.

## Build
One `index.html`, inline CSS/JS, tab switching via buttons, IntersectionObserver reveal with 1.4s fallback.

## Verify
No prices; badge static; CAFÉ tab swaps the list; cut-off texts kept; counter "1365"; no external requests.
