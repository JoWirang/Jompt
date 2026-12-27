---
title: Meridian Carry — Luggage Built for the Journey
sourceUrl: https://awaytravel.com
siteType: E-commerce
author: tole
tags: luggage, e-commerce, product-carousel, mega-menu, editorial-commerce
---

# Meridian Carry — Luggage Built for the Journey

## Role

You are a senior front-end engineer building a polished, production-feeling e-commerce homepage for a fictional premium luggage and travel-goods label. Reproduce the structure, rhythm, density, and interaction character described below with entirely fictional brand, product names, copy, prices, and imagery placeholders. Do not copy any real brand, product line, slogan, review, store address, or person.

## Goal

Build a single-page storefront homepage that sells hard-shell suitcases, soft bags, and travel accessories. The page must feel calm, warm, and editorial rather than discount-driven, even though a seasonal sale leads it: generous off-white space, near-black ink, large quiet product photography placeholders, small uppercase labels, serif display headlines paired with a clean sans, and dense but orderly commerce machinery underneath — mega menus, product tiles with colour swatches and quick-add, carousels, a bundle builder, service promises, press quotes, a newsletter block, and a deep footer. A visitor should be able to browse categories, compare sizes, pick a colour, quick-add a product, open search, open the cart drawer, and join the mailing list, all as front-end interactions with fictional data.

## Rules

- Fictionalise everything: brand "Meridian Carry", invented product names, invented prices, invented reviews, invented store cities listed generically, and contact details only on a `.example` domain such as hello@meridiancarry.example.
- Media are labelled placeholder boxes only, each with a short caption describing the intended photograph, for example "[Placeholder: studio shot of a navy hard-shell carry-on on a warm off-white background]". Never hotlink real product photography.
- No cookie banner, consent wall, chat widget, or third-party marketing popup is to be built.
- Keep the palette to the measured colours in §1; do not introduce extra hues except inside placeholder captions describing product colours in words.
- Motion timings come only from the §8A Motion Table. Anything marked "not recorded" must be implemented with a restrained default or left static; never present an invented millisecond value as measured.
- All interactive controls need visible focus states, aria labels where the label is an icon, and keyboard-operable menus, drawers, and carousels.
- Prices, ratings, review counts, and colour counts are fictional sample data rendered from a small in-page data array, not hard-coded into markup one by one.

# Replica Specification

## §1 Palette and type

Measured palette, seven colours maximum, recomputed from the homepage markup and its own linked stylesheets only:

- Ink near-black `#111111` — primary text, header wordmark, buttons, footer text.
- Pure white `#ffffff` — page background behind product tiles, drawer surfaces, button text on ink.
- Warm paper `#faf9f6` — alternating section background, hero ground, newsletter ground.
- Soft charcoal `#141313` — secondary dark surface, announcement bar text on light ground, hover states.
- Mid grey `#b8b8b8` — hairline borders, disabled states, swatch rings, dividers.
- Sand `#f7f4f1` — category card ground, bundle section ground, placeholder box fill.
- Muted grey `#666666` — secondary copy, captions, rating counts, footer secondary links.

Product colours (navy, olive, coast blue, blush, salt white, jet black, dune taupe and similar) appear only as small circular swatches and inside placeholder captions; describe them in words and use approximate swatch fills as decoration, not as brand palette.

Typography by character, no proprietary names: a humanist grotesque sans for UI, navigation, prices, and body copy, set tight with modest line-height; an elegant high-contrast serif for large display headlines and section titles, regular weight, tight leading, sentence case; and a small monospace or letterspaced uppercase sans for eyebrow labels, badges, and sale tags. Headline scale is restrained: the hero headline is large but not billboard-sized, section titles sit around a comfortable editorial size, product names are small sans at medium weight, and prices match product-name size. Uppercase micro-labels use wide letter-spacing. Body copy is short, plain, and benefit-led.

Layout character: full-bleed sections alternating white and warm paper, a centred content column with wide side margins on desktop, hairline dividers instead of heavy cards, product tiles with square-ish image areas on very light grounds, and almost no drop shadows except on drawers, menus, and the sticky header after scrolling.

## §2 Announcement bar and header

A slim announcement bar sits above the header with three rotating messages, for example a gift-card reminder, a store-visit invitation, and a seasonal sale note with an asterisked terms line. Only one message shows at a time on narrow screens; the rotation timing is not recorded, so cross-fade gently or show the first message statically. Each message is a link with a short underlined call to action.

The header is sticky, white, with a hairline bottom border. Left: a "Store" / store-picker control and a help link. Centre-left or centre: the fictional wordmark in spaced uppercase sans. Primary navigation: Sale, Best Sellers, Luggage, Bags, Accessories, New Arrivals. Right: search icon, account link, and cart button with an item count. On scroll the header compacts slightly and gains a subtle shadow; the exact compaction timing is not recorded.

Hovering or focusing Luggage, Bags, Accessories, or New Arrivals opens a full-width mega menu panel under the header. Each panel is a multi-column layout: a "shop by size" or "shop by category" column, a "shop by style" column, a "featured" column with collection links and small "New" tags, and a large editorial placeholder image on the right with a caption and a sale badge where relevant. Links are small sans, ink on white, with a quiet underline or colour shift on hover. The panel must close on Escape, on focus leaving, and when the pointer leaves both trigger and panel. A country/region selector (United States, Canada, United Kingdom as fictional shipping regions) lives in the header or footer and opens a small dialog explaining that choosing a region refreshes the page; selecting one updates the label only.

## §3 Hero — seasonal sale

The hero is a wide editorial banner on warm paper: a large placeholder photograph of a row of hard-shell suitcases in muted colours against a studio backdrop, with copy overlaid or set beside it depending on width. Eyebrow: "THE ARCHIVE SALE" in letterspaced uppercase. Headline: a short serif line such as "Save up to 40%" set large, followed by one sentence explaining that well-loved styles are reduced for a limited time. Primary button: solid ink pill or rectangle labelled "Shop now" in white uppercase micro-type. A footnote line reads "*Terms and exclusions apply." with a "See terms" link. Keep the hero calm: no countdown timer, no flashing badges, no carousel of competing offers.

## §4 Most-wanted product rail

Section eyebrow "THE MOST WANTED GIFTS", serif title "Designed for the journey ahead.", and one supporting sentence about award-winning luggage and bags designed for travel. Below, a horizontally scrollable rail (or grid that becomes a rail) of product tiles. Each tile contains: a square placeholder image with a caption naming the product and colour; an optional badge such as "New", "Almost gone", or "Top gift"; the product name in small medium sans; a star rating with a fictional review count in parentheses; price, with a struck-through regular price and a sale price where reduced, labelled for screen readers as "Regular price" and "Sale price"; "in N colours" text; a row of circular colour swatches with the selected colour name shown as "Colour: Navy Blue"; and an "Add to cart" quick-add button that appears on hover on desktop and is always reachable on touch. Selecting a swatch updates the colour name, the placeholder caption, and the swatch ring, and the swatch scales down briefly when selected (see §8A). Sample fictional products: "The Bigger Carry-On Meridian" at $289, "Topside Cabin Case" at $342, "The Medium Flex Case" at $338, "Compression Packing Cubes" at $74, "The Large Checked Case" at $319, "Triple Zip Duffle" at $212, "The Commuter Backpack" at $196, "Signature Weekender" at $238. Rail arrows or drag scrolling move the rail by one tile group; arrow behaviour timing is not recorded.

## §5 Gift card and store visit split

A two-column block on white. Left column: serif title "Need it today? Send a gift card.", one sentence praising the recipient's taste and the sender's timing, and a solid ink button "Send a gift card", with a placeholder image of a gift card beside folded travel clothing. Right column: serif title "Stop by for last-minute gifts", one sentence about same-day courier, gifting help, and in-store savings, and an outlined button "Find your store", with a placeholder image of a bright retail interior with suitcases on shelves. On mobile the columns stack, image first, then copy.

## §6 Category trio

Eyebrow "Travel essentials", serif title "Gifts for the journey". Three large category cards in a row: "Shop luggage" with a small "Up to 40% off*" tag, "Shop bags", and "Shop accessories", each a tall placeholder photograph with the label and a circular arrow button overlaid at the bottom. Hovering a card lifts or scales the image very slightly; the exact hover timing is not recorded, so keep it subtle. Cards stack vertically on mobile with a shorter aspect ratio.

## §7 System / bundle section

On a sand ground, serif title "A system for the way you actually travel." with a sentence explaining that companion bags and accessories are designed to work together. Below is a bundle builder: a large placeholder image of a suitcase with a companion bag attached, beside a selectable list of add-on products — for example a slim commuter backpack, a large toiletry bag, and a checked case — each with a thumbnail placeholder, name, colour name, price with any reduction, and an "Add to cart" button. A running total updates as items are added, and added items show a clear selected state. A "New" badge marks the newest add-on. Keep the builder honest front-end state: no checkout, no payment fields.

## §8 Reasons carousel

Serif title "Reasons to travel with Meridian". A carousel or horizontally scrolling row of six service-promise cards, each with a small icon placeholder, a short title, and two sentences: lifetime repair coverage for the life of the suitcase; engineered and tested by experts before it earns the name; sixteen stores across three countries designed to prepare travellers for the road; free shipping on luggage orders and free returns and exchanges for the first 100 days; personalisation options such as monogramming and charms; and a pre-loved programme selling refreshed cases ready for more miles. Cards are white on warm paper with hairline borders. Prev/next controls and dot or progress indication are included; slide timing is in §8A, and auto-advance interval is not recorded.

## §9 Brand message and press quotes

A centred brand statement on warm paper: serif headline "Built for what travel does to you." and a paragraph about a decade of travel leading to a new generation of luggage built around movement, utility, and protection. Beneath it, three press-quote cards with fictional publication-style attributions written generically, for example "A leading travel magazine" rather than any real title: one praising reliability trip after trip, one praising impact-resistant shells and smooth 360-degree wheels, and one praising the structure of the hard-sided carry-on. Include a small award-badge placeholder such as "[Placeholder: award rosette badge, 2025]" without naming any real awarding body. Quotes are serif, centred, with generous line-height, presented as a rotating carousel with small pill-shaped pagination bullets whose active state widens (timing in §8A); the rotation interval is not recorded.

## §10 Newsletter, store finder strip, and footer

Newsletter block on warm paper: serif title "Stay in the know", one sentence inviting sign-up for product launches and events, an email input labelled "Email address", and a solid ink "Subscribe" button. Under it, small print acknowledging a privacy policy and terms, with an unsubscribe-anytime note. Submitting a valid fictional email shows an inline success message; invalid input shows an inline error. No real submission occurs.

A store strip headed "Visit us in person" with "Your closest store:" and a generic fictional store entry such as "Meridian Carry — Example Street, Austin" plus a `.example` contact link; do not reproduce real addresses or phone numbers. A "Back to top" button appears near the footer and smooth-scrolls to the top; its scroll timing is not recorded.

Footer on white with hairline top border, four link columns: Shop (shop all, gift concierge, gift guide, pre-owned, corporate gifting, back in stock, gift card), About (our stores, the Meridian difference, lifetime coverage, quality testing, refer a friend, careers, blog, press, community discounts, sitemap), Get Help (order tracking, returns and exchanges, make a claim, how-to guides, set your lock, all FAQs, contact us), and Legal (terms of use, mobile terms, accessibility statement, reseller policy, patents). Column headings are uppercase micro-labels; on mobile each column becomes an accordion with a plus/minus toggle. Bottom row: copyright line with the fictional brand and year, privacy policy link, "Your privacy" link, and the country/region selector. Footer links are placeholders pointing to "#" or `.example` URLs.

## §11 Search, cart drawer, mobile menu, and dialogs

Search opens a full-width panel or dialog under the header with a large input placeholder "Type what you are looking for…", a clear button, popular-search chips, and a close button. Typing filters the fictional product data and shows matching tiles; an empty result shows a polite no-results message.

The cart is a right-hand drawer: heading, line items with thumbnail placeholders, colour, quantity steppers, remove buttons, subtotal, and a checkout button that is decorative. An empty cart shows an empty-state message and a "Continue shopping" button. Adding a product from any tile or the bundle builder opens or updates the drawer and increments the header count, with a brief "Item added" confirmation. A warranty upsell card inside the drawer offers extended coverage with "Add" and "View cart" actions, fictional copy only.

Mobile menu is a full-screen panel sliding from the left: top-level items Sale, Best Sellers, Luggage, Bags, Accessories, New Arrivals, Our Stores; tapping a category drills into a sub-panel with a "Back to main menu" control and grouped links mirroring the mega menu. Dialogs (region selector, shipping information) use a dimmed backdrop, focus trapping, and Escape to close. Backdrop and panel transitions use the measured dialog timings in §8A where applicable.

## §8A Motion Table

Evidence priority: rendered capture first, then measured stylesheet values, then script literals, then live impression. Unobserved motion is "not recorded" and no millisecond value is invented for it.

| Trigger | Element | Effect | Duration / easing | Evidence |
|---|---|---|---|---|
| Scroll into view | Brand-message eyebrow and headline text | Opacity fade with transform rise | 800ms ease | Rendered capture, desktop and mobile |
| Load | Header logo video | Opacity fade | 200ms ease-out | Rendered capture, desktop and mobile |
| Hover | Hero primary button | Background-colour and colour shift | 200ms ease-in-out | Rendered capture, desktop and mobile |
| Auto-rotate / prev-next click | Announcement bar message | Opacity cross-fade; bar background and text colour shift | 300ms ease | Rendered capture, desktop and mobile |
| Scroll / swipe / arrow | Product and reasons carousel track | Transform slide | 300ms ease (track); slide transform and opacity 350ms ease | Rendered capture, desktop and mobile |
| Auto-advance / bullet click | Press-quote pagination bullets | Width and background-colour change on active bullet | 200ms ease | Rendered capture, desktop and mobile |
| Scroll into view | Deferred video poster overlay | Opacity fade | 300ms ease | Rendered capture, desktop and mobile |
| Hover / focus | Navigation link, footer link, text link | Colour or underline shift | 150ms–300ms, cubic-bezier(0.4, 0, 0.2, 1) | Measured stylesheet transitions: all .15s and all .3s with that curve |
| Hover | Product tile image / category card image | Slight scale or lift | transform .3s ease-out | Measured stylesheet transition |
| Hover | Quick-add button on tile | Opacity fade in | opacity .3s ease | Measured stylesheet transition |
| Select | Colour swatch | Swatch scales to 75% when selected | 300ms ease | Script literal: transition with scale-75 and duration-300 |
| Open / close | Dialog and backdrop | Opacity, transform, and overlay transition with discrete display handling | 300ms; backdrop delay 100ms in one variant, 500ms delay with 700ms duration in another | Script-embedded dialog styles |
| Open / close | Search dialog backdrop | Visibility/opacity/display transition | 200ms with 100ms delay | Script-embedded dialog styles |
| Open | Mobile menu items | Fade-up entrance | .3s ease-out, both fill | Measured stylesheet keyframe animation |
| Add to cart | Cart drawer confirmation | Swipe-in, then swipe-out | .4s ease-out forwards in; .2s ease-out forwards out | Measured stylesheet keyframe animations |
| Loading | Spinner / preloader | Rotation, infinite | 1s linear infinite; one spinner variant .75s step-end infinite | Measured stylesheet; loading artifact, not brand motion |
| Scroll | Header compaction, scroll progress | Compact header / progress indication | not recorded | Script present, timing not measured |
| Rotate | Announcement messages | Interval between rotations | not recorded | Cross-fade timed above; interval not measured |
| Click | Product rail arrows specifically | Rail translates by tile group | not recorded | Carousel track timing measured above; rail arrow step not isolated |
| Hover | Mega menu panel open/close | Panel fade/slide | not recorded | Panel exists; timing not measured |
| Click | Back to top | Smooth scroll to top | not recorded | Control exists; timing not measured |

Reduced-motion preference must disable non-essential animation and smooth scrolling.

## Responsive

Desktop capture at 1440×900 and mobile capture at 390×844 were the reference viewports; intermediate widths were not separately verified, so breakpoints below are implementation guidance, not measured fact. At desktop width: mega menus, three-across category cards, two-column gift/store split, multi-column footer, hover-revealed quick-add. At mobile width: hamburger menu with drill-down panels, stacked split block, stacked category cards, product rail remains horizontally scrollable with snap, footer columns become accordions, announcement bar shows one message, and tap targets are at least 44px. Product tiles keep square image areas at every width. The header wordmark stays centred or left-aligned consistently; cart and search icons remain reachable without horizontal scrolling. Nothing may overflow horizontally except intentional rails.

## What does not exist

No real brand name, logo, product photography, review, award, store address, phone number, or person from the reference site. No checkout, payment, account creation, order tracking backend, live inventory, live pricing, or real email capture. No cookie or consent banner, no chat widget, no exit-intent popup, no countdown timer, and no auto-playing carousel. No blog article pages, product detail pages, or collection pages beyond the homepage sections described; links to them are placeholders. No dark mode.

## Build

Build as a single self-contained page with semantic landmarks: header, nav, main with labelled sections, footer, dialog elements or equivalent for search, region, and cart drawer. Render product tiles, bundle add-ons, and reasons cards from small fictional data arrays. Use CSS custom properties for the seven measured colours and the three type characters. Implement mega menus, mobile drill-down, search filtering, swatch selection, quick-add, cart drawer state with quantities and subtotal, bundle total, newsletter validation, footer accordions, and back-to-top in vanilla script or a small framework, with no external assets. Placeholder media are styled boxes with captions and aspect ratios, labelled for assistive technology. Keep the code tidy enough that a reviewer can map each section of this specification to a component.

## Verify

Check at 1440×900 and 390×844: announcement bar, sticky header, mega menu open/close by pointer and keyboard, hero copy and button, product rail scroll, swatch selection updating colour name and caption, quick-add updating cart count and drawer subtotal, gift/store split stacking, category cards, bundle total updating, reasons carousel controls, press quotes, newsletter success and error states, footer accordions on mobile, search filtering, mobile menu drill-down and back control, region dialog, Escape closing every overlay, visible focus everywhere, reduced-motion behaviour, and no horizontal overflow outside rails. Confirm every colour used matches §1, every timing matches §8A or is marked not recorded, all copy is fictional, and all contact details use a `.example` domain.
