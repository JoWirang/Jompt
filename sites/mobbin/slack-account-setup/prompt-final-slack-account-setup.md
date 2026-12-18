# Cinder Works 92 — Create a Workspace, name step (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the onboarding step where a new member enters their display name while creating a workspace.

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
- Product: Cinder Works 92 (fictional stand-in), iOS app.
- Screen: Create a Workspace, name step.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Status bar and header
- Status bar time "9.41" (full stop, not a colon) with signal, Wi-Fi and battery icons.
- Header "Create a Workspace" centred, close "×" on the left.
- Divider with a short dark-plum progress segment at the far left.

## §3 Name form
- H1 "Hi there! What's your name?".
- Profile photo as a rounded colour panel with a dark-green edit badge (pencil).
- Text field holding "Sam Lee" with a grey round clear "×" button.
- Full-width dark-green button "Next".

## §4 Keyboard
- Empty white space, then the iOS keyboard: "q w e r t y u i o p", "a s d f g h j k l", "z x c v b n m", "123".
- No home indicator: the capture ends at the keyboard.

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
- No home indicator, no tab bar, no second screen.
- No real photo: the avatar is a CSS panel.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
