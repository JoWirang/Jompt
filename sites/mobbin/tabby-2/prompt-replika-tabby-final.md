# EchoShift Nine — iOS Money tab (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the Money tab of a buy-now-pay-later app with its in-store card, pay-later card and empty history.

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
- Product: EchoShift Nine (fictional stand-in), iOS app.
- Screen: iOS Money tab.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Dark top
- White status bar "9:41" on a dark background.
- Heading "Money" with pill "Earn cashback" (small pink dot) at top right.
- Card "Stride Shoes • In-store Card" / "AED 2,000" / "Active for 2 days 23 h" with a white store logo and chevron.
- Card "Pay later purchases" / "Split purchases in up to 12 payments at over 6,000 EchoShift Nine partner stores" with a magenta icon and chevron.
- Small dark pill "All products >" centred.

## §3 Info card
- White card overlapping the dark/white boundary: "Your Money tab" / "Learn more about payments, cashback and other features" with a close "×".

## §4 Empty state
- Grey circle with a bag outline, heading "No history yet", text "You'll find your purchases and transactions here once you start using" (cut, do not complete).

## §5 Tab bar
- "Discover", "Shop", "Money" (active, black), "Profile", then the black home indicator.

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
- No transaction history rows.
- No gallery "See similar" pill.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
