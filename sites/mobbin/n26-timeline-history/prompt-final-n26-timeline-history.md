# Bramble Labs 486 — iOS Home transaction timeline screen (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single captured mobile app screen faithfully from a written specification, adding nothing that was not observed.

## Goal
Build one self-contained `index.html` showing the Bramble Labs 486 iOS "Home" screen with balance and dated transaction history (Mobbin tags "Home", "Stacked List"; category "Timeline & History") inside a rounded iPhone-style frame (about 390px wide) centred on a white page. UI text is English and copied verbatim.

## Rules
- Build only this screen; no full app, public homepage or Mobbin gallery chrome.
- Copy every string and amount verbatim. The balance is exactly "4,07 €" (comma decimal, euro sign after the number).
- Colours in words: white background; light grey group headings; black merchant names with red circular icons for "Pulse Gym" and "Mio"; green "SwiftSend" amounts on a pale green pill; teal active tab; pale green avatar. Generic system sans-serif stack.
- No images, video, audio, iframes or external resources; draw icons and avatar with CSS or inline SVG.
- Home indicator is built (verified present after scrolling).
- Links and buttons with no destination are marked `data-dead` and do nothing.
- All motion is unobserved; build static and include a `prefers-reduced-motion` rule.

---

# Replica Specification

## §1 Screen structure
Flat iOS screenshot with rounded corners on a white page; white phone background; app header, large balance, transaction groups with light grey headings, tab bar, home indicator. The screen is complete (no source crop).

## §2 Status bar
"09:41" in black, zero-padded, on the left. Right: cellular bars, Wi-Fi fan, horizontal battery pill mostly filled. No notch, no Dynamic Island.

## §3 App header
H1 "Home" on the left; on the right a search magnifier, an eye icon, a list icon, a "?" in a speech bubble with a small green dot, and a pale green avatar "J".

## §4 Balance
"4,07 €" large; small grey label "Current balance".

## §5 Transaction groups
- "YESTERDAY": "Pulse Gym" — "-€49.80" (red circular icon with white "F"); "SwiftSend" — "€50.00" (green on a pale green pill).
- "TUESDAY 23 MAY": "Pulse Gym" — "-€127.80"; "SwiftSend" — "€130.00".
- "SUNDAY 16 APRIL": "Mio" — "-€2.86" (red circular icon with white "Mio"; last row of the screen).

## §6 Tab bar and footer
"Home" (active, teal) / "Spaces" / "Explore" / "Cards"; grey home indicator below the tab bar.

## §7 Forms, prices, testimonials
No form. Amounts are account figures, not prices. No testimonials. "USD" appears 0 times.

## §8 Notes
Image alt text: "Bramble Labs 486 iOS Timeline & History Screen containing Stacked List & Thumbnail UI elements". The home indicator sat below the first viewport and appeared after scrolling.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "09:41" (static) | none | Not verified | not recorded |
| 2 | "Home" heading + header icons (static) | none | Not verified | not recorded |
| 3 | Balance "4,07 €" + "Current balance" (static) | none | Not verified | not recorded |
| 4 | "YESTERDAY" group, 2 rows (static) | none | Not verified | not recorded |
| 5 | "TUESDAY 23 MAY" group, 2 rows (static) | none | Not verified | not recorded |
| 6 | "SUNDAY 16 APRIL" group, "Mio" row (static) | none | Not verified | not recorded |
| 7 | Tab bar + home indicator (static) | none | Not verified | not recorded |
| 8 | Video (0 in build; none on screen) | — | Verified | not applicable |
| 9 | prefers-reduced-motion rule present | — | Verified | not applicable |
| 10 | Loader (none on screen) | — | Verified | not applicable |

## Responsive
Observed only as one portrait phone screen. Keep the ~390px frame centred; on narrower viewports let it fill the width.
