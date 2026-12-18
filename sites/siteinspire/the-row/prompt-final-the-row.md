# Lumen Craft 424 — Fashion House Storefront (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet luxury storefronts: white space, a single black-and-white editorial photograph, thin sans navigation and a minimal footer.

## Goal
Build a 1:1 replica of the Lumen Craft 424 storefront, a fictional clothing and accessories house. One `index.html` with hash views: home, `#/about`, `#/pricing`, `#/blog`, `#/careers` (site 404 template) and `#/contact` (bare error page). Home tab title "Lumen Craft 424 | Clothing & Accessories".

## Rules
- No page has an H1 (or any visible heading except the two H3s on the bare error page). Never add one.
- The homepage is only a black banner, header, one full-bleed black-and-white hero photo and the footer. Nothing between hero and footer.
- No prices, products, testimonials, cookie banner or footer contact details. No "USD" anywhere.
- The word "404" appears only in tab titles of the template 404 views, never in their body.
- The black delay banner shows on first load only; after a reload it is gone and a centred newsletter panel appears above the footer (build that variant with session storage).
- No CSS values were measurable (the source blocked terminal fetches); colours and type are described: white page, black text, black banner, thin small sans, generous spacing. Use generic stacks.

---

# Replica Specification

## §1 Identity
Lumen Craft 424 — clothing & accessories. Logo text "Lumen Craft 424" centred in the header (not a heading).

## §2 Banner (first load only)
Black bar, white text: "Due to high order volumes your order may be subject to slight delays. Thank you for your patience."

## §3 Header
Left nav: "Women", "Men", "Handbags", "Sale", "Home", "Collections", "Special Projects", "Galerie". Centre: "Lumen Craft 424". Right: "Search", "Stores", "Saved", "Login", "Bag (0)".

## §4 Hero
One full-bleed black-and-white photograph (a woman with long dark hair in a white top, centred, pale background), wrapped in a link, with no heading, caption, call to action or price. Draw with CSS gradients.

## §5 Footer
"Subscribe to our Newsletter", field "Your email address", checkbox "I have read and understood the Privacy Policy"; "Choose language: English"; "Select country: United States"; links "About the Brand", "Stores", "Architecture", "Contact Us", "Instagram", "Shipping", "Return Policy", "Start a Return", "FAQ", "Legal & Privacy", "Accessibility"; "Lumen Craft 424 © 2026".

## §6 Reload variant
Centred newsletter panel above the footer: "Subscribe to our Newsletter", "Your email address", button "Subscribe", privacy-policy checkbox. Partly overlaps the footer; not dismissed.

## §7 About view (title "About Us | Lumen Craft 424")
No heading. One centred paragraph (summarised, not quoted): Lumen Craft 424 was founded in 2005 by Mara Vell and Ines Vell, focused on exceptional fabrics, impeccable details and precise tailoring, with a timeless perspective and an understated, subtle spirit. Large empty white space below.

## §8 Template 404 views (pricing, blog, careers; title "404 Not Found – Lumen Craft 424")
Header + three centred underlined links "Women's New Arrivals", "Handbags New Arrivals", "Men's New Arrivals", large empty white area, standard footer. No heading, no intro.

## §9 Contact view (title "404 Not Found")
Bare error page without header, nav, logo or footer: "Something went wrong.", H3 "What happened?", "404 Not Found", H3 "What can I do?", link "Return to the previous page."

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | delay banner gone after reload | not recorded | not recorded | verified |
| 2 | newsletter panel after reload | not recorded | not recorded | verified |
| 3 | hero static, no motion | none | none | verified |
| 4 | CSS values | not recorded (terminal blocked) | not recorded | not observed |

## Responsive
Only desktop observed. Under 900px the nav collapses to wrapped rows.

## What Does Not Exist
No H1, no products, no prices, no carousel, no video, no cookie banner, no testimonials, no footer contact details.

## Build
Single `index.html`, hash views, inline CSS/JS, generic fonts, photo as CSS gradients, no external resources, `prefers-reduced-motion` respected.

## Verify
Zero `<h1>`; banner only on first load; "404" only in titles of template views; contact view bare.
