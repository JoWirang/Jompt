# Rivulet Ceramics Group — Soft Casual Clothing Store (1:1 Replica Prompt)

## Role
You are a front-end developer who builds friendly apparel stores: a script logo, plain bold capitals, sale pricing on every card and a chatty voice.

## Goal
Rebuild Rivulet Ceramics Group (rivuletceramicsgroup.example), a fictional casual clothing brand in the fictional city of Bayholm, as one `index.html` with hash routes: home, About Us, Contact Us, Men's New Arrivals, one product page and an "unopened page" notice.

## Rules
1. Copy text and prices verbatim; prices use "$" only, regular struck through beside the sale price.
2. The hero has two tabbed slides and never rotates by itself.
3. No loader, video, cookie banner, pop-up or contact form.
4. Women, Sale, Gift Guide, Shore Merino, Sustainability and Our Stores show "Page not opened during observation — contents not verified."
5. The teaser, search, account and bag open only a "not verified" note. Photos are labelled placeholders.

---

# Replica Specification

## §1 Colour (visual estimates)
White, charcoal #1E1E1E, grey #4A4A4A, oat #F2F0EB, red #C0392B, bright red #D43D2A, navy #1F2A44, rules #DDDDDD.

## §2 Chrome
Announcement alternates "25% Off Everything? Don't Mind if We Do." and "Free Shipping on $75+ | Free Returns". Script logo; "Men", "Women", "Sale", "Shore Merino", "✦ Gift Guide ✦"; account, search, bag. Men mega menu: "New Arrivals", "Best Sellers", "The RC Gift Guide", "The Cozy Shop", "Thanksgiving Edit", "Personalized Knits", "The Vacation Shop", "TOPS", "BOTTOMS", "LOUNGE", "ACCESSORIES", "SALE".
Newsletter on every page: "Want to hear everything first?", "Sign up for our emails. Promise not to spam you.", "Email", "SIGN ME UP", "Wanna go analog?", "Get the catalog too."
Footer: "RC STUFF": "About Us", "Our Stores", "Sustainability", "Corporate Apparel", "Jobs"; "FYI": "Useful Info", "Track Your Package", "Shipping Info", "Size Charts", "Returns & Exchanges", "Gift Cards", "Login"; "CONNECT": "Contact Us", "Catalog Unsubscribe", "Photogram", "Friendbook", "Clips"; "Privacy Policy", "Accessibility Statement", "Do Not Sell My Information", "Privacy Settings"; "Certified Good Company"; "© 2026 Rivulet Ceramics Group. All Rights Reserved."
Teaser bottom right: "New Here? Take 15% Off" with "Close teaser".

## §3 Home
Hero slide 1 (couple in knit shirts): "Everything you want, now a bit more tempting. Go on, live a little." Slide 2 (folded knits on red): "Don't mind if we do…", "25% OFF EVERYTHING", same line, "SHOP HIS", "SHOP HERS".
"THE BEST OF": "Winter Layers", "Luxe Sweaters", "All Things Comfy", "The Cozy Extras", "Fan Favorites", "All-Day Comfort", "The Heavy Hitters"; "Previous slide", "Next slide".
"The best sellers that will…probably sell out. Better be quick.", "Shop His", "Shop Hers": Tamarack Flannel Shirt $138/$104; Corinne Wool Topcoat $288/$173; Seaboard Stretch Twill Overshirt $168/$126; Fair Isle Zip Up Jacket $298/$224; Summit Sherpa Pullover $168/$126; each "25% Off | Priced as Marked".
Red banner: "Our Gift Guide is here, with picks that won't get regifted (for once).", "SHOP THE GIFT GUIDE".
"Meet Your Personal Edit" with size buttons. "The latest from @Rivulet Ceramics Group".

## §4 Pages
- About: "Take the leap…", "IT STARTED 3,000 MILES FROM BAYHOLM", "BORN & BASED IN BAYHOLM", "WE'RE OBSESSED WITH SOFTNESS", "GOOD FOR PEOPLE & THE PLANET", "READ OUR IMPACT REPORT".
- Contact: "Contact Us", "Want to Say Hey?", "Here's how to get in touch.", "Real people answering in real time.", "9am–5pm PT, Monday through Friday.", "Email Us", "hello@rivuletceramicsgroup.example", "Send us a note and we'll get back to you within 24 hours.", "Text or Call Us", "800.000.0199", "Chat With Us", "Start a chat".
- Men: "Nothing but New Styles", "All the men's holiday essentials, all in one place.", "Filters", "Sort by: Featured": Summit Sherpa Pullover $168/$126, Birch Puffer Jacket $248/$186, Gym Sock $15/$11; tiles "Holidays, the RC Way" / "SHOP GIFTS FOR HIM", "Make Shore Merino Yours" / "PERSONALIZE YOUR KNIT", "The Sweater Shop" / "RIGHT THIS WAY"; "LOADING MORE...".
- Product: "Summit Sherpa Pullover", $168/$126, "25% Off | Priced as Marked", "3 reviews", "Natural/Blue Mountain Scene", "S"–"2XL", "SELECT A SIZE", "Free Shipping On $75+ Orders. Free Returns for 365 Days.", "Details": "100% polyester", "Classic fit", "Quarter Zip", "Kangaroo pocket"; "Pairs Well With", "Shop Similar Styles".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Announcement alternates | time | verified |
| 2 | Hero slide switch | tab button | verified |
| 3 | Category tabs and carousels | click | verified |
| 4 | Mega menu | hover / click | verified |

## Responsive
Only desktop observed; stack on phones.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no smooth scrolling.

## Verify
- Picking a size turns "SELECT A SIZE" into an add button; every route renders.
