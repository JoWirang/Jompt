# Alba Botanicals — Scroll-Driven High Jewellery Story (1:1 Replica Prompt)

## Role
You are a front-end developer who builds quiet luxury product stories: a gated intro, full-bleed photography and a vertical scroll that moves the scene sideways.

## Goal
Replicate the one-piece story of "Alba Botanicals", a necklace by the fictional house ALVARRI, plus the second piece "Vipera Illusio". One `index.html` with two views. English copy verbatim.

## Rules
- Copy text and numbers exactly ("26.05 carats", "over 1000 working hours").
- No price, cart, form, login or cookie banner. Only footer links name the cookie policy.
- Speaker icon, "DRAG TO EXPLORE" and "VIEW THE FULL GALLERY" do nothing (effects never observed).
- The quote and collection footer are known from page data only: mark them as such.
- Photographs are labelled image placeholders. Colours in words; generic fonts; no external requests.

---

# Replica Specification

## §1 Loading and gate
Full-screen magenta-plum. "ALVARRI" top-centre, "Alba Botanicals" centred in a thin widely spaced serif, "Loading Experience" in small italic below. It then becomes a gate with "START EXPERIENCE" in a lighter mauve outline box.

## §2 Hero
Fades in slowly: close-up of a woman's lower face and neck wearing a gold choker with green emeralds and diamonds. "Alba Botanicals" in white over the neck, "ALVARRI" black at the top, speaker icon top-right, "scroll to explore" at the bottom.

## §3 Temple pan
Vertical scroll pans sideways through a pale cream and pink classical temple: columns, stairs with green edges, necklace and bracelet at the left edge, a bust on a pedestal. White cards slide in:
- "Meaning of the Name": "Alba Botanicals refers to the layered formations found in both nature and architecture, symbolizing the jewel's descending geometry and sophistication."
- "Concept": "Alba Botanicals reimagines the opulence of Alvarri's high jewelry through a sculptural cascade of emeralds and diamonds. Inspired by the architecture of Rome, its layered structure descends with a sense of grandeur, as though each gem is a story unfolding in radiant green."
- "Craftsmanship": "Crafted with meticulous precision, the Alba Botanicals necklace features an exceptional 26.05 carats of emeralds, each carefully selected for its vivid hue and clarity. The intricate setting required over 1000 working hours, a testament to Alvarri's commitment to unparalleled artistry."

## §4 Gallery and bracelet
A hand holding a gold pendant with a square emerald and diamonds, a blurred design sketch, three arched niches with artisans at work, button "VIEW THE FULL GALLERY". Then a full-screen close-up of a diamond bracelet with a thin white progress bar at bottom-centre.

## §5 Page-data section
"A triumph of precision and artistry, Alba Botanicals embodies the bold spirit of Rome and the brilliance of its gems." — "Marta Ferroni, Creative Director". "Explore the Collection": "VIPERA ILLUSIO", "SECRET GARDEN", "SELVA", "SCARF"; "Accessibility", "Privacy Policy", "Cookie Policy".

## §6 Vipera Illusio view
Sage-grey loading screen: "ALVARRI", "VIPERA ILLUSIO", "Loading Experience", then the same gate. Hero: face with closed eyes and a white gold necklace with diamonds, emeralds and a large central blue stone. Gallery: hand holding a white gold serpent necklace; diamond serpent-head clasp; two snake earrings with blue stones; macro of the serpent necklace; necklace and ring on a beige display. Words: "DRAG TO EXPLORE", "VIEW THE FULL GALLERY".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Loading turns into the gate | load | verified |
| 2 | Enter the story without navigating | "START EXPERIENCE" | verified |
| 3 | Hero fades in | enter | verified |
| 4 | Temple pans sideways | scroll | verified |
| 5 | Text cards slide in | scroll | verified |
| 6 | Gallery moves sideways | scroll | verified |
| 7 | Progress bar fills | scroll | movement not observed |

No durations were recorded. With `prefers-reduced-motion`, stack the panels vertically without pinning.

## Responsive
Only desktop was checked. On phones the panels keep one screen each.

## What Does Not Exist
Prices, cart, forms, login, cookie banner, the other collection pages.

## Build
One `index.html`; a sticky horizontal track driven by scroll progress; hash view for the second piece.

## Verify
- Scrolling down pans left, scrolling up pans back.
- The gate returns when switching pieces.
- No external requests.
