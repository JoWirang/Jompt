# Nori Pantry East — Coffee Roaster Online Store (1:1 Replica Prompt)

## Role
You are a front-end developer who builds retail stores for food brands: layered promo bars, product cards with ratings, subscription blocks and a full product page.

## Goal
Rebuild Nori Pantry East Coffee Workshop, a fictional roaster in the fictional city of Fernvale (noripantryeast.example), as one `index.html` with three hash-routed views: home, "Coffee" listing and the "Coralie" product page, plus a search drawer.

## Rules
1. Copy text, prices and review counts verbatim. Prices use "$" only; never write a currency code.
2. Every photo and video is a labelled placeholder box. No video or audio element.
3. No loader, no standalone About page, no currency picker, no newsletter pop-up.
4. The cookie dialog stays bottom left on every view. A first-load promo modal appears once; its wording was never captured, so it holds only artwork and a close button.
5. Do not reproduce the template error seen on the subscription cards.
6. The countdown starts at "04 d : 20 h : 15 m : 05 s" from page load and ticks every second.
7. Only four of the 13 listed products may lack names; never invent them.

---

# Replica Specification

## §1 Identity
Online coffee store: roasted coffee, ready-to-drink, gift sets, subscriptions, membership.

## §2 Palette and type (visual estimates)
White page, charcoal announcement bar, pale blue sale bar, red hero, gold review strip, black text. Bold sans headings; all-caps labels.

## §3 Home
Dark bar "Our Gift to You: Free Shipping over $25" + "Start Shopping →". Blue bar "30% OFF SITEWIDE" + countdown.
Header: "Roasted Coffee +", "Ready to Drink +", "Gifts & Sets"; centre "Nori Pantry East COFFEE WORKSHOP"; "Coffee Quiz", "Membership", "Cafés", search, account, cart. Top left "Enable accessibility", "Accessibility Statement".
Hero (static, red): "30% Off Sitewide", "The biggest sale of the year is finally here.", "Shop now →". Strip "★★★★★ Over 14,000 five-star reviews".
"Bestsellers" + "Shop all →" (carousel, each card "Quick Add +"):
- Peppermint Mocha Tap Latte — "New", "Rated 4.7 out of 5 from 494 reviews", "$34", "Worth waiting all year for."
- Nerina — "Rated 4.7 out of 5 from 1166 reviews", "$16", "Our beloved medium roast, made for espresso", "MEDIUM ROAST"
- Triple Tap Latte — "Rated 4.3 out of 5 from 705 reviews", "$34", "Our ridiculously frothy, coffee-forward favorite"
- Coralie — "Rated 4.8 out of 5 from 1187 reviews", "$16", "Rich, bold, and beloved at our cafés for decades", "DARK ROAST"
"Build your perfect coffee lineup": "Mix any coffees you love with our Brew Bundler. The more you add, the more you save." "Spend $60 → 10% off", "Spend $80 → 15% off", "Spend $100 → 20% off", "Build Your Bundle".
"FREE US SHIPPING on all orders $50+", "WE SOURCE. WE ROAST. WE BREW.", "Coffee without compromise.", "PROUDLY ROASTED IN FERNVALE", "Established in Fernvale. Inspired by the world."
Subscriptions: "Never run out of the good stuff.", "With a subscription, you'll always be ready for your next sip.", "Free shipping on orders $35+", "10% off every order", "Set & forget it with automatic deliveries", "Shop all subscriptions →"; Dark & Medium Coffee Subscription "$16" ("Dark/Medium coffees selected monthly by our roasters"), Medium & Light Coffee Subscription "$18", Roaster's Selection Coffee Subscription "$17".
Membership: "BECOME A VIP TODAY", "YOUR ALL-ACCESS UPGRADE", "MEMBER", "$44 / YEAR", "Exclusive Pricing: 15% Off Select Products", "Free shipping on all orders", "15% Cash Back on All Orders", "Early Access to Seasonal Products", "20% Welcome Discount", "Semi-Annual Members Sale", "Add to Cart +"; "NOT QUITE READY YET?", "SUBSCRIBER", "Get your favorites on repeat", "Free shipping over $35", "10% off Every Order", "Explore Subscriptions".
"Our Cafés": "Where it all started: warm hospitality, great conversations, and the smell of freshly made coffee. Everyone's welcome at Nori Pantry East.", "Cafés near me →", barista video slot.

## §4 Coffee listing
"Coffee"; filters "Roast Level", "Grind", "Coffee Type", "Filter by"; "13 shown, 21 total". Coralie $16, Nerina $16, Larkfield $17, All Dark $17, Deep Dusk - Organic $18, Mirabel $17, Bramble Blend - Organic $18, Fernside $18, Wayfinder $18.

## §5 Product page "Coralie"
"Coralie", "$16", "12 OZ", "Rated 4.8 out of 5 stars Based on 1,187 reviews", "94% would recommend this product".
"When we say Coralie's our signature blend, we mean it. It's been on drip at our cafés—and some of America's finest restaurants—for over 30 years. Coralie is deeply roasted, comfortably chocolatey, and perfect straight up or with a splash of milk."
"Roast Level: Dark", "Tasting Notes: Baker's Chocolate, Red Wine, Spices", "Origins: A unique blend of thoughtfully sourced specialty Arabica beans showcasing Latin American coffees.", "How We Like It: Classic drip brew, plain or with milk", "Batch Roasted in Fernvale", "Café-quality coffee, made for home".
Options: 12 oz / 5 lb ($88); Whole Bean / Ground; "One-Time Purchase $16" / "Subscribe and Save 10% $14.40" ("Subscribe $14.40 was $16", "Save 10%"), "Every 2 weeks (Most Popular)". "Add to Cart - $16", "Buy it now", "Estimated Delivery 3–6 business days", "Free US Shipping For orders $50+".
"Featured Reviews" (five stars): Mira, 04 Oct 2025, "A consistent purchase"; Kira, 30 Sep 2025; Marek, 30 Sep 2025.
"Frequently Bought Together": Nerina $16; Coralie - 3oz Filter Packs $288; All Dark $17; Mirabel $17 (5 lb $95); Deep Dusk - Organic $18 (5 lb $101); Coralie K-Cup Pods $11.45 (10 Pods), $18.68 (20 Pods, "SAVE 18%").
"Bold flavors to start your day." carousel with "Previous slide" / "Next slide".

## §6 Footer, cookie dialog, search
Newsletter: "Sign up for FREE SHIPPING and breaking news about our brews!", "Enter your email", "Sign Up →".
Links: Careers, Press, Wholesale, Contact, Blog, Find in Store, Return Policy, FAQ, Website Terms & Conditions, Accessibility Statement, Privacy Policy, "Do Not Sell or Share My Personal Information", "CA Transparency in Supply Chains Act", "Supplier Code of Conduct", "Human Rights Policy", "Manage Cookies Settings"; social icons; "Copyright 2026, Nori Pantry East Coffee Workshop. All Rights Reserved.", "Roasted with love in Fernvale", giant wordmark "Nori Pantry East COFFEE WORKSHOP®".
Cookie text: "We and certain third parties may use cookies or similar technologies to collect and process data when you visit our sites. This data may relate to your use of our sites, your preferences, your device, or other information about you. We and third parties may use this information for a variety of purposes, such as enabling the sites to function, to personalize your experience when using our sites, to provide you with advertisements based on your interests, and for analytical purposes. By using this website, you agree to this collection and disclosure in accordance with our Privacy Policy"; "Manage Cookies Settings", "Reject All Cookies", "Accept All Cookies", close.
Search drawer: "What can we help you find?", "Search", "Popular Searches": Espresso, Nerina, Coralie, Decaf, Cold Brew, Subscriptions, Larkfield; "Popular Products": All Dark $17, Coralie $16, Wayfinder $18, Bestsellers Gift Box $47.
Contact and Help Centre pages are noted only, not built.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Countdown ticks | every second | verified |
| 2 | Product and café videos | in view | verified (placeholders) |
| 3 | Bestsellers, related and customer-media carousels | arrows | verified |
| 4 | Promo modal | first load only | verified |
| 5 | Hover, scroll reveals, auto rotation | — | not observed |

## Responsive
Only desktop observed; on phones the grids become one or two columns and the nav collapses.

## What Does Not Exist
Loader, About page, currency picker, hero video, newsletter pop-up.

## Build
One `index.html`, inline CSS/JS, no external requests. Reduced motion: no promo modal, instant carousel moves.

## Verify
- The three routes render; the size and purchase options update the "Add to Cart" price.
- The countdown ticks.
