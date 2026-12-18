# Vespera 50 — Mobile App Screen: Splash (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer. Rebuild the Vespera 50 dating-app splash screen as a faithful, self-contained reconstruction. This is a replica, not a redesign.

## Goal
Recreate one tall phone screen (390px wide, rounded corners on all four sides, no device bezel) centred on a plain white page: a full-screen vertical orange-to-pink gradient, a large white flame mark, a white status bar, and a small `from HarborGroup` line near the bottom. Only the screen is built; the screen-gallery page chrome around it is not.

## Rules
- The screen has exactly two strings: `9:41` and `from HarborGroup`. Add no other text.
- No heading text exists on the screen, so the page has no `<h1>`; give the screen an accessible label instead.
- Do not add a `Vespera 50` wordmark, buttons, links, calls to action, tagline, version number, spinner, progress indicator, home indicator, notch, camera cutout, tab bar or navigation.
- Draw the flame mark, the small parent-company monogram and the status-bar icons with CSS or inline SVG. No image files, video, audio, external fonts or network requests.
- No animation or screen transition was observed; do not invent motion. Support `prefers-reduced-motion`.
- Ignore the gallery's white fade overlay on scroll; build the full gradient.
- Do not build the gallery's own labels (title, breadcrumb, Save/Copy, tags, "See similar", "Explore similar screens").

---

# Replica Specification

## §1 Identity
- Product: Vespera 50, dating app; screen type: splash / launch. Observed 1 Dec 2026 on a screen-gallery page (vespera50.example).
- Palette (visual description, not declared values): bright orange `#FF7A3D` at the top, orange-pink / coral `#FF5A5F` in the middle, softer, slightly paler pink `#FF6FA0` at the bottom; all foreground white `#FFFFFF`.
- Type: generic light sans-serif for the bottom line; status bar in the system sans-serif.

## §2 Status bar
Top edge, white on the orange gradient. Left: `9:41` in white. Right, grouped: cellular signal bars, Wi-Fi fan, battery (nearly full). No notch or cutout; the top edge is a continuous straight edge with rounded corners.

## §3 Background
A smooth vertical gradient filling the whole screen: bright orange at the top, through orange-pink / coral in the middle, to a softer, slightly paler pink at the bottom. No pattern, photo, illustration or other background element.

## §4 Flame mark
Centred horizontally, slightly above the vertical centre: one large solid white stylised flame with a pointed tip curling to the right at the top and a rounded body. About a quarter of the screen width. It is the only large graphic; no wordmark next to it.

## §5 Bottom line
Near the bottom, centred, small white text in a light sans-serif, a little above the bottom edge and well clear of the rounded corners. Reading left to right: lowercase `from`, a small white parent-company monogram, then `HarborGroup` (capital H and capital G, no space). Much smaller than the flame.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar `9:41` (static) | Not recorded | Not recorded | Not verified |
| 2 | Background gradient (static) | Not recorded | Not recorded | Not verified |
| 3 | Flame mark (static) | Not recorded | Not recorded | Not verified |
| 4 | `from HarborGroup` (static) | Not recorded | Not recorded | Not verified |
| 5 | Empty top space (static) | Not recorded | Not recorded | Not verified |
| 6 | Empty bottom space (static) | Not recorded | Not recorded | Not verified |
| 7 | Transition between screens (single screen, not observed) | Not recorded | Not recorded | Not verified |
| 8 | Video | n/a (0 video) | n/a | Verified |
| 9 | Reduced-motion rule present | n/a (no animation) | n/a | Verified |
| 10 | Loader | n/a (none) | n/a | Verified |

## Responsive
The source is a fixed 390px phone screen. Centre it on the white page; on viewports narrower than the phone, let the screen fill the width and full viewport height, keeping the flame slightly above centre and the bottom line near the bottom.

## What Does Not Exist
No heading, wordmark, button, form, price, testimonial, home indicator, notch, camera cutout, app icon, illustration, photo, tagline, version number, spinner, video or animation.

## Build
One self-contained `index.html` with inline CSS: a white page, one rounded screen element with the gradient, an SVG flame, an SVG status bar and the bottom line with an inline SVG monogram. No script is required.

## Verify
Exactly two visible strings (`9:41`, `from HarborGroup`); no `<h1>`; gradient top orange to bottom pink; flame slightly above centre; no external URLs or media tags; layout holds on narrow screens.
