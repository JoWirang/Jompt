---
title: Wristloop Readers Storefront
sourceUrl: https://eyewris.com
siteType: Shopping & Retail
author: tole
tags: ecommerce, foldable-readers, product-grid, teal-accent, testimonials
---

# Wristloop Readers Storefront

## Role
You are a front-end developer rebuilding a single-product-family e-commerce homepage as a static, self-contained page. All copy, names, prices and imagery are fictional placeholders; use placeholder images from a `.example` host (for example `https://images.example/wristloop-hero.jpg`) and never hotlink real product photography.

## Goal
Recreate the feel of a bright, conversion-focused storefront for foldable reading glasses worn around the wrist like a bracelet: a sale announcement, shop-by-gender product rails, a television-appearance proof band, feature storytelling with icon rows, repeated availability grids, testimonials, an FAQ accordion, a newsletter block and a full commerce footer. The page is long and scroll-driven, with gentle fade/rise reveals and auto-advancing product imagery.

## Rules
- Fictional brand only: call the product "Wristloop" everywhere; invent all testimonials, award claims and prices.
- No cookie or consent banner, no marketing popup, no chat widget, no review-widget chrome.
- No real checkout: cart, login and buy buttons are inert visual controls.
- Keep every animation timing from the motion table; anything marked "not recorded" must not be given an invented duration.
- Use only the seven palette colours listed in §1.

# Replica Specification

## §1 Palette and type
Measured palette (maximum seven): teal accent `#3dc0b8`, pale teal `#89dad5`, white `#ffffff`, near-black ink `#2e2e2e`, pure black `#000000`, off-white panel `#fafafa`, sale red `#d02e2e`. White dominates; teal is reserved for buttons, links, prices accents and the announcement strip; red appears only on sale badges and struck-through pricing emphasis.
Type: one rounded humanist sans family in weights 400, 500 and 700 for both headings and body. Base size about 18px with a generous 1.7 line-height and slight 0.025em letter-spacing; display headings scale up to roughly 50px at weight 500 with 1.1 line-height. Buttons are fully pill-shaped (about 35px radius), uppercase or sentence-case labels, generous horizontal padding.

## §2 Announcement and header
A slim teal announcement bar at the very top carries a short free-shipping line in white. Below it a white sticky header: wordmark left, navigation centre-right (Shop with a dropdown for Men's / Women's, About with a dropdown, Contact, FAQ, Log in), and search/account/cart icons at the far right with a cart count badge starting at 0. Dropdown panels fade/slide in on hover on desktop. On mobile the navigation collapses behind a hamburger that opens a slide-in drawer with expandable submenus.

## §3 Sale hero and product rails
The first content band is a bold sale headline ("The Big TV Sale Continues!") over two gendered product rails labelled "Buy Women's" and "Buy Men's". Each rail is a grid/slider of product cards: square product photo on off-white, a small red "Sale" badge, product name (for example "Women's Folding Reading Glasses, Tortoise and Gold"), regular price struck through and a lower sale price. One card may show "Sold Out" instead of the badge. Cards reveal with a soft opacity fade as they enter the viewport, and each card's photo cross-fades between angles on an auto-advancing loop. A "Back in Stock!" strip closes the band.

## §4 Proof band and headline
A full-width photographic band shows the glasses folded around a wrist. Overlaid or directly beneath: the main H1 "Foldable Reading Glasses You Wear on Your Wrist", a subheading noting a national TV pitch-show appearance and an all-investors deal, and a text link to the broadcaster. Keep the claim fictional and generic.

## §5 Feature storytelling
Alternating text-and-image rows on white and off-white:
- "Ultra-durable Lenses, Premium Optics" with a checklist: impact resistance, scratch- and smudge-resistant coatings, blue-light filter, curved design, lightweight, anti-reflective coating, full UV protection.
- "Award Winning Innovation" paragraph citing fictional international design awards beside a slideshow of lifestyle photos with pause/play controls and a thin progress bar.
- Three icon columns: "Everyday Convenience", "Built To Last", "Secure and Comfortable", each with a line icon and two or three sentences.
- A repeated "Check Availability Now:" product grid (four cards, mixed men's and women's).
- "Stop Buying, Losing and Replacing Cheap Readers" persuasive copy block, then "Our Story" with a short founder narrative.

## §6 Testimonials, FAQ and the pinch
A testimonial carousel/grid with short quoted reviews and first-name-plus-initial attributions. An FAQ accordion answers scratching/smudging, sizing and shipping questions, expanding one panel at a time. A feature band titled `We Call It "The Pinch"` with the strapline "One Hand. One Motion. One Second. Springs Open, Snaps Shut." plus three short benefit lines. A closing availability grid ("Check Availability Now:") repeats four sale cards before the newsletter.

## §7 Newsletter and footer
A centred "Join the club" newsletter block: heading, one-line promise of special offers, email input and pill submit button. The footer is a multi-column commerce footer: shop links, about links, help links, a currency selector, payment marks as plain text badges, and a copyright line with the fictional brand. Keep the footer light with hairline dividers.

## §8A Motion Table
| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load / scroll into view | Product cards | Opacity fade-in reveal | 500ms | ease-in-out | CDP |
| Scroll into view | Section titles, subheadings, body copy (staggered "appear-delay" items) | Opacity + transform rise | 600ms | cubic-bezier(0.04, 0, 0.2, 1) | CDP |
| Hero slideshow change | Hero title / subtitle | Opacity, margin-top, background-color, max-height, visibility transitions | 200–500ms | ease | CDP |
| Slideshow advance | Slide panels | Visibility / opacity cross-fade | 300–500ms | cubic-bezier(0.2, 0.06, 0.05, 0.95) | CDP |
| Autoplay (mobile product slider) | Progress bar | Width progress fill | 4600ms | linear | CDP |
| Image loading | Image placeholders | Shimmer sweep, repeating | 1300ms | linear | CDP |
| Loading state | Spinner | Rotation, repeating | 1200ms | linear | CDP |
| Section enter | Feature imagery | Fade-in | 600ms | linear | CDP |
| Page enter | Background layer | Fade-in background | 1500ms | linear | CDP |
| Hover | Nav dropdown | Opacity / visibility | 300ms | cubic-bezier(0.2, 0.06, 0.05, 0.95) | CDP |
| Autoplay | Top product slider | Slide change every 3000ms, 500ms transition | 500ms | not recorded | JS |
| Autoplay | Card photo slider | Fade between angles every 2000ms, 300ms fade | 300ms | not recorded | JS |
| Hover | Buttons / links | Colour transition | 500ms | ease | CSS |
| Accordion open/close | FAQ panels | Height/opacity change | not recorded | not recorded | not recorded |
| Mobile menu | Slide-in drawer | Horizontal slide | not recorded | not recorded | not recorded |

## Responsive
Breakpoints cluster around 1200px, 1024px, 991px, 768px, 600px and 550px. Product grids go from four columns on desktop to two on small screens; feature rows stack image-over-text; the header swaps inline navigation for a hamburger drawer at tablet width and below; hero type scales down while keeping the pill buttons full-width-friendly on phones. The page remains a single long scroll at 390px wide with no horizontal overflow.

## What does not exist
No cookie/consent banner, no email-capture popup, no live chat, no real cart or checkout, no account system, no search results page, no product detail page, no blog, no dark mode, and no video player with sound. Do not invent any of these.

## Build
Build one static page (semantic HTML, one stylesheet, small vanilla JS for sliders, accordion, drawer and scroll reveals). Use `.example` placeholder image URLs with descriptive alt text. Implement reveals with IntersectionObserver matching the table timings, sliders with timed cross-fades, and the accordion/drawer with class toggles. Keep the DOM order exactly as §2–§7.

## Verify
Check at 1440×900 and 390×844: announcement bar and sticky header present, both gender rails show sale badges and struck-through prices, proof band and H1 visible, feature rows and icon columns render, availability grids repeat, testimonials and FAQ accordion work, newsletter and footer close the page, no popup or consent banner appears, no horizontal scroll on mobile, and every animation duration matches §8A with nothing invented for "not recorded" rows.
