# Crestline Treasury Group — Monetization balance (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the creator monetization screen: balance header, criteria card carousel and eligible programs list.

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
- Product: Crestline Treasury Group (fictional stand-in), iOS app.
- Screen: Monetization balance.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Header
- Black header with a dark grey silk-wave pattern (CSS); faint status bar "9:41".
- "<", flag and gear icons; label "Monetization".
- H1 "$0.00 >" in large white; "Estimated rewards in the last 7 days" with an "i" icon.
- Pill "Crestline Treasury Group: $0.00" / "View >".

## §3 Cards
- White card with close "×": "Meet criteria to start monetizing" / "Most Crestline Treasury Group monetization programs have eligibility criteria for followers, engagement such as likes or views, and more. Get inspired to grow your community and meet these criteria." / pink link "Get inspired".
- Second card peeking and cut: "Lev…" / "Wan…", "crea…", "sect…" (do not guess the rest).

## §4 Programs
- "Programs for you" / "View all >".
- "Creator Rewards Program" — lock "2/4" — "Create videos that are 1 minute or longer to get rewarded on qualified views. Learn more"
- "Work with Artists" — lock "1/2" — "Create posts with featured sounds and get paid based on how your post performs."
- "Video Gifts" — lock "4/5" — "Get Gifts for your top-performing videos."
- "Subscription" — lock "0/1" — "Set up Subscription perks to get long-term support from your viewers."
- Light grey button "Get notified when I'm eligible", then the black home indicator.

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
- No earnings chart or payout history.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
