# Pebble Craft East — Menswear E-commerce (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial menswear stores: full-bleed photography, white type over images, generous whitespace and one loud orange-red brand band.

## Goal
Build a 1:1 replica of Pebble Craft East, a fictional menswear label. One `index.html` with two hash views: the home page and the Philosophy page (title "Philosophy by Pebble Craft East"). English copy verbatim.

## Rules
- Copy text verbatim, including typos, odd spellings and words run together with no space ("details.We stand"). Truncated text stays truncated.
- Colours measured from the source stylesheet: white, orange-red `#f84615` (main brand accent), near-black `#0d0d0d`, cream background `#eceae4`, warm grey `#c2c0b6`, charcoal `#28282a`. Black text on white and on orange-red; white text on photos.
- Type: a plain humanist sans for body and navigation (14 px and 12 px dominant), a refined display serif for large headings (H1 up to 82 px on desktop). Wide-tracked bold sans for the "Pebble Craft East" wordmark and band. Generic stacks only. Write capitals literally; do not use `text-transform`.
- Photos (hero slides, products, sections) are labelled CSS placeholders. No audio, no video, no images.
- Transitions from CSS: colour, background and opacity 0.2 s; "all" 0.3 s ease-in-out; slide-in transforms 2 s. Hero slide change and clock tick have no recorded durations.
- No cookie banner and no pop-up (none was seen). The SHOP menu shows no dropdown on hover.
- Honour `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Pebble Craft East, menswear e-commerce. Prices in "SR". No login gate, no age gate.

## §2 Announcement bar
"Free Shipping $250+ / 30 Day Exchanges and Returns".

## §3 Header
Left: small orange-red dot, then "SHOP" "VISIONARIES" "PHILOSOPHY". Centre: "Pebble Craft East". Right: account and cart icons, "NEW YORK, NY" with a live clock in New York time (read "12:00 AM" at capture). On the Philosophy page "PHILOSOPHY" is underlined.

## §4 Hero carousel
Slide 1: man dressed in black against a pale wall, right arrow control on the right edge. Slide 2: man in a light-brown blazer reading a book on a bridge, heading "Unparalleled Versatility for Home, Office and World", white button "Shop Now →". Slides change between loads and on arrow click; no autoplay.

## §5 Brand band
A giant orange-red band with "Pebble Craft East" cut off at the bottom, directly under the hero.

## §6 Quote and product links
"“No man was ever wise by chance” ― Lucius Pebble Craft East". Product links "Vanta Pant", "Forza Blazer", "Orion Jacket", "Modena Shirt", "Aria Shirt", each with "Shop Now".

## §7 Press carousel
"“Pebble Craft East nailed it when they designed their extremely versatile Vanta Pant.”" / "“A Swiss army knife for your closet.”" / "“The new world is hybrid. Pebble Craft East's collection fills that niche.”" / "“Pebble Craft East is poised to disrupt the menswear market.”" with press logos Gentry, MODA, TRADE WEEKLY, NORTHSTRAND. Slide change was not observed.

## §8 Quality
"Versatile by design" / "Relentless pursuit of quality" / "We've partnered with the finest Italian and New York manufacturers to ensure the highest quality of" / "Explore Now".

## §9 Bestsellers
"Bestsellers": "NEW Vanta Pant 869 SR Tonal Navy Stripe", "NEW Forza Blazer 1,706 SR Tonal Navy Stripe", "Vanta Pant 869 SR Olive", "BACK IN STOCK / SOLD OUT Vanta Pant 869 SR Black", "NEW Vanta Pant 869 SR Charcoal Glenplaid", "NEW Vanta Pant 754 SR Khaki", "NEW Aria Overshirt 945 SR Navy".

## §10 Statements
"Inspired by those in pursuit of a vision." / "The journey is up to you." with link "Philosophy". Three repeated statements, verbatim: "The design is in the details.We stand behind what we make, designed to maximize longevity & minimize" / "In relentless pursuit of quality.Masterfully crafted in Italy & New York, using innovative fabrics f" / "For those in pursuit of a vision.We aim to empower people trying to forge their own path in life."

## §11 Newsletter
"Let’s Connect" / "Release dates, philosophy, stories, & book recommendations." / "A few a month." (email field, does not submit).

## §12 Footer
"ACCOUNT" "FAQ/RETURNS" "CONTACT" "PHOTOGRAM" "PHILOSOPHY" "VISIONARIES" "SUSTAINABILITY" "© 2022 Pebble Craft East ALL RIGHTS RESERVED" "TERMS OF USE" "PRIVACY POLICY".

## §13 Philosophy view
Solid orange-red background, large black centred text: "Pursuing the vision of who you want to be not only gives life meaning, it moves us all forward." / "This is Pebble Craft East". Below: visionary quotes attributed to "Paul, 1971", "Joel, 1996", "Zara, 1956", "Emil, 1992", "Marcus, 1980", "Stefan, 1983" (quote texts were not recorded); then "A wise man once told me, "don't be comfortable in life, fly." This is Pebble Craft East" / "Niklas" / "The journey is up to you." / "Pebble Craft East, 63 AD".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Hero carousel changes slide | load / arrow click | verified | not recorded |
| 2 | Orange-red brand band | scroll / load | present, motion not observed | not recorded |
| 3 | Press quote carousel | auto / click | present, change not observed | not recorded |
| 4 | SHOP menu on hover | hover | no dropdown seen | not recorded |
| 5 | "Shop Now" hover | hover | no visible change | not recorded |
| 6 | Live New York clock | automatic | verified | not recorded |
| 7 | Scroll reveal | scroll | not observed (no fade seen) | not recorded |

## Responsive
Only desktop was checked. Measured breakpoints: 599, 767, 769, 1023, 1279, 1365 px. Under 769 px collapse the nav, stack the product grid to two columns and shrink headings with vw units.

## What Does Not Exist
Cookie banner, pop-ups, audio, video, a visible SHOP dropdown, hero autoplay, scroll fade-ins.

## Build
One `index.html`, inline CSS and JS, hash routes `#/` and `#/philosophy`. The clock uses the New York time zone and updates live. No external resources.

## Verify
- The clock shows current New York time next to "NEW YORK, NY".
- The right arrow switches the hero between the two slides.
- The three statements keep their missing spaces and truncations.
- Philosophy is solid orange-red with black text and an underlined "PHILOSOPHY" link.
