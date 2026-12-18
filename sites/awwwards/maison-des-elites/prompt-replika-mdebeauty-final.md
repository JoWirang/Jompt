# Rivulet Ceramics Studio — Art-Deco Luxury Skincare Store (1:1 Replica Prompt)

## Role
You are a front-end developer who builds luxury beauty stores: black and gold Art-Deco framing, ivory pages, elegant capitals and slow, composed reveals.

## Goal
Rebuild Rivulet Ceramics Studio (rivuletceramicsstudio.example), a fictional luxury skincare house, as one `index.html` with hash routes: home, The Collection, The Masion, Contact, Journal and Consultation.

## Rules
1. Copy text and prices verbatim, keeping the spelling "The Masion".
2. The Masion page shows only nav and footer, as observed.
3. Prices appear only on The Collection. No "ADD TO CART" on home.
4. No video, cookie banner or pop-up. Photos are labelled placeholders.
5. Forms and booking do not submit. Do not invent the code entries, product names on home, review bodies or article text.

---

# Replica Specification

## §1 Colour and type (visual estimates)
Black #0A0A0A, gold #C9A227, ivory #F7F3EC, white, beige #E8DCC8. Elegant Art-Deco serif capitals for headlines, light body.

## §2 Chrome
First-load loader: black, gold floral side borders, thin gold progress line, "OPENING" over a rising percentage (9%, 24%, 86–99%), small round gold down-arrow button. Skipped on reload and internal navigation.
Nav: "The Masion", "Journal", "Contact", "The Collection", "Search" | gold "RCS" monogram | "Consultation", "Account", "Cart". Cart drawer "SHOPPING BAG", "Your shopping bag is empty.". Gold "Rewards" pill bottom right.
Footer: "DISCOVER BRAND": "THE Rivulet Ceramics Studio", "CREATE ACCOUNT", "CONTACT US", "OUR CRAFT"; "SUBSCRIBE TO THE", "e-mail", "SEND"; "NEED HELP?": "TRACK MY ORDER", "FAQ", "FIND A STORE"; giant "Rivulet Ceramics Studio"; "© 2025 Rivulet Ceramics Studio. ALL RIGHTS RESERVED.", "DEVELOPED BY" / "DESIGNED BY" / "LANTERN DESIGN AGENCY", "PRIVACY POLICY", "COOKIE POLICY", "TERMS & CONDITIONS", "RETURN POLICY".

## §3 Home
Hero carousel: "UNVEILING SKIN'S HIDDEN BRILLIANCE" (lilies, gold jar) "DISCOVER"; product triptych "ENTER THE Rivulet Ceramics Studio".
"THE Rivulet Ceramics Studio CODE": six numbered floral icons in an arc.
"Beauty for Every Skin", "Every complexion. Every ritual. Skincare without boundaries.", four columns inside a black arched room.
"OUR PHILOSOPHY": "We believe performance is a discipline. Design is a responsibility and permanence is intentional."
"MISSION": "BORN BEYOND CONVENTION." / "CRAFTED TO REDEFINE EXPECTATION."
"MEET OUR PRODUCTS": two products.
"INGREDIENTS": scrolling "ÉLIXIR DU RUCHER MASK", "PERLE DES MARÉES EYE CREAM"; tiles "MANUKA HONEY 28+", "NIACINAMIDE", "KAOLIN CLAY", "PREBIOTICS", "LICORICE ROOT EXTRACT", "POTASSIUM AZELOYL DIGLYCINATE" with "Read more"; "EXPLORE OUR SIGNATURE INGREDIENTS", "BROWSE CATALOGUE".
"WHAT OUR CLIENTS SAY", "REVIEWS THAT STOLE OUR HEARTS": three, "K.R", "LAKESHIRE, CANADA".

## §4 Other pages
- Collection: "PRODUCTS", "7 results", "Availability", "Price", "Sort by: Featured": Élixir du Rucher Mask $98.00; Mask Duo $148.00; Perle des Marées Eye Cream $98.00; Eye Cream Duo $148.00; The Ritual Duo $148.00; Anti-Blemish Cleanser $29.00; RCS Custom Bundle $263.00; "ADD TO CART", "QUICK VIEW".
- Contact: "CLIENT CARE", "THE BOUTIQUE", "Calle del Alba 12, 00112 Solmar, Spain", "hello@rivuletceramicsstudio.example", "MON - FRI | 9AM - 6PM CET", "FIRST NAME", "LAST NAME", "E-MAIL", "HOW CAN WE HELP YOU?", "SEND MESSAGE".
- Journal: "STORIES & RITUALS", "ALL" / "NEWS": "The Ritual Behind Élixir du Rucher", "Why Skin Barrier Health Matters More Than Ever", "The Art of Layering: Building Your Ritual", "Inside the Rivulet Ceramics Studio: Our Commitment to Craft", "The Science of Manuka Honey 28+", "Meet the Founder: Isra's Vision".
- Consultation: "EXPERIENCE A PRIVATE CONSULTATION WITH OUR SKIN EXPERTS", "THE ART OF PERSONALIZED SKIN CARE", "RESERVE YOUR CONSULTATION", "ISRA MANSOUR — Medical esthetician/cosmetologist", "Elsa Kendrick — Cosmetologist", "30 min", "English & Spanish", "SELECT A DATE & TIME".

## §8A Motion Table
| # | Motion | Trigger | Timing |
|---|---|---|---|
| 1 | Loader percentage and gold line | first load | — |
| 2 | Hero slides change | automatic | 1000ms ease-in-out; image 500–1500ms |
| 3 | Sections fade in | scroll | — |
| 4 | Ingredient strip scrolls | automatic | — |
| 5 | Button arrow | hover | 800ms ease |
| 6 | Journal images arrive after beige | load | — |

## Responsive
Only desktop observed; stack on phones.

## Build
One `index.html`, inline CSS/JS. Reduced motion: no loader, no auto slides, static strip.

## Verify
- All six routes render; the cart drawer opens empty.
