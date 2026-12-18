# Terra & Clay Systems — Designer Lighting Online Shop (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds premium Italian design e-commerce sites 1:1: white space, black uppercase sans navigation, large product imagery and seasonal promo banners.

## Goal
Rebuild the Terra & Clay Systems lighting shop (terraclaysystems.example; title "Decorative Modern Lighting for Contemporary Spaces | Terra & Clay Systems") in one `index.html` with hash views: Home, Shop Products, Table Lamps, About, Stories and Customer Support. /pricing, /about, /blog, /contact, /careers redirect to the homepage (not 404).

## Rules
- Copy text verbatim; keep "$" prices and Black Friday struck-through prices exactly. Never write the currency code in letters.
- The source shows a "COOKIES" banner on first load; build it (dismissible). No promo modal, no branded loader, no video, no autoplay, marquee, counter or typing effect.
- Fonts: a geometric sans (roman / medium / heavy) for UI and a display serif for accents (generic stacks). H1 uppercase weight 800, 40px → 80px.
- Colours: white #FFFFFF, black #111111 / #000, grey #6B7280 / #666, light grey #E5E5E5 / #d9d9d9, dark grey #3d3d3d.
- Photos become CSS gradient / inline SVG lamp mockups. The chat widget, accessibility icon and bot-check badge are not built.

---

# Replica Specification

## §1 Identity
Terra & Clay Systems — designer decorative lamps, Italian design, shop in $ for the United States.

## §2 Header
"Professional Space" | logo "Terra & Clay Systems" | "Shop Products", "Black Friday", "Iconic Products", "Shop by room", "Designers", "Stories", "About us", "Trade Program" | Search, "Find Stores", "Go to My account", "0 items in your cart".

## §3 Hero
Full-width still image with "UP TO 30%", "Black Friday" and the "DISCOVER NOW" button. Hidden H1 "Terra & Clay Systems Official Shop".

## §4 Light by category
"Light by category" — "Table, floor, suspension, wall, outdoor: every design has its role to play". Carousel of 6: Table, Floor, Portable, Ceiling, Wall, Suspension; status "1 - 3 of 6"; "Next" moves to "4 - 6 of 6" and then disables; pagination "Carousel Page 1"–"Carousel Page 6".

## §5 Designer feature 1
"BY MIRELLE ASTON", "Edge of the Word", "DISCOVER NOW".

## §6 Statement
"Light is never just illumination. It's the feeling of a warm glow on a late evening".

## §7 Designer feature 2
"BY ELIAN BOREL", "Mosaic: a wall of light", "DISCOVER MORE".

## §8 Explore the home
"Explore the Terra & Clay Systems home" — "DINING ROOM", "BEDROOM", "LIVING ROOM", "Discover the selection".

## §9 A culture of light
"At Terra & Clay Systems, we create new languages of light. For over 60 years"; "Behind the design: the bright idea", "DISCOVER OUR DESIGNERS".

## §10 Families
"Terra & Clay Systems FAMILIES": Porter, Orbit Lights, Glow-Sphere, Coordinates, In Glass, Arrangements, Cloudnest, Nightwalker, "and more", "DISCOVER ALL THE FAMILIES".

## §11 Newsletter
"Join our Newsletter and stay up to date." / "Only the best inspiration, news, and content from the world of Terra & Clay Systems." / "SUBSCRIBE" (no email field listed).

## §12 Footer
Contact: Support and Contacts, Notice to customers, FAQ's, Do not sell my personal information. Service: Store Locator, Spare Parts, Shipping, Returns, Payment, Warranty, Corporate Gifting, Book an appointment. Content: Lighting Guide, Accessibility, Cookie policy, Terms & Conditions, Privacy, Compliance. "Free shipping on orders over $50", "1-2 Year Warranty", "10% off the first purchase for new registered users. Not combinable with any promotion", "United States", "Follow Terra & Clay Systems on Linkedin / Facebook / Instagram / Pinterest". No copyright, address, phone or email.

## §13 Cookie banner
"COOKIES" — "Terra & Clay Systems S.p.A. use functional, analytical, profiling and marketing cookies (and similar technologies)… in order to measure the use of, optimise and further develop our website, as well as for (personalised) advertising purposes…", buttons "Accept all", "Change settings", "Refuse unnecessary", "Cookie Policy" link, X.

## §14 Shop Products view
Title "Modern lighting design and lamps | Terra & Clay Systems"; H1 "SHOP PRODUCTS"; "Terra & Clay Systems lighting for every home. Every Terra & Clay Systems product is designed to light and adorn with discretion and elegance…"; categories Table, Floor, Pendant, Ceiling, Wall, Portable, Icons Selection, Outdoor, New arrivals, Spare Parts, Families, Gift Guide.

## §15 Table Lamps view ("37 Products")
Edge of the Word — From $550.00; Porter Unplugged — From $320.00 for $224.00, Black Friday -30%; Scout — From $1,840.00 for $1,564.00, -15%; Bonne Nuit Unplugged — From $330.00 for $231.00, -30%; Bulbetta — From $235.00 for $164.50, -30%; Calice Small — From $1,735.00 for $1,474.75, -15%; Cupball — From $400.00 for $280.00, -30%; Micio — From $830.00 for $664.00, -20%; Hookline — From $210.00 for $147.00, -30%; Mini Glow-Sphere Table — From $315.00 for $220.50, -30%; Calice — From $4,255.00 for $3,616.75, -15%; Ultrawire Table — From $4,830.00 for $4,105.50, -15%.

## §16 About view
Title "Who we are | Terra & Clay Systems"; H1 "About Terra & Clay Systems"; cards "Inside Terra & Clay Systems", "Terra & Clay Systems for Planet", "Awards", "Museum Exhibition"; "Since December 2018, Terra & Clay Systems is part of Nordline Design Group".

## §17 Stories view
H1 "STORIES"; "Mirelle Aston and the Edge of the Word", "Nocturne", "My Circuit in Six Acts".

## §18 Customer Support view
H1 "CUSTOMER SUPPORT"; "Support and resources for Terra & Clay Systems products, orders and professional projects."; buttons "Get support", "Request consultation", "Go to the Guide", "Apply now", "Explore Terra & Clay Systems worldwide", "Submit proposal"; "Proposals & Collaboration Requests" — "Submit a lighting project or send a spontaneous application." No form.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Category carousel item opacity | .3s (+.5s delay when active) | ease | verified |
| 2 | Slider button opacity / indicator transform | .3s | linear | verified |
| 3 | Section scroll reveal | not recorded | cubic-bezier(.455,.03,.515,.955) | verified |
| 4 | Page loader (grey blank screen) | .2s reveal, .2s fade-out | linear / ease-out | verified |
| 5 | Page fade on navigation | .3s | linear | verified |
| 6 | Hero strip move | 12s infinite | linear | verified |
| 7 | Cookie banner on first load | not recorded | not recorded | verified |

## Responsive
Breakpoints 768 / 1024 / 1440 / 1920px. Below 768px the header collapses to logo + icons, the carousel shows one card, grids become two columns.

## What Does Not Exist
Homepage product prices, subscription plans, branded loader, video, promo modal, autoplay, marquee, counters, typing effect, careers page.

## Build
One `index.html`, inline CSS/JS, hash routes `#/shop`, `#/table-lamps`, `#/about-us`, `#/stories`, `#/support`; `#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers` redirect home. Respect prefers-reduced-motion.

## Verify
- Carousel "Next" goes 1 - 3 → 4 - 6 of 6 and disables.
- Table Lamps shows 12 products with struck-through Black Friday prices.
- Cookie banner appears once and closes.
- No external requests, no media tags.
