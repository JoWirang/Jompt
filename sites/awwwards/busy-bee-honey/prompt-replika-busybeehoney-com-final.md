# Loom & Field — Traceable Raw Honey Store (1:1 Replica Prompt)

## Role
You are a front-end developer who builds warm packaged-food storefronts: giant rounded serif headings, product grids, coloured review cards and small playful motion.

## Goal
Replicate the home and Products pages of Loom & Field, a fictional raw honey brand. One `index.html` with two views. English copy verbatim.

## Rules
- Copy text exactly, keeping "(2O PACKETS)" with the letter O and the year 2025.
- No prices anywhere. No cart, cookie banner, newsletter or visible modal.
- "Learn more", the review link, "FIND STORE", footer links and nav items other than "PRODUCTS" do nothing.
- Photographs are labelled image placeholders. Generic fonts; no external requests.

---

# Replica Specification

## §1 Palette
Dark brown (#473022) hero and header, cream (#FEF9F1) type on brown, bright yellow loader and footer, light blue accents, terracotta red accents.

## §2 Loader
Full yellow screen on every load: "GATHERING NECTAR... 100%" and "GET READY FOR REAL HONEST HONEY™." with a faint bee.

## §3 Header and hero
Left "TRACE YOUR HONEY", "PRODUCTS", "ABOUT US"; centre an arched cream badge "Loom & Field BEE"; right "KITCHEN", "WHERE TO BUY". Hidden "Skip to content" link. Hero: bear-shaped honey bottle (light blue cap and label, red text) and a giant cream "KNOW YOUR HONEY".

## §4 Journey and family
"TRACE ITS SWEET JOURNEY TO YOU", "Loom & Field BEE RAW HONEY", "Made in the USA": yellow left panel with a turning round badge "MADE IN THE USA" overlapping the heading, photo of bees on honeycomb at right. Then the line "FROM OUR FAMILY TO YOURS" alone.

## §5 Products
"OUR VERY BEST SELLERS", each a bottle with "Learn more": "12 OZ RAW USA HONEY", "16 OZ RAW USA HONEY", "9 OZ RAW USA HONEY TO GO (2O PACKETS)", "24 OZ RAW USA HONEY", "32 OZ RAW DAKOTA CLOVER HONEY", "12 OZ RAW USA CREAMED HONEY".
"LOCAL HONEY" / "MADE BY HONEY BEES NEAR YOU": "12 OZ RAW NORTHEAST HONEY", "12 OZ RAW NEW YORK HONEY", "12 OZ RAW SOUTHEAST HONEY", "12 OZ RAW GREAT LAKES HONEY", "12 OZ RAW MIDWEST HONEY", "12 OZ RAW NORTHWEST HONEY", "12 OZ RAW CALIFORNIA HONEY".

## §6 Reviews
"REAL HONEST REVIEWS", link "VIEW ALL REVIEWS ON RIVERMART", four cards (brown, light blue, terracotta, yellow) each "5 star rating":
- "Not all honey is created equal. This brand is smooth and delicious." — "MEL, RIVERMART CUSTOMER"
- "LOVE THIS STUFF. SUSTAINABLE AND TRACKABLE." — "MONTY, RIVERMART CUSTOMER"
- "TASTY AND TRACEABLE. THE ONLY ITEM I'VE EVER FELT IMPRESSED ENOUGH TO LEAVE A REVIEW FOR." — "SEAN, VALUBARN CUSTOMER"
- "THE FLAVOR IS SWEET WITH A DELIGHTFULLY FLORAL SCENT." — "T, VALUBARN CUSTOMER"

## §7 Store finder and footer
Light blue panel: "AVAILABLE AT RIVERMART, GROVERS & VALUBARN", "TRULY TRACEABLE HONEY NEAR YOU", "FIND STORE". Yellow footer: giant "Loom & Field"; "Trace your honey", "Products", "LIVE HIVE", "About Us", "Kitchen", "Where to buy", "FAQ", "Contact us"; "Privacy Policy", "Terms & Conditions", "California Transparency in Supply Chains Act", "photo feed", "video channel"; "Hollow Creek Honey, LLC. © 2025 all rights reserved".

## §8 Products view
Tab title "Products". Top hero: a bee photo with "TRACE ITS SWEET JOURNEY TO YOU" / "Loom & Field BEE RAW HONEY", then the same best sellers, local honey, reviews, store finder and footer.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Yellow loader, then hero | load | verified |
| 2 | Small bee follows the cursor | mouse move | verified |
| 3 | Headings fade and rise in | scroll | verified |
| 4 | Product cards fade and rise in | scroll | verified |

No durations were recorded for these rows. With `prefers-reduced-motion`, skip the loader, the cursor bee and reveals.

## Responsive
Only desktop was checked. On phones the nav wraps and grids drop to two columns.

## What Does Not Exist
Prices, cart, checkout, cookie banner, visible popup.

## Build
One `index.html`, IntersectionObserver reveals, hash view for Products.

## Verify
- Six best sellers and seven regional jars, none priced.
- No external requests.
