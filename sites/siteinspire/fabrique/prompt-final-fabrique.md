# Beacon Labs Lab — Digital Design Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds agency sites exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of Beacon Labs Lab (beaconlabslab.example), a fictional Dutch strategic digital design agency, as one `index.html` with hash views: home `#/`, `#/blog`, `#/contact`, and the 404 view "Oeps!" used for `#/pricing`, `#/about` and `#/careers`. Dutch copy verbatim; English only where the site shows English.

## Rules
- Copy text verbatim. Do not complete text that was not recorded; summarised passages stay summarised.
- White page, dark ink #1e1e1e, yellow accent #f5ea04 for the CTA block, black strip at the bottom of the footer. Generic font stacks only.
- Use the measured motion values in §8A; everything else is "not recorded".
- Case images, the hero media and blog images become labelled gradient panels. No `<video>`, `<img>`, `<iframe>`.
- The source shows a fixed cookie banner at the bottom of every page; build it with its two buttons, dismissible.
- No prices, no testimonials.

---

# Replica Specification

## §1 Identity
Name "Beacon Labs Lab", tagline "Strategic Digital Design". Home title "Beacon Labs Lab - Strategic digital design". Blog title "Blog | Beacon Labs Lab". Contact title "Contact studio Grachtstad en Rivermond | Beacon Labs Lab". 404 title "Beacon Labs Lab - Strategic digital design | Beacon Labs Lab".

## §2 Header
Wordmark "Beacon Labs Lab / Strategic Digital Design" on the left, link "Neem contact op" on the right.

## §3 Hero
H1 on two lines: "Designers en engineers" / "Storytellers en strategen". Below it a large black media rectangle (labelled panel; only a small centred image was seen after scrolling; no playing state observed). Slow zoom (80s linear infinite) on the media.

## §4 Intro
H3 "Wij zijn Beacon Labs Lab" + summarised introduction: Beacon Labs Lab has been impossible to put in a box since 1992 — analytical and creative, speaks from the heart and delivers measurable results by making the complex simple, asking further questions and being curious; the digital design agency that dares to choose.

## §5 Cases
H3 "Bekijk ons werk" and five case panels (H2 + tagline):
- "HOLMA-app" — "Native shop voor de echte HOLMA-fan"
- "Lowfield" — "Travel guide to the campingflight"
- "Rijkhaven Museum" — "Dichter bij de Oude Meester"
- "RS stations 2030" — "Visie op de stationsmiddelen"
- "Bubblefold Games" — "VR als tool tegen polarisatie"
Links "Alle cases" / "Bekijk alles". Case images reveal on scroll.

## §6 Services
H3 "Wat we doen"; H2 "Design" (brand mentality and user behaviour in form, style and experience); H2 "Strategie" (from an idea to a strategy uniting brand, positioning and technology); H2 "Development" (only by integrating design and development do you make optimal user experiences).

## §7 Blog teaser
H2 "Wat wij vinden, denken en delen", H3 "Blogs en nieuws", three cards:
- "Wij verhuizen in Rivermond naar het Groot Lumenhuis!" (move in March 2026 with sister companies Q-Nine, Essenta, Curavento and Eldora Consulting)
- "Brands & agents 1: Bring back the middleman" (English post on personal AI agents)
- "Schurende doelen in de openbare ruimte" (conflicting goals for public space at the Vakdag Publieke Ruimte 2026 in Vechtstad)
Then H3 "Leer ons kennen".

## §8 CTA and footer
Yellow block: H1 "Meer weten?" + button "Laat een bericht achter". Footer: wordmark; links "Over ons", "Cases", "Services", "Onze mensen", "Blog", "Nieuwsbrief", "Contact", "Werken bij", "English", "Privacyverklaring", "Cookiebeleid"; four social icons; badges "Agency 100", "Design Guild Lid", "Digital Agencies Network", "Cloud Partner", "Top1000 2022", "TRUE", "cms badge"; black strip "We are part of Eldora, a consultancy collective helping leaders create great change."

## §9 Cookie banner
Fixed at the bottom: "Beacon Labs Lab maakt gebruik van cookies en daarmee vergelijkbare technieken om jou een optimale bezoekerservaring te bieden, jouw surfgedrag te meten en om je zo nu en dan relevante advertenties aan te bieden. Pas voorkeuren aan" + "Alles accepteren" and "Alleen noodzakelijk".

## §10 Sub-views
- 404 (`#/pricing`, `#/about`, `#/careers`): H1 "Oeps!" + "We hebben ons best gedaan (ja, echt waar), maar we kunnen deze pagina niet meer vinden. Misschien kunnen we je op de homepage verder helpen." + large blank white area.
- Blog: H1 "Blog"; cards "Brands & agents 1: Bring back the middleman" (tag "Blog", Jorrit Vandael) and "Terugblik round table ‘Van visie naar versnelling’" (tag "Nieuws", Mirte Hoogland, 13 oktober 2026); images are light-grey blank rectangles.
- Contact: H1 "Contact"; "Neem contact met ons op voor een vraag of nieuwe opdracht of bezoek een van onze studio's."; yellow card H1 "Nieuwe opdracht?" + "Laat een bericht achter"; black card "Schrijf je in voor onze nieuwsbrief"; details hello@beaconlabslab.example; Grachtstad — 000 - 0000001, Lindenkade 12, 0000 AA Grachtstad; Rivermond — 000 - 0000002, Havenplein 8, Unit A1, 0000 BB Rivermond.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Logo transition | 800ms forwards | ease-in-out | verified |
| 2 | Media zoom | 80s infinite | linear | verified |
| 3 | General transition | 300ms | ease-in-out | verified |
| 4 | Opacity | .1s–1.25s | ease / ease-in-out | verified |
| 5 | Transform | 300ms / 500ms / 900ms + 200ms delay | ease-out / ease-in-out / cubic-bezier(0.89, -0.03, 0.38, 1.38) | verified |
| 6 | Background / border / colour | .6s / 300ms / 500ms | ease / ease-in-out | verified |
| 7 | Scroll-reveal of case images | scroll-bound | not recorded | verified |

## Responsive
Breakpoints 600 / 900 / 1600px. Below 900px cases and services stack in one column; footer links wrap.

## What Does Not Exist
Prices, testimonials, playing video, forms on the home page, login.

## Build
One `index.html`, inline CSS and JS, hash routing, gradient panels for imagery, dismissible cookie banner.

## Verify
- Home shows hero, intro, five cases, three services, three blog cards, yellow CTA, footer with black strip.
- `#/about` shows "Oeps!"; `#/blog` two cards; `#/contact` the two studios.
- No external requests; reduced motion stops zoom and reveals.
