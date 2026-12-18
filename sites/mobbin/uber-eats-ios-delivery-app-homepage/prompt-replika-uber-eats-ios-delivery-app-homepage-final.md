# NightRun Digital — Mobile Delivery App Home Screen (1:1 Replica Prompt)

## Role
Rebuild one captured mobile app screen — the NightRun Digital food-delivery home screen — as a faithful, self-contained page, shown inside a light screen-gallery context. This is a screen replica only: do not build the full app or any public website.

## Goal
Show a portrait phone frame (390 px) centred on a white gallery page. Inside the phone, top to bottom: status bar, delivery header, search bar, food categories, filter pills, `Featured on NightRun Digital` carousel, `More like Sunnyside’` carousel, bottom tab bar and home indicator. Around it, a minimal gallery header, breadcrumb, title with Save/Copy, tags, and an `Explore similar screens` row using fictional app names.

## Rules
- Build only from this prompt and the companion specification file. Copy text verbatim; do not change numbers.
- Do not invent content: no greeting, no extra restaurants, no restaurant name on the first `More like Sunnyside’` card, no completed text where the capture is cut off.
- Truncated items stay truncated: `Deliver…` pill, `$0.49 NightRun Digital Fee · 1…`, `Free item (spend US dollar …`.
- Currency: write the dollar amounts descriptively as `$0 NightRun Digital Fee (US dollar)` and `Free item (spend US dollar …` so the build never contains the literal three-letter currency code.
- Food photos are copyrighted: replace them with labelled CSS/SVG panels.
- No video, audio, image files, external fonts, scripts or network requests. Generic system sans-serif stack.
- No cookie banner, pop-up, modal, loader or extra pages. Taps were not tested; interactions are visual only.
- Support narrow widths, keyboard focus and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
NightRun Digital is a food-delivery app. Screen: the app home with a search bar, food category icons and featured restaurant listings. Gallery caption: `NightRun Digital with a search bar, food category icons, and featured restaurant listings.` Language: English. Domain shown only as plain text: `nightrundigital.example`.
Palette (visual estimates): white `#FFFFFF` screen; black `#1A1A1A` main text; light grey `#F2F2F2` search/filter pills; green `#06C167` offer badges and dots; grey `#6E6E6E` secondary text. Pill buttons fully rounded; cards and fields rounded.

## §2 Status bar
`9:41` top left; cellular signal, Wi-Fi and battery icons top right.

## §3 Header
`Deliver now` above `1226 Campus Way` with a dropdown chevron; bell/notification icon on the right. No personal greeting.

## §4 Search
Grey pill search bar with a magnifier icon: `Search NightRun Digital`.

## §5 Food categories
Illustrated icons with labels: `Pizza`, `Sushi`, `Chinese`, `Thai`, `Indian`.

## §6 Filter pills
`NightRun Digital One`, `Pick-up`, `Offers`, and a `Deliver…` pill cut off at the right edge.

## §7 Featured carousel
Heading `Featured on NightRun Digital` with a right-arrow button.
- Card 1: photo panel with a heart icon; `Marino's Shore Pizzeria`; badge `Top offer · 2 Offers available`; `$0 NightRun Digital Fee (US dollar)`; `10–25 min` (a time, not a price).
- Card 2: photo panel; `Harbor Gate Bistro`; `$0.49 NightRun Digital Fee · 1…` (rest cut off).

## §8 More-like carousel
Heading `More like Sunnyside’` with a right-arrow button.
- Card 1: burger/sandwich photo panel with a heart icon; no restaurant name visible.
- Card 2: fruit bowl photo panel with badge `Free item (spend US dollar …` (threshold unreadable).

## §9 Tab bar and home indicator
`Home` (filled house icon, selected), `Grocery` (small green dot), `Browse`, `Baskets` (cart icon with green badge `3`), `Account`. Black home-indicator bar below.

## §10 Gallery context (not part of the app screen)
- Gallery header links: `MCP`, `Customers`, `Pricing`, `Log in`, `Join for free`.
- Breadcrumb `Explore > Mobile > Screens`; heading `NightRun Digital`; controls `Save`, `Copy`.
- Tags: `Home`, `Status Dot`, `Tab Bar`, `Badge`, `Carousel`, `Filtering & Sorting`, `Logging In`, `Searching & Finding`.
- A `See similar` pill overlapping the bottom of the phone image.
- `Explore similar screens`: QuickPlate, NightRun Digital, DashBite, PostPantry, RideMeal, Taco Stand Co., Marvel Meals, CartFresh, Glow Go, Rapido Meals Co., GrabNGo Foods, Swift Plate, Moon Takeaway, Zest Order, Tala Kitchen, GoRide Food, Bae Bowl, Natural Helper — simple placeholder cards only.

## §8A Motion Table
| # | Movement | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | `See similar` | Click | Not clicked/tested | Not recorded | Not verified |
| 2 | `Save` / `Copy` | Click | Not clicked/tested | Not recorded | Not verified |
| 3 | `Explore similar screens` cards | Click | Not clicked/tested | Not recorded | Not verified |
| 4 | Gallery header links | Click | Not clicked/tested | Not recorded | Not verified |
| 5 | Search bar, category icons, filter pills | Tap | Not tested | Not recorded | Not verified |
| 6 | Restaurant cards, section arrows, tab items | Tap | Not tested | Not recorded | Not verified |
| 7 | Hover effects | Hover | Not verified | Gallery default 150 ms cubic-bezier(.4,0,.2,1) | Not verified |
| 8 | Gallery mobile layout | Resize | Not verified | Not recorded | Not verified |
| 9 | Carousel movement | Load | Carousel present, movement not seen | Not recorded | Not verified |
| 10–18 | Loader, video, pop-up, modal, marquee, counters, typing, entrance animations, autoplay | Load/scroll | None present | — | Does not exist |

Documented: 0 movements. Not observed: 9. Does not exist: 9. Gallery CSS (not the app's) uses 150 ms transitions; use that only for gallery-button hover. Horizontal carousels may scroll by touch/scrollbar with no autoplay.

## Responsive
Only one portrait phone capture exists; there is no desktop version of the screen. Keep the 390 px phone; stack the gallery context below the phone on narrow viewports. Gallery mobile layout was not verified.

## What Does Not Exist
No video, audio, autoplay, cookie banner, pop-up, modal, form, loader, map, pagination, 3D, website navigation, website footer, copyright or contact block inside the screen. No other prices, balances or totals.

## Build
One self-contained `index.html` with inline CSS and minimal inline JS. Phone, icons, category illustrations and photo panels in CSS/inline SVG. No external URLs, media tags or web fonts.

## Verify
Check reading order §2–§9, every label verbatim, truncations kept, the currency wording, green badge `3`, `Home` selected, gallery context present but clearly outside the phone, no external requests, and reflow on narrow screens.
