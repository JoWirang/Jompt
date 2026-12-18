# Tidewater Goods Two — Italian Truffle House Online Store (1:1 Replica Prompt)

## Role
You are a front-end developer who builds refined food-house stores: cinematic dark photography, ivory pages, elegant serif headings and quiet commerce.

## Goal
Rebuild Tidewater Goods Two (tidewatergoodstwo.example), a fictional Italian truffle house trading in the fictional Gulf city of Marsa Noor, as one `index.html` with hash routes: home, collection, Whole Truffle, Our Story, Truffle Nights, Catalogue, Wholesale and Fresh Truffles.

## Rules
1. Copy text and prices verbatim; prices read "AED 85.00".
2. Photos are labelled placeholders. The Our Story hero is a still with a "Play video" button that opens nothing. No video or audio.
3. No loader, cookie banner, load pop-up or header search. No street address, email or phone in the footer.
4. Never invent dialog contents, long paragraphs or the three unrecorded products.

---

# Replica Specification

## §1 Palette and type (visual estimates)
Ivory #F7F2EA, dark brown #2B2118, pale pink #F3DDD8 (menu drawer), night #1A1512, warm grey #8A7D70, rules #D8CFC2. Elegant serif display, sans body, small capital eyebrows.

## §2 Home
Header: "menu" and "0 items in cart" top left; round "Tidewater Goods Two" logo top right.
Hero: hilltop abbey at night; "Rooted in Italian Soil. Refined for the World."; auto-advancing product card, "1 of 5"–"5 of 5", "Shop Now", "Discover": "Whole Truffle" "AED 85.00"; "Uncinato Black Winter Truffle" "Out of season"; "Bianchetto Truffle" "Out of season"; "White Truffle Paté" "AED 252.00".
"A Legacy Shaped by Soil & Season" ("Our Story").
"From Italy's Forests to Star-Worthy Plates": slider "Summer Truffle", "Tuber Aestivum Vitt.", "View More", "Previous truffle" / "Next truffle"; next is "Black Winter Truffle 'Nero Pregiato'" / "Winter Truffle".
"Discover What Sets True Quality Apart" + "Talk To Our Team".
Four images: pizza, chef, hunter with child and dog, pasta.
Accordion "Show truffle information" / "Close truffle information": "Bianchetto: Tuber borchii Vittadini / Tuber albidum Pico".
Footer over a dog-in-meadow photo with "Tidewater Goods Two Est. 1967": "Our Story", "Our Collection", "Truffle Nights", "Our Catalogue", "Talk To Our Team", "Wholesale", "Fresh Truffles Gulf", "Privacy Policy", "Terms & Conditions", "Photogram", "Network", "Videos", "© 2026. All rights reserved.". Security widget row "Verifying…" / "Stuck?".

## §3 Other pages
- Collection: "Italian truffles. Refined by craft.", "12 products shown", "All" / "Truffle Olive Oil" / "Truffle Pantry" / "Fresh Truffles", "Sort": Uncinato "STARTING FROM AED 2,133.00", White Truffle "STARTING FROM AED 6,382.00", Whole Truffle "AED 85.00", White Truffle Paté "AED 252.00", Truffle Carpaccio "AED 165.00", Truffle Paté "AED 83.00"; Bianchetto, Summer, Nero Pregiato "Out of season"; each with "Discover".
- Product: "Whole Truffle", "Tuber aestivum Vittadini", "25 Grams", "AED 85.00", "Buy Now", "Add To Cart", "Prices exclude delivery. Delivery charges are calculated at checkout based on your emirate."
- Our Story: "Celebrating the heritage, rarity, and craftsmanship behind every truffle.", "We Started with a Passion for Truffles", "Discover What Sets True Quality Apart", "Talk To Our Team".
- Truffle Nights: "Truffle Nights", "An Exclusive Truffle Dining Experience, In the Comfort of Your Home.", "Tonight, the chef comes to you.", "Your kitchen, your rules.", "VIEW THE MENUS", "MEET OUR CHEF", "BOOK A CHEF".
- Catalogue: home with a drawer: "Fresh Truffles", "Truffle Pantry", "Olive Oil", "Download Catalogue"; closing returns home.
- Wholesale: "Fresh Italian Truffles for Marsa Noor & Gulf Hospitality", "Great menus begin with carefully chosen ingredients.", "Why Chefs Choose Tidewater Goods Two", truffle and collection carousels.
- Fresh Truffles: "Fresh Italian Truffles in Marsa Noor & the Gulf" over a skyline, "WHY US", "Fresh Truffles from our collection", "VIEW ALL".

## §4 Menu drawer and contact dialog
Pale pink drawer: "Our Story", "Our Collection", "Truffle Nights", "Our Catalogue", "Talk To Our Team", social links, rotating featured product.
Dialog "Talk To Our Team": "Restaurant / hospitality", "Wholesale", "Private order", "Collaboration", "Other"; "First Name *", "Family Name *", "Phone *" ("+000"), "Email *", "Your message *", privacy checkbox, "Message Us" (disabled until complete), "Message us on Chat", "Close form".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero product card auto-advance | time | verified |
| 2 | Truffle slider slide | arrows | verified |
| 3 | Headings reveal letter by letter | load | verified |
| 4 | Sections reveal | scroll | verified |
| 5 | Drawers, dialog, accordion | click | verified |
| 6 | Images arrive after a dark tile | load | verified |

## Responsive
Only desktop observed; stack grids on phones.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no letter reveal, no auto-advance.

## Verify
- Every route renders; "Message Us" enables only when the form is complete.
