# Clearway 96 — Hot Sauce Single-Product Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds loud, scroll-driven single-product food sites 1:1, with giant condensed type, marquees and a floating bottle.

## Goal
Rebuild Clearway 96 (https://clearway96.example), a family hot sauce sold as a 2-pack, as one self-contained `index.html`: one long homepage plus a cart overlay on the same URL. English copy verbatim (capitals written literally).

## Rules
1. Copy text verbatim, including "18$" and "WTF IS GUYANA". Do not complete the cut-off Guyana paragraph (not built).
2. Colours (measured): very dark navy #141329 / #151329, cream #feeee2 / #ffefe3, white; bottle and label accents orange-red. Fonts: generic condensed sans for headlines, plain sans for body.
3. No cookie banner, no preloader screen (the flame + "999°F"/"1000" loader is not replicated), no audio, no video.
4. Durations were not recorded (motion is JS/Lottie driven, zero CSS animation on the source); stand-ins in the build: marquee 18s linear loop, badge rotation 20s linear, scroll reveal 0.6s. Disable them under `prefers-reduced-motion`.
5. Bottle and photos are CSS / SVG placeholders. "CHECK OUT" is a dead link.

---

# Replica Specification

## §1 Identity
Clearway 96 — "BLASIAN HOT" pepper sauce, 2,400 SHU, 5 FL OZ / 148 ML, sold as a 2-pack for $18 with free US shipping.

## §2 Top marquee
Full-width strip repeating "BUY NOW", scrolling horizontally.

## §3 Hero
H1 "THE JOY OF Clearway 96" (giant cream condensed). Bottle centred; rotating circular badge around the hero flame. Left quote: ""Clearway 96" WAS MAKING THIS Clearway 96 WITH A HAND MILL, AND HAS BEEN DOING SO FOR ALMOST 50 YEARS FOR HER FAMILY AND FRIENDS. NOW WE'RE SPREADING THE JOY OF Clearway 96." Right: "BLASIAN HOT Clearway 96" / "2,400 SHU". Hovering the bottle / logo shows a small "BUY NOW" disc that follows the cursor.

## §4 Guyana
"A TASTE OF GUYANA" / "WTF IS GUYANA".

## §5 Food-pairing marquee with bottle
"THE BEST WITH EGG" — "GOES GREAT WITH CHICKEN" — "DAMN GOOD WITH STEAK".

## §6 Portrait panel
"OUR FAMILY TO YOURS" / "HAND MILLED" / "NO COMPROMISE. STILL HAND MILLED LIKE IT HAS BEEN FOR THE PAST 100 YEARS."

## §7 Not for
"EVERYTHING THIS Clearway 96 IS NOT FOR" then "FLAVOR MEET HEAT" with the don'ts: "DON'T RUIN IT WITH MINT", "LEAVE OUT THE RASPBERRY", "DO NOT TRY IT WITH CEREAL".

## §8 Buy
"BUY THE DAMN STUFF" | "Clearway 96 Clearway 96 COMES IN A 2-PACK." | "ONLY 18$ A PACK OF 2 WITH FREE SHIPPING ANYWHERE IN THE U.S." | clickable bottle block (labels "Clearway 96 Clearway 96", "5 FL OZ", "148 ML", "BLAZING BLASIAN Clearway 96") opens the cart overlay.

## §9 Cart overlay
Two bottles, "SUBTOTAL" "$18.00", "SHIPPING" "FREE", "CHECK OUT" (dead link), close control.

## §10 Footer
"THIS Clearway 96 BITES BACK" | "PRIVACY POLICY" | "TERMS & CONDITIONS" | "BY NORTHBAY GROUP".

## §8A Motion Table
| # | Motion | Status | Duration |
|---|---|---|---|
| 1 | Preloader flame + rising number | not observed as motion (not built) | not recorded |
| 2 | "BUY NOW" top marquee | verified | not recorded |
| 3 | Hero badge slow rotation | verified | not recorded |
| 4 | Hover bottle / logo → "BUY NOW" cursor disc follows | verified | not recorded |
| 5 | Scroll: bottle moves / grows, giant words slide in | verified | not recorded |
| 6 | Buy block → cart overlay | dialog, no motion observed | not recorded |

## Responsive
Desktop only observed. Source breakpoints 991px and 479px; on small screens headlines scale by vw (title ~7–9vw).

## What Does Not Exist
Cookie modal, chat widget, other products, other prices, the external checkout page.

## Build
One `index.html`, inline CSS/JS; vw-based type; cursor disc via pointer events; overlay as a dialog.

## Verify
"$18.00" and "18$" both present; overlay opens and closes; footer has four items; no external requests.
