# Solstice Roasters Two — Fine Jewelry E-commerce Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, editorial jewelry storefronts: white and pale-cream surfaces, a light grotesk sans, bracketed counts like "[362]" and dense product grids.

## Goal
Build a 1:1 replica of the Solstice Roasters Two homepage ("Solstice Roasters Two | Fine Jewelry Mindfully Made in NYC"), a fictional ethical fine-jewelry store. One self-contained `index.html`. English copy verbatim.

## Rules
- Do not add pages, prices, statistics, testimonials or content outside this specification.
- Prices are in Saudi riyal exactly as shown ("7,293.00 SR"); never convert. The header shows "ر.س SA".
- Photos and the four video tiles become labelled CSS-gradient panels (no `<video>`, no `<img>`, no external resources).
- The FAQ #1 answer is truncated at "Our materials ar…"; do not complete it. Two different "Emerald Bead Arc Ring" prices are kept as shown.
- Generic sans stack (light weight 300). Accent purple #9681ff, background #FFF, cream #ecf0eb. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Online store for ethically made fine jewelry from New York. Logo "Solstice Roasters Two" / monogram "WW". No loader, cookie banner or pop-up.

## §2 Announcement bar
Horizontal marquee (20s linear infinite): "Up to 50% off. Ends 11/30. Order Ready to Ship by 12/14 for holiday delivery." + "Shop" + "Close announcement" (×). Not sticky; collapses after the first scroll (0.3s ease).

## §3 Header (sticky, white with 5px blur)
Left "Shop", "Custom", "Visit Us"; centre logo; right Search, "ر.س SA", "Account", wishlist icon, "Cart [0]".

## §4 Hero
H1 "Solstice Roasters Two" / "Holiday Sale" over a pearl jewelry photo. Copy "The Holiday Sale is here. Through 11/30, the pieces we'll miss most are up to 50% off: retiring designs, last-chance stones, and beloved icons, available now — while they last." Button "Shop".

## §5 Shop By Category
"Shop By Category" / "Discover Our Collection". Tiles "Rings Shop [189]", "Earrings [100]", "Necklaces [93]", "Bracelets [17]", "Shop All [362]".

## §6 The Holiday Sale [362]
"Up to 50% off, while they last. Ends 11/30. Exclusions apply." Tabs "1 Rings Shop [189]" (active), "2 Earrings [100]", "3 Necklaces [93]", "4 Bracelets [17]" (0.2s ease). Products: Baguette Pool Ring — 7,293.00 SR; Oval Moonstone Monolith Ring — 9,681.00 SR; Oval Moonstone Dyad Signet Ring — 12,327.00 SR; One Of A Kind Micropave Diamond Coast Ring — 17,705.00 SR; Pear Cut Diamond Signet Ring — From 21,040.00 SR ("Choose Your Diamond"); Emerald Cut Diamond Tempo Ring — From 22,158.00 SR; Oval Sapphire Tempo Ring — Sold out; Baguette Cut Sapphire Band — 16,049.00 SR; Bestseller Baguette Cut Tourmaline Band — 15,038.00 SR; Bestseller Baguette Cut Diamond Band — 24,740.00 SR; Last Chance Emerald Cut Tonal Sapphire Link Ring — 23,449.00 SR / 16,414.00 SR -31%; Pavé Desert Diamond Eternity Ring — 18,049.00 SR.

## §7 One Of A Kinds [46]
"One of a kind pieces, made once and never again." Cushion Moissanite Tempo Ring 13,664.00 → 9,565.00 SR -30%; Round Moissanite Dyad Signet Ring 11,278.00 → 7,895.00 SR -30%; Rectangular Lab Grown Emerald Dusk Ring 8,486.00 → 5,940.00 SR -30%; Oval Moonstone Monolith Ring 9,681.00 → 6,777.00 SR -30%; Pear Cut Diamond Arc Ring 6,101.00 → 3,965.00 SR -35%. Link "Shop All [46]".

## §8 Ceremonial [123]
"Elegant and enduring — made to be worn every day, and to mark life's most meaningful moments." Pavé Desert Diamond Eternity Ring 18,049.00 → 12,634.00 SR -30%; One Of A Kind Emerald Cut Diamond Link Ring 36,098.00 → 25,269.00 SR -30%; Tapered Baguette Cut Diamond Band 7,293.00 → 5,105.00 SR -30%; Emerald Cut Tonal Sapphire Link Ring 23,449.00 → 16,414.00 SR -30%; Tapered Baguette Cut Sapphire Band 14,665.00 → 10,266.00 SR -30%. Link "Shop All [123]".

## §9 Designed to Be Collected
"Considered pieces that pair with everything, collect over time, and make a thoughtful gift." Oval Pink Sapphire & Diamond Arc Ring 14,665.00 → 7,332.00 SR -50%; Emerald Bead Arc Ring 13,472.00 → 6,736.00 SR -50%; Round Sapphire & Diamond Arc Ring 17,052.00 → 8,526.00 SR -50%; Emerald Bead Arc Ring 14,292.00 → 7,146.00 SR -50%; Emerald Bead Arc Ring 13,472.00 → 6,736.00 SR -50%.

## §10 Media tiles
"Visit Us", "Custom", "Ethos", "Materials" — labelled panels.

## §11 FAQs
"01 Ethics & Sustainability": 1 What is Solstice Roasters Two’s ethos? (open: "We believe that our jewelry is a connection to the earth and every hand in between. Our materials ar…"); 2 What are your sustainability practices?; 3 Where are your diamonds sourced from?; 4 Do you work with lab-grown diamonds or moissanite?; 5 What does "post-consumer diamonds" or "reclaimed diamonds" mean?; 6 What is the difference between recycled and fair-mined gold?; 7 What programs or initiatives do you support?. "02 Visit Us": 1 Can I visit the showroom?; 2 How do I book an appointment?. Accordion grid-template-rows 0.4s cubic-bezier(.4,0,.2,1).

## §12 Support, promises, journal, image row
Support: "Our client care team is available Monday to Friday from 10am-5pm EDT"; "Email hello@solsticeroasterstwo.example"; "General hello@solsticeroasterstwo.example". Promises: "1 Made In New York — Ethically sourced solid gold and natural stones, selected with care"; "2 Crafted To Last — Designed for longevity, covered under warranty"; "3 Shipping & Returns — Worldwide shipping and returns, with duties calculated upfront". Journal: "04 09 2026", "Solstice Roasters Two Showroom", "Type Open House", "Join us for our Open House on November 21th and December 10th, 11AM—6PM, and see our latest...". Image row: "View All [362]", "Ceremonial [123]", "One Of A Kinds [46]", "Personalized & Bespoke Rings [61]", "Visit Us", "Custom", "Ethos", "Materials".

## §13 Footer
"Newsletter", field "Your email here", button "Get notified". Follow: Instagram, Facebook, Tiktok, Press. Information: FAQ's, Contact, Visit Us, Try At Home, Stockists, Careers. Ethos: Ethos, Materials, Diamond Guide, Custom, Heirloom, Continuum Journal. Legal: "Privacy policy", "Terms of services", "© All rights reserved Solstice Roasters Two", "Credits". Large pale wordmark bottom-right. No phone or street address.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Announcement marquee | Auto | Continuous horizontal scroll | 20s linear infinite | Verified |
| 2 | Sticky blurred header | Scroll | Stays on top | blur(5px), background .3s ease | Verified |
| 3 | Announcement collapse | Scroll | Hides after first scroll | .3s ease | Verified |
| 4 | Category tabs | Click | Switch active tab | all .2s ease | Verified |
| 5 | FAQ accordion | Click | Opens/closes answer | .4s cubic-bezier(.4,0,.2,1) | Verified |
| 6 | Lazy product images | Scroll | Progressive load | — | Verified |
| 7 | Loader, cookie banner, modals | — | None | — | Does not exist |

## Responsive
Product grid 4 → 2 columns under 900px; header links collapse to "Shop" and "Cart [0]".

## What Does Not Exist
No loader, cookie banner, pop-up, testimonials, phone number or street address.

## Build
One `index.html`, inline CSS/JS, gradient product panels, links to "#".

## Verify
All prices match §6–§9 exactly; tabs and accordion work; no external URLs.
