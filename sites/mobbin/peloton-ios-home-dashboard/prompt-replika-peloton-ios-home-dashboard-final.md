# Chartline — Mobile App Screen: Home Dashboard (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds single mobile app screens faithfully as static HTML.

## Goal
Rebuild ONE captured home dashboard of the fictional connected-fitness app Chartline: search row, welcome with weekly streak, 7/30/90-day stats, category chips, a "Live and Upcoming" class card, a floating action button and the bottom tab bar. Only this screen.

## Rules
- Copy text and numbers verbatim ("1 ▲ 1", "2 ▲ 2", "16m ▲ 100%", "104 ▲ 10…", "2:00 PM", "30 min", "27:05 elapsed"). The calories delta and the third chip "Cy…" are cut off in the source; keep them cut.
- Avatars and instructor photo are copyrighted: CSS gradient circles.
- No video, no loader, no animation (static capture).

---

# Replica Specification

## §1 Identity
- App: Chartline (fictional), English, phone frame 390px, rounded, centred on white.
- Palette (estimates): screen white #FFFFFF; text #181A1D; muted #6E7480; brand red #DF1C2F; streak check blue #2D6CDF; filled streak grey #D5D8DD; card surface #F4F5F7; up-arrow green #1E9E5A.
- Type: system sans; uppercase bold for class meta and button.

## §2 Status bar and search row
"9:41" with signal/Wi-Fi/battery. Search field "Search" plus three unlabeled icons: bookmark, play-in-frame, calendar.

## §3 Welcome and streak
Round avatar, "Welcome back, JudySmithh", "You have a 1 week streak going." Week circles "M T W T F S S": first three filled grey, the fourth (Thursday) blue with a white check, the last three empty outlines.

## §4 Period tabs and stats
Tabs "7 Day" (selected, red underline), "30 Day", "90 Day". Stats row: "Active days" "1 ▲ 1"; "Workouts" "2 ▲ 2"; "Time" "16m ▲ 100%"; "Calories" "104 ▲ 10…".

## §5 Chips
Horizontal chips: "Strength", "Meditation", "Cy…" (cut off).

## §6 Live and Upcoming
Section heading "Live and Upcoming". Class card: "2:00 PM", "ENCORE", "30 min Low Impact Ride", "KAI MERROW · CYCLING", red button "JOIN CLASS", red "27:05 elapsed"; instructor avatar at right.

## §7 FAB and tab bar
Red circular floating button with a white running-figure icon, bottom right above the tab bar. Tab bar: "Home" (red, active), "Feed", "Workouts", "Challenges", "Profile"; black home indicator below.

## §8A Motion Table
| # | Element | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Period tabs | Tap | Not tested | not recorded | Not verified |
| 2 | Chips carousel | Swipe | Not tested; static | not recorded | Not verified |
| 3 | "27:05 elapsed" timer | Time | Not observed ticking | not recorded | Not verified |
| 4 | Loader, pop-up, video | Load | None | none | Absent |

## Responsive
Phone frame only; below 420px it fills the viewport; chips scroll horizontally.

## What Does Not Exist
No prices or money, no workout feed, no video, no cookie banner, no gallery labels inside the screen.

## Build
One self-contained `index.html`, inline CSS, system fonts, CSS-drawn icons and avatars, `prefers-reduced-motion` respected.

## Verify
Streak pattern exact (3 grey, 1 blue check, 3 empty); four stats exact; cut-offs kept; Home active in red.
