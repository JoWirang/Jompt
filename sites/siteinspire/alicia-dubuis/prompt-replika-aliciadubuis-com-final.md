# Lina Bergstrom East — Photographer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding an editorial photographer portfolio exactly as specified.

## Goal
Build one self-contained index.html replicating the homepage of Lina Bergstrom East (linabergstromeast.example): a sticky two-row text header, a full-screen hero photo, tall project photos with centered Roman-numeral headings, an index list, a small footer, and a second view for the project "Whichever".

## Rules
- Use the text below verbatim, including truncated strings such as "(38...)", "(3...)" and "(9 ...)". Do not complete them.
- Inline CSS/JS only; no external fonts, images or libraries. Generic sans-serif for UI, generic serif italic for project details.
- Photos are labelled placeholders on pale grey that fade in.
- No cookie banner, no loader, no forms.
- Respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
- Brand: Lina Bergstrom East, "Photographer & Director". English.
- Palette: page white #ffffff, ink #333132, pale grey #ededed, muted grey #949494.
- Type: small 12px sans-serif uppercase UI; serif italic for project details.

## §2 Header (sticky, white, two rows)
- Top row: "Lina Bergstrom East", "Photographer & Director", "REP.", "QUARTERLINE", "E.", "hello@linabergstromeast.example", "Read More ( + )".
- Bottom row: "ARCHIVE Borealis, Whichever, (38...)", "OVERVIEW / INDEX".
- Hover on ARCHIVE fades text to muted grey (0.15s, cubic-bezier(0,0,.58,1)).

## §3 Hero
Full-screen photo placeholder (glass vessel and necklace with green stones). No headline.

## §4 Projects
- "I Whichever" centered heading above a very tall photo.
- "II Borealis" centered heading above a very tall photo.
- Further large jewel photographs follow.

## §5 Index list (foot of homepage)
"I Whichever", "II Borealis", "III M Le Journal", "IV T Le Moment x FORM", "V WPN", "VI Norvale", "VII Harbour Magazine", "VIII Casa Vento ED 06", "IX Super Glancing II", "X NineNine", "XI Pears, Pears, Pears", "XII Sorelle II".

## §6 Footer
"PRINTS (3...)", "© All Rights Reserved", "Further information and dedicated portfolio can be requested via email", "INSTAGRAM", "@linabergstromeast", "DESIGN 2/2 Atelier,", "DEV Pixel Orchard".

## §7 Second view — Whichever
Opened by clicking "I Whichever" (heading or index). Shows "Whichever", "DATE 2026/11", "SET DESIGNER Mireille Asterand", "Images (9 ...)", "( + )" and a main photo placeholder (tall amber vase with black top) that starts blank pale grey and fades in. A back link returns to the homepage.

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Media | load / enters view | opacity 0 → 1 | 1.2s | cubic-bezier(0,0,.58,1) |
| ARCHIVE link | hover | color to muted grey | 0.15s | cubic-bezier(0,0,.58,1) |
| Header | scroll | sticky (no animation) | — | — |

## Responsive
Only desktop observed. Below 1000px the header rows wrap; photos stay full width.

## What Does Not Exist
No h1, no cookie banner, no newsletter, no carousel, no other project pages.

## Build
Single index.html with inline CSS/JS.

## Verify
Sticky header with both rows; hero; I and II headings; 12-item index; footer; Whichever view opens and returns.
