# Lumen Craft 87 — Mobile App Screen: Couples Game Intro (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds single mobile app screens faithfully as static HTML.

## Goal
Rebuild ONE captured phone screen of the fictional couples app Lumen Craft 87: the intro sheet of the game "You or Me? / Character Traits", with goal, how-it-works timeline and a "Start game" button. Only this screen.

## Rules
- Copy text verbatim. The status bar time is "9.41" with a full stop, not a colon.
- The first "How it works" bullet is truncated with "..." in the source; keep it truncated.
- Illustration, icons and avatar are CSS shapes; no images, no video, no animation.
- No home indicator or tab bar beyond what is listed.

---

# Replica Specification

## §1 Identity
- App: Lumen Craft 87 (fictional), English, phone frame 390px with rounded corners centred on a white page.
- Palette (estimates): screen pale sage / olive cream #E4E3CF; text dark navy-indigo #23264A; cards and strip white #FFFFFF; timeline dots solid purple #5B3FA8; button pill light lavender-purple #8E7BE8 with white text; illustration dark purple #3B2470, lavender heart #C7B8F5.
- Type: rounded system sans; H1 large bold two lines.

## §2 Status bar and controls
"9.41" at left, signal/Wi-Fi/battery at right. Top-right row of three white circle buttons: bookmark, share, "X".

## §3 Title block
White pill label "Game"; H1 "You or Me?" / "Character Traits" (two lines, left-aligned); illustration at right: dark purple paint palette with a white question mark, a lavender heart and an open book.

## §4 Partner strip
White strip: "Answer this game to see Alex Smith's answers".

## §5 Goal card
White card: "Goal" / "Learn more about your partner to deepen your connection."

## §6 How it works card
White card "How it works" with a vertical timeline of purple dots:
- "So you think you know each other? Answer these 10 questions to find out..."
- "The aim is to get as many matching answers as possible"
- "Compare your answers and discuss."

## §7 Button
Full-width lavender pill "Start game" pinned near the bottom.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Status bar, title and illustration | not recorded | not recorded | Not verified (static) |
| 2 | Goal and How it works cards | not recorded | not recorded | Not verified (static) |
| 3 | "Start game" button | not recorded | not recorded | Not verified (static) |
| 4 | Video, loader | none | none | Absent |

## Responsive
Phone frame only; below 420px it fills the viewport without the bezel.

## What Does Not Exist
No tab bar, no loader, no cookie banner, no video, no gallery labels inside the screen.

## Build
One self-contained `index.html`, inline CSS only, system fonts, CSS-drawn illustration, `prefers-reduced-motion` respected.

## Verify
"9.41" uses a full stop; first bullet ends with "..."; all strings in reading order.
