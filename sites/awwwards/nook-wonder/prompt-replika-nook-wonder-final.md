# Kopi Senja West — Furniture Theme Store Listing and Demo Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean e-commerce storefronts: warm beige furniture photography, rounded pills, big headlines and four-column product grids.

## Goal
Build a 1:1 replica of two layers observed on 27 Nov 2026 (desktop 1919x998): (A) the "Kopi Senja West Theme Store" listing page for the theme "Kopi Senja West", and (B) the live demo furniture store shown inside the listing's "Theme preview demo" frame. One `index.html` with two views: the demo store (default) and the listing page. English, verbatim copy.

## Rules
- Copy text verbatim; keep every number and price exactly. Misspellings in the original are kept: "Lightning" (category tile) and "relases" (newsletter line).
- Truncated or unverified text stays that way: "or $0 with" is cut off and must not be completed. Hero slides 1 and 3 were not seen; do not invent them.
- One self-contained `index.html`: inline CSS and JS only, no external resources, generic font stacks. No `<video>` or `<audio>` tag: the short-video carousel is labelled panels with CSS animation. All photos are CSS or inline SVG panels.
- Write currency as the "$" amounts seen. Write the currency selector as "US / US dollar" (never a three-letter code).
- The demo store's blog, About Us and Contact pages were not opened; build only skeleton pages (or links) with the demo header and footer and no invented content.
- No checkout, no cart behaviour after click, no mobile/tablet view. Respect `prefers-reduced-motion`.
- No cookie dialog was seen; build none.

---

# Replica Specification

## §1 Identity
Kopi Senja West (kopisenjawest.example). Layer A is a theme-store listing page; layer B is the demo store of a furniture shop inside a frame. The five paths /pricing, /about, /blog, /contact and /careers on the listing domain show the same custom 404 ("The page you're looking for could not be found" / "Please make sure the web address is correct, or try the home page.", with the home page as a link), followed by the black footer block "Build fast and sell more with Kopi Senja West".

## §2 Palette (visual estimates)
| Colour | Hex | Used for |
|---|---|---|
| White | #FFFFFF | Main backgrounds |
| Black | #111111 | Theme-store header and footer, main text, demo wordmark |
| Green | #008060 | "Start your free trial" button |
| Blue | #2E6BE6 | Demo announcement bar, "View demo" link |
| Orange | #E85D1F | "Sale", "-40%" badge, orange sofa and chair |
| Warm beige | #F5EFE6 | Demo background, furniture photos |
| Olive green | #6B7048 | "Curated Design" sofa |
| Grey | #888888 | Small prices, secondary text |
| Charcoal | #2A2A2A | Giant footer wordmark in the demo |
Theme-store tokens measured: #212326, #008060, #D2D5D9, #6B7177, #C43256, #004C3F.

## §3 Typography
Large bold sans-serif headlines (very large for "Check over 10,000 Inspirations" and the footer wordmark); smaller regular sans for body and navigation; small uppercase eyebrow labels ("The Design Edit", "a variable sansior Essentials"). Two families were measured on the listing (a rounded sans and a variable sans); use generic stacks.

## §4 Layer A — Theme Store listing
- **Top bar (black):** "Kopi Senja West Theme Store", "Browse Kopi Senja West", a search icon, "Log in", "Start for free". Below, a second black bar: back arrow, "Kopi Senja West" (designer), "Kopi Senja West" (theme) with the selector "Presets: Kopi Senja West", device icons Desktop/Tablet/Mobile, "Try theme", and controls "View demo" / "Close demo" / "Maximize demo".
- **Hero:** the demo frame itself (layer B).
- **Listing details, in order:** "Kopi Senja West" by "Kopi Senja West"; rating "5.0" with "3 reviews"; heading "Kopi Senja West" and a short paragraph (summary: a premium responsive theme for furniture, decor and modern-living stores, with a mega menu, sliders and sections for lookbooks, collections and brand stories); buttons "Try theme" and "View demo"; "$420" and "one-time payment"; "or $0 with" (cut off); link "See pricing"; facts row "100%" and "Yes"; preset thumbnails ("Kopi Senja West", "Luxe", "Haven", "Haven Dark", "Haven Light"); "Presets"; "Features": "Sections for every type of content, including hero banners, lookbooks, feature grids, videos, and more", "Powerful Mega Menu", "Optimized for both desktop and mobile", "SEO, Accessibility and Performance Optimised", "Full customisation in Theme Settings", "Full customisable header and footer", "Homepage sections: Hero banners, lookbooks, collections, videos, and more", "Product filtering and sorting", "Product quick view", "Product image zoom", "Wishlist", "Recent products slider", "Reviews section", "Blogs, FAQs, About and Contact pages", "Free lifetime updates", "Theme options", "Support", "FAQ", "Need help? Contact the theme designer"; image cards "Kopi Senja West Presets"; "Our other Kopi Senja West": "Atelier", "Lumen", "Lumen Dark", "Lumen Light", "Lumen Mono"; designer section "Kopi Senja West" (summary: a design-led studio building premium themes) with "Kopi Senja West Theme — Designed by Kopi Senja West".
- **Reviews:** "3 reviews", average "5.0", "100% 5 stars"; "Alessandro R." — "A refined, distinctive theme."; "Elena M." — "Elegant, functional, beautifully built."; "Jordan M." — "Luxury feel, effortless setup." (review bodies summarised, not quoted in full). Then "Theme details" / "Theme Designer" and "Pricing" — "$420", "one-time payment".
- **Footer (black):** "Build fast and sell more with Kopi Senja West", green button "Start your free trial"; columns "Top industries" (Clothing, Beauty, Jewelry and accessories, Home), "Categories" (All Kopi Senja West, Free Kopi Senja West), "Support" (Kopi Senja West Help Center, API Documentation, Kopi Senja West Community, Blogs), "Kopi Senja West" (About, Partners, Legal, Service status); bottom links "Terms of Service", "Privacy Policy", "Your Privacy Choices", "Sitemap"; language selector "English".

## §5 Layer B — Demo store homepage
1. **Announcement bar (blue):** "Free Shipping on Orders Over $100".
2. **Header:** hamburger, wordmark "Kopi Senja West", centre search pill "What can we help you find?", currency selector "US / US dollar" with a US flag, account and cart icons (cart "0"). Main nav: "New Arrivals", "Living Room", "Bedroom", "Dining & Kitchen", "Lighting", "Decor", "Storage", "Blog", "Sale" (orange).
3. **Hero carousel** (slide counter "2/3"): full-width living-room photo; visible slide "Urban Sophistication", "Timeless pieces for elevated living", buttons "Shop New Arrivals" and "Explore Collections", and "Free Returns / Secure Payments / Free Shipping" with icons. Slides 1 and 3 are not recorded.
4. **"Shop by Department":** round tiles "Sofa", "Chair", "Table", "Bed", "Storage", "Lightning", "Decor", "Lamps".
5. **"Curated Design for Modern Living":** a large olive sofa photo with "Shop Storage"; right tiles "Organic Textures" / "Shop Tables" (stone texture) and "Ambient Art" / "Shop Light" (two lamps).
6. **"The Design Edit":** tabs "Best Sellers", "New In", "Trending"; "View All"; four product cards visible at once: "Maddison 3-Seater Sofa $900.00", "Marilyn Armchair $420.00", "Nube Table Lamp $280.00", "Tiffany Floor Lamp $350.00", with badges "New", "Sale", "-40%", "NEW" and an "Add to Cart" button on hover.
7. **Sale banner:** "Sale", "Up to 40% off sitewide", "Save big on over 100 items in our Winter Sale", button "Shop Now", live countdown "65:21:48:01" with labels Days/Hours/Minutes/Seconds (later seen as "65:21:48:02" and "65:19:12:01"): a JS countdown ticking from the shown value, with no end date claimed.
8. **"a variable sansior Essentials":** tile "Shop by Room" with "Living Room", "Bedroom", "Dining", "Office"; product carousel: "Aura Round Dining Table $700.00", "Ella 2-Seater Sofa $480.00", "Luna Ceiling Light $340.00", "Aria Floor Lamp $290.00", "Dune Coffee Table $390.00", "Palm Table Lamp $260.00", "Solana Dining Table $520.00", "Cloud Coffee Table $380.00", "Terra Console Table $490.00", "Woven Pendant Light $310.00", "Aria Chair $280.00", "Luna Table Lamp $330.00", "Maddison 3-Seater Sofa $900.00", "Marilyn Armchair $420.00", "Nube Table Lamp $280.00", "Tiffany Floor Lamp $350.00", "Moda Side Table $200.00", "Nova Pendant Light $320.00", "Onyx Lounge Chair $450.00", "Alba Bed Frame $350.00", "Vela Rug $230.00", "Zara Dining Chair $290.00"; "View All".
9. **"Pumpkin Sofa" feature:** big orange-brown sofa photo, "Pumpkin Sofa", "Crafted for quiet luxury", "4.9", "1,200+ Reviews", "$900.00", "Add to Cart", "Discover More", colour swatches and thumbnails; summary copy about a sculptural, plush sofa in premium fabric. Three feature cards below: "Sculptural Comfort", "Premium Materials", "Timeless Design" (headings only).
10. **"ClipTok Inspiration":** a carousel of short-video tiles (labelled panels): "Shop the look", "The best pieces of furniture for autumn", "Inspiration for your living room", "10% Off Sitewide with code: NOOK10", "Find your favorites in the shop", "Living room inspiration for 2026", "The ultimate living room tour", "The best furniture for small spaces"; each tile has a muted/sound toggle and a view count from "21K", "14K", "18K", "12K", "9.2K", "15K", "11K", "8.4K", "19K", "16K", "13K", "10K", "7.8K", "22K", "17K". The centre tile shows moving imagery (CSS animation).
11. **"Shop the room":** a room photo with numbered hotspots "1" to "5"; a "Featured Product" panel: "Pumpkin Sofa", "Premium comfort and sculptural elegance", "$900.00", "Add to Cart", "Previous / Next Product" (the panel also names "Maddison 3-Seater Sofa").
12. **City collections:** "Discover city-inspired collections, designed for modern living." Tiles "Berlin", "Paris", "London", "Tokyo", "New York", "Oslo", "Milano", "Vienna", "Copenhagen", "Barcelona", "Amsterdam", "Stockholm" with sub-labels such as "Sculptural Comfort", "Parisian Elegance", "Scandinavian Calm".
13. **"Check over 10,000 Inspirations":** a very large black headline on white, an orange chair photo at bottom right, links "Home", "New Arrivals", "Bestsellers", "Shop The Look", "Shop All", "View All"; a large photo of a woman on a sofa in a living room.
14. **"Metropolitan Icons":** "Where modern design meets everyday living." The same twelve city tiles; "View All".
15. **"Find your fit":** "Shop by Size" ("Small Spaces", "Medium Rooms", "Large Spaces"); "Shop by Style" ("Modern", "Scandinavian", "Minimalist", "Industrial"); "Shop by Material" ("Wood", "Metal", "Fabric", "Leather"); "Shop by Colour" ("White", "Black", "Grey", "Brown"); "View All".
16. **"Atelier":** "Our Atelier", "Crafted for modern living", "Shop New Arrivals", "Explore Collections"; summary copy on the studio's design and craft philosophy; tiles "Sofas", "Chairs", "Tables", "Beds", "Storage", "Decor".
17. **Testimonials:** "What our customers say", "4.9" and "1,200+ Reviews"; "Our customers love us" — "Over 3,900 happy customers and counting"; summarised quotes from "Emily R.", "James L.", "Sofia M.", "Daniel K.", "Anna P." (5 stars each); button "Write a Review".
18. **"Pure Detail":** "Solid Form", "Soft Light", "Quiet Craft" (three large photos: chair, lamp, table); "Shop New Arrivals", "Explore Collections".
19. **Benefit strip:** "Free Shipping — Orders over $100 receive complimentary shipping."; "Free Returns — 30-day returns on all orders."; "Secure Payments — 100% secure checkout."; "White-Glove Delivery — Orders over $200 receive free white-glove delivery."; "24/7 Support — Our team is here to help."; "10,000+ Designs — Over 10,000 products to choose from."; "4.8/5 Rating — Based on 3,900+ reviews."
20. **Footer:** pale grey-beige, giant charcoal wordmark "Kopi Senja West"; "Sign up to our Newsletter" and "Be the first to know the least relases, news, collaborations, exclusives and offers!"; field "Email", button "Subscribe", checkbox "I want to sign up for the Newsletter."; columns "Shop" (New Arrivals, Best Sellers, Living Room, Bedroom, Dining, Lighting, Decor, Sale), "Popular category" (Sofas, Chairs, Tables, Beds, Decor, Storage, Tables, Modern Luxury), "Service" (About Us, Theme feature, FAQ, Contact), "Information" (Shipping, Returns, Return and Refunds, Legal Area); currency selector "US / US dollar"; social icons Facebook, X, Instagram, YouTube; payment icons Vanta Card, Mastery Card, Amerigo Express, PayPond, Diner's Circle, Discern Pay; "Back to top".

## §6 Components and interaction
No loader. The hero carousel shows "2/3" and is static for the short time observed. Product carousels have previous/next arrows (not operated). The sale countdown ticks. The video carousel has muted/sound toggles and view counts. Sections appear while scrolling (no type or duration measured). No parallax, autoplay hero video or animated loader.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Sale countdown | Load | Ticks (65:21:48:01 -> 65:21:48:02) | not recorded | Verified |
| 2 | Hero carousel slide 2/3 | Load | "Urban Sophistication" with previous/next arrows | not recorded | Verified |
| 3 | "The Design Edit" carousel | Load | Arrows; 4 cards visible | not recorded | Verified |
| 4 | "a variable sansior Essentials" carousel | Load | Arrows; 22 products | not recorded | Verified |
| 5 | Short-video carousel | Load | Centre tile has moving imagery, mute toggle, view count (panels in the replica) | not recorded | Verified |
| 6 | "Shop the room" previous/next | Load | Changes the featured product | not recorded | Verified |
| 7 | Hero slides 1 and 3 | Load | Not recorded | not recorded | Unverified |
| 8 | Tabs "Best Sellers" / "New In" / "Trending" | Click | Not operated | not recorded | Unverified |
| 9 | Scroll animations | Scroll | Sections appear; type and duration not measured | not recorded | Unverified |
| 10 | Loader | Load | None | n/a | Does not exist |
| 11 | Autoplay video with sound | Load | None confirmed | n/a | Does not exist |
Listing CSS values (not demo values): slideshow 30s linear infinite; pulse 2s; shimmer 1.5s linear infinite; fade-in slide 1s ease-out; spin 1s linear infinite; general transitions 150ms / 300ms cubic-bezier(0.4,0,0.2,1).

## §7 Responsive
Only desktop was observed (breakpoints in the listing CSS near 46.9em, 67.5em, 90em, 100em). Stack grids to one or two columns on narrow screens.

## What Does Not Exist
A loader; autoplay video with sound; hero slides 1 and 3; the words after "or $0 with"; a working checkout or cart; content for the demo's blog, About Us and Contact pages; a cookie dialog; a mobile or tablet design.

## Build
One `index.html` with two views (demo store, theme listing), inline CSS and JS, ticking countdown, carousels with arrows, tabs, hotspots with a featured-product panel, labelled photo panels.

## Verify
- Prices read exactly as listed ($200.00 to $900.00); the theme costs "$420" one-time payment.
- Countdown starts at "65:21:48:01".
- "Lightning" and "relases" keep their spelling; "or $0 with" stays cut off.
