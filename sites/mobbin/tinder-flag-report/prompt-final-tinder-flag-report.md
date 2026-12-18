# Northbound 371 — Mobile App Screen: Flag & Report, Final Step (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer. Rebuild one mobile app screen from the Northbound 371 dating app as a faithful, self-contained reconstruction. This is a replica, not a redesign.

## Goal
Recreate the final step of the Northbound 371 "Flag & Report" flow: a single tall phone screen (390px wide, rounded corners) centred on a plain white page, with the recorded copy, colours, spacing and order. Only the screen itself is built; the screen-gallery page chrome around it is not.

## Rules
- Copy every on-screen string verbatim; there is no other text on the screen.
- Build a static screen: the comment field is empty with its placeholder, no typed text, no cursor, no keyboard.
- No notch, camera cutout, home indicator, tab bar or bottom navigation.
- No photos, avatars, illustrations or identifying details of the reported person beyond the first name in the reassurance line.
- Draw the shield icon, chevron and status-bar icons with CSS or inline SVG. No image files, video, audio, external fonts or network requests.
- No animation was observed; do not invent motion. Support `prefers-reduced-motion`.
- Do not build the gallery's own labels (title, breadcrumb, Save/Copy, tags, "See similar", "Explore similar screens").

---

# Replica Specification

## §1 Identity
- Product: Northbound 371, dating app, mobile screen "Flag & Report" (step 3 of 3). Observed 1 Dec 2026 on a screen-gallery page (northbound371.example).
- Palette: screen background white `#FFFFFF`; ink and Submit button black `#111111`; shield icon and `Cancel` blue `#2F7BF6`; progress segments pink-red `#FD3A73`; grey `#8A8F98` for step labels, placeholder and reassurance line; light grey border `#E2E4E8` on the comment box.
- Type: generic system sans-serif. The heading is the largest text; the status-bar time and `Cancel` are the smallest elements in the top corners.

## §2 Status bar
Left: `9:41` in bold black. Right, grouped: cellular signal (four rising bars), Wi-Fi fan, battery (rounded rectangle filled black). Black on white.

## §3 Header row
Directly under the status bar. Left: white circular button with a black left chevron `<` (back). Centre: small solid blue shield icon. Right: white circular/pill button with the blue word `Cancel`.

## §4 Stepper
Three equal short horizontal pink-red segments spanning the screen width with small white gaps, all filled (third and final step). Small labels under each segment, left to right: `Reason` (grey, regular), `Details` (grey, regular), `Submit` (black, bold — current step).

## §5 Heading
Centred, bold black, two lines, generous white space above and below:
`Would you like to share any final details?` (the only H1).

## §6 Comment field
Left-aligned small bold black label `Add a comment`. Below it a large empty white box with a thin light-grey rounded border, occupying roughly the upper third to the middle of the screen. Grey two-line placeholder at the top left: `Please provide additional details about what you're reporting.` The box is much taller than the placeholder.

## §7 Reassurance and Submit
A large empty white area (about half the screen height) under the field. Then a centred small grey line: `We won't tell Marisol you reported them`. Then a full-width black pill button with bold white `Submit`, small side margins. A short strip of white space down to the rounded bottom corners.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar `9:41` (static) | Not recorded | Not recorded | Not verified |
| 2 | Header (back, shield, `Cancel`, static) | Not recorded | Not recorded | Not verified |
| 3 | Stepper + labels (static) | Not recorded | Not recorded | Not verified |
| 4 | Heading (static) | Not recorded | Not recorded | Not verified |
| 5 | Comment field + placeholder (static) | Not recorded | Not recorded | Not verified |
| 6 | Reassurance line (static) | Not recorded | Not recorded | Not verified |
| 7 | `Submit` button (static) | Not recorded | Not recorded | Not verified |
| 8 | Video | n/a (0 video) | n/a | Verified |
| 9 | Reduced-motion rule present | n/a (no animation) | n/a | Verified |
| 10 | Loader | n/a (none) | n/a | Verified |

## Responsive
The source is a fixed 390px phone screen. Centre it on the page; on viewports narrower than the phone, let it take the full width and keep the same vertical order and proportions.

## What Does Not Exist
No prices, testimonials, keyboard, typed text, profile photo, name beyond `Marisol`, previous-step content, notch, home indicator, tab bar, loader, video or animation.

## Build
One self-contained `index.html`, inline CSS (and optional minimal JS), one phone frame on a white page. Use a real `<textarea>` with the placeholder for accessibility, left empty. Shield, chevron and status icons as inline SVG.

## Verify
All eight strings present exactly; one H1; three filled pink-red segments with `Submit` bold; empty field; no external URLs or media tags; layout holds on narrow screens.
