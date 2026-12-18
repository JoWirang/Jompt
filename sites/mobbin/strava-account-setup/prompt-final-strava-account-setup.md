# Velora 77 — Account setup, Tell us who you are (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the profile details step of a fitness app's account setup.

## Rules
- Build only what this specification lists; copy every string verbatim.
- One self-contained index.html: inline CSS and JS, no external fonts, images, scripts or requests.
- Imagery and icons as CSS shapes or inline SVG; no `<img>`, `<video>` or `<audio>`.
- Use a system sans-serif stack (-apple-system, system-ui); the exact typeface was not recorded.
- The surrounding gallery chrome (breadcrumbs, Save/Copy, tags, similar screens) is not part of the screen and is not built.
- Colours are visual estimates from the capture.
- Radio pills may switch selection on click.

---

# Replica Specification

## §1 Identity
- Product: Velora 77 (fictional stand-in), iOS app.
- Screen: Account setup, Tell us who you are.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Form
- White background; status bar "9:41".
- H1 "Tell us who you are".
- Side-by-side fields "First name" = "Alex" and "Last name" = "Smith" (demo values, build as shown).
- "Birthdate" = "02/18/1998" with a CSS calendar icon.

## §3 Gender
- Label "Gender".
- 2×2 grid of radio pills: "Man" (selected, orange), "Woman", "Non-binary", "Prefer not to say".

## §4 Footer
- Note "Your profile is public by default. Change your visibility any time in Privacy Controls."
- Orange button "Continue".
- Thin dark grey home indicator.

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
- No gallery dimming overlay or "See similar" pill.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
