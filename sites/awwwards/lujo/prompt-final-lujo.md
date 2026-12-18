# Tidewater Goods Plus — Premium Outdoor Furniture Store (1:1 Replica Prompt)

## Role
You are a front-end developer who builds slow-living furniture stores: wide white space, light oversized headings, quiet product cards and a header that gets out of the way.

## Goal
Rebuild Tidewater Goods Plus (tidewatergoodsplus.example), a fictional maker of bean bags, hammocks, sun loungers and daybeds on the fictional Kestrel Coast, as one `index.html` with hash routes: home, About, the branded 404 (pricing, blog, careers) and the unbranded contact 404.

## Rules
1. Copy text verbatim, including "Satisfaction Gaurantee" and the "$50 off" / "RECEIVE $75 OFF" mismatch.
2. Show prices with "$" only, never a currency code.
3. Truncated paragraphs stay cut off with "…". Never invent a postal address.
4. Photos are labelled placeholders; the hero is a labelled beige-to-grey gradient. No video, cookie banner or loader.
5. Newsletter fields do not submit.

---

# Replica Specification

## §1 Palette and type (visual estimates)
Cream #F5EFE6, ink #111111, gradient #D8CFC2 → #8A8578, burnt orange #C25E2E, black buttons. Large light sans headings; small uppercase nav and labels.

## §2 Chrome
Announcement "Handcrafted on the Kestrel Coast with 5-year warranty". Header: lower-case wordmark "Tidewater Goods Plus"; "Shop", "About", "Material Library"; "United States: $" dropdown, "Trade", search, wishlist, account, cart. White over the hero, black on cream; hides on scroll down and returns on scroll up.

## §3 Home
1. Hero: "Relaxation Perfect.", "Furniture designed for a more horizontal way of life.", "SHOP THE RANGE" (a faint "Relaxation" shows first).
2. Category selector: photo (woman in a white knit on an orange bean bag) with three thumbnails; "Bean Bags" (active), "Hammocks", "Sun Loungers", "Outdoor lounge chairs", "Daybeds"; "Our range of luxury bean bags brings the tried-and-tested comfort and versatility of the traditional…", "SHOP BEAN BAGS".
3. "DESIGNED TO ENDURE" / "MADE FOR LIFE": "A thoughtfully crafted range that balances comfort, considered design and enduring quality, created…"; four images "Inviting Pause", "Impeccably Crafted", "Made to Endure", "Designed to Delight".
4. Two-panel carousel "1 / 2", "2 / 2": "NEW COLLECTION / Dreamy", "The Laze daybed offers uncompromised resilience and generous proportions for resort-style lounging a…", "PRE ORDER NOW"; "SCULPTURAL COMFORT / Free-standing", "Designed for slower moments. Softly structured, considered in every detail, and crafted to endure th…", "EXPLORE HAMMOCKS & STANDS".
5. "Live Slow.": "ALL", "BEAN BAGS", "HAMMOCKS", "LOUNGERS & DAYBEDS", "SIDE TABLES": "Free-standing hammock - single", "TAJ COLLECTION", "ORSINI BY MORUM®", "$4,990"; "Bean bag - XL", "KYOTO COLLECTION", "GROUNDED BY JAMES DUNMORE®", "$885"; "Outdoor lounge chair" (NEW), "SOLACE COLLECTION", "ORSINI BY MORUM®", "$3,695".
6. Tabs "OUR STORY" ("Tidewater Goods Plus was founded on a belief in slower living and the pleasure of pause. We design furniture that invites you to slow down…", "READ MORE"), "OUR PROCESS" ("From first sketch to final stitch, each Tidewater Goods Plus piece follows a considered journey of design, testing, and refinement… to be enjoyed for years."), "OUR MATERIALS" ("We work exclusively with premium, commercial-grade materials chosen for comfort, durability, and refined style…", "EXPLORE MATERIALS").
7. "Testimonials": "HAVEN GUIDE" — "Relaxed luxury, redefined. Designed for those who appreciate understated luxury."; "TRADE OF HOME" — "A stylish family of plush, weather-resistant furnishings."; "DESIGNOAT" — "Tidewater Goods Plus's products elevate the outdoors."; "SKY CABIN" — "A testament to quality and design, seamlessly combining functionality with an aesthetic that exudes…"; "Previous slide" / "Next slide".
8. "RECENT JOURNALS": "Sisters Sanctuary — A Space for Stillness", "Earthy Tones — A Tidewater Goods Plus Colour Story", "Read article", "VIEW ALL".
9. "Stay inspired", "@tidewatergoodsplus.living", six photos.
10. Footer: "Tidewater Goods Plus NEWS AND UPDATES", "Your email*", "Subscribe" (1/2); "Compendium for Slow Living", "First Name*", "Email*", "SUBSCRIBE", "Sign up for the Compendium, an infrequent monthly newsletter with anecdotes, inspiration and the occ…" (2/2); "Customer Service" "hello@tidewatergoodsplus.example", "1800 000 2710"; "Made to Order. Delivered Promptly." "Delivered within 2-3 weeks"; "Satisfaction Gaurantee" "Return within 30 days for a full refund"; "LEARN MORE": About us, Material Library, Journals, Photogram, FAQs, Trade Registration; "SUPPORT": Shipping, Warranty, Returns, Product Care, Contact Us, Account login; "© 2026, Tidewater Goods Plus. All rights reserved. Do not sell or share my personal information.", "Privacy Policy", "Terms & Conditions", "Site by Q/B".

## §4 Newsletter flyout
Grey, fixed bottom right (~500px), after about three viewports: "Join us & receive $50 off.", "Be the first to know about new designs, exclusive releases, and inspiration for relaxed living.", "Plus, you'll receive $50 off your first purchase* — just our way of saying welcome.", "*Minimum order $500", "Email", "RECEIVE $75 OFF", "×".

## §5 About
"At Tidewater Goods Plus we believe in the pleasure of slowness. In carving out time to restore." / "At Tidewater Goods Plus we design to encourage a more horizontal life. A slower way of life." / "Where you can sit back and feel that everything — in this very moment — is perfect." / "From form and angle to texture and poise, we design for ultimate comfort." / "Selecting materials to weather the sea, sun and seasons, we meticulously craft Tidewater Goods Plus pieces to endure" / "Every detail is considered." / "All that's left is for you to ease in, and enjoy." Full-bleed hammock photo; tabs "METICULOUSLY CRAFTED" ("Every piece of Tidewater Goods Plus furniture is meticulously crafted in our Kestrel Coast workshop. From design to st…"), "MADE TO ENDURE" ("Tidewater Goods Plus is furniture you own for life. Our pieces are made to endure, with carefully selected materials…"), "DESIGNED TO DELIGHT", "CONSCIOUS CHOICES"; "MADE WITH CARE / Handcrafted on the Kestrel Coast", "All Tidewater Goods Plus pieces are proudly made on the Kestrel Coast, allowing for uncompromising quality, ethical produc…".

## §6 404 pages
Branded: "PAGE NOT FOUND", "Sorry, we couldn't find that page.", "CONTINUE SHOPPING", tiles "Bean Bags", "Sun Loungers", "Hammocks".
Unbranded (contact): white page, yellow warning triangle, "Something went wrong.", "What happened?", "404 Not Found", "What can I do?", "Return to the previous page."

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Header hides and returns | scroll | verified |
| 2 | Hero text appears after a blank beige state | load | verified |
| 3 | Newsletter flyout | ~3 viewports of scroll | verified |
| 4 | Carousel, tabs, testimonials | click | not verified |

## Responsive
Only 1919×998 observed; stack on phones.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no hero delay, no header slide.

## Verify
- The flyout appears after scrolling; /contact shows the unbranded error with no header or footer.
