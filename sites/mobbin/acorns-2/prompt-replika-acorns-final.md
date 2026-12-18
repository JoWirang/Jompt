# EchoShift 10 — Account setup, employment status (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild step 2 of 5 of an investing app's sign-up: employment status choice.

## Rules
- Build only what this specification lists; copy every string verbatim.
- One self-contained index.html: inline CSS and JS, no external fonts, images, scripts or requests.
- Imagery and icons as CSS shapes or inline SVG; no `<img>`, `<video>` or `<audio>`.
- Use a system sans-serif stack (-apple-system, system-ui); the exact typeface was not recorded.
- The surrounding gallery chrome (breadcrumbs, Save/Copy, tags, similar screens) is not part of the screen and is not built.
- Colours are visual estimates from the capture.
- Options may become selected on click (green ring).

---

# Replica Specification

## §1 Identity
- Product: EchoShift 10 (fictional stand-in), iOS app.
- Screen: Account setup, employment status.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Top
- White background; status bar "9:41".
- Close "×" left, "2 of 5" right; thin progress bar, black fill about two fifths.

## §3 Question
- H1 "What is your" / "employment status?".
- Grey subtext "We ask this to help us understand your" / "financial situation."
- Six pale grey rounded rows with empty radio circles, none selected: "Full-Time", "Part-Time", "Self-Employed", "Student", "Unemployed", "Retired".

## §4 Bottom
- Lock icon note "We use bank-level security and 256-bit encryption to help keep your information safe."
- Vivid green pill "Continue" with bold white text; black home indicator. No tab bar.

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
- No option pre-selected.
- No gallery "See similar" pill.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
