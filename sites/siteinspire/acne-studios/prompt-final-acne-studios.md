# GridRunner Nine — Fashion House E-commerce Homepage (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the homepage of a fashion house's official online shop.

## Goal
Produce ONE self-contained `index.html` (inline CSS and JS, no external assets) reproducing the homepage below, with verbatim copy. Tab title: "GridRunner Nine - Shop the official site".

## Rules
1. Copy text verbatim. Do not invent products, prices, testimonials or captions; the source homepage shows none.
2. Generic font families only (a neutral grotesk look via sans-serif, a monospace for small labels).
3. Imagery is drawn with CSS gradients; no `<img>`, no `<video>`.
4. The source shows a centred cookie modal over a dimmed page — build it, dismissible with any of its buttons.
5. No currency token "USD" anywhere. No external requests.

---

# Replica Specification

## §1 Identity
- Name: GridRunner Nine — https://gridrunnernine.example
- Type: fashion e-commerce (official shop). One H1, visually hidden: "GridRunner Nine".

## §2 Palette and Type
- White and black, very light greys for panels, a deep blue accent and a red sale accent.
- Small uppercase-written labels (written in capitals literally), tight neutral sans.

## §3 Header
- Logo "GridRunner Nine".
- Nav: "WOMAN" "MAN" "BAGS" "SCARVES" "GIFTS" "SALE %" | "SEARCH" "HELP" "ACCOUNT" bag "00".

## §4 Hero
- Large campaign image panel; label "FW26"; H2 "SEASONAL SALE"; button "SHOP THE LOOK".

## §5 Category Rows
- H2 "NEW ARRIVALS" — category-led image tiles, no product names, years or taglines.
- H2 "SCARVES" — category-led tiles, no names or prices.
- H2 "DISCOVER MORE" — Woman, Man, Bags, Scarves, Gifts, Sale.

## §6 News
- H2 "NEWS" — four cards (captions summarised in the source): a book/curation item linked to Corinne Pemberton; a GridRunner Nine Paper item about creative women and friendship; a Tokyo store item; a New York store item.

## §7 Newsletter
- H2 "NEWSLETTER" — "Receive news about GridRunner Nine collections, GridRunner Nine Paper, events and sales."

## §8 Footer
- "CONTACT US": "Live chat" button, "Call" and "Email" links (no numbers or addresses).
- "HELP": Contact us, Order status, Register a return, FAQs, GridRunner Nine Services, Account, Find a store, Product care, Gift Cards.
- "CLIENT SERVICES": "FREE SHIPPING & RETURNS" — "Fast delivery and easy returns or exchanges on all orders"; "COLLECT IN STORE" — "Order online and pick up at your preferred GridRunner Nine store".
- "COMPANY": About, Press, Careers, Sustainability, Legal & Privacy Information.
- "SHIPPING TO US (ENGLISH)"; social IG FB TW YT PT WB; "Cookie Settings"; "© 2026 GridRunner Nine".

## §9 Cookie Modal (source has one)
- H2 "YOUR COOKIE SETTINGS" — "By clicking “Accept All Cookies”, you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts. To adjust your preferences or withdraw consent of cookies at any time, click on “Cookie Settings” below or at the bottom of any page."
- Buttons "Accept All Cookies", "Reject All", "Cookie Settings". Centred, fixed while the page scrolls behind a dim overlay.

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Cookie modal stays centred, page dimmed | not recorded | not recorded | Verified |
| 2 | blink | 1 s infinite | step-start | Verified |
| 3 | cycleDisplay | 4 s infinite | step-end / step-start | Verified |
| 4 | Most common transition (padding-bottom) | 0.15 s | ease | Verified |
No other motion observed: hero and tiles are static, no carousel or autoplay.

## Responsive
Breakpoints 768px, 992px, 1280px. Below 768px the nav collapses to a scrolling row and tiles go to two columns.

## What Does Not Exist
- No prices, testimonials, product names or footer contact details on the homepage.
- The 404 sub-pages are out of scope for this build.

## Build
Single `index.html`; CSS-drawn tiles; dismissible fixed cookie modal with dim overlay; prefers-reduced-motion disables blink animations.

## Verify
Copy verbatim; one hidden H1; no "USD"; no external URLs.
