# Linden Kitchen — Premium Wine & Spirits Shop Homepage (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds premium drinks e-commerce pages: white header with a floral bottle banner, dark-green accents, product grids with £ prices and an editorial "origin story" slideshow.

## Goal
Build a 1:1 replica of the Linden Kitchen homepage, a fictional UK online shop for premium wine and spirits. One `index.html` for the homepage plus hash views for the observed sub-pages: `#/about` (real), `#/blog` (real), `#/contact` (real, no H1), `#/pricing` and `#/careers` (404). English copy verbatim.

## Rules
- Copy text verbatim, including "PAGE NOT BE FOUND" [sic] and "Kumoyama Disteller's Reserve" [sic]. Prices exactly as written in £.
- Where the source copy was only summarised (About intro, blog intro, 404 apology, newsletter intro), write a short neutral paraphrase of that summary; never invent facts.
- There is NO testimonial section and the footer has NO email, phone or address.
- The contact page hours ("Open:8:00AM – Close:18:00PM", "Saturday – Sunday: Close") differ from the footer hours (9AM - 5PM / 9AM-4PM). Keep both exactly.
- Colours: white header `#ffffff`, text `#222222`, dark green `#1f4630` (cookie dialog, accents, origin story), bright green `#79a206` (focus outlines and small highlights), soft cream surfaces `#f6f4ee`. Font: a rounded geometric sans (generic stack).
- A dark-green cookie dialog ("Manage Consent") is fixed to the bottom of every page in the source and was never closed. Build it fixed at the bottom; its buttons may dismiss it for the session.
- The hero is a video background in the source (3 autoplaying muted videos in raw HTML): build it as a still CSS/SVG bottle scene — no `<video>`.
- Motion: origin-story enter 0.74s cubic-bezier(.22,.7,.18,1); landscape 1.35s cubic-bezier(.2,.78,.16,1); slideshow autorun 1500ms ease-in-out; appear 0.7s cubic-bezier(.175,.885,.32,1.275); common transitions 300ms ease-in-out. Respect `prefers-reduced-motion` (the source has 15 such rules).

---

# Replica Specification

## §1 Identity
- Name: Linden Kitchen — https://lindenkitchen.example. Tab title "Linden Kitchen | JUST A CLICK AWAY".
- Type: online shop for premium wine and spirits (UK).

## §2 Cookie dialog (fixed bottom, dark green)
"Manage Consent"; buttons "Accept", "Deny", "View preferences"; link "Cookie Policy"; close control "×". It covers about 150px at the bottom of every page.

## §3 Header
Floral / foliage banner with hanging bottles; green logo "Linden Kitchen"; search box "Search product..."; account / wishlist / cart icons (cart "0"); menu "SHOP CATEGORIES", "NEW ARRIVALS", "SHOP", "PAGES", "POSTS", "MORE"; "Free Delivery: For orders over £150". "Login / Register" is only a link. A sticky variant appears on scroll (white at 90% opacity with a shadow).

## §4 Hero
Video-background panel (built as a still); H1 "Linden Kitchen" (the logo text).

## §5 Category tiles
H3 "New Arrivals", "Rare & Limited", "Japanese Selection", "Cocktail Essentials", "Luxury Gifts".

## §6 Rare & Limited
H2 "KUMOYAMA MIZUNARA 18 YO" featuring "Kumoyama Mizunara 18 Year Old 2017 Edition" £11,999.95. Further products: "Hanaoto x Kasane Limited Edition 2026" £149.95; "The House of Sakurado Japanese Craft Spirit Gift Set 3x200ml" £39.65; "Kumoyama Disteller's Reserve" £80.49; "Hanaoto Japanese Harmony Blended" £91.00.

## §7 Origin-story slideshow (numbered "01"–"04")
01 "Nebel Gin Yellow"; 02 "Extra Aged Elegance" (label "GRAN SOLAR COLLECTION"); 03 "Octave Reserve"; 04 "Kurahana 23". Each slide has a "Discover" link and no price. Slide 02 was the one seen on screen.

## §8 Journal
H3 cards: "Chêne Clair Aubert 2017 Red Wine", "Hanaoto x Kasane Limited Edition 2026", "The Glenmarrow Red Collection 73 Year Old", "The Complete Beginner's Guide To Whisky", "The Complete Beginner's Guide to Wine", "The Complete Beginner's Guide to Cognac".

## §9 Newsletter
H3 "Become A Linden Kitchen Family Member" (summary: join the Linden Kitchen Family for offers) with an email field.

## §10 Footer
H5 "OPENING TIME" — "Mon - Fri:" "9AM - 5PM", "Sat - Sun:" "9AM-4PM"; "Delivery Partners" — "Crown Post" & "SwiftParcel"; H5 "INFORMATION", "MY ACCOUNT", "CUSTOMER SERVICE"; "Copyright © 2011 Lantern Hill Trading Limited. All Rights Reserved."

## §11 Sub-pages
- `#/pricing`, `#/careers`: H1 "404", H2 "PAGE NOT BE FOUND"; short apology (the page does not exist, was removed, renamed or is temporarily unavailable); "Search..." box; "BACK TO HOME PAGE". Tab title "Page not found – Linden Kitchen".
- `#/about`: H1 "About Us" and a second H1 "Linden Kitchen .COM"; summary welcome from Lantern Hill Trading Ltd (a premium wine and spirits shop with a curated, diverse, authentic range and sought-after new releases); a lower heading mentions the business founded in 2011 by Elan Kerrow in London. Tab title "About Us | Linden Kitchen".
- `#/blog`: H1 "Blog"; breadcrumb "Home" / "Blog"; top article "Chêne Clair Aubert 2017 Red Wine", "By Linden Kitchen", "Date November 23, 2026", "Category: Wine"; summary (a buying guide for premium bottles for special occasions, a home bar or a gift). Tab title "Blog | Linden Kitchen".
- `#/contact`: no H1; H3 "Contact Us"; H4 "Address", "Email", "Opening Time", "Hotline"; "hello@lindenkitchen.example"; "Hotline: +44 (0) 800 555 01 23"; "12 Alder Row", "AB1 2CD Easthollow", "United Kingdom"; "Open:8:00AM – Close:18:00PM", "Saturday – Sunday: Close"; a map panel with a "Linden Kitchen" pin (placeholder); form "Send Message" (name, email, subject, message). Tab title "Contact | Linden Kitchen".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero videos (3 in raw HTML, autoplay muted loop) | — | — | verified (built as a still) |
| 2 | Origin-story enter | 0.74s | cubic-bezier(.22,.7,.18,1) | verified |
| 3 | Origin-story landscape | 1.35s | cubic-bezier(.2,.78,.16,1) | verified |
| 4 | Slideshow autorun | 1500ms | ease-in-out | verified |
| 5 | Spinner | 1.8s | ease-in-out | verified |
| 6 | Appear | 0.7s | cubic-bezier(.175,.885,.32,1.275) | verified |
| 7 | Common transitions | 300ms | ease-in-out | verified |
| 8 | 1 hidden tag-manager iframe in raw HTML | — | — | verified (not built) |
| 9 | Cookie banner `position: fixed` | — | not applicable | verified |
| 10 | `prefers-reduced-motion` present (15 rules) | — | — | verified |

## Responsive
Only desktop was observed. Collapse the menu below 990px, 2-column product grid below 768px, single column below 480px.

## What Does Not Exist
Testimonials, footer contact details, prices on the origin-story slides, playing video, a loader, login wall.

## Build
One self-contained `index.html`: inline CSS and JS, hash routing for the sub-views and tab titles, fixed cookie dialog, origin-story slideshow with "01"–"04" controls, CSS bottle and label placeholders, no external requests, no `<video>`, no `<iframe>`.

## Verify
- Logo/H1 "Linden Kitchen", "Free Delivery: For orders over £150", five category tiles, exact £ prices.
- Slideshow numbered 01–04 with slide 02 "Extra Aged Elegance".
- Footer hours and contact-page hours both present and different; 404 shows "PAGE NOT BE FOUND".
