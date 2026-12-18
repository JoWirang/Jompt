# Cinder Works 66 — Account settings screen (1:1 Replica Prompt)

## Role
You are a front-end developer who rebuilds a single mobile app screen exactly 1:1 from a static Mobbin capture, adding and changing nothing.

## Goal
Build one self-contained `index.html`: a tall phone frame (390px wide, rounded top corners; the capture ends before the bottom of the phone) centred on a white page, showing the Cinder Works 66 iOS "Account" settings screen. All UI text is English and copied verbatim.

## Rules
- Build only the phone screen: Mobbin chrome (page title, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy" buttons, tag chips, "See similar" pill, "Explore similar screens") is NOT screen content and is not built.
- Copy every UI string verbatim (spelling, case and punctuation as shown).
- No `<img>`, `<video>`, `<audio>`, `<iframe>`; no external resources of any kind. Icons are drawn with inline SVG or CSS shapes.
- Links and buttons have no verified target: give them `data-dead` so they do nothing.
- Use a generic system sans-serif font stack; no web fonts.
- No motion was observed on the static capture; add no animation. Include a `prefers-reduced-motion` rule anyway.
- Source note: the CSS downloaded from the Mobbin page belongs to Mobbin (font "saans", page animations such as slide-down/up .3s, shimmer 2.5s, pulse 1.5s, spin 5s), not to this screen, and is not used for the motion table.
- H1 is "Account" (the main screen title).
- The "Mobile phone" row is cut off in the source: build it cut off as is and do NOT invent a phone number.
- The dark charcoal footer bar at the foot of the image file (red "C" + "Cinder Works 66" / "curated by" + Mobbin logo) is Mobbin's presentation footer, not screen content: do not build it.
- No toggles/switches, checkboxes, search field, "Sign out"/"Log out" button, bottom navigation, tab bar, home indicator, illustration, photo or avatar.
- Colours in words: white background; black header and status bar with white icons/text; bright red wordmark; very pale pink banner with a pink border and a black button with white text; black headings and row labels; grey secondary text; bright blue membership badge with white text; dark blue "PAYCARD" mark; light grey card borders and dividers.

---

# Replica Specification

## §1 Screen structure
Tall portrait screenshot (WebP file, 720 × 1681 px): black status bar and Cinder Works 66 header at the top; pink banner card; heading "Account"; membership card; heading "Security"; security card. The capture ends before the bottom of the phone; the "Mobile phone" row is cut off in the source file.

## §2 Status bar and header
- Status bar (black, white text/icons): "9:41" top left; cellular bars, Wi-Fi and an outlined battery top right.
- App header (black): white left-pointing back arrow on the left; "Cinder Works 66" in large bold bright red capitals, centred; white "×" in a dark grey circular button on the right.
- No app footer.

## §3 Content
- Background below the header: white.
- Top banner card — very pale pink / pink off-white, thin pink border, rounded, small gap below the black header and side margins:
  - "You've got options!"
  - Bulleted list (small black dots): "Change plan", "Manage payment method", "Cancel & more".
  - Full-width black rounded button, white text: "Manage account" followed by an external-link icon (square with an arrow pointing up and out to the right).
- Large bold black heading, left aligned: "Account" (H1).
- Smaller grey/black subheading directly below: "Membership details".
- Membership card — white, thin light grey border, rounded:
  - Overlapping the top edge and protruding slightly to the left: bright blue pill badge with white text "Member since February 2026".
  - Bold black text: "Standard with adverts plan".
  - Smaller grey text: "Next payment: 4 March 2026".
  - Payment row: small bold dark blue capitals "PAYCARD", followed by black/grey "•••• •••• •••• 1185".
  - Thin light grey divider.
  - Row: bold black "View payment history" on the left, grey chevron ">" on the right.
- Security section:
  - Small grey heading, left aligned: "Security".
  - White card, thin light grey border, rounded, rows separated by thin light grey dividers:
    1. Small black lock icon, bold black "Password", grey chevron ">" on the right. No value shown.
    2. Small black envelope icon; bold black "Email" on the first line, smaller grey "hello@cinderworks66.example" below; grey chevron ">" on the right.
    3. "Mobile phone" — only the top half of this row is visible: the top edge of a small icon and the top half of the bold black words "Mobile phone". No value, chevron or divider is visible.

## §4 Text inventory
"9:41", "Cinder Works 66", "You've got options!", "Change plan", "Manage payment method", "Cancel & more", "Manage account", "Account", "Membership details", "Member since February 2026", "Standard with adverts plan", "Next payment: 4 March 2026", "PAYCARD •••• •••• •••• 1185", "View payment history", "Security", "Password", "Email", "hello@cinderworks66.example", "Mobile phone" (partly cut off). No other words appear on the phone screen.

## §5 Notes
- Mobbin labels (not built): title "Cinder Works 66 iOS Settings & Cinder Works 66 Screen", breadcrumb "Explore > Mobile > Screens", tags "Settings & Cinder Works 66", "Badge".
- The "Mobile phone" cut is in the Mobbin source file itself (720 × 1681 px), confirmed by opening the file directly; it is not a viewport issue.
- On the Mobbin page view the "See similar" pill partly covers the Email row; the full address was verified from the source image. "hello@cinderworks66.example" is the demo address shown on screen.
- Whether more settings rows follow "Mobile phone" cannot be determined.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|--------|---------|--------|----------|
| 1 | Status bar "9:41" | none (static) | Not verified | not recorded |
| 2 | Header "Cinder Works 66" | none (static) | Not verified | not recorded |
| 3 | Banner "You've got options!" and "Manage account" button | none (static) | Not verified | not recorded |
| 4 | Heading "Account" and membership card | none (static) | Not verified | not recorded |
| 5 | Security card rows Password / Email | none (static) | Not verified | not recorded |
| 6 | "Mobile phone" row (cut off in source) | none (static) | Not verified | not recorded |
| 7 | Screen-to-screen transition (one screen only) | not observed | Not verified | not recorded |
| 8 | Video (0 `<video>` in the build; none on screen) | n/a | Verified | n/a |
| 9 | prefers-reduced-motion rule present (nothing to reduce) | n/a | Verified | n/a |
| 10 | Loader (none on screen) | n/a | Verified | n/a |

## Responsive
Single phone screen. Below 420px viewport width the frame fills the width; the screen layout itself does not change.
