# Kopi Senja House — Fashion & Sneaker Store (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds fashion e-commerce storefronts exactly as observed, without redesigning, "fixing" or inventing anything.

## Goal
Build a 1:1 replica of the Kopi Senja House homepage (kopisenjahouse.example), a fictional Harbourtown-based premium sneaker and fashion label, during its Autumn/Winter '26 campaign "A Story in New York — The Art of Cinema". Stark white, black condensed caps, square product photos. One `index.html`, copy verbatim.

## Rules
- Copy text, prices and numbers verbatim ("4.88 ★ (214)", "€350"). Keep the footer typo "Kopi Senja House 2026 @ ALL RIGHTS RESERVED".
- Add nothing: no testimonials, editorial breaks, marquees, pop-ups, cookie banners or extra badges. Show only the 15 recorded bestseller cards — do not invent more and do not cap the grid at 12.
- No hex values or font names were published: describe colours in words, use generic condensed sans stacks. Product names are bold condensed caps (not extra-bold); the hero headline is mixed-case.
- Videos (hero) are not verified: show a labelled gradient panel with a small "video" marker. No `<video>`, `<img>`, `<audio>` or external files.
- Product cards have two images; hover shows the second angle. Do not turn them into carousels.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Kopi Senja House. Type: multi-page fashion/sneaker store; this build covers the homepage. Languages EN/NL/DE; currency EUR. Light theme only.
- Palette in words: stark white background, black text and UI, product photography carries the colour (black, navy, chocolate, taupe, antique white, maritime blue, dark green). Small badges (NEW, POPULAR, COLLAB) are the only extra UI colour.

## §2 Top bars and header
- Shipping bar: "FREE SHIPPING FROM €150 TO EU, UK, US & CANADA".
- Language bar: "Choose the language in which you want to view our website." — ENGLISH / NEDERLANDS / DEUTSCH — "CONTINUE".
- Header: logo "Kopi Senja House"; menu Men, Women, Our World, Rewards; right SEARCH, LOGIN, WISHLIST, BAG (0). Dropdowns not recorded.

## §3 Hero
Full-bleed campaign panel (video marker). H1 "A Story in New York"; subhead "The Art of Cinema, our Autumn/Winter '26 campaign."; CTA "DISCOVER NOW".

## §4 Category tiles
Eight image tiles with caps labels: NEW ARRIVALS, SWEATSHIRTS, LOAFERS, OUTERWEAR, SNEAKERS, T-SHIRTS & SHIRTS, BOOTS, CO-ORD SETS. Then two tiles: "Statement Kopi Senja House", "Signature Kopi Senja House".

## §5 BESTSELLERS
Title "BESTSELLERS". Card: two images, tag row, caps name, euro price. Cards (tag in brackets):
SQUARE LOAFER POLISHED BLACK €350 [SNEAKER COMFORT]; MONDO FLOAT NAVY €220 [Comfort+ Lightweight]; LOAFER CHESS BLACK €390 [SNEAKER COMFORT]; MONDO SUEDE CHOCOLATE €220 [Comfort+]; LOW TOP GRAIN MIX NAVY €230 [Comfort+]; SWEATSHIRT BRIDGE THE GAP VINTAGE BLACK €140 [100% Organic Cotton]; T-SHIRT BOXY BRIDGE THE GAP WHITE €85 [100% Organic Cotton]; T-SHIRT DIRECTOR ANTIQUE WHITE €75 [100% Organic Cotton]; MONDO SUEDE PERFORATED NAVY €200 [POPULAR]; HOODIE BOXY FILM STRIP VINTAGE BLACK €180 [100% Organic Cotton]; KNIT QUARTER ZIP BLACK €240; RAVELLO JACKSON'S LOAFER €390 [SNEAKER COMFORT]; GLACIER BOOT SUEDE CHOCOLATE €350 [NEW]; DERBY BOOT POLISHED BROWN €350 [NEW]; KNIT JERSEY SLAPTUNE DARK GREEN €140 [COLLAB]. CTA "SHOP BESTSELLERS".

## §6 Comfort+ and second tiles
"Comfort+" — "Discover our renewed comfort" — "DISCOVER". Products: MONDO SQUASH SUEDE WHITE €220; RIVIERA SUEDE CREAM €180; LOW TOP ORGANIC NAPPA BLACK €180. CTA "SHOP COMFORT+". Then two tiles: Clothing, Loafers.

## §7 Reviews, loyalty, brand story, collaborations, footer
- Reviews: "Customers are saying" — "4.88 ★ (214)" — "Verified". Individual reviews not recorded (no review text).
- Loyalty: "Kopi Senja House Unity" — "Our exclusive loyalty program. To reward you, in every step you take with us." — "Every 10 points is €1 off your next purchase" — "ABOUT US".
- Brand story tiles: "Hopwell® x Kopi Senja House", "Quality & Craftsmanship", "Our World", "Community, Culture & Product".
- "Some of the brands we've worked with": SEARCHLY, IVO HALLSTADT, QUICKBITE DELIVERY, SCOTT HARBOR NYC, SKYLINE AIR, HOPWELL, DAILY INK, BARCADO, SLAPTUNE, LA FAMILIA CO (as text wordmarks).
- Footer columns: "NEED ASSISTANCE?" — FAQ, SHIPPING, RETURNS & EXCHANGES, CARE & MATERIALS, CONTACT, CHAT US; "THE COMPANY" — ABOUT, RESPONSIBILITY, REWARDS, CAREERS, TERMS, PRIVACY POLICY, LEGAL NOTICE; "WITHDRAWAL" — SUBMIT WITHDRAWAL, COOKIE CONSENT; "CATEGORIES" — NEW ARRIVALS, BESTSELLERS, LOAFERS & DERBIES, SHOES, CLOTHING; "Kopi Senja House PROFESSIONAL" — SKYLINE AIR (EMPLOYEES ONLY). "FIND US ON" — Photogram, Facenet, Pinboard, X, Clipstream. Newsletter "Join Our Newsletter" with radios All/Men/Women, email field, "SEND". Payment marks: BankLink, PayLater, WalletPay, ShopWallet, CardOne, CardTwo, PhonePay, WebPay. "Kopi Senja House 2026 @ ALL RIGHTS RESERVED".

## §8A Motion Table
| # | Motion | Trigger | Duration | Status |
|---|---|---|---|---|
| 1 | Hero plays as autoplay video with scene cuts (built as a slow gradient pan) | load | not recorded | verified (contents not) |
| 2 | Product card hover reveals a "+" quick-add button; second image angle on hover | hover | fast fade, not recorded | quick-add verified, image swap claimed |
| 3 | Category tile slight zoom on hover | hover | not recorded | not verified — keep subtle or omit |
| 4 | Language bar CONTINUE dismisses the bar | click | — | built |
| 5 | Pop-ups, cookie banner, marquee | — | — | not present |

## Responsive
Product grid 4 columns desktop, 2 under 900px; category tiles 4 → 2; footer columns stack under 700px.

## What Does Not Exist
No testimonial quotes, no editorial break between BESTSELLERS and Comfort+, no marquee, no pop-up, no dark mode.

## Build
One `index.html`, inline CSS and JS: two bars, header, gradient hero with video marker, tile grids, product cards built from a data array with two gradient "angles", footer with newsletter form.

## Verify
- Exactly 15 bestseller cards and 3 Comfort+ cards with the listed prices.
- No external requests; reduced motion stops the hero pan and hover fades.
