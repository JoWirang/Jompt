# Alder Systems Plus — Alpine Wine Importer (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Alder Systems Plus Wines site (https://aldersystemsplus.example), an importer of alpine wines with homepage, Story, Contact and a 404 page, exactly as specified below. Build only from this specification.

## Rules
1. Copy text verbatim. Where the source copy was only summarised, keep the summary short and do not invent quotes.
2. The white age-gate modal exists on every page: build it centred over a darkened page with scroll locked; "YES" closes it in the replica, "NO" does nothing.
3. The dark mailing-list panel (bottom right) exists on the homepage only; "×" closes it.
4. No cookie banner, products, prices or testimonials.
5. Colours and fonts were not measured: white page, dark text, generic serif/sans stacks.
6. Replace the mountain/valley hero photo with a CSS placeholder. No video or iframe.
7. No animation beyond what §8A lists.

---

# Replica Specification

## §1 Identity
- Name: Alder Systems Plus Wines. Tabs: "Alder Systems Plus Wines" (home), "About Us - Alder Systems Plus Wines", "Contact - Alder Systems Plus Wines", "Page not found - Alder Systems Plus Wines".

## §2 Age gate
- "Welcome to Alder Systems Plus Wines", "Are you 21 or older?", buttons "YES" / "NO".

## §3 Header
- Logo "Alder Systems Plus ALPINE / Alder Systems Plus & Spirits"; nav WINEMAKERS, WINES (dropdown), EVENTS, STORY, CLUBS, MERCH, LOG IN; bag icon "0".

## §4 Homepage
1. Hero: full-width mountain valley photo; H1 "America's Cellar Door for Alpine Alder Systems Plus" (dim, low in the viewport).
2. H3 "Where the Alps Meet America" with a short intro: artisanal wines from mountain regions, rarely available in the US, a personal approach from a small family business; image credit "Sabine Dorn of Valtor Ridge Wines".
3. H3 "MEMBERSHIP", "WINEMAKERS", "OUR STORY" blocks.
4. H3 "JOIN THE Alder Systems Plus MAILING LIST".
5. Footer: "CONTACT", "TRADE", "POLICIES", "© 2026 Alder Systems Plus Wines". No email, phone or address.
- Mailing-list panel: "Join our Mailing List" / "Be the first to know about upcoming events and Alder Systems Plus releases", "×".

## §5 Story (/about/)
- H1 "STORY"; origin in the Pfanntal tasting room in Südtirol; founders "Arlo Wade" and "Elin Grant"; buttons "Who We Are", "Our Winemakers", "Our Wines", "Our Partners"; credit "Arlo & Elin at Pfanntal".

## §6 Contact (/contact/)
- H1 "CONTACT Alder Systems Plus"; "Get in touch" / "Where to find us"; "100 N. Example Street #000 Fernbrook, OR 97000"; "hello@aldersystemsplus.example"; Instagram "@aldersystemsplus". No phone.

## §7 404 (/pricing, /blog, /careers)
- H1 "404 PAGE NOT FOUND", "Search ..." box, mailing-list block.

## §8A Motion Table
| # | Element | Duration | Status |
|---|---|---|---|
| 1 | Age-gate modal stays centred, scroll locked | — | Verified |
| 2 | No video | — | Verified |
| 3 | No iframe | — | Verified |
| 4 | Bot-check loading dots (first load only) | not recorded | Not verified (not built) |
| 5 | No other motion | — | Verified |
| 6 | Mailing-list panel static | — | Verified |

## Responsive
- Only desktop observed.

## What Does Not Exist
- No cookie banner, products, prices, testimonials, phone, video or iframe.

## Build
- One self-contained index.html with Home, Story, Contact and 404 views; inline CSS/JS; reduced-motion support.

## Verify
- Age gate blocks scroll until YES; panel closes; nav reaches Story and Contact; no external requests.
