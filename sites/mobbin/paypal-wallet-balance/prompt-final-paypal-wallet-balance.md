# Crestline Treasury Digital — Mobile App Screen: Wallet Home (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds single mobile app screens faithfully as static HTML.

## Goal
Rebuild ONE captured home screen of the fictional payments app Crestline Treasury Digital: balance carousel with a tax-filing banner, recent activity, featured offers, "Stores with Pay Later" and the bottom tab bar. Only this screen. There is no H1.

## Rules
- Copy text verbatim, including the cut-off fragments of the peeking cards ("C", "$1.0", "$0.00 tot", "2", "F").
- The three store cards show only their tops, with no text.
- No home indicator (absent). No video, no images, no animation.

---

# Replica Specification

## §1 Identity
- App: Crestline Treasury Digital (fictional), English, phone frame 390px, rounded, centred on white.
- Palette (estimates): screen very pale blue-grey #F1F4F9; cards white #FFFFFF; text #001C64; muted #6C7378; banner and offer card blue #0070E0 / #003087; links #0070E0.
- Type: system sans; h2 section headings bold ~20px.

## §2 Status bar and top row
"9:41" with signal/Wi-Fi/battery. Hamburger at left; bell and avatar at right.

## §3 Balance carousel
White card: "Crestline Treasury Digital" / "$1.00"; inside it a blue banner "Unlock free tax filing" / "Get a Crestline Treasury Digital Debit CardNet® and file for free. Terms apply." with ">". A second card peeks at right, cut off: "C" / "$1.0" / "$0.00 tot".

## §4 Recent activity
"Recent activity" with count "4" and three overlapping round icons.

## §5 Featured offers
h2 "Featured offers" / "See all >". Blue card: badge "B+" / "Basketly+" / "40% back for 6 months" / "on your subscription" / "Save". Second card cut off: "2" / "F". Fine print: "Terms & exclusions may apply. Check offers for details."

## §6 Stores with Pay Later
h2 "Stores with Pay Later" / "See all >"; three white store cards, tops only, no text.

## §7 Tab bar
"Home" (active), "Accounts", "Send/Request", "Activity", "Offers".

## §8A Motion Table
| # | Element | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Balance and offer carousels | Swipe | Not tested; static capture | not recorded | Not verified |
| 2 | Banner, "See all", tabs | Tap | Not tested | not recorded | Not verified |
| 3 | Entrance animation | Load | None (static) | none | Absent |
| 4 | Loader, video | Load | None | none | Absent |

## Responsive
Phone frame only; below 420px it fills the viewport; carousels scroll horizontally.

## What Does Not Exist
No H1, no home indicator, no transaction list, no cookie banner.

## Build
One self-contained `index.html`, inline CSS, system fonts, CSS-drawn icons, `prefers-reduced-motion` respected.

## Verify
"$1.00" main balance; cut-off fragments exact; offer copy exact; five tabs with Home active.
