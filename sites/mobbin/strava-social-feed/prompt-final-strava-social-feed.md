# Clearway 92 — Sponsored challenge activity post (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild an athlete's sponsored challenge post in the activity feed.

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
- Product: Clearway 92 (fictional stand-in), iOS app.
- Screen: Sponsored challenge activity post.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Header
- Status bar "9:41" with location arrow.
- "< Profile" and centred "Activities".

## §3 Post
- Avatar, "Tomas Reyes", "…", "October 11, 2024 at 6:46 AM · Ridgeview County, Example".
- H1 "Auralink Challenge".
- "Join us for the 60 minutes challenge for a chance to win a Reyes Co-branded OpenStride Pro 2!" + "https://clearway92.example" + "Read more...".
- Stats "Distance" / "34.00 km", "Pace" / "3:21 /km", "Time" / "1h 53m", "Achievements" / "8".
- Banner "Tomas just set a PR in the 30K!".

## §4 Carousel and challenge
- Three cards: map labelled "Kaptarak", orange card "AURALINK" / "Run with Reyes", a sliver of sky and foliage.
- "Auralink: Run with Reyes Challenge" / "Move for 60 min for a chance to win a Reyes Co-branded OpenStride Pro 2 & other prizes!"
- "8,934 gave kudos" / "167 comments".

## §5 Tab bar
- "Home" (orange), "Maps", "Record", "Groups", "You" and a black home indicator.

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
- No real photos or map tiles.
- The small white sub-text under "Run with Reyes" is unreadable and not built.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
