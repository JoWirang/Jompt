# Northbound 17 — Selfie Recording identity-check screen (1:1 Replica Prompt)

## Role
You are a front-end developer who rebuilds a single mobile app screen exactly 1:1 from a static Mobbin capture, adding and changing nothing.

## Goal
Build one self-contained `index.html`: a phone frame (390px wide, rounded corners) centred on a white page, showing the Northbound 17 iOS "Selfie Recording" screen with an all-white screen background. All UI text is English and copied verbatim.

## Rules
- Build only the phone screen: Mobbin chrome (page title, breadcrumb "Explore / Mobile / Screens", "Save"/"Copy" buttons, tag chips, "See similar" pill, "Explore similar screens") is NOT screen content and is not built.
- Copy every UI string verbatim (spelling, case and punctuation as shown).
- No `<img>`, `<video>`, `<audio>`, `<iframe>`; no external resources of any kind. Icons, artwork and illustrations are drawn with inline SVG or CSS shapes.
- Links and buttons have no verified target: give them `data-dead` so they do nothing.
- Use a generic system sans-serif font stack; no web fonts.
- No motion was observed on the static capture; add no animation. Include a `prefers-reduced-motion` rule anyway.
- Source note: the CSS downloaded from the Mobbin page belongs to Mobbin (font "saans", page animations such as slide-down/up .3s, shimmer 2.5s, pulse 1.5s, spin 5s), not to this screen, and is not used for the motion table.
- The face is a flat illustration, NOT a live camera and not a real person: build it as a CSS illustration panel.
- The home indicator is present on the screen and is built.
- No form, prices, dates, amounts, tab bar, back button, search field or keyboard.
- Colours in words: white screen; black text and status icons; pale grey/off-white illustration panel; dark teal hair, light grey face and neck, pale translucent teal pane with a dark teal vertical line on its right; full-width teal "Continue" button with white text; short dark grey home indicator bar.

---

# Replica Specification

## §1 Screen structure
A flat iOS screenshot with rounded corners on the white Mobbin page. Screen background white. Pale grey/off-white illustration panel; full-width teal "Continue" button with white text; short dark grey horizontal home indicator centred at the very bottom.

## §2 Status bar and header
- Status bar: left, black time "9:41"; right, cellular bars, Wi-Fi and battery icons in black. No notch and no camera pill.
- Close cross "×" at the top right.
- No tab bar, back button, search field, keyboard or live camera content.

## §3 Content (reading order)
1. Status bar "9:41" with signal/Wi-Fi/battery icons.
2. "×" (close, top right).
3. H1: "Selfie Recording".
4. Illustration panel: flat face drawing with dark teal/green hair, light grey/white face and neck, a pale translucent teal pane with a dark teal vertical line on its right side.
5. Body text (two lines): "Position your face in the frame and slowly turn your head left and right to verify your identity."
6. Row of three items: "Eyes visible" (eye icon), "Face visible" (smiling-face icon), "Good lighting" (sun icon).
7. Full-width teal button: "Continue".
8. Home indicator.

## §4 Text inventory
"9:41", "×", "Selfie Recording", "Position your face in the frame and slowly turn your head left and right to verify your identity.", "Eyes visible", "Face visible", "Good lighting", "Continue".

## §5 Notes
- Mobbin labels (not built): title "Northbound 17 iOS Northbound 17 Screen", tags "Northbound 17", "Illustration", "Uploading & Downloading".
- On first load the Mobbin "See similar" pill covers the lower half of "Continue"; that is a viewport effect, not part of the screen. The bottom of the phone sits below the first viewport; scrolling shows the full button, home indicator and rounded bottom edge.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|--------|---------|--------|----------|
| 1 | Status bar "9:41" | none (static) | Not verified | not recorded |
| 2 | Close "×" and heading "Selfie Recording" | none (static) | Not verified | not recorded |
| 3 | Face illustration panel | none (static) | Not verified | not recorded |
| 4 | Two-line body text | none (static) | Not verified | not recorded |
| 5 | Three guidance items row | none (static) | Not verified | not recorded |
| 6 | "Continue" button | none (static) | Not verified | not recorded |
| 7 | Home indicator | none (static) | Not verified | not recorded |
| 8 | Video (0 `<video>` in the build; none on screen) | n/a | Verified | n/a |
| 9 | prefers-reduced-motion rule present (nothing to reduce) | n/a | Verified | n/a |
| 10 | Loader (none on screen) | n/a | Verified | n/a |

## Responsive
Single phone screen. Below 420px viewport width the frame fills the width with square corners; the screen layout itself does not change.
