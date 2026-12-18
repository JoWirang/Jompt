# Bramble Labs 711 — Menswear E-commerce Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds premium American menswear storefronts: white pages, condensed uppercase navigation, deep-green photographic hero, product cards with plain prices.

## Goal
Build a 1:1 replica of the Bramble Labs 711 homepage (bramblelabs711.example), a fictional New York sportswear label, as one self-contained `index.html`. Tab title "Bramble Labs 711 | Modern American Sportswear". English copy verbatim.

## Rules
- Copy text verbatim. Prices are written with "$" exactly; never write the currency code token.
- Exactly one H1 ("Bramble Labs 711"); no H2; the four Black Friday picks are H3s.
- A "GET BLACK FRIDAY ACCESS" pop-up appears after a short delay on load and locks scroll on the source; in the build it appears after a short delay and has a close control so the page stays usable.
- A cookie banner is present on every page (text below).
- Photography is described only; build it as CSS gradient panels (dark green hero with a coated model, category strips: sweater, striped shirt, belted trousers, man in blazer).
- No testimonials, no email/address/phone in the footer, no video, no iframe. Colours and fonts were not measurable (terminal blocked): use white, near-black, deep green and a condensed sans stack.

---

# Replica Specification

## §1 Identity
Bramble Labs 711 — modern American sportswear, New York. Black Friday campaign state.

## §2 Top bar and header
Top bar "Visit one of our stores", "Enable Accessibility". Logo "Bramble Labs 711 NEW YORK". Nav "NEW", "BLACK FRIDAY", "TOPS", "BOTTOMS", "OUTERWEAR", "SUITING", "FOOTWEAR", "ACCESSORIES", "SALE"; Search, Account, Cart; region selector shown as "US dollar".

## §3 Hero
Dark green image panel; H1 "Bramble Labs 711"; "THE BIGGEST EVENT OF THE YEAR", "30% OFF*", "with code BLACKFRIDAY", "*Exclusions apply. In stores and online."; buttons "SHOP 30% OFF" and "SHOP SALE". Below: top edges of four category images.

## §4 Black Friday picks
Label "OUR BLACK FRIDAY PICKS"; "A curated edit of rich textures, considered layers, and giftable styles — for you or them."; "SHOP ALL BLACK FRIDAY". Category links "30% OFF SWEATERS", "30% OFF SHIRTS", "30% OFF PANTS", "30% OFF OUTERWEAR". Products (H3 + price + "30% off with code BLACKFRIDAY"): "Chamois Cape Shirt" $198; "Donegal Fleece Quarter-Zip" $368; "Italian Suede Dylan Jacket" $998; "Italian Herringbone Wool Field Shirt" $428.

## §5 Editorial links
"Bramble Labs 711 2026 Gift Guide", "Shop Cashmere", "BL X GLENMOOR: TIME & CRAFT", "THE OUTERWEAR GUIDE", "FIND YOUR STORE", "ABOUT Bramble Labs 711" — plain labels, not headings.

## §6 Pop-up
"GET BLACK FRIDAY ACCESS", "Sign up to receive the latest updates on special events, new arrivals, exclusive collabs and more.", field "Enter Email Address", button "JOIN THE LIST", small print (privacy policy, terms of service, "Contact us", "* see terms and conditions"); right panel "THE BIGGEST EVENT OF THE YEAR 30% OFF* with code BLACKFRIDAY".

## §7 Cookie banner
"We use cookies and other third-party technologies to enhance your experience, personalize content and ads, and analyze your Platform use. By using our Platforms, you agree to the use of these technologies, agree to our Terms of Service, and acknowledge our Privacy Notice. Manage Your Privacy Choices." Button "OK"; links "Terms of Service", "Privacy Notice", "Your Privacy Choices".

## §8 Footer
"JOIN OUR MAILING LIST", field "Enter your email", button "Sign Up". Links "About Us", "The Gazette", "The Mills", "Store Locations", "Customer Service", "FAQs", "Shipping Policy", "Return Policy", "Gift Cards", "Size Guides", "Privacy Policy", "Terms of Service", "Contact", "Join Our Team", "Press Inquiries", "Chat". Social "Instagram", "Facebook", "TikTok", "YouTube", "Pinterest". "© 2026 Bramble Labs 711. All Rights Reserved."

## §8A Motion Table
| No | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Pop-up appears and locks scroll | short delay, not measured | not recorded | verified |
| 2 | Cookie banner on every page | presence only | not recorded | verified |
| 3 | Any other motion | none observed | not recorded | verified |
| 4 | CSS timing values | not recorded (terminal blocked) | not recorded | not observed |

## Responsive
Only desktop observed. Under 800px: nav collapses, products in two columns, pop-up full width.

## What Does Not Exist
No testimonials, no H2, no footer contact details, no video, no 404 page, no pricing table.

## Build
One `index.html`, inline CSS/JS, gradient panels for imagery, generic font stacks, reduced-motion respected.

## Verify
One H1; four products with exact prices; pop-up and cookie banner present and dismissible; no external URLs.
