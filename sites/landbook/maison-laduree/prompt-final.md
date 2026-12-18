# Kanso Objects North — Patisserie E-Shop Home (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds refined French luxury retail sites: cream headers, an elegant serif wordmark with a script accent, full-bleed pastry photography and a deep green footer.

## Goal
Build a 1:1 replica of the Kanso Objects North home page, a fictional Paris patisserie and gift-box house founded in 1862. Tab title "Kanso Objects North Paris - Iconic Macarons, French Pastries & Gift Box". English copy verbatim (a few French words stay French). One `index.html`.

## Rules
- Copy verbatim; keep the original spelling "OUR ADRESSES AND RESTAURANTS" and "* champ obligatoire".
- The source shows a country/language dialog on first load and a newsletter pop-up that appears on its own after 2–3 scroll steps; build both, centred and fixed, dimming the page, each closable with "X".
- No product prices, no product grid, no testimonials, no statistics. The only money value is "75€".
- No loader, no cookie banner (cookie links live in the footer only).
- Photos are CSS gradient panels; no `<video>`, no `<img>`.
- Palette (measured tokens): black #1d1a17, dark #2e2c2a, cream #fefbf4, beige #fcf4e2, gold #efdfbd, ivory #faf6ec, pale green #dce7c6, pink #fbdbe2, gold-dark #78613a; footer deep green (approx. #1e3d2f). Fonts: an old-style serif, a copperplate script for "since 1862", a neo-grotesque sans; generic stacks only.
- Modal motion 0.4s cubic-bezier(.16,1.08,.38,.98); fade-in 1s same curve.

---

# Replica Specification

## §1 Identity
Wordmark "KANSO OBJECTS NORTH Paris" (serif, centred). A blue accessibility button sits fixed bottom-right.

## §2 Announcement bar and header
- Bar (cream, not sticky): "PLEASE SELECT YOUR COUNTRY USING THE COUNTRY SELECTOR IN THE TOP-LEFT CORNER." with an "X".
- Sticky header (cream): left "E-Shop", "Our stores", "Corporate", "La Kanso Objects North", "Search"; centre wordmark; right "Le Club Kanso Objects North", "WW / EN", account icon, bag "0".

## §3 Country dialog (on load)
"KANSO OBJECTS NORTH Paris" / "Select your country and language." / "SELECT YOUR DELIVERY COUNTRY" (select showing "Rest of the world"; help "Choose your country to update currency and shipping options") / "SELECT YOUR LANGUAGE" ("English"; help "Choose your language to update the content") / dark button "Submit".

## §4 Hero
Full-bleed macaron photo panel. H1 "THE ART OF GOURMET DELICACIES" with "since 1862" in small script below. Button "Shop now".

## §5 La Kanso Objects North
Label "LA Kanso Objects North"; heading "THE ART OF LUXURY à la française"; copy "Born on Rue Fictive in Paris, Kanso Objects North celebrates the elegance of taste through its exceptional macarons and pastries, symbols of its craftsmanship and art of living."; button "Discover".

## §6 Since 1862
"SINCE 1862, Kanso Objects North" — "Since 1862, Kanso Objects North has embodied indulgence within the French art of living. An iconic institution, it rises to the challenge each day of blending tradition and innovation with excellence through its creations."

## §7 Addresses and service strip
- "OUR ADRESSES AND RESTAURANTS" over a full-bleed tea-room panel, button "Discover Now".
- Four columns: "HOME DELIVERY" — "In France and Europe. Free over 75€ in Métropolitain France (see conditions)."; "COLD CHAIN" — "Orders shipped fresh the day before the delivery."; "PROTECTED PRODUCTS" — "Packaging made from recyclable materials for perfect preservation and protection."; "CUSTOMER SERVICE" — "Monday to Friday, from 9 a.m to 5 p.m by : - Mail to hello@kansoobjectsnorth.example - Form on our website".

## §8 Newsletter pop-up (after scroll)
Pale green panel: "LOOKING FOR A SWEET TREAT?" / "Step into the world of Kanso Objects North: news, gourmet creations, and the latest events in our stores." / "* champ obligatoire" / "Email address*" / consent "I agree to the Data Protection Policy and authorize the use of tracking pixels for the purpose of optimizing communications." / "Subscribe".

## §9 Footer (deep green)
Columns: "KANSO OBJECTS NORTH" — "Macarons boxes", "Elodie boxes", "Gourmet assortments", "Chocolates", "Store Experiences", "Le Club Kanso Objects North"; "MORE INFORMATION" — "Our collections", "Kanso Objects North history", "Kanso Objects North macarons", "Our Macarons in Paris", "Our Macarons in the French Riviera", "Allergens & Packagings", "Kanso Objects North Café"; "CORPORATE" — "Corporate gifts", "Supplier offer", "Personalized gifts", "Sweet and savory offer", "Events & receptions"; "HELP" — "Contact us", "FAQ", "Le Club Kanso Objects North conditions"; "JOIN OUR NEWSLETTER" (field, consent, "Subscribe"); "FOLLOW US" (three social icons). Bottom bar: "Terms & Conditions", "Legal Notice", "Data Protection Policy", "Accessibility", "Cookies Policy", "Cookie settings", centre "© Copyright Kanso Objects North Paris 2026".

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Country dialog fixed centre, dims page | load | 0.4s cubic-bezier(.16,1.08,.38,.98) | verified |
| 2 | Newsletter pop-up appears by itself | scroll (2–3 steps) | 0.4s same curve | verified |
| 3 | Sticky header | scroll | — | verified |
| 4 | Announcement bar scrolls away | scroll | — | verified |
| 5 | Fade-in | load / scroll | 1s same curve | not verified |
| 6 | Loader, cookie banner | — | — | absent |

## Responsive
Desktop observed. Breakpoints 1024px and 768px; H1 74px desktop, 40px mobile, uppercase; service strip and footer stack below 768px.

## What Does Not Exist
Product prices, product carousel, testimonials, press, statistics, loader, cookie banner, phone number, street address list.

## Build
One self-contained `index.html`, inline CSS/JS, dialogs closable, reduced-motion support.

## Verify
- Country dialog visible on load; newsletter pop-up only after scrolling.
- "75€" is the only money value; "OUR ADRESSES" spelling preserved.
- No `<video>`, `<img>` or external requests.
