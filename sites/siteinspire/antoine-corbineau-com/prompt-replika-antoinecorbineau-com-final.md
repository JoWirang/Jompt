# Bramble & Oak Plus — Poster & Art Shop (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a French illustrator's poster shop homepage exactly as observed.

## Goal
Build one self-contained index.html replicating Bramble & Oak Plus (brambleoakplus.example): red shipping ticker, script-logo header, "POSTER / AND ART / SHOP" hero with image and intro, and a grid of framed posters with prices.

## Rules
- Copy verbatim (French site text).
- Inline CSS/JS only; no external fonts, images or libraries. Generic bold sans for headings, cursive generic for the logo.
- Posters as colourful CSS panels in light wood frames.
- Do not build the newsletter pop-up, footer or delivery strip (not captured).
- Respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
- Brand: Bramble & Oak Plus, French artist and illustrator.
- Palette (described): white page, black text, red-orange ticker/accent, pale blue round icon, light wood frames.

## §2 Ticker
Red bar repeating "FRAIS D'EXPEDITIONS OFFERTS VERS LA FRANCE :)".

## §3 Header
Script logo "Bramble & Oak Plus"; "SHOP" (red), "WORK", "INFO, CONTACT", "CART" (red button).

## §4 Hero
Big bold "POSTER / AND ART / SHOP"; right image: person reading a blue book with posters "LANZAROTE Islas Canarias" and a colourful tower. Intro: "Hey ! Je m'appelle Bramble & Oak Plus, je suis un artiste et illustrateur français qui adore jouer avec les • couleurs. Voici ma collection d'affiches et mes peintures."

## §5 Product grid
"DOWNHILL MANOR 29,90€"; "DOCTOR WHEN 29,90€ 40X30CM"; "SAD MEN 29,90€ 40X30CM"; "BRAKING BAD 29,90€"; "GAME OF CROWNS 29,90€ 40X30CM".

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Ticker | load | horizontal loop | 10s | linear |
| Hover SHOP / WORK | hover | no visible change | — | — |
| Click WORK | click | no visible navigation | — | — |

## Responsive
Only desktop observed; grid drops to two columns under 768px.

## What Does Not Exist
No cookie banner, no dropdowns, no built pop-up, no footer content (not captured).

## Build
Single index.html, inline CSS/JS.

## Verify
Moving ticker, header, hero text and image panel, five posters with prices.
