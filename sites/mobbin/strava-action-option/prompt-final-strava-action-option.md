# Bramble Labs 45 — Athlete profile, action options sheet (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the dimmed athlete profile with the white options sheet that opens from the Following button.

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
- Product: Bramble Labs 45 (fictional stand-in), iOS app.
- Screen: Athlete profile, action options sheet.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Dimmed profile
- Brown-grey gradient profile, white status bar "9:41".
- Back chevron "<", share icon, "•••".
- "SUBSCRIBER SINCE 2024" and H1 "Kai Morrow"; bio "don't be misled I am not having fun".
- Stats: "Following" / "77", "Followers" / "670", "Activities" / "1,103", "Weekly Streak" / "76".
- Orange outline pill "Following" with a down chevron; strip of 4 photo thumbnails (CSS panels), the fourth clipped with "All media".

## §3 Options sheet
- "Add to Favorites" / "See their new activities at the top of your Feed" with an outline star.
- "Turn on Notifications" / "Get notified when they upload an activity" with an empty circle.
- "Mute" / "Hide their activities and posts from your feed. Bramble Labs 45 won't let them know they're muted." with an empty circle.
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
- No tab bar, no home indicator, no Cancel or × button.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
