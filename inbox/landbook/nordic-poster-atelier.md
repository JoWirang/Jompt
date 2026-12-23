---
title: Nordic Poster Atelier — Premium Prints by Selected Artists
sourceUrl: https://wallofart.se/
siteType: E-commerce
author: tole
tags: posters, art prints, e-commerce, scandinavian, gallery shop
---

# Nordic Poster Atelier — Premium Prints by Selected Artists

## Role
You are a front-end developer building a faithful, self-contained replica of a Scandinavian online print shop homepage. Work from this specification only; every brand name, artist, collection, product title and price below is fictional placeholder content in the same spirit and layout as the reference.

## Goal
Recreate a bright, minimal, commerce-first homepage for premium posters, canvas prints and frames by selected artists: a slim announcement bar, a clean white header with a rich mega-menu, a full-bleed seasonal hero, a horizontally scrolling product carousel with size pickers and add-to-cart actions, a second editorial hero for a gift guide, and a structured footer with newsletter signup. The page should feel calm, gallery-like and shoppable, with small uppercase labels, generous white space and photography-led cards.

## Rules
- Use only the fictional content in this specification. Do not use any real brand, artist, collection or product names.
- All imagery must be labelled placeholder boxes (for example "Placeholder: framed abstract print above a sofa"), never hotlinked or copied media.
- Links and emails must use the .example suffix only, for example hello@nordicposter.example.
- Do not build a cookie or consent banner of any kind.
- Keep corners mostly square; use the measured palette and motion values exactly as specified, and do not invent animation durations.
- Prices are shown in kronor-style formatting such as "From 390 kr" and "1 250 kr" as fictional display text; no real checkout is required.

# Replica Specification

## §1 Palette and type
Measured palette (use only these): page background #ffffff, soft panel background #fbfbfb, primary ink and primary button #28272a, warm sand accent #ece7d6, fresh green accent for badges and selected states #86c61c, light grey panel #f2f2f0, and hairline border grey #d8d8d8. The overall impression is white and warm-neutral, with the green used sparingly for "New" and limited-edition labels.
Typography is a clean humanist sans-serif throughout: a regular-weight heading face for large editorial headlines, a regular text face for body copy, a slightly bolder companion for emphasis, and a dedicated button face, all at weight 400 in the reference. Body and navigation text sit around 14px (0.875rem), small labels around 12px (0.75rem) and 10px (0.625rem) uppercase with letter-spacing, card titles around 18px (1.125rem), section headings around 24px (1.5rem), and the largest hero headline reaches about 42px (2.625rem). Buttons and labels are small, uppercase and widely tracked. Border radius is predominantly 0, with occasional 4px rounding on small controls and fully round 50% shapes only for icon badges.

## §2 Announcement bar
A slim full-width bar at the very top, centred small text rotating between messages such as "Free shipping from 999 kr" and "Premium prints by selected artists", with a small close button at the right edge. The rotating messages cross-fade (see §8A). Closing the bar removes it and lets the header move up.

## §3 Header and mega-menu
A white sticky header: wordmark at the left, primary navigation links in the centre-left (Shop, In Focus, Frames, Canvas Prints, Originals, Gift Cards, Inspiration, About), and utility actions at the right (Search, Favourites, country/currency selector showing "Sweden / SEK", and Cart with a count of 0). Hovering a primary link opens a wide mega-menu dropdown on a soft panel: grouped link columns (for example Popular, New Arrivals, Limited Editions; then categories such as Posters, Kitchen Prints, Photography, Abstract, Graphic Design, Kids' Prints, Minimalist, Illustrations, Typography, People) beside a row of collection image cards with small "New" labels. Dropdown panels fade in; link colours transition on hover. Search, favourites and cart open slide-in drawers from the right rather than navigating away; the cart drawer shows an empty state ("Your cart is empty", "Back to shopping"), recommended frames, a subtotal row and delivery reassurance text ("Fast delivery 1–3 working days · Secure payment").

## §4 Seasonal hero
A full-bleed editorial hero banner: a large labelled placeholder photograph of a styled room with framed prints, overlaid or paired with a seasonal headline such as "Autumn 2026: Warm woods and natural textures", a short supporting line and a clear shop call-to-action button. Adjacent smaller editorial cards promote a new limited collection and a behind-the-scenes story. Keep the composition photographic and uncluttered, with the headline in the heading face at the large size from §1.

## §5 Product carousel
A horizontally scrolling product carousel headed by collection tabs or a simple heading such as "Explore collections". Each product card shows: a tall labelled placeholder image of the print, an optional green "New" or "Limited edition" badge, the fictional product title (for example "Margin", "Seam", "Gap", "Pause", "Soft Turtleneck", "Harbour Sky", "Wine Club", "Position"), a "Choose a size" selector listing sizes such as 21x30, 30x40, 40x50, 50x70, 70x100 and 100x140, the price ("From 390 kr" for standard prints, "1 250 kr" for limited editions, with per-size prices rising to "1 790 kr" for the largest size), and an "Add to cart" button. Cards are square-cornered on white with hairline separation; the carousel scrolls sideways with drag or arrow controls and partially reveals the next card. Selecting a size updates the displayed price; adding to cart updates the header cart count and can open the cart drawer.

## §6 Gift-guide hero
A second full-width editorial banner lower on the page promoting a seasonal gift guide, with a labelled placeholder image of hands handling large graphic prints on a wooden table, a headline such as "Holiday Gift Guide", supporting copy about thoughtful design for creative rooms, a digital gift-card mention and an "Explore all prints" call to action. A market/language selector drawer ("You are shopping in Sweden in SEK") may be included as a static panel listing fictional country and currency options with a confirm button.

## §7 Footer and newsletter
A structured footer on white with hairline top border: a newsletter block ("Subscribe for news, offers and inspiration" with an email field, subscribe button and a privacy-policy link), link columns for the company (About us, Business, Press, Careers), social links (Instagram, TikTok, Pinterest, Facebook as text links to .example addresses), and customer service (Contact, FAQ, Returns, Complaints). The bottom row shows a fictional copyright line for Nordic Poster Atelier plus Terms, Privacy Policy and Cookie Policy text links. No consent banner is attached to the footer.

## §8A Motion Table
Only measured values are listed; anything not measured is marked not recorded.
| Trigger | Element | Effect | Duration | Easing | Source |
|---|---|---|---|---|---|
| Page load / rotation | Announcement bar message | Opacity cross-fade between messages | 500ms | ease-in-out | Rendered capture |
| Hover | Header navigation link | Colour change | 250ms | ease-in-out | Rendered capture |
| Hover | Mega-menu dropdown panel | Fade in (opacityIn keyframes) | 150ms | linear in capture; ease-in in stylesheet | Rendered capture / measured CSS |
| Hover / focus | Dropdown and drawer visibility | Opacity plus visibility toggle | 200–300ms | ease-in-out | Rendered capture |
| Click | Search, favourites, cart and menu drawers | Slide in / slide out (slideIn, slideOut keyframes) | 300ms | ease-in | Measured CSS |
| Click | Account drawer tabs and content | Border, padding, colour and radius transitions | 300ms | ease-in-out | Rendered capture |
| Dismiss | Popup / overlay panel | Scale out (ScaleOut keyframes) | 800ms | ease | Measured CSS |
| Generic UI animation | Theme-driven transitions | Default animation duration | 425ms | not recorded | Script literal |
| Hover | Product card image | Image or overlay change | not recorded | not recorded | Not observed with a duration |
| Scroll / drag | Product carousel | Horizontal slide between cards | not recorded | not recorded | Not observed with a duration |
| Scroll | Section reveal on scroll | not recorded | not recorded | not recorded | Not observed |

## Responsive
Measured breakpoints cluster around 1025px (desktop navigation versus compact header), 768px/767px (tablet to mobile), and wide-screen refinements at 1440px and 1920px. At desktop width (1440x900) the full navigation, mega-menu and multi-card carousel are visible and the page is roughly two and a third viewport heights tall. At mobile width (390x844) the header collapses to wordmark, search, favourites and a hamburger toggle opening a slide-in menu with the same grouped categories; hero banners stack with text below or overlaid on the image, product cards show roughly one and a fraction at a time in the sideways carousel, size selectors and add-to-cart buttons remain full-width within each card, and footer columns stack above the newsletter block. Announcement bar, drawers and cart remain available at both sizes.

## What does not exist
There is no cookie or consent banner, no autoplaying video hero, no dark-mode toggle, no price-comparison table, no blog article grid on the homepage, no customer-review carousel, and no live-chat widget in this specification. Do not add them. Account login exists only as a drawer with log-in / create-account tabs and a forgotten-password link; there is no separate account page to build.

## Build
Build a single self-contained page with semantic sections in this order: announcement bar, header with mega-menu, seasonal hero, product carousel, gift-guide hero, footer with newsletter, plus the search, favourites, cart, account and mobile-menu drawers as overlays. Use CSS custom properties for the seven measured colours, square corners by default, the type scale from §1, and the exact motion durations from §8A. Implement the announcement rotation, mega-menu hover, drawer open/close, size selection with price update, cart count increment, and carousel scrolling with vanilla scripting; keep all data fictional and local.

## Verify
Check that: the announcement messages cross-fade and the bar can be closed; every header link opens its mega-menu with grouped columns and collection cards; search, favourites, cart, account and mobile menu drawers slide in and out at the specified speed; each product card shows badge, title, size options, correct per-size price and add-to-cart behaviour; the carousel scrolls sideways at desktop and mobile widths; the layout holds at 1440x900 and 390x844 with the 1025px and 768px breakpoints behaving as described; only the seven measured colours appear; no cookie banner, real brand name, real artist name or non-.example link or email appears anywhere; and every image area is a clearly labelled placeholder box.
