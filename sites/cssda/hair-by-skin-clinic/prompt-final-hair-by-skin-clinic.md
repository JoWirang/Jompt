# Lumen Wellness By Clarelle — Hair Transplant Clinic Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds premium medical-aesthetic clinic sites: a deep navy header, gold call-to-action buttons, full-width lifestyle photography and a clean geometric sans.

## Goal
Build a 1:1 replica of the Lumen Wellness By Clarelle site, a fictional clinic dedicated only to hair transplants in the fictional towns of Port-Lune and Vauclair (region Basse-Marelle). One `index.html` holds the home page plus hash views for the contact page (`#/contact`) and the site's 404 page (/pricing, /about, /blog, /careers). Page title: "Greffe de Cheveux à Port-Lune | Lumen Wellness By Clarelle | Implants". All visible copy stays in French, verbatim.

## Rules
- Copy every quoted French string verbatim, including capitalisation. Paragraphs not recorded word for word are short French summaries.
- No prices, no testimonials, no reviewer names. The map panel shows only "4.7 stars, 35 reviews" and a pin labelled "Lumen Wellness"; draw it as a static CSS map.
- The hero H1 fades and slides in after load (not visible immediately after reload). No carousel autoplay: the carousel moves only by its pagination "1 2 3 / 3".
- The dark header stays at the top while scrolling.
- Colours: navy #000820, gold #D4AF37, white #ffffff, link blue #0274be, grey #737373. Font: a geometric sans with a neutral sans fallback, generic stacks only.
- No video, no cookie banner, no loader.

---

# Replica Specification

## §1 Identity and header
- Logo "Lumen Wellness BY CLARELLE".
- Menu: "CABINET", "LES GREFFES", "HAIRFORM", "TRAITEMENTS", "TARIFS", "ACTUALITÉS", "CONTACT"; phone "07 00 00 19 00"; gold button "PRENDRE RENDEZ-VOUS".

## §2 Hero
- Photo area: a young man on a rocky beach (CSS gradient placeholder).
- H1 "Lumen Wellness By Clarelle"; subtitle "Greffe de cheveux à Port-Lune & Vauclair"; button "EN SAVOIR PLUS".

## §3 Intro
- H2 "Greffe de cheveux à Port-Lune & Vauclair" and "GREFFE DE CHEVEUX À PORT-LUNE & VAUCLAIR".
- H3 "Centre spécialisé dans le traitement de la calvitie à Port-Lune & Vauclair".
- H2 "Spécialiste de la greffe capillaire", H2 "Un centre dédié uniquement à la greffe de cheveux".
- Summary: a centre devoted only to hair transplants, specialist in baldness in Basse-Marelle; hair loss is common, and transplanting is a specialist craft.

## §4 Carousel (3 slides, pagination "1 2 3 / 3")
1. "TRAITEMENT DE LA CALVITIE EN BASSE-MARELLE" / "L'art de la greffe de cheveux"
2. "L'HYPERSPÉCIALISATION"
3. "UNE TECHNOLOGIE DE POINTE POUR DES RÉSULTATS NATURELS" / "UN MÉDECIN À VOTRE ÉCOUTE"

## §5 Articles
- H2 "LES DERNIERS ARTICLES SUR LA GREFFE CAPILLAIRE".
- H4 "Mésothérapie et PRP capillaire à Port-Lune : Des traitements efficaces avant ou après une greffe ?"
- H4 "Pourquoi je perds mes cheveux ? Différencier l'alopécie saisonnière de l'alopécie androgénétique"

## §6 Map panel
- Static map with "4.7 stars, 35 reviews" and the pin "Lumen Wellness".

## §7 Footer
- H2 "SPÉCIALISTE DE LA GREFFE CAPILLAIRE EN BASSE-MARELLE"; H3 "Lumen Wellness By Clarelle".
- "12 BIS RUE DES SAULNIERS, 00170 PORT-LUNE", "07 00 00 19 00".
- Links "Accueil", "Le centre", "Greffe capillaire", "Hairform", "Actualités", "Mentions légales", "Contact", "Venir au centre"; credit "SANTELIA".

## §8 Sub-pages
- #/contact: H1 "NOUS CONTACTER"; form fields "Nom", "Prénom", "Tel.", "E-mail", "Message"; button "Envoyer".
- 404 view: H1 "Cette page ne semble pas exister." with a search field "Recherche...", header, footer and the latest articles.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Dark header stays on top | not recorded | not recorded | Unverified |
| 2 | Hero H1 fade/slide in | not recorded | not recorded | Unverified |
| 3 | Video | none | n/a | Verified |
| 4 | Iframes (hidden tag manager, map) | static | n/a | Verified |
| 5 | prefers-reduced-motion | present (2 rules) | n/a | Verified |
| 6 | Keyframes in CSS | 13 (fadeIn, fadeInUp, fadeInDown, fadeInLeft, spin ...) | n/a | Verified |
| 7 | General transitions | .2s / .3s / .5s | ease-in-out | Verified |
| 8 | Spinner | 2s | linear | Verified |
| 9 | Map panel | static | n/a | Verified |
| 10 | Other motion | none observed | n/a | Verified |

## Responsive
Under 900px the menu collapses behind a button, the phone and gold button move into it, and article cards stack.

## What Does Not Exist
No prices, testimonials, reviewer names, video, carousel autoplay or cookie banner.

## Build
One self-contained `index.html`, inline CSS and JS, no external resources, CSS placeholders for photos and the map, hash routing, prefers-reduced-motion support.

## Verify
- English slugs (#/pricing, #/about, #/blog, #/careers) show the French 404.
- The carousel changes only on pagination clicks.
