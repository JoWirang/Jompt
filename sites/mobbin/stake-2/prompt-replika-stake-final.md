# Metrik Group — Your details, step 2 of 4 (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the identity details step of an investing app's sign-up flow.

## Rules
- Build only what this specification lists; copy every string verbatim.
- One self-contained index.html: inline CSS and JS, no external fonts, images, scripts or requests.
- Imagery and icons as CSS shapes or inline SVG; no `<img>`, `<video>` or `<audio>`.
- Use a system sans-serif stack (-apple-system, system-ui); the exact typeface was not recorded.
- The surrounding gallery chrome (breadcrumbs, Save/Copy, tags, similar screens) is not part of the screen and is not built.
- Colours are visual estimates from the capture.
- The checkbox may toggle on click; nothing else is interactive.

---

# Replica Specification

## §1 Identity
- Product: Metrik Group (fictional stand-in), iOS app.
- Screen: Your details, step 2 of 4.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Top
- Status bar "9:41".
- Centred progress indicator: four short segments, first two solid black, last two light grey (step 2 of 4).

## §3 Heading
- H1 "Your details" (bold, black, left aligned).
- Grey instruction "Enter your full name as it appears on your ID, without initials."

## §4 Fields
- Rounded white fields with light grey borders and floating grey labels.
- "Title" = "Mr" with a down chevron.
- "First name" = "Alex".
- "Middle name" empty, placeholder only; helper "You must enter your middle name if you have one."
- "Last name" = "Marlow" (the red spellcheck underline in the capture is an iOS artefact and is not built).

## §5 Bottom
- Large empty gap (about half the screen).
- Checked black checkbox with white tick: "I confirm this name matches my ID."
- Full-width black pill button "Continue" with white text.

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
- No floating gallery button over "Continue".
- No spellcheck underline.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
