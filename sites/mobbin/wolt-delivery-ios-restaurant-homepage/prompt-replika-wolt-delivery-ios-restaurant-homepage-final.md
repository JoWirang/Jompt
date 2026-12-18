# GridRunner Press — iOS delivery discovery home (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the delivery app's Discovery home: address header, search, category chips, membership and market cards, restaurants and campaigns.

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
- Product: GridRunner Press (fictional stand-in), iOS app.
- Screen: iOS delivery discovery home.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Header
- Status bar "9:41".
- "GridRunner Press to:" / "Stationsgatan 12"; logo with a blue dot; search icon; bell with badge "3".
- Greeting "Good afternoon, John"; search bar "Search in GridRunner Press...".

## §3 Chips and cards
- Chips "GridRunner Press" (selected, blue), "Pick-up", "Groceries", "Restaurants", "Stores".
- Membership card "Your GridRunner Press+ is now active", "0 kr GridRunner Press fee", benefit summary with minimum order "149 kr" (summary, not verbatim), link "See all benefits".
- "GridRunner Press Market" card with a short fresh-groceries summary, "Shop now" and a produce panel.

## §4 Lists
- "For you" / "See all": "Pizzeria Norrbro" — "burger, kebab" — "SEK 0.00" — "30-40 min" — "9.2" with label "Free GridRunner Press"; second card partly visible "Lilla Grill…" — "burger, hambu…" — "SEK 0.00".
- "GridRunner Press Market campaigns" / "See all": pale blue cards "15 KR", "19 KR", "24 KR".

## §5 Tab bar
- "Discovery" (active, blue), "Restaurants", "Stores", "Search", "Profile", above the home indicator.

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
- No real food photography.
- Currency stays in kronor as shown.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
