# ChronoBox Two — iOS food ordering home (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the food delivery app's home screen: location header, service tiles, search, promo banner, deals, restaurants and tab bar.

## Rules
- Build only what this specification lists; copy every string verbatim.
- One self-contained index.html: inline CSS and JS, no external fonts, images, scripts or requests.
- Imagery and icons as CSS shapes or inline SVG; no `<img>`, `<video>` or `<audio>`.
- Use a system sans-serif stack (-apple-system, system-ui); the exact typeface was not recorded.
- The surrounding gallery chrome (breadcrumbs, Save/Copy, tags, similar screens) is not part of the screen and is not built.
- Colours are visual estimates from the capture.

---

# Replica Specification

## §1 Identity
- Product: ChronoBox Two (fictional stand-in), iOS app.
- Screen: iOS food ordering home.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Header
- Dark navy header with status bar "9:41".
- Pin + "Lakeview Metro Station" with a dropdown arrow; clipped address "Lakeview Nagar, Ring Main Rd, Gandhar…"; round avatar on the right.
- Service tiles "FOOD" (selected, white), "QUICKMART" (badge "9 mins"), "DINE-IN", "SCENES".
- Search "Search for 'Pizza'" with magnifier and mic, "VEG" toggle on the right.

## §3 Promos
- Banner "Foodie Weekend" / "Flat ₹150 OFF on delights!" / yellow "ORDER NOW", flanked by dish panels (CSS).
- Small tiles: "65% OFF Every 30 Mins" / "FEAST MODE"; "Dishes From ₹29" / "FLASH DEALS"; "Flat ₹150 OFF" / "%"; "Food In 10 Mins" / "Bolt"; a fifth tile clipped at the right edge.
- Segmented control "MIN Rs. 100 OFF" (selected, orange) and "10 MINS DELIVERY".

## §4 Restaurants
- "CakeNest Patis…" — "65% OFF" / "UPTO ₹125", "4.4 • 30–35 mins", "Bakery".
- "Crispy Coop" — "₹165 OFF" / "ABOVE ₹899", "4.3 • 20–25 mins", "Burgers".
- "Cookie Cart" — "₹165 OFF" / "ABOVE ₹399", "4.2 • 35–40 mins", "Bakery"; a fourth card clipped and unreadable.

## §5 Tab bar
- "Food" (selected, orange), "Offer Zone", "Bolt", "Eatlist", "Card", "Reorder", above the home indicator.

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Screen content (static capture) | Page load | not recorded | B |
| 2 | Button taps | Tap | not tested | B |
| 3 | Transitions between screens | Navigation | not observed (single screen) | B |
| 4 | Loader / preloader | Page load | none | X |
| 5 | Video or autoplay media | Page load | none | X |
| 6 | Pop-up or cookie banner | Page load | none | X |

Status key: V = verified, B = not yet observed, X = absent from the source.

## Responsive
- Above 420px wide: the phone frame is centred with a soft outline and shadow.
- At 420px and below: the frame fills the viewport edge to edge with no rounded corners.

## What Does Not Exist
- No item prices or wallet balance.
- No real food photography.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
