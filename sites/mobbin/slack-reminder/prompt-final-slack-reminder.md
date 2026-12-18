# Alder Systems 26 — Remind me about this message sheet (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding one captured iOS app screen as a static web replica.

## Goal
Rebuild the reminder bottom sheet opened over a dimmed channel conversation.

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
- Product: Alder Systems 26 (fictional stand-in), iOS app.
- Screen: Remind me about this message sheet.
- Format: one portrait iPhone screen (390px wide, rounded corners) centred on a white page.
- Language: English.

## §2 Channel behind the sheet
- Status bar "9:41" (colon).
- Header "# product-team" and faint "10 members" with two icons on the right.
- Fragment "so far ..." clipped at the top edge.
- "Alex Smith" 10:33 AM: "Here's the recording from today (passcode: ...)" with a link preview card "StreamTube" / "https://aldersystems26.example" / "Product Team Meeting Recording" / "streamtube.example".
- "Jane Doe" 10:42 AM: "Here are a few links to the product launch pages, so you can check them out as soon as they're ready:" / "https://aldersystems26.example".
- A dark scrim dims the channel; it is part of the screen.

## §3 Reminder sheet
- Drag handle, H1 "Remind me about this message", "You'll be notified at the time you choose."
- Options: "In 20 minutes", "In 1 hour", "In 3 hours", "Tomorrow" — "9:00 AM", "Next week" — "Monday 9:00 AM", "Custom date and time" with a right chevron.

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
- No home indicator.
- No real video thumbnail: the preview image is a CSS panel.

## Build
- Single index.html with a `.phone` frame, the status bar, then each part above in reading order.
- Add a `prefers-reduced-motion: reduce` rule that switches off all transitions.

## Verify
- Every string above appears verbatim and in order.
- No external requests, no media tags, no added sections.
- The layout holds at 390px and at desktop widths.
