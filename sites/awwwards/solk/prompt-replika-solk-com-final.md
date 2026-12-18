# Northbound 87 — Swiss Footwear Brand Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, white, editorial e-commerce brand pages with a full-bleed photo hero and an oversized footer wordmark.

## Goal
Build a 1:1 replica of the Northbound 87 site (fictional, https://northbound87.example): a Swiss, biocircular footwear brand. One `index.html`, two views: the home page and a second view "The Northbound 87 System" (opened from "Discover the Northbound 87 System", with a way back). English copy verbatim.

## Rules
- Copy text verbatim, including the spaced wordmark "N O R T H".
- Colour and type in words only: white page, black and small grey type, a dark-blue full-colour photo hero with white text over it. Generic font stacks, invented hex values.
- No cookie banner (none exists; "Privacy & Cookies" is only a footer link). The country notice seen after the first scroll is NOT built.
- No forms, no login, no `<video>`, no external resources. The hero photo is a labelled CSS placeholder (train window, woman beside a dark-blue window).
- All observed motion is unverified: build static end states, no hover effects.

---

# Replica Specification

## §1 Identity
Northbound 87, Swiss engineered biocircular footwear. Language: English. Desktop observed; home page plus the internal second view.

## §2 Header
White bar. Left: "Women", "Men". Centre: wordmark "N O R T H" with wide letter spacing.

## §3 Hero
Full-width photo placeholder (train window, dark blue). White text over it: "MADE TO FADE" and "Swiss engineered footwear. Biocircular by design."

## §4 Women / Men split
Two columns, each an image tile with a label: "Women", "Men".

## §5 Built to last
Centred on white: heading "Built to last. Made to Fade." Paragraph "Developed by footwear experts who think in systems. Materials made to perform in everyday life and return to nature at the end of their journey." Link "Discover the Northbound 87 System" (opens the second view).

## §6 Footer
"Every material, every seam, every proportion is a deliberate decision." Link "Craftsmanship & Materials". "Featured in": "Gentry Monthly", "STRIDE AWARD 2025 Winner", "FORMA DESIGN AWARD 2026", "Garment Forum", "Mainhafen Allgemeine", "Fabric Ledger", "NEXT WEAVE EXPO", "ACTIVE FIBRE DAYS FAIR" (one further name was cut off at the edge and is not built). "Northbound 87 is a registered trademark of Krolk Holding AG, Switzerland." Social: "Facebook", "Instagram", "LinkedIn". Links: "FAQ", "Imprint", "Privacy & Cookies", "Terms & Conditions", "Right of Withdrawal", "Return to Compost", "Contact us", "Press", "Withdraw from contract". Selectors "English", "(EUR €)". A very large black wordmark and a row of small payment marks.

## §7 Second view: The Northbound 87 System
"The Northbound 87 System" — "A Northbound 87 is more than the shoe we design. It includes a system of what comes after. From the time it is worn to the moment it is returned. This is its journey." Step "01" / "Wear" — "Designed for everyday life. Comfort, movement and durability come first. Biocircularity is built on top of that." Only this observed part is built; a back link returns home.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | After first scroll | Country notice card, bottom left | Appears | Not verified | not recorded (not built) |
| 2 | None | Hero photo | Static | Not verified | — |
| 3 | Hover | "Women", "Discover the Northbound 87 System" | No visible change | Not verified | — |

## Responsive
Only desktop was observed. Stack the split and footer columns into one column under 800px.

## What Does Not Exist
No cookie banner, no loader, no forms, no login. The country notice is not built. Content of the second view beyond the observed part is not built.

## Build
Single self-contained `index.html`, inline CSS and JS, CSS placeholders for photos, two views toggled by JS, `prefers-reduced-motion` respected.

## Verify
All copy above appears verbatim; no external requests; the "Discover" link opens the second view and the back link returns.
