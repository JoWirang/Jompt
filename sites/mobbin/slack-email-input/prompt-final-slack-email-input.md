# Beacon Labs 661 — Sign in with email (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the sign-in sheet where the user types an email address to receive a confirmation email.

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
- Product: Beacon Labs 661 (fictional stand-in), iOS app.
- Screen: Sign in with email.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Status band
- Near-black band with status bar "9:41" (colon).
- A white bottom sheet with rounded top corners fills the rest.

## §3 Email form
- H1 "Sign in with email".
- Label "Enter your email address".
- Focused field with placeholder "hello@beaconlabs661.example" and a blue caret.
- Helper text "We'll send you an email to confirm your address.".
- Full-width dark sage-green button "Next".

## §4 Keyboard
- Light grey iOS keyboard with a "Passwords" strip on top.
- Rows "q w e r t y u i o p", "a s d f g h j k l", "z x c v b n m"; bottom row "123", "space", "@", ".", "go".
- Black home indicator at the bottom.

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Caret blink in the email field | Focus | 1s steps(1) loop (estimate) | B |
| 2 | Screen content (static capture) | Page load | not recorded | B |
| 3 | Button taps | Tap | not tested | B |
| 4 | Transitions between screens | Navigation | not observed (single screen) | B |
| 5 | Loader / preloader | Page load | none | X |
| 6 | Video or autoplay media | Page load | none | X |
| 7 | Pop-up or cookie banner | Page load | none | X |

Status key: V = verified, B = not yet observed, X = absent from the source.

## Responsive
- Above 420px wide: the phone frame is centred with a soft outline and shadow.
- At 420px and below: the frame fills the viewport edge to edge with no rounded corners.

## What Does Not Exist
- No password field, no social sign-in buttons.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
