# Northbound 806 — Luxury Fashion E-commerce Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds editorial luxury-fashion retail homepages: black-and-white type, large image tiles and a dense stack of curated edits.

## Goal
Build a 1:1 replica of the Northbound 806 homepage (northbound806.example), a fictional luxury fashion, beauty and lifestyle store for women. Tab title "Northbound 806 | Luxury Fashion, Beauty & Lifestyle for Women". One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`, no `<img>`, no `<iframe>`); the shared 404 template used by /pricing, /about, /blog, /contact and /careers is documented below and may be shown as a second view.

## Rules
- Copy is verbatim, including the cut sentence in the hero. Invent no products, prices, testimonials or text.
- "US$400" is a free-delivery threshold; write it exactly. There are no product prices anywhere.
- Colours and fonts were not measured (the terminal was blocked): use a white background, black text, light grey image placeholders and a serif-led editorial look with a clean sans for UI, generic stacks only.
- Exactly five `<h1>` on the homepage: "Northbound 806" (logo), "The Table Read", "Northbound 806", "Live", "TOP STORIES ON Northbound 806". Keep the four empty `<h3>` and six empty `<h6>` structure-only headings.
- The chat launcher is a labelled note panel at the bottom right, not an iframe.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Store "Northbound 806"; the root redirects to the United States / English edition.

## §2 Top Banner and Header
Banner lines: "Cyber Weekend: extra 20% off with code CYBER20. T&Cs apply"; "Orders placed between Nov 16 and Dec 18 can be returned until Jan 15."; "Enjoy Free Delivery on orders over US$400". Logo `<h1>` "Northbound 806".

## §3 Cyber Weekend Modal
Centred fixed panel that dims and covers the middle of the page, stays during scroll and after reload, never dismissed: "CYBER WEEKEND / EXTRA 20% OFF / Enter code CYBER20 at checkout / Shop now / Terms and conditions apply".

## §4 New In and Hero
`<h2>` "1,219 NEW ITEMS"; `<h2>` "New In". Hero "Dress code: scene-stealing style" — "Calder Klee Collection leads our edit of pieces you won't find anywhere else"; "New arrivals, now dropping five days a week – discover the latest launches onsite from Monday to Fri" (cut). Row of four large grey placeholders (images arrive on scroll), four empty `<h3>` plus `<h3>` "KAVELLE", "CORIN AVES", "ALORA", "CORIN AVES".

## §5 Edits
`<h2>` "The gift list" — "Give great style this holiday season". `<h2>` "The velvet hour" — "Discover our edit of sumptuous dresses defining after-dark glamour". "Winter, wrapped up" — "It's time to invest in luxe layers"; six empty `<h6>` plus brand `<h6>` "NORA HALLEN", "GABRIA HESTON", "GUEST IN REVERIE", "TOVEN", "JOHANSEN OF ELMRIDGE", "AFLORA", "&SISTER", "LUMEN", "AGORA DENIM", "VERANO HOUSE", "DALVIK", "YVES SALOR".
`<h2>` "Chic new heights" — "Corvin's over-the-knee stilettos define the season's most sought-after boots". `<h2>` "Exclusive pre-launch: Dalvik" — "Be the first to shop the new Scandi brand".

## §6 The Table Read
`<h1>` "The Table Read" — "Read the interview & shop the shoot"; one empty `<h2>`; `<h2>` "Starring the women setting screens alight in 2027". Then `<h1>` "Northbound 806".

## §7 Live
`<h1>` "Live" — "Showcasing what the world's most stylish women are buying right now"; "SHOPPERS ONLINE" counter (changes between views, e.g. 18568). Activity feed (not testimonials): SAINT LORNE — Nicola — Added to Bag — DALLAS, US; GALLO — Zeina — Added to Wish List — DUBAI, AE; SAVINE — Aleksandra — Added to Bag — GLATTBRUGG, CH; TOVEN — Manon — Added to Bag — FR; ALMIRA — Agnes — Added to Bag — HU; THE ROWAN — Elaine — Added to Bag — DALLAS, US.

## §8 Top Stories
`<h1>` "TOP STORIES ON Northbound 806": FASHION "The dress guide for every occasion"; FASHION "5 denim trends to know now"; FASHION "Most Wanted: home for the holidays"; FASHION "Trending Now: the lace update"; FASHION "The ultimate holiday gift guide"; TRAVEL "In the know: Europe's chicest ski escapes".

## §9 Footer
`<h2>` "Be the first to know" — "Sign up to receive news on the hottest new arrivals, our exclusive collections, must-know style tips" (cut). `<h4>` "GET THE Northbound 806 APP"; `<h4>` "Northbound 806 ACCEPTS". `<h2>` "NEED HELP?" — "For any enquiries please visit Northbound 806" with "Customer Care" and "Contact Us". `<h2>` "LOCATION" — "United States". `<h3>` "CUSTOMER CARE"; `<h3>` "ABOUT US". "Shop from over 500 of the world's finest luxury designer brands & be dressed for any occasion". "© 2026 Northbound 806". Links "Track an Order", "Return an Item", "Delivery", "Terms & Conditions", "Privacy Policy", "Cookie Policy". No email, address or phone.

## §10 404 Template (/pricing, /about, /blog, /contact, /careers)
Tab title "Northbound 806 | Not Found | Designer fashion for women". Same banner and nav; logo as plain text. `<h1>` "Sorry, we can't find the page you were looking for."; "Shop new arrivals, the latest trends, designer collections & more"; `<h2>` "You might like"; `<h2>` "Popular Searches": "Bags", "Shoes", "Evening Dresses", "Coats", "Boots", "Dresses", "Sunglasses", "Jewelry", "Jumpsuits", "Heels", "Swimwear", "Sneakers".

## §8A Motion Table
| No | Element | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Cyber Weekend modal stays fixed in the centre through scroll and reload | Load / scroll | Verified | not recorded |
| 2 | SHOPPERS ONLINE number changes between views | Time | Verified | interval unknown |
| 3 | Live feed entries change between views | Time | Verified | interval unknown |
| 4 | Images lazy-load from grey placeholders on scroll | Scroll | Verified | not recorded |
| 5 | Raw HTML counts | — | Not observed (terminal blocked) | — |

## Responsive
Not measured. Use a simple responsive grid that collapses to one or two columns on small screens.

## What Does Not Exist
No product prices, no testimonials, no footer contact details, no cookie banner, no video, no extra `<h1>`. No CSS values were measurable.

## Build
One `index.html`; JS ticks the SHOPPERS ONLINE number and rotates the feed, fades placeholders in on scroll, and toggles a 404 view from the footer links.

## Verify
- Five `<h1>` on the homepage view; the modal stays centred while scrolling.
- "US$400" appears exactly; no other price.
- No external requests, no `<video>`, `<img>` or `<iframe>`.
