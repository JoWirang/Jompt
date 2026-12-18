# Hearth & Mill Collective — 100% Natural Perfume Shop (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, editorial fashion and beauty storefronts with full-bleed photography, serif wordmarks and uppercase sans labels.

## Goal
Build a 1:1 replica of the Hearth & Mill Collective home page (fictional, https://hearthmillcollective.example): an online shop for 100% natural, petrochemical-free perfume. One `index.html` holds the home page, a shared branded 404 view (used for /pricing, /about, /blog, /careers) and a plain unbranded 404 view (/contact). English copy verbatim.

## Rules
- Copy text verbatim; the footer newsletter sentence stays truncated ("…and a welcome").
- Colours (visual estimates): white #FFFFFF page, black #111111 text, a dim black backdrop at about 55% behind the welcome pop-up.
- Type in words: large serif wordmark in the header; small uppercase sans for navigation, headings and links. Generic font stacks only.
- Photos, bottles and gift boxes are labelled CSS placeholders. No `<video>`, no external resources.
- Corners are square everywhere. No prices, no statistics, no loader.
- The welcome pop-up opens on load, dims the page and blocks scrolling. The cookie banner stays fixed at the bottom. Buttons are non-functional.

---

# Replica Specification

## §1 Identity
Hearth & Mill Collective — tab title "Hearth & Mill Collective - 100% Natural Perfume". English; currency selector set to EUR.

## §2 Header
Announcement bar: "FREE SHIPPING FOR ORDERS OVER €75 IN EUROPE." Header over the hero: "MENU" with a hamburger icon on the left, the serif wordmark centred, a search icon and "CART" on the right. On the branded 404 view the announcement bar is absent and the header sits on white.

## §3 Hero
Carousel with numbered controls 01–09. Visible slide: perfume bottle, box and striped gift box. Heading (built as h2) "THE MAGIC OF SCENT", subheading "Return to the slow sweet days of youth. Where memories live.", link "DISCOVER HOLIDAY SHOP".

## §4 Press quotes
Carousel of 9 quotes (1 / 9 … 9 / 9), each with a publication name: VERDANT, THE HARBOUR STANDARD, THE DAILY LEDGER, GLOWLY, VELVET FAIR, THE CROP, ESSENTIAL, SWIFT COMPANY ("This Hearth & Mill Collective brand ditched fossil fuels to reinvent perfume."), PAPERHOUSE*.

## §5 Story blocks
- "RADICAL FRAGRANCE" — "Biotechnology, Master Perfumery and 100% Natural Ingredients" — "SHOP DISCOVERY SET".
- "NEW: TRIAL KIT" — "Find a comfortable corner, take a seat and explore our most loved fragrances." — "SHOP TRIAL KIT".
- "FRAGRANCE FINDER QUIZ" — "Discover your new 100% natural signature scent." — "TAKE QUIZ".
- "RETURNING TO NATURE" — "Most packaging outlives the fragrance inside it by centuries. Ours doesn't." — "LEARN ABOUT OUR COMPOSTABLE CAPS".

## §6 Perfume carousel
"100% NATURAL FRAGRANCE" — "EAU DE PARFUM" — "TAVI" — "A PEPPERY, GREEN WOOD" / "Sichuan Pepper, Aldehydes" — "SHOP TAVI". 12 perfumes: Cloak Room, Indigo Amber, Teal Kelp, Moss Cedar, The Loft, Twin Scoop, Tavi, Coral Split, Linen Day, Nurture, Pause, Pink Iris.

## §7 Icons
"ALL NATURAL FRAGRANCE ICONS" — tabs Linen Day / The Loft / Teal Kelp; panel "LINEN DAY", "A CRISP SUN-FILLED CITRUS", "50ML", button "Add Linen Day to cart".

## §8 Footer
Newsletter "The Hearth & Mill Collective newsletter. 100% natural fragrance, petrochemical-free. New scents, restocks, and a welcome" with field "Enter Email Address". Columns CUSTOMER CARE (CONTACT US, FAQS, SHIPPING, RETURNS, STOCKISTS, PERFUME GUIDE, TERMS OF SERVICE, PRIVACY POLICY, REQUEST A WITHDRAWAL, TRACK YOUR ORDER), EXPLORE (ABOUT, OUR STORY, RADICAL FRAGRANCE, MASTER PERFUMERY, TRANSPARENCY, JOURNAL, REWARDS), OUR STANDARDS (100% NATURAL FRAGRANCE, BIOTECHNOLOGY, NON-TOXIC, CRUELTY-FREE, PHTHALATE-FREE). Bottom: "© 2026 Hearth & Mill Collective. ALL RIGHTS RESERVED.", PRIVACY POLICY, TERMS & CONDITIONS, "SITE BY STUDIO X", currency select (EUR default).

## §9 Dialogs
Welcome pop-up (centre, photo placeholder on the left): "WELCOME TO Hearth & Mill Collective", "10% off your first order.", "A welcome gift to start your Hearth & Mill Collective journey.", field "Enter your email", consent checkbox, "SUBSCRIBE", close ×. Cookie banner fixed at the bottom (~140px): "We respect your privacy", "We use cookies to provide necessary site functionality and improve your experience.", "BY USING OUR WEBSITE, YOU AGREE TO OUR PRIVACY POLICY.", "ACCEPT ALL", "CUSTOMIZE", ×.

## §10 404 views
Branded: "PAGE NOT FOUND", "The page you are looking for can't be found", "CONTINUE SHOPPING", tiles PERFUMES / PERFUME SETS / ROOM SPRAYS, then footer and cookie banner. Plain (/contact): "Something went wrong." / "What happened?" / "404 Not Found" / "What can I do?" / "Return to the previous page." — no header, footer or banner.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Hero carousel | Auto | Slides change on their own | Not timed (build: 5s, 0.6s fade) | Verified |
| 2 | Press-quote carousel | Auto | Quote and publication change | Not timed (build: 4s) | Verified |
| 3 | Welcome pop-up scroll lock | Load | Page held at top while pop-up shows | — | Verified |
| 4 | Fixed cookie banner | Load | Stays at viewport bottom | — | Verified |
| 5 | Carousel controls, menu, search, cart, forms | Click | Not clicked; behaviour unknown | — | Not verified |
| 6 | Header on scroll | Scroll | Unknown (scroll was blocked) | — | Not verified |
| 7 | Loader | Load | None | — | Absent |

## Responsive
Desktop is the observed layout. Below 760px stack columns to one, keep header in a row, pop-up becomes full-width without the photo.

## What Does Not Exist
No prices, statistics, email, phone or street address; no loader; no text for hero slides 2–9; no H1 on the 404 views.

## Build
Single self-contained `index.html`, inline CSS and JS, hash views (#/404, #/contact), `prefers-reduced-motion` stops carousels.

## Verify
Pop-up shows and locks scroll on load; closing it (build only) unlocks; carousels rotate; 404 views render; no external requests.
