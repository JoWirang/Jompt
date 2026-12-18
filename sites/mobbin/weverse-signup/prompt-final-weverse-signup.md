# Meridian Studio 285 — Mobile App Signup Screen (1:1 Replica Prompt)

## Role
Rebuild one mobile signup screen of the Meridian Studio 285 app as a self-contained, accessible replica of a static gallery capture. This is a reference reconstruction, not a redesign.

## Goal
Show a single phone screen (390px wide, rounded corners, dark bezel) centred on a plain white page. The screen holds a status bar, a `Sign Up` header, four stacked labelled fields (Email, Password, Confirm Password, Username), a large empty white gap, and a full-width turquoise `Next` button pinned near the bottom.

## Rules
- Copy text verbatim, including asterisks, the en dash in `8–32` and the spacing in `1 - 32`.
- Build only one H1: `Sign Up`.
- Never fill any password value. Both password fields stay visually empty (no dots, characters or placeholder).
- The email and username are demo values visible on screen; build them as read-only values.
- No price, no brand logo, no social signup buttons, no illustrations or photos.
- Do not build gallery chrome (page title, breadcrumb, Save/Copy buttons, tags, "See similar", "Explore similar screens").
- No video, audio, image files, external fonts, scripts or requests. Icons as text glyphs or inline SVG. System sans-serif only.
- Support narrow screens and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Meridian Studio 285 (`meridianstudio285.example`), mobile signup screen, English. Captured as a static screen in a design gallery. The gallery page's own CSS was measured but belongs to the gallery, not this screen, so none of its timings apply here. No screen animation values were recorded.

Palette (visual): white screen `#FFFFFF`; black text and icons `#111111`; grey labels `#6B6B6B`; pale grey filled field `#F2F3F5`; field borders `#E2E4E8`; red asterisks `#E5484D`; teal check and helper text `#14B8A6`; bright turquoise button `#1FD1D8` with white label; dark bezel `#1A1A1A`.

## §2 Status bar
`9:41` in black on the left; cellular signal, Wi-Fi and an almost-full battery in black on the right.

## §3 Header
Black back chevron on the left, bold black H1 `Sign Up` centred, black `X` icon on the right. No app footer, tab bar or home indicator is visible.

## §4 Field 1 — Email
Label `Email*` (grey text, red asterisk). Rounded rectangle filled pale grey. Grey value `hello@meridianstudio285.example`. Teal check icon inside on the right.

## §5 Field 2 — Password
Label `Password*` (grey, red asterisk). White field, visibly empty. Right-side icons: teal check, grey circled `x` (clear), grey eye-with-slash. Two-line teal helper: `8–32 characters, including letters, numbers, and special characters`.

## §6 Field 3 — Confirm Password
Label `Confirm Password*` (grey, red asterisk). White field, visibly empty, same three icons. Teal confirmation line: `✓ Password confirmed.`

## §7 Field 4 — Username
Label `Username*` (grey, red asterisk). White field with black value `alexsmith`. Right side: teal check and grey `x` (no eye icon). Small three-line grey helper: `Choose your username. You can change it later in Account Settings. (1 - 32 characters, numbers, and special characters allowed)`

## §8 Bottom button
Large white gap (about half the screen height) above a full-width rounded turquoise button labelled `Next` in white. The button does not submit (static screen).

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Email field (static demo value) | not recorded | not recorded | Unverified |
| 2 | Password field (empty; static icons) | not recorded | not recorded | Unverified |
| 3 | Confirm Password + `Password confirmed.` | not recorded | not recorded | Unverified |
| 4 | Username field (static demo value) | not recorded | not recorded | Unverified |
| 5 | `Next` button | not recorded | not recorded | Unverified |
| 6 | Status bar / `Sign Up` header | not recorded | not recorded | Unverified |
| 7 | Screen-to-screen transition (single screen only) | not recorded | not recorded | Unverified |
| 8 | Video | n/a (no video on screen) | n/a | Verified |
| 9 | Reduced motion rule present (nothing animates) | n/a | n/a | Verified |
| 10 | Loader (none on screen) | n/a | n/a | Verified |

Counts: verified 3, unverified 7.

## Responsive
The capture is a single phone screen. Keep the 390px phone centred on wide screens; below about 430px let the screen fill the viewport width with a smaller bezel. Do not reflow the form order.

## What Does Not Exist
No price (no `USD`), testimonials, video, iframe, images, logo, social signup, loader, cookie banner, tab bar or footer. No password value of any kind.

## Build
One self-contained `index.html` with inline CSS (inline JavaScript optional; none needed). Status icons, checks, clear and eye icons as inline SVG or glyphs. Inputs: email and username read-only with their demo values; password inputs empty and read-only; `Next` is a button that does nothing.

## Verify
Check every string and its order, the red asterisks, teal helper colours, empty password fields, single H1, button placement near the bottom, and narrow-screen fit. Scan the HTML for external URLs and media tags.
