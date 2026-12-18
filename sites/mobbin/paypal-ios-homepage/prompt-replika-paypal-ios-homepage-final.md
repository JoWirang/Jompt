# ChronoBox East — Mobile App Screen: Payments Home (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds single mobile app screens faithfully as static HTML.

## Goal
Rebuild ONE captured home screen of the fictional payments app ChronoBox East, on its "Payments" tab: greeting, card carousel, "Pay someone" contacts, a "Send Funds" card, the balance row with Send / Request, and the bottom tab bar. Only this screen.

## Rules
- Copy text verbatim; the only amount on screen is "$0.00".
- Contact names under "Pay someone" were unreadable: draw five grey avatar circles with no names.
- The small text on the right-hand grey card is unreadable: plain grey panel.
- No video, no images, no animation; cards are CSS gradients.

---

# Replica Specification

## §1 Identity
- App: ChronoBox East (fictional), English, phone frame 390px, rounded, centred on white.
- Palette (estimates): screen white #FFFFFF; text #001C64; muted #6C7378; brand blue card #003087→#0070E0; left card red-orange #E8542E; right card grey #C9CED6; "Send Funds" card pale lavender #E6E9FF; Send/Request pills pale yellow #FFF1B8; active tab underline #001C64.
- Type: system sans; greeting bold ~22px.

## §2 Status bar and header
"9:41" with signal/Wi-Fi/battery. Circular avatar "J" and greeting "Hey, @chronoboxeast".

## §3 Tabs
"Manage" and "Payments" — "Payments" active (underlined).

## §4 Card carousel
Partly visible red-orange card at left; centred blue card with "ChronoBox East" and the "C" monogram; partly visible grey card at right.

## §5 Pay someone
"Pay someone" with "See all" at right; a row of five grey avatar circles.

## §6 Send Funds card
Pale lavender card with a white pill button "Send Funds".

## §7 Balance
"C" monogram icon, "$0.00", "ChronoBox East balance"; two pale yellow pills "Send" and "Request".

## §8 Tab bar
"Home" (house icon), "Payments" ("$" icon), "Wallet" (wallet icon); home indicator bar below.

## §8A Motion Table
| # | Element | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Card carousel | Swipe | Not tested; static capture | not recorded | Not verified |
| 2 | Tabs, pills, tab bar | Tap | Not tested | not recorded | Not verified |
| 3 | Entrance animation | Load | None (static) | none | Absent |
| 4 | Loader, pop-up, video | Load | None | none | Absent |

## Responsive
Phone frame only; below 420px it fills the viewport; the carousel scrolls horizontally.

## What Does Not Exist
No transactions list, no other amounts, no notifications, no cookie banner, no gallery labels inside the screen.

## Build
One self-contained `index.html`, inline CSS, system fonts, CSS-drawn cards and icons, `prefers-reduced-motion` respected.

## Verify
Greeting, tabs, carousel (3 cards, middle centred), five unnamed avatars, "$0.00", Send/Request, 3-item tab bar, home indicator.
