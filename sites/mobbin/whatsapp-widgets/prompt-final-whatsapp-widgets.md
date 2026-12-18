# VoxelForge North — Messaging App Home-Screen Widgets (1:1 Replica Prompt)

## Role
Rebuild one mobile screen showing the VoxelForge North messaging app's home-screen widgets as a self-contained, accessible replica of a static gallery capture. This is a reference reconstruction, not a redesign.

## Goal
Show a single tall portrait phone (390px wide, rounded corners, mid-grey bezel) centred on a plain white page. Inside, on a light-grey background: status bar `9:41`; a wide `Recent` widget; a wide `Status` widget; a row of two half-width widgets (`Status`, `Recent`); a narrow bottom-left `Ask Quillet AI` widget inside a light-grey rounded container; then a large empty light-grey area down to the rounded bottom corners.

## Rules
- Copy text verbatim, including the two-line labels `Biggie` / `Buddy` and `Wood` / `Workshop`.
- No H1: the widget titles `Recent` and `Status` are repeated section labels, not a page heading.
- Build duplicated labels both times (`Recent` ×2, `Status` ×2, `My status` ×2, `Quillet AI` ×2, `VoxelForge North` ×2).
- Empty placeholder circles get no text; their grey bars stay blank.
- Photos (monkey in foliage, woodworking bench) and marks are CSS colour panels/shapes or inline SVG. No video, audio, image files, external fonts, scripts or requests. System sans-serif only.
- Do not build gallery chrome (page title, breadcrumb, Save/Copy, "See similar", "Explore similar screens").
- Do not add an app header, home indicator, dock, app-icon grid, page dots or bottom tab bar.
- Support narrow screens and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
VoxelForge North (`voxelforgenorth.example`), messaging app, English home-screen widget gallery. The built-in assistant is the fictional `Quillet AI`. Captured as one static screen in a design gallery (ScreenShelf). The gallery page's own CSS belongs to the gallery and is not used. No screen animation values were recorded; exact hex values were not measured.

Palette (visual): screen background light grey `#E9E9EE`; widget cards white `#FFFFFF`; brand mark green `#2BBF6A` with darker ring green `#1DAA61`; assistant ring gradient blue `#2F6BFF` to purple `#A046F0`; placeholder circles and bars pale grey `#E4E4E8`; text black `#111111`; bezel mid grey `#8C8C92`.

## §2 Status bar
Black text and icons on light grey: `9:41` at left; cellular bars, Wi-Fi fan and an almost-full dark battery pill at right. No notch or camera cutout. No app header, footer, home indicator, tab bar, dock, icon grid or page dots.

## §3 Widget 1 — `Recent` (wide)
White rounded card. Bold `Recent` at top left; small green VoxelForge North mark (white chat bubble with three dots) at top right. Four large circles, left to right:
(a) Quillet AI mark — blue-to-purple gradient ring with a white centre;
(b) VoxelForge North mark — solid green circle with a white three-dot chat bubble;
(c) photo of a monkey/chimpanzee in green foliage (CSS colour panel);
(d) solid black circle.
Labels beneath, in order: `Quillet AI`, `VoxelForge North`, `Biggie` / `Buddy` (two lines), `Alex Smith`.

## §4 Widget 2 — `Status` (wide)
White rounded card. Bold `Status` at top left; small green mark at top right. Four circles:
(a) `My status` — generic grey person silhouette in a light-grey circle, green ring, small green `+` badge at bottom right;
(b) photo of a wooden table/workshop interior, green ring (CSS colour panel);
(c) and (d) two empty pale-grey placeholder circles.
Labels: `My status`, `Wood` / `Workshop` (two lines); under each empty circle two short light-grey placeholder bars and no text.

## §5 Row 3 — two half-width widgets
- Left card `Status`: bold `Status` top left, small green mark top right. Inside: the same grey `My status` circle with green ring and green `+` badge, plus one empty pale-grey circle with a short placeholder bar beneath. Label under the first circle: `My status`.
- Right card `Recent`: bold `Recent` top left, small green mark top right. Inside: the Quillet AI gradient ring and the green VoxelForge North circle. Labels: `Quillet AI`, `VoxelForge North`.

## §6 Bottom-left widget — `Ask Quillet AI`
A narrow white card inside a light-grey rounded container, made of two stacked tiles: the top tile shows the Quillet AI gradient ring followed by the text `Ask Quillet AI`; the bottom tile is empty except for a small black camera icon in its centre.

## §7 Empty lower area
Below the widgets, a large empty light-grey area runs to the phone's rounded bottom corners. No app icons, dock, page dots or other content.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar `9:41` (static text) | not recorded | not recorded | Unverified |
| 2 | `Recent` widget (static) | not recorded | not recorded | Unverified |
| 3 | `Status` widget (static) | not recorded | not recorded | Unverified |
| 4 | Row 3 — two half-width `Status`/`Recent` cards (static) | not recorded | not recorded | Unverified |
| 5 | Bottom-left `Ask Quillet AI` widget (static) | not recorded | not recorded | Unverified |
| 6 | Empty grey lower area (static) | not recorded | not recorded | Unverified |
| 7 | Transitions between screens (single screen; not observed) | not recorded | not recorded | Unverified |
| 8 | Video (none on the screen) | n/a | n/a | Verified |
| 9 | `prefers-reduced-motion` support | n/a | n/a | Verified |
| 10 | Loader (none on the screen) | n/a | n/a | Verified |

A subtle press-scale on widgets is allowed as local feedback; disable it under reduced motion.

## Responsive
Only the phone screen was observed. Keep the 390px bezelled frame centred on wide screens; on narrower viewports let it fill the width with no horizontal scroll, keeping the four-circle rows on one line.

## What Does Not Exist
No H1, no form, no prices, no testimonials, no names or images behind the empty placeholders, no app header, home indicator, dock, icon grid, page dots, video or loader. The screen has no tag pills of its own.

## Build
Create one self-contained `index.html` with inline CSS and optional small inline JavaScript. Photos as layered CSS gradients; marks and camera icon as inline SVG. No external requests, image/audio/video tags or external fonts.

## Verify
Check the reading order: `9:41`; `Recent` — `Quillet AI`, `VoxelForge North`, `Biggie Buddy`, `Alex Smith`; `Status` — `My status`, `Wood Workshop`; `Status` — `My status`; `Recent` — `Quillet AI`, `VoxelForge North`; `Ask Quillet AI`. Confirm no H1, blank placeholders, the empty lower area, mobile reflow, and no external URLs or media tags.
