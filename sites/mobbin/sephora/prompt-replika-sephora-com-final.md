# Rivulet Ceramics Plus — Online Beauty Store (1:1 Replica Prompt)

## Role
You are a senior e-commerce front-end developer who rebuilds large retail home pages exactly as observed: dense product rails, mega navigation, bold section titles and a dark multi-column footer.

## Goal
Build a 1:1 replica of the Rivulet Ceramics Plus online beauty store (fictional retailer). One `index.html` with two views: the store home page and the "Makeup" category page (hash route `#makeup`, reached from the "Makeup" category link). English copy verbatim. Build only from this specification.

## Rules
- Copy text verbatim, including repeated section titles ("Chosen For You" / "Chosen For You") exactly as observed, the duplicated product card "The Plainist" / "Glycolic Acid 7% Exfoliating Toner" / "$13.00", and both spellings "Lanuva" and "LANUVA".
- Prices and percentages exactly as given. Sale prices and the "30% OFF" labels are red.
- Colours and fonts in words only: white page, black tall uppercase wordmark, black titles and body text, red for sale labels, pale grey skeleton blocks where images load, colourful product photography (drawn as gradient placeholders), dark footer with white text. Bold headings, plain body text, plain dark price text. Generic font stacks only.
- The header stays at the top while scrolling.
- Hovering "Sale & Offers" opens a large white mega-menu below the header; it appears with no slide or fade. Hovering "Makeup" shows no captured change.
- On the Makeup page a "Back to Top" button appears after scrolling down.
- The product count on the Makeup page is partly cut off in the source: show "1,000+ products" and do not complete it.
- Do NOT build the country-notice modal, the "Sign In" modal, the chat buttons or a cookie banner (the site has none).
- No timed motion was measured; build none beyond instant show/hide. Honour `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Rivulet Ceramics Plus (Rivulet Ceramics Plus USA, Inc.). URL: https://rivuletceramicsplus.example. Type: online beauty store, home page plus Makeup category page. Language: English.
- Observed 28 Nov 2026, desktop, two loads, full scroll, two hovers, Makeup page opened and scrolled.

## §2 Promo banner (two lines)
"Free shipping with $50 purchase in the Rivulet Ceramics Plus app*" / "Details" and "FREE standard shipping on $35+ for Beauty Circle members" / "Use code FREESHIP" / "Details".

## §3 Header (sticky)
Wordmark "Rivulet Ceramics Plus"; search field "Search" with placeholder "Search by product or brand"; links "Stores & Services", "Community", "Sale & Offers", "Sign In", "Beauty Circle", "Basket".
Category row: "Makeup", "Skincare", "Hair", "Fragrance", "Tools & Brushes", "Bath & Body", "Mini Size", "Beauty Under $20", "Gifts & Gift Cards", "Sale & Offers".
Mega-menu on hover of "Sale & Offers": "Cyber Week Deals", "All Sale", "Makeup", "Skincare", "Hair Care", "Fragrance", "Bath & Body", "Mini Size", "Beauty Offers", plus a red promo tile.

## §4 Hero (three panels side by side)
1. "CYBER WEEK", "30% OFF!*", "The Biggest Sale of the Season", "Get 30% off thousands of products", "Plus, get a FREE gift with $75 purchase", "Shop Now".
2. "The Fragrance Event", "Shop Now".
3. "The Skincare Event", "Shop Now".

## §5 Shop by Category
"Shop by Category": "Makeup", "Skincare", "Hair", "Fragrance", "Tools & Brushes", "Bath & Body", "Mini Size", "Beauty Under $20".

## §6 Chosen For You and Deals for You
"Chosen For You" / "Chosen For You" / "See All". "Deals for You" / "Deals for You" / "See All" with five red "30% OFF*" labels.
Product cards (brand / name / price):
- "The Plainist" / "Glycolic Acid 7% Exfoliating Toner" / "$13.00"
- "Rare Bloom by Sela Grove" / "Soft Press Liquid Blush" / "$25.00"
- "Dovar" / "Lip Glow Oil" / "$40.00"
- "Lanuva" / "Lip Sleeping Mask" / "$24.00"
- "The Plainist" / "Glycolic Acid 7% Exfoliating Toner" / "$13.00"
- "OLEHARTVIG" / "Citrus Bright Eye Crème" / "$42.00"
- "Sol de Marino" / "Coastal Glow Body Cream" / "$48.00"
- "La Roche-Velay" / "Cicarest Balm B5" / "$19.99"
- "LANUVA" / "Lip Sleeping Mask" / "$24.00"
- "Glow Formula" / "Melon Glow Dew Drops" / "$35.00"

## §7 Rails
- "Need It Now?" / "Need It Now?"
- "Save on Your Favorite Brands" / "Save on Your Favorite Brands" / "See All"
- "Just Dropped" / "Just Dropped" / "See All"
- "Beauty Circle" / "Beauty Circle" / "Join Now"
- "Rewards Market" / "Rewards Market" / "See All"
- "Beauty Circle Rewards" with tiers "100 pts", "250 pts", "500 pts", "750 pts", "1,000 pts"
- "Featured Categories" / "Featured Categories" / "See All": "Makeup", "Skincare", "Hair", "Fragrance", "Tools & Brushes", "Bath & Body", "Mini Size"
- "Brands We Love" / "Brands We Love" / "See All" with tiles "DOVAR", "CHAVELLE", "LUMENCE", "CLINEVE", "ESTELLE LORNE", "KESTREL'S", "NARO", "MAEK", "URBAN DUSK", "TWO TONED", "TAMSHA", "FENWICK BEAUTY"
- "Shop by Category" repeats near the end.

## §8 App block
"The Rivulet Ceramics Plus App" / "The Rivulet Ceramics Plus App", "Download the App", "Shop on the go", "Scan the QR code to download the app", badges "App Shelf" and "Play Market", and a drawn QR placeholder.

## §9 Footer (dark, multi-column)
- Column 1: "Find a Store", "Book a Reservation", "Chat with Us", "Customer Service".
- Column "About Rivulet Ceramics Plus": "About Us", "Careers", "Press", "Investor Relations", "Rivulet Ceramics Plus at Kellan's", "Rivulet Ceramics Plus Canada", "Rivulet Ceramics Plus Mexico", "Rivulet Ceramics Plus Brazil", "Rivulet Ceramics Plus Europe", "Rivulet Ceramics Plus Middle East", "Rivulet Ceramics Plus Asia", "Rivulet Ceramics Plus Australia", "Rivulet Ceramics Plus New Zealand".
- Column "Help": "Help Center", "Contact Us", "Shipping & Delivery", "Returns & Exchanges", "Order Status", "Gift Cards".
- Column "Legal": "Terms of Use", "Privacy Policy", "Accessibility", "CA Privacy Rights", "Do Not Sell or Share My Personal Information", "Cookie Settings".
- Bottom line: "© 2026 Rivulet Ceramics Plus USA, Inc. All rights reserved." followed by "Privacy Policy", "Terms of Use", "Accessibility", "CA Privacy Rights", "Do Not Sell or Share My Personal Information", "Cookie Settings".

## §10 Makeup category view
Same header and footer. "Makeup" / "Makeup", "1,000+ products" (cut off). "Shop Makeup" and "Shop by Category": "Makeup", "Face", "Lip", "Eye", "Cheek", "Nail", "Makeup Sets", "Makeup Palettes", "Makeup Remover". "Sort by" with "Featured", "Top Rated", "Newest", "Price Low to High", "Price High to Low". "Filters": "Brand", "Price", "Rating", "Formulation", "Finish", "Benefit", "Skin Type", "Coverage", "Color", "Size", "Concerns". Product grid with skeleton image blocks. "Back to Top" button after scrolling.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | "Sale & Offers" mega-menu opens under the header | hover | unverified, no slide or fade seen | not recorded |
| 2 | "Makeup" header hover | hover | no visible change | not recorded |
| 3 | Header stays at the top | scroll | unverified | not recorded |
| 4 | "Back to Top" appears on the Makeup page | scroll | unverified, instant | not recorded |
| 5 | Pale grey skeletons before images load | load | loading state, not motion | not recorded |
| 6 | Country notice and Sign In modals over a dimmed page | first load | not built | not recorded |

Zero animations verified.

## Responsive
Desktop only checked. Other sizes not verified; product rails wrap and the hero stacks under 768 px.

## What Does Not Exist
Country-notice modal ("Looks like you are trying to access rivuletceramicsplus.example (USA & Canada) from another country. This site does not ship to your country."), Sign In modal, "Smart Beauty Chat" / "Customer Service Chat" buttons, cookie banner, real product images. None of these are built.

## Build
One `index.html`, inline CSS and JS, hash routing (`#makeup`), gradient placeholders for photography, no external resources, generic font stacks.

## Verify
- Ten product cards with exact prices, five "30% OFF*" labels, twelve brand tiles.
- "Sale & Offers" hover opens the mega-menu; Makeup view shows sort, filters and "Back to Top".
