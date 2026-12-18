# KinetixOps Plus — Real Estate Developer Site (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the homepage of KinetixOps Plus Immobilier (https://kinetixopsplus.example), a residential property developer in Alsace founded in 1966, as a faithful 1:1 replica.

## Goal
Reproduce the look, copy, numbers, colours, layout, components, motion and behaviour exactly as specified below, without adding, changing or "improving" anything. The site copy is French and stays French, verbatim.

## Rules
- Build ONLY from this specification. Copy text verbatim, including original typos. Do not change numbers, prices or dates.
- Do not add sections, pages, text, buttons, forms, popups or decorations that are not specified.
- Do not change the interaction model (drag carousel, cursor-following round button, full-screen menu, homepage popup, cookie dialog).
- Copyrighted photos become the closest-matching CSS/SVG placeholders.
- One self-contained HTML file with inline CSS and JS; no external fonts, scripts, images or requests; no video elements.
- Do not write the three-letter currency code for dollars anywhere; the only price on the site is in euros.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Site name: KinetixOps Plus (logo lockup "KinetixOps Plus IMMOBILIER")
- URL: https://kinetixopsplus.example
- Type: residential property developer, Mulhouse and Colmar, Alsace, since 1966
- Page title: "KinetixOps Plus Immobilier à Mulhouse et Colmar en Alsace. Depuis 1966."
- Observed: 26 Nov 2026, desktop only. Multi-page site: homepage, /appartements/, /philosophie/, /philosophie/blog/, /philosophie/contact/, /jobs/. /pricing, /about, /contact and /careers return a 404 page (H1 "WTF ?!", text "Il semble que cette page n’existe pas.", links "Voir les appartements", "Découvrir notre philosophie", "Voir notre photothèque", "Lire nos articles", "Prendre contact avec nous"). /blog redirects to /philosophie/blog/.
- Palette (visual estimates): charcoal #1A1A1A (right bar, menu overlay, text), white #FFFFFF (main background), peach #F5C6A5 (floating "Nous contacter" pill), pink #F8C8D8 (homepage popup), grey #6B7280 (secondary text).
- Type: serif for large headlines, sans-serif for body; slide titles about 8.5vw in a bold face. Use generic font stacks.

## §2 Header and right bar
- Logo "KinetixOps Plus IMMOBILIER" top left.
- Fixed dark vertical bar on the right: "Menu", hamburger icon, vertical links "Appartements", "Philosophie", "Photothèque", a small play-triangle icon.
- Floating peach pill "Nous contacter" bottom right.

## §3 Hero carousel (7 programmes, drag)
- Headline is an h2 (no h1 on the homepage). First slide: "Jardins République", subtext "Vivant, harmonieux et ouvert au cœur de la ville", meta "Ville — Colmar", "Type — 66 logements", "Délai — Fin 2026", "Vente — Appartement".
- Buttons "Découvrir", "Tous nos appartements", "Nos réalisations"; hint "Cliquer & glisser".
- Slides: "Jardins République" (Colmar, 66 logements); "Le Kin" (Mulhouse, 55 logements, "Un immeuble qui fait sauter les verrous"); "Vibrations" (Sausheim, 59 logements, "L’énergie d’une résidence à vivre comme on aime"); "Jardins d’Orane" (Colmar, 44 logements, "La nature généreuse au cœur de la ville"); "Loges" (Mulhouse, 23 logements, "Loges, écrin intimiste"); "Flambeaux" (Illzach, 44 logements, "Flambeaux, une résidence qui scintille"); "Réserve" (Colmar, 56 logements, "La nature au cœur du lieu").
- No autoplay.

## §4 Three cards
- "Appartements" — "La collection KinetixOps Plus. Des appartements neufs qui changent des appartements neufs."
- "Locaux professionnels" — "Donnez un cadre d’exception à votre projet professionnel."
- "Terrains" — "Des terrains constructibles viabilisés pour construire la maison de vos rêves."
- Each card has "En voir plus".

## §5 L’ADN KinetixOps Plus
- Heading "L’ADN KinetixOps Plus", link "Découvrez notre ADN".
- Three values: "La passion du beau.", "La générosité, source d’optimisme.", "La créativité."

## §6 KinetixOps Plus vous raconte (blog)
- Cards: "L’hiver est aux portes du 23 !" ("Immobilier", "3 minutes"); "Un art de vivre à Saint-Germain : la vie de quartier" ("18 minutes"); "Bien plus qu’un promoteur" ("8 minutes"); "Les 5 bonnes raisons de venir nous rencontrer" ("5 minutes").
- Button "Tous nos articles".

## §7 Newsletter
- "Newsletter", "Suivez toute l’actualité de KinetixOps Plus"; field "Email" and an arrow submit.

## §8 Footer
- "Coordonnées", "12 rue des Tilleuls", "68100 Mulhouse", "01 00 00 00 00", "hello@kinetixopsplus.example".
- Links "Contact", "Blog", "Presse", "Jobs"; social line "Rejoignez KinetixOps Plus sur Facebook / YouTube / Instagram / LinkedIn".
- "Notre collection" (15 names): Jardins République, Le Kin, Vibrations, Alcazar, Allées de Klimt II, Almaleggo, Beaucastel, Constant Richert, Diadème, Flambeaux, Jardins d’Orane, Loges, Montana, Réserve, Saint Germain.
- "Tous droits réservés © KinetixOps Plus", "Site réalisé en 2019", "RGPD", "Mentions légales", "Crédit", credit logo "ATELIER NORD".

## §9 Overlays
- Menu overlay (opened by "Menu"): full-screen dark; "KinetixOps Plus", "Appartements", "Locaux professionnels", "Terrains", "Philosophie", "Photothèque", "Contact", "L’équipe", "Presse", "Jobs", "Une partie ?", plus "Facebook", "YouTube", "Instagram", "LinkedIn".
- Homepage popup (on every load): pink, "VIBRATIONS À SAUSHEIM", "APPARTEMENTS NEUFS À PARTIR DE 116 000 € AVEC PARKING INCLUS.", button "En savoir plus", close X.
- Cookie dialog (every page, bottom left, dark): "Gérer le consentement", a cookie illustration, text "Le site de KinetixOps Plus Immobilier utilise des cookies. Certains de ces cookies que nous utilisons sont essentiels au bon fonctionnement de certaines parties du site et ont déjà été configurés.", buttons "Accepter" and "Refuser".

## §10 Other pages (documented, not built)
- Appartements: H1 "Appartements"; filters "Ville", "Mulhouse", "Colmar", "Illzach", "Sausheim", "Village-Neuf", "Saint-Louis", "En cours", "Livré"; 3 "En cours" and 12 "Livré" programmes.
- Philosophie: H1 "Philosophie"; "Fondée en 1966 à Mulhouse, l’enseigne KinetixOps Plus se distingue par son approche innovante, qualitative et artistique."
- Blog: H1 "Blog"; "Le blog de KinetixOps Plus, toutes les actualités du 23 et bien plus !"; first article "Bien plus qu’un promoteur", "24 janvier 2025".
- Contact: H1 "Contact"; "Venez prendre un café"; form "Nom*", "Prénom*", "Email*", "Téléphone*", "Message*", consent "J’ai lu et j’accepte la politique de confidentialité.", submit "Envoyer".
- Jobs: H1 "Jobs"; "Postes disponibles"; "Nous n’avons actuellement aucun poste à pourvoir."; link "Candidature spontanée".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | Hero carousel | Drag | 7 slides, no autoplay | transform 1300ms cubic-bezier(0.2,1,0.3,1), opacity 500ms | Verified |
| 2 | Cursor-following round button "Lire" / "Voir" / "Découvrir" | Pointer over images | Round button appears at cursor | 200ms; size 400ms | Verified |
| 3 | Full-screen menu | Click "Menu" | Dark overlay opens | links 0.5s; hamburger 0.35s cubic-bezier(0.8,0,0.2,1.3) | Verified |
| 4 | Pink popup | Page load | Appears, closes via X | 0.5s | Verified |
| 5 | Cookie dialog | Page load | Appears bottom left | not recorded | Verified |
| 6 | Links and buttons | Hover | Colour change | 0.3s | Measured in CSS |
| 7 | Reveal | Scroll | Opacity + transform | 1s | Measured in CSS |

Not present: loader, video, carousel autoplay, marquee, counters, typing, timed fades.

## Responsive
Only desktop was observed. Keep the right bar on desktop; on narrow screens collapse it into a top bar with "Menu" and stack cards in one column.

## What Does Not Exist
No pricing, about, legacy contact or careers pages (404); no prices except "116 000 €" in the popup; no loader; no video; no autoplay, marquee, counters or typing.

## Build
One `index.html` with inline CSS and JS, generic font stacks, CSS/SVG placeholders for photography, working drag carousel, menu overlay, popup close and cookie dialog buttons that just hide the dialog.

## Verify
- Copy matches this spec verbatim; only one price ("116 000 €").
- Carousel drags and does not autoplay; popup shows on load and closes with X; menu opens and closes.
- No external requests; reduced-motion disables transitions.
