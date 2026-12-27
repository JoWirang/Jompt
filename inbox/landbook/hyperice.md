---
title: Vendra — Recovery Technology for Every Training Day
sourceUrl: https://hyperice.com
siteType: Shopping & Retail
author: tole
tags: ecommerce, recovery-tech, product-carousel, hero-slider, monochrome
---

# Vendra — Recovery Technology for Every Training Day

## Role

You are a front-end developer building a single-page e-commerce homepage for Vendra, a fictional recovery-technology brand selling air-compression boots, percussion massage guns, heated wearables, contrast-therapy wraps and vibration rollers. Build one self-contained page with labelled placeholder boxes wherever photography or video would sit. Every brand name, product name, headline, price and person in this specification is invented for the build; do not substitute any real company, product line, retailer or athlete.

## Goal

Recreate the feel of a premium, commerce-first recovery storefront during a seasonal sale: a rotating announcement bar, a slim sticky header with mega-menu navigation, a full-bleed auto-rotating hero slider with bottom-left copy and pill call-to-action buttons, then a long stack of shoppable sections — a deals product carousel, two split promotional banners, a shop-by-therapy category carousel, a second product carousel, a bundles carousel, a four-cell value-proposition strip, and a dark newsletter footer. The page should feel quiet and confident: mostly white and warm off-white surfaces, black text, pill buttons, small type, generous product imagery, and motion that is smooth rather than showy. Nothing on the page should look like a landing-page poster; it is a working shop front whose job is to move a visitor from a hero slide into a product card.

## Rules

- One page only. Navigation, search, cart and footer links are present as interface elements, but they do not need real destinations; use placeholder links on the `.example` domain or in-page anchors.
- All media are labelled placeholder boxes (for example "Placeholder: athlete wearing compression boots, full-bleed hero image"). No external images, no stock photography, no embedded video files; where a slide is described as video, use a placeholder box with a subtle slow zoom so the layout reads the same.
- Fictional copy and fictional prices throughout. Prices are shown as a sale price with a struck-through regular price where specified.
- No cookie banner, consent bar, newsletter pop-up, chat widget or promotional modal of any kind.
- Email addresses and links, if shown, use the `.example` domain only (for example `hello@vendra.example`).
- Keep the interface monochrome. Colour comes only from the placeholder media areas, which should be rendered as soft neutral gradients with a label, not as saturated colour blocks.
- Buttons are fully rounded pills. Product and category cards use only a very small corner radius. No drop shadows except a soft blur behind small circular carousel arrows.
- Respect `prefers-reduced-motion`: disable auto-rotation, reveal translations and hover scaling, and show all content in its resting state.

## Replica Specification

## §1 Palette and type

Measured palette, seven values maximum, used exactly as listed:

- Page background and light surfaces: `#ffffff`
- Primary text, primary button fill, dark section background: `#000000`
- Warm off-white panel and card-media background: `#f7f5f5`
- Secondary text and primary-button hover fill: `#505050`
- Footer background: `#212121`
- Hairline borders and inactive slider track: `#dfdfdf`
- Disabled text and muted footer detail: `#979797`

Everything else is derived from those values with opacity: black at roughly 80 percent for scrims over hero media, white at 20–40 percent for translucent header and arrow fills, and black at 30 percent for border lines on light panels. There is no accent colour; a sale badge, a price and a call to action are all black, white or grey. Placeholder media boxes may use a gentle vertical gradient between the warm off-white and a slightly deeper neutral grey so cards do not look empty, but the gradient must stay inside the palette family.

Type is a single neutral grotesque sans-serif in two weights only: regular (400) for body copy and medium (500) for headings, prices and buttons. Describe it by character, not by name: even stroke weight, closed apertures, tabular-feeling numerals, tight letter-spacing of about -0.01em on headings and none on body text. Headings are sentence case, never uppercase, and never larger than about 32px even in the hero — the hero headline sits in the 24–32px fluid range with a 1.15 line-height, which is the single most distinctive typographic choice on the page: the imagery is huge, the words are small. Section headings use the same scale. Body copy is 14px with a 1.4 line-height; small labels, badges and footer links are 12–13px; product-card titles are about 18px medium with a 1.2 line-height. Buttons are 14px medium inside a 40px-tall pill. Announcement-bar text is 12–13px centred. Prices are medium weight, with the regular price struck through in secondary grey.

Layout rhythm: a narrow page margin (roughly 16px on mobile, 24–40px on desktop), 10px gaps between carousel slides, and large vertical spacing between sections (about 64–96px on desktop, 40–56px on mobile). Content is full-bleed; there is no centred max-width column for the hero, banners or carousels, although footer link columns sit inside the same page margin.

## §2 Announcement bar

A slim bar, about 36–40px tall, sits above the header in black with white centred text, or white with black text on some slides — keep it black for simplicity. It rotates through four short messages, one visible at a time, each a single centred line that is also a link: "Shop the winter sale", "Order online and pick up in store today", "Use your wellness card at checkout", and "Free shipping on orders over $49". The bar auto-advances every 3000ms and loops; the slide change is a horizontal transform of the track. On narrow screens the text truncates to one line rather than wrapping. The bar is part of the sticky header stack: when the visitor scrolls, the bar slides away and the header pins to the top of the viewport.

## §3 Header, mega menu, search and cart

The header is a slim bar, roughly 56–64px tall, with three zones. Left: the Vendra wordmark in medium-weight lowercase sans, about 20px, linking to the top of the page. Centre-left on desktop: three text navigation items — Shop, Therapy and Explore — each opening a mega-menu panel on hover or focus. Right: Search, Log in and Cart text-and-icon controls, with the cart showing a small item count that starts at zero.

The Shop mega menu is a full-width white panel under the header containing a row of product-family cards, each a small placeholder image with a name and a one-line descriptor: PulseGun (percussion massage), AeroBoot (wearable warm-up and recovery), ContrastWrap (hot, cold, contrast and air compression), AirPulse (dynamic air compression massage), HeatBand (heat and vibration massage), RollForm (vibration rollers), plus plain text links for Gift Cards, Accessories, Outlet, Sale and Shop all. The Therapy menu lists Massage, Warm up, Recovery and Pain relief + tension, with two featured product cards beside the list. The Explore menu lists About us, Recovery room, Retail partners, Gift guide and Blog, with a short descriptive line under the list and a note about wellness-card eligibility. Menu panels fade and shift slightly as they open; the exact opening duration was not recorded, so use the standard 300ms ease described in the motion table and do not invent a more specific figure.

Search opens a full-width overlay panel under the header with a large text input, a close control, a "Popular searches" list of four short terms, and a "Trending products" row of small product cards. Cart opens a right-hand drawer stating that the cart is empty, showing a free-shipping progress line ("Spend $50.00 more to get free shipping") and two suggested product families. Both overlays are interface dressing: they open and close, trap focus politely, and contain no working checkout. On mobile the centre navigation disappears behind a Menu button that opens a full-screen drawer with expandable Shop, Therapy and Explore groups, plus Account and Contact us links at the bottom. The header background starts transparent over the hero on desktop and becomes solid white once the page scrolls or a menu opens; nav text switches from white to black with it. Keep this behaviour simple and robust rather than pixel-perfect.

## §4 Hero slider

The hero is a full-bleed slider directly under the header stack, black behind the media, with a desktop aspect ratio of about 1440 by 750 and a mobile aspect ratio of about 390 by 650, so on a phone it fills most of the first screen. Four slides rotate automatically, looping, with a five-second delay between slides. Each slide is a full-bleed placeholder image or muted looping video placeholder, with copy anchored to the bottom-left inside the page margin: a headline in the 24–32px medium range, one supporting sentence at 14px, and one white pill button with black text. There is no eyebrow label, no slide counter and no large display type.

The four fictional slides are: (1) "The most wonderful time of the year" — "Save up to $240 across the AirPulse line." — button "Shop the AirPulse line"; (2) "Season of giving" — "Gift-ready recovery tech for the athletes on your list." — button "Shop the winter sale"; (3) "The next evolution of AirPulse" — "The same premium compression you love, now with heat." — button "Shop now"; (4) "Your post-training MVP" — "Heat and vibration meet cushioning in an ultra-comfortable recovery slide." — button "Shop the recovery slide". One slide may be a video placeholder (muted, looping, playsinline in spirit) with separate desktop and mobile crops; the others are still-image placeholders showing, in order, an athlete on a couch wearing compression boots, a gift scene, a close-up of a compression control unit, and a person in athletic wear using a heated wrap.

Slider controls: small circular previous/next arrows appear at the sides on hover on desktop (translucent white, blurred backdrop, black chevron), and a row of pagination bullets sits near the bottom; the active bullet stretches into a short pill while inactive bullets stay small dots. On mobile there are no arrows; swiping and the bullets are the controls, plus a small circular play/pause toggle for the auto-rotation. Copy on each slide reveals with the masked rise described in the motion table when the slide becomes active. Dragging or swiping changes slides with the same 300ms track transform; auto-rotation pauses on hover, on focus within, and while the tab is hidden.

## §5 Top deals product carousel

Immediately below the hero, a section headed "Top winter deals" with a right-aligned "Shop all sale" text link, followed by a horizontally scrolling product carousel. On desktop about three and a half cards are visible, so the fourth card is cut off at the right edge to signal scrollability; on mobile about one and a quarter cards are visible. Circular arrow buttons at the top-right of the section scroll the track by one card; the track itself also scrolls natively with the scrollbar hidden. Cards reveal with the slow rise described in the motion table as the section enters the viewport.

Each product card is: a square-ish media area (aspect ratio about 13 by 12) on the warm off-white background with a centred placeholder product render, a small white pill badge in the top-left reading "Wellness-card eligible", then below the media a title at 18px medium, a two-line description at 14px in secondary grey, and a price row with the sale price in black medium and the regular price struck through in grey. The whole card is a link; on hover the media scales very slightly and a second placeholder angle may cross-fade in. Five fictional products: AirPulse Elite Legs, $929.00 against $1,079.00, "Hoseless dynamic air compression for the full leg, no separate control unit."; PulseGun Pro 3, $299.00 against $339.00, "Our most powerful massage gun, six speeds and five head attachments."; AirPulse Elite Hips, $529.00 against $579.00, "Portable compression for hips, IT bands and lower back."; AirPulse Full Body System, $1,249.00 against $1,499.00, "Arms, hips and legs in one circulation-boosting system."; HeatBand Back, $219.00 against $259.00, "Heat and vibration to soothe a sore lower back and release tension."

## §6 Two promotional banners

Two full-width promotional bands follow, stacked with a small gap, each a wide placeholder image with bottom-left copy in the same small-headline style as the hero and one pill button. The first, on a light image, reads "Recover better, for less" with the line "Save on compression technology designed to help tired muscles recharge and come back ready." and a black pill button "Save on AirPulse", followed by a row of small text links naming the compression range: Elite Legs, Elite Hips, AirPulse 3 Legs, AirPulse 3 Lower Body, AirPulse Full Body and AirPulse Go. The second, on a darker image with white copy, reads "Hot. Cold. On sale." with the line "Winter savings on contrast therapy for targeted recovery." and a white pill button "Shop the contrast line", with two small product links beneath: ContrastWrap Knee and ContrastWrap Shoulder. Banner copy reveals with the same masked rise as the hero when each band scrolls into view. On mobile the link rows wrap or scroll horizontally; the banners keep a tall crop so copy never covers the subject of the placeholder.

## §7 Shop by therapy category carousel

A section headed "Shop by therapy" containing a carousel of five large category cards. Desktop shows about two and a half cards; mobile shows just over one. Each card is a tall placeholder photograph (aspect ratio about 350 by 250 on desktop, taller on mobile) with, beneath or overlaid at the bottom, a category name at about 18px medium, a two-sentence explanation at 14px, and a text link with an arrow. The five fictional categories: Air compression — "Dynamic air compression flushes fatigue, boosts circulation and accelerates recovery between and after training." — "Shop AirPulse"; Percussion — "Rapid, targeted pulses drive deep into muscle to release tension and help you move more freely." — "Shop PulseGun"; Contrast — "Alternating heat and cooling with air compression stimulates circulation to reduce soreness." — "Shop ContrastWrap"; Heat — "Consistent, controlled heat loosens tight muscles and increases blood flow to prep the body for movement." — "Shop HeatBand"; Vibration — "High-frequency vibration wakes up muscles, improves activation and enhances range of motion." — "Shop RollForm". Arrow buttons match the product carousel. Cards use the slow reveal; hovering a card scales its media slightly and fades the link arrow in.

## §8 Deep-relief product carousel and bundles

Next, a section headed "Deep muscle relief" with the supporting line "Powerful heat and vibration massage to help increase range of motion and improve mobility." and a "Shop the HeatBand line" link, followed by a product carousel in exactly the same card format as section 5: HeatBand Back, HeatBand Leg and HeatBand Shoulder, each $219.00 against $259.00, and HeatPad Go at $99.00 against $119.00, each with the wellness-card badge. Product descriptions may be omitted in this row so the cards are shorter; title, badge and price row remain.

Then a "Bundle and save" section with a "Shop all" link and a third product carousel of four bundle cards, same format, with fuller descriptions: Warm-Up Pack, $779.00 against $1,029.00, "Prime your body from the ground up with the AeroBoot and the HeatBand Back."; Elite Pack, $1,379.00 against $1,649.00, "The ultimate portable recovery bundle: AirPulse Elite Legs and Elite Hips."; Legacy Pack, $1,149.00 against $1,379.00, "A pro-level bundle with the PulseGun Pro 3, AirPulse 3 Legs and a carry backpack."; HeatPad Go Pack, $149.00 against $179.00, "HeatPad Go with its travel case and a refill pad set." All three carousels share identical arrow, spacing, reveal and hover behaviour; do not invent per-section variations.

## §9 Value propositions

A section headed "Why it is best to buy direct" above a four-cell strip divided by hairline borders. Each cell is centred text with a small line icon above a medium-weight heading and one or two lines of 14px secondary copy: "Wellness-card eligible technology" — "Use your wellness card at checkout."; "Order online, pick up in store" — "Same-day pickup at partner stores near you."; "Free shipping to your door" — "Fast, reliable delivery on all orders over $49."; "30-day returns, 1-year warranty" — "If anything goes wrong, you are covered." On desktop the four cells sit in one row; on mobile they form a two-by-two grid with the hairlines adjusting so no double borders appear. Cells reveal with the slow rise, staggered only by their position entering the viewport, not by an added delay.

## §10 Newsletter and footer

The footer background is the dark grey from the palette, with light grey text. Its top block is a newsletter row: the line "Stay in touch and be notified about our latest tech." beside an email input and a Subscribe pill button, with small print underneath agreeing to a privacy policy and terms of service (placeholder `.example` links). Submitting an empty or malformed address shows an inline error line, "Please enter a valid email address."; a valid submission swaps in a thank-you line. Nothing is actually sent anywhere. A support line sits nearby: "Have any other questions? Our care team is here to help." with a contact link using `support@vendra.example`.

Below that, three link columns — Shop by technology (Percussion, Dynamic air compression, Heat, Contrast, Vibration), Company (About us, Blog, Recovery rooms, Corporate gifting, Retail partners) and Support (Contact us, FAQs, Shipping, Returns, Warranty, Loyalty club) — plus a country/region selector showing a short list of fictionalised region names and a language toggle. A row of five social icons (generic glyphs, no real network logos drawn in detail) sits above or beside the columns. The bottom legal row carries a copyright line for Vendra with the current year, and text links: "Do not sell or share my info", "Your privacy choices", "Privacy policy" and "Terms of service". On mobile the columns become accordions or simply stack; the newsletter input and button stack full-width. The footer content may use the gentle upward parallax described in the motion table as it enters, but it must rest fully visible and readable.

## §8A Motion Table

Evidence priority used for this table: rendered observation first, then measured stylesheet values, then script literals. Anything not observed is marked "not recorded" rather than estimated.

| # | Trigger | Element | Effect | Duration | Delay | Easing |
|---|---------|---------|--------|----------|-------|--------|
| 1 | Auto-advance, looping | Announcement bar track | Horizontal slide to next message | 300ms | 3000ms between slides | ease |
| 2 | Auto-advance, looping | Hero slider track | Horizontal slide to next of four slides | 300ms | 5000ms between slides | ease |
| 3 | Slide becomes active / section enters viewport | Hero and banner headline and supporting line | Masked rise: translateY from 100% to 0, opacity 0.1 to 1 | 500ms | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 4 | Section enters viewport | Product and category carousel cards | Rise: translateY from about 80px to 0, opacity 0.1 to 1 | 1000ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 5 | Section enters viewport | Value-proposition cells | Rise: translateY from about 80px to 0, opacity 0.1 to 1 | 1000ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 6 | Arrow click, swipe or drag | Carousel tracks and slider tracks | Horizontal transform to next position | 300ms | 0ms | ease |
| 7 | Slide change | Pagination bullets | Active bullet width stretches into a pill, inactive shrink to dots | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 8 | Hover | Pill button label | Text roll: label slides up, fades out at midpoint, re-enters from below | 300ms | 0ms | linear |
| 9 | Hover | Pill button | Background and text colour swap (black to grey, or white to off-white) | 150ms | 0ms | ease-in-out |
| 10 | Hover | Product card media | Scale to about 1.02, optional second-angle cross-fade | 300ms | 0ms | ease-in-out |
| 11 | Hover | Text links and nav items | Opacity to about 0.7 or colour to secondary grey | 300ms | 0ms | ease-in-out |
| 12 | Hover | Circular carousel arrows | Fill to black, chevron to white; disabled state fades | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 13 | Scroll | Sticky header | Announcement bar slides away, header pins, background becomes solid | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 14 | Click | Search overlay, cart drawer, mobile menu drawer | Panel or drawer opens with fade and slight shift | 150ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |
| 15 | Load, continuous | Hero video placeholder | Muted looping playback; in the build, a slow scale drift on the placeholder | not recorded | 0ms | not recorded |
| 16 | Hover or focus | Mega-menu panel | Fade and slight downward shift into place | not recorded | not recorded | not recorded |
| 17 | Scroll | Footer block | Gentle upward parallax settle as it enters | not recorded | 0ms | linear |
| 18 | Focus | Email input label | Floating label shrinks and rises | 300ms | 0ms | cubic-bezier(0.4, 0, 0.2, 1) |

General motion character: three duration steps only — fast 300ms for interface feedback, medium 500ms for hero copy, slow 1000ms for card reveals — all sharing the same ease-in-out curve, plus the 150ms button and header micro-transitions. There is no entrance preloader, no marquee, no cursor follower and no scroll-jacking; content below the fold rests at low opacity and offset until its section first enters the viewport, then settles once and stays. Reveals do not replay on scroll-up. The announcement and hero rotations are the only continuous motion besides the hero video placeholder.

## Responsive

Measured breakpoints cluster at 640px, 768px, 1024px, 1280px and 1536px, with 768px and 1024px doing most of the work. Below 1024px the centre navigation and Log in link disappear behind the Menu button and the header becomes logo left, icons right. The hero swaps from the wide 1440-by-750 crop to the tall 390-by-650 crop below 768px, copy stays bottom-left, and arrows are replaced by swipe plus bullets and the play/pause toggle. Product carousel slides are about 80vw wide on mobile (roughly one and a quarter visible) and about 28.6 percent of the track from 768px up (three and a half visible); category slides are about 91vw on mobile and about 39 percent from 768px, capped near 580px on very wide screens. The value-proposition strip goes from four columns to a two-by-two grid below 1024px. Promotional banner link rows wrap or scroll horizontally on mobile. Footer columns stack or accordion below 768px and the newsletter form goes full-width. Hover effects (media scale, text roll, arrow fill) simply do not occur on touch; every control remains tappable at a minimum of about 40px. Exact behaviour between breakpoints beyond these measured rules was not separately verified, so interpolate sensibly rather than claiming pixel fidelity at intermediate widths.

## What does not exist

No product detail page, collection page, checkout, account page or blog article — this is the homepage only, and every link is a placeholder. No real photography, video, logos or social-network artwork; all media are labelled placeholder boxes. No cookie or consent banner, no newsletter pop-up, no chat widget, no exit-intent modal. No search results page; the search overlay is interface dressing. No working cart, quantities, discounts or payment fields. No ratings stars, review counts or testimonial section on this page. No brand-logo strip, press quotes or athlete endorsement row. No colour accent, gradient text, drop shadows on cards, or rounded card corners beyond a few pixels. No preloader, marquee, custom cursor or scroll-jacking. No prices, product names or copy from any real store.

## Build

Build a single self-contained page (one HTML file with embedded styles and script, or a small component tree if the environment prefers it) implementing sections 2 to 10 in order. Use semantic landmarks: header, nav, main, section with headings, footer. Implement the announcement rotation, hero slider, three product carousels and the category carousel with one shared slider routine supporting auto-advance where specified, arrows, bullets, swipe/drag, keyboard arrows when focused, and pause on hover, focus and hidden tab. Implement viewport reveals with an intersection observer adding a single "in view" class; elements start at opacity 0.1 with their specified offset only when scripting is available, so no-script and reduced-motion visitors see everything at rest. Placeholder media are divs with an accessible label, a neutral gradient and centred small text naming the intended image; keep aspect ratios with CSS so layout never shifts. The search overlay, cart drawer and mobile menu are simple toggling panels with Escape-to-close and focus return. The newsletter form validates the email shape locally and swaps in the error or thank-you line without any network request. Keep all copy and prices exactly as specified above; do not add sections.

## Verify

Check at 1440 by 900 and 390 by 844. Confirm: the announcement bar rotates every three seconds and slides away on scroll while the header pins; the hero auto-rotates through four slides at five-second intervals with bottom-left small headlines, pill buttons, stretching pagination bullets and a working pause toggle; hero copy rises with the 500ms delayed reveal on each activation; each carousel shows the correct partial card at the right edge, scrolls by arrow, swipe and drag, and its cards rise once over 1000ms when first seen; product cards show badge, title, description, sale price and struck-through regular price; button labels roll on hover and fills swap in 150ms; the value strip is four across on desktop and two by two on mobile; the footer newsletter validates locally; search, cart and mobile menu open and close cleanly; no cookie banner or pop-up appears at any point; with reduced motion enabled, nothing auto-rotates or translates and all content is visible; keyboard focus is visible on every interactive element; and the page contains no real brand names, no external images and no links outside the `.example` domain.
