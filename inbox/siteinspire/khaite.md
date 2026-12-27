---
title: Vela Marne — Quiet Luxury Womenswear
sourceUrl: https://khaite.com
siteType: E-commerce
author: tole
tags: fashion, luxury, minimal, editorial, womenswear
---

# Vela Marne — Quiet Luxury Womenswear

## Role

You are a front-end developer building a single-page replica of a quiet-luxury womenswear and leather-goods storefront homepage. Work from this specification only. Recreate the layout, hierarchy, spacing rhythm, and motion behaviour described below with fictional copy and labelled placeholder media. Do not fetch real photography, real product data, or any third-party asset.

## Goal

Produce one self-contained page that feels like an austere fashion house homepage: a black announcement strip, an oversized serif wordmark that shrinks into the header as the visitor scrolls, a restrained mega-menu, three full-bleed editorial hero panels stacked vertically, and a spare footer with a newsletter signup. The page should read as mostly image, very little text, black on white, with small sans-serif navigation and italic serif display titles.

## Rules

- Fictional brand throughout: the house is called Vela Marne. Never use any real brand, product-family, designer, or retailer name.
- All links point to `.example` destinations (for example `https://vela-marne.example/collections`) and any email address uses `.example` (for example `atelier@vela-marne.example`).
- Every photograph or video is a labelled placeholder box: a flat neutral rectangle with a centred caption such as `[Placeholder: full-bleed campaign film — model with structured tote, studio light]`. No external images, no stock URLs, no generated imagery.
- No cookie banner, consent bar, privacy popup, marketing popup, chat widget, or seasonal overlay of any kind.
- No prices, no product grid, and no checkout on this page. It is a homepage of editorial panels and navigation only.
- Keep copy short. If a section below does not name a piece of text, do not invent extra paragraphs, badges, ratings, or promotional claims.
- Respect `prefers-reduced-motion`: disable the logo scrub, fades, and transitions for visitors who request reduced motion.

# Replica Specification

## §1 Palette and type

Measured palette, seven values only:

- Ink black `#000` — announcement bar background, primary text, wordmark, footer text.
- Paper white `#fff` — page background, hero title text over dark media, announcement text.
- Hairline grey `#e9e9e9` — dividers, drawer borders, input underlines.
- Mist grey `#f8f8f8` — quiet panel and drawer backgrounds.
- Stone grey `#dadada` — placeholder box fill and disabled states.
- Mid grey `#7f7f7f` — secondary footer links and muted captions.
- Slate grey `#757575` — placeholder captions and small print.

No accent colour. Colour comes only from the placeholder media areas, which stay neutral stone. Buttons are text with an underline rule, never filled pills, except the primary button inside drawers, which is black with white text.

Type is two voices. Display: a refined old-style serif with true italics, used for the wordmark (large, letterspaced, uppercase), hero titles (italic, sentence case, about 20px on small screens and 28px from 767px up, line-height 120%), and occasional uppercase serif eyebrows at 20–32px. Interface: a clean grotesque sans-serif at small sizes — 12px (0.75rem) for navigation and buttons, 13px (0.8125rem) for body and announcement text, 10px (0.625rem) for the smallest labels — with slight letter-spacing on uppercase labels (about 0.035rem) and line-height around 160% for running text. Weight stays light to regular; nothing is bold except, sparingly, a price or total inside a drawer. The contrast between tiny sans labels and large italic serif titles is the whole typographic identity, so preserve that scale gap.

Layout constants: content container max-width about 120rem with generous side padding (2.5rem on small screens, 5rem from 768px up inside hero panels). Hero copy block max-width about 33.75rem. Breakpoints that matter: 768px (tablet, hero padding and title size step up), 992px (desktop navigation replaces the mobile toggle, hover menus enable), and 1200px (small refinements such as the announcement close button growing).

## §2 Announcement bar

A slim black strip pinned to the very top, sticky, above everything else. Centred white sans text at 12–13px reads: "Complimentary shipping on all orders worldwide." Small previous/next chevron buttons flank the message, implying a rotating set of notices; disabled chevrons sit at 30% opacity. A tiny close cross sits at the right edge, vertically centred. The bar reveals by expanding its max-height from 0 to about 9.375rem. There is also a light variant (white background, black text) used when the header sits over a pale hero; implement the black variant as default and the light variant as a modifier class. Closing the bar collapses it and the header below moves up to fill the space.

## §3 Header and shrinking wordmark

Below the announcement bar, a transparent header overlays the first hero. Left: desktop navigation items (Featured, Shop, Gifts, Leather Goods, Collections, Sale) as small uppercase sans labels. Right: Search, Stores, Account, and Cart (0) as text actions. Centre or left-of-centre: the wordmark.

The signature behaviour: on load the serif wordmark spans nearly the full viewport width, sitting low over the first hero like a masthead. As the visitor scrolls the first 450px, it smoothly shrinks and rises into the header bar, ending as a compact logo about 156px wide on desktop and 115px wide on mobile, parked about 12px (desktop) or 16px (mobile) from the top. The shrink is scrubbed directly to scroll position — scrolling back up reverses it exactly. While it is still large, the wordmark does not receive clicks; once fully shrunk it becomes the home link. Header text starts white over the dark hero and switches to black once the header is over light content or a menu is open.

On mobile the left navigation collapses to a single "Menu" toggle; Search, Account, and Cart remain as compact actions, and the wordmark still performs the same shrink to its smaller final width.

## §4 Mega menu and mobile drawer

Hovering (desktop, from 992px, hover-capable devices only) or focusing a top-level item opens a full-width white dropdown panel under the header. A translucent black mask fades in behind the panel over the page. Inside, columns of small sans links grouped under quiet headings. For "Shop": Ready-to-Wear (Dresses, Shirts & Tops, Knitwear, Leather Jackets, Outerwear & Coats, Pants & Shorts, Skirts, T-Shirts & Tanks), Denim (Straight, Wide Leg & Flare, Relaxed), Handbags (Top Handle, Clutches & Evening, Totes, Shoulder Bags, Crossbody Bags), Shoes (Boots, Flats, Pumps, Mules, Sandals), and Accessories (Belts, Jewelry, Soft Accessories, Eyewear). For "Leather Goods", group by family names invented for this replica (for example Petal, Marlowe, June, Odette, Lilac, Wren) and by silhouette, plus a belt list (Dome, Benny-style names replaced with fictional ones such as Arc, Loop, Column, Sable). For "Collections": a season list (Pre-Fall, Spring/Summer, Resort, Fall/Winter across two years) and a Runway entry. For "Gifts": Soft Focus, Signature Forms, Objects of Desire, Finishing Touches. Each panel may include one small editorial placeholder image with a caption on the right side, with previous/next carousel chevrons. Moving the pointer away closes the panel and the mask fades out.

On mobile, tapping Menu slides in a full-height drawer from the side containing the same hierarchy as nested accordions: Featured, Shop, Gifts, Leather Goods, Collections, Sale, then Stores, Account, and a "Ship to: United States" row at the bottom. A "Close mobile menu" cross sits at the top. Sub-panels replace the list with a back affordance and a "Home" breadcrumb row.

## §5 Hero panel one — the tote film

The first screen is a full-bleed, full-height editorial panel. Media: a muted, looping, autoplaying campaign film placeholder filling the viewport (`[Placeholder: campaign film — structured tote carried through a pale studio]`), with a separate portrait crop for mobile. The whole panel is one large link to the tote collection. Copy sits left, vertically centred, in white: an italic serif title "The Petal Tote" at 20px rising to 28px on larger screens, and beneath it a single text button "Discover" in white with a thin underline rule that retracts on hover. Nothing else — no eyebrow, no paragraph, no price. The header and oversized wordmark overlay this panel.

## §6 Hero panel two — gift guide

Directly below, a second full-bleed panel of the same construction: full-width media placeholder (`[Placeholder: still life — boxed leather goods and ribbon on stone]`), white italic serif title "Gift Guide", and one underlined text button "Shop". Copy alignment may mirror the first panel, but the restraint is identical: title plus one action, generous empty media around them. If a panel carries more than one slide, show small hollow pagination dots centred near the bottom (8px circles, white 1px border, filled white when active, about 1.5rem from the bottom on mobile and 2.5rem from 768px up); a single slide hides its dot.

## §7 Hero panel three — resort collection

A third full-bleed panel closes the editorial stack: media placeholder (`[Placeholder: resort campaign — pale tailoring against a bright wall]`), italic serif title "Resort 2027", and one underlined "Shop" button. After this panel the page goes straight to the footer; there is no product carousel, no editorial article row, and no social strip on the homepage. The total page is short — roughly four viewport heights on desktop — and that brevity is intentional.

A parallax-cover treatment is available to hero panels: as the next section scrolls over a hero, a black overlay over the hero deepens in opacity, driven by scroll. Implement it as a scroll-linked opacity on an overlay layer that never intercepts clicks; the exact opacity curve is not recorded, so keep it subtle and linear with scroll.

## §8 Footer, signup, and utility drawers

The footer is white, black text, small sans. Top: a signup block headed "Sign up for Vela Marne updates" with the line "Receive access to our latest collections and news.", an email input with only a bottom hairline border, and a text submit button. Below, a row of quiet links: About, Contact Us, Shipping & Returns, FAQ, Ship to: United States, Privacy Policy, Terms & Conditions, Accessibility, Careers, Book An Appointment, Country/Region — United States (USD$), Accessibility Settings. Bottom line: "© 2026 Vela Marne. All rights reserved." Secondary links use mid grey and darken on hover.

Utility surfaces that exist but stay closed on load, each sliding or fading in over a dimmed page when invoked:

- Mini cart drawer: heading "Shopping Cart (0)", close cross, empty state "Your cart is empty. Explore the latest arrivals."
- Search overlay: a full-width search field dropping from the header with a suggestions area beneath it; the suggestions panel animates its background, padding, and max-height as it opens.
- Shipping-location selector: "Select shipping location", "You are currently shopping in United States", then a long grouped country list by region (North America, South America, Europe, Asia, Middle East, Africa, Oceania) with currency codes.
- Appointment booking drawer: a five-step flow — 1. Select a service, 2. Select a location, 3. Select a date and time, 4. Personal information, 5. Confirm — with Previous / Back / Continue text buttons.

Build these as hidden panels with open/close behaviour; their inner commerce logic is out of scope.

## §8A Motion Table

Evidence order: rendered animation events first, then measured stylesheet values, then script literals. Anything not observed is marked not recorded; do not invent timings.

| Trigger | Element | Effect | Duration | Easing |
| --- | --- | --- | --- | --- |
| Page load | Whole layout wrapper | Fades in from transparent | 1000ms | ease per keyframe |
| Page load | Announcement bar | Expands max-height from 0 to about 9.375rem | 500ms | ease |
| Scroll, first 450px | Serif wordmark | Shrinks from full viewport width to 156px desktop / 115px mobile while rising into the header; scrubbed to scroll, fully reversible | not recorded (scroll-scrubbed) | not recorded |
| Scroll | Hero parallax overlay | Black overlay opacity deepens as the next section covers the hero | not recorded (scroll-linked) | not recorded |
| Hover / focus on nav item (desktop) | Header mask behind mega menu | Fades and toggles visibility | 300ms | ease |
| Hover / focus on nav item (desktop) | Mega menu panel | Opens under header; exact panel timing not recorded | not recorded | not recorded |
| Click Menu (mobile) | Mobile drawer and header mask | Drawer slides (top offset transition) with mask fade | 300ms | ease |
| Click Search | Search suggestions panel | Background colour, padding, and max-height transition open | 300ms | ease |
| Click announcement close | Announcement bar | Collapses max-height | 500ms | ease |
| Hover on text button | Underline rule under label | Rule height retracts to 0; on the alternate style it grows to 1px | 200ms | not recorded |
| Hover on links and buttons | Text and border colour | Colour cross-fade | 300ms | ease |
| Media entering viewport | Hero and menu images | Opacity fade-in | 600ms for images, 300ms for media wrappers | ease |
| Hero slide change | Pagination dots | Fill cross-fade on the active dot | 300ms | ease |
| Menu promo carousel arrows | Previous/next chevrons | Opacity fade | 300ms | ease-out |
| Continuous | Hero campaign film | Muted loop playback | not recorded | not recorded |
| Any | Staggered text reveals, marquee, cursor follower | Not observed | not recorded | not recorded |

General transition character: almost everything is a 300ms ease fade or slide. There is no bounce, no spring, no elastic easing anywhere. Keep motion quiet and let the logo scrub be the only dramatic gesture.

## Responsive

Desktop at 1440×900: announcement bar, transparent header with full navigation, oversized wordmark over a full-height hero film, two more full-bleed panels, footer. Page height is roughly four viewports. Hover mega menus with the fading mask are desktop-only (from 992px and only on hover-capable devices).

Mobile at 390×844: navigation collapses behind the Menu toggle and drawer; the wordmark still shrinks on scroll but to 115px; hero media switches to portrait crops (mobile-visible variants replace desktop ones at the 768px boundary); hero titles drop to 20px; hero copy padding tightens from 5rem to 2.5rem; pagination dots sit closer to the bottom edge; footer links stack. Touch targets for close crosses and chevrons stay small visually but should keep a comfortable hit area. Nothing is hidden on mobile that changes the page's meaning — the same three panels, signup, and footer appear in the same order.

## What does not exist

- No cookie or consent banner, and no marketing popup.
- No product grid, prices, quick-add, wishlist hearts, or ratings on the homepage.
- No blog, journal, or article cards; no Instagram or social feed strip.
- No chat bubble, help widget, or back-to-top button.
- No hero headline paragraph, eyebrow kicker, or dual call-to-action buttons — one title, one underlined action per panel.
- No coloured accent, gradient, shadow-heavy card, or rounded pill button anywhere.
- No loader screen or intro gate; the page simply fades in.

## Build

Build a single HTML page with embedded styles and a small script. Semantic landmarks: announcement region, header with nav, main containing three hero sections, footer. The wordmark is inline SVG text or styled serif text whose width and top offset are driven by a scroll listener mapping the first 450px of scroll to progress 0–1, interpolating width from viewport width to 156px (or 115px under 769px) and top position into the header; disable its pointer events until progress reaches 1. Mega menus open on hover/focus from 992px with the mask fading via a 300ms opacity/visibility transition. The mobile drawer, mini cart, search overlay, location selector, and appointment drawer are fixed panels toggled by their triggers, closing on cross, mask click, or Escape. Placeholder media are stone-grey boxes with centred slate captions and the correct aspect behaviour (object-fit cover equivalents). All links use `.example` destinations. Honour `prefers-reduced-motion` by removing the scrub and transitions.

## Verify

Check at 1440×900 and 390×844: announcement bar visible and closable; wordmark starts near full width and lands at 156px / 115px after 450px of scroll, reversing on scroll up; each desktop nav item opens its mega menu with the mask fading in 300ms; mobile Menu opens the drawer with nested accordions; three hero panels each show one italic serif title and one underlined action over a labelled placeholder; footer signup and link row present; cart, search, location, and appointment panels open and close; no cookie banner, popup, price, or real brand name appears anywhere; only the seven palette values are used; keyboard focus reaches every nav item, button, and drawer control with a visible focus state.
