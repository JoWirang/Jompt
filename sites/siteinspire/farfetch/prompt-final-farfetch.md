# Vespera 72 — Luxury Fashion E-commerce Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds large fashion retail homepages exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of Vespera 72 (vespera72.example), a fictional global luxury fashion marketplace, as one `index.html` with hash views: home `#/`, the shared 404 view for `#/pricing`, `#/about`, `#/blog`, `#/contact`, and the browser-error note view for `#/careers`. English copy verbatim. Home title "Vespera 72 | The Global Destination For Modern Luxury".

## Rules
- Copy text verbatim; invent no products, prices, testimonials or text.
- No H1 on the home page or the 404 view; one H1 only on the careers note view.
- The countdown tick interval is not known — do not claim one-second ticks; show the recorded values.
- Write the footer currency as "US dollar".
- Fonts and colours were not recorded (terminal blocked); use a clean black-on-white look with generic sans-serif.
- No `<video>`, `<img>` or `<iframe>`; imagery is labelled gradient panels. No cookie banner (none observed). The first-load "Access Denied" page is not built.

---

# Replica Specification

## §1 Identity
Name "Vespera 72", global destination for modern luxury. Footer legal: "© 2025 Vespera 72 UK Limited. All rights reserved.", "Company number: 00000072".

## §2 Header
Top banner "Extra 20% off | Black Friday ends in 2d 14h 15m 49s | Shop now". Navigation: Womenswear, Menswear, Kidswear, Search, Sign in, Wishlist, Shopping bag.

## §3 Promo modal (first load)
"Ends soon: 20% off sale" / "It's your last chance to enjoy 20% off sale for Black Friday" / buttons "Dismiss" and "Shop now". It covers the middle and locks scrolling until dismissed.

## §4 Hero
H2 "ENDS SOON", H2 "THE BLACK FRIDAY SALE", link "Shop the sale". Then H2 "NEW SEASON, NEW ICONS".

## §5 Category tiles
- H2 "WOMENSWEAR", H3 "Dress codes for every occasion" — New In, Clothing, Bags, Shoes.
- H2 "MENSWEAR", H3 "Iconic pieces for your wardrobe" — New In, Clothing, Accessories, Shoes.
- H2 "KIDSWEAR", H3 "Kidswear" — Boys, Girls, Baby Boys, Baby Girls.

## §6 Newsletter
H2 "JOIN OUR NEWSLETTER" — "By subscribing you agree to our Terms & Conditions and Privacy Policy." — "Sign up".

## §7 Help and app
H2 "How can we help?" — "Call us +1 (555) 010-0072", "Send an email", "Chat with us", "Hours: Monday to Friday, 9am to 5:30pm EST". H2 "Shop on the app" — "Use the Vespera 72 app to shop on the go."

## §8 Footer
Columns "Shop", "Help", "About", "Company", "Follow us". Links: New In, Clothing, Shoes, Bags, Accessories, About Vespera 72, Vespera 72 App, Investors, Careers, About us, Vespera 72 Newsroom, five social links. "Language" English, "Currency" US dollar. Legal line from §1.

## §9 Sub-views
- 404 (`#/pricing`, `#/about`, `#/blog`, `#/contact`): no headings; "Sorry, this page doesn't exist" + button "Take me to the homepage"; header and footer; mostly blank white area.
- Careers note: browser error page — H1 "This site can’t be reached", "vespera72.example's DNS address could not be found. Diagnosing the problem.", "DNS_PROBE_STARTED", button "Reload". Not a Vespera 72 page.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Countdown 2d 14h 15m 49s → 28s | interval unknown | not recorded | verified |
| 2 | Promo modal locks scrolling | until dismissed | not recorded | verified |
| 3 | Promo modal on first load | not recorded | not recorded | verified |
| 4 | Raw HTML counts | not observed | not observed | not verified |

## Responsive
Not recorded. Tiles stack to one column under 800px; navigation wraps.

## What Does Not Exist
H1 on home, products, prices, testimonials, footer contact block, cookie banner, video, iframes.

## Build
One `index.html`, inline CSS and JS, hash routing, dismissible modal with scroll lock, static countdown text.

## Verify
- Home has banner, modal, hero, three tiles, newsletter, help, app, footer; zero H1.
- 404 view has no headings; careers view has one H1.
- No external requests.
