# Kestrel Works 71 — Workspace Home in dark mode (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the dark-mode home screen of a team chat app: shortcuts, VIP unreads, channels, direct messages and the bottom tab bar.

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
- Product: Kestrel Works 71 (fictional stand-in), iOS app.
- Screen: Workspace Home in dark mode.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Header band
- Dark plum header band under the white status bar "9.41" (full stop).
- Workspace avatar, workspace name "KWStudio" in bold white (not a heading), a filter pill and the user avatar with a green online dot.

## §3 Shortcut cards
- "Huddles" / "0 live", "Later" / "3 items", "Drafts & Sent" / "2 items".
- A gear card cut in half at the right edge.

## §4 Lists
- "VIP unreads >" with "Alex Smith".
- "Channels >" with "general", "product-updates", "ux-workshop", "Add channel".
- "Direct Messages >" with "Sam Lee (you)", "Jane Doe", "Start a new message".

## §5 Compose and tab bar
- Round purple compose button "+" at the lower right.
- Tab bar "Home" (selected, pale lilac pill), "DMs", "Activity", "More" and a round search button; the bar is clipped at both horizontal edges.
- No H1 on this screen; no home indicator.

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
- No H1, no home indicator, no light-mode version.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
