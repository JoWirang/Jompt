# GridRunner Two — Messaging App Phone Verification Screen (1:1 Replica Prompt)

## Role
Rebuild one mobile screen of the GridRunner Two messaging app, the SMS code verification step of account creation, as a self-contained, accessible replica of a static gallery capture. This is a reference reconstruction, not a redesign.

## Goal
Show a single tall portrait phone screen (390px wide, rounded corners) centred on a plain white page: pale status bar, a pale-grey navigation bar with a blue `<` chevron, blue `Edit number` and the bold phone number `+65 5550 1940`, two centred paragraphs, an empty six-slot code entry shown as two groups of three dashes, two pale-grey timer lines, a large empty white lower area and a grey home indicator.

## Rules
- Copy text verbatim, including capitalisation: `Resend Code in 1:59` and `Call Me in 0:59`.
- No H1: the phone number and paragraphs are body text, not headings.
- The timer values `1:59` and `0:59` are frozen values from a static image, not measured durations. A live countdown is optional and must stop under reduced motion.
- Icons are CSS shapes or inline SVG. No video, audio, image files, external fonts, scripts or requests. System sans-serif only.
- Do not build gallery chrome (page title, breadcrumb, Save/Copy, tags such as `Timer & Clock`, `Verification`, `Text Field`, `Creating Account`, `Onboarding`, "See similar", "Explore similar screens").
- Do not add a Verify/Next/Submit/Continue button, a heading such as "Enter verification code", a numeric keyboard, a logo, illustrations or brand-green colour.
- Support narrow screens and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
GridRunner Two (`gridrunnertwo.example`), messaging app, English verification screen during onboarding. Captured as one static screen in a design gallery (ScreenShelf). The gallery page's own CSS belongs to the gallery, not to this screen, and is not used. No screen animation values were recorded.

Palette (visual): status bar and navigation bar very pale grey `#F7F7F7` with a thin divider `#D8D8DC`; body white `#FFFFFF`; primary text black `#000000`; system blue `#007AFF` for the chevron and `Edit number`; timer lines pale grey `#B4B4B8`; code dashes black; home indicator mid grey `#8E8E93`. No green, no illustration, no photo anywhere on the screen.

## §2 Status bar
On very pale grey/white: small bold black `9:41` at top left; at top right three black icons: cellular signal (four rising bars), Wi-Fi fan, battery outline (almost full). No notch or camera cutout; the top edge is a plain rounded corner.

## §3 Navigation bar
Pale grey background slightly darker than the body, with a thin light-grey divider below. Left-aligned: blue left-pointing chevron `<` followed by blue link text `Edit number`. Immediately to its right, in bold black, the phone number `+65 5550 1940` — left-aligned after `Edit number`, not centred. No title, no other header icons.

## §4 Body copy
Plain white background. All body text centred, small black sans-serif, two short paragraphs with a gap between:
1. `We have sent you an SMS with a code to the number above.`
2. `To complete your phone number verification, please enter the 6-digit activation code.`

## §5 Code entry
Centred below the second paragraph with a clear gap above. Six short, thick black horizontal dashes (underscore-like placeholders for empty digit slots) in two groups of three — `_ _ _`, a wider gap, `_ _ _`. No digits entered; no boxes, no cursor and no numeric keyboard shown. An accessible hidden numeric input may drive the slots locally.

## §6 Timer lines
Centred below the dashes, pale grey (much fainter than the body text, looking disabled), smaller type, with a gap between:
3. `Resend Code in 1:59`
4. `Call Me in 0:59`

## §7 Lower area and home indicator
The remaining roughly 55–60% of the screen is completely empty white — no text, illustration, image, button, keyboard, logo or branding. Home indicator: short thick mid-grey pill centred at the very bottom, just above the rounded edge.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar `9:41` (static text) | not recorded | not recorded | Unverified |
| 2 | Header `Edit number` + `+65 5550 1940` (static) | not recorded | not recorded | Unverified |
| 3 | SMS verification paragraphs (static) | not recorded | not recorded | Unverified |
| 4 | Six-digit code entry (static dashes) | not recorded | not recorded | Unverified |
| 5 | Timer lines `Resend Code in 1:59` / `Call Me in 0:59` (frozen values; no countdown observed) | not recorded | not recorded | Unverified |
| 6 | Empty white lower area (static) | not recorded | not recorded | Unverified |
| 7 | Transitions between screens (single screen; not observed) | not recorded | not recorded | Unverified |
| 8 | Video (none on the screen) | n/a | n/a | Verified |
| 9 | `prefers-reduced-motion` support | n/a | n/a | Verified |
| 10 | Loader (none on the screen) | n/a | n/a | Verified |

## Responsive
Only the phone screen was observed. Keep the 390px frame centred on wide screens; on narrower viewports let it fill the width with no horizontal scroll.

## What Does Not Exist
No H1, no submit/verify button, no heading above the code, no typed digits, no numeric keyboard, no clock, calendar or date picker (despite the gallery tag), no logo or app name inside the phone frame, no prices, testimonials, video or loader. Behaviour while typing digits could not be observed from a single static frame.

## Build
Create one self-contained `index.html` with inline CSS and optional small inline JavaScript. CSS shapes or inline SVG for the chevron and status-bar glyphs. No external requests, image/audio/video tags or external fonts.

## Verify
Check the reading order: `9:41`, `Edit number`, `+65 5550 1940`, both paragraphs, six dashes in two groups, `Resend Code in 1:59`, `Call Me in 0:59`, home indicator. Confirm no H1, blue chevron and link, pale timer lines, the empty lower area, mobile reflow, and no external URLs or media tags.
