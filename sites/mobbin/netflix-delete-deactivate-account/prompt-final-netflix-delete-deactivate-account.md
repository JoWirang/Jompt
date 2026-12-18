# Velora 13 — Delete account screen (1:1 Replica Prompt)

## Role
You are a front-end developer who rebuilds a single mobile app screen exactly 1:1 from a static Mobbin capture, adding and changing nothing.

## Goal
Build one self-contained `index.html`: a phone frame (390px wide, rounded corners) centred on a white page, showing the Velora 13 iOS "Delete account" screen. All UI text is English and copied verbatim.

## Rules
- Build only the phone screen: Mobbin chrome (page title, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy" buttons, tag chips, "See similar" pill, "Explore similar screens") is NOT screen content and is not built.
- Copy every UI string verbatim (spelling, case and punctuation as shown).
- No `<img>`, `<video>`, `<audio>`, `<iframe>`; no external resources of any kind. Icons, artwork and illustrations are drawn with inline SVG or CSS shapes.
- Links and buttons have no verified target: give them `data-dead` so they do nothing.
- Use a generic system sans-serif font stack; no web fonts.
- No motion was observed on the static capture; add no animation. Include a `prefers-reduced-motion` rule anyway.
- Source note: the CSS downloaded from the Mobbin page belongs to Mobbin (font "saans", page animations such as slide-down/up .3s, shimmer 2.5s, pulse 1.5s, spin 5s), not to this screen, and is not used for the motion table.
- H1 is "Delete account" (the main screen title).
- The two dates differ (3 March vs 4 March 2026): build them as shown; do not align them.
- The checkbox is shown CHECKED, as on screen.
- Do not add "Cancel", "Keep account", "Back" or "Continue" buttons, a confirmation dialog, a red warning banner or an error message.
- No account name, email, avatar, plan name, price, payment details or other personal data; no home indicator, tab bar or bottom navigation.
- Colours in words: white background; black header and status bar with white icons; black/dark grey main text; red wordmark and red "Permanently delete" label; very light grey info box; light grey card and button borders; black checkbox with a white tick; blue "Help Centre" link.

---

# Replica Specification

## §1 Screen structure
Tall portrait screenshot: black status bar and Velora 13 header at the top; heading "Delete account"; intro paragraph; grey info box; bordered "Delete" card; Help Centre line; empty white space below; rounded bottom phone corners. No home indicator.

## §2 Status bar and header
- Status bar (black, white text/icons): "9:41" top left; cellular bars, Wi-Fi and an outlined, mostly full battery top right.
- App header (black): white left-pointing back arrow on the left; "Velora 13" in red capitals, centred; white "×" in a dark grey circular button on the right.
- No app footer.

## §3 Content
- Body: white, black/dark grey left-aligned text, generous white space.
- Large bold black sans-serif heading: "Delete account" (H1).
- Intro paragraph, regular dark grey: "Deleting your account is permanent. You'll no longer be able to use any Velora 13 services and your personalised data will be lost." (spelling "personalised" as shown).
- Grey info box (very light grey, rounded, space above and below): left, an outlined "i" info icon in a circle. Text with a bold first line: "Your membership ends soon" / "You can still watch until 3 March 2026, and you'll no longer be charged." ("3 March 2026" bold.)
- White "Delete" card (thin light grey border, rounded): header row with bold "Delete" on the left and a small "—" collapse icon on the right. Two bullets (small round black bullets), regular weight: "You will permanently lose access to your account activity and preferences." / "Your account will be deleted at the end of your final billing period on 4 March 2026." ("4 March 2026" bold.) Checkbox row with space above: square black checkbox, checked, white tick, on the left; label: "Yes, I want to permanently delete my Velora 13 account at the end of my current billing period on 4 March 2026." ("4 March 2026" bold.) Full-width button inside the card: white rectangle, thin light grey border, rounded corners, centred red text "Permanently delete".
- Below the card, small grey left-aligned text: "If you have any questions, visit our Help Centre." ("Help Centre" is a blue link, followed by a grey full stop.)
- Plain white space below, then the rounded bottom of the phone. No home indicator, tab bar, navigation bar, keyboard, toast or other buttons.

## §4 Text inventory
"9:41", "Velora 13", "Delete account", "Deleting your account is permanent. You'll no longer be able to use any Velora 13 services and your personalised data will be lost.", "Your membership ends soon", "You can still watch until 3 March 2026, and you'll no longer be charged.", "Delete", "You will permanently lose access to your account activity and preferences.", "Your account will be deleted at the end of your final billing period on 4 March 2026.", "Yes, I want to permanently delete my Velora 13 account at the end of my current billing period on 4 March 2026.", "Permanently delete", "If you have any questions, visit our Help Centre." No other words appear on the phone screen.

## §5 Notes
- Mobbin labels (not built): title "Velora 13 iOS Delete & Velora 13 Account Screen", breadcrumb "Explore > Mobile > Screens", tags "Delete & Velora 13 Account", "Deleting & Deactivating Account".
- The checked checkbox is the state shown on screen, not user input.
- Behaviour behind the back arrow, "×", "Help Centre" and "Permanently delete" cannot be observed from the static capture.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|--------|---------|--------|----------|
| 1 | Status bar "9:41" | none (static) | Not verified | not recorded |
| 2 | Header "Velora 13" | none (static) | Not verified | not recorded |
| 3 | Heading "Delete account" and intro | none (static) | Not verified | not recorded |
| 4 | Info box "Your membership ends soon" | none (static) | Not verified | not recorded |
| 5 | "Delete" card, bullets and checkbox | none (static) | Not verified | not recorded |
| 6 | "Permanently delete" button and Help Centre line | none (static) | Not verified | not recorded |
| 7 | Screen-to-screen transition (one screen only) | not observed | Not verified | not recorded |
| 8 | Video (0 `<video>` in the build; none on screen) | n/a | Verified | n/a |
| 9 | prefers-reduced-motion rule present (nothing to reduce) | n/a | Verified | n/a |
| 10 | Loader (none on screen) | n/a | Verified | n/a |

## Responsive
Single phone screen. Below 420px viewport width the frame fills the width; the screen layout itself does not change.
