# Pebble Craft Co — Handmade Eyewear E-commerce Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds quiet, editorial fashion e-commerce stores: a rotating announcement bar, a large letter-spaced wordmark, a pale-grey photo hero and a dense five-column product grid.

## Goal
Build a 1:1 replica of Pebble Craft Co (https://pebblecraftco.example), a fictional handmade eyewear brand inspired by Tangier, travel and storytelling. One `index.html` with two views: Home (`#/`) and About us (`#/about`). English copy verbatim; prices in Saudi riyal exactly as displayed ("SR").

## Rules
- Copy text verbatim, including typos and odd spacing ("FAQ's", "Brand Account Bag 00", "2026© Pebble Craft Co ALL RIGHTS RESERVED").
- Colours are described in words: white background, black text, pale-grey product photo backgrounds. Measured supporting values: `#fff`, `#000`, grey `#a3a3a3`, cream `#e1dec7`, green `#289b1f`. Do not invent other hex codes or font names.
- Type: a plain grotesque sans (falls back to Helvetica/Arial-like stacks) in small caps-style uppercase for navigation; large, widely spaced capitals for the "Pebble Craft Co" wordmark. Text sizes: body 1.3rem; large 1.8 / 2 / 2.2rem; medium 1.3 / 1.6rem; small .9rem. Radius .2rem.
- Only measured durations: colour/opacity .2s, background/transform .1s–.2s, "all" .35s ease-in-out, opacity 666ms, opacity .5s, page fade .5s, a 10s linear infinite rotate. Anything else is "not recorded" — do not invent timings.
- Do not replicate the cookie banner (none was seen), the newsletter pop-up seen over the grid, the blur-to-sharp image loading, or the blank first load. Do not map badges to specific products.
- All photos (hero, products, About model) are labelled placeholders. Breakpoints: 767.98px (phone), 820–1180.08px (tablet), 1180.1px+ (desktop).

---

# Replica Specification

## §1 Identity
- Name: Pebble Craft Co. Type: e-commerce / fashion (eyewear). Language English; currency Saudi riyal (SR) as shown on the live site.
- Handmade eyewear inspired by Tangier, travel and storytelling; founded in 2020 by Bina Bellweather, her husband and Valeria Rook.
- Observed live on 27 Nov 2026 (desktop): home loaded twice, scrolled fully, key elements hovered twice, About opened. No login.

## §2 Announcement bar (rotates between two messages)
"Inspired by the prolific and tumultuous city of Tangier — Welcome to Pebble Craft Co." / "A Gift from Pebble Craft Co: A Limited-Edition Zine with Every Purchase. While Stocks Last." The interval was not measured.

## §3 Header
Left "Shop Journal Search"; right "Brand Account Bag 00"; centred large letter-spaced wordmark "Pebble Craft Co" (the logo is the page's H1). "Brand" opens on click a menu "About us / Contact / FAQ's" with no observed slide or fade. Hovering "Shop" opens nothing.

## §4 Hero
A large pale-grey photo of a pile of black sunglasses, with two small thumbnails centred at its foot — one sharp, one blurred (a static state, no crossfade). Shop links: "Shop Icons 33", "Shop Jadhb 52", "Shop All 08". White background, black text.

## §5 Product grid (five columns, pale-grey photos)
- "Sama | Myrrh Acetate | Grey Lens — Sama 1,950.00 SR"
- "Ihya 1,850.00 SR", "Gambia 1,850.00 SR", "Noor 1,850.00 SR", "Dil 1,850.00 SR", "Agha 1,850.00 SR", "Gray 1,850.00 SR", "Ruh 1,450.00 SR", "Saudade 1,950.00 SR", "Mektoub 1,700.00 SR", "Bamba 1,950.00 SR", "Quwa 1,850.00 SR", "Leila 1,950.00 SR", "Junayd 1,850.00 SR", "Nazim 1,950.00 SR", "Daryan 1,850.00 SR".
- Visible badges on the page: "NEW", "BESTSELLER", "POPULAR", "LAST ITEM" (mapping to products not recorded — show them as a legend, not on tiles).
- Every tile has a heart "Toggle wishlist" control (35 on the page) and two images. Hovering "Sama" swaps instantly between a model shot and the product shot (a hover state, not an animation).

## §6 Footer
- Brand line (cut on the home page): "Pebble Craft Co is inspired by Tangier, travel, and the art of storytelling. Founded in 2020 by Bina Bel…"
- Newsletter: "Sign up and receive 10% off on your first order"; field "Email address"; "Subscribe" disabled until an address is entered.
- Links "About / Contact / FAQ / Privacy policy / Terms & Conditions".
- "Saudi Arabia LOCATION SAR ر.س CURRENCY"
- "INSTAGRAM / FACEBOOK / SPOTIFY"
- "2026© Pebble Craft Co ALL RIGHTS RESERVED"
- "CREDITS"

## §7 About us view
Verbatim: "Pebble Craft Co is inspired by Tangier, travel, and the art of storytelling. Founded in 2020 by Bina Bellweather, her husband and Valeria Rook, we transform personal memories, global cultures, and creative perspectives into distinctive handcrafted eyewear. Due to the founders' acclaimed backgrounds in fashion, the brand transforms colors, cultures, and characters into distinctive designs. Each style reflects a specific love of exploration, craftsmanship, and expression." Then a large model photo placeholder and the shop grid continues below.

## §8A Motion Table
| No. | Motion / element | Trigger / location | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Announcement bar switches between 2 messages | Auto, top of page | Verified | not recorded |
| 2 | Hero thumbnails, one sharp / one blurred | Auto, under the hero photo | Not observed as motion | not recorded |
| 3 | Product image swap (model ↔ product) | Hover, "Sama" tile | Not observed as motion (instant state) | not recorded |
| 4 | Images load blurred then sharpen | Load / scroll | Not observed as motion (loading effect, not built) | not recorded |
| 5 | "Shop" menu opens | Hover, header | Not observed (nothing opens) | not recorded |
| 6 | "Brand" menu opens | Click, header | Not observed as motion (appears instantly) | not recorded |

Documented: 1. Not observed: 5.

## Responsive
Only desktop was observed. Use the source breakpoints: 5 columns on desktop, 3 on tablet, 2 on phone.

## What Does Not Exist
Cookie banner (none seen); the newsletter pop-up and the loading blur are not built; no form submitted, no login.

## Build
One self-contained `index.html`, inline CSS and JS, hash views Home and About, rotating announcement bar, click-open "Brand" menu, wishlist toggles, CSS hover swap on "Sama", disabled-until-typed "Subscribe", generic font stacks, no external requests.

## Verify
- Sixteen products with exact "SR" prices in a five-column grid; hearts toggle; "Sama" swaps image on hover.
- "Brand" click shows "About us / Contact / FAQ's"; "Shop" hover does nothing.
- The footer reads "2026© Pebble Craft Co ALL RIGHTS RESERVED"; no cookie banner, no pop-up, no `<video>`, no external requests.
