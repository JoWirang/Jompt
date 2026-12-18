# Hearth & Mill Studio — Fashion E-Commerce Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean, image-led fashion storefronts with a plain sans-serif type system, a white header, a red sale accent and product carousels.

## Goal
Rebuild the Hearth & Mill Studio website EXACTLY 1:1 with the source site — look, copy, numbers, colours, layout, components, motion and behaviour — without adding, changing or "fixing" anything. Hearth & Mill Studio is a fictional Scandinavian women's fashion label (designer clothing, bags and accessories). Follow the replica guide v2 and the specification below. Build ONLY from this specification.

## Rules
- Copy every text verbatim. Do not change numbers or dates. Keep "[sic]" spellings such as "Skip to Coutry/Language selector".
- Do not add sections, pages, text, buttons, forms, popups, newsletters or other decoration that is not in the specification. The cookie dialog IS part of the source and must be built.
- Video, moving images, WebGL or 3D canvas become labelled panels with CSS animation, NOT a video tag. All imagery is CSS gradients or inline SVG.
- Technology: HTML + CSS + JS in one self-contained `index.html` (inline CSS and JS, no external files or requests, 0 video tags).
- Do not write three-letter currency codes anywhere in the build except the 404 "Must-Haves" prices, which §7 says must be kept exactly as written (DKK amounts, not converted to $). Homepage prices use "$".
- Hex values are visual estimates; fonts are described generically — use generic sans-serif stacks only.

---

# Replica Specification

- URL: https://hearthmillstudio.example (redirects to https://hearthmillstudio.example)
- Site type: Online store / e-commerce — Scandinavian women's designer fashion
- Observation date: 27 Nov 2026 (08:39–08:42 +03), desktop viewport 1919×998; the homepage was scrolled (the viewport did NOT move because the cookie dialog locks scrolling) and reloaded once; all five paths were opened in separate tabs — live desktop visual observation in a browser.
- Note: hex values are visual estimates.

## §1 Identity
- Site name: Hearth & Mill Studio
- URL: https://hearthmillstudio.example → https://hearthmillstudio.example
- Site type: Online store / e-commerce — women's designer fashion
- Language: English (US store; language selector Danish/English)
- Observation date: 27 Nov 2026 (08:39–08:42 +03), desktop viewport 1919×998

## §2 Site Map
| Page | Requested URL | Observation status |
|---|---|---|
| Homepage | / | Loaded (redirect to /us/home; cookie dialog locks scrolling) |
| Pricing | /pricing | 404 (shared 404 template + "Must-Haves") |
| About | /about | 404 (shared 404 template + "Must-Haves") |
| Blog | /blog | 404 (shared 404 template + "Must-Haves") |
| Contact | /contact | 404 (shared 404 template + "Must-Haves") |
| Careers | /careers | 404 (shared 404 template + "Must-Haves") |

- There are NO standalone pricing/about/blog/contact/careers pages — all five are 404.
- /pricing, /about, /blog, /contact and /careers use ONE shared 404 page ("Page not found" / "Sorry, this page no longer exists" + "Must-Haves" section + newsletter + footer).
- Tab title of all five 404 pages: "Page Not Found".

## §3 Global Design
- Fashion store: dark close-up denim hero image, clean sans-serif typography, "$" prices on the homepage.
- Rotating top banner; white header nav with "Black Friday" in red.
- White, centred cookie modal on ALL pages (not clicked).
- NO loader or spinner.

Measured CSS values (terminal inspection, 27 Nov 2026; homepage 431,809 bytes; 2 CSS files, 692,459 characters in total — postponed.css 117,324; global.css 575,135):
- Font: a custom neo-grotesque sans (primary, --font-primary) plus a Japanese sans fallback; no woff2 in the raw HTML. Use generic sans-serif stacks.
- Colour tokens: text #686a6a (60×), background #f1f1f1 / #F4F4F4, sale red #b30000, greys #d8d8d8 / #8a8d8d, blue #5897fb, yellow #ffb400.
- Main elements: H1 is sr-only (not visible, class sr-only kl-hp-h1); header .b-header position: sticky, min-height 7.5rem, transition all .3s linear; header height --header-height: 3.5rem; top banner marquee --marquee-height: 1.75rem.
- Durations and easing:
  | element | duration | easing | source (CSS/HTML) |
  |---|---|---|---|
  | top banner (marquee loop) | 30 s, infinite | linear | CSS (animation-marquee, default --anm-marquee-speed-ddc/mdc 30s) |
  | marquee heading | 20 s, infinite | linear | CSS (--marquee-time: 20s) |
  | sticky header | 0.3 s | linear | CSS (.b-header, transition: all .3s linear) |
  | sticky content under the header | 1.5 s | ease | CSS (.b-header_sticky, transition: all 1.5s ease) |
  | general transitions | 0.15 s | ease-in | CSS (most frequent) |
  | component slide-in | 0.2–0.5 s | linear / ease-out | CSS (animation-slide-in-from-right/top) |
  | lazy-load spinner (loader, carousel-preloader-spin) | 1 s, infinite | linear | CSS |
  | loading dots | 1 s, infinite | steps(5) | CSS |
  | flip (animation-flip-centered) | 3 s, infinite | ease-in-out | CSS |
  | gradient (animation-gradient) | 1 s, infinite | ease-in-out | CSS |
  | 0 `<video>` in raw HTML | — | — | raw HTML |
- Layout and mobile: breakpoints 576 / 768 / 992 / 1200 / 1440px; most frequent radius .125rem, then 50%, 4px; most frequent font size .875rem; prefers-reduced-motion: reduce is present (7 rules).
- NOT YET OBSERVED: banner rotation interval beyond the 30 s marquee value (no JS interval in the CSS); cookie dialog appear duration (the consent manager is injected by JS — the dialog markup is not in the raw HTML and the site CSS has no value for it); carousel auto-advance interval (carousel library, JS-driven); nav menu open/close duration (the menu was not clicked).

## §4 Header / Navigation
- Rotating top banner: two messages alternate in the screenshots: "Welcome Offer | 15% Off Your First Purchase" and "Black Friday: Selected Styles, 30% Off — Shop Now". In one screenshot both messages are visible at once, overlapping/ghosting — the only banner motion observed. Duration NOT measured. A "Close header banner" button exists; NOT clicked.
- Main header / nav, left to right: wordmark "Hearth & Mill Studio", then "Black Friday" (red), "New Arrivals", "Bags", "Ready-to-Wear", "Shoes", "Accessories", "Gifts", "Private Sale", "Hearth & Mill Studio World". Right: "Search" field, wishlist icon (heart), account icon, and shopping-bag icon labelled in the page text "Open mini cart with amount of products 0" (shown disabled in the page text).
- Skip links in the page text: "Skip to main content", "Skip to main navigation", "Skip to footer content", "Skip to Coutry/Language selector" [sic — "Coutry" as in the page text].
- Header sticky/fixed or not: NOT MONITORED — scrolling produced no viewport movement while the cookie dialog was open, so it could not be tested. In the one visible viewport the banner and nav stay at the top.
- Level-1 heading in the page text: "Hearth & Mill Studio United States: Scandinavian Women's Fashion, Bags and Accessories - English".
- On the 404 pages the top banner rotates between "Free standard shipping and returns available" and "Black Friday: Selected Styles, 30% Off — Discover Now" (note: "Discover Now" here, versus "Shop Now" on the homepage).

## §5 Cookie Dialog (Present on All Pages)
- White modal centred over the dimmed page, heading "YOU CONTROL YOUR DATA". Appears on the homepage on first load and again after reload, and on all five 404 pages. NO cookie option was clicked.
- Exact dialog text:
  - "We and our business partners use technologies, including cookies, to collect information about you for various purposes, including: analyse how the website is used and to simplify and improve your visit. Furthermore, cookies are used to perform targeted marketing, deliver our services, administration of customer relationships in general (orders, purchase history, invoicing etc.), prevention of fraud, scams, and illegal use of our website and/or the provided services, customer support and prevention of unauthorized logins."
  - "Functional, Statistical, Marketing"
  - "By clicking ‘Accept’, you give your consent for all these purposes. You can also choose to specify the purposes you consent to by ticking the checkbox next to the purpose and clicking ‘Save settings’."
  - "You may withdraw your consent at any time by clicking the small icon at the bottom left corner of the website."
  - "You can read more about how we use cookies in our"
  - Links: "Cookie Policy", "Partner privacy policy" (external-link mark), "Show details".
  - Buttons: "DECLINE ALL" and "ACCEPT ALL" (both uppercase).
  - Four toggle/checkbox rows below: "Strictly necessary" (disabled and checked in the page text), "Functional", "Statistical", "Marketing" (all three unchecked/off in the screenshot).
  - Dialog footer: "powered by: Consentry".
- The dialog covers the centre of every screenshot, including the centre of the hero and, on the 404 pages, the centre of the "Must-Haves" product row.
- Because the dialog was NOT clicked, homepage scrolling is locked: the viewport did NOT move in any screenshot. Sections below the hero were NOT seen visually — the headlines, labels and prices below come from the browser page text, in page-text order.

## §6 Homepage — Hero and Section Order (from Page Text)
1. Hero: dark close-up denim image with metal eyelets; large "Hearth & Mill Studio" text bottom left and a four-lobed butterfly-like logo bottom right. One large word starting with "B…" is partly visible behind the cookie dialog and could NOT be read in full. Headline (level 2): "30% OFF Selected Styles". Button: "Discover now". NO subheadline in the page text.
2. Carousel "Hearth & Mill Studio New In" — first product row, every item labelled "Final Sale Item" with a "Quick buy" button (not clicked):
   - "Betzy Cropped Jeans in Leopard Denim" — $325, $97.5, "-70%". Colours: Leopard, Rinse, Black Washed, Mid Blue Vintage.
   - "Cotton Poplin Peplum Tie Blouse" — $215, $64.5, "-70%". Colours: Bright White, Black, Leopard.
   - "Feminine Buckle Ballerinas in Red" — $425, $127.5, "-70%". Colours: Racing Red, Black, Egret, Silver, "+3".
   - "Daisy Drake Black Long-sleeve T-shirt" — $325, $162.5, "-50%". Colours: Phantom, Bright White, Minced Herb.
3. "Fall/Winter Collection" (level 3), link "Discover", followed by four tiles:
   - "Winter layers" — "Shop Outerwear" (image: "Model wearing alternative fur jacket").
   - "Signature Knitwear" — "Shop Knitwear" (image: "Model wearing knit hoodie and red skirt").
   - "T-shirt bar" — "Shop T-Shirts" (image: "Model wearing grey T-shirt").
   - "Party outfit" — "Shop Long-sleeve T-shirts" (image: "Model wearing check printed mini dress").
4. Second product carousel:
   - "Sweater in Pink" — $335.
   - "Gilet Puffer in Blue Nylon" — $550, labelled "New". Colours: Cooling Vapors, Phantom.
   - "Tote XXL in Leopard" — $285. Colours: Leopard, Phantom, Bleached Mauve, Burro, "+3".
   - "Dress in Leopard Velvet" — $440, labelled "New". Colours: Almond Milk, Black.
5. "Our Signature Bags" (level 3), button "Discover now" (image: "Brown Hearth & Mill Studio bag on top of gifting boxes"); and "Gift Guide" (level 3), button "Discover now" (image: "Mini Kat Bag on silver platter"). Links in the page text: "Discover Hearth & Mill Studio Dresses" and "Discover Hearth & Mill Studio Gifts".
6. Third product carousel:
   - "Rue Bag East/West in Dark Brown" — $515, labelled "New". Colours: Chocolate Fondant, Coca Mocha, Licorice.
   - "Rue Card Holder with Flap in Grained Leopard" — $210. Colours: Almond Milk, Egret, Black, "+6".
   - "Mini Rue Bag in Metallic Cloque" — $565. Colours: Antique Bronze, Leopard, Boysenberry, Racing Red, "+38".
   - "Beanie in Compact Wool" — $140, labelled "New". Colours: Egret, Chicory Coffee.
7. "Joy is a Power Move" (level 3), button/link "Discover Hearth & Mill Studio x Stridewell" (image: "Model wearing Hearth & Mill Studio x Stridewell"). This is the last section in the homepage page text returned by the browser.
- NO other homepage headline, subheadline, statistic or price is visible. In particular there is NO statistics section and NO "Responsibility" or "Discover More" text in the homepage page text (searching for "Responsibility" and "Discover More" returned nothing).
- NO automatic carousel motion was observed in the screenshots; NO carousel control was clicked.
- One transient image issue: in one homepage view the browser reported 5 HTML images "unavailable … loading or decoding failed" (the hero and four product images at the bottom edge); in the views before and after reload the same images were reported as decoded. NO loader was shown.
- Homepage reload: after reload the URL is the same (https://hearthmillstudio.example), hero, nav and cookie dialog are the same, and the top banner showed "Welcome Offer | 15% Off Your First Purchase" at that moment.

## §7 Prices
- Homepage prices use "$": $325 → $97.5 (-70%), $215 → $64.5 (-70%), $425 → $127.5 (-70%), $325 → $162.5 (-50%), $335, $550, $285, $440, $515, $210, $565, $140.
- Prices on the 404 pages use DKK (not $) because that page defaults to Denmark / DKK: "Mini Rue Bag in Black" DKK2,399 (+41 colours), "Mini Rue Bag in Burgundy" DKK2,399 (+41), "Small Rue Bag in Burgundy" DKK2,699 (+28), "Small Rue Bag in Black" DKK2,699 (+28), "Small Rue Bag in Grained Brown" DKK2,899 (+28), "Coat in Wool Cashmere" DKK6,050, "Mini Rue Bag in Brown" DKK2,399 (+41), "Mini Hobo Bag in Grained Black" DKK2,699 (+23), "Oversized Beanie in Rib Wool Knit" DKK699, "Mini Hobo Bag in Grained Brown" DKK2,699 (+23). DKK prices are written AS IS — NOT converted to $.
- There is NO statistics section and NO other visible price.

## §8 Subpages — All Five 404 Paths (One Shared Template)
- Each opened in its own tab at the address as typed (https://hearthmillstudio.example<path>), WITHOUT a redirect. Each shows the tab title "Page Not Found", the same cookie dialog, the same header/nav and the same 404 content.
- /pricing — 404. URL stays https://hearthmillstudio.example. Heading: "Page not found". Exact message: "Sorry, this page no longer exists".
- /about — 404. URL stays https://hearthmillstudio.example. Same heading and message.
- /blog — 404. URL stays https://hearthmillstudio.example. Same heading and message.
- /contact — 404. URL stays https://hearthmillstudio.example. Same heading and message.
- /careers — 404. URL stays https://hearthmillstudio.example. Same heading and message.
- Every 404 page then shows the "Must-Haves" section (level 2) with carousel buttons "Previous" / "Next" (not clicked) and a "Quick buy" button on each product, with DKK prices as in §7. The same newsletter and footer as below follow on these pages. There is NO separate pricing, about, blog, contact or careers content on any path.

## §9 Footer — Read from the 404 Page Text, Not Verified on the Homepage
- Newsletter heading (level 4): "Subscribe to our newsletter for email updates on new arrivals, and exclusive access to collection launches, special events and collaborations". Field label: "Enter your email address", placeholder/description: "Please enter your email address, example: hello@hearthmillstudio.example". Button: "SUBMIT DETAILS". Checkbox text: "I agree to receive marketing emails from Hearth & Mill Studio. You can unsubscribe at any time. Read about how we process your personal data in our Privacy Policy." (The form was NOT filled or submitted.)
- Footer navigation links, in order: "Help & Information", "Delivery", "Returns", "Contact Us", "Store Locator", "E-Giftcard", "Terms & Conditions", "Privacy Policy", "Cookie Policy", "Accessibility Statement", "Your Legal Guarantee Rights", "Cookies Settings", "Press", "Careers", "Responsibility", "2025 Responsibility Report", "Purpose Co. Certification", "Hearth & Mill Studio Shows", "SS27 Presentation". An image/link "Hearth & Mill Studio Purpose Co. logo" is also listed.
- Footer contact details: "Hearth & Mill Studio A/S", "Millrace Lane 4, 1069 Norhaven K", "Reg.: HM-00000000", email "hello@hearthmillstudio.example".
- Country/currency selector: on the 404 page shows "Denmark / DKK (DKK)" selected, with a long country list including "United States / $". Language selector: "Danish" selected, with "English" as the other option. Social links: "Open Hearth & Mill Studio Instagram page", "Open Hearth & Mill Studio TikTok page", "Open Hearth & Mill Studio Facebook page", "Open Hearth & Mill Studio Youtube page".
- Copyright: NO copyright line (no "©", year or "All rights reserved") is visible in the page text of the homepage or any path. This is an absence of evidence in the returned text, NOT a claim that no copyright line exists elsewhere on the page — do NOT invent a copyright line in the replica.

## §10 Components & Interaction
- Top banner rotating 2 messages (the only observed motion; duration not measured).
- Cookie dialog: appears on all pages; NOT clicked; locks homepage scrolling.
- Product carousels: 3 product rows; controls NOT clicked; automatic motion NOT observed.
- "Quick buy" buttons: NOT clicked.
- NO loader.

## §11 Flows
- Newsletter: email → consent checkbox → "SUBMIT DETAILS". NOT tested through to submit.
- Cookie: "DECLINE ALL" / "ACCEPT ALL" / per-purpose toggles + "Save settings". NOT tested (not clicked).
- Mini cart: "Open mini cart with amount of products 0" (disabled in the page text). NOT tested.

## §12 Not Yet Certain
- Whether the header/nav is sticky/fixed on scroll: NOT verified (scrolling locked by the cookie dialog); CSS says sticky.
- Homepage content below "Joy is a Power Move", including the footer, newsletter, contact details and copyright on the homepage itself: NOT verified visually and NOT in the returned homepage page text; the footer details in §9 come from the 404 page.
- The full hero headline word starting with "B…" behind the cookie dialog: cut off/covered, NOT readable.
- Contents of menus, accordions, tabs, carousels, the search dialog, wishlist, account or cart controls, and the behaviour of "Quick buy", "Discover now", "Previous"/"Next" and the cookie buttons: NOT verified (nothing was clicked).
- Animations other than the top banner rotation: NONE observed; durations NOT measured.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Top banner rotates 2 messages | Automatic | "Welcome Offer \| 15% Off Your First Purchase" and "Black Friday: Selected Styles, 30% Off — Shop Now" alternate; briefly seen overlapping/ghosting | marquee 30 s linear infinite (default --anm-marquee-speed-ddc/mdc, CSS; loop in pd-module--header-banner-us) | Verified |
| 2 | Cookie dialog "YOU CONTROL YOUR DATA" appears on load | Load | White modal centred over the dimmed page; appears on the homepage, after reload and on all five 404 pages | Not timed | Verified |
| 3 | Cookie dialog locks homepage scrolling | Load | Viewport did not move at all in any screenshot while the dialog was open; scrolling could not be tested | Not timed | Verified |
| 4 | "Hearth & Mill Studio New In" carousel moves automatically | Automatic | No automatic carousel motion observed in the screenshots | Not timed | NOT verified |
| 5 | Previous / Next buttons of the "Must-Haves" carousel | Click | Buttons exist on the 404 page; NOT clicked during observation | Not timed | NOT verified |
| 6 | Sticky header / nav on scroll | Scroll | NOT verified — scrolling could not be tested because the cookie dialog locks the viewport | sticky header, transition all 0.3 s linear (.b-header, CSS) | NOT verified |
| 7 | "Quick buy" button opens an action | Click | Button on every product card; NOT clicked during observation | Not timed | NOT verified |
| 8 | Loader / spinner on load | Load | No loader or spinner | None | Does NOT exist |

§8A summary: documented: 3 motions. Not yet observed: 4 motions. Does not exist: 1 motion.

Status key: Verified = motion seen directly during observation; NOT verified = motion may exist but was not observed; Does NOT exist = motion does not exist on the source site.

## Responsive
- Desktop (1919×998) was the only viewport observed. Use the measured breakpoints 576 / 768 / 992 / 1200 / 1440px: product rows go from 4 columns to 2 under 992px and scroll horizontally under 576px; the nav wraps under 992px.
- Respect prefers-reduced-motion: stop the banner marquee and all transitions.

## What Does Not Exist
- NO standalone pricing/about/blog/contact/careers pages (all five are 404).
- NO loader or spinner.
- NO visible copyright line in the page text — do NOT invent one in the replica.
- NO statistics section on the homepage.
- NO video tags; no external fonts, images or scripts.

## Build
One `index.html` with inline CSS and JS: top banner marquee (two messages), white header with red "Black Friday", dark denim hero drawn with CSS gradients and an inline SVG four-lobed logo, three product rows with "Quick buy", the Fall/Winter tiles, the two promo tiles, the "Joy is a Power Move" tile, newsletter and footer. Hash routes `#/pricing`, `#/about`, `#/blog`, `#/contact`, `#/careers` show the shared 404 view ("Page not found", "Must-Haves" with DKK prices). The cookie dialog opens on load, locks scrolling, and closes with "DECLINE ALL" or "ACCEPT ALL" (session storage).

## Verify
- Every text, price and colour name matches §4–§9 verbatim; "-70%" / "-50%" badges and "Final Sale Item" labels are present on the first row.
- No copyright line, no statistics section, no loader.
- The cookie dialog appears on load and locks scrolling until dismissed.
- The 404 routes show the DKK prices unchanged; the homepage uses "$" only.
- No `<video>`, no external requests, no http(s) URLs.
