# Kanso Objects 39 — Design Studio / Brand Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, poster-driven studio portfolios: one shouting headline, then a two-column wall of saturated project tiles.

## Goal
Build a 1:1 replica of the Kanso Objects 39 homepage (kansoobjects39.example), a fictional design studio and brand with work, shop, about and contact sections, plus the internal Vaultline project page as a second view. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy is verbatim from screenshots; text cut at a tile edge stays cut. Illegible small print is not quoted or built.
- Colours: white background; navigation light grey `#aaa` with the active / hovered item near-black `#333`; headline solid black; project tiles in strong orange, green, blue, red, mustard yellow and purple; the Vaultline page is white with grey body text and an orange-red logo.
- Type: very large, heavy, condensed capitals for the headline and tile lettering; a neutral grotesque for navigation. Generic stacks only.
- Tiles are flat colour blocks with text labels (the settled state); no photos.
- The header is not sticky: it scrolls away with the page. No footer: the grid ends with a half-blank white row.
- Source values (unverified in the browser, use as natural defaults): nav colour 140ms `cubic-bezier(.33,0,.2,1)`, tile hover opacity 1 → .85 over 300ms, image fade 1000ms.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Site "Kanso Objects 39", English, no login, age gate or cookie banner.

## §2 Header
Non-sticky: "Work" / "Shop" / "About" / "Contact" / "Kanso Objects 39".

## §3 Hero
Headline "THIS AIN'T NO SIDE HUSTLE" above two image tiles (flat colour blocks on first load, photos on the second).

## §4 Project Grid (verbatim copy)
Two columns of colour tiles, in order:
1. Vaultline — "V" / "VAULTLINE" / "Kanso Objects 39 SURPLUS" / "HBC / USA" / "FOR THOSE WHO HUSTLE" / "NORTHPAW BROS." / "Presents" / "THURS" / "NIGHT" / "THROWDOWN" / "05" / "07" / "TACOS" / "SUDS" / "&" / "COFFEE" / "BUZZ" / "20" / "15" / "SIGN UP 7 PM" / "POUR 8 PM" / "HEAD-TO-HEAD" / "SINGLE ROUND ELIMINATION" / "PRIZES FOR 1ST & 2ND" / "NORTHPAW BROS COFFEE BAR" (cut) / "Trackwright" / "NEW ENGLAND".
2. PeopleKnot — "…00 EXAMPLE STREET" (cut) / "CELEBRATING 1 YEAR IN LINDEN SQUARE" / "PEOPLEKNOT" / "HUSTLE" / "HUSTLE" (pennants).
3. Greyline — "GREYLINE PRESENTS" / "HARBOR CITY MARATHON" / "RUN AROUND" / "THE WORLD" / "Powered by" / "PACER" / "FETCHER" / "PARTS" / "BRAMBLE" / "HOUSE" / "OF" / "R" / "SLOW" / "BRAISED" / "RIOT" / "TACO" (cut).
4. Leafcrate / Spaceframe — "LEAFCRATE" / "SPACEFRAME".
5. A&G / Our Riverbend / Daylight Coffee Co — "A&G" (cut) / "Our Riverbend" / "OUR" / "THIRD" / "CENTURY" / "QUEST" / "DAYLIGHT COFFEE CO" / "Quality" / "1916" / "Service" (cut).
6. Bottom row — "— SCHOOL OF MEDIA & COMMUNICATION —" (cut) / "DAYLIGHT COFFEE CO." / "CRAFT COFFEE ARTISANS" / "CUSTOM BLENDS" (cut) / "REALM" / "— BRAND STRATEGY & RESEARCH —".
The last row ends with half of it blank white.

## §5 Vaultline Page (second view)
"Work" / "Shop" / "About" / "Contact" / "VAULTLINE" (orange-red logo) / "Co-founder & Design Director. Identity, Branding, Collateral, Digital Design, Product UX/UI, Apparel." Opened by clicking the Vaultline tile; the header links return to the homepage.

## §8A Motion Table
| No. | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Grid images | Flat colour blocks become photographs | Not observed (difference only between loads) | not recorded |
| 2 | Scroll | Top navigation | Scrolls away (not fixed) | Not observed as animation | not recorded |
| 3 | Hover | "Shop" link | Grey to black, instant swap | Not observed as motion | not recorded |
| 4 | Hover | First tile | Overlay / highlight | No visible change | not recorded |
| 5 | Click | Vaultline tile | Navigation to the project page | Instant | not recorded |

## Responsive
Desktop only observed; collapse the grid to one column under 700px as a practical approach.

## What Does Not Exist
No footer, no cookie banner, no sticky header, no hover overlay, no loader.

## Build
One `index.html`; JS switches between the homepage and the Vaultline view.

## Verify
- Giant black headline "THIS AIN'T NO SIDE HUSTLE" over two tiles; two-column colour grid in the order above.
- Header scrolls away; grid ends half blank; no footer.
- Vaultline tile opens the second view with the caption.
- No external requests, no `<video>`.
