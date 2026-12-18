# Alder Systems 16 — Mobile App Screen: Enter Personal Info (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds single mobile app screens faithfully as static HTML.

## Goal
Rebuild ONE captured sign-up step of the fictional payments app Alder Systems 16: "Enter personal info", a seven-field address form with a legal line and an "Agree and Create Account" button. Only this screen.

## Rules
- Copy text and field values verbatim; the "Apt., ste., bldg." field is empty.
- The second legal line is partly overlapped by the button in the source; keep the button overlapping its lower edge.
- No home indicator (absent in the capture). No video, no images, no animation.

---

# Replica Specification

## §1 Identity
- App: Alder Systems 16 (fictional), English, phone frame 390px, rounded, centred on white.
- Palette (estimates): screen white #FFFFFF; text near-black #001435; labels grey #6C7378; field borders #9DA3A6; progress/link blue #0070E0; button black #000000 with white text.
- Type: system sans; H1 bold ~28px; field label small grey above the value.

## §2 Status bar and progress
"9:41" (black) with signal/Wi-Fi/battery. Back chevron "<" at left; progress indicator of 4 segments, the first blue, the others grey.

## §3 Title
H1 "Enter personal info".

## §4 Form (stacked outlined fields, label above value)
1. "Legal first name" — "Alex"
2. "Legal last name" — "Smith"
3. "Street address" — "1226 Juniper Way" (search icon at right)
4. "Apt., ste., bldg." — empty
5. "City" — "Alder Park"
6. "State" — "Calvera" (chevron down)
7. "ZIP code" — "90917"

## §5 Legal line and button
"By creating a Alder Systems 16 account, you confirm you're at" / "least 18 years old and agree to our E-Sign Consent" ("E-Sign Consent" as a blue link). Full-width black pill "Agree and Create Account" overlapping the bottom of the second line.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar and progress | not recorded | not recorded | Not verified (static) |
| 2 | Form fields | not recorded | not recorded | Not verified (static) |
| 3 | Button | not recorded | not recorded | Not verified (static) |
| 4 | Loader, video | none | none | Absent |

## Responsive
Phone frame only; below 420px it fills the viewport.

## What Does Not Exist
No home indicator, no tab bar, no keyboard, no error states, no cookie banner.

## Build
One self-contained `index.html`, inline CSS, system fonts, `prefers-reduced-motion` respected; fields are read-only displays.

## Verify
Seven fields in order with exact values; "Apt., ste., bldg." empty; button overlaps the legal text.
