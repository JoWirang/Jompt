# Cinder Works 46 — Sustainable Shoes & Apparel Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds e-commerce storefronts: sticky pill headers, rotating announcement bars, product carousels and region modals.

## Goal
Build a 1:1 replica of the Cinder Works 46 site (fictional, https://cinderworks46.example), an online store for comfortable, sustainable shoes and apparel during a Black Friday sale. One `index.html` holds the homepage plus hash views for the 404 page (/pricing, /about, /blog), Contact (/pages/contact-us) and Careers (/pages/careers). English copy verbatim.

## Rules
- Do not add pages, prices, statistics, testimonials or content not in this spec.
- All photos are labelled CSS panels. No `<video>` or `<img>`. Inline CSS and JS only, no external requests.
- Prices exactly as shown with "$"; never convert currency.
- Do not build an `<h1>` on views that had none (Contact, Careers).
- Colours are visual estimates: white pill header #FFFFFF, thin black announcement bar #111111, white and warm cream #FAF6F0 backgrounds, near-black text #222222. Generic sans-serif only.

---

# Replica Specification

## §1 Identity
Tab title "Cinder Works 46: Comfortable, Sustainable Shoes & Apparel". English. Online store for sustainable shoes and apparel; Black Friday Sale active.

## §2 Announcement bar
Thin black bar with left/right arrows, rotating every 5s between "Free ground shipping on orders over $100" and "Black Friday Sale Up to 70% off select styles." with links "Shop Men" and "Shop Women".

## §3 Header
Sticky white pill: left "Cinder Works 46" in a script-like wordmark; centre "BLACK FRIDAY SALE", "SHOP ALL", "MEN", "WOMEN"; right search icon and bag icon "0". Hidden "Skip to Content".

## §4 Hero
Eyebrow "SELECT STYLES UP TO 70% OFF"; H1 "Our biggest sale. Your comfiest season."; buttons "SHOP MEN" and "SHOP WOMEN"; image panel: a couple on a patterned sofa beside a decorated Christmas tree, both in light shoes.

## §5 Category tiles
"NEW ARRIVALS", "MENS", "WOMENS", "BEST SELLERS" (each with "SHOP MEN" / "SHOP WOMEN" where present).

## §6 Best Sellers carousel
"Previous Product" / "Next Product" controls; each tile has "Quick add …".
1. "WOMEN'S GROVE RUNNER NZ" — "Medium Grey" — "$100"
2. "MEN'S RUNNER NZ SLIP ON" — "Mushroom" — "$105" — "NEW"
3. "MEN'S RUNNER NZ SLIP ON" — "Anthracite" — "$105" — "NEW"
4. "MEN'S RUNNER NZ SLIP ON" — "Dark Navy" — "$105" — "NEW"
5. "MEN'S CRUISER" — "Medium Grey" — "$105"
6. "WOMEN'S CANVAS CRUISER SLIP ON" — "Warm White" — "$52.50", struck "$75" — "FINAL SALE"
7. "WOMEN'S CRUISER SLIP ON" — "Blizzard" — "$100" — "NEW"
8. "WOMEN'S RUNNER NZ SLIP ON" — "Mushroom" — "$73.50", struck "$105" — "FINAL SALE"
9. "WOMEN'S RUNNER NZ SLIP ON" — "Anthracite" — "$73.50", struck "$105" — "FINAL FEW", "FINAL SALE"
10. "WOMEN'S RUNNER NZ SLIP ON" — "Dark Navy" — "$105" — "NEW"
11. "WOMEN'S CANVAS CRUISER" — "Sea Spray" — "$75"
12. "WOMEN'S CANVAS CRUISER" — "Port" — "$75"

## §7 Terrashade and sustainability
- "Terrashade™ Collection" (H2) + "SHOP MEN" / "SHOP WOMEN"; tiles "New Arrivals" and "All-Weather" (each "SHOP MEN" / "SHOP WOMEN").
- "A SOFTER STEP FOR THE PLANET" — "Comfy in nature's favorite fabrics, and better for the planet—so you can wear your Cinder Works 46 proudly." — "SHOP SUSTAINABLE FOOTWEAR".
- "The World's Most Comfortable Shoes" — "Cinder Works 46 is committed to reducing its carbon footprint. We're carbon neutral."
- Three material columns: "SUGARCANE CANEFOAM™", "NEW ZEALAND MERINO WOOL", "TREE FIBER EUCALYPTUS" (copy truncated; short labels only).

## §8 Brand / comfort
"Comfy is the answer to every question." — "We make products that prioritize comfort—shoes, apparel, accessories, and more."; "We're in it together." (community copy, not legible in full). Third column partly hidden by the modal.

## §9 Three-card strip (home, 404, contact, careers)
- "WEAR ALL DAY COMFORT" — "Lightweight, bouncy, and wildly comfortable, Cinder Works 46 shoes make any outing feel effortless. Slip in, lace up, or slide them on and enjoy the comfy support."
- "DESIGNED FOR EVERYDAY WEAR" — "Easy-to-wear styles made for daily routines, weekend plans, travel, and everything in between."
- "MATERIALS FROM THE EARTH" — "We replace petroleum-based synthetics with natural alternatives wherever we can. Like using wool, tree fiber, and sugarcane. They're soft, breathable, and better for the planet—win, win, win."

## §10 Footer
"SUBSCRIBE TO OUR EMAILS", "Email Address", "SIGN UP". HELP: "hello@cinderworks46.example", "FAQ/Contact Us", "Returns/Exchanges". SHOP: "Men's Shoes", "Women's Shoes", "Men's Apparel", "Women's Apparel". COMPANY: "Our Story", "Our Materials", "Materials & Making", "Shoe Care", "Press", "Cinder Works 46 Responsible Disclosure Program", "California Transparency Act", "Community Offers", "Our Blog", "Patents". "FOLLOW THE FLOCK": Instagram, Pinterest, Facebook, X/Twitter, TikTok, YouTube. "Select country" (US selected). Bottom: "©CW46 Goods LLC 2026 . All Rights Reserved", "Refund policy", "Privacy policy", "Terms of service", "Shipping policy", "Do Not Sell My Personal Information", "California Transparency Act". No address, no phone.

## §11 Shipping modal
H3 "Where are we shipping to?"; buttons "United States US" and "SA SA SA"; "Purchasing from your country's website is the best way to connect your feet to the world's most comfortable shoe."; "Close" (×). Appears after ~1.4 screens of homepage scroll; on every other view it is open from the start. Dims the page and stays centred.

## §12 Other views
- 404 (/pricing, /about, /blog): H1 "Uh-Oh, Nothing To See Here!"; "The page you requested doesn’t exist. Let’s try a different direction."; "SHOP WOMEN", "SHOP MEN", "SHOP SOCKS"; three image tiles; card strip; footer.
- Contact: no H1; "Add your rich text here including headings, paragraphs, lists, bold, italic, and more."; H2 "Contact form": "Name", "Email *", "Phone number", "Comment", "Send".
- Careers: no H1; empty content; card strip and footer only.
- Floating "Shop with AI" sparkle button bottom-right (pill on other views); cart text "CART (0)", "Spend $100 more to earn free shipping!", "Your cart is empty. Start shopping!" (drawer never seen open).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing | Status |
|---|---|---|---|---|---|
| 1 | Sticky pill header | Scroll | Stays on top; dimmed under modal | top 0.3s cubic-bezier(.215,.61,.355,1) | Verified |
| 2 | Announcement rotation | Time | Swaps the two messages | every 5s | Verified |
| 3 | Shipping modal appears | Scroll | Shows after ~1.4 screens, persists | not timed | Verified |
| 4 | Modal dims page, stays centred | Scroll | Fixed overlay | not timed | Verified |
| 5 | Product images pending then decoded | Load | Placeholder then image | not timed | Verified |
| 6 | Best Sellers prev/next | Click | Not clicked | — | Not verified |
| 7 | Cart drawer | Click | Never opened | — | Not verified |
| 8 | Shop with AI | Click | Not clicked | — | Not verified |
| 9 | Country / search / menus | Click | Not clicked | — | Not verified |
| 10 | Full material copy | Load | Truncated | — | Not verified |
| 11 | Cookie banner | — | None seen | — | Absent |
| 12 | Loader | — | None | — | Absent |
| 13 | Newsletter pop-up | — | None | — | Absent |

## Responsive
Desktop observed. Build: below 768px the header nav collapses, carousel scrolls horizontally, columns stack.

## What Does Not Exist
No statistics besides prices, "Up to 70% off", "$100" threshold and "2026"; no testimonials; no loader, cookie banner or newsletter pop-up; no address or phone.

## Build
Single self-contained `index.html`, inline CSS/JS, hash routing, generic sans-serif, labelled CSS panels. `prefers-reduced-motion` stops the rotation animation and transitions.

## Verify
Announcement rotates every 5s; modal opens after ~1.4 screens on home and immediately on other views; carousel arrows scroll; no external requests.
