# Kestrel Works Craft — Brand Book as a Night-City World (1:1 Replica Prompt)

## Role
You are a front-end developer who builds gated brand worlds: a stark white entry, a product chooser, then a game-like HUD over a night city.

## Goal
Rebuild "BRAND BOOK — Kestrel Works Craft", the brand book of a fictional hardware-wallet maker (kestrelworkscraft.example), as one `index.html` with views: entry gate, loading, wallet chooser and the "SLATE" world.

## Rules
1. Copy text verbatim.
2. The site says "This website uses sound" but the build has no audio. No video element, cookie banner, footer text or forms.
3. The city, the intro footage and product photos are labelled placeholders. HUD panels, mini map and device screen lists are built.
4. "GUIDELINES", "ENTER CITY", the world nav items and the non-SLATE "SELECT" buttons lead nowhere.
5. The intro camera move uses a 6-second stand-in (not a measured value). Do not invent the clock digits.

---

# Replica Specification

## §1 Colour and type
White entry with black type; pale grey products; dark blue-black city with gold and amber glows; white HUD panels with small capitals. Accents #6ec85c, #ff5300, #d4a0ff, #f04f52. Bold grotesque capitals and a monospace for labels.

## §2 Entry gate (one viewport)
"BRAND BOOK" in a thin bracket frame, huge "Kestrel Works Craft", thin cut-corner "ENTER" button, "This website uses sound", "GUIDELINES", "ENTER CITY".

## §3 Loading
Black screen with small corner marks, no text.

## §4 Chooser (one viewport, no scroll)
"CHOOSE YOUR Kestrel Works Craft WALLET": "Kestrel Works Craft MICRO RANGE", "Kestrel Works Craft SLATE" ("THE NEXT-GEN Kestrel Works Craft DESIGN FEATURING A SECURE E-PAPER TOUCHSCREEN."), "Kestrel Works Craft STACK", each "SELECT". Device screens: "Aurum", "Etheria", "Solaris", "XQ", "Security Key", "Add app".

## §5 SLATE world
Top nav "ABOUT Kestrel Works Craft", "GUIDELINES", "HUD DESIGN", "PRESS KIT", "ALL ASSETS". Left panel "WELCOME", "[MISSION]", "Find the hidden easter eggs as you explore through the Kestrel Works Craft world."; "MINI MAP"; "HUD DESIGN". Bottom "[04] Kestrel Works Craft HQ", "[02] NANO SQUARE", "FIND THE MISSING ITEMS", "Kestrel Works Craft SLATE", "INVENTORY". Giant grey device in the centre with "Kestrel Works Craft" on its body.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Camera moves from a far wide view to the device; HUD appears after | opening the world | 6s stand-in | verified, duration not recorded |
| 2 | Title and panel entrance: rise .6s stagger .2; items scale .8s random | page open | measured in code | not observed |
| 3 | Scene after the intro | — | — | static |
| 4 | Hover on buttons | hover | — | no change |

## Responsive
Only desktop observed; on phones stack the cards and shrink the HUD.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no loading delay, no camera move.

## Verify
- ENTER → loading → chooser → SELECT SLATE → world; a back control returns to the chooser.
