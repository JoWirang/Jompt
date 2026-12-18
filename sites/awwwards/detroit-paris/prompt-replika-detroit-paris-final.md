# VantageGrid House — AI Production House (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds sparse, typographic studio sites exactly: white page, huge condensed black capitals, pinned hero and a parallax project grid.

## Goal
Rebuild the fictional VantageGrid House site (https://vantagegridhouse.example), an "AI Production House" for luxury brands, 1:1. One `index.html` with two views: the home page and "Projects" (tab title "Luxury AI Production Projects | VantageGrid House Production House"), plus a pop-up card.

## Rules
- Copy text verbatim. Capitals are written literally in the HTML; do not use `text-transform`.
- Do not fix original oddities: "TECH IA FASHION" keeps "IA"; the home title "MAISON VERRE GRASSE II" and the Projects pair "MAISON VERRE GRASSE" / "SOCIAL QUEST II" stay different.
- Add nothing: no footer, cookie banner, newsletter, search, extra labels or decoration. There is NO footer on the home page.
- Colours and fonts are words only: white page, black text, pale grey for inactive titles, a black line-drawn horse logo; headings very large, tall, narrow (condensed) black capitals; small labels plain capital sans. Use invented values and generic font stacks.
- Videos reported "Unable to play media." so posters are shown; do not claim video motion. No `<video>`, no external resources; posters are CSS gradient placeholders with a label.
- The pop-up card at the top right was never dismissed; keep it.
- Animation durations were not recorded; use short invented values (splash about 1.4 s, hover 0.3 s).
- Desktop only was observed; tablet and mobile not verified.

---

# Replica Specification

## §1 Identity
VantageGrid House, production house / studio for luxury brands. Home tab title not recorded.

## §2 Splash
On load: a white screen with only the oval horse logo in the centre, then the hero appears. No other text.

## §3 Navigation
Top left: small circular line-drawn horse logo. Items "TALENTS", "PROJECTS", "SERVICES", "INSIGHTS", "CONTACT". The active page carries a black dot.

## §4 Pop-up card (top right)
"Our recent book" / "A Comparative Analysis of Carbon Impact in Production" / "X".

## §5 Hero
"CRAFTING CULTURE" — "An AI Production House for luxury brands, where craft meets technology to reimagine how stories are told." — "SCROLL TO EXPLORE". The hero is pinned while the project grid scrolls beneath it.

## §6 Home project grid (22 titles, in order)
"DOM ESTERRA SUMMER", "DOM ESTERRA WINTER", "GLIMMER", "IMMERSA", "LA MAREE", "MAISON VERRE ASNIERES", "MAISON VERRE GRASSE II", "MARLOW FRAGRANCE FINDER", "MARLOW GARDEN", "VantageGrid House BERLIN", "VantageGrid House BERLIN II", "PERRIN JOUEL I", "PERRIN JOUEL II", "SUMLINE", "TAILLARD I", "TAILLARD II", "RIDEWELL", "AURELLE ADDICT", "AURELLE WILDER", "AURELLE XMAS", "DOMEA", "HENDRIC". Columns move at different speeds (parallax); images drift upward at different rates. Hovering a title turns it from pale grey to solid black and its image preview appears and enlarges on the right (observed on "TAILLARD I"; the only preview colour recorded is pink motion blur for "AURELLE ADDICT").

## §7 Projects view
Same hero, then a vertical list of the same 22 titles in large pale grey capitals, each with a small category line:
"AURELLE ADDICT" — "CONFIDENTIAL PROJECT"; "AURELLE WILDER" — "CONFIDENTIAL PROJECT"; "AURELLE XMAS" — "CONFIDENTIAL PROJECT"; "DOMEA" — "AI FILM EXPERIMENTAL"; "DOM ESTERRA SUMMER" — "SOCIAL TRAVEL"; "DOM ESTERRA WINTER" — "LUXURY LIFESTYLE"; "GLIMMER" — "TECH IA FASHION"; "HENDRIC" — "CONFIDENTIAL PROJECT"; "IMMERSA" — "AI FILM EXPERIMENTAL"; "LA MAREE" — "SKINCARE PRINT"; "MAISON VERRE ASNIERES" — "SOCIAL QUEST"; "MAISON VERRE GRASSE" — "SOCIAL QUEST II"; "MARLOW FRAGRANCE FINDER" — "LUXURY & BEAUTY"; "MARLOW GARDEN" — "PRINT LUXE PARFUM"; "VantageGrid House BERLIN" — "PRINT COSMETIC"; "VantageGrid House BERLIN II" — "BEAUTY PRINT"; "PERRIN JOUEL I" — "LUXURY HERITAGE"; "PERRIN JOUEL II" — "ART NOUVEAU"; "SUMLINE" — "CREATIVE CULTURE"; "TAILLARD I" — "LUXURY CONTENT FACTORY"; "TAILLARD II" — "CONTENT FACTORY"; "RIDEWELL" — "MOBILITY & SPORT". Hover behaves as on the home grid.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Splash with logo, then hero appears | Load / reload | Verified | not recorded |
| 2 | Hero pinned, grid parallax, images drift up | Scroll | Verified | not recorded |
| 3 | Title pale grey to black, image preview enlarges on the right | Hover | Verified | not recorded |
| 4 | Video motion | Load / scroll | Not observed | — |

## Responsive
Desktop only observed. Under 800px collapse to one column.

## What Does Not Exist
Footer text, cookie banner, newsletter, search, login, forms, video playback.

## Build
One `index.html`, inline CSS and JS, view switch between Home and Projects, scroll-linked parallax via `requestAnimationFrame`, `prefers-reduced-motion` disables splash delay, parallax and transitions.

## Verify
- 22 titles on both views with the exact spellings above.
- Splash then hero; hero pinned; hover turns title black and shows the preview.
- No footer, no `<video>`, no external requests.
