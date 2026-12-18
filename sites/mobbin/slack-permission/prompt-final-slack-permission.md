# Alder Systems 599 — Notifications permission primer (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the screen that asks a new user to turn on push notifications.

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
- Product: Alder Systems 599 (fictional stand-in), iOS app.
- Screen: Notifications permission primer.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Header
- Plain white background; black status bar "9:41" (colon).
- App header: grey back chevron "<" left, bold "Notifications" centre, blue "Skip" right, thin dark plum line below.

## §3 Primer
- H1 "Keep tabs on what matters", large, bold, centred.
- Illustration: light grey phone outline with two placeholder bars and two white notification cards: "Carmen S. sent you a message." and "Notifications have been muted for the rest of the day."
- Body "Get notified about the messages you care about. Pause notifications anytime."
- Dark green / teal button "Turn On Notifications", then a large empty white area.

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
- No system permission dialog is shown.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
