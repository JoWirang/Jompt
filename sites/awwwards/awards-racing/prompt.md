# Traceline House — Browser Drift-Racer Hub (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds game hubs: HUD pills, leaderboards, card overlays over a blurred scene and bold rounded uppercase type.

## Goal
Build a 1:1 replica of the hub of "Traceline House", a fictional browser drift-racing game set in the design world. One `index.html` with the hub, its overlay cards, an About page and a Racer Editing page. English copy verbatim.

## Rules
- No race, tuning or results screen was observed: "PLAY" only says so. Do not invent gameplay.
- Keep the copy exact, including "SURE.", the leaderboard numbers and the date "(06.11)".
- Do not submit any form.
- All 3D scenes, monsters, cars and merch photos are labelled image placeholders, not drawings.
- Fix contrast (never white on white). Described colours, heavy generic sans; no external requests.

---

# Replica Specification

## §1 Entry
Black loading screen "Traceline House" → hero placeholder → "HEALTH WARNING" overlay ("Some people may have seizures triggered by flashing lights or patterns...", "DISCLAIMER"), "Sound?" "OFF"/"ON" (OFF default) and "SKIP".

## §2 Hub (one fixed screen)
Night scene placeholder. Laurels "FOTM", "SOTM", "SOTD", "SOTD"; logo top-left; pills "89 ONLINE" and "23 743 TOTAL RACERS"; menu "Howto", "PLAY", "Join Club", "About", "Merch", "Legal" (hover turns lime outline); player card "CRAFTER-326 / JUNIOR DESIGNER · LVL 1"; car card "BLAZE GREEN"; "BUILD DETAILS"; banners "Follow on X" and "Watch on YouTube"; "BEST DRIVERS (06.11)": TINKERER-208 / TEAM 404 / 1 511 · SOMEBODY-690 / TEAM NAN / 1 424 · UNDERDOG-858 / TEAM SEGFAULT / 1 368 · NEWCOMER-920 / TEAM BÉZIER / 1 304 · JUNIOR-314 / TEAM OFF-BY-ONE / 1 288; "SCORES & CHEATERS"; "Questions, suggestions, feedback, or spam" hello@tracelinehouse.example; hint bar "Settings", arrows, "Q", "E", jump, space, "R", sound, FPS.

## §3 Overlay cards
- Howto: three cards "STORY PIECES", "SHOOTING", "GOLDEN LOOT" with Previous/Next (disabled at the ends):
  "Collect nominations. Completing a story adds it to your Total Score as a bonus. Every venue has a number of nominations and awards, increasing your Score Multiplier. Every venue also has a unique design, and each one is more challenging than the last." / "Every 10 Likes earn you 3 Rockets. You can fire them instantly at close range, or hold the fire button to lock onto enemies. Once a target is locked, let the rocket do the rest. Take down a Boss to get a special Fat pickup. Just keep in mind — bosses are much tougher than regular enemies." / "Regular Likes are the easiest loot to grab, but the real jackpot is Golden Likes and Trophies. Golden Likes are easy enough to spot. Trophies, however, take a little more work — look for them inside defeated Bosses or at the end of Checkpoint Roads … if you can actually make it to the end, haha. Reaching the end of a Checkpoint Road can also reward you with Health and Armor upgrades."
- Join Club: "JOIN THE CLUB, CRAFTER-326" — "If you'd like to hear about future projects, leave your contact below. We'll only reach out when there's something new worth sharing." — "Email"/"X", "you@tracelinehouse.example", "JOIN".
- Merch: "WANT SOME MERCH?" — "If you'd like something featuring our designs — or even your own character from the Share screen — drop us an email at hello@tracelinehouse.example. We'll see what we can make for you." — slides "DUEL RACING 2026", "DUEL DESIGN GRAND PRIX", "version_final_V21", "sudo rm -rf / # clear cache".
- Legal: bottom sheet "Any names or resemblances you spot in Traceline House are purely coincidental, and the only data kept is what's needed to run the leaderboard and anti-cheat - a random player ID, an optional nickname, and your race results. Read the Legal Notice for details." "SURE."; full card "LEGAL NOTICE / PRIVACY POLICY / Last updated: 2026-09-10" with 11 numbered sections and "Trademarks & Parody Names".
- Scores & Cheaters: "EVALUATION SYSTEM" (factors weighted 40%, 30%, 20%, 10%) and "CHEATERS", ending "You can fake a score. It's harder to fake a history."
- Build Details: "EARLY ACCESS" and "PATCH NOTES" from 0.8.4 down to 0.5.0.
- Settings popover: "MOOD / CAMERA" (Auto/Day/Night; Auto/Side/Follow), "ECO QUALITY" "Standard shadows with simplified glow. Stable performance", slider, "Limit FPS" 60/30/MAX, "WebGL2"/"WebGPU".

## §4 Pages
About (white, grey bold centred text, yellow headings, "BACK", "PAUSE", "1X"): "ABOUT PROJECT", "WORLD / SPEED", "PHYSICS", "STAGES", "SOFT BODY", "ACCESSIBILITY", "TEAM", "TOOLS", "SOUNDTRACK", "STUFF WE DIDN'T MAKE". Team, tool and track values were never visible on screen: label them as page-data only.
Racer Editing: "RACER EDITING", tabs "SKIN / H&H / EXTRA / MOOD / MAGIC", rings "HUNTER 40 DESIGN", "SEEKER 35 USABILITY", "RIDER 80 CREATIVITY", "RACER 55 CONTENT", character placeholder, "SAVE".

## §8A Motion Table
All timing was unrecorded.
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Diagonal colour bars wipe between pages | navigation | verified |
| 2 | Intro sequence | first load | verified |
| 3 | About paragraphs darken into view | scroll | verified |
| 4 | Cards fade and scale over a blur | click | verified |
| 5 | Online count changes | time | verified |

With `prefers-reduced-motion`: no wipe or scaling.

## Responsive
Only a wide desktop was observed. On narrow screens stack the HUD, hide the hint bar and keep cards scrollable.

## What Does Not Exist
Navigation bar, hero section, footer, race screens, real submissions.

## Build
One `index.html`, one dialog layer for all cards, hash pages.

## Verify
- Every card opens and closes (button or Escape).
- No external requests.
