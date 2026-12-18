# Harbor Craft 12 — Fashion E-commerce Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a French fashion boutique homepage exactly as observed.

## Goal
Build one self-contained index.html replicating Harbor Craft 12 (harborcraft12.example): rotating promo bar, header, gift-selection hero, six knitwear product tiles, editorial labels, service strip, footer and a newsletter pop-up panel. Copy stays in French.

## Rules
- Copy verbatim; euro prices as written. No "USD" token.
- Inline CSS/JS only; no external fonts, images, video or libraries. Generic sans stack.
- Images are labelled placeholder panels.
- No cookie banner, no testimonials.
- Respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
- Brand: Harbor Craft 12, Paris. Tab: "Harbor Craft 12 Paris | Boutique officielle | Harbor Craft 12". H1 (logo text): "Harbor Craft 12 Paris Boutique en ligne Harbor Craft 12 : mode française pour femme et homme."
- Palette (visual): white, black ink, light grey surfaces. CSS values not measured (terminal blocked).

## §2 Promo bar
Rotating: "Profitez de -20 % dès 2 articles achetés*" / "Surplus jusqu'à -50 % Femme | Homme" (interval not recorded; build 4s).

## §3 Header
Nav: "cadeaux", "surplus", "Harbor Craft 12 Tempo", "denim", "sacs", "femme", "homme", "lifestyle", "l'univers Harbor Craft 12". Secondary: "Recherche", "Connexion", "Panier".

## §4 Hero / selection
"la sélection cadeaux — femme", "la sélection cadeaux — homme", "sac grace".

## §5 Product tiles (H2)
"Pull en laine" 230€, "Pull en laine" 230€, "Pull en laine" 195€, "Pull en cachemire" 425€, "Pull en cachemire" 400€, "Pull en cachemire" 400€. Carousel controls "Précédent" / "Suivant".

## §6 Editorial labels (plain links)
"la sélection cadeaux", "les quilts", "harbor craft 12 golf", "harbor craft 12 magazine", "harbor craft 12 moorfield", "denim", "Harbor Craft 12 Tempo", "sacs", "boutiques".

## §7 Service strip
"paiement / 100% sécurisé", "retour / offert", "livraison offerte / dès 250€", "une question ? / nous contacter".

## §8 Footer
Headings "NEWSLETTER", "BESOIN D'AIDE ?", "INFORMATIONS", "Harbor Craft 12"; "© copyright 2026"; selectors "France" / "Français"; Instagram, TikTok, YouTube, Facebook.

## §9 Pop-up
Newsletter panel "-10%" with button "S'abonner" (shown as a static panel, dismissable).

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Promo bar | time | swap message | not recorded (build 4s) | ease |
| Images | scroll | progressive load | not recorded | — |
| Carousel | click Précédent/Suivant | scroll tiles | not recorded | — |
No other movement observed.

## Responsive
Not observed; tiles collapse to two columns under 800px.

## What Does Not Exist
No cookie banner, testimonials, video, iframe or footer contact block.

## Build
Single index.html, inline CSS/JS.

## Verify
Promo rotation, nav, six tiles with prices, service strip, footer headings, pop-up panel.
