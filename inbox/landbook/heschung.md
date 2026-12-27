---
title: Vallon Atelier — Handmade Leather Shoes
sourceUrl: https://heschung.com
siteType: E-commerce
author: tole
tags: footwear, leather shoes, menswear, womenswear, heritage
---

# Vallon Atelier — Handmade Leather Shoes

## Role

You are a front-end developer building a single, polished e-commerce homepage for a fictional heritage leather-shoe maker. Build it as one self-contained page with semantic HTML, modern CSS, and a small amount of vanilla JavaScript for the menus, drawers, and carousels. Every brand name, product name, place, price, and line of copy in this specification is invented; use it as written and do not substitute real-world equivalents.

## Goal

Recreate the feel of a quiet, confident, old-house shoemaking storefront: a near-monochrome interface of black, white, and soft greys that lets warm leather photography carry all the colour. The page should read as a working shop, not a landing page — announcement bar, full navigation with mega menus, a full-bleed hero, category entrances for men and women, a new-arrivals product carousel with prices and badges, a referral banner, an anniversary boot feature, a social photo strip, boutique and service entrances, and a dense service-led footer. A visitor should be able to browse collections, open a cart drawer, search, and sign up for the newsletter without leaving the page.

## Rules

- Fictional content only: the brand is "Vallon Atelier", founded 1938 in the invented town of Bréval. All product names, boutique addresses, prices, and copy below are invented. Never use any real brand, retailer, city boutique list, or product line name.
- Colours: use only the measured hex values listed in §1 (seven maximum). Leather tones — cognac, espresso, oxblood, sand suede — appear only inside the labelled image placeholders' descriptions, never as invented hex values in code.
- Type: describe and implement type by character only — a clean humanist sans-serif. Do not name or load any proprietary font; a system sans stack is acceptable.
- Motion: implement only the measured durations in §8A. Anything marked "not recorded" must be built without a guessed duration — use an instant state change or the nearest measured value already listed for a sibling element, and say so in a code comment.
- Media: every photograph is a labelled placeholder box (for example, "PHOTO: men's cognac derby on stone step, three-quarter view") with a muted warm-grey fill and centred label text. No external image URLs.
- Links and email: placeholder links use `.example` domains only (for example `https://vallon-atelier.example/collections/men` and `atelier@vallon-atelier.example`). Never use a real domain.
- Never build a cookie or consent banner, a newsletter pop-up, an exit-intent modal, or a country-picker overlay. The newsletter lives only as an inline footer form.
- Honesty about evidence: this specification was assembled from the homepage's own markup and stylesheet measurements; rendered scroll-triggered behaviour could not be verified, so scroll-reveal timing is "not recorded" throughout. Responsive behaviour below is inferred from measured breakpoints in the stylesheet, not from a verified rendered pass at every width.

# Replica Specification

## §1 Palette and type

Measured palette (the complete set permitted in code):

- `#000` — primary text, header wordmark, buttons, announcement bar background.
- `#fff` — page background, text on black, card surfaces.
- `#ccc` — hairline dividers, input borders, disabled states.
- `#ddd` — placeholder fills, scrollbar thumb, subtle panel backgrounds.
- `#979797` — secondary text, captions, muted icons.
- `#9ca3af` — tertiary text, placeholder label text, meta information.
- `#020617` — near-black blue-tinted ink for footer background or deepest text accents, used sparingly.

The interface is deliberately achromatic. Warmth comes exclusively from photography: tan and cognac calfskin, dark espresso grain leather, olive and sand suede, cream stitching. Placeholder boxes should hint at those tones with their labels while staying within the grey palette above.

Type character: a clean, neutral humanist sans-serif with open apertures, even stroke weight, and tabular-feeling numerals for prices. Headings are sentence-case or small-caps-feeling uppercase with generous letter-spacing at small sizes; body text is regular weight with relaxed line-height. Measured size steps to reproduce: 0.75rem (micro labels, badges), 0.875rem (nav, captions, prices), 1rem (body), 1.125rem (card titles, lead text), 1.25rem and 1.375rem (section sub-headings), 1.875rem and 2.25rem (section headings and hero headline). Buttons and nav labels are uppercase, 0.75–0.875rem, letter-spaced. Prices are plain, never bold-display; a struck-through former price sits beside the current price in muted grey.

Spacing character: wide side margins on desktop, full-bleed photographic bands alternating with contained text columns, hairline rules instead of boxes and shadows. Corners are essentially square; pills appear only on small badges. Shadows are near-absent — separation comes from whitespace and hairlines.

## Announcement bar and header

A slim black bar across the very top carries one rotating message at a time in small white uppercase text: "Private previews now open online and in boutiques", then "Refer a friend — they receive 10% off their first pair", then "Complimentary shipping on orders over €240", then "Free returns within 21 days". A small country-and-language selector ("FR — €") sits at the right end of the bar. Message rotation timing is not recorded; advance on a plain interval and pause on hover.

Below it, a white header: wordmark "VALLON ATELIER" centred or left in spaced uppercase black letters; primary navigation beneath or beside it — Men, Women, Private Previews, Gift Selection, The Anniversary Boot, Moments, Accessories, Boutiques, Services, About. Right-side utilities: search icon opening a full-width search field with the placeholder "Search…", account icon, wishlist icon, and a cart icon with a small count badge starting at 0. The header is sticky; on scroll it condenses to a slimmer bar (condense timing not recorded).

Each primary nav item opens a mega menu panel on hover or focus: two or three columns of text links (for Men: New Arrivals, The Timeless, Boots, Derbies, Oxfords, Loafers, Sneakers, View All) beside one or two photographic tiles with captions (for example "PHOTO: men's new arrivals — suede chukka boots" labelled "Men's New Arrivals"). Panels are white, hairline-bordered, full header width, with generous padding. Menu open/close uses the measured 300ms transition (see §8A).

## Hero

A full-viewport-width photographic hero, roughly 80–90vh on desktop. Placeholder label: "PHOTO: artisan hands lasting a cognac calfskin boot over a wooden last, workshop window light". Overlaid lower-left, in white: a small uppercase eyebrow "Shoemakers since 1938", a large headline "Leather, patience, and a last that fits like memory", one supporting line "Collections for men and women, made in our Bréval workshop from full-grain hides.", and two buttons side by side — solid white "Shop Men" and outlined white "Shop Women". A subtle slow fade-in on load uses the measured 2000ms fade (see §8A). No video, no parallax claim; scroll behaviour is not recorded.

## Category entrances

Directly under the hero, a three-tile row (Men / Women / Accessories), each tile a tall portrait placeholder ("PHOTO: man in espresso derbies crossing a cobbled lane", "PHOTO: woman in black ankle boots on pale stone steps", "PHOTO: belts, shoe trees, and care tins arranged on oak") with the category name in white uppercase at the bottom-left and a thin underline that extends on hover. Tiles touch edge-to-edge with hairline gutters. Hover image scale timing is not recorded; the underline uses the measured 300ms transition.

## Private previews split

A two-panel split section headed "The Private Previews": left panel "For Him" and right panel "For Her", each a landscape placeholder with a short line ("Early access to the autumn workshop run — small batches, numbered lasts.") and a text link "Discover the preview →". Panels sit on white with the heading centred above in 1.875rem. This section mirrors a seasonal early-access campaign; keep it quiet and editorial, no countdown timer.

## New arrivals carousel

Section heading "New Arrivals" (the page's single prominent H2-style heading) with Men / Women toggle tabs above a horizontally scrolling product carousel. Arrow buttons at the sides scroll one card at a time; drag/swipe also works. Each card: square-ish placeholder photo on a pale grey ground, an optional small badge pill ("New" in black on white, or "Timeless" outlined), product name in 1.125rem ("Ankle Boot 'Brenne' — black foulard calfskin, leather sole"), a muted colour/sole line, and price ("€540", or "€465" beside struck-through "€620" for a reduced pair). Invent eight products mixing boots, derbies, loafers, and a Chelsea boot, prices between €420 and €840, two of them reduced, three badged "New", three badged "Timeless". Card hover reveals a quick "Add to cart" bar sliding up from the photo's bottom edge using the measured 300ms transform transition; the second-angle photo swap on hover uses the measured 400ms opacity transition. Carousel slide timing is not recorded — use native scroll-snap rather than an invented animation.

## Referral banner

A full-width black band, centred white text: small eyebrow "Referral", headline "Give 10%, receive 10%", one line "Invite a friend to the atelier — they save on their first pair, and so do you.", and an outlined white button "Refer a friend". No form fields in the band itself.

## Anniversary boot feature

An editorial split: large placeholder left ("PHOTO: the anniversary boot in moro grain leather beside its original 1986 sketch") and text right — eyebrow "Forty years of one boot", heading "The 'Vallon' boot turns forty", two short paragraphs about a single pattern cut continuously since 1986, three small edition links ("Signature", "City", "Outdoor") as underlined text links, and a solid black button "Discover the limited editions". Background is white; a hairline rule separates it from the carousel above.

## Social strip

Heading "Follow the workshop" with the handle "@vallon.atelier.example" as plain text, above an infinitely scrolling horizontal strip of square placeholders (workshop benches, stitching close-ups, worn-in boots on travels). The strip auto-scrolls with a linear infinite animation; measured durations span 75000ms to 200000ms depending on strip width and viewport — implement one strip at 100000ms linear infinite and duplicate the sequence for a seamless loop. Pause on hover (pause behaviour itself is not recorded; implement it as a courtesy and note it in a comment).

## Boutiques and timeless entrances

A three-tile row echoing the category entrances: "Our Boutiques" ("PHOTO: boutique interior, oak shelves of boots"), "The Timeless" ("PHOTO: row of classic derbies in graduated browns"), and "Our Account" ("PHOTO: customer trying boots on a leather bench"). Below, a quiet text block listing fictional boutique towns in two columns — Bréval (the workshop), Port-Aurel, Sainte-Lise, Valmont, Kerbrun, and "All boutiques →" — each a placeholder link. No map embed.

## Services strip

Four columns with small line icons and short text: "Secure payment — pay in instalments at no extra cost", "Delivery — worldwide, see our conditions", "Returns — within 21 days of receipt", "Client service — by phone or email, we are listening". Each column ends with an underlined "Learn more" link. Hairline top border, white background, muted grey body text.

## Footer

A dense footer on white (or the near-black `#020617` with white text — choose white to match the measured light interface, reserving near-black for the announcement and referral bands). Top row: newsletter block — "Subscribe to our newsletter for workshop news and private offers." with an email input and black "Subscribe" button, inline only, never a pop-up. Link columns: Collections (Men, Women, Accessories, Shoe Care); Help (Contact us, Request a return, Press contact, Retailers, Refer a friend); About (Our story, Our know-how, The artisans, Our encounters, Careers); Legal (Returns policy, Legal notice, Terms of sale, Terms of use, Privacy choices). Bottom row: social text links (Instagram, Facebook, Pinterest), language selector "Français / English" as plain text links, and a small line "© 2026 Vallon Atelier — fictional demonstration storefront." A cart drawer (empty state: "Your cart is empty" with a "Discover our collections" button and Men / Women / Accessories shortcuts) slides from the right using the measured 300ms transform transition (100ms delay); a dimmed overlay fades with the measured 500ms opacity transition.

## §8A Motion Table

Only measured values appear below, taken from a rendered CDP capture at 1440×900 and 390×844 (genuine animation events in both viewports; loader, consent, and pop-up artifacts excluded). Anything not observed in that capture is honestly marked "not recorded" rather than estimated.

| Element / trigger | Effect | Duration | Easing | Evidence |
| --- | --- | --- | --- | --- |
| Announcement message rotation | Vertical slide (transform) | 500ms | cubic-bezier(.215,.61,.355,1) | CDP transition, both viewports |
| Sticky header on scroll | Top offset and padding change | 300ms | ease | CDP transition, both viewports |
| Header logo reveal | Opacity and width | 300ms | cubic-bezier(.215,.61,.355,1) | CDP transition, both viewports |
| Nav link underline on hover | Transform (slide-in label) | 300ms | cubic-bezier(.215,.61,.355,1) | CDP transition, desktop |
| Menu / panel underline pseudo-element | Transform | 600ms | cubic-bezier(.22,1,.36,1) | CDP transition, desktop (300ms on mobile) |
| Burger icon lines on toggle | Transform | 400ms | cubic-bezier(.215,.61,.355,1) | CDP transition, both viewports |
| Search panel open | Clip-path wipe, 200ms delay | 500ms | cubic-bezier(.215,.61,.355,1) | CDP transition, both viewports |
| Search / drawer overlay | Fade (opacity) | 500ms | cubic-bezier(.215,.61,.355,1) | CDP transition, both viewports |
| Cart drawer open/close | Slide (transform), 100ms delay | 300ms | cubic-bezier(.215,.61,.355,1) | CDP transition, mobile |
| Hero / feature container | Transform | 700ms | cubic-bezier(.215,.61,.355,1) | CDP transition, both viewports |
| Category / product image on hover | Slow scale settle | 2000ms | cubic-bezier(0,0,.2,1) | CDP transition, desktop |
| Product card hover overlay | Fade in (opacity) | 100ms | cubic-bezier(.4,0,.2,1) | CDP transition, desktop |
| Product card quick-add bar on hover | Slide up (transform) | 300ms | cubic-bezier(.215,.61,.355,1) | CDP transition, desktop |
| Product card caption on hover | Fade (opacity), 0–100ms delay | 300ms | cubic-bezier(.215,.61,.355,1) | CDP transition, desktop |
| Buttons hover | Colour and background-colour | 300ms | cubic-bezier(.4,0,.2,1) | CDP transition, both viewports |
| Social photo strip | Infinite horizontal marquee | 100000ms / 150000ms / 200000ms desktop; 75000ms / 100000ms / 120000ms mobile | linear | CDP animation, both viewports |
| Social strip photos entering | Fade in (opacity), staggered 0–900ms delay | 2000ms | cubic-bezier(.215,.61,.355,1) | CDP transition, both viewports |
| Mega menu panel open/close | Opacity and visibility | not recorded | not recorded | Not isolated in capture |
| Product card second-angle photo on hover | Cross-fade (opacity) | not recorded | not recorded | Not isolated in capture |
| Carousel slide between cards | Scroll / transform | not recorded | not recorded | Not measured; use scroll-snap |
| Scroll-reveal of sections beyond the social strip | Any | not recorded | not recorded | Not isolated in capture |

General easing character observed: `cubic-bezier(.215,.61,.355,1)` for most movement, `cubic-bezier(.4,0,.2,1)` for small UI colour changes, `cubic-bezier(.22,1,.36,1)` for panel underlines, and plain `ease` on the sticky header. Keep every interaction within the durations above; do not invent new ones.

## Responsive

Measured breakpoints in the stylesheet: 480px, 750px, 768px, 1024px, 1280px, 1440px, 1920px, and 2560px. Implement: below 768px the header collapses to wordmark, search, account, and cart icons with a hamburger opening a full-height drawer menu (accordion sub-menus for Men and Women, 600ms expansion from §8A); category tiles stack vertically; the previews split stacks; the carousel shows one-and-a-peek cards with scroll-snap; services become two-by-two; footer columns stack with the newsletter first. Between 768px and 1024px, tiles go two-up and the carousel shows two-and-a-peek. At 1280px and above, content is contained with wide margins while hero, referral band, and social strip stay full-bleed; at 1920px and beyond, cap the contained width and let photography breathe. These behaviours are inferred from the measured breakpoints and markup structure; they were not verified in a rendered pass at each width, so treat exact column counts as guidance, not gospel. Touch targets stay at least 44px; hover-only reveals (quick-add bar, second photo) must have tap equivalents or simply remain visible on touch.

## What does not exist

- No cookie or consent banner, no newsletter pop-up, no exit-intent modal, no country-picker overlay — ever.
- No video hero, no parallax scrolling, no scroll-jacking, no custom cursor.
- No countdown timers, stock counters, or pressure-selling widgets.
- No real brand names, real boutique cities, real product names, or real prices — everything is fictional.
- No external images, fonts, or scripts; placeholders and system type only.
- No invented hex colours beyond the seven in §1, and no invented motion durations beyond §8A.

## Build

Build one self-contained HTML file with embedded CSS and vanilla JavaScript. Structure: announcement bar, sticky header with mega menus, hero, category tiles, previews split, new-arrivals carousel with Men/Women tabs, referral banner, anniversary feature, social marquee, boutiques/timeless tiles, services strip, footer, cart drawer with overlay, search overlay field, mobile drawer menu. Use semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), labelled placeholder boxes with `role="img"` and descriptive `aria-label`s, focus-visible states on every interactive element, and `prefers-reduced-motion` handling that disables the marquee and fades. All links point to `.example` URLs; the newsletter and search forms prevent default submission and show a quiet inline confirmation. Keep the JavaScript small: menu toggling, drawer toggling, tab switching, carousel arrows, announcement rotation.

## Verify

Check before delivering: the page renders with no external requests; only the seven §1 hex values appear in the CSS; every duration in the code matches a §8A row or is an instant change; no consent banner or pop-up exists anywhere; all links use `.example`; placeholder boxes carry descriptive labels; the cart drawer, mega menus, mobile menu, tabs, and carousel all work by keyboard as well as pointer; layout holds at 390px, 768px, 1024px, and 1440px widths without horizontal scrolling; reduced-motion mode stills the marquee; and no real brand, place, or product name appears anywhere in the file.
