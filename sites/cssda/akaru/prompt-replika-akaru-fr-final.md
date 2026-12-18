# Axis Collective Craft — Creative Web Agency (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Axis Collective Craft site (https://axiscollectivecraft.example), a French-language creative web agency with a homepage and a Projets page, exactly as specified below. Build only from this specification.

## Rules
1. Copy all text verbatim (French copy stays French), including casing, punctuation and missing accents ("creative", lowercase "valmont").
2. Do not complete truncated paragraphs; they end mid-word on purpose.
3. Do not add sections, banners, forms, badges or a cookie banner. None exists.
4. Keep two views: homepage and Projets page.
5. Colours and fonts are described in words only; use generic font stacks.
6. Replace photos with neutral generated placeholders of the same composition.
7. Only animate what §8A lists.

---

# Replica Specification

## §1 Identity
- Name: Axis Collective Craft. Tab title: "Agence web valmont : création de site internet et design graphique".
- Type: web agency / creative studio, company profile plus project portfolio.

## §2 Palette
- Off-white / cream background, near-black text and wordmark, small orange dot accent, coloured filter dots (orange, green, pink, blue). Black preloader and black footer with white text.

## §3 Typography
- Giant condensed wordmark; plain sans-serif body; small all-caps labels. Most common sizes 1.2rem, 1.6rem, 4.8rem.

## §4 Header
- Sticky. Left: logo "Axis Collective Craft" (link "Go back home"). Right: black pill "MENU" with a small orange dot. Menu overlay items: "Projets", "Expertises", "Agence", "Contact" (overlay not observed).

## §5 Homepage sections (in order)
1. Preloader: black screen, white vertical bars forming the letters of the wordmark (~8 s).
2. Hero: giant black wordmark across the top; H1 "Axis Collective Craft, agence web creative à valmont"; truncated intro "Nous sommes une agence web à Valmont avec un savoir‑faire de précision. Pour créer des sites et des des"; social row "INSTAGRAM", "LINKEDIN", "TWITTER", "FACEBOOK"; collage of 3 project images "01" Archivolt (modern house at dusk), "02" Orvane (colourful graffiti wall), "03" Pelmo (grey cat on pale background).
3. Project list: 10 large cards — Archivolt (2026, SITE VITRINE), Orvane (2025, SITE VITRINE), Pelmo (2025, E-COMMERCE), Orvane Editions (E-COMMERCE, 2025), Ubrel store (2020), Sanctora (2023), Entrelac (2025), Lune studio (2024), Maison Kirō (2022), Alpinaz (2020) — the last six "DIRECTION ARTISTIQUE". Link "VOIR LES PROJETS".
4. "Projets" ("00") services: "00 IDENTITÉ VISUELLE, CHARTE GRAPHIQUE, LOGO", "01 CRÉATION DE SITE VITRINE SUR MESURE", "02 DIRECTION ARTISTIQUE, WEBDESIGN, UX & UI", "03 E-COMMERCE SHOPIFY & PLATEFORME DE VENTE"; truncated paragraph "La création et l'innovation sont au cœur de notre processus, avec l'envie de faire les choses différ".
5. "Nos prix": truncated paragraph "Chaque prix reçu est une fierté. C'est aussi à chaque fois la consécration de notre choix de ne jama"; trophy image; counts "(35) AWWWARDS" and "(19) FWA"; 11 award links (Site of the Day / Developer Award entries); link "NOTRE PROFIL".
6. "Expertises": five cards with photo and "VOIR L'EXPERTISE" — Stratégie & Conseil; Branding & identité visuelle; Site e-commerce; Site Vitrine; Expérience Digitale — plus numbered recap 01–05.
7. "Agence": link "NOTRE AGENCE", team photo, "2008" / "/ 2024", line "On vous met au défi de nous mettre au défi.", link "NOUS CONTACTER".
8. Footer (black): "12 QUAI DES TISSEURS 00100 VALMONT", "hello@axiscollectivecraft.example", "00 00 00 00 10", social row, "MENTIONS LÉGALES", "Axis Collective Craft© 2026", giant white wordmark cropped at the bottom edge.

## §6 Projets page
- Tab title "Découvrez l'ensembles de projets digitaux de l'agence Axis Collective Craft" (keep the typo).
- H1 "Projets" with superscript "37"; intro "Chaque projet priorise l’excellence dans le but de plonger vos visiteurs dans un univers puissant et percutant. Nous croyons que rien ne vaut une expérience immersive, et surtout une expérience bien à vous."
- Filter buttons with coloured dots: "Direction artistique 29", "Experience digitale 12", "Site vitrine 18", "E-commerce 13".
- List of 37 projects (name, categories, year, tagline) as given in the Indonesian spec file; same footer.

## §7 Components
- Sticky header, MENU pill, custom cursor (small round dot), filter buttons, text links in caps.

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
| --- | --- | --- | --- | --- |
| 1 | Black preloader, white bars form the wordmark (~8 s) | Load, both pages | Verified | not recorded |
| 2 | Images and headings fade / slide in | Scroll | Verified | transform 1.2s cubic-bezier(.165,.84,.44,1), opacity .6s cubic-bezier(.65,0,.35,1); images 1.8s |
| 3 | Menu overlay opens | Click MENU | Not observed | not recorded |
| 4 | Projets filter | Click filter | Not observed | not recorded |
| 5 | Custom dot cursor follows mouse | Mouse move | Not observed | not recorded |

## Responsive
- Only desktop (1919 × 998) was observed. Breakpoints in CSS: 768 / 1080 / 1440 / 1920 px. Tablet and mobile not verified.

## What Does Not Exist
- No cookie banner, search, cart, account, language switch, sign-in or forms.

## Build
- One self-contained index.html with inline CSS and JS, homepage and Projets as switchable views, preloader, sticky header, scroll reveal and the motion above. Respect prefers-reduced-motion.

## Verify
- Compare every string against this spec, confirm truncated paragraphs stay truncated, both views work, and no extra element was added.
