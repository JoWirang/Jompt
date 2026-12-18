# Verdant Market West — Sneaker & Footwear E-Commerce Store (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds e-commerce storefronts exactly 1:1, without adding, changing or "fixing" anything.

## Goal
Build a 1:1 replica of the Verdant Market West homepage (verdantmarketwest.example), a fictional Egyptian online sneaker store with prices in EGP. One self-contained `index.html`, homepage only. English copy verbatim.

## Rules
- Copy text verbatim, including capitals written literally in HTML (no CSS text-transform), punctuation and numbers ("EGP 4,559.00", "EGP 6,499.00[-30%]", "+20 100 555 0199", "123-456-789", "© 2026 Verdant Market West. All rights reserved.").
- Add nothing: no extra sections, cookie banner, newsletter pop-up, badges or decoration. The BEST SELLERS second page is not built.
- Only one motion is verified: the red marquee scrolling. The "BEST SELLERS" nav underline is a hover state without motion. The red oval outline around the red nav item is permanent. Product cards stay still. No scroll reveal.
- Truncated texts stay truncated. Unrecorded product names stay unrecorded (use labelled placeholders).
- Photos become labelled placeholder panels. Generic font stacks. No audio, video or external assets.

---

# Replica Specification

## §1 Identity
- Name "Verdant Market West"; domain verdantmarketwest.example.
- Site type: online sneaker/footwear store (Egypt, prices in EGP). Tab title not recorded.
- No cookie banner, no login gate, no age gate. Observed 27 Nov 2026 at desktop.
- Palette in words: white page, black text, black top bar with white text, bright red marquee with white text, red small hero kicker, black "Shop Now" button, pale grey product tiles.
- Type: bold uppercase sans for very large headings; plain small uppercase sans for body and nav; small plain prices.

## §2 Top Bar
- Black bar, white text: "Buy now pay later".

## §3 Header and Navigation
- Logo "Verdant Market West" centred.
- Nav: "BEST SELLERS" "MEN" "WOMEN" "KIDS" "BRANDS" "STRIDEX KIDS" "Verdant Market West" (red, with a permanent red oval outline).
- Right: account, search, "Open cart 0".
- Hover on "BEST SELLERS": an underline appears under the text.

## §4 Red Marquee Strip
- "BLACK Verdant Market West UP TO 70% OFF" repeated, ending with "TERMS AND CONDITIONS APPLY" (cut at the screen edge). Moves sideways.

## §5 Hero
- "BLACK Verdant Market West IS HERE" (small, red).
- "Verdant Market West" / "UP TO 70% OFF" (very large, bold, black capitals).
- White trainer photo in the background (placeholder). Black button "Shop Now".

## §6 Shop by Brand
- "SHOP BY BRAND" — "STRIDEX" "VAULTRA" "KORVA" "TRUE AXIS" "SKYLINE 23".

## §7 Shop by Sport
- "SHOP BY SPORT" — "RUNNING" "LIFESTYLE" "BASKETBALL" "FOOTBALL" "SKATEBOARDING".

## §8 New Arrivals and Best Sellers
- "NEW ARRIVALS" — heading only; product names and prices not recorded.
- "BEST SELLERS" — "Stridex Raptor Freestyle Football Boots" / "Verdant Market West price" "EGP 4,559.00" / "Regular price" "EGP 6,499.00[-30%]" / button "Choose options". Other products not recorded.

## §9 Our Story
- "Our Story" — "Verdant Market West started with one mission: give Egypt's sneaker community access to 100% authentic heat — no" (truncated).

## §10 Reviews
- "4.9★ — LOVED BY 10,000+ CUSTOMERS ACROSS EGYPT" — "AMAZING PRICE" / "KARIM".

## §11 Newsletter (in-page, not a pop-up)
- "JOIN THE Verdant Market West COLLECTIVE" — "BECOME A MEMBER" — "Early access to drops. Exclusive deals. Sneaker culture content. Sign up free and unlock your discou" (truncated).

## §12 Footer
- "EMAIL" "hello@verdantmarketwest.example" — "CALL US" "+20 100 555 0199" — "TAX NUMBER" "123-456-789".
- "SHOP" Men / Women / Kids / Verdant Market West — "COMPANY" About / FAQ / Contact Us — "LEGAL" Returns, Exchanges & Refunds / Shipping Policy / Terms & Conditions — "SOCIAL" Photo App / Social Feed / Clip App.
- "© 2026 Verdant Market West. All rights reserved."

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Red marquee strip, text moving sideways | load | verified | not recorded (placeholder speed) |
| 2 | Hero image and headline | load | not observed; static | not recorded |
| 3 | "BEST SELLERS" nav underline | hover | hover state, no motion | not recorded |
| 4 | Product card / "Choose options" hover | hover | no visible change | not recorded |
| 5 | Scroll reveal | scroll | not observed; none | not recorded |

Measured CSS reference: transform .2s ease-in-out dominant; background-color 0.3s ease; common easing cubic-bezier(0, 0, 0.2, 1); breakpoints 700px / 699px (phone/desktop split), 992px, 1200px.

## Responsive
Only desktop was checked. Use the measured 699/700px split: below 700px the nav collapses to icons, brand and sport rows become 2-column grids, product grid one column.

## What Does Not Exist
- No cookie banner, login gate, age gate, loader, counter, scroll reveal or carousel.
- The BEST SELLERS listing page ("341 PRODUCTS", filters, pagination 1–11, "Korva Class Graphic Hoodie" "EGP 3,709.00" / "EGP 5,299.00[-30%]") is documented only, not built.

## Build
One `index.html`, inline CSS/JS, labelled gradient placeholders for hero and products, CSS marquee, hover underline.

## Verify
- Copy verbatim and in order; truncated texts unchanged.
- No external requests; marquee stops under `prefers-reduced-motion`.
