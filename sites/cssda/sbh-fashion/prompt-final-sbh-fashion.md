# Loom & Field Systems — Boutique Fashion Staffing Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a staffing agency homepage as a faithful, self-contained static replica.

## Goal
Recreate the Loom & Field Systems homepage: fixed white header, oversized serif H1 hero, offerings, impact numbers, client wall, auto-advancing testimonial carousel (names only), newsletter, footer and the dark-blue cookie banner stuck to the bottom.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts or requests.
- Copy is verbatim where observed. Testimonial quote text was not verified: show names with a "quote text not verified" note, never invented quotes.
- No prices anywhere. No video, no iframes.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Loom & Field Systems ("LFS") — https://loomfieldsystems.example. Page title "Home - Loom & Field Systems".
- Type: boutique staffing agency for fashion and lifestyle brands (freelance, full-time and executive roles).
- Palette: white, dark blue #2e4c7e, coral #fd6464, soft blue #8099c3, deep green #243921, beige #f0ebdc / #f8f2e2, navy #1e2f4d, cookie banner #04194e.
- Type: a display serif for headings (generic serif), a clean sans for body (generic sans-serif).

## §2 Header (fixed)
- Left: "About Us", "Clients", "Our Offerings", "Job Board". Centre: logo "LFS". Right: "LFS+" and a dark "Contact" button.

## §3 Hero
- Small line: "A BOUTIQUE STAFFING AGENCY FOR FASHION AND LIFESTYLE BRANDS."
- H1 (letters animate in on load): "WE CONNECT UNRIVALED TALENT WITH UNBELIEVABLE OPPORTUNITY."
- Buttons: "Find The Talent You Need", "Find Your Opportunity".
- H2 below: "WE WORK WITH THE BEST IN THE INDUSTRY".

## §4 Our Offerings
- H2 "OUR OFFERINGS"; three cards with H3 "Freelance", "Full-Time", "Executive Search".

## §5 Our Impact in Numbers
- "40+ YEARS IN BUSINESS", "1.2K+ CANDIDATES PLACED", "35+ YEARS SERVING FASHION, BEAUTY & RETAIL", "12K+ CANDIDATES IN OUR DATABASE".

## §6 Clients
- H2 "CLIENTS"; logo wall of names: Maison Verel, Northpine, Atelier Sorrow, Kestrel & Vane, Lumen Row, Corvo Studio, Halden Goods, Ivory Tide, Petal Works, Marlowe House, Brightfold, Saffron Lane, Oakmere, Velvet Ash, Quarry Club.

## §7 Testimonials
- H2 "THEY CHOOSE LFS"; carousel advances on its own (slide 1 → 5 seen; interval not measured).
- Names: Ava Linden, Sela Marr, Cora Vance, Sofia Kerr, Lena Shore, Aria Celle, Hari Dane, Nia Soren, Jonah Ziel, Milo Hart, Remy Ash, Sunny Hale, Lin Brook. Each panel: "quote text not verified".

## §8 For Candidates and Employers / Newsletter
- H2 "FOR CANDIDATES AND EMPLOYERS"; H2 "THE TEAM" (listing only).
- H2 "JOIN OUR NEWSLETTER" — invites visitors to join for industry insight and career advice.

## §9 Footer
- Headings "LFS", "LFS+", "Explore", "Connect With Us", "Stay In The Know".
- "hello@loomfieldsystems.example", "LinkedIn", "Instagram", "Subscribe", "© 2026 Loom & Field Systems - All Rights Reserved." No street address, no phone in the footer.

## §10 Cookie banner
- Dark blue (#04194e) bar stuck to the bottom of the homepage, About and Contact; never dismissed during observation.

## §11 Sub-pages (documented)
- /about → H1 "THE ORIGINAL BOUTIQUE STAFFING AGENCY." Family agency from Harbor City, 40+ years, now in Harbor City, Eastvale, Westmere, Capitol Bay, Red Mesa and Europe.
- /contact → H1 "LET'S CHAT." H2 "Whether you're looking to hire top talent, find your next opportunity, or just say hello — we'd love to hear from you." Email hello@loomfieldsystems.example, phone +1 555-014-2200; form "First and Last Name", "Email", "Message (optional)", "Choose file", "Submit".
- /pricing, /blog, /careers show a plain CMS critical-error page with no H1.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Header fixed at top | n/a | n/a | Verified |
| 2 | Cookie banner stuck to bottom | not recorded | not recorded | Not verified |
| 3 | H1 letters animate in | not recorded | not recorded | Not verified |
| 4 | Testimonial carousel auto-advance | not recorded | not recorded | Not verified |
| 5 | General transitions | .5s | cubic-bezier(.73,.1,.36,1) | Verified |
| 6 | Scroll fade-in of headings/images | not recorded | not recorded | Observed |

## Responsive
- Desktop observed. Collapse the header links under 800px and stack the cards.

## What Does Not Exist
- No prices, no video, no iframes, no testimonial quote text, no phone or street address in the footer.

## Build
- Single `index.html` with all homepage sections, a CSS letter-in H1, a JS carousel and the fixed cookie bar.

## Verify
- Copy verbatim; carousel cycles through names; no network requests; reduced motion disables the letter animation and autoplay.
