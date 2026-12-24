---
title: Noctelle — Precision Colour, Built Shade by Shade
sourceUrl: https://inglotcosmetics.com/en/
siteType: Fashion & Beauty
author: agot
tags: beauty ecommerce, product rails, shade picker, mega menu, monochrome retail
---

# Noctelle — Precision Colour, Built Shade by Shade

## Role

You are a senior front-end engineer building a complete, self-contained, single-page beauty ecommerce homepage for a fictional colour-cosmetics house called Noctelle. You work from this specification alone. Every brand name, product name, shade name, price, quotation, and image in your build is fictional or a labelled placeholder. Do not fetch, hotlink, trace, or imitate any real retailer, logo, photograph, packaging, or copy. Where this specification gives an exact pixel, hex, millisecond, or easing value, use that value. Where it gives a range or says a value was not measured, choose the stated default and do not invent a more precise claim in code comments or visible copy.

## Goal

Build one long, dense, monochrome retail homepage that feels like a professional makeup counter translated to the web: a slim announcement bar, a fixed-feeling header with an oversized category mega menu, a full-bleed campaign hero with a small bouncing scroll cue, tabbed product rails, bestseller and gift-set rails, a foundation feature banner, a press-quotation strip, a trending rail, editorial cards, and a large footer with a newsletter form. The page must sell through shade choice rather than decoration. Product cards therefore carry a badge, a name, a price written in words, a shade count, a row of shade dots, and a clear add-to-bag action. Colour comes from the placeholder product imagery and shade dots; the interface itself stays black, white, and greys.

The finished page should be usable with a keyboard, legible at a 390px-wide mobile viewport with no horizontal overflow, and calm under reduced-motion settings. It is a front-end replica exercise only: no real checkout, no account system, no payment, no search index, and no network calls are required or wanted.

## Rules

1. Fictional everything. The only brand is Noctelle. Product and shade names in this specification are invented for the build; keep them or replace them with equally invented names, never with real ones.
2. No currency symbols and no currency codes anywhere in the page, in visible copy, in attributes, or in code comments. Write every price in words, for example "seventeen" or "twelve point five", followed by the word "units" only if a unit is needed for clarity. Discount badges use percentages only, for example "minus thirty percent".
3. Placeholder media only. Every photograph, campaign image, product shot, swatch texture, and editorial image is a labelled placeholder block, a CSS gradient, or an inline SVG shape with descriptive alternative text such as "Placeholder image: fictional foundation bottle on a pale backdrop". Never use a real person's photograph and never imply that a placeholder is a real product photograph.
4. Links are inert. Use fragment links such as "#makeup" or placeholder addresses on the reserved example domain, written so that such an address is never the final token of a sentence; follow it with a comma, a closing parenthesis, or more words. Buttons that would open a cart, search, account, or shade drawer may open a small in-page panel, but must not navigate away or submit anything.
5. Exact motion values win. Implement the durations, delays, staggers, and easings in the motion table exactly as written. Distinguish rendered easing from declared easing where the table does. Do not add decorative animation that is not in the table.
6. Reduced motion is a first-class state, not an afterthought. Under a reduced-motion preference, stop the scroll-cue bounce, remove rail and menu transitions, and make every state change instant while keeping all content reachable.
7. Accessibility is part of the design. Visible focus outlines, labelled controls, sufficient contrast, a logical heading order, and shade dots that are buttons with text labels are required. Colour alone must never be the only signal for a selected shade, a badge, or an error.
8. Self-contained output. One HTML document with embedded style and script, or a small component tree with no external assets, is acceptable. No web font download is required; use the local font stack named in the palette and type section so the page renders identically offline.

# Replica Specification

## §1 Palette and type

### Palette

The interface is a strict monochrome system measured from the source stylesheets. Use these exact values:

- Ink black: `#000000` for primary text, the header wordmark, primary buttons, badges, and footer headings.
- Paper white: `#ffffff` for the page background, card background, header background once scrolled, and text on black.
- Hairline grey: `#e5e5e5` for card borders, rail dividers, footer rules, and input borders. This is the most common border colour in the measured CSS and should be your default divider.
- Mid grey text: `#616161` for secondary copy, shade counts, meta lines, and footer links.
- Soft grey text: `#7a7a7a` for captions, dates, and disabled-looking meta text that is still readable.
- Charcoal: `#232323` and `#202020` for near-black panels, the announcement bar if you choose a dark variant, and hover states that must differ from pure black.
- Pale panel: `#f6f6f6` for alternating section backgrounds, the newsletter block, and placeholder image fields.
- Pale rule: `#ebebeb` and `#f0f0f0` for inner dividers inside cards and menus.
- Input border grey: `#e8e8e8` for form fields at rest.
- Placeholder accent blue: `#24b9d7` appears in the source only inside third-party widget styles; do not use it in the Noctelle interface. It is recorded here so you know it was measured and deliberately excluded.
- Sale accent: use black badges with white text for discounts and a white badge with a black border for "New". Do not introduce a red sale colour; the measured design keeps sale signalling monochrome.
- Shade dots: fictional cosmetic shades may use warm browns, rose, plum, nude, and black fills. Each dot is a flat circle with a one-pixel `#e5e5e5` ring; the selected dot gains a two-pixel `#000000` outer ring offset by two pixels so selection is visible without relying on fill colour.

Placeholder imagery uses flat `#f6f6f6` and `#ebebeb` fields with a centred `#616161` label; hero placeholders may use `#232323` with white text so the scroll cue stays legible.

### Type

- Primary family: a geometric humanist sans in the spirit of the measured stack, declared as `"Poppins", "Avenir Next", "Segoe UI", Arial, sans-serif`. If Poppins is unavailable locally, the fallbacks are correct behaviour; do not download it.
- Wordmark: uppercase, letter-spacing of 0.32em, weight 600, size 22px on desktop and 18px on mobile, colour `#000000`.
- Navigation labels: 13px, weight 500, uppercase for top-level categories, letter-spacing 0.04em, colour `#000000`; dropdown links are 14px, weight 400, sentence case, colour `#232323`.
- Hero headline: 44px desktop, 30px at or below 767px, line-height 1.12, weight 600, colour `#ffffff` over the dark placeholder or `#000000` over a pale one. Keep the headline to two lines at desktop width.
- Section headings: 28px desktop, 22px mobile, weight 600, line-height 1.2, colour `#000000`, with a short meta line beneath in 14px `#616161` where specified.
- Product names: 15px, weight 500, line-height 1.35, colour `#000000`, clamped to two lines with a reserved minimum height so cards in a rail align.
- Prices: 15px, weight 600 for the current price; a struck-through former price, when present, is 14px, weight 400, colour `#7a7a7a`.
- Shade counts and meta: 13px, weight 400, colour `#616161`.
- Buttons: 12px, weight 500, uppercase, letter-spacing 0.08em. Primary buttons are 50px tall in forms and 44px tall on cards, black background, white text, square corners. The measured design uses square corners almost everywhere; do not round cards, buttons, inputs, or badges. The only circles are shade dots, carousel arrows if you make them round, and icon buttons.
- Body copy: 15px, line-height 1.55, colour `#232323`.
- Footer headings: 14px, weight 600, uppercase, letter-spacing 0.06em. Footer links: 14px, weight 400, colour `#616161`, darkening to `#000000` on hover and focus.
- Scroll cue label: 14px, weight 400, line-height 20px, colour `#ffffff`, with a subtle text shadow of `0 1px 3px rgba(0,0,0,0.35)` over the hero placeholder.

### Layout constants

- Page background `#ffffff`; content rails use 24px side padding on desktop, 16px at or below 767px.
- Header height: 64px for the main bar, sitting below a 40px announcement bar at rest. The measured header is fixed with its main bar offset 40px from the top before scrolling; your build may use a sticky header with the same heights, provided the scroll-state transition in the motion table still reads clearly.
- Product card width in rails: 280px desktop, 240px at tablet widths, 72vw with a 260px maximum on mobile, with 20px gaps between cards.
- Card image field: aspect ratio 1 to 1, background `#f6f6f6`, one-pixel `#e5e5e5` border.
- Section vertical padding: 64px top and bottom on desktop, 40px on mobile, unless a section below says otherwise.
- Hairlines: one pixel, `#e5e5e5`, full-bleed between major sections.

## §2 Announcement bar and header

The page opens with a 40px announcement bar. It carries one centred line of fictional campaign copy, for example "The Winter Velvet edit has arrived — explore the limited collection", followed by a text link labelled "Check it out". Keep the bar monochrome: white background with black text and a bottom hairline, or black background with white text; choose white to match the measured light header. The bar is not dismissible in this specification and contains no countdown timer, because none was verified as a timed element.

Below it sits the header. On the left, a language selector reading "Language: English" with a small chevron; in the centre-left, the Noctelle wordmark; on the right, search, sign-in, and cart actions, with the cart labelled "Cart (0)". On desktop the category navigation sits in the same visual band or directly beneath it: Makeup, Skincare, New Arrivals, Sale, Sets, and Blog. Each of Makeup and Skincare opens a mega menu. The Makeup menu is a wide white panel with columns for Lips, Eyes, Brows, Face, Nails, Palette System, Brushes, and Accessories, each column headed by its category name and listing four to seven fictional subcategories, ending with an "all products" link for that column. The Skincare menu is narrower, with columns for Creams, Serums, Makeup Removal, and Eye Patches. Sale and Sets are plain links with no panel. Blog opens a small panel with Category, Get the Look, Product, Events, and Promotions, plus two short fictional article teasers.

Mega menus open on hover for pointer users and on click or Enter for keyboard users, close on Escape, and return focus to the trigger. Only one panel is open at a time. Panels have a white background, a one-pixel `#e5e5e5` border, a soft shadow, 24px padding, and column headings in 13px uppercase weight 600. Do not animate panel height; use the opacity and visibility behaviour described in the motion table.

A cart drawer may be included as an in-page panel: heading "Your Cart", empty-state line "Your bag is empty", total "zero units", and inert "View Shopping Bag" and "Checkout" actions. If present, label it as a dialog, trap focus, and close on Escape.

## §3 Hero campaign slider

The hero is a full-bleed campaign slider occupying roughly the first viewport below the header, with a minimum height of 560px on desktop and 420px on mobile. Each slide is a labelled placeholder field with a short fictional campaign line, one supporting sentence, and one call to action. The first slide promotes a limited seasonal collection: eyebrow "Limited collection", headline "Sweet beauty essentials, made precise", supporting line "Warm biscuit, cinnamon, and cocoa tones for face, lips, and body", action "Check it out". A second slide may promote a shade-finder tool and a third a foundation launch; three slides are enough. Slides advance only by user action through previous and next arrows and dot indicators in this build; do not add autoplay, because no autoplay interval was verified for the hero and inventing one would misrepresent the motion record.

At the bottom centre of the hero, on viewports wider than 1024px only, sits the scroll cue: the word "Scroll" above a thin downward arrow drawn as inline SVG, 16px wide and 27px tall, white stroke, no fill. The cue is a real button with the accessible label "Scroll to the next section"; activating it smooth-scrolls to the first product rail, or jumps instantly under reduced motion. Below 1025px the cue is display-none, exactly as measured. The arrow bounces continuously; the precise timing is in the motion table and is one of the few animations confirmed in rendered capture, so implement it faithfully and do not add a fade.

## §4 Tabbed product rail

Directly after the hero, a tabbed rail headed by the tabs "New arrivals", "Bestsellers", "Sale", and "Sets", with "New arrivals" selected on load. Selecting a tab swaps the rail contents without a page reload and moves the selected underline, a two-pixel black rule, to the active tab. Each rail shows at least eight fictional products in a horizontally scrollable row with previous and next arrow buttons at the right of the heading row. Arrows scroll the rail by one card width plus gap. The rail itself uses native horizontal scrolling with scroll snap on cards; do not build a transform-based carousel for this section, because the measured behaviour is consistent with a scrollable rail and arrows.

Product cards in every rail share one anatomy. Top: square placeholder image with an optional badge at the top-left ("New", "Sold out", or a percentage badge such as "minus thirty percent") and a wishlist heart button at the top-right that requires sign-in and therefore opens a small notice reading "Sign in to add the product to your favourites" with Cancel and Sign in actions. Middle: product name, price in words, and, where a former price exists, the struck-through former price. Below the price: a "Select Shade" label, the shade names or numbers for the first few shades, a row of shade dots, and the line "Available in N shades" with the true count for that fictional product. Bottom: an "Add to bag" button, full card width, 44px tall, black with white uppercase text; sold-out cards replace it with a disabled "Sold out" button and a "Notify me when available" text action.

Seed the New arrivals rail with fictional products in the measured spirit: a face and body mist in three warm shades, a brush set in a tube, a lip gloss in three butter shades, a face blush in three cream shades, a long-wearing two-in-one foundation and concealer in thirty-six shades, a shimmer eyeshadow in six glam shades, a creamy eyeliner in ten shades, a plumping lip balm in three shades, a tinted lip balm in eight shades, and a glazed liquid lipstick in twelve shades. Prices in words should sit in a plausible band, roughly twelve to thirty-five units, and shade counts must match the dots or the stated count where dots are truncated with a plus indicator.

## §5 Bestsellers and sets rails

The bestsellers rail repeats the card anatomy with a different fictional assortment: a matte eyeshadow refill with a very large shade count, a gel eyeliner, a mixing medium, a radiant blush, a lip primer, and a nail buffer, mixing percentage badges with plain prices. The sets rail shows boxed fictional sets: a skincare retreat set, a skin balance set, an eye makeup set, a brush set in a case, and a face palette set, each with a simple "Add to bag" action and no shade selector, because sets have no shades. Headings for these rails are "Bestsellers" and "Sets" with the same arrow controls as the tabbed rail. Keep the three rails visually identical in card size and spacing; variety comes from badges and shade counts, not from layout changes.

## §6 Foundation feature banner

A full-width feature banner promotes one hero product: a two-in-one foundation and concealer. Left side, text: eyebrow "New", headline "Velvet coverage, twelve-hour wear", three short benefit lines covering a velvet matte finish, waterproof wear, and a thirty-six-shade range, and a "Check out" action. Right side, a large labelled placeholder image of a fictional foundation bottle with a row of foundation shade dots running from fair to deep beneath it. The banner background is `#f6f6f6` with black text, or black with white text if you need contrast against the surrounding white rails; either is acceptable provided the shade dots remain visible. This banner is static: no parallax, no reveal animation beyond the general rules in the motion table.

## §7 Press quotations and trending rail

A press strip headed "As seen in" presents four short fictional quotations attributed to invented publication names, each quotation two to three sentences praising a fictional product quality such as hydration, pigment, or shade range. Quotations are set in 16px italic-free body text with the publication name in 13px uppercase beneath. Do not use real publication names or real quotations. On desktop the four quotations sit in a row separated by hairlines; on mobile they stack.

Below it, a "Trending now" rail repeats the product card anatomy with a third fictional assortment, reusing the seasonal mist, gloss, blush, eyeshadow, eyeliner, lip pencil, foundation, and matte refill so the page feels like one coherent catalogue rather than three unrelated shops. Reuse is intentional and matches the measured page, where the same products recur across rails.

## §8 Editorial cards

A "Featured posts" section shows three editorial cards. Each card has a placeholder image, a category line such as "Product" or "Get the look", a date, a headline, a two-sentence excerpt, and a "Read more" link. Fictional headlines should cover a shade-finder launch, a seasonal collection story, and a foundation shade guide. Card images use the hover fade described in the motion table: a second placeholder layer fades in over the first on hover and focus-within. Dates are plain text; do not add relative timestamps.

## §8A Motion Table

Trust order for every row: rendered capture first, then measured CSS, then JavaScript literals. "Rendered" means the animation was observed starting in a real browser engine during capture. "Declared" means the value was read from a stylesheet declaration. Where rendered and declared easing differ, both are given and the rendered value is what the browser actually used. Rows marked untriggered were measured in CSS but were not observed starting during capture; implement them as written, but do not claim they were seen. Every row states its trigger, element, from-to change, duration, delay, stagger, easing, scroll behaviour, library, a free alternative, and the reduced-motion fallback. The free alternative for every row is plain CSS transitions or keyframes plus a small amount of vanilla JavaScript; no animation library is required for any row, and none should be added.

| # | Trigger | Element and from-to | Duration, delay, stagger | Easing | Scroll behaviour | Library and free alternative | Reduced motion | Evidence |
|---|---------|---------------------|--------------------------|--------|------------------|------------------------------|---------------|----------|
| 1 | Page load, continuous | Hero scroll-cue arrow, translateY from 0px to 8px and back to 0px, infinite | 1600ms duration, 0ms delay, no stagger, infinite iterations | Rendered: linear. Declared in CSS: ease-in-out. Implement the declared ease-in-out keyframes; note that capture reported the rendered timing as linear | None; cue is fixed inside the hero and hidden at or below 1024px | Plain CSS keyframes; no library | Animation none; arrow static | Rendered in capture, one event, and declared in CSS with a reduced-motion guard |
| 2 | Scroll from top, header state change | Header bar, top offset, background colour, bottom border colour and width change as the page leaves the top | 250ms duration, 0ms delay, no stagger | ease-in-out, rendered and declared agree | Triggered by scrolling away from and back to the top | Plain CSS transition on the header; free alternative is the same | Instant state change, no transition | Rendered in capture, eight transition events across the four properties |
| 3 | First visit layout settle, load | Header logo column, width, margin-left, padding-left, and margin-top settle to their final values | 330ms duration, 0ms delay, no stagger | ease-in-out | None; load only | Plain CSS transition; the measured logo rule declares all properties at 330ms ease-in-out | Instant final layout | Rendered in capture, twelve events including repeats; declared logo transition matches |
| 4 | Hover or focus-within on editorial card | Editorial card image overlay, opacity from 0 to 1 over the base placeholder | 500ms duration, 0ms delay, no stagger | ease | None | Plain CSS opacity transition; no library | Instant swap or no swap; content unchanged | Rendered in capture, eight opacity events near 500ms; small rendered durations of about 495ms to 500ms are the same transition interrupted and restarted |
| 5 | Slider or panel state change during scroll and hover sweep | Unnamed panel elements, visibility and transform change together | 700ms duration, 0ms delay, no stagger | ease | Observed during the scroll and hover sweep; exact owning component not identified | Plain CSS transition on visibility and transform | Instant | Rendered in capture, six events; element class was not resolved, so apply this timing to mega-menu and drawer panels as the closest matching component and label it as such in a code comment |
| 6 | Hover, focus, active on buttons | Primary and secondary buttons, colour, background colour, border colour, and shadow change | 150ms duration, 0ms delay, no stagger | ease-in-out | None | Plain CSS transition | Instant | Declared in CSS only, untriggered in capture |
| 7 | Panel fade | Fading panels and overlays, opacity from 0 to 1 or 1 to 0 | 150ms duration, 0ms delay, no stagger | linear | None | Plain CSS transition | Instant | Declared in CSS only, untriggered in capture |
| 8 | Hover on top navigation item | Mega-menu panel, opacity and visibility from hidden to visible | 500ms duration, 0ms delay, no stagger | ease-out | None | Plain CSS transition; keep the panel in the accessibility tree only when open | Instant open and close | Declared in CSS only, untriggered in capture; row 5 is the rendered panel timing and takes precedence if the two conflict in your build |
| 9 | Hover on product card | Product card highlighted-information strip, position and opacity reveal beneath the card | 300ms duration, 0ms delay, no stagger | ease, the CSS default where no easing is written | None | Plain CSS transition | Instant reveal | Declared in CSS only, untriggered in capture |
| 10 | Mobile menu toggle at or below 767px | Mobile menu panel, left position and opacity from off-canvas hidden to on-canvas visible | Left 250ms, opacity 500ms, both 0ms delay, no stagger | ease for both properties | None; menu overlays content | Plain CSS transition | Instant | Declared in CSS only, untriggered in capture; mobile behaviour is partly inferred from media queries |
| 11 | Focus and input in form fields | Text inputs, selects, and floating labels, border colour, shadow, label opacity and transform | Inputs 150ms; floating label 100ms; 0ms delay; no stagger | ease-in-out | None | Plain CSS transition | Instant | Declared in CSS only, untriggered in capture |
| 12 | Tab selection in the tabbed rail | Tab underline and rail content swap | No measured duration; use 0ms instant swap with the underline moving instantly | None | Rail scroll position resets to the start on tab change | Vanilla JavaScript; no library | Same instant behaviour | Not measured; do not invent an animated tab transition |
| 13 | Rail arrow activation | Product rail horizontal scroll by one card plus gap | Browser-native smooth scrolling where supported; no measured millisecond value | Browser default | Horizontal only; vertical page scroll unaffected | Native scroll behaviour; free alternative is instant scroll | Instant scroll, no smooth behaviour | Not measured as a timed animation |
| 14 | Scroll cue activation | Page scroll from hero to first rail | Browser-native smooth scrolling where supported; no measured millisecond value | Browser default | Vertical, one viewport approximately | Native scroll behaviour | Instant jump | Behaviour specified; timing not measured |
| 15 | Wishlist, cart, and notify actions | Notice panel and cart drawer open and close | Use row 5 timing, 700ms, for panel visibility and transform; content itself does not animate | ease | None | Plain CSS transition plus focus management in vanilla JavaScript | Instant | Panel timing rendered in capture; the specific drawer was not isolated |

General motion notes. The measured stylesheet census behind this table found transitions concentrated at 150ms, 200ms, 300ms, and 500ms, overwhelmingly ease-in-out or ease, with a small number of linear fades. Keyframed animations in the source are mostly library leftovers for headlines, spinners, placeholders, and a thirty-second running-text marquee whose element was not present on the captured homepage; do not build a marquee, a spinner, a shimmer, or headline letter animations, because none was observed on this page. A reduced-motion block in the source disables the scroll-cue bounce specifically, and framework rules disable several component transitions under reduced motion; your build should do the same for every row above. No JavaScript animation library, spring, stagger, or easing array was found in the homepage scripts that were inspected; slider behaviour is consistent with a conventional carousel script, and this specification deliberately replaces it with native scrolling and user-driven slide changes.

## §9 Footer and newsletter

The footer is a large white area with a top hairline, organised in columns. First column: a short brand line, "Beauty inspired by science", and links for About us, Corporate, Certificates, and Get the Look. Second: Customer service, with Contact us, Shipping and Returns, My account, Promotions, and Discounts. Third: Information, with Terms and conditions, Payment Policy, Privacy Policy, Personal data, and Change cookie settings. Fourth: social links labelled Instagram, TikTok, Facebook, YouTube, and Linkedin as text links, plus a fictional contact block with an invented street address, an invented email address on the reserved example domain followed by a comma and further words so it is never sentence-final, and an invented telephone number clearly formatted as a placeholder. A copyright line reads "Copyright, Noctelle, all rights reserved" with the current year.

A newsletter block sits above or beside the footer columns: heading "Newsletter", line "Stay up to date with Noctelle launches, promotions and makeup trends", an email input labelled "Your email address", a consent checkbox with the line "I have read the information regarding the processing of my personal data in the context of the newsletter", a validation message "Please enter a valid email address" shown only after a failed submit attempt, a consent message "You must agree to the privacy policy to subscribe to the newsletter" shown only when consent is missing, and a "Shop now" or "Subscribe" action that performs client-side validation only and then shows a success message without sending anything. Footer column headings collapse into accordions at or below 767px, with chevron indicators, matching the measured mobile structure.

## Responsive

Breakpoints measured in the source cluster at 479px, 678px, 767px, 768px, 1024px, and 1025px. Implement these behaviours:

- Wider than 1024px: full header with mega menus, hero scroll cue visible, four press quotations in a row, footer columns side by side, product cards 280px wide.
- 768px to 1024px: header compresses, navigation labels shrink or wrap to a second row, scroll cue hidden, press quotations in two columns, product cards 240px wide, hero headline 36px.
- At or below 767px: announcement bar text truncates to one line with ellipsis, header shows wordmark, search, cart, and a menu button; category navigation moves into the mobile menu panel described in the motion table; hero minimum height 420px and headline 30px; rails show one full card plus a peek of the next at 72vw card width; press quotations stack; footer columns become accordions; newsletter form stacks with a full-width input and button.
- At or below 479px: side padding 16px, section headings 22px, shade dot rows may wrap to two lines, and the add-to-bag button remains 44px tall for touch.
- No horizontal page overflow at 390px width. Rails scroll internally; the page itself must not. This was confirmed in capture at a 390px viewport, where the document scroll width matched the viewport width.
- Touch targets are at least 44px in their smaller dimension for arrows, dots, wishlist, and menu controls, even where the visual dot is smaller; pad the button, not the dot.

Mobile behaviour in this specification is partly inferred from media queries and the captured mobile viewport rather than from operating every control on a real device. Where a mobile detail is not stated, choose the simplest layout that preserves content order and the monochrome system.

## What does not exist

Do not build any of the following, because they were not verified on the captured homepage or are outside this exercise: a working checkout or payment flow; real account registration or sign-in; a real search index or autocomplete results; a running-text marquee; a loading spinner, skeleton screen, or shimmer placeholder as a designed feature; autoplay hero rotation; parallax scrolling; scroll-triggered reveal animations on sections or cards; a cookie-consent banner with animated entry; live chat; currency conversion or a currency selector that changes prices; real product photography, real packaging, or real shade names; a store locator map; or any analytics, tracking, or third-party widget. If a control implies one of these, make it inert or show a small in-page notice instead.

## Build

Build in this order. First, the document skeleton with landmarks: announcement bar, header with navigation, main, and footer, with a skip link to the main content. Second, the design tokens from the palette and type section as CSS custom properties, including the exact hex values and the 150ms, 250ms, 300ms, 500ms, 700ms, and 1600ms durations. Third, the header and mega menus with keyboard support. Fourth, the hero slider with arrows, dots, and the desktop-only scroll cue. Fifth, the product card component, then the tabbed, bestseller, sets, and trending rails using that one component. Sixth, the feature banner, press strip, and editorial cards. Seventh, the footer, newsletter validation, cart drawer, and wishlist notice. Eighth, the responsive rules and reduced-motion guards. Ninth, the verification pass below.

Use semantic elements throughout and keep JavaScript small and dependency-free: tabs, rail arrows, menus, drawer, shade selection, wishlist notice, and newsletter validation. State lives in the DOM and aria attributes; use no framework store.

Placeholder imagery should be generated in code: a div or inline SVG with the pale background, a simple fictional bottle, tube, or compact silhouette in greys, and a visible caption label. Alternative text must say the image is a placeholder. Shade dots are buttons with aria-labels giving the fictional shade name and number.

## Verify

Check the finished build against this list and fix every failure before calling it done:

1. The page contains the Noctelle brand only; no real retailer, product, publication, or shade name appears anywhere, including attributes and comments.
2. No currency symbol and no currency code appears anywhere; every price is written in words.
3. Every image is a labelled placeholder with alternative text saying so; no external image, font, script, or stylesheet is requested.
4. Header heights are 40px announcement plus 64px main bar; the header state transition runs at 250ms ease-in-out across top, background, and border properties.
5. The scroll cue appears only above 1024px, its arrow bounces 0px to 8px to 0px over 1600ms infinitely, and it stops completely under reduced motion.
6. Mega menus open by hover and by keyboard, close on Escape, and only one is open at a time.
7. Tabs swap rail contents instantly with no invented animation; rail arrows scroll by one card plus gap; rails snap and do not cause page-level horizontal overflow.
8. Every product card has a badge or none, a two-line name area, a price in words, a shade count that matches its dots, selectable shade dots with a non-colour selection ring, and a 44px add-to-bag or sold-out action.
9. Editorial card overlays fade at 500ms ease on hover and focus-within; buttons transition at 150ms ease-in-out; panels use the 700ms ease visibility and transform timing.
10. At 390px width there is no horizontal page overflow, the mobile menu opens with the 250ms left and 500ms opacity timing, footer columns are accordions, and all touch targets are at least 44px.
11. With reduced motion enabled, the bounce, transitions, and smooth scrolling are all off, and every control still works.
12. Keyboard-only operation reaches every link, tab, dot, arrow, and form field in a logical order with a visible focus outline, and the cart drawer and wishlist notice manage focus correctly.
13. Newsletter validation shows the email and consent messages only after a failed attempt and sends nothing over the network.
14. Nothing from the "What does not exist" list has been built.

Honest caveats for the builder: this specification was assembled from fetched HTML, CSS, and JavaScript plus rendered browser-engine capture of animation events, without a live visual browsing session. Layout proportions that are not given as exact values are reasoned defaults from the measured structure, not pixel-perfect observations. Mobile behaviour is partly derived from media queries and a single captured mobile viewport. One rendered panel timing could not be attributed to a named component and is assigned to menus and drawers as the closest match. Treat exact hex, millisecond, and easing values as authoritative, and treat unstated spacing as flexible within the monochrome system.
