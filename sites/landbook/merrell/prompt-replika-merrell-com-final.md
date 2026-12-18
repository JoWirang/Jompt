# Loom & Field Works — Outdoor Footwear E-commerce Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold outdoor-retail homepages: white pages, black bars, heavy sans type, big outdoor photography and orange sale accents.

## Goal
Build a 1:1 replica of the Loom & Field Works homepage (a fictional outdoor footwear and apparel store, https://loomfieldworks.example) during its "Black Loom & Field Works" sale, plus the Blog view "The Outside Report", in one `index.html`. English copy verbatim.

## Rules
- Copy text verbatim; all-caps text is written in capitals in the HTML (no text-transform).
- Keep numbers exactly: "$39.99", "$100+", "1.31.2027", "(555) 010-3124", "3 Colors", "9 Colors", "7 Colors", "12 Colors", "© 2026 Loom & Field Works All rights reserved".
- The countdown is live: compute a target 2 days 16 hours 11 minutes 6 seconds after load and tick every second in the format "02 days 16 h 11 m 06 s"; never hardcode the values as static text.
- The truncated collection sentence stays cut: "Backed by 40 years of trail innovation, the Ridgeway remains the world’s #1 hiking boot. Its trusted tra…". Colour counts are not paired with products.
- Photos are labelled CSS-gradient placeholders; no `<video>`, no `<audio>`.
- Colours: white page and header, black top bar (#191919), black bold wordmark, orange accent #dc4405 for the sale nav link, countdown label and ring (ring stroke #ff803b), white text over outdoor photos.
- Type: plain bold sans throughout (`"Helvetica Neue", Arial, sans-serif`), condensed heavy sans for the hero "Up to / 50% off" (`"Arial Narrow", Impact, sans-serif`). Base sizes 12/14/16px.
- Carousel, collection tabs and gift tabs are inert. Do not build the floating "ASK AI - AI Assistant Beta" button or the "Feedback" edge tab. No cookie banner.

---

# Replica Specification

## §1 Identity
Loom & Field Works — hiking, trail running, winter boots, barefoot. English. Desktop observed. No login or age gate.

## §2 Promo bar (rotating)
Black bar with "Previous slide" / "Next slide": "Black Loom & Field Works — Up to 50% off hundreds of favorites" → "Doorbusters starting at $39.99 🎁" → "Get free express shipping on $100+ orders 📦" → "Enjoy extended returns through 1.31.2027".

## §3 Header
Utility links "HELP", "Locate a Store", "Guest User", "Wishlist", "Offers" (badge "7"), "View Cart". Wordmark "Loom & Field Works". Main nav "Men", "Women", "Kids", "Collections", "Explore", "Black Loom & Field Works" (orange; hover shows an orange underline). Search box "Search for products".

## §4 Countdown + category tiles
"Black Loom & Field Works deals end in" + live countdown inside an orange ring. Tiles: "Hiking", "Waterproof", "Winter Boots", "Winter Gifts", "Cozy Favorites", "Slip-Ons", "Winter Layers".

## §5 Hero
Two tilted outdoor photos, white ribbon graphic, huge "Up to" / "BLACK Loom & Field Works" / "50% off". "Black Loom & Field Works: up to 50% off" — "Save big on outdoor favorites." — links "MEN", "WOMEN", "KIDS" — "Shop the Black Loom & Field Works Sale: up to 50% off".

## §6 Shop Holiday Gifts
"Shop gifts by recipient": "Men", "Women", "Kids". "Shop gifts by price": "Under $50", "$50–$100", "$100–$150", "$150+".

## §7 Featured Collections
Tabs "Ridgeway 3", "Ridgeway Swift 2", "Winter Boots", "Loafhill", "Winter Slip-Ons", "Barefoot"; panel with the truncated sentence above.

## §8 Cozy Season Gifts
Tabs "For Hikers", "For Winter Adventurers", "For Around Town", "For Everyday"; products "Ridgeway 3", "Frostpack", "Passway", "Reprise Ice 5".

## §9 Banners
"Doorbusters" / "50% off winter & more" / "SHOP NOW". "Reliable Warmth & Protection" / "Top styles built to keep possibilities in play through all of winter’s whims." / "EXPLORE WINTER BOOTS". "All Bundled Up" / "Explore our coziest winter layers, crafted to bring warmth every day of the season." / "SHOP WINTER LAYERS".

## §10 Feature blocks
"Frostpack 3 Thermo Mid Waterproof" / "For the one who doesn’t wait for better weather." / "SHOP NOW". "Tern 4 Thermo Lace Waterproof" / "For the one who keeps going all season long." / "EXPLORE NOW".

## §11 Gift the what if
"01 Cozy Gifts" — "SHOP COZY GIFTS"; "02 Outdoor Gifts" — "SHOP OUTDOOR GIFTS"; "03 Bestselling Gifts" — "SHOP BESTSELLING GIFTS".

## §12 Most Loved carousel
"Loom & Field Works's Most Loved" with Previous/Next: "Thicket Moc Ice+", "Reprise Ice 5", "Ridgeway 3 Mid Waterproof", "Ridgeway Swift 2 DryShield®", "Ridgeway 3", "Thicket Moc", "Thermo Snow Grip Mid Waterproof"; colour counts "3 Colors", "9 Colors", "7 Colors", "12 Colors".

## §13 Footer
Newsletter "Join the trail" / "Get 15% off your full-price order on loomfieldworks.example." / field "Email Address" / "This site is protected by AntiBot and the Provider" "Privacy Policy" and "Terms of Service" "apply." / "Loom & Field Works Privacy Policy" / social Snapgram, Facebuk, ClipTok, Vidtube. MY ACCOUNT: Order Status, Shopping Cart, Account, Sign Out. CUSTOMER SERVICE: Begin Chat, (555) 010-3124, Contact Us, Shipping, Returns & Exchanges, Limited Warranty, Warranty Claims, FAQ. POPULAR LINKS: Men's Hiking, Women's Hiking, Trail Running, Casual, Clothing, Kids, Barefoot Shoes, Ridgeway 3. RESOURCES: Shoe Finder, Technologies, Find A Store, Blog (opens the Blog view), Newsroom, Sales & Discounts, Gift Cards, Email Preferences, Careers. Legal: Site Map, Accessibility Policy, Privacy Policy, Do Not Sell or Share My Personal Information, Terms of Use, CA Supply Chains Act, "© 2026 Loom & Field Works All rights reserved"; giant wordmark at the very bottom.

## §14 Blog view
Title "Outsider Report - Outdoor Stories, Tips & Guides | Loom & Field Works". "The Outside Report" / "Stories, trail wisdom, and the gear that powers life outside." Categories TRAIL RUNNING, TECH, HIKING, STYLE, EVERYDAY. Articles: "The World’s Most Extreme Product Test: Ridgeway 3"; "Carl Bramley Completes His 28-year, 30,000-mile Walk Home"; "Loom & Field Works Trail Running FAQs" — "Answering your frequently asked questions about hitting the trail for your first run."; "How to Choose the Best Trail-Running Shoes for Your Next Run"; "50K Trail-Running Training Pla…" (truncated); "Loom & Field Works Trail Running Shoes: Which Style Is Right for You?"; "Trail Running Diaries: The Summit Tower Run-Up with Cory Walden"; "Loom & Field Works Cold Weather Gift Guide" — "The best gifts for the outdoor lover on your list"; "Barefoot Breakdown" — "Get down with our feel-it-all footwear."; "Passway Returns" — "Some shoes deserve another run."; "Buyers Guide: Mid vs. Low Hiking Shoes" — "Choosing the right support"; "The Loom & Field Works Peakrunner® World Series Races Kicks Off"; "Sandals Lookbook" — "SS26 Sandal Collection: Your Everyday Escape."; "Trail vs Road Running: How They Differ and Why Runners Can Benefit from Both" — "Running doesn’t have to stay in one lane."; "DryShield® in Footwear: What It Is and Why It Matters" — "Learn more about waterproofing technology and why we use it."

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Promo bar rotates through 4 messages | auto | verified | not recorded |
| 2 | Countdown ticks | auto | verified | 1s per tick; seconds digit roll 0.22s ease-out, dot pulse 0.6s ease-out |
| 3 | Orange countdown ring | auto | unobserved | — |
| 4 | Sale nav link orange underline | hover | unobserved (build as instant) | — |
| 5 | "Men" hover | hover | unobserved (no change) | — |
| 6 | Most Loved slide | Previous/Next | unobserved (inert) | — |
| 7 | Scroll reveal | scroll | unobserved | — |
| 8 | Hero motion | — | unobserved (static) | — |

## Responsive
Only desktop observed. Breakpoints 768px and 1024px; stack grids under 768px.

## What Does Not Exist
Cookie banner, page loader, login/age gate, hero autoplay video, marquee, other counters, email popup.

## Build
One `index.html`, inline CSS and JS, rotating promo bar, live countdown, home and blog views, reduced-motion support (rotation stops), no external requests.

## Verify
Countdown changes every second; promo bar cycles four messages; truncated sentences stay truncated; Blog link opens the Blog view.
