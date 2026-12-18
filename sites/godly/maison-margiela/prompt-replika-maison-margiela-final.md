# Solstice Roasters North — Luxury Fashion E-commerce Home (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, achromatic luxury fashion storefronts: full-bleed editorial plates, whispered small-caps labels and ghost text-link actions only.

## Goal
Build a 1:1 replica of the Solstice Roasters North homepage (fictional Valmarin couture house, solsticeroastersnorth.example, locale Global $/EN) as one `index.html`, with a working MENU drawer, a sign-in dialog from "Account", and the footer locale list. The child pages (Inside, About, WOMEN, MEN, product, Fragrances) are documented in the spec file and only linked from here. English copy verbatim.

## Rules
- Copy text verbatim. Keep "unconformity" on the homepage (the Inside page says "nonconformity"; both spellings are deliberate). The hero intro stays truncated: "We present a new collaboration that reinterprets both brand's signature pieces in an exchange of des…".
- Prices are a snapshot and stay exact: "Glam Slam" $2,550, "5AC" $2,690, "Split-Toe Mary-Jane" $1,290.
- 100% achromatic: near-black ink, warm off-white, a second off-white, pure white. Flat surfaces, no shadows, no borders, radius 0. Serif wordmark and editorial captions; light sans for UI; small uppercase labels with wide letter-spacing (write capitals literally). Never extra-bold.
- Actions are ghost text-links only. Do not add "Shop the collection", filled buttons, a locale search, preorder dates, testimonials, cookie banner or video.
- Photography is replaced by gradient stand-ins with descriptive captions.
- Verified motion: none on scroll (no fade, no parallax); header is fixed; the MENU drawer slides in from the left (~480 px) and washes out the page behind; product tile images change by hard cut. Durations were not recorded.

---

# Replica Specification

## §1 Identity
Solstice Roasters North, luxury e-commerce, multi-page, Global $/EN. Light theme only.

## §2 Header (fixed)
"MENU" left, serif wordmark "Solstice Roasters North", nav "SR6", "HOME", "WOMEN", "MEN", "BAGS", "GIFT GUIDE", "INSIDE Solstice Roasters North", "GIFTING FOR HER"; search, account, wishlist, bag icons. "Account" opens a sign-in dialog (email, password, "Create an account").

## §3 MENU drawer
White panel from the left: tabs "Solstice Roasters North" / "SR6", "SEARCH", "HOME", "WOMEN ›", "MEN ›", "BAGS ›", "GIFTS ›", "INSIDE Solstice Roasters North ›", "GIFTS FOR HER", "FOR HIM", "FOR THE HOME", image link "Explore the Solstice Roasters North". "X" closes it.

## §4 Hero
Full-bleed plate (grooved Classic Carry case and a 5AC bag hand-painted in white Bianchetto, as stand-in). "VALIGIA – Solstice Roasters North", "VIEW THE COLLABORATION", "We present a new collaboration that reinterprets both brand's signature pieces in an exchange of des…".

## §5 Homepage sections, in order
1. "SR6" (title only). 2. Fragrances: "The all gender fragrances of Solstice Roasters North are crafted in line with the emotional values that underpin the house's every proposal." List "Facsimile Lazy Sunday Morning eau de toilette", "Facsimile By the Fireplace eau de toilette", "Facsimile Sailing Day eau de toilette", "Facsimile Afternoon Delight eau de toilette", "Facsimile Bubble Bath eau de toilette", "Facsimile When the Rain Stops eau de toilette", "Facsimile Never-ending Summer", "Facsimile Up At Dawn Eau de Toilette"; "Scentsorium Delight in Despair Eau de Parfum 75ml", "Scentsorium Tender Defiance", "Scentsorium Blaze Of Stillness", "Scentsorium Anguish and Awe", "Scentsorium Silent Fury", "Scentsorium Fit of Folly"; note "Free standard delivery, Free returns, Contact our Client Advisors". 3. "BAGS" (title only). 4. "ICONS" (title only). 5. New-in carousel Women's/Men's with the three recorded products and prices. 6. "GIFTS" — "Our Gift Guide" — "A curation by our team for the holiday gifting season." 7. "The Spring Summer 2027 Avant Première Collection". 8. "The next Solstice Roasters North x Quiet Optic". 9. Statement "We are a Valmarin haute couture House founded on ideas of unconformity. We work as a collective." 10. "Find a boutique".

## §6 Footer
Client Care: "Client advisors are available Mon-Fri 9 a.m.-8 p.m. EST, Sat 9 a.m.-6 p.m. EST", "Call +1 555-010-0199", "Live chat", Contact us, FAQ, Terms and conditions, Privacy policy, Cookie policy, Manage cookie preferences, Accessibility. Support: FAQ, Track your order, Returns, Delivery & pick up, Find a boutique. Social: Snapgram, Clipstream, Tubeview, X, Linkwork. "Delivering to Global $/EN" + "Change location" (countries by continent: Europe, Asia, North America, Oceania, "Global [$]"). "Subscribe to our newsletter" (email + Subscribe).

## §8A Motion Table
| # | Motion | Trigger | Status | Duration/Easing |
|---|---|---|---|---|
| 1 | Fade / parallax on plates | scroll | verified absent | — |
| 2 | Header fixed while page scrolls | scroll | verified | — |
| 3 | MENU drawer slides in from the left, page behind washes out | click MENU | verified | not recorded |
| 4 | New-in carousel | click | carousel exists, controls unverified | not recorded |
| 5 | Product tile image Next (1/3 → 2/3) | click ">" | verified hard cut | instant |
| 6 | Image hover scale, link underline | hover | not verified | not recorded |
| 7 | Loader, video, dark toggle, autoplay | — | do not exist | — |

## Responsive
Only desktop recorded. Under 800px the nav collapses to MENU and sections stack.

## What Does Not Exist
Filled buttons, "Shop the collection", locale search, cookie banner, video, testimonials, dark mode.

## Build
One `index.html`, inline CSS/JS, gradient stand-ins, drawer and dialog in JS, `prefers-reduced-motion` removes the drawer slide.

## Verify
"unconformity" kept; hero intro truncated; prices exact; actions are text links; no external requests.
