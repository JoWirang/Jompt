# Fieldnote Guild Systems — Italian Restaurant Group Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds dark, photo-led restaurant sites exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of Fieldnote Guild Systems (fieldnoteguildsystems.example), a fictional Italian restaurant group in France. One `index.html` with two views: the homepage and the "Belmonte" restaurant page (hash route `#/belmonte`). French and Italian copy verbatim.

## Rules
- Copy text verbatim, including capitals, French accents and the Italian labels. Do not complete cut-off text.
- Colours and fonts are described in words only; use generic font stacks (serif for display, monospace for labels).
- Durations are "not recorded" unless measured: the reveal is 0.6s cubic-bezier(0.215, 0.61, 0.355, 1); the hero title appears with a 1s delay.
- The French cookie box is NOT built (notes only). No audio or video.
- Do not use CSS that changes capitalisation; type capitals literally.
- Photos become CSS-gradient placeholders of the same composition.
- Only desktop was observed.

---

# Replica Specification

## §1 Identity
Name "Fieldnote Guild Systems"; Italian restaurant group site in French with Italian labels ("Bello. & Buono.", "Cosa si mangia", "Noi", "La Storia"). Second page title: "Fieldnote Guild Systems - Belmonte". No login.

## §2 Header
Hamburger "Menu" at top left, small social icon at top right. Hover produced no visible change. Menu contents were not observed — do not invent them.

## §3 Hero
After a long black screen, a split image: left, a brick restaurant interior with a red leather banquette; right, a concrete table with a plate of burrata, pesto and tomato. White serif text centred: "Fieldnote Guild Systems" above, H1 "Bello. & Buono." (42px, line-height 1, weight 400) in the middle. Hero is 100vh, min-height 700px, near-black background.

## §4 Restaurants
Black "RESTAURANTS" section with a giant white serif "Belmonte" in the centre, then restaurant entries with photos: "Terrasse", "Saint-Orvel". Label "EN LIVRAISON UNIQUEMENT" — "Courvane". Label "LA STORIA" — "Cosa si mangia", "Noi".

## §5 Footer (black)
Cream "F" monogram on the left. Columns: "RESTAURANTS" ("Belmonte", "Terrasse", "Saint-Orvel"); "EN LIVRAISON UNIQUEMENT" ("Courvane"); "LA STORIA" ("Cosa si mangia", "Noi"). Bottom row: "Mentions légales - Liste des allergènes" and "Crédits". Small labels in monospace, red accents.

## §6 Second page — Belmonte
Sequence: blank white frame → black screen with a small white line-drawn hand in the centre → reveal. Left: black panel with a white line drawing of a domed hilltop basilica and italic "Belmonte". Right: photo of a waiter holding two pizzas (tomato/mozzarella/rocket and margherita). Header "Fieldnote Guild Systems", hamburger, social icon. The bottom of this page was not observed.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Black intro → reveal of hero | load, homepage | Verified | 0.6s cubic-bezier(0.215, 0.61, 0.355, 1); title delay 1s |
| 2 | Belmonte page transition (black screen + white hand, then reveal) | navigation | Verified | not recorded |
| 3 | Any other motion | page | Not observed | not recorded |

The hand is shown static (its rocking keyframe exists in CSS but was not seen moving).

## Responsive
Only desktop observed. On narrow screens stack the split hero and the restaurant page panels vertically; footer columns wrap.

## What Does Not Exist
Cookie box in the build, menu contents, prices, forms, login, video, audio, the lower part of the Belmonte page.

## Build
One `index.html`, inline CSS and JS, hash routing between `#/` and `#/belmonte`, gradient photo placeholders, inline SVG for the hand and basilica drawing.

## Verify
- Homepage: black intro, split hero with "Bello. & Buono.", RESTAURANTS block, black footer with three columns.
- Belmonte: hand screen then split panel.
- No external requests, no `<video>`/`<audio>`, reduced motion skips the intro delay.
