# Les Pères Vespera Prime — Local Fresh Market & Grocery Site (1:1 Replica Prompt)

## Role
Rebuild the Les Pères Vespera Prime homepage, its blog and contact pages and its 404 state as a self-contained, accessible reference reconstruction. This is a replica, not a redesign.

## Goal
Reproduce the bottom-left cookie banner, the header with five nav items, the `Circulaire` pill and green `Commande en ligne` button, the hero, the Black Friday block, the café daily menu, the store glimpse, seven house-made services, the story block, three blog posts, the two-location visit block, the newsletter and the footer. Copy stays in French exactly as observed.

## Rules
- Use only this prompt and `spesifikasi-peres-nature.md`; do not browse or copy source assets.
- Only two prices exist: 18,99$ and 16,25$. Do not invent others. There are no testimonials.
- The source shows a cookie banner that was never closed; replicate it (buttons close it).
- No video, audio, image files, iframes, external fonts, scripts or network requests. Photos are CSS placeholders.
- The source has no `prefers-reduced-motion` rules; add one anyway so headings appear without animation.
- Support narrow screens and keyboard use.

---

# Replica Specification

## §1 Identity
Les Pères Vespera Prime is a local family fresh market in la Vallée: grocery, café-bistro, catering and house-made ready meals, with two stores (Sainte-Claire and Saint-Aubin). Colours: theme green `#154734`, cream `#EFE4CE`, text `#3f3733`, secondary `#574e49`, white. Type: a geometric sans for body, a condensed grotesque and a display serif for headings; use generic stacks. Header is `position:absolute` over the hero.

## §2 Cookie banner
White card, bottom left, stays visible: `Nous respectons votre vie privée.`; buttons `Personnaliser`, `Tout rejeter`, `Accepter tout`.

## §3 Header and hero
Wordmark `LES PÈRES Vespera Prime`; nav `ÉPICERIE`, `TRAITEUR`, `RESTAURATION`, `CARRIÈRES`, `PANIERS-CADEAUX`; pill `Circulaire`; green button `Commande en ligne`. H1 `Votre marché frais maison` (letters reveal one by one, fade 0.8s cubic-bezier(.7,0,.3,1), delay 400ms). Buttons `DÉCOUVRIR NOS PRODUITS` and `VOIR LA CIRCULAIRE`.

## §4 Intro and Black Friday
H2 `LES PÈRES Vespera Prime` — a local family fresh market. H2 `C'est le Vendredi fou!` — Black Friday gift-card discount, Friday 27 November only.

## §5 Café daily menu
H2 `Le Petit Café Saint-Aubin`; `Menu du jour` — `27 Novembre`. H3 `SOUPE`: `Crème de courge rôtie, miel et noix de pin`. H3 `MENU PRINCIPAL`: `Saumon pesto, riz et légumes du moment` 18,99$; `Pâtes poulet, sauce crémeuse à l'ail et aux herbes` 16,25$. H3 `SALADE REPAS/TARTARE`. H3 `WRAPS`. Also `Tarte au bleu et cheddar` (no price).

## §6 Store and services
H2 `Un regard sur votre épicerie` (a look into the store, with a 20s linear marquee and a 30s rotating SVG badge). H2 `Nos services, faits maison.` with seven H3 services, no prices: `Mets préparés`, `Café-bistro`, `Traiteur`, `Charcuterie`, `Boulangerie`, `Produits fins`, `Paniers-cadeaux`.

## §7 Story, blog, visit, newsletter
H2 `Parce qu'on l'a fait. Et qu'on le fait encore.` H2 `Le blogue` with H3 `La saison des pommes : de la pomme à la tarte!`, `Faites vos propres paniers gourmands`, `Cuisiner avec les légumes d'automne`. H2 `Visitez-nous` with the two stores. H2 `INFOLETTRE` with an email field.

## §8 Footer
H2 `LES PÈRES Vespera Prime`. `Sainte-Claire (Québec)`, `100, boul. Exemple Nord`, `A1A 1A1`, `Tél. : 418 555-0101`. `Saint-Aubin (Québec)`, `200, 1re Avenue`, `B2B 2B2`, `Tél. : 418 555-0102`, `Téléc. : 418 555-0103`. Hours for both: `Lundi au mercredi: 8 h à 19 h`, `Jeudi et vendredi: 8 h à 20 h`, `Samedi et dimanche: 8 h à 18 h`. `© Les Pères Vespera Prime - © 2026 Tous droits réservés`. No email in the footer.

## §9 Subpages
- Blog (`/blogue/`): H1 `Le blogue de Les Pères Vespera Prime`; filters `Tout`, `Recettes`, `Nouvelles`, `Trucs et astuces`; 12 posts, the first three `Cuisiner avec les légumes d'automne`, `La saison des pommes : de la pomme à la tarte!`, `Faites vos propres paniers gourmands`. Tab title `Blogue - Les Pères Vespera Prime`.
- Contact: H1 `Nous joindre`; `hello@vesperaprime.example`, `(418) 555-0101`, `100, boul. Exemple Nord, Sainte-Claire, QC A1A 1A1`; link `Prendre un rendez-vous`; form `Écrivez-nous`. Tab title `Contact - Les Pères Vespera Prime`.
- pricing, about, careers: H1 `ERROR 404`, then a careers promo `CARRIÈRES` — `Faites partie d'une équipe dynamique et passionnée` — and the newsletter. Tab title `Page not found - Les Pères Vespera Prime`.

## §8A Motion Table

| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Marquee | 20s infinite | linear | Verified |
| 2 | Rotating SVG | 30s infinite | linear | Verified |
| 3 | Heading fade-in | 0.8s | cubic-bezier(.7,0,.3,1) | Verified |
| 4 | General transition | 0.4s | cubic-bezier(.4,0,.2,1) | Verified |
| 5 | Form loader | 1.1s infinite | linear | Verified |
| 6 | No page loader, no video | n/a | n/a | Verified |

## Responsive
Not observed. Collapse the nav, stack the services grid and the two store columns on narrow screens.

## What Does Not Exist
No testimonials, no other prices, no video, no page loader, no email in the homepage footer.

## Build
One `index.html` with inline CSS and JS. Hash routes `#/`, `#/blogue` (also `#/blog`), `#/contact`, and `#/pricing`, `#/about`, `#/careers` for the 404 state. Blog filters toggle an active state.

## Verify
Heading letters reveal; cookie banner closes; marquee and badge rotate (and stop under reduced motion); French copy appears verbatim; no network requests.
