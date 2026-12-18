# Meridian Studio 43 Run Club — Guided Run Feedback Sheet, iOS (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single captured mobile app screen pixel-faithfully from a written specification, adding nothing.

## Goal
Build one self-contained `index.html` that shows a single portrait phone screen (about 390px wide, rounded corners) centred on a plain white page: the Meridian Studio 43 Run Club "Guided Run" feedback bottom sheet. All UI text is English and must be copied verbatim from this specification.

## Rules
- Copy every UI string verbatim; do not change numbers, wording or punctuation (the footer line has no full stop at the end).
- Exactly one H1: "What did you think of this Guided Run?".
- Colours in words: medium-grey top band, white bottom sheet, black text, pale yellow/cream circle behind the selected thumbs-up, yellow thumb icons, white chips with thin dark outlines, solid black "Submit" button with white text, small grey footer text.
- Use a generic system sans-serif font stack; no web fonts.
- No external resources of any kind: no images, no `<video>`, `<audio>`, `<iframe>`; draw icons with inline SVG or CSS.
- Buttons and chips have no real target: mark them `data-dead` and make them do nothing.
- The Mobbin gallery labels are not screen content and must not be built.
- Do NOT build: a bottom navigation/tab bar, a back button other than "X", a search field, a text input, star rating, slider, progress indicator, run statistics, map, photos, runner illustration, app logo/name, prices, dates, user name, avatar or notifications.
- No motion was observed; build the screen static and include a `prefers-reduced-motion` rule.
- The "Submit" button is black; one 2× crop rendered it medium grey, which is a scaling artefact, not its colour.

---

# Replica Specification

## §1 Screen structure
- Portrait phone screenshot: a solid medium-grey band spans the full width at the top, behind the status bar and above a large white bottom sheet with rounded top corners that fills roughly the lower three quarters of the screen. No notch and no Dynamic Island are visible.

## §2 Status bar, close button and home indicator
- Status bar (over the grey band): left "9:41" in black with a small black location-services arrow right next to it; right side shows cellular signal bars, a Wi-Fi fan icon and a battery icon, all black.
- A small black close button "X" sits at the top right over the grey band, just above the top edge of the sheet.
- Home indicator: a short, thick black horizontal bar centred at the very bottom edge of the phone.

## §3 Bottom sheet (reading order)
- A thin, short light-grey drag handle centred at the top of the sheet.
- Centred header below it: "6K Run".
- A thin light-grey divider spanning the sheet width.
- Main question, left-aligned, bold black, on two lines: "What did you think of this" / "Guided Run?" (the H1).
- Rating row centred below the question: a yellow thumbs-down on the left (no background circle) and a yellow thumbs-up on the right inside a larger pale yellow/cream circle (selected/highlighted).
- Sub-heading, left-aligned, bold black: "Tell Us More".
- Chips in three left-aligned rows, white pills with a thin dark outline:
  - Row 1: "Good Coaching", "Would Run Again"
  - Row 2: "Inspiring", "Music", "Motivating"
  - Row 3: "Fun", "Would Recommend"
- Primary button near the bottom, full sheet width inside the margins, solid black rounded rectangle with centred white text: "Submit".
- Small grey centred footer text under the button: "Your feedback helps us improve our guided runs" (no full stop).

## §4 Headings and text (reading order, all seen)
- "9:41" — "6K Run" — H1 "What did you think of this Guided Run?" — "Tell Us More" — "Good Coaching" / "Would Run Again" / "Inspiring" / "Music" / "Motivating" / "Fun" / "Would Recommend" — "Submit" — "Your feedback helps us improve our guided runs".

## §5 Form controls
- Thumbs rating (down / up, up selected), seven choice chips, the "Submit" button. There is no text input.

## §6 Prices and testimonials
- No prices (the literal "USD" appears 0 times) and no testimonials.

## §7 Media
- 0 videos, 0 iframes, 0 `<img>` elements.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static text) | none | Not verified | not recorded |
| 2 | Grey top band + "X" button (static) | none | Not verified | not recorded |
| 3 | Sheet header "6K Run" (static) | none | Not verified | not recorded |
| 4 | Question "What did you think of this Guided Run?" (static) | none | Not verified | not recorded |
| 5 | Thumbs rating row (static) | none | Not verified | not recorded |
| 6 | "Tell Us More" chips (static) | none | Not verified | not recorded |
| 7 | "Submit" button + footer text (static) | none | Not verified | not recorded |
| 8 | Video (none on screen; 0 `<video>` in build) | — | Verified absent | not applicable |
| 9 | prefers-reduced-motion rule (present; nothing animates) | — | Verified | not applicable |
| 10 | Loader (none on screen) | — | Verified absent | not applicable |

The captured page's own stylesheet belongs to the Mobbin gallery, not to this screen, so no screen durations or easings could be measured.

## §12 Notes
- Mobbin gallery chrome (not built): title "Meridian Studio 43 Run Club iOS Feedback Screen", breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tags "Meridian Studio 43", "Bottom Sheet", "Tile", "Chip", "Giving Feedback", the "See similar" pill and "Explore similar screens".

## Responsive
- Only the portrait phone screen was observed. Keep the phone frame at about 390px wide, centred; on viewports narrower than the frame, let it shrink to the viewport width.
