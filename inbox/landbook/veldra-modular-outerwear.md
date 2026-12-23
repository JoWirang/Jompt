---
title: Veldra Modular Outerwear
sourceUrl: https://www.marfastance.com/
siteType: E-commerce
author: tole
tags: fashion, outerwear, modular, editorial, e-commerce
---

# Veldra Modular Outerwear

## Role

You are a senior front-end developer and visual designer building a faithful, single-page recreation of a luxury modular-outerwear storefront homepage. Work from this specification alone. The result should feel like an editorial fashion campaign that happens to sell clothes: very large imagery, very little interface chrome, quiet typography, and commerce affordances (search, saved items, cart, currency) kept small and peripheral.

## Goal

Build one responsive homepage for "Veldra", a fictional label selling reversible, modular outerwear — jackets whose hoods, collars and liners detach and swap. The page flows: a scrolling announcement ticker, a slim header, a full-bleed hero carousel, a three-tile category grid, a full-bleed lookbook story, a "make it modular" explainer, an editorial portrait feature, and a dense footer with newsletter signup. All brand names, people, products, prices and copy below are fictional placeholders; keep the layout, rhythm and motion, not any real-world identity.

## Rules

- Fully fictional content: use only the invented names, copy and prices in this spec. Contact details use `.example` addresses only, e.g. care@veldra.example.
- Every photograph or video is a labelled placeholder box (e.g. `[Placeholder: metallic jacket editorial photograph, full bleed]`) with the correct aspect ratio and object-cover behaviour; never hotlink real imagery.
- No cookie-consent banner, no newsletter pop-up, no chat widget. The only moving strip at the top is the announcement ticker described below.
- Motion values are measured; reproduce the millisecond values in §8A exactly and do not invent extra animations. Anything marked "not recorded" must stay static or use a plain instant state change.
- Keep corners essentially square: imagery, tiles and panels have no rounding; only small pill buttons and badges are fully rounded.
- Accessibility: visible focus states, aria-labels on icon buttons, alt text on placeholders, and `prefers-reduced-motion` disables the ticker and the long fades.

# Replica Specification

## §1 Palette and type

Measured palette (use only these seven colours; tints come from opacity of the ink colour):

- Ink (near-black green-grey, primary text and dark panels): `#252625`
- Paper white (page background): `#ffffff`
- Warm off-white (soft section and tile backgrounds): `#f3efec`
- Burnt orange (accent, highlights, sale/emphasis): `#db7410`
- Dark olive (secondary accent, logo tint): `#413e11`
- Muted blue (tertiary accent, editorial overlays): `#355aa8`
- Mid grey (secondary text, hairlines at full strength): `#9a9898`

Hairlines and borders are the ink colour at roughly 10–20% opacity. Text over imagery is paper white; a soft dark dimming layer sits between image and text in hero sections.

Typography is a two-voice system, described by character only:

- Display/editorial voice: a semi-mono grotesque — monospace-flavoured letterforms with even stroke, used for headings, navigation labels, buttons and prices. Uppercase with slight letter-spacing for labels; sentence case for large headlines.
- Text voice: a narrow humanist sans (condensed proportions, plain terminals) for body copy, footer links and form fields.
- A generic monospace stack is acceptable for tiny meta labels (counts in brackets, currency codes).

Measured type scale: the largest heading clamps from about 32px on small screens to about 44–48px on desktop (roughly `clamp(2rem, 4vw, 3rem)` at wide widths); second-level headings about 32px; third-level about 24px; card/label headings about 15px; micro-labels about 12px, uppercase. Body text is 14–16px, growing slightly (16px, then 18px) only at very wide viewports. Line-height is tight on headlines (about 1.05–1.15) and relaxed (about 1.5) in paragraphs. Buttons and nav items are small (12–14px), uppercase, semi-mono.

Layout constants: page padding is about 16px on mobile and 24–32px on desktop; sections are full-bleed with no max-width container for imagery, while text blocks sit in a narrower column. Breakpoints measured in the stylesheet cluster at 480px, 640px, 768px (the main mobile/desktop switch), 1024px, 1248px, 1536px and beyond; build mobile-first with the decisive layout change at 768px.

## §2 Announcement ticker

A thin ink-coloured strip, about 32px tall, pinned above the header. Inside, a single line of small uppercase paper-white messages scrolls continuously and seamlessly to the left, looping forever: seasonal last-order dates, "Import duty covered", "Complimentary express shipping", "Free returns within 14 days". Each message is a link with generous horizontal spacing; the track content is duplicated so the loop has no visible seam or jump. A small close (×) button sits at the right edge on an ink background; closing removes the strip. The scroll is linear and slow — one full cycle takes 45000ms on desktop and 25000ms on mobile (see §8A) — it should read as a calm drift, never a marquee rush. On hover the motion does not pause (not recorded — keep it running).

## §3 Header and navigation

Below the ticker, a slim paper-white header, about 56–64px tall, with a hairline bottom border. Left: primary navigation links "Shop", "Brand", "Find Us" in small uppercase semi-mono (desktop only). Centre: the wordmark "VELDRA" in the display voice, letterspaced, linking home. Right: "Search", a saved-items indicator rendered as `Saved [ 0 ]`, "Login", and `Cart [ 0 ]`, plus a currency selector reading `GB/£`. Counts in square brackets are a signature detail — keep them.

On mobile the left links collapse into a burger button; search and cart remain as compact text/icon controls, and the wordmark stays centred.

Desktop navigation opens a full-width mega-menu panel under the header. "Shop" reveals columns: New In, Outerwear (Jackets, Bombers, Parkas and Coats, Vests), Accessories (Collars, Hoods, Liners), Collections (Patchwork, Aviator, Made for Rain, Leather and Shearling, Wool and Cashmere, Down), and Ready-to-Wear (Knitwear, Trousers and Skirts, Bags), with one or two editorial callout tiles (image placeholder plus caption) at the right. "Brand" reveals campaign and journal links (Season Campaign, The Atelier Capsule, In Conversation, Featured Faces, Our Position, Impact). "Find Us" reveals stockist and trunk-show groupings by region and by month. Menu columns and callouts fade-and-rise in with a short stagger when the panel opens (300ms, 100ms stagger per item, §8A). The panel itself slides/fades in from the top; its exact panel-level duration was not recorded, so use the same 300ms ease-out.

## §4 Hero carousel

The first viewport is dominated by a full-bleed hero carousel: edge-to-edge editorial imagery, roughly 85–100vh tall on desktop and about 75vh on mobile, with a headline block overlaid at lower-left (or centre-left on some slides). The opening slide headline reads "Another Dimension", with a short paragraph: "A new material perspective on familiar forms. Metallic finishes meet established silhouettes and archival patchwork constructions, retaining the reversible, modular qualities at the heart of the collection." A small underlined text link, "shop metallics", sits beneath in lowercase semi-mono.

Slides crossfade rather than slide: incoming headline content rises 32px while fading in over 2500ms with a strong ease-out curve; outgoing content fades and sinks 16px over 500ms. The image itself is dimmed by a filter transition over 2500ms after a 1000ms delay so text settles onto a slightly darkened photograph, and the headline text fades in on the same 2500ms/1000ms-delay timing. Slide indicators, if shown, are minimal (small dashes or numbers); autoplay interval was not recorded — advance slides on a calm timer of your choosing only if you also provide manual controls, otherwise a single static hero with the entrance animation is an acceptable faithful reading. Product names and prices do not appear in the hero; it is pure campaign.

## §5 Category grid

Directly under the hero, a three-tile grid (one column stacked on mobile, three equal columns from 768px): "OUTERWEAR", "LINERS", "ACCESSORIES". Each tile is a tall portrait image placeholder (about 3:4) with its label in large uppercase display type overlaid near the bottom, paper-white over a dimmed image, plus a small "discover more" link. Tiles have no gaps or hairline gaps only — the grid reads as one continuous photographic band. Hovering a tile slightly dims or scales the image; a 300ms opacity/filter transition was measured on comparable imagery, so apply a gentle 300ms ease-out dim on hover and nothing more dramatic. The whole tile is one link.

## §6 Lookbook story band

A full-bleed editorial band alternating image and text: a wide lookbook photograph (placeholder, 16:9 or taller) with the heading "metallic lookbook" in lowercase display type, the line "An exploration of colour, light and construction.", a sentence about signature shapes seen through a metallic lens, and a "discover more" link. The band repeats in mirrored form (image right, then image left) as the page scrolls, giving a slow editorial rhythm. Text blocks enter with the long in-view fade: opacity and a small upward drift over 2000ms with the strong ease-out curve, staggered by 200ms per sibling (delays 0/200/400/600/800/1000ms). This slow fade is the page's signature scroll motion — do not shorten it.

## §7 Make it modular

A text-led section explaining the system. Heading: "Make it modular". Body copy (fictional, keep the sense): "Adaptability is not an afterthought. Reversible garments and interchangeable accessories work together as one system, creating multiple ways to wear, layer and reconfigure each piece. Designed to evolve with the wearer, every combination offers new possibilities." A "discover more" link follows. Beside or beneath the text, a simple line-illustration placeholder of a jacket with detachable hood, collar and liner shown exploded, labelled `[Placeholder: modular jacket diagram]`. The section background is warm off-white `#f3efec` to separate it from the photographic bands. Entrance uses the same 2000ms in-view fade with sibling stagger.

## §8 Editorial portrait feature

A portrait-led feature: a large photographic placeholder of a creative collaborator, the word "M U S E" set with wide letter-spacing in display type, the fictional name "Lena Marlowe" beneath in lowercase, and a link "OUR POSITION" leading to the brand-story page. Layout is asymmetric — image occupying roughly two-thirds width on desktop, text block offset to the side and vertically centred; stacked on mobile. Keep copy to those few words; the restraint is the design. Entrance: 2000ms in-view fade; the big spaced heading additionally fades in over 1600ms after a 100ms delay with a 180ms per-line stagger where it is split across lines.

## §9 Footer, newsletter and drawers

The footer is ink-coloured with paper-white text, or paper-white with ink text and a strong top hairline — either reading is acceptable if type stays small and dense; choose ink background for contrast after the editorial band. It contains: the line "Modular Outerwear, Made in Italy" (fictionalise the country if you prefer, e.g. "Made in Portugal"), a copyright line "© Veldra", and four link columns — Customer Care (How-to Guide, Contact Us, Delivery Information, Returns and Exchanges, Your Account, FAQ), About Us (Our Position, Impact, Find Us), Our Policy (Terms and Conditions, Privacy Policy, Cookie Policy), and Follow Us plus Accessibility. Column headings are uppercase micro-labels; on mobile each column collapses behind a `[+]` toggle. A location selector reads "United Kingdom / Change" and opens a long country-and-currency list.

Newsletter block: "Sign up to access limited-edition exclusives and subscriber-only events." with an email input and a "Subscribe to the newsletter" button. Submitting shows an inline confirmation; no pop-up.

Drawers (present in the page structure, mostly closed on the homepage): a search overlay with an input and "No results found. Try a different search term." empty state; a cart drawer headed "Your Selection" with "Your cart is empty", help accordions (Import Duty Covered / Complimentary Express Shipping / Free Returns), and a row of payment-method names in small text; a size-selector sheet with "Select Size", a total such as "Total: £0.00" and an "Add Items To Cart" button. Drawers slide in from the right (left for navigation on mobile) over 800ms with the strong ease-out curve, with a backdrop fade on the same timing. Accordion rows expand with a 300ms ease-out height/opacity change. Example fictional prices, if a product card is needed anywhere: "Reversible Patchwork Parka — £1,450", "Detachable Shearling Collar — £320", "Quilted Liner Vest — £540".

## §8A Motion Table

All values below were measured from rendered animation events and the homepage stylesheet; durations are milliseconds. "Not recorded" means the behaviour exists but no trustworthy duration was observed — leave it instant.

| Trigger | Element | Effect | Duration | Delay | Easing |
|---|---|---|---|---|---|
| Page load, continuous | Announcement ticker track | Translate left, seamless loop, infinite | 45000 desktop / 25000 mobile | 0 | linear |
| Hero slide becomes active | Hero headline content | Fade in + rise 32px to place | 2500 | 0 | cubic-bezier(.19,1,.22,1) |
| Hero slide leaves | Hero headline content | Fade out + sink 16px | 500 | 0 | ease-in (quad) |
| Hero in view | Hero image | Filter dimming for text legibility | 2500 | 1000 | cubic-bezier(.19,1,.22,1) |
| Hero in view | Hero text block | Fade in + rise to place | 2500 | 1000 | cubic-bezier(.19,1,.22,1) |
| Scroll into view | Section text blocks, tiles, editorial copy | Fade in + small upward drift | 2000 | 0, then +200 per sibling up to 1000 | cubic-bezier(.19,1,.22,1) |
| Scroll into view | Oversized spaced heading lines | Fade in + rise | 1600 | 100, +180 stagger per line | cubic-bezier(.19,1,.22,1) |
| Mega-menu opens | Menu columns and callout tiles | Fade in + rise 10px | 300 | +100 stagger per item | ease-out |
| Hover / focus | Nav links, buttons, borders | Colour and border-colour change | 200 | 0 | ease-out |
| Hover | Cards, tiles, imagery | Opacity / filter dim | 300 | 0 | ease-out |
| Hover | Raised controls | Translate + box-shadow shift | 300 | 0 | ease-out |
| Image swap / state change | Product and hero imagery | Opacity crossfade | 150 | 0 | ease-out |
| Drawer opens/closes | Cart, search, mobile nav panels | Slide from edge + backdrop fade | 800 | 0 | cubic-bezier(.19,1,.22,1) |
| Accordion toggle | Footer/help rows | Expand/collapse fade | 300 | 0 | ease-out |
| Hero autoplay interval | Carousel timer | Advance slide | not recorded | — | — |
| Mega-menu panel | Whole panel container | Slide/fade from top | not recorded (use 300) | — | ease-out |
| Page transitions | Route change | — | not recorded | — | — |

Notes for the builder: the long durations (2000–2500ms) are intentional and define the site's calm, expensive feel; the short ones (150–300ms) keep commerce controls responsive. Do not average them. Reduced-motion users get instant states and a static ticker.

## Responsive

Two viewports were captured and verified: desktop 1440×900 and mobile 390×844; intermediate widths follow the measured breakpoints (480/640/768/1024/1248/1536px) but were not separately verified, so treat tablet behaviour as interpolation. At 768px and above: three-column category grid, full header navigation with mega-menu, asymmetric editorial feature, multi-column footer. Below 768px: burger navigation, stacked tiles, centred wordmark, footer columns collapsed behind `[+]` toggles, hero headline lower-left at reduced size, ticker cycle shortened to 25000ms. Imagery is always object-cover and full-bleed; text never overflows its dimmed overlay. Touch targets are at least 44px. The page is long (roughly six to seven viewport heights) and scrolls natively with no scroll-jacking.

## What does not exist

- No cookie-consent banner, preferences modal, or consent toggles of any kind.
- No newsletter pop-up, exit-intent modal, chat bubble, or sticky add-to-cart bar on the homepage.
- No product prices, ratings, reviews, or "shop the look" hotspots in the hero or lookbook bands.
- No rounded cards, drop-shadow-heavy panels, gradients, or bright multi-colour backgrounds; colour comes from photography and the seven-colour palette only.
- No parallax scrolling, horizontal scroll sections, or scroll-jacking; motion is fades, rises, one ticker, and drawer slides.
- No real brand, person, product, place or price from any existing store; everything named here is fictional.

## Build

Build a single self-contained page (semantic HTML, one stylesheet, minimal vanilla JS) or a small component app if preferred. Structure: ticker, header with mega-menu, hero carousel, category grid, two lookbook bands, modular explainer, editorial feature, footer, and the search/cart/size drawers as hidden panels. Implement in-view fades with an IntersectionObserver adding a class that runs the 2000ms transition with per-sibling delay; hero entrance with CSS animations at the measured timings; ticker with a duplicated track and a linear infinite keyframe translating −50%. Placeholder boxes carry descriptive labels and the correct aspect ratios. Keep JavaScript limited to menu, drawer, accordion, carousel and observer logic; the page must read correctly with JS disabled except for those interactions. Use `.example` domains for every link target that is not an in-page anchor, e.g. https://shop.veldra.example/outerwear.

## Verify

Check before finishing: (1) ticker loops seamlessly at 45000ms desktop / 25000ms mobile and closes; (2) hero text fades in over 2500ms after a 1000ms delay over a dimming image; (3) section blocks fade over a full 2000ms with 200ms sibling stagger when scrolled into view; (4) mega-menu items stagger in at 300ms/100ms; (5) drawers slide over 800ms; (6) hover states respond within 150–300ms; (7) layout switches cleanly at 768px with no horizontal scroll at 390px or 1440px; (8) only the seven palette colours appear; (9) no consent banner, pop-up, real brand name, or non-`.example` contact detail anywhere; (10) reduced-motion preference stills the ticker and long fades.
