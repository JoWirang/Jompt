# Solstice Works 95 — Independent Film Distributor Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds editorial film-and-merch storefronts exactly as observed: dense lists of uppercase titles, white space, one restrained red accent.

## Goal
Build a 1:1 replica of the Solstice Works 95 homepage (fictional independent film distributor, solsticeworks95.example) plus its five sub-pages (/pricing, /blog, /careers are 404s; /about and /contact are live) in one self-contained `index.html` with the sub-pages as JS-switched views. Inline CSS and JS only; no external assets, no `<video>`, no `<iframe>`.

## Rules
- English copy only, verbatim from the specification. Build all 48 homepage H1s in the exact order listed; there are no H2s.
- Colours: white background, near-black text `#111827`, greys `#6b7280` / `#9ca3af` / `#374151`, hairlines `#e5e7eb`, one red accent `#B20000` used sparingly.
- Type: a generic sans-serif stack for text and a heavy condensed display stack for the logo and giant wordmark. Sizes run from about 1.2rem body to 16rem for the footer wordmark. Radius about .4rem.
- Film and merch imagery are empty labelled panels (CSS gradients), not images.
- Prices show the dollar sign only ("$40.00"); no hidden "USD" text.
- No cookie banner, no video, no testimonials, no auto-advancing carousel. Durations were measured in CSS only (marquee 10s linear, transitions .15s–.3s); use them as natural defaults. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Solstice Works 95"; logo and tab title "SOLSTICE". Site type: independent film distributor (films in theaters, watch now, merch, newsletter).

## §2 Header
Logo "SOLSTICE"; icon buttons "Open Menu", "Search", "Open Wishlist", "My Account", "Open Cart".

## §3 Hero
Still-image panel for "GLASS ORCHARD"; H1 "GLASS ORCHARD"; "In Theaters"; "NOV 20"; button "Play Trailer" (not clicked; playback not verified); carousel pagination "1"–"18". The hero stays on "GLASS ORCHARD" (no auto-advance). On first load the hero area was black until the first scroll; after reload it loaded at once.

## §4 In Theaters
Plain-text label "IN THEATERS" (not a heading). Film H1s: "THE QUIET COURIER" (DEC 17), "NOTHING BUT A MISHAP" (DEC 17), "MOTHWING" (OCT 31), "A HOUSE OF EMBERS" (OCT 10), "THE HOUSEHOLD", "SALT ROAD", "NO SECOND DOOR", "TENDER LEDGER" (NOV 07), "ALL AT ONCE AGAIN", "IF I HAD WINGS I'D LEAVE", "THE HYMN OF ASHES", "THE TIDELINE YEARS", "FARALLON", "THE WIDE FRAME", "THE COMPANION", "A STAGE OF DUSK", "KEEP THE LIGHTHOUSE".

## §5 Coming Soon
Plain-text label "COMING SOON"; no films were attributed to it.

## §6 Watch Now
H1 "WATCH NOW", then film H1s: "THE UNDOING OF EELS", "PULSE", "THE YEARS OF ARLO", "THE VEILS", "KINGS OF MY HARBOR", "THE FINALE", "LOVE RUNS COLD", "THE CREATURE'S HOUSE", "HOLD ME", "SPROUTS", "THE NIGHTRIDERS", "THE SORROWS OF TOMORROW", "SQUARE OF DESPAIR", "FATHER?", "FAST NIGHT".

## §7 New Merch Arrivals
H1 "NEW MERCH ARRIVALS", then merch H1s with prices: "MARLOW 2024" $40.00; "UNDERSTAIRS 2019" $29.99; "LONGSHADOW 2024" $24.00; "ANATOMY OF A DROP 2023" $29.99; "MARLOW ENAMEL PIN SET" $22.00; "THE FINALE 2024" $30.00; "MARLOW BIRTHDAY POSTER" $25.00; "THE SEED OF THE QUIET FIG 2024" $29.99; "THE YEARS OF ARLO 2025" $29.99; "MARLOW BLU-RAY" $35.00. Grid: 1 column on phones, 4 on tablet, 6 on desktop.

## §8 Award Winners / Best Sellers
H1 "AWARD WINNERS"; H1 "BEST SELLERS" (the priced merch list above is the Best Sellers list as observed).

## §9 Newsletter
H1 "NEWSLETTER"; "Sign up to receive our latest news"; "SIGN UP FOR THE NEWSLETTER"; email field "Enter your email address"; button "Subscribe" (static).

## §10 Footer
Columns "FILMS" (All, In Theaters, Watch Now); "SHOP" (All, Apparel, Collectibles, Posters, Bags, Toys, Blu-Ray); "SOLSTICE" (Home, FAQs, Shipping & Returns, Terms of Use, Privacy Policy, Cookie Policy, Contact, Host a Screening, About). Social: instagram, tiktok, x, facebook, youtube. "Solstice Works 95, LLC© 2017 —2026.All Rights Reserved."; "Website by Ninefold"; giant "SOLSTICE" wordmark.

## §11 Sub-pages
- /pricing, /blog, /careers: identical 404 with standard header, newsletter and footer: giant "404", "OOPS SOMETHING WENT WRONG", "Back to Home". No H1, no content.
- /about: H1 "ABOUT"; "Last updated July 8, 2026"; summary in a narrow centred column: Solstice Works 95 develops, produces and distributes award-winning independent films; 57 major-award nominations, Best Picture wins for “Marlow” and “Understairs”, 18 nominations and 11 wins in the current year, seven consecutive festival top prizes, box-office grosses of over half a billion dollars, including $75m domestically for “Longshadow”; led by its founder and CEO.
- /contact: H1 "CONTACT"; form "Select your subject:" (General, Takedown Support, Privacy Inquiry), "Name" (required), "Email" (required), "Message" (required), "SEND MESSAGE". No email, phone or address shown.

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
| --- | --- | --- | --- | --- |
| 1 | Hero carousel, 18 slides | no auto-advance observed | not recorded | not verified |
| 2 | Black hero on first load | image after first scroll | not recorded | verified |
| 3 | Marquee (CSS) | 10s infinite | linear | in CSS |
| 4 | Pulse (CSS) | 2s infinite | cubic-bezier(.4,0,.6,1) | in CSS |
| 5 | Transitions (CSS) | .15s / .3s | ease | in CSS |
| 6 | Background-size (CSS) | .7s | snappy ease | in CSS |
| 7 | prefers-reduced-motion | 1 rule | — | in CSS |

## Responsive
Breakpoints at 640 / 768 / 1024 / 1280px; film and merch grids go 1 → 4 → 6 columns.

## What Does Not Exist
No cookie banner, no `<video>` or `<iframe>`, no testimonials, no H2s, no visible "USD", no statistics. Two H1s found only in raw page data are not built.

## Build
One `index.html`: header, hero with static pagination, film lists, merch grid, newsletter, footer; hash-based views for 404 pages, About and Contact.

## Verify
- 48 H1s on the homepage in the listed order; labels "IN THEATERS" and "COMING SOON" are not headings.
- 10 merch prices exactly as listed; no auto-advance; no external requests.
