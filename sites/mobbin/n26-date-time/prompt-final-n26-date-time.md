# Ridgeline 307 — iOS Date & Time notifications screen (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single captured mobile app screen pixel-faithfully from a written specification, adding nothing that was not observed.

## Goal
Build one self-contained `index.html` that shows the Ridgeline 307 iOS "Notifications" screen (Mobbin tag "Date & Time") inside a rounded iPhone-style frame (about 390px wide) centred on a plain white page. All UI text is English and must be copied verbatim.

## Rules
- Build only this one screen; do not build the full app, a public homepage, or any Mobbin gallery chrome (title "Ridgeline 307 iOS Date & Time Screen", breadcrumb "Explore / Mobile / Screens", "Save"/"Copy", "See similar", "Explore similar screens").
- Copy every string verbatim; do not change numbers or dates; do not invent content.
- Colours in words: white screen background; pale mint/teal-green promo card; black primary text; mid-grey secondary text; thin light-grey borders and dividers. Use a generic system sans-serif stack (system-ui, -apple-system, sans-serif).
- No images, no video, no audio, no iframes, no external resources; draw the illustration and envelope icons with CSS or inline SVG.
- No home indicator and no tab bar (neither exists on the screen).
- Row 6 must be built clipped exactly as the source shows (only the top of the date letters visible) — do not complete it from guesswork.
- Links and buttons with no destination are marked `data-dead` and do nothing.
- All motion is unobserved; build the screen static and include a `prefers-reduced-motion` rule.

---

# Replica Specification

## §1 Screen structure
Flat iOS screenshot with rounded corners on a white page. White phone background. Pale mint/teal promo card with rounded corners. Message list inside a container with a thin light-grey border, rounded corners and thin dividers between rows.

## §2 Status bar
Left: "09:41" in black, zero-padded. Right: four rising cellular bars, Wi-Fi fan icon, horizontal battery pill (mostly filled black). Plain white centre; no notch, no Dynamic Island.

## §3 Header
- Small down chevron "∨" on the left below the status bar (no text).
- H1: "Notifications".
- No back button (other than the chevron), search, settings, profile/avatar or unread badge.

## §4 Promo card
- Bold two-line heading: "Earn 1.5% cashback" / "on travel", with a close "×" at the top right of the card.
- Grey four-line body: "Pay with your business card" / "anywhere outside the EEA, UK," / "and Switzerland to get 1.5% back" / "— for up to 12 months."
- Small illustration on the right: a phone showing a pink/red card with red and yellow circles, and a small plane icon in a white circle at the top right, partly cut off by the card edge. Build it as a text-free illustration panel.

## §5 Message list (6 rows)
Each row: circular envelope icon on the left (pale mint for rows 1, 2, 4, 5, 6; pale grey/white for row 3), bold title "New Message", grey body "You have received a new message from Ridgeline 307.", grey date:
1. "Sep 24 at 14:28"
2. "Sep 14 at 17:32"
3. "Aug 11 at 00:12"
4. "Aug 03 at 13:29"
5. "Aug 03 at 13:29"
6. "Aug 03 at 13:29" — CLIPPED in the source: the image ends mid-row, cutting horizontally through the date letters. The reading is only partly verified (from the letter tops plus the identical rows 4/5).

## §6 Forms, prices, testimonials
No form. No prices ("1.5%" and "12 months" are offer text). No testimonials. "USD" appears 0 times.

## §7 Notes
- The Mobbin "See similar" pill covered most of row 6 in the first viewport — a viewport effect, not part of the screen.
- A mouse pointer briefly covered "card" in the body text — browser pointer, not part of the screen.
- Downloaded CSS belongs to Mobbin, not to the app screen, so it is not used for motion values.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "09:41" (static text) | none | Not verified | not recorded |
| 2 | Down chevron + "Notifications" heading (static) | none | Not verified | not recorded |
| 3 | Promo card "Earn 1.5% cashback" (static) | none | Not verified | not recorded |
| 4 | Promo card illustration (static) | none | Not verified | not recorded |
| 5 | Message rows 1–3 (static) | none | Not verified | not recorded |
| 6 | Message rows 4–5 (static) | none | Not verified | not recorded |
| 7 | Clipped message row 6 (static) | none | Not verified | not recorded |
| 8 | Video (0 in build; none on screen) | — | Verified | not applicable |
| 9 | prefers-reduced-motion rule present (no animation to reduce) | — | Verified | not applicable |
| 10 | Loader (none on screen) | — | Verified | not applicable |

## Responsive
The screen was only observed as one portrait phone screen. Keep the ~390px phone frame centred at all widths; on viewports narrower than the frame, let it fill the width.
