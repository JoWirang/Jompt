# Vespera 10 — Menswear E-commerce Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds menswear shop home pages and their sub-pages exactly as observed, without inventing products, prices or quotes.

## Goal
Build a 1:1 replica of Vespera 10 (vespera10.example), a fictional classic menswear brand, during its Black Friday sale. One `index.html` with six hash views: home (`#/`), `#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers`. Home tab title: "Classic Men’s Clothing | Vespera 10".

## Rules
- Copy text verbatim. Prices use "$" exactly as shown; never print the token "USD".
- Invent nothing: no testimonial quote text (only names and products were recorded), no extra products, prices or paragraphs. Paragraphs recorded only as summaries are rendered as short neutral summaries.
- The home page's only H1 sits in the MIDDLE of the page ("Responsibly Built For The Long Haul."); the top headings are H2. Keep the H1 counts per view: home 1, pricing 2, about 1, blog 2, contact 1, careers 2.
- No `<video>`, `<img>` or `<iframe>`: product shots, photos and the About video are labelled gradient panels.
- No cookie banner (none exists). The "JOIN THE COMMON CLUB" pop-up does exist: it appears after the first scroll, dims the page and locks scrolling.
- Colours: white page, deep navy ink, light grey dividers, mid grey secondary text, a muted green accent. Fonts: a clean sans for UI, a slab-style mono for small labels; generic stacks only.

---

# Replica Specification

## §1 Identity
Name "Vespera 10"; site type: classic men's clothing e-commerce; footer "©2009–2026 Vespera 10®".

## §2 Promo bar and header
- Promo bar: "20% OFF YOUR 1ST PURCHASE" and "BLACK FRIDAY IS LIVE: SHOP 20% OFF SELECT STYLES".
- Header (fixed): logo "Vespera 10"; navigation "New & Featured", "Shirts & Sweaters", "Bottoms", "Outerwear", "Accessories", "Sale", "About", "Help".

## §3 Hero
"LIVE THROUGH MONDAY", H2 "BLACK FRIDAY SALE", "20% OFF SELECT STYLES, PLUS NEW GEAR IN LAST CALL.", button "SHOP THE SALE".

## §4 Sale banner
H2 "Unparalleled craftsmanship, unbeatable discounts" with a summarised paragraph: the sale as a chance to own well-made goods at a discount.

## §5 Shop by Category
H2 "Shop by Category" — tiles "Shirts", "Sweaters", "Bottoms", "Outerwear", "Denim", "Jackets & Vests", "Footwear", "Accessories" (no prices).

## §6 Responsibility (page H1)
H1 "Responsibly Built For The Long Haul." — summarised paragraph: goods made to last, with considered details and responsible materials; link "LEARN MORE ABOUT RESPONSIBILITY".

## §7 Newest Arrivals
H2 "Newest Arrivals" — "The Heavy Bag Tee" in Natural, Vintage Black, Faded Navy, Mineral, Washed Burgundy, Olive Drab, Heather Grey, Washed White, Washed Bone, Washed Black, Olive — each $68; tagline "A classic tee cut from our breathable, heavyweight slub cotton".

## §8 Timeless Staples
H2 "Timeless Staples" — "The Heavy Bag Tee in Washed Bone" $68; "The Jack in Navy Birdseye Wool" $148; "The Jack in Camel Birdseye Wool" $148; "The Jack in Charcoal Birdseye Wool" $148; "The Jack in British Khaki Birdseye Wool" $148; "The Heavy Bag Tee in Washed Black" $68; "The Heavy Bag Tee in Washed White" $68; "The Jack in Grey Birdseye Wool" $148; tagline "A versatile jacket in our wrinkle-resistant birdseye wool".

## §9 Going, Going, Gone (Last Call)
Six "The Jack" colours — Dark Forest, Navy, Charcoal, British Khaki, Camel, Grey Birdseye Wool — each $148, was $188, "Save 21%"; "LOW STOCK" on all except British Khaki.

## §10 The Fabrics Of Fall
Tiles "Twill", "Corduroy", "Denim", "Wool", "Flannel", "Organic Cotton", "Canvas", "Linen".

## §11 North By Northwest
H2 "North By Northwest" — summarised: a seasonal collection; link "Shop New Arrivals".

## §12 Latest from Dispatch
"From The Archives: The Jack Jacket" — "Dispatch • Nov 24, 2026"; "The Field Guide To Layering" — "Dispatch • Nov 17, 2026"; "From The Archives: The Chore Coat" — "Dispatch • Nov 10, 2026"; "The 2026 Holiday Gift Guide" — "Dispatch • Nov 4, 2026".

## §13 Words From The Wild
Names and products only, with a note panel "quote text not verified": Owen K. — The Heavy Bag Tee; Liam T. — The Jack; Noah R. — The Ojai Jacket; Eli M. — The Jack; Sam W. — The Heavy Bag Tee; Theo B. — The Jack; Caleb F. — The Heavy Bag Tee; Miles G. — The Jack; Ross V. — The Ojai Jacket; Dean L. — The Jack; Hugo P. — The Jack; Ivan C. — The Ojai Jacket.

## §14 Footer
- H3s: "Sign up for marketing emails to receive 20% off your first purchase.", "ABOUT", "HELP", "SUPPORT", "THE COMMON CLUB".
- Footer logo "Vespera 10"; "We’d love to engage in some good old fashioned conversation. Available 7 days, 9am–5pm Pacific"; "TEXT (555) 010-4821"; "Email Us" (no address shown); "Start a Chat"; Reddit, Instagram, Facebook, Spotify; "©2009–2026 Vespera 10®". No postal address.

## §15 Pop-up
"JOIN THE COMMON CLUB" / "Get 20% off your first order and enjoy exclusive access to releases and events." / "SIGN UP WITH EMAIL" / "Already a member? Log in." Appears after the first scroll, dims the page and locks scrolling; dismissal was not observed.

## §16 Sub-views
- `#/pricing`, `#/blog`, `#/careers` — identical 404: H1 "404 Not Found"; a rocky beach photo panel; H1 "Sorry, that page isn’t available". Nothing else. Tab title "404 Not Found | Vespera 10 - Classic Men’s Clothing".
- `#/about` — H1 "Responsibly Built For The Long Haul"; summarised intro: ten years of feedback turned into goods made right and responsibly for the long run; a still panel labelled "Embedded Video: Vespera 10 - 10 Years" [unavailable]; H2 "Products That WearinNotOut". Tab title "About Us - Our Story | Vespera 10".
- `#/contact` — large empty white area at top; H1 "Help Center" (present but not visible on screen); search field showing "Ret"; H2 "TOPICS": "General", "Orders", "Returns & Exchanges", "Shipping & Delivery", "Gift Cards", "Wholesale & Partnerships". Tab title "Help Center & Support Portal | Vespera 10".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Common Club pop-up appears, page dims, scroll locks | first scroll | verified | not recorded |
| 2 | Most common transition (filter) | hover | measured in CSS | 0.3 s ease-in-out |
| 3 | Background-colour transition | hover | measured in CSS | 0.2 s linear |
| 4 | Pulse animation | loop | measured in CSS | 2 s cubic-bezier(.4,0,.6,1) |
| 5 | Header position fixed | scroll | measured in CSS | — |

No carousel, autoplay or video motion was observed.

## Responsive
Measured breakpoints: 600 / 1000 / 1200 / 1442 px; most common radius 4px. Product rows scroll horizontally on small screens; navigation collapses below 1000px.

## What Does Not Exist
Cookie banner, testimonial quote text, postal address, visible email address, autoplaying carousels, visible video controls.

## Build
One `index.html`, inline CSS and JS, hash routing with per-view `document.title`, gradient product panels, pop-up after first scroll with scroll lock (Escape or backdrop click releases it for preview use).

## Verify
- H1 counts per view match; home H1 is mid-page.
- 11 tees in Newest Arrivals, 8 staples, 6 Last Call jackets with LOW STOCK on 5.
- 12 reviewer names with a "quote text not verified" note; no quotes.
- No external requests, no `<video>`/`<img>`/`<iframe>`, no "USD" text, no cookie banner.
