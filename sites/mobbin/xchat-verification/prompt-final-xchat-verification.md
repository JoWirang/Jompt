# Vespera 100 — Phone verification code (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the SMS verification step: heading, empty 6-digit code boxes, retry line, Continue and the numeric keypad.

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
- Product: Vespera 100 (fictional stand-in), iOS app.
- Screen: Phone verification code.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Header
- Pure black; status bar "9:41"; back chevron and centred logo mark.

## §3 Code entry
- H1 "Enter the code" / "we sent you".
- "We sent it to +15550137552 to" / "verify." (fictional 555 number).
- Label "Enter 6-digit code"; six EMPTY code boxes, caret in the first.
- "Don't see it? Retry in 30 seconds" (static text, not a countdown).

## §4 Bottom
- White pill "Continue".
- Keypad, one span per key: "1", "2 ABC", "3 DEF", "4 GHI", "5 JKL", "6 MNO", "7 PQRS", "8 TUV", "9 WXYZ", "0", plus delete.
- Home indicator area.

## §8A Motion Table

| # | Element | Trigger | Duration / easing | Status |
|---|---|---|---|---|
| 1 | Caret blink in first code box | Focus | 1s steps(1) loop (stand-in) | B |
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
- No digits in the code boxes.
- No tab bar, illustration, progress, error, Change Number or resend link.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
