# Bramble Labs 726 — You, Progress calendar (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the Progress tab: streak summary, monthly activity calendar and Training Zones card.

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
- Product: Bramble Labs 726 (fictional stand-in), iOS app.
- Screen: You, Progress calendar.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Header
- Status bar "9:41" with location arrow.
- Avatar, H1 "You", "+" and a gear icon.
- Tabs "Progress" (selected) and "Activities".

## §3 Streak
- "June 2026" with a "Share" button.
- "Your Streak" / "1 Weeks" (keep "Weeks" as shown) and "Streak Activities" / "2".

## §4 Calendar
- Header row "M T W T F S S"; rows 1–7, 8–14, 15–21, 22–28, 29–30 plus 1–5 of the next month in grey.
- Dates 3 and 4 are black discs (shoe silhouette); orange flame with "1" at the right of row 1.

## §5 Training Zones
- "Training Zones" / "See how hard you worked vs. recovered in the last 12 weeks with your heart rate, power and pace zones." / "Most Time in Pace Zones" / "100% in Zone 6" / chart "4m 18s".

## §6 Tab bar
- "Home", "Maps", "Record", "Groups", "You" (orange, selected). No home indicator.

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
- No "Activity / July 2025" view.
- No home indicator.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
