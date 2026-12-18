# Bramble Labs 141 — Fashion & Sneaker Retailer (1:1 Replica Prompt)

## Role
Rebuild the Bramble Labs 141 storefront (`https://bramblelabs141.example`, wordmark `BRMBL.`) as a faithful, self-contained replica of what was observed. This is a reference reconstruction, not a redesign.

## Goal
One `index.html` with hash-routed views: the homepage, a shared branded 404 for `#/pricing`, `#/about` and `#/careers`, the Features blog at `#/blog`, and a plain unbranded 404 at `#/contact`. Tab title on the homepage: `Style. Sneakers. Culture. Community. | BRMBL.`

## Rules
- Use only this prompt and `spesifikasi-end-clothing.md`; do not browse or copy source assets.
- No `<video>`, `<audio>` or `<img>`: video and imagery are labelled CSS panels. Inline CSS and JS only, no external requests, generic sans-serif stack.
- Exactly one `<h1>` per view, except `#/contact`, which has none.
- Do not invent testimonials, products, prices or any copy. Product tiles show names only — no prices anywhere (a catalogue figure of £0.00 is not a real price). Do not write the token `USD`; the footer says `United Kingdom GBP`.
- The cookie banner was observed and stays (not dismissed during observation); it is absent on the plain `#/contact` 404.
- Support keyboard use, narrow widths and `prefers-reduced-motion` (stop the ticker).

---

# Replica Specification

## §1 Identity
Bramble Labs 141 — fashion, sneakers and culture retailer. Black-and-white interface, 2px/4px radii, 12–14px UI text, a dark navy/black hero block. Brand colour tokens were not recorded; use black, white and greys.

## §2 Promo ticker and header
Continuously scrolling ticker (linear, repeating): `BLACK FRIDAY SALE UP TO 50% OFF` · `NEW IN: YKC, PIQUANTE, BRMBL. X TRAIL WATCH` · `FREE UK SHIPPING ON ORDERS OVER £150` · `30% OFF SELECTED FULL-PRICE STYLES` · `NEW IN SNEAKERS: ADLER, GRIPPA TOESPLIT, VELO`. Header: logo `BRMBL.`; menu `BLACK FRIDAY`, `MEN`, `WOMEN`, `LIFESTYLE`, `BRMBL. LABEL`, `BRANDS`, `LAUNCHES`; utilities `Search`, `Account`, `Wishlist`, `Cart`.

## §3 Hero
H1 `BLACK FRIDAY`; `LIMITED TIME`; `UP TO 50% OFF`; link `Shop the sale`. Beside it a large dark navy/black video panel with the message `Unable to play media.` and controls `UNMUTE` and `PLAY VIDEO` (inert; the video never played).

## §4 Product rails (names only)
- H2 `New Launches`: `Northstep U880v7 Sneaker - Made in USA`; `Northstep Allerdale Sneaker`; `Lindell Vintage Bramble Labs 141 1947 301 Jeans`; `Air Volant 1 Retro Hi Sneaker`; `Adler Bw Army Sneaker`; `Velo Cushion Plus Sneaker`.
- H2 `Latest Sneakers`: `Northstep 2010 Sneaker`; `Northstep 1890A Sneaker`; `Asaki Gel-City Sneaker`; `Solmark X-Ridge Expedition Sneaker`; `Velo Spring R4 Sneaker`; `Velo Cushion Plus Sneaker`.
- H2 `The gift edit`: `Plenty Clothes The Winona Dress`; `Plenty Clothes The Uma Trousers`; `Our Heirloom Check Grid Cloth Borrowed Shirt`; `Common Works Twill Military Chino`; `Maison Garçon Plus Dobby Cloth Asymetric Blazer` (keep the spelling "Asymetric").
Rail links: `SHOP THE LATEST`, `View all`. Carousel arrows are visible but were not used.

## §5 Shop by category
H2 `SHOP BY CATEGORY`; H3 tiles `Shop New In`, `Shop Sneakers`, `Shop Bramble Labs 141`, `Shop Lifestyle`, `Shop BRMBL. Label`, `Shop Sale`.

## §6 Label and collaboration stories
- H2 `BRMBL. LABEL` — summarised paragraph: Shale Isle is a permanent fixture, with a closer focus this season on fabric experimentation (the page spells one word "seaon"). Link `SHOP THE COLLECTION`.
- H2 `BRMBL. X TRAIL WATCH` — summarised paragraph: the latest chapter of an ongoing collaboration, made for the journey ahead. Link `Explore the collection`.

## §7 Features
H2 `Features` with seven H3 cards: `BRMBL. x YKC: Where British Heritage Meets the Everyday`; `BRMBL. x Trail Watch: For The Journey Ahead`; `BRMBL. x TRAIL WATCH`; `BRMBL. X TRAIL WATCH 01 — BRMBL. EDITORIAL`; `BRMBL. x FUMIO HIRATA`; `BRMBL. x FUMIO HIRATA 02 — BRMBL. EDITORIAL`; `BRMBL. x YKC: THE COLLECTION 03 — BRMBL. EDITORIAL`.

## §8 Newsletter, footer, cookie banner
- H2 `JOIN OUR COMMUNITY`; copy `Subscribe for the latest in fashion, sport and culture, exclusive collaborations and perks, selected` (cut as displayed); field `EMAIL ADDRESS`; button `SIGN UP`.
- Footer: `ABOUT` (About Us, Careers, Stores); `CUSTOMER SERVICE` (Help, Shipping, Returns, Payments, Your Order); `CONTACT US` (Email us, Message us — links only, no address); social Instagram, Facebook, YouTube, TikTok, X; `Gift Cards`, `App Store`, `Play Store`, `Terms & Conditions`, `Cookie Settings`, `Privacy Policy`, `Other Policies`, `United Kingdom GBP`, `© Ashford and Pell Limited`. No email, postal address or phone.
- Cookie panel: `This website uses cookies to enhance user experience and to analyze performance and traffic on our website. We also share information about your use of our site with our social media, advertising and analytics partners.` Buttons `DO NOT SELL MY PERSONAL INFORMATION`, `ACCEPT COOKIES`, `X`.

## §9 Subpage states
- `#/pricing`, `#/about`, `#/careers` (tab `404 Not Found – BRMBL.`): H1 `404`; H2 `SORRY, THIS PAGE COULD NOT BE FOUND`; `It looks like this page you’re looking for might have been removed, changed or is temporarily unavailable.`; `GO TO HOMEPAGE`; H2 `NEED SOME INSPIRATION?` with image tiles `Men's`, `Women's`, `Lifestyle`. Header, footer and cookie banner present.
- `#/blog` (tab `Features – BRMBL.`): H1 `FEATURES`; six articles: `BRMBL. x YKC: Where British Heritage Meets the Everyday`; `BRMBL. x Trail Watch: For The Journey Ahead`; `BRMBL. x Fumio Hirata`; `BRMBL. x TRAIL WATCH 01 — BRMBL. EDITORIAL`; `BRMBL. x FUMIO HIRATA 02 — BRMBL. EDITORIAL`; `BRMBL. x YKC: THE COLLECTION 03 — BRMBL. EDITORIAL`. No intro paragraph.
- `#/contact` (tab `404 Not Found`): plain, unbranded — no header, menu, footer or cookie banner; H3 `What happened?`, H3 `What can I do?`, `Something went wrong.`, `404 Not Found`, link `Return to previous page`.

## §8A Motion Table
| No. | Element | Duration | Easing | Status |
| --- | --- | --- | --- | --- |
| 1 | Promo ticker scrolls continuously | not recorded (speed variable unset) | linear | Verified |
| 2 | Hero video panel `Unable to play media.` | never played | — | Verified |
| 3 | Logo loading pulse | 1s infinite | ease-in-out | Measured in CSS |
| 4 | Skeleton shimmer | 1.2s infinite | — | Measured in CSS |
| 5 | Most common transition (transform/opacity) | 0.3s | ease | Measured in CSS |
| 6 | slideIn | 0.5s | ease | Measured in CSS |

## Responsive
Breakpoints observed in CSS: 768px, 900px, 1200px, 1440px. Below 768px collapse the menu into a wrap, stack hero panels, rails scroll horizontally, footer columns stack.

## What Does Not Exist
No prices, testimonials, footer contact details, H1 on `#/contact`, or played video. No `USD` text.

## Build
Single `index.html`; hash router switching views and `document.title`; CSS ticker using `@keyframes` translateX; labelled CSS gradient panels for media; cookie banner fixed to the bottom with working dismiss buttons.

## Verify
One H1 per view (none on contact); every string above present; no network requests; no prices; ticker stops under reduced motion; layout holds at 360px.
