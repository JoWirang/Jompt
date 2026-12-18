# Halcyon Co 888 — Apparel Retailer (1:1 Replica Prompt)

## Role
Rebuild the Halcyon Co 888 storefront (`https://halcyonco888.example`) as a faithful, self-contained replica of the observed Black Friday state. This is a reference reconstruction, not a redesign.

## Goal
One `index.html` with hash views: homepage; branded 404s at `#/pricing` and `#/blog`; About at `#/about`; Careers at `#/careers`; a plain unbranded server 404 at `#/contact`. Tab title: `Halcyon Co 888`.

## Rules
- Use only this prompt and `spesifikasi-everlane.md`; do not browse or copy source assets.
- No `<video>`, `<audio>` or `<img>`: imagery and the About video are labelled CSS panels. Inline CSS and JS only, no network requests, generic sans-serif stacks.
- Homepage has only two headings: H1 `Logo Halcyon Co 888` (the wordmark link) and H4 `#HALCYONONYOU`. Section titles and product names are links/text, not headings.
- Prices use `$` exactly as listed; never write the token `USD` (the footer selector reads `US / US dollar`).
- Never add an H1 to `#/contact`. Do not invent testimonials or quotes.
- The first-load SMS sign-up pop-up was observed (scroll-locking, not dismissed, gone after reload); show it once per session with a close control. A black `GET 40% OFF` pill sits bottom-left on every branded view. No cookie banner.
- Support keyboard use, narrow widths and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Minimal black-on-white apparel retail with warm neutral photography, uppercase geometric-sans navigation and a condensed geometric display face. Breakpoints 750px, 990px, 1025px.

## §2 Announcement bar and header
Rotating announcement (one message at a time): `TODAY ONLY: 50% OFF SHIRTS & PANTS` · `BLACK FRIDAY: 40% OFF EVERYTHING*` · `ENJOY FREE SHIPPING ON U.S ORDERS OVER $75`.
Nav row 1: `WOMEN`, `MEN`, `SUSTAINABILITY`, `STORES`, `SEARCH`, `ACCOUNT`, `BAG`. Row 2: `PRICED BETTER`, `GIFT GUIDE`, `NEW`, `CULT FAVORITES`, `CLOTHING`, `SWEATERS`, `DENIM`, `TEES`, `SHOES`, `ACCESSORIES`, `SALE`. Bag drawer: `Your bag is empty.` / `Not sure where to start?`

## §3 Hero
`TODAY ONLY` / `50% OFF SHIRTS & PANTS` / `BLACK FRIDAY` / `40% OFF EVERYTHING*` / `Exclusions Apply`; links `SHOP WOMEN`, `SHOP MEN`.

## §4 Mission line
`Responsibly Crafted, Effortless Style, And Designed To Last. At Prices That Make Sense.` / `It’s What Halcyon Co 888 Has Always Stood For, And What We’re Still Committed To Today.`

## §5 Gift rails and products
- `BEST-SELLING GIFTS` — `Highly rated pieces that are made with better fabrics.`
- `BETTER SWEATERS` — `Certified cashmere, alpaca, and more at better prices.`
- `BETTER GIFTS FOR HER` — `Responsibly crafted styles she’ll wear for years.`
- `BETTER GIFTS FOR HIM` — `Made with recycled and responsibly sourced materials.`
Products (name, original / sale): The Grade-A Cashmere Crew $118/$100; The Alpaca Crew $118/$100; The Alpaca Cardigan $128/$118; The Cashmere Crew Sweater $118/$100; The Boxy Alpaca Crew $118/$100; The Way-High Jean $78; The Organic Cotton Box-Cut Tee $30; The Italian Leather Day Glove $175; The Easy Pant $68.

## §6 Story blocks
`SAME QUALITY, BETTER GIFTS. BETTER PRICES.`; `NATURAL ISN’T OUR NEW DIRECTION. IT’S OUR ORIGIN.` (linked summary, truncated); `SUSTAINABILITY IS BETTER WITH RECEIPTS` (summary: verified, traceable materials, factories and certifications backed by third parties); `BETTER ISN’T MADE FAST` (summary: luxury is built on longevity and quality, not price alone); `EVERYONE’S OBSESSED` — `Better-for-you styles you’ll love, too.`; `FEEL IT IN PERSON` — `Visit one of our 11 stores and experience it for yourself.`; `IMPACT REPORT PART 3` / `DO RIGHT BY PEOPLE` — `The People Behind Responsible Fashion.`

## §7 Social
H4 `#HALCYONONYOU` — `Follow us on social and stay connected. @halcyonco888`, with four `@halcyonco888` tiles.

## §8 Pop-up, pill, footer
- Pop-up: `GET 15% OFF YOUR FIRST ORDER` / `JOIN TO UNLOCK` / `GET 10% OFF YOUR FIRST ORDER VIA TEXT`, field `PHONE NUMBER`.
- Pill: `GET 40% OFF` (black, bottom-left).
- Footer: `ACCOUNT` (MANAGE ACCOUNT, SIGN UP, REDEEM A GIFT CARD); `COMPANY` (ABOUT, ENVIRONMENTAL INITIATIVES, DEI, CAREERS, ACCESSIBILITY); `GET HELP` (HELP CENTER, LIVE CHAT, RETURN POLICY, SHIPPING INFO, BULK ORDERS, EU RIGHT OF WITHDRAWAL, EU LEGAL GUARANTEE); `CONNECT` (INSTAGRAM, TIKTOK, YOUTUBE, PINTEREST, AFFILIATES, OUR STORES); `Sign up to receive 20% off your first order.` + `EMAIL ADDRESS` + `Subscribe`; `Country/region` `US / US dollar`; PRIVACY POLICY, TERMS OF SERVICE, COOKIE SETTINGS, CA SUPPLY CHAIN TRANSPARENCY, VENDOR CODE OF CONDUCT, YOUR PRIVACY CHOICES; `© 2026 ALL RIGHTS RESERVED`. No footer contact details.

## §9 Subpage states
- `#/pricing`, `#/blog`: H1 `Page not found`; `404`; link `Continue shopping`; normal header and footer.
- `#/about`: H1 `About`; `We believe we can all make a difference.`; `Our way: Exceptional quality. Ethical factories. Radical Transparency.`; summary: founded in 2011 on exceptional quality, ethical factories and radical transparency, aiming to make wardrobe staples responsibly; labelled video panel `Video Unable to play media.`
- `#/careers`: H1 `Careers`; H2 `Dear rule-breakers, innovators, activists and creatives — welcome to Halcyon Co 888.`; summary: a passionate, entrepreneurial, collaborative, creative and innovative team, invitation to browse roles; locations `San Francisco, New York, LA, Austin, Seattle`; H3 `Halcyon Co 888’s values`, `What we believe`, `Perks & Benefits`.
- `#/contact`: plain server page, no store chrome: H3 `What happened?`; H3 `What can I do?`; `Something went wrong.`; `404 Not Found`; link `Return to the previous page`.

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
| --- | --- | --- | --- | --- |
| 1 | Ambient animation | 30s infinite | linear | Measured in CSS |
| 2 | Fade-in | 0.6s | cubic-bezier(0, 0, .3, 1) | Measured in CSS |
| 3 | Slide-in | 0.6s | cubic-bezier(0, 0, .3, 1) | Measured in CSS |
| 4 | Loader spin/rotator | 0.8–1.4s infinite | linear | Measured in CSS |
| 5 | Default transition | 0.2s | ease | Measured in CSS |
| 6 | Announcement rotation | not recorded | not recorded | Observed |
| 7 | Menu open | 0.2s | ease | Measured in CSS |
| 8 | Blur animation | 0.5s forwards | linear | Measured in CSS |

## Responsive
Below 990px collapse nav row 2 into a horizontal scroller; below 750px stack hero copy, rails scroll horizontally, footer columns go to two.

## What Does Not Exist
No cookie banner, testimonials, footer contact details, homepage H2/H3, H1 on `#/contact`, or `USD` text.

## Build
Single file; hash router updates views and title; announcement rotator with slide-in; product tiles as CSS gradient garments; pop-up with focus trap-lite and close.

## Verify
Heading counts per view as above; prices exactly as listed; no network requests; rotation pauses under reduced motion; layout holds at 360px.
