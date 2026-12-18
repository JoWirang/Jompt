# Northbound Nine — Winery Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial winery sites with a white intro veil, a large serif statement and a scroll-driven horizontal strip.

## Goal
Build a 1:1 replica of the Northbound Nine winery homepage (northboundnine.example, redirects to www). One `index.html` with the intro, the serif statement hero, a four-panel horizontal strip, five wines and the footer. The five sub-paths share one 404 template.

## Rules
- Copy text verbatim; the site copy is Italian and stays Italian.
- No blocking panel, cookie banner, modal or loader element. The only intro is a white veil with a faint emblem that fades on its own.
- There is no H1 on the homepage. The statement is large serif text, not a heading. Panel titles are H2.
- No prices, no testimonials, no email address anywhere.
- Fonts: a classic serif (regular + italic) for the statement and titles, a condensed grotesque (regular + black) for labels, a neutral sans for body (generic stacks).
- Colours: white #FFFFFF, gold #B6971B / #A48B50, black #0a0a0a, grey #cacaca, red #c60f13.
- No video, no iframe. Imagery is drawn with CSS gradients / inline SVG.

---

# Replica Specification

## §1 Identity
Northbound Nine — a family winery at the foot of Monte Alto, on old and tenacious soil. Tab title "Northbound Nine".

## §2 Fixed chrome
Top left (fixed, left 25px, top 30px): logo + language switch "it". Top right (fixed, right 25px, top 30px): "menu" label and a gold hamburger. Bottom right (fixed, bottom 2rem, right 3rem): "scroll" label with an animated indicator.

## §3 Intro
A full white veil (`position:fixed; inset:0; background:#FFF`) with a faint emblem. Four intro steps start at opacity 0 and fade/translate in; then the veil fades away by itself.

## §4 Statement hero
Large serif statement: "Ai piedi del Monte Alto, sulla terra più antica e tenace della Valle del Nord, una “family winery”…" followed by short sub-copy about the family and the land.

## §5 Horizontal strip (pinned, driven by vertical scroll)
Four panels moving sideways as the page scrolls:
1. H2 "GLI INIZI" + summary + link "La “Bolla” Northbound Nine"
2. H2 "RADICI" + summary + link "Il monte Alto"
3. H2 "MEMORIA" + summary + link "Le persone"
4. H2 "SAPERE" + summary + link "In cantina"

## §6 Wines
Five bottles with names from their labels: Dosaggio Zero, Extra Brut, Extra Brut Riserva 10 Anni, Rosé Brut, Brut. Each has the link "Scopri il vino". No prices.

## §7 Footer
Logo, address line "Via delle Vigne 9, Borgo Alto (IT)", phone "tel. +39 000 000 00 00", social labels. No email. The "Home" link in the footer does nothing.

## §8 404 template
/pricing, /about, /blog, /contact, /careers: H1 "Pagina non trovata", a short line that the page does not exist, a gold "home page" link, plus logo, "it", "menu" and hamburger. Tab title "Pagina non trovata | Northbound Nine".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Scroll indicator (scrolldown) | 2.2s infinite | cubic-bezier(.76,0,.3,1) | verified |
| 2 | Scroll indicator (scrollright) | 2.2s infinite | cubic-bezier(.76,0,.3,1) | verified |
| 3 | Dot | 1.3s infinite | ease | verified |
| 4 | General transitions | 500ms (300ms second) | ease-in-out | verified |
| 5 | Scroll invite opacity | 1s | ease | verified |
| 6 | Intro veil fade | JS-driven, not measured | not measured | unverified |
| 7 | Horizontal strip | bound to scroll position | none | verified |

## Responsive
On narrow screens the strip becomes a vertical stack of panels, wines become a two-column grid, and the fixed chrome keeps 25px insets.

## What Does Not Exist
H1 on the homepage, prices, testimonials, email, forms, video, iframe, loader element, cookie banner, reduced-motion rules in the source.

## Build
One `index.html`, inline CSS/JS. White veil fades after load; a sticky section translates the strip horizontally from vertical scroll; hash route `#/404` shows the 404 template. Respect prefers-reduced-motion (no veil, no strip travel).

## Verify
- No H1 on home; four H2 panels move sideways while scrolling.
- Five wines with "Scopri il vino", no prices.
- Footer has a phone but no email.
- No external requests, no media tags.
