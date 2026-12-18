# Loom & Field East — Fashion House E-Commerce Home (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds avant-garde fashion storefronts: pale lilac grounds, a crescent-moon logo with an elegant serif wordmark, small-caps navigation and long editorial product scrolls.

## Goal
Build a 1:1 replica of the Loom & Field East home page, a fictional fashion house (ready-to-wear, accessories, upcycled). One self-contained `index.html`. English copy verbatim (with the French "un mode de vie").

## Rules
- Copy verbatim, including the typos "LONS SLEEVES" and "MESH FLOCK ECLIPS". Do not complete truncated text.
- Prices are Saudi riyal as shown ("3,200 SR"); the top bar uses the post-country-selection text. Do not convert currencies.
- The cookie banner and the country selector are NOT built (spec notes only). No newsletter pop-up, no chat widget.
- Photos and videos are labelled CSS placeholders; no `<video>`, no playback.
- Colours in words: pale lilac/lavender, white, black and pink. Generic font families only (a grotesque, a mono, a thin didone serif for the wordmark).
- Only the verified motion (the "THE GRACE OF TIME" film) is shown as moving: a slow animated gradient in its placeholder with a "Pause" control. Dropdowns and the shrinking header are static state changes.

---

# Replica Specification

## §1 Identity
Crescent-moon logo + "Loom & Field East" (elegant serif); shrinks to the crescent only after scrolling.

## §2 Top bar and header
- Top bar: "FREE SHIPPING TO SAUDI ARABIA ABOVE SAR1234 | FREE RETURNS".
- Nav: "WOMEN", "MEN", "GIFTS", "ICONS", "UPCYCLED", "MS MAISON", "SHOWS", "ABOUT"; right "SEARCH", "LOG IN", "BAG 0".
- ABOUT hover: dropdown "VALUES", "PROCESSES", "SUSTAINABILITY", "MATERIALS" on a frosted blur panel.
- SHOWS hover: "THE DEEP SHINE SS27" (lilac highlight), "THE GRACE OF TIME", "LE MUSÉE COUTURE", "THE SOURCE", "HEADS OR TAILS", "SEMPRE LEGATI", "GROUND CONTROL", "HEARTBEAT", "RISING SHELTER", "STATE OF SOUL", "HARD DRIVE", "FICHU POUR FICHU", "CORE", "AMOR FATI", "MIND MÉLANGE MOTOR", "MARÉE NOIRE", "RADIATION", "HARDCORE COUTURE", "MANIC SOUL MACHINE", "CORNERSTONES", "RADICAL CALL FOR LOVE". WOMEN: no dropdown.

## §3 Hero
Large pale-lilac letters "GIFTING SELECTION" over two photos (black leather gloves with a gold chain on pale silk; a black crescent bag with a pink-black moon scarf). Pills "GIFTS FOR HER" / "GIFTS FOR HIM". Intro: "Loom & Field East presents a Christmas selection bringing together some of the House's most recognizable pieces across footwear, accessories and ready-to-wear. Accessories complete the offering with Moon Logo leather gloves, the Moon Belt, silk and wool scarves, and the Mesh Flock Eclipse Mini Bag. The House's signature Moon Printed Jersey pieces bring a final ready-to-wear touch to the selection."

## §4 Editorial sections, in order
"THE GRACE OF TIME" — "New Collection" (full-width film) — "NEW IN WOMEN" / "NEW IN MEN"; "SILK SCARVES"; "POLKA DOTS"; upcycled dresses ("3,200 SR"); "FOOTWEAR"; "BAGS"; "MS RISE III LOW TOP SNEAKERS 2,100 SR"; "PINK SELECTION"; "DENIM" incl. "MOON LASER DARK BLUE WASH DENIM LONS SLEEVES SHIRT"; "MOONOGRAM MESH"; "JEWELLERY"; "FW26 CAMPAIGN – THE GRACE OF TIME Chapter 2: "AIR""; "Loom & Field East MAISON" ("Chaisor"); "THE DEEP SHINE SS27" lookbook. Products: "MOON LASER LEATHER GLOVES 1,500 SR", "MESH FLOCK ECLIPS MINI BAG 1,950 SR", "MOON SILK SCARF 765 SR", "PLATFORM HIGH DERBY MOON ANKLE BOOTS 4,200 SR".

## §5 Footer
"Loom & Field East • HOMEPAGE". "EXPRESS SHIPPING" — "Free Express home delivery with our courier partners on orders over $300 in 5-6 days" / "Taxes and duties may apply, see details at check-out". "FREE RETURNS" — "Free exchange and returns within 14 days" / "Holiday Gifting: Free returns until January 8". "SECURE PAYMENTS" — "You can pay by Amexa, Pear Pay, Mastercart, PayPouch and Visto" / "Pay in 4 interest-free installments with Splitly or PayPouch". Newsletter "Join the Loom & Field East universe. Subscribe to our newsletter and get 10% off your first order." / "E-MAIL". "Our advisors are available Monday to Friday, 10am to 5pm".

## §6 Values page (documented)
"Regenerate in the lexicon of Loom & Field East is:" pills "A Practice", "a program", "a label", "a journey", "un mode de vie"; dotted orbit labels "RESILIENT", "CIRCULARITY", "ECOLOGICAL", "HYBRID", "TRANSFORMATIVE", "PROTECTIVE", "FUNCTIONIST", "FEMINIST", "REALIST", "BODY CONSCIOUS", "AUTONOMOUS", "CRAFTED"; "NEXT > Processes".

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | "THE GRACE OF TIME" full-width film plays | load / in view | verified | not recorded |
| 2 | ABOUT / SHOWS dropdown with frosted blur | hover | menu opens, no motion seen | not recorded |
| 3 | Header shrinks to crescent | scroll | state change | not recorded |
| 4 | Images fade/blur in | load | loading effect | not recorded |
| 5 | WOMEN dropdown | hover | none seen | — |
| 6 | Second homepage video | load | "Unable to play media." | — |

## Responsive
Desktop checked only. Main breakpoint 900/901px: single-column product rows and a compact header below 900px.

## What Does Not Exist
Cookie banner and country selector in the build, marquee, counters, chat, pop-ups.

## Build
One `index.html`, inline CSS/JS, hover dropdowns, header shrink on scroll, reduced-motion support.

## Verify
- Typos preserved; all prices in "SR"; top bar post-selection text.
- No `<video>`, no external requests, no cookie banner.
