# Clearway 305 — Notifications confirmation dialog (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the centred confirmation dialog shown when turning on notifications for an athlete.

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
- Product: Clearway 305 (fictional stand-in), iOS app.
- Screen: Notifications confirmation dialog.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Dimmed profile
- Dark profile under a dim scrim: white status bar "9:41" with location arrow, "<", share icon, "•••".
- "SUBSCRIBER SINCE 2024", "Kai Morrow", bio "don't be misled I am not having fun".
- Stat labels "Following", "Followers", "Activities", "Weekly Streak" with no numbers (numbers were unreadable and must not be invented).

## §3 Dialog
- "×", bell icon, H1 "Notifications".
- "We'll let you know whenever they post an activity. They won't be notified, but they can see which of their followers either favorited or enabled notifications in their Followers list."
- Buttons "Cancel" and "Ok".

## §4 Dimmed list
- "Get notified when they upload an activity" with an empty circle.
- "Mute" / "Hide their activities and posts from your feed. Clearway 305 won't let them know they're muted." with an empty circle.
- "Unfollow", "Report activity", then empty white space.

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
- No stat numbers.
- No tab bar, no home indicator.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
