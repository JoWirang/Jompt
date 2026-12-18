# Halcyon Co 12 — Luxury Design Marketplace (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the homepage of an online marketplace for antique and modern furniture, jewelry, fashion and art.

## Goal
Produce ONE self-contained `index.html` (inline CSS and JS, no external assets) reproducing the homepage below, with verbatim copy and exact prices.

## Rules
1. Copy text and prices verbatim. Text that was only summarised in the source notes stays summarised.
2. Generic font families only (sans-serif for UI, serif for display).
3. Product photos are CSS-drawn placeholders. The video player is a labelled static panel with controls drawn but no playback, no `<video>`.
4. The source shows a cookie banner (fixed bottom left) — build it, dismissible with "OKAY". The welcome modal appears only after a reload; do not open it on first load.
5. No external requests of any kind.

---

# Replica Specification

## §1 Identity
- Name: Halcyon Co 12 — halcyonco12.example
- Tab title: "Halcyon Co 12: Antique and Modern Furniture, Jewelry, Fashion & Art"
- Type: luxury e-commerce marketplace. Homepage has no H1.

## §2 Header
- White header: logo "Halcyon Co 12", search box "Search Halcyon Co 12" with camera and search icons, "Log In", "Sign Up", heart and bag icons.
- Nav: "NEW ARRIVALS" "FURNITURE" "LIGHTING" "ART" "JEWELRY" "WATCHES" "FASHION" "WORLD OF Halcyon Co 12" "SALE" (SALE in orange).

## §3 New Arrivals Carousel
- No hero image. H2 "See What's New" + link "All New Arrivals".
- Tiles start as empty grey squares and fill with products on scroll.

## §4 Your Daily Edit (feed)
Product cards (title, price, badges):
- "Rolund 18K Yellow Gold Day Date 36mm Watch" — $13,500 — "Free Shipping" — "Sponsored"
- Ring by "René Boisvert" — $195,500 — "Sponsored"
- "The Unknown Reflection Wall Sculpture in Natural Fibers by Saramonte Atelier" — $11,889 / item
- "Elias Everett New York (Christophe Laurin Collar), 1999" — "Price Upon Request"
- "Expertly Restored - Hans J. Wennberg ‘Papa Bear’ Cognac Leather Chair w/ Ottoman" — $28,895 / set
- "Aubertin Pierre Royal Ash 56175TR Tantalum Grey Index Dial Quartz Men’s 33mm" — $32,475 — "Free Shipping"
- "Iconic Karl Aubeck Handcrafted Eye Bottle Stopper #4538, Cork & Brass, Austria" — $430 / item
- "Henri Caradec-Bresson Seville, Spain, 1933, Henri Caradec-Bresson, Silver Gelatin Print , c. 1957" — $43,424 — "Free Shipping"
- "Cat’s Eye Moonstone Topaz Yellow Gold Ring Chatoyant Cabochon London Blue Unisex" — $4,018 — "Sale Price" "55% Off" "Free Shipping" "Sponsored"
- "Datejust Rolund Blue Roman Jubilee 31mm Ladies Stainless Steel Watch" — $17,200 — "Free Shipping" — "Sponsored"
- Every card has a "Save to favorites" heart.

## §5 Promotions
- "Curated Just for You"
- "Ends Soon: Up to 60% Off The Cyber Week Sale" — "Shop Now"
- "The Holiday Gift Collection" — "Unique Gifts Under $1,000" — "Shop the Collection"
- Video panel: play/pause, mute, fullscreen, time "0:02 / 1:02", label "VIDEO LOADING".

## §6 Discovery
- "Best of 2026" (summarised: sparkling jewelry, sculptural lighting, mid-century chairs, standout art).
- "Trending Searches" / "Shop by Category": furniture, lighting, art, jewelry, watches, fashion.

## §7 Purchase Protection
- "Halcyon Co 12 Purchase Protection" — "Shop with confidence. We’ve got you."
- "Authenticity Guaranteed" "Money Back Guarantee" "Price Matching" "Sellers We Know and Trust" "24-Hour Cancellation" "Protected Global Delivery" — "Learn More".

## §8 Footer
- Groups: CATEGORIES, TRADE, SELLERS, OUR COMPANY, CUSTOMER SUPPORT, CONNECT WITH US ("Sign up for weekly emails with new listings, sales and more!").
- "© halcyonco12.example, Inc. 2026" "User Agreement" "Privacy Policy" "Do Not Sell or Share My Personal Information" "Cookie Preferences" "Site Map"
- "Shop Halcyon Co 12: France | Germany | Italy | Spain | United States"; "Display Settings | ENGLISH (US) | US dollar"
- "This site is protected by a bot-check service and its Privacy Policy and Terms of Service apply."
- No email, address or phone.

## §9 Cookie Banner (source has one)
- Fixed bottom left, does not block scrolling. Heading "Halcyon Co 12 Privacy Settings"; short body: cookies and pixels are used per the Privacy Policy and Cookie Policy to provide, analyse and improve services and personalise experience and ads. Buttons "Manage Cookies" and "OKAY".

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Video panel (not played) | 0:02 / 1:02 shown | not recorded | Verified (static) |
| 2 | Cookie banner fixed bottom left | not recorded | not recorded | Verified (static) |
| 3 | Welcome modal after reload | not recorded | not recorded | Verified |
| 4 | Loading dots | 1.5 s infinite | not recorded | Verified |
| 5 | Colour transitions (most common) | 0.2 s | ease-in-out | Verified |
| 6 | Grey carousel tiles fill on scroll | not recorded | not recorded | Verified |

## Responsive
Desktop observed. Collapse nav to a scrolling row and the product grid to two columns on narrow screens.

## What Does Not Exist
- No hero image, no H1, no testimonials on the homepage, no contact details in the footer.
- Sub-pages (/about, /contact, /careers, 404s) are out of scope for this build.

## Build
Single `index.html`; product grid with CSS placeholders; tiles reveal via IntersectionObserver; dismissible cookie banner; prefers-reduced-motion disables transitions.

## Verify
Prices match exactly; SALE is orange; no `<video>`; no external URLs.
