# Alba Botanicals North — Product Studio Store (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds small studio shops exactly: full-bleed photo hero, lowercase type everywhere, plain white product grid, nothing decorative added.

## Goal
Build a 1:1 replica of the Alba Botanicals North storefront (fictional, https://albabotanicalsnorth.example): one shop homepage plus a verse camera product detail view that reuses the top bar, header and footer. English only, light theme. Prices are a snapshot from 22 Nov 2026, not live prices.

## Rules
- Copy text verbatim, including lowercase. The about paragraph is all lowercase; keep it.
- Snapshot prices: verse camera $699 → $349; glowstone lamp 3-stone from $119 → $99 (3d-printed base $119 $99; walnut base $139 $129). The 5-stone edition is "sold out" with NO price and NO add to cart.
- Add nothing: no extra sections, popups, cookie banner, marquee, arrows, eyebrow labels, loader.
- The base selector is a real toggle with a pressed state (3d-printed base selected); clicking the other option moves the pressed state and changes the shown price. Not static text, not a dropdown.
- "add to cart", "inquire", "customize now" and "subscribe →" are display only: no cart, checkout or real submit.
- Do not make fonts extra bold. Do not add animation: none was observed.
- Replace every photo with a CSS placeholder of the same composition. Generic font stacks, invented hex values, no external resources.

---

# Replica Specification

## §1 Identity
Alba Botanicals North, product studio e-commerce. Tagline "objects for your inner child". Categories: design, art, lifestyle, home living, e-commerce.

## §2 Site map
Shop homepage; verse camera detail view (linked from the first card). Footer policy links (shipping, returns, warranty, privacy) and the customiser are not verified: plain links. No login, no paywall.

## §3 Colour
Top bar black (~#0d0d0d) with white text. Hero photo: green and yellow flower field, red flowers, light-blue dress, pink/white fabric; logo and nav white over it. Shop, press, about, newsletter and footer on white with near-black text (~#151515). Old price struck through; sale price shown as the main price.

## §4 Typography
Logo: soft white lowercase serif. Nav: small white sans. H1 "Alba Botanicals North" lowercase. "shop ↓" in a handwritten style. Product text small lowercase sans. Weights regular.

## §5 Layout & order
Top bar → hero (full-bleed photo, logo top-left, nav top-right, centred h1, overlay line, "shop ↓") → shop (grid of 5 cards) → "our work in the press" (8 quotes, static grid) → "about" → newsletter → footer.

## §6 Section copy
### Top bar
"black friday sale · free U.S. shipping above $200"

### Hero
Photo: a girl running through a field of flowers, hair and dress in motion blur. Logo "Alba Botanicals North". Nav: "about", "newsletter", "photo feed", "hello@albabotanicalsnorth.example". H1 "Alba Botanicals North". Overlay "objects for your inner child". Link "shop ↓" scrolls to the shop.

### Shop
1. "verse camera" — badge "free shipping" — image "a white and red instant camera" — "$699" struck → "$349" — "promptable instant camera that writes poems, and more." — "made with rowan mallory & ezra shin kale" — "add to cart".
2. "glowstone lamp · 3-stone edition" — badge "$20 off" — image "three glowing stones on a walnut base" — "from $119" struck → "$99" — "modular stacking lamp." — "made to order in northport, ships within 1 week." — "made with amelia lund" — base selector "3d-printed base $119 $99" (pressed) / "walnut base $139 $129" — "add to cart".
3. "autumn moon" — badge "now available" — image "a glowing stone bowl lamp with a warm orange center" — "sculpt and order your own custom stacking lamp." — "made with jonah pell" — link "customize now". No price, no add to cart.
4. "verse camera · custom batch" — image "four custom verse cameras in blue, terracotta, lavender and grey" — "business poetry for business customers." — button "inquire". No price, no badge.
5. "glowstone lamp · 5-stone edition" — image "five stacked stones with one red" — "modular stacking lamp. stack it, spin it, style it." — "made with amelia lund" — "sold out". No price, no add to cart.

### our work in the press
- Swift Ledger — "Creative technologists are on a mission to make tech a little weirder—and a lot more fun."
- The Margin — "It's a delightful object."
- TechBeat — "Screens dominate our daily lives; the verse camera offers a refreshing departure from the norm."
- Lens Planet — "I've never been more intrigued by a camera that doesn't actually take photos."
- Maker Journal — "I actually really love this project."
- Ping Pong Daily — "It's actually pretty cool."
- GadgetScope — "Way more interesting than megapixels."
- Device Weekly — "An ingenious device."

### about
"Alba Botanicals North is a product studio based in northport and harborview. our products are actually the byproducts of our true focus — reinventing ourselves and embracing our humanity in the age of AI. let the robots do the boring stuff. now, we get to play." Signed "Kerin".

### Newsletter
"get newsletter updates" — required email field + "subscribe →" (no real submit) — "occasional letters about what we're making, who we're making it with, and early access to drops." — link "read past letters".

### Footer
"shipping", "returns", "warranty", "privacy", "hello@albabotanicalsnorth.example". No copyright line.

### Verse camera detail view
Same top bar, nav and footer. Only the card facts: name, badge, "$699" → "$349", description, "made with" line, "add to cart". Gallery, long description, reviews and related products are not verified: leave them out.

## §8A Motion Table
| # | Trigger | Element | Behaviour | Status |
|---|---|---|---|---|
| 1 | Click | Base selector | Pressed state moves; price changes to the chosen option | Verified |
| 2 | Click | "shop ↓" | Scrolls to the shop | Verified |
| 3 | Scroll | Page | Normal scroll; no pinning, parallax or scroll-jacking | Verified |
| 4 | Idle | Page | No autoplay, marquee or continuous motion | Verified |
| 5 | Hover | Nav "about" | No visible change | Verified |
| 6 | Load | Page | No preloader | Verified |
| 7 | Click | add to cart / inquire / customize now / subscribe / footer links | Not observed | Not verified |

## Responsive
Observed on desktop only. Below 900px the grid drops to 2 columns, below 560px to 1 column; this is an assumption.

## What Does Not Exist
Loader, search, filter, sort, cart, checkout, popup, modal, cookie banner, language switcher, dark mode, video, audio, map, 3D, chat widget, back-to-top, pagination, footer copyright. No price on autumn moon, custom batch or the 5-stone edition.

## Build
One `index.html`, inline CSS/JS. Hash view `#verse-camera` for the detail page. Base selector uses `aria-pressed`. Newsletter form calls `preventDefault`. Honour `prefers-reduced-motion` (smooth scroll off).

## Verify
- Copy and lowercase match; snapshot prices exactly as listed; 5-stone has no price.
- Base selector toggles and updates the price.
- Detail view opens from the first card and returns home.
- No external requests, no media tags.
