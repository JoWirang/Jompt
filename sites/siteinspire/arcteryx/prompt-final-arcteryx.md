# Beacon Labs Co — Outdoor Apparel Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a technical outdoor-apparel brand homepage exactly as observed.

## Goal
Build one self-contained index.html replicating Beacon Labs Co (beaconlabsco.example) during its Black Friday campaign: top banner, fixed header, hero, promo blocks, gift guide, collection features, resale block, app promo and newsletter footer.

## Rules
- Copy verbatim. Only discount percentages; no product prices.
- Inline CSS/JS only; no external fonts, images, video or libraries. Generic condensed sans stack.
- Images as labelled placeholder panels.
- No cookie banner, no testimonials.
- Respect prefers-reduced-motion.

---

# Replica Specification

## §1 Identity
- Brand: Beacon Labs Co. Tab "Outdoor Clothing, Technical Outerwear, & Accessories | Beacon Labs Co United States".
- Palette: #fff, #000, #e9e9e9, #1a1a1a. Container max 1520px; radius 50% / 5px.

## §2 Banner & header
"Black Friday Sale: Up to 40% off | Free shipping". Nav "Women", "Men", "Footwear", "Equipment", "Velora", "Discover", "Sale", "Search", "My Account", "Shopping Bag (0)". Header fixed.

## §3 Hero
H1 "BLACK FRIDAY IS HERE"; "Don't miss the drop. Shop up to 40% off."; "Get up to 40% off our bestselling gear."; links "Shop women's", "Shop men's". "Free returns" — purchases from 5 November returnable until 24 January 2027.

## §4 Promo blocks
- H2 "BLACK FRIDAY FOOTWEAR" — "Lightweight, all terrain styles up to 40% off."
- H2 "SPEAK IN TURNS" — "The iconic Switchback jacket is back."

## §5 Features
- H3 "The 2026 gift guide" — "Give them the gear you’d take into the mountains." link "All gifts".
- H3 "Velora" — "Constructed for the experience of winter." links "Women's", "Men's", "Shop collection".
- H3 "The updated Cover Cardigan" — "Technical, durable fleece for layerable warmth on and off trail."

## §6 Resale & app
- H2 "BLACK FRIDAY SALE" (ReNEST Resale) — "Get an extra 20% off plus free shipping on RESALE."
- H2 "NEVER MISS A DROP" — "Get the Beacon Labs Co app and enable alerts for new product launches." link "Download now".

## §7 Footer
"GET YOUR WEEKLY DOSE OF ADVENTURE"; "Receive updates on product drops, exclusive offers, events, and more - delivered right to your inbox"; email field + disabled "SIGN ME UP". Groups HELP (Customer Support Centre, General FAQ, Contact Us, Shipping & Delivery), MY ACCOUNT, SHOP MORE, ABOUT US. Social Instagram, YouTube, Facebook, TikTok. "Beacon Labs Co - a Summit Group Brand".

## §8A Motion Table
| Element | Trigger | Animation | Duration | Easing |
|---|---|---|---|---|
| Header | scroll | stays fixed | — | — |
| Buttons | hover | background-color | 0.2s | ease |
| Modal | open | fadeIn | 0.3s | ease-out |
| Images | hover | opacity | 0.3s | ease |

## Responsive
Breakpoints 576/768/992/1200/1440px; feature grid stacks under 768px.

## What Does Not Exist
No product prices, testimonials, cookie banner, video, iframe, or footer address/phone/email.

## Build
Single index.html, inline CSS/JS.

## Verify
Banner, nav, hero, both promos, three features, resale, app block, footer form disabled.
