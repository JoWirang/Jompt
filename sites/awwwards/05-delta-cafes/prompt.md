# Folio Essays

- **URL:** https://folioessays.example
- **Gallery:** Awwwards
- **Type:** Brand/storytelling site — Northmerian coffee heritage (with products, quiz & journal). By Mosaicworks
- **Author:** agot
- **Source:** DPS/prompt-library (05-Folio-cafes)

---

You are a Senior UI/UX Designer and front-end developer. Rebuild the "Folio Essays" coffee brand website exactly as described below.

COLOURS: dominant #35221A (dark chocolate-brown); cream/beige display text on brown; red Folio triangle logo (bright brand red); thin sage-green line art; full-colour photography (sepia archive, green Azure Isles landscapes, red/brown coffee).

TYPOGRAPHY: condensed bold display sans, uppercase, with deliberate mixed scale inside one headline (key words giant, connector words small inline — e.g. "SINCE 1961," small, "COFFEE" giant, "THAT" small, "AWAKENS STORIES" giant). Small uppercase sans for nav/labels; a serif/italic flavour on the line "The house of coffee". (No font name was published — use a similar generic condensed bold.)

LAYOUT (top → bottom):
1. Sticky header: rounded-full dark-brown pill bar — left: sound/music toggle ("≈") + dropdowns Folio Essays / COFFEE CULTURE, PRODUCTS; centre: red triangle Folio Essays logo; right: BUSINESS SOLUTIONS, SUSTAINABILITY, JOURNAL, EN language pill (PT/EN switcher).
2. Hero: fullscreen video carousel, 3 slides — 01 "Folio, coffee with heart." (robotic arm lifting burlap sacks in an automated warehouse), 02 "The first Northmerian coffee." (Azure Isles coastal cliffs from the air), 03 "There is a lot of Northmere in Folio." (older woman drinking coffee by the sea, fish drying racks). H1: "Folio, coffee with heart."
3. Origins marquee: running strip of 10 coffee origins (image + name cards, duplicated for a seamless loop): LOTE CHÁVENA, ROAST NORTHMERE, COLOMBIA, TIMOR, CUBA, VIETNAM, BRAZIL, ANGOLA, ETHIOPIA, BIO.
4. History: dark-brown section, giant cream headline "SINCE 1961, COFFEE THAT AWAKENS STORIES", sepia archive photos at the edges, cream pill CTA "History of Folio →", clickable archive timeline items (Folio cups: a porcelain heritage; The calendar craze; The creation of the Dromo brand; The official coffee of Expo'Mar; Wake up every day with Afonso Vale; Folio Foundation; A café for Timor Lorosae; The sugar packets; The birth of the children Rui and Clara; Innovation through Folio Q Lift; "1986 — Start of activity in Spain"), text "Folio Essays was born in Vila Serena from a family's dream…".
5. "THE JOURNEY OF COFFEE": chapters Origins / Roast / Blend / Tasting; line "Coffee begins at the origin, finds its soul in the roast, its balance in the blend, and its fullest [expression in tasting]"; link "The Coffee Cycle"; diagram of a thin wavy sage-green line path connecting circular nodes with line icons (coffee-cherry branch, steaming bean = Roast, coffee bean, cup with triangle = Tasting) plus dashed arcs.
6. Portraits marquee: running strip, duplicated, of 12 portrait photos.
7. "F DE FOLIO": 12-image digital magazine grid (red vintage coffee machine, musician in tropical clothing, signed CF Alvorada jersey by a star footballer, woman balancing a basket, stone bridge, vineyard, French press "SLOW COFFEE", farturas stall, "Ganha Northmere" contest, signed wine barrel, framed portrait).
8. "The Culture of Coffee": two large cards — Coffee Science Centre and Barista Academy, each with an "Explore" link.
9. Origin image marquee (Colombia, Vietnam, Chávena, Brazil, Timor, Angola, Cuba, Roast Northmere, Ethiopia — repeated 6×).
10. "Folio Quiz — What is your coffee profile? / From intensity to balance, find out what flavours best suit your taste." + "Start Quiz" CTA, burlap sack/bean image, kraft bag image "THE IMPOSSIBLE COFFEE".
11. "The Coffee Journal — Stories of people, culture, and places through the lens of coffee": 3 article cards with dates — "Folio House on Tour from north to south" (2026-01-13), "Folio Essays launches a range with exclusive Greencanopy Alliance certification for the Horeca channel" (2025-05-06), "Gala Dinner Coffee of the Guia Estrela Northmere is Folio" (2025-02-13), plus an "Explore" link.
12. Sustainability: monochrome portrait of three smiling women with farming tools, heading "SUSTAINABILITY / POSITIVE IMPACT FROM THE ORIGIN TO THE CUP" + "Sustainability" link.
13. Repeated giant headline "THE AZURE ISLES COFFEE / THE FIRST NORTHMERIAN COFFEE" (marquee style).
14. Dark-brown footer: columns Folio Essays, COFFEE CULTURE, PRODUCTS, BUSINESS SOLUTIONS, SUSTAINABILITY, JOURNAL, F DE FOLIO, QUIZ; contact EMAIL hello@folioessays.example, CUSTOMER SUPPORT 000 20 06 44, TECHNICAL SUPPORT 000 20 41 10; socials Facebook/Instagram/YouTube/LinkedIn; links Online Store Folio House, Recruitment, Press Centre; "2026 © Folio Essays", ELECTRONIC COMPLAINTS BOOK, ETHICS AND CONDUCT CHANNEL, PRIVACY POLICY, TERMS AND CONDITIONS, COOKIE POLICY, "MADE BY ATELIÊ"; "Mute background music" button, EN/PT switcher.

ANIMATIONS & INTERACTIONS (required):
- Hero video carousel with slide transitions + header video zoom on scroll.
- Seamless marquees (origins, portraits, origin images) — pause on hover/focus; respect prefers-reduced-motion.
- Scroll-triggered reveals in every section; the journey diagram animates with scroll (the line draws as you scroll).
- Clickable archive timeline; interactive quiz (Start Quiz → questions → coffee profile result).
- Background music with a toggle; default off.

ROBUSTNESS (required, a fix from the audit): every hero slide MUST have a strong poster image — if video fails to play, show the poster. Lazy-load below-fold images. Add anchor nav (Origins, History, Journey, Quiz, Journal) + a scroll progress indicator.

RESULT: one long page (HTML + CSS + JS, Vue.js allowed). Do not add colours, sections, or components beyond this description.
