# ClearLedger Press — Stone-First High Jewellery Experience (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, museum-like jewellery experiences: choose a gemstone, enter its world, then lift the finished jewel to see the painted drawing beneath.

## Goal
Build "Le Chant des Gemmes" for the fictional maison ClearLedger Press. One `index.html` with the home view and one view per piece. English copy verbatim. This is a reconstruction from a published description, not from a live page: label what was never seen.

## Rules
- Copy the quoted lines exactly, keeping the spelling "guachés".
- Do not invent pieces, carat weights or per-piece stories.
- No shop, price, boutique locator or account.
- Name every stone in text, never by colour alone.
- Jewels, stones and drawings are labelled image placeholders. Generic fonts; no external requests.

---

# Replica Specification

## §1 Look
Near-black ground, warm ivory paper sections, fine gold used only as a thin line. Colour comes only from the stones. High-contrast serif display, light small body, letterspaced uppercase labels.

## §2 Top bar and hero
Wordmark "ClearLedger Press"; reconstruction labels "Collection", "Gemstones", "Craftsmanship". Title "Le Chant des Gemmes". "An immersive journey into ClearLedger Press High Jewellery, where gemstones reveal the inspiration, craftsmanship and guachés behind each exceptional creation." / "In High Jewellery, the stone is never simply a material. It is the starting point of every creation." / "Letting a stone speak is to recognise in it a memory of the world, a beauty shaped by time and imbued with eternity."

## §3 Chooser, "Where every creation begins"
| Stone | Piece | Facts |
|---|---|---|
| Ceylon sapphire | Astrelle | 41.01 carats, white gold and diamonds |
| Emeralds, rubies and turquoise | Torsade | platinum and diamonds |
| Asscher-cut diamond | Coupole | 5.18 carats, domed and paved with diamonds |
| Zambian emerald cabochon | Lynx Ayla | 48.12 carats, panther in onyx and diamond |
| Colombian emeralds | Verdane | five stones, 40.67 carats, turquoise, lapis lazuli and diamonds |
| Diamonds | Calcine | white gold and diamonds |
| Emeralds and diamonds | Solaine | platinum |

## §4 Piece view
Three beats that rise in on scroll: "The stone" (its name and facts), "The inspiration" and "The craftsmanship" (visible label: copy not published). Then the reveal: a button "Reveal the gouaché" crossfades the finished piece into the painted design drawing; it then reads "Show the finished piece".

## §5 Craft closing
"The interface stays intentionally restrained, allowing the gemstones, the drawings and the jewels to remain the focus." / "Le Chant des Gemmes transforms a product presentation into a more emotional moment of discovery." Facts line: "More than 125 unique creations", "Over 85,000 hours of craftsmanship", "Seven necklaces and five earring creations".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Stones scale and fade in | scroll | described |
| 2 | Beats rise slowly | scroll | described |
| 3 | Finished piece gives way to drawing | button | described |
| 4 | Smooth scrolling | nav | described |

No durations were published; keep motion slow. With `prefers-reduced-motion`, swap instantly and show everything.

## Responsive
Not verified. Use one column on phones.

## What Does Not Exist
Commerce, account, footer menus, specific 3D mechanics.

## Build
One `index.html`, hash views `#/piece/1` to `#/piece/7`.

## Verify
- The reveal works by click and keyboard.
- No external requests.
