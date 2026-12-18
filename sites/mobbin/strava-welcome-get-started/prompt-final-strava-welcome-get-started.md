# Solstice Works 878 — Welcome, get started (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the welcome screen of a fitness tracker: hero photo with a sport-picker card, headline and sign-up actions.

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
- Product: Solstice Works 878 (fictional stand-in), iOS app.
- Screen: Welcome, get started.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Hero
- Full-bleed outdoor photo (CSS gradient panel) over the top ~60%, white status bar "9:41".
- White wordmark "Solstice Works 878" (not a heading).

## §3 Sport picker card
- Rounded white card overlapping the photo edge: "Close" left, bold "Run" centre, gear right.
- Light green park map with labels "Cedar Dr", "Linden Park", "The Meadowmere" (one small blue label is unreadable and not built).
- Grey drag handle, heading "Choose a Sport".
- "Your Top Sports": "Ride", "Run" (orange, selected), "Hike", "Ski".
- "Water Sports": "Swim", "Surf".

## §4 Bottom
- H1 "Track your active life in one place.".
- Four dots, the first orange.
- Orange pill "Join for free" and orange link "Log in".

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
- No home indicator.
- No gallery attribution strip.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
