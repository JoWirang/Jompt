# Meridian Studio 83 — Short video feed, For You (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild one full-screen short video in the For You feed with its action rail, caption and bottom navigation.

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
- Product: Meridian Studio 83 (fictional stand-in), iOS app.
- Screen: Short video feed, For You.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Background and top tabs
- Full-bleed night fireworks photo as a CSS gradient panel; white status bar "9:41".
- Top tabs "LIVE", "…ity" (cut), "Local", "Following", "Shop", "For You" (active) and a magnifier. "For You" is a tab label, not a heading.

## §3 Action rail
- Rotate icon, avatar with "+", heart "671.7K", comments "1,637", bookmark "61.2K", share "143.3K", audio disc.

## §4 Caption
- Location "Riverside Matsuri Fireworks Fe… · Riverside", author "TNB", caption "Riverside Fireworks, the sound of the earth is too dangerous, so listen… more".
- "Creator earns commission", "See original", pills "✕ Not interested" and "✓ Interested" with badge "2".

## §5 Bottom navigation
- Translucent black bar: "Home", "Friends" (red dot), create "+", "Inbox", "Profile".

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
- No H1.
- No `<video>`: the clip is a static CSS panel.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
