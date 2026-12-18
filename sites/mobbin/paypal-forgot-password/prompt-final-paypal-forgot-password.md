# Solstice Works 608 — Mobile App Screen: Create a New Password (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds single mobile app screens faithfully as static HTML.

## Goal
Rebuild ONE captured password-reset screen of the fictional payments app Solstice Works 608: "Create a new password" with two masked fields, a match confirmation, a log-out checkbox, a "Save password" button and a light footer strip. Only this screen.

## Rules
- Copy text verbatim. Passwords are shown as 12 masked dots in each field with an eye icon.
- The first field is focused (blue outline); the checkbox is unticked.
- No home indicator, no keyboard, no video, no images, no animation.

---

# Replica Specification

## §1 Identity
- App: Solstice Works 608 (fictional), English, phone frame 390px, rounded, centred on white.
- Palette (estimates): screen white #FFFFFF; text #001435; muted #6C7378; focus outline blue #0070E0; field border #9DA3A6; success green #00803A; button black #000000; footer strip very light grey #F5F7FA.
- Type: system sans; H1 bold ~28px.

## §2 Status bar and logo
"9:41" with signal/Wi-Fi/battery; brand monogram "S" (blue / light blue) top-left.

## §3 Title and hint
H1 "Create a new password"; body "Don't reuse passwords, avoid personal info, and try combining words."

## §4 Fields
- "Create password" — focused, blue outline, 12 dots, eye icon.
- "Re-enter password" — grey outline, 12 dots, eye icon.
- Green tick + "Passwords match".
- Empty checkbox + "Log out of all devices".

## §5 Button and footer
Large white space, then full-width black pill "Save password". Footer strip: "Contact Us" / "Privacy" / "Legal" / "Worldwide".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Title and fields | not recorded | not recorded | Not verified (static) |
| 2 | Match tick | not recorded | not recorded | Not verified (static) |
| 3 | Button and footer | not recorded | not recorded | Not verified (static) |
| 4 | Loader, video | none | none | Absent |

## Responsive
Phone frame only; below 420px it fills the viewport.

## What Does Not Exist
No home indicator, no keyboard, no strength meter, no error state, no cookie banner.

## Build
One self-contained `index.html`, inline CSS (a tiny inline script may toggle the eye icons), system fonts, `prefers-reduced-motion` respected.

## Verify
Strings in order; first field focused; checkbox empty; footer has four links.
