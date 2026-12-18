# Mateo Cruz One — Swiss Creative Agency Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds stark black-and-white Swiss agency sites: big bold sans type, full-bleed image cards and generous whitespace.

## Goal
Build a 1:1 replica of the Mateo Cruz One homepage (`https://mateocruzone.example`), a fictional independent creative agency in the fictional Swiss city of Valrive. The whole site is in French: copy the French text verbatim, do not translate it. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`: the hero and the anniversary clip become black or labelled panels).

## Rules
- Colours: black `#000000`, white `#FFFFFF`, greys `#505050` / `#8C8C8C` / `#C8C8C8`, accent `#FF4B14`; inside images only: purple `#7B4BA8` (book cover), yellow `#E8C832` (card), red `#C8322B` (train), teal `#2E7D7B`.
- Type: one bold clean grotesque (generic stack); intro heading ~3.3rem; pill buttons (radius 9999px).
- The source shows a cookie dialog that stays open bottom-right; replicate it (buttons may simply close it).
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Name "Mateo Cruz One"; title "Agence de communication créative à Valrive | Mateo Cruz One". English paths (/pricing, /about, /blog, /contact, /careers) all show the same 404: black page, "404 Not Found ☹", "Back to homepage", and an animated ASCII-art silhouette made of "M", "C", "O", "+" and "$" that fades in and shifts.

## §2 Loader
Full-screen black loader with "Mateo Cruz One" and "agence créative suisse" centred in white; it can linger, keep it short in the replica.

## §3 Header (sticky)
Left "Mateo Cruz One"; centre-left "projets", "agence", "services" (sub-items "branding", "campagne", "digital"), "insights"; centre-right tagline "agence créative suisse"; right pill button "contact". White text on black over the hero, inverting to black on white once the white section is reached.

## §4 Hero
Full-screen black area with no visible headline or image (the source's video slider does not play). The nav row sits around the vertical middle of the hero.

## §5 Intro (white)
Big bold heading: "Agence créative ☺ indépendante à Valrive depuis 2011. Nous accompagnons les marques et institutions locales et internationales pour construire leur identité, leur présence digitale et leurs campagnes." Below right: "Notre vision" with a paragraph — when every brand follows the same codes they end up looking alike; the strongest dare to stand out; the agency's vision is a method, not a manifesto: building brands that have something to say and the means to say it, as it has since 2011. Links "Agence →" and "Carrière →".

## §6 "Études de cas" (link "Tous les projets →")
Two-column grid of four large image cards revealed on scroll, with a "Voir le projet" label following the cursor on hover:
- Corail Atelier — Branding — "Un livre qui renverse la marée" (purple book cover)
- Fondation Terres Sûres — Campagne — "Transformer une impasse en chemin" (aerial view of a maze)
- Canton de Valrive — Campagne, digital — "Transformer une notice en réflexe de survie" (poster "TEMPÊTE LA NOTICE D'URGENCE")
- Académie de l'Orfèvre — Branding, digital — "L’espace entre les gestes" (textured yellow card on black)

## §7 "Dernières publications" (link "Tous les articles →")
Four columns: "Mateo Cruz One a 15 ans" (silver inflatable cross, video card shown still); "Critiquée, donc vivante" (flower-fairy illustration); "Branding Food & Beverage, The secret sauce" (white T-shirt reading "We keep it Spicy"); "Le graphisme suisse: un style vieux de 70 ans qui n’a jamais été aussi moderne" (red train).

## §8 Footer (black, three columns)
"Nous contacter" with pill "Parlez-nous de votre projet"; "Réseaux sociaux" with Photogram and Prolink; "Adresse" — "Rue du Lac 00 0000 Valrive, Suisse", "+41 (0) 00 000 00 00", "hello@mateocruzone.example". Language switch "Français" / "English"; button "S’inscrire à la newsletter". Bottom bar "© 2026", "Politique de confidentialité", "Gérer les cookies".
Cookie dialog bottom-right: "Nous utilisons des cookies" — "Avec votre accord, nous les utilisons pour comprendre comment vous naviguez sur notre site et le rendre encore meilleur. Promis, rien de plus." — "Accepter" / "Refuser" / "Politique de confidentialité".

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Black loader | Load | not recorded (lingered) | Verified |
| 2 | Header colour inversion | Scroll past hero | not recorded | Verified |
| 3 | Case-study images reveal | Scroll into view | not recorded | Verified |
| 4 | "Voir le projet" cursor label | Hover card | not recorded | Verified |
| 5 | 404 ASCII art fade-in and shift | 404 load | not recorded | Verified |
| 6 | Hero video autoplay | — | — | Does not exist (did not play) |
| 7 | Carousel | — | — | Does not exist |

## Responsive
Desktop 1919×998 only. Breakpoints 40/48/64/80/96rem: case studies to one column, publications to two then one.

## What Does Not Exist
No hero headline, playing video, carousel or prices.

## Build
One `index.html`, inline CSS/JS, CSS/SVG imagery, generic fonts, links `#` or `.example`.

## Verify
French copy exact, header inverts, cards reveal and show the cursor label, cookie dialog visible bottom-right.
