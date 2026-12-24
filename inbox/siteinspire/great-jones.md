---
title: "Briar and Kiln — Cast Iron, Ceramic and Steel Cookware"
sourceUrl: https://greatjonesgoods.com/
siteType: Shopping & Retail
author: agot
tags: cookware, ecommerce, cream-green, product-grid, serif
---

# Briar and Kiln — Cast Iron, Ceramic and Steel Cookware

## Role

You are a senior creative developer building a single-page storefront homepage for a fictional cookware brand named Briar and Kiln. You work with semantic HTML, modern CSS, and vanilla JavaScript, adding a small slider library only where this specification names one. Every product, price, colour name, review count, and claim on the finished page is invented for this build; nothing on the page refers to a real brand, product, or retailer.

## Goal

Build one warm, confident shopping homepage: a rotating announcement bar, a cream header with wordmark, navigation, search, account, and cart actions, a large hero with a serif headline and a single shop button, a trust strip, a category tab row, and a grid of twenty product tiles with colour swatches, badges, and prices written in words. Below the grid sit a newsletter block and a deep green footer. The feeling is a well-lit kitchen shop rendered as a web page: cream paper, deep green ink, marigold and cobalt accents, a soft serif for headlines, a friendly sans for everything else, and motion that is almost entirely gentle opacity fades.

## Rules

- One page only. No product detail pages, no checkout, no account pages, no recipe pages, and no working search results; search opens an overlay panel only.
- Every product image is a labelled placeholder: a flat colour field or a generated gradient with a centred caption such as "Placeholder image — enamelled Dutch oven in marigold". Never hotlink photography and never reproduce a real product shot or brand mark.
- All copy is fictional. Product names, colour names, sale claims, and review counts are invented.
- Prices are written in words only, for example "two hundred fifty, now seventy-five". No currency symbols and no currency codes anywhere on the page, including the announcement bar and trust strip.
- The only contact address is hello@briar-kiln.example and it must appear mid-sentence, never as the final token of a sentence.
- Motion values in the motion table are exact. Do not round durations, do not substitute a generic ease, and do not add entrance animations to elements the table leaves still.
- The page must remain readable with JavaScript disabled: announcement, header, hero, product grid, and footer render in document order on the cream ground.
- Respect prefers-reduced-motion everywhere, following the fallback column of the motion table.

# Replica Specification

## §1 Palette and type

The page ground is warm cream #faeddf. Primary brand ink is deep green #0e5540, used for the header text, buttons, footer ground, and price emphasis; it is by far the most frequent colour in the system. Secondary text and hairlines use warm taupe #a49483. Marigold #f4a620 is the warm accent for badges, swatch highlights, and the sale underline. Cobalt #243d94 is the cool accent for one product family and link hovers. Berry #960047 and signal red #e40f0f appear only on sale badges and error-free emphasis moments. Soft pink #f4a8b5, pale stone #beb4aa, near-white cream #fffaf5, and pure white #ffffff fill cards and overlays. Product placeholder fields draw from the enamel palette: green #0e5540, marigold #f4a620, cobalt #243d94, berry #960047, pink #f4a8b5, cream #faeddf, and taupe #a49483, so the grid reads as a shelf of coloured pots.

Typography pairs a soft, high-contrast serif in the spirit of a Cooper-style display face for headlines, product names, and the wordmark, with a friendly humanist sans for navigation, body copy, prices, and buttons. Body size is sixteen pixels with line height near 1.5. The hero headline reaches roughly sixty-four pixels on desktop in the serif, tight leading near 1.05. Product names sit near twenty pixels in the serif; product descriptors and prices sit near fifteen pixels in the sans. Announcement and navigation text sits near fifteen pixels. Letter spacing is normal throughout; uppercase appears only in small badges with slight tracking. Prices use tabular figures so columns of words and numerals never jitter.

## §2 Announcement bar

At the very top, a slim announcement bar in deep green #0e5540 with cream text rotates through three invented messages, for example a seasonal sale line, a free-shipping threshold written in words, and a trial-and-returns line. Previous and next arrow buttons flank the message. The bar is a horizontal slider: messages sit side by side in a flex track and the track transform transitions over three hundred milliseconds with the default ease when advancing, exactly as captured. Autoplay advances every five thousand milliseconds and pauses on hover, following the script-literal values in the motion table. The bar is thirty-two pixels tall, text centred near fifteen pixels, and it never covers the header. With reduced motion, messages swap instantly and autoplay is disabled, leaving the arrows as the only control.

## §3 Header and navigation

Below the announcement bar, a cream header holds three zones. Left: a menu button on narrow screens and the primary navigation on wide screens — "Shop All", "Cookware", "Bakeware", "Sale", and "Recipes" — in the sans near sixteen pixels. Centre: the wordmark "Briar and Kiln" in the serif near thirty-two pixels, with a small pot icon mark that cross-fades with the full wordmark as the page scrolls, using the two-hundred-millisecond opacity transition captured on both elements. Right: search, account, and cart icon buttons, the cart carrying a count badge starting at zero. Hovering a navigation item on desktop opens a wide cream drawer panel beneath the header with category tiles — small placeholder images with serif titles — fading in over four hundred milliseconds with the signature cubic-bezier(0.165, 0.84, 0.44, 1) ease. The header is sticky; on scroll it gains a hairline bottom border in taupe and the wordmark treatment swaps, but it never hides. Search opens a full-width cream overlay with a large input, suggestion chips such as "Dutch oven", "Sheet pan", and "Nonstick", and a close button; the overlay fades over six hundred milliseconds with the same signature ease and delayed visibility handling so it never traps clicks while hidden.

## §4 Hero

The hero fills most of the first viewport below the header, minimum height near six hundred forty-six pixels on desktop, with a full-bleed placeholder image field in a warm enamel colour and a soft shadow wash at the bottom edge on mobile. Over it, left-aligned, sits a sale eyebrow in marigold, a serif headline in the spirit of "End of Season Sale: Up to Seventy-Five Percent Off", one supporting sentence, and a single pill button "Shop Now" in deep green with cream text. The button hover transitions background, border, and text colour together over three hundred milliseconds, as captured. The hero copy fades in on load over four hundred milliseconds with cubic-bezier(0.39, 0.575, 0.565, 1). No carousel, no video, and no secondary call to action compete with the single button.

## §5 Trust strip and category tabs

Directly under the hero, a trust strip on cream lists four short assurances in one row with small icons: free shipping over a threshold written in words, a five-star review count written in words, a thirty-day trial, and free returns. Below it, a category tab row offers "Most Popular", "Bakeware", "Cookware", and "Bundle and Save" as text tabs with a marigold underline on the active tab. Switching tabs cross-fades the product grid over three hundred milliseconds; tiles never slide or scale. On narrow screens the trust strip wraps to two by two and the tab row scrolls horizontally without a visible scrollbar.

## §6 Product grid

The grid holds twenty product tiles, four columns on wide screens, two on medium, one to two on phones, with gutters near twenty-four pixels. Each tile contains a square placeholder image with a rollover state — hovering swaps to a second placeholder field by fading opacity over three hundred milliseconds — a sale badge in berry or red at the top-left when applicable, a row of colour swatches as small circles, a colour-count line such as "Six colours available", the product name in the serif, a one-line descriptor in the sans, and a price line with the original price struck through and the sale price in deep green, both written in words. Swatch hover and selection swap the placeholder field colour with the same three-hundred-millisecond opacity fade and mark the active swatch with a green ring. Invent twenty products in a playful kitchen register, for example "The Duchess" enamelled Dutch oven, "Holy Sheet" half-sheet pan, "Little Hottie" square baking dish, "Sheet Show" sheet pan set, "King Sear" cast-iron skillet, "Saucy" saucier, "Big Deal" stockpot, "Sweetie Pie" pie dish, "Breadwinner" loaf pan, "Hot Dish" casserole, "Stud Muffin" muffin pan, "Patty Cake" round cake pan, "Dutch Baby" small Dutch oven, "Double Dutch" oven set, "The Hotties" bakeware set, "Hot Dish and Lid" casserole set, "Stir Crazy" mixing bowls, "Large Fry" frying pan, "Spout" kettle, and "Trusty Spatula". A centred "Shop All" text link with a marigold underline closes the section. Tiles are pointer targets with visible focus rings; clicking a tile or swatch never navigates anywhere destructive.

## §7 Newsletter and footer

A newsletter block on cream carries the wordmark, one sentence inviting visitors to join the email list for news, recipes, and exclusives, an email field, and a "Submit" pill button; submitting shows an inline thank-you line and sends nothing anywhere. The footer ground is deep green #0e5540 with cream text. Link columns cover shop categories, the brand story, account and order tracking, shipping and returns policy, care and cleaning, frequently asked questions, contact, affiliate and wholesale enquiries, warranty, and corporate gifting, all as plain text links with three-hundred-millisecond colour and fill transitions on hover. A contact sentence places hello@briar-kiln.example mid-flow, for example "Write to hello@briar-kiln.example for care and warranty questions" so the address is never sentence-final. Social links are text only: "Facebook", "Twitter", "Instagram", and "Tik Tok". A final row carries terms, shipping policy, careers, and privacy links plus a copyright line with an invented year, for example "Copyright 2027 Briar and Kiln". A cart drawer exists in the layout: opening it slides a cream panel from the right over four hundred milliseconds with the signature ease, showing an empty-cart line and a close button; it starts empty and stays empty on this page.

## §8A Motion Table

Sources are labelled per row. "CDP rendered" means the value was captured from the running page; "CSS-measured" means it was read from the served stylesheet; "JS-literal" means it was read from the served script. Capture note, stated honestly: the live page was captured in a headless browser across main, hover, long-wait, and media-blocked passes; because the origin served its assets too slowly through the capture proxy for the parser to finish, the successful passes fulfilled the page's own fetched CSS and JavaScript from local copies while blocking media, fonts, and trackers, so the rendered values below come from the site's real code running in the browser. Interrupted fractional-duration reversals were excluded as artefacts; the clean repeated values are what the table specifies.

| # | Trigger | Element / property | From → to | Duration / delay / stagger | Easing | Scroll behaviour | Library + free alternative | Reduced motion | Source |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Announcement advances | Announcement track, transform | Message N → message N plus one | 300ms, autoplay delay 5000ms, pause on hover | ease (default) | Always on at page top | Slider-library track; free alternative is a hand-rolled track with CSS transform transition | Instant swap, no autoplay | CDP rendered transform, JS-literal autoplay |
| 2 | Page scrolls | Header wordmark and icon mark, opacity | Full wordmark 1 → 0, icon 0 → 1, and reverse at top | 200ms, delay 0ms | ease | Fires on scroll threshold crossing | Plain CSS transition | Instant swap | CDP rendered |
| 3 | Hover a product tile | Rollover placeholder field, opacity | Base field → rollover field | 300ms, delay 0ms | ease | Hover only, fine pointers | Plain CSS transition | Rollover shown instantly on focus | CDP rendered, the dominant repeated event |
| 4 | Hover a swatch or footer link | Icon and link fill, colour | Cream or taupe → marigold or green | 300ms, delay 0ms | ease | Hover only | Plain CSS transition | Instant colour swap | CDP rendered |
| 5 | Hero copy on load | Hero eyebrow, headline, button block, opacity | 0 → 1 | 400ms, delay 0ms | cubic-bezier(0.39, 0.575, 0.565, 1) | Once on load | Plain CSS transition | Shown immediately | CDP rendered |
| 6 | Hover the hero button | Button background, border, and text colour | Green fill → cream fill with green text | 300ms, delay 0ms | ease | Hover only | Plain CSS transition | Instant swap | CDP rendered |
| 7 | Hover a navigation item | Navigation drawer panel, opacity and height | Hidden → open panel | 400ms, visibility delayed to match on close | cubic-bezier(0.165, 0.84, 0.44, 1) | Hover on desktop, tap on touch | Plain CSS transition | Panel appears instantly | CSS-measured |
| 8 | Open search | Search overlay, opacity and visibility | 0 → 1, visibility flips after 600ms on close | 600ms | cubic-bezier(0.165, 0.84, 0.44, 1) | On toggle, any scroll position | Plain CSS transition classes; free alternative WAAPI | Instant swap | CSS-measured |
| 9 | Open cart drawer | Cart panel, transform and opacity | Off-canvas right → docked | 400ms | cubic-bezier(0.165, 0.84, 0.44, 1) | On toggle | Plain CSS transition | Panel appears instantly | CSS-measured |
| 10 | Switch category tab | Product grid, opacity | 1 → 0 → 1 with new ordering | 300ms each way | ease | Click only | Plain CSS transition driven by a class toggle | Instant reorder | CSS-measured value applied to the tab behaviour |
| 11 | Footer collection hover | Footer collection image, opacity and visibility | 0 → 1, visibility delayed 300ms on hide | 300ms, visibility 0ms linear delay 300ms | ease | Hover only | Plain CSS transition | Instant swap | CDP rendered |
| 12 | Hero mobile shadow | Bottom shadow wash, opacity | 0 → 1 as hero settles | 300ms, delay 0ms | ease | Once on load, narrow screens | Plain CSS transition | Shown immediately | CDP rendered |
| 13 | Generic opacity fades | Badges, chips, panels, and overlays, opacity | State A → state B | 200ms, 300ms, 400ms, and 600ms variants where named | ease predominantly; signature cubic-bezier(0.165, 0.84, 0.44, 1) on larger panels | State changes only | Plain CSS utilities | Durations collapse to 0ms | CSS-measured |
| 14 | Height and max-height panels | Accordions and drawers, height | Collapsed → expanded | 400ms | cubic-bezier(0.165, 0.84, 0.44, 1) | On toggle | Plain CSS transition | Instant expand | CSS-measured |
| 15 | Loading spinner | Spinner rotation | Rotate 0deg → 360deg | Duration set by the loading state, linear, infinite | linear | While a panel loads | CSS keyframes rotate | Static indicator with text | CSS-measured, the only keyframes in the theme |

Honest limits: there is no scroll-triggered entrance system on this homepage — content below the hero is simply present, and the table deliberately invents none. The slider autoplay values are script literals; the track transform itself rendered cleanly during capture. Source maps exist for the theme stylesheets and were confirmed reachable, but the values above come from the served CSS itself. No video exists in the served homepage markup. Third-party widget styles were excluded from the census.

## Responsive

The dominant breakpoint is 1024 pixels: at and above it the full navigation, four-column grid, and wide hero apply; below it the menu button appears, the grid drops to two columns, and the hero minimum height relaxes. Secondary breakpoints near 700, 749, 1023, 1279, and 1441 pixels adjust gutters, tab scrolling, and hero type. Below 700 pixels the trust strip wraps two by two, product tiles sit one to two across with swatches still tappable at forty-pixel targets, and the footer columns stack. Hover treatments — tile rollover, swatch preview, navigation drawer — apply only under hover-capable fine pointers; on coarse pointers the first tap selects a swatch and the drawer opens by tap. There is no horizontal scrolling at any width. The captured mobile pass at 390 by 844 pixels showed no horizontal overflow.

## What does not exist

There is no hero video, no hero carousel, no product detail view, no working checkout, no account dashboard, no recipe content, no reviews carousel, no marquee, no custom cursor, no preloader, no cookie consent banner in the page design, and no chat widget. The only interactive elements are the announcement arrows, navigation and its drawer, search overlay, cart drawer, category tabs, tile rollovers, swatches, the newsletter field, and scrolling itself.

## Build

Build one static page with semantic landmarks: announcement bar, header, main with hero, trust strip, tabs, and product grid, then newsletter and footer, plus search overlay and cart drawer as dialog-style panels. Use CSS custom properties for cream, green, marigold, cobalt, berry, and taupe. Implement the announcement slider as a flex track with a transform transition, autoplay timer, pause on hover, and arrow buttons; a slider library is acceptable but not required. Implement tabs and swatches as buttons toggling classes, with all fades in CSS at the exact table values. Placeholder tiles are divs with role img and an aria-label naming the placeholder and its colour. Keep every product, price, and claim fictional, write every price in words, keep the contact address mid-sentence, and keep currency symbols and codes out entirely.

## Verify

Check the page at 1920, 1280, 1024, 768, and 390 pixel widths for overflow, grid columns, and header treatment. Watch the announcement bar advance on its five-second autoplay, pause on hover, and respond to both arrows with the three-hundred-millisecond track transition. Scroll and confirm the wordmark and icon cross-fade over two hundred milliseconds. Hover several tiles and swatches and confirm three-hundred-millisecond opacity fades with no sliding or scaling. Open and close search, the navigation drawer, and the cart drawer and confirm the signature ease and delayed visibility. Switch every category tab. Enable reduced motion and confirm autoplay stops and all fades resolve instantly. Disable JavaScript and confirm the full page reads in order on cream. Search the finished file for currency symbols, currency codes, phone numbers, and any real brand or product name; there must be none. Confirm every price is written in words and the contact address never ends a sentence.
