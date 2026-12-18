# SynthDrive Press — iOS Food home (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the Food home screen of a smart-home app: recipe hero, ingredient picker, recipe cards and tab bar.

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
- Product: SynthDrive Press (fictional stand-in), iOS app.
- Screen: iOS Food home.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Header
- Status bar "9:41" with a location arrow, signal, Wi-Fi and battery.
- Back chevron "<", orange bowl icon, "Food", vertical three-dot menu.

## §3 Hero
- Illustrated banner of a person cooking (CSS/SVG stand-in): "Cook like an expert with personalized recipes and diets."

## §4 Ingredients
- Section "Cook with your ingredients" with ">".
- Circles: "Beef" (orange, selected, white tick), "Pork", "Chicken", "Fish".

## §5 Recipes
- Horizontal cards: "#Lunch" — "Slow-cooker beef stew"; "#Dinner" — "Taco Cas…" (clipped at the screen edge, keep it clipped).
- Food photos are labelled CSS panels.
- Orange pill button "Go to my food list".

## §6 Tab bar
- "Home" (bold, underlined, active), "Search", "Communities", "MY" and an unlabelled cart icon; home indicator below.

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
- No prices or currency.
- No real photography.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
