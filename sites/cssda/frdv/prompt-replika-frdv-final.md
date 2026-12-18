# Stillwater Goods East — Streetwear & Collectibles Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds minimal black-and-white streetwear storefronts 1:1: centred wordmark header, a black category bar, a full-width photo banner and a product slider.

## Goal
Rebuild Stillwater Goods East (https://stillwatergoodseast.example), an online store for streetwear, collectibles and accessories from a digital art and 3D animation studio, as one `index.html`. The homepage is the main view; the Selection collection, About, Contact and the two 404 styles are secondary views reached from the links named below.

## Rules
1. Copy text verbatim, including "INFORMATIONS", "Disponibilité" and "Paridise". Do not fix typos.
2. Keep every number and price exactly as observed, but write prices with "$" only (for example "$51.00"), never the three-letter currency code. The header currency selector reads "United States | $".
3. Add nothing: no hero headline, no announcement bar, no newsletter, no loader, no cookie banner, no pop-up, no modal, no marquee, no counters, no typing effect, no video.
4. The page is white with black text, a black nav bar and a black footer. Measured tokens: background #FFFFFF, foreground #121212, black #000000, grey #7A7A7A, light grey #E5E5E5 / #C4C4C4.
5. Fonts: generic stacks only. Headings and the wordmark use a tall condensed uppercase sans; body, product names and prices use a clean humanist sans.
6. Photos are CSS-gradient placeholders. No external requests of any kind.
7. Sections reveal on scroll: fade/slide 600ms cubic-bezier(0,0,.3,1) with a 75ms stagger. Product card hover: image scale 1.03, 500ms ease. Slider moves 200ms ease-in-out.
8. The plain server-error 404 for /contact must look different from the themed 404.

---

# Replica Specification

## §1 Identity
Stillwater Goods East — "Where digital art and tangible merge." Page title: "Stillwater Goods East® • Where digital art and tangible merge. – Stillwater Goods East". Store platform: Shopcraft. No sign-in attempted, no forms submitted.

## §2 Header
Sticky white header: search icon (left), centred bold uppercase wordmark "Stillwater Goods East", then "United States | $", "English", account icon, cart icon. No announcement text.

## §3 Nav bar
Black full-width bar under the header with white links: "ART", "CLOTHES", "ACCESSORIES", "ABOUT". ART and CLOTHES are dropdown triggers (not opened during observation; build them inert).

## §4 Hero
Full-width photo banner with no overlay text, no H1, no subtext and no button.

## §5 Selection (homepage slider)
Heading "Selection". Four product cards on a light grey card ground:
- "'Diamond strawberry' cap • Stillwater Goods East" — "$51.00"
- "Large bag • Stillwater Goods East" — "$100.00"
- "Diamond strawberry t-shirt • Stillwater Goods East" — "$51.00"
- "Whistler bomber coat • Stillwater Goods East" — "$280.00"
Button "View all" opens the Selection collection view. No autoplay and no arrow controls were observed.

## §6 Footer
Black footer. Column "OUR COLLECTIONS": "T-shirts", "Sweatshirts", "Jackets", "Accessories". Centred wordmark "Stillwater Goods East". Column "INFORMATIONS": "About", "Contact", "Legals", "Size guide". Social icons: "Facebook", "Instagram", "YouTube", "TikTok", "X (Twitter)". "Country/region" — "United States | $"; "Language" — "English"; "Payment methods" — a row of 15 generic card and wallet marks. Bottom line: "© 2026, Stillwater Goods East Powered by Shopcraft", then "Privacy policy", "Refund policy", "Shipping policy", "Terms of sale", "Terms of service", "Contact information", "Legal notice". No email address and no phone number.

## §7 Selection collection view
H1 "Collection: Selection" (shown as "SELECTION"); "Filter:"; "Disponibilité"; "Sort by: Featured"; "13 products". Prices in observed order: "$51.00", "$100.00", "$51.00", "$280.00", "$107.00", "$56.00" (badge "Sold out" — "Crownline Diamond-strawberry cap"), "$107.00", "$33.00", "$40.00", "$96.00", "$96.00", "$33.00", "$107.00". Only the four homepage products and the Crownline cap have verified names; the other cards show the price only.

## §8 About and Contact views
About: H1 "ABOUT"; copy begins "Inspired by art and urban culture, Stillwater Goods East® is a multidisciplinary digital creative & art studio founded by the French creator and artist @marlo.atelier."; it mentions the "Diamond-strawberry logo" and the capsule collections "'Diamond-strawberry', 'Whistler', and 'Paridise'".
Contact: H1 "Contact"; H2 "Contact form"; fields "Name", "Email *", "Phone number", "Comment"; button "Send". No email address shown.
Themed 404 (/pricing, /about, /blog, /careers): "404", H1 "Page not found", button "Continue shopping".
Plain 404 (/contact): "Something went wrong." / "What happened?" / "404 Not Found" / "What can I do?" / "Return to the previous page."

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Sections reveal on scroll | Enter viewport | verified | 600ms cubic-bezier(0,0,.3,1), 75ms stagger |
| 2 | Selection slider step | Click | unverified | 200ms ease-in-out |
| 3 | Product card hover image | Hover | unverified | 500ms ease, scale 1.03 |
| 4 | ART / CLOTHES dropdowns, search dialog, cart drawer | Click | unverified | 200ms ease |
| 5 | Loader, video, cookie banner, pop-up, modal, marquee, counter, typing | — | absent | — |

## Responsive
Observed on desktop only. Breakpoints 750px and 990px. Below 750px: nav links wrap, the slider becomes a horizontal scroll of two-up cards, footer columns stack.

## What Does Not Exist
Pricing or plans page, blog, careers page, loader, video, cookie banner, pop-ups, modals, newsletter, marquee, counters, typing effect, hero headline.

## Build
One `index.html` with inline CSS and JS. Views switch with hash links (#home, #selection, #about, #contact, #404, #error). IntersectionObserver reveal with a fallback that shows everything after 1.4s. `prefers-reduced-motion` disables all motion.

## Verify
White page, black nav bar and footer; hero has no text; four Selection cards with "$" prices and no currency code; "13 products" in the collection view; two distinct 404 styles; no external requests.
