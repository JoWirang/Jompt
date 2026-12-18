# NightRun Group — Messaging App Add Members Screen (1:1 Replica Prompt)

## Role
Rebuild one mobile screen of the NightRun Group messaging app, the "Add members" contact picker sheet, as a self-contained, accessible replica of a static gallery capture. This is a reference reconstruction, not a redesign.

## Goal
Show a single tall portrait phone screen (390px wide, rounded corners) centred on a plain white page: black status bar, sheet grabber strip, the `Add members` header with `Cancel` / `Next` and the `2/1,023` counter, a search field, a white card of two selected contacts, a short contact list (`Sam Lee`, `Alex Smith`), a green A–Z alphabet index on the right edge, a large empty pale-grey area, and a black home indicator.

## Rules
- Copy text verbatim, including the counter `2/1,023` and the subtitle `Available`.
- One H1 only: `Add members` (the screen header title).
- `Cancel` and `Next` are black/dark text, not green or blue.
- Avatars and icons are CSS shapes or inline SVG. No video, audio, image files, external fonts, scripts or requests. System sans-serif only.
- Do not build gallery chrome (page title, breadcrumb, Save/Copy, tags, "See similar", "Explore similar screens").
- Do not add more contacts, a group name, group icon, send button, message composer, keyboard or bottom tab bar.
- Support narrow screens and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
NightRun Group (`nightrungroup.example`), messaging app, English screen for adding members to a group. Captured as one static screen in a design gallery (ScreenShelf). The gallery page's own CSS (its fonts, easing and page animations) belongs to the gallery, not to this screen, and is not used. No screen animation values were recorded.

Palette (visual): status bar and home indicator black `#000000`; screen background very pale grey `#F2F2F7`; search field light grey `#E4E4E9`; selected-contacts card and contact rows white `#FFFFFF`; mint/teal avatar `#BFE9DD` with dark-teal silhouette `#1C6B5A`; lavender avatar `#DDD6F3` with purple silhouette `#6A55B8`; check circles and alphabet index green `#25B05B`; names black `#111111`; secondary text grey `#8A8A8E`.

## §2 Status bar and sheet grabber
Solid black bar. `9:41` in white at far left; at far right three white icons: cellular signal (four rising bars), Wi-Fi fan, battery outline (no percentage, fill level unreadable). No notch or camera cutout; the black bar is unbroken, only the screenshot's top corners are rounded.
Directly below: a very pale grey strip with a short darker-grey grabber pill centred horizontally (top edge of a sheet/modal).

## §3 Header
On the pale grey background: `Cancel` on the left in dark text; centred bold `Add members` with smaller grey `2/1,023` directly beneath it; `Next` on the right in bold dark text.

## §4 Search field
Fully rounded light-grey rectangle spanning nearly the full width, a magnifying-glass icon at the left and grey placeholder `Search name or number`. No typed text, no submit button.

## §5 Selected contacts card
White rounded rectangle under the search field holding two large circle avatars side by side. Each has a small grey circle with a white `×` overlapping its top-right edge and a small black name label below.
- Left: mint/teal circle with a generic dark-teal person silhouette, label `Alex`.
- Right: lavender circle with a generic purple person silhouette, label `Sam`.
The rest of the card to the right of `Sam` is empty white space.

## §6 Contact list
On the pale grey background:
- Small grey section header `L`, then a white rounded row: small lavender avatar with purple silhouette, bold black `Sam Lee`, solid green circle with a white check at the far right. No subtitle.
- Small grey section header `S`, then a white rounded row: small mint/teal avatar with dark-teal silhouette, bold black `Alex Smith` with smaller grey subtitle `Available` beneath, solid green circle with a white check at the far right.
Below `Alex Smith`: a large empty pale-grey area down to the bottom of the screen — no more contacts, text, buttons or images.

## §7 Alphabet index and home indicator
A vertical column of small bright-green letters at the extreme right edge: `A B C D E F G H I J K L M N O P Q R S T U V W X Y Z #`. `A` starts level with the `Sam Lee` row; `#` ends roughly three quarters of the way down the screen.
Home indicator: short, thick black pill centred just above the rounded bottom corners.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Black status bar `9:41` (static text) | not recorded | not recorded | Unverified |
| 2 | Header `Add members` + `Cancel`/`Next` (static) | not recorded | not recorded | Unverified |
| 3 | Search field `Search name or number` (static) | not recorded | not recorded | Unverified |
| 4 | Selected-contacts card `Alex`/`Sam` (static) | not recorded | not recorded | Unverified |
| 5 | Contact list `Sam Lee`/`Alex Smith` (static) | not recorded | not recorded | Unverified |
| 6 | Alphabet index A–Z + `#` (static) | not recorded | not recorded | Unverified |
| 7 | Transitions between screens (single screen; not observed) | not recorded | not recorded | Unverified |
| 8 | Video (none on the screen) | n/a | n/a | Verified |
| 9 | `prefers-reduced-motion` support (no animation needed) | n/a | n/a | Verified |
| 10 | Loader (none on the screen) | n/a | n/a | Verified |

Optional: a gentle tap highlight on rows and a toggle of the check circles is allowed as local interaction; keep it instant under reduced motion.

## Responsive
Only the phone screen was observed. Keep the 390px frame centred on wide screens; on narrower viewports let it fill the width with no horizontal scroll.

## What Does Not Exist
No contacts other than `Sam Lee` and `Alex Smith` (no rows for letters other than L and S, even though the full A–Z + # index is shown). No send button, group name, group icon, composer, keyboard, bottom tab bar, app logo or branding inside the screen, photos (both avatars are generic silhouettes), prices, testimonials, video or loader.

## Build
Create one self-contained `index.html` with inline CSS (and optional small inline JavaScript). Use CSS shapes or inline SVG for avatars, icons and status-bar glyphs. No external requests, image/audio/video tags or external fonts.

## Verify
Check the reading order: `9:41`, grabber, `Cancel` — `Add members` / `2/1,023` — `Next`, `Search name or number`, `Alex`, `Sam`, `L`, `Sam Lee`, `S`, `Alex Smith`, `Available`, `A`–`Z`, `#`. Confirm a single H1, dark (not coloured) `Cancel`/`Next`, the empty lower area, mobile reflow, and no external URLs or media tags.
