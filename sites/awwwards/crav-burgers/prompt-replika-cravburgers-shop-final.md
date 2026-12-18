# Solstice Works Digital — Smash Burger Brand Page (1:1 Replica Prompt)

## Role
You are a front-end developer who builds loud food-brand pages: enormous condensed red type, floating ingredients and playful loading.

## Goal
Replicate the one-page site of a fictional smash burger brand, Solstice Works Digital (display type uses the short form "SOLSTICE"). One `index.html`. English copy verbatim.

## Rules
- Keep both spellings "BOLD FLAVOR" and "BOLD FLAVOUR" and the mark ˝ after each city.
- Three sentences end mid-way ("sinc", "of the", "every crisp"): do not complete them.
- No second page, audio, form or login. "ORDER NOW" and city cards have no hover effect.
- Photos are labelled image placeholders. Generic fonts; no external requests.

---

# Replica Specification

## §1 Look
Cream #F5E3CD ground, bright red #F91814, pale yellow #FFD750, near-black #1B1B1B. Very tall extra-bold condensed capitals, some with a pale outline; red oval buttons.

## §2 Loader
A percentage counting up, a red progress bar and rotating lines: "PREPARING ARTISAN KITCHEN...", "SEARING THE GLAZED PATTY...", "GRILLING...", "FLIPPING...", "SERVING...", "CRAVING...". Label "LOADING 0%".

## §3 Top bar and hero
"SOLSTICE" left, "WORKS DIGITAL" centre, "MENU" right. "THE SOLSTICE" / "SMASHED FRESH" / "BOLD FLAVOR", a burger photo with floating cut-outs of lettuce, tomato, cheese and patty. "Smashed hot on the flat top, our prime patties lock in ultimate juiciness under a caramelized crust." "Topped with melted cheddar and our signature chili honey glaze crafted to satisfy your cravings sinc". Label "TOP CLASSIC".

## §4 Sections
- "JUICY CHEESY FULLY LOADED": "Solstice Works Digital is back and bolder than ever. Honoring our rich roots, we bring you the ultimate smashed experience fully loaded, hot, and crafted fresh." Button "ORDER NOW".
- "EXPERIENCE" / "FOOD THAT FEELS GOOD": "450 kcal High Protein Fresh Ingredients", "BOLD FLAVOUR", "100% Organic Zero Guilt True Taste", "PURE QUALITY", "Every Layer", "Packed With", "Signature", "Flavor".
- "TAKE AWAY" / "QUALITY THAT TRAVELS WITH YOU": "Freshly packed burgers, ready to go wherever you crave. From our flat-top to any corner of the". Cards "BERLIN˝", "LONDON˝", "NEW YORK˝", "SYDNEY˝", "TOKYO˝". A second "ORDER NOW".
- "FEEL IT" / "FEEL THE CHANGE": "Smashed for the bold, built for the hungry. Dive into a legendary craft experience where every crisp".

## §5 Footer, menu, cookie box
Footer: "Home", "Burgers", "Spices", "Contact"; "© 2026 Solstice Works Digital — All rights reserved"; "Smashed patties · toasted buns · est. 1997"; a giant "SOLSTICE".
Menu: a solid red panel over the blurred page: "HOME", "ABOUT", "OUR SPICES", "LOCATIONS", "CONTACT", "EST. 1997 — VALMONT, ESPAÑA", "CLOSE". Each item scrolls to a section; "ABOUT" goes to "JUICY CHEESY FULLY LOADED".
Bottom-centre box: "COOKIES IN USE", "We use cookies to improve your experience.", "LATER", "OKAY!".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Counter, rotating lines, filling bar | load | verified |
| 2 | Ingredients bob slowly | idle | verified |
| 3 | Headings and photos slide in, tilt, drift in parallax | scroll | verified |
| 4 | Tab title cycles: brand, "Serving", "Grilling", "Flipping", "Enjoy" | scroll | verified |
| 5 | Red panel slides in | "MENU" | verified |

No durations were recorded. With `prefers-reduced-motion`: no loader, bobbing or parallax.

## Responsive
Only desktop was checked. Below laptop width use one column and larger type.

## What Does Not Exist
Cart, ordering flow, addresses, extra pages.

## Build
One `index.html`.

## Verify
- Menu opens, jumps and closes.
- No external requests.
