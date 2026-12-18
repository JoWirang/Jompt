# Northbound 27 — Laptop Product Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, premium consumer-electronics product pages: white canvas, big black sans headlines, pale grey rounded cards and a single blue pill "Buy" button.

## Goal
Build a 1:1 replica of the Northbound 27 laptop overview page (fictional brand, northbound27.example) as one self-contained `index.html`. The page is long and scroll-led: a country selector bar, global nav, sticky local nav, hero, then feature chapters (Design, Performance, AI, NovaOS, Continuity, Display, Camera and Audio, Ports, Security), an upgrade block, a compare block, offers, an environment block and a dense footer. English copy verbatim.

## Rules
- Copy text verbatim; do not complete truncated lines (they end with "…").
- No prices for Northbound 27 appear anywhere; do not invent any.
- Product photography is replaced by neutral pale grey placeholder blocks (CSS gradients); no images, no video, no audio.
- Colours in words only: white background, near-black text, pale grey cards, blue pill buttons, a blue ring on the selected colour swatch. Generic sans-serif stack only.
- No animation was verified (hero animation, play buttons and gallery slides were not observed moving). Everything renders static; galleries show cards with "Previous" disabled and "Next" inert.
- The country selector bar is static; its buttons do nothing. No cookie banner exists.
- Write capitals literally; never use `text-transform`.

---

# Replica Specification

## §1 Identity
Northbound 27, a 13-inch and 15-inch laptop by the fictional maker Northbound. Language English. Desktop observed only. Title "Northbound 27 13-inch and Northbound 27 15-inch - Northbound 27".

## §2 Country bar and navigation
- Pale grey bar: "Choose another country or region to see content specific to your location and shop online." with a select showing "✓ Saudi Arabia", black "Continue" button and a close "X".
- Thin dark global nav: "Northbound 27", "Store", "Nova", "Slate", "Handset", "Watch", "Vision", "Buds", "Home", "Entertainment", "Accessories", "Support", "Search", "Shopping Bag".
- Sticky local nav: "Northbound 27" | "Overview" (current, underlined) | "Tech Specs" | "Compare" | "Switch from PC to Nova" | blue pill "Buy".

## §3 Hero
Banner: "Now through Cyber Monday, get a $200 Northbound 27 Gift Card Δ when you buy Northbound 27." + "Shop". Eyebrow H1 "Northbound 27", headline "Might takes flight.", sub "Now supercharged by M5.", blue "Buy", links "Get the highlights." and "Watch the film". Below, a wide sky-blue laptop placeholder.

## §4 Highlights gallery
"Get the highlights." Cards: "The M5 chip isn't just an upgrade, it's a game changer, delivering phenomenal performance. Prepare fo…"; "Up to 18 hours of battery life." / "Won't call it a day until you do."; "A powerful platform for AI. And Northbound 27 Intelligence is built right in." / "Now that's smart."

## §5 Design
"Design" / "Built to go places." / "Two perfectly portable sizes." / "Four beautiful colors will have you on cloud nine." / "And every Northbound 27 comes with a color-matched SnapCharge charging cable." Swatches "Sky Blue" (selected), "Silver", "Starlight", "Midnight". Cards: "Northbound 27 15”" / "Incredibly thin and light, Northbound 27 fits easily in your backpack."; "Northbound 27 13”" / "With up to 18 hours of battery life," / "Northbound 27 is built for the long haul."

## §6 Performance and AI
"Performance" / "M5. The chip that zips." Stats: "Up to 9.5x faster than Northbound 27 with M1", "Up to 4x faster than Northbound 27 with M4", "Up to 3.8x faster than PC laptop with rival chip X7". "AI in the fast lane." "Multitasker. Multifaster." "Go inside M5". "Live a full battery life." / "Up to 18 hrs battery life". "AI" / "Built for AI." / "From the silicon up." / "AI apps on Nova. Born to run." / "Northbound 27 Intelligence. Do more. Effort less." / "Great powers come with great privacy."

## §7 NovaOS and Continuity
"NovaOS" / "Powering possibility." / "Spotlight helps you act fast." / "Liquid Glass. Clearly inspired." / "Live Translation." "Continuity" / "Better together." Tabs "Answer calls and texts" (selected), "Universal Clipboard", "Handset Mirroring", "Live Activities", "Markup and Sketch". "New to Nova?" / "Setup is a breeze." / "Never used a Nova?" / "No problem. Switching to Nova from PC is quick and easy." / "Learn more".

## §8 Display, Camera, Ports, Security
"Display" / "Love at every sight." / "500 nits of brightness." / "P3 wide color." / "True Tone technology." "Camera and Audio" / "When you move, it moves." tabs "Center Stage", "Desk View". "Ports and Connectivity" / "Well connected." / "Two Boltport 4 ports" / "Headphone jack". "Security" / "Peace of mind at your fingertip." / "Touch Key".

## §9 Upgrade and compare
"There's never been a better time to upgrade." / "Select your current Northbound 27:" select "Northbound 27 (M1)", "Northbound 27 (M2 or newer)", "Northbound 27 (x86-based)". "Which laptop is right for you?" Two columns: "Northbound 27 13” and 15” M5 chip" (13.6-inch or 15.3-inch ClearView display, 16GB to 32GB unified memory, 512GB to 4TB storage, Up to 18 hours battery life, Touch Key, "Buy") and "Northbound 27 Pro 14” and 16”" (16GB to 128GB unified memory, 1TB to 8TB storage, Up to 24 hours battery life, "Buy", "Learn more").

## §10 Offers, environment, footer
Offer cards: "Northbound 27 Upgrade" / "Lease a new Nova."; "Northbound 27 Trade In" / "Get credit toward a new Northbound 27."; "Northbound 27 Card" / "Get 3% Daily Cash back with Northbound 27 Card."; "Education" / "Save on Northbound 27.". Environment: "Made with 55% recycled material by weight." / "Manufactured with 50% renewable electricity." / "Ships in 100% fiber-based packaging." Footer: "More ways to shop: Find an Northbound 27 Store or other retailer near you. Or call 1-800-555-0100." / "Copyright © 2026 Northbound 27 Inc. All rights reserved." / "Privacy Policy" / "Terms of Use" / "Sales and Refunds" / "Legal" / "Site Map" / "United States (English)".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Hero laptops opening into an arrow | load | not observed | not recorded |
| 2 | Play controls ("Watch the film", chip / Center Stage animations) | click (not done) | not observed | not recorded |
| 3 | Lazy-load grey placeholders | scroll | not an animation | not recorded |
| 4 | Colour swatch hover | hover | no visible change | not recorded |
| 5 | Gallery slide transitions | click Next (not done) | not observed | not recorded |

## Responsive
Only desktop was checked. Collapse grids to one column under 800px; the global nav keeps the brand and Bag only.

## What Does Not Exist
Prices for Northbound 27, cookie banner, loader, working galleries, video playback, verified animations.

## Build
One `index.html`, inline CSS and JS only, generic sans stack, CSS gradient placeholders, sticky local nav, `prefers-reduced-motion` respected.

## Verify
Hero reads "Might takes flight."; "Overview" is the current local tab; "Sky Blue" swatch is selected; no price for Northbound 27; no external requests, no `<video>`.
