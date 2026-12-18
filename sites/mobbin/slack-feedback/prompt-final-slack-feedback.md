# Harbor Craft 30 — AI content feedback sheet (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the feedback sheet a user sees after rating an AI-generated summary.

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
- Product: Harbor Craft 30 (fictional stand-in), iOS app.
- Screen: AI content feedback sheet.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Header
- Status bar "9.41" (full stop) above a light grey strip.
- White sheet without a drag handle; header "Cancel" (blue, left), H1 "AI Harbor Craft 30" (centre), "Send" (blue, right).

## §3 Feedback copy
- "Thanks for letting us know! Your Harbor Craft 30 helps us keep the good stuff coming."
- Heading "What was good about the AI-generated content?" and hint "You can select multiple. (optional)".

## §4 Options
- Round checkboxes: "Information was accurate, up to date or clear" (selected, filled blue with white tick), "Citations were helpful and relevant" (unselected), "Summary was returned quickly" (unselected).
- Heading "Anything else you want to add? (optional)" with placeholder "I was expecting to see...".
- Heading "Send additional info (optional)" with "Include the summary in your Harbor Craft 30 to Harbor Craft 30." (selected).
- About the lower 40% of the sheet is empty white.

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
- No home indicator, no keyboard.
- No claim about an enabled or disabled state for "Send"; only its blue colour was observed.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
