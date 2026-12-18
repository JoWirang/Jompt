# Signal Press Systems — Grid Course Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds strict black-and-white editorial pages: giant grotesque wordmarks, indexed lists and interactive grid demonstrations.

## Goal
Build a 1:1 replica of "Grids — Signal Press Systems Season 03", a fictional one-page course announcement. One `index.html`. English copy verbatim.

## Rules
- Keep the spelling "Phychology", the numbers "22:46", "600,000", "~30:00" and the trailing "…" on lecture titles.
- No price anywhere, no mentor bio, no FAQ.
- All lecture rows are visible at once (no accordion). The grid demo is truly interactive.
- Black and white only. The block pattern is built with CSS; any photograph is a labelled image placeholder.
- All calls to action go to https://signalpresssystems.example. Generic fonts; no external requests.

---

# Replica Specification

## §1 Identity
https://signalpresssystems.example. SOTD 2 Nov 2026, 7.63/10; DEV 7.64/10. "Grids is an interactive project exploring grids, composition, and key design principles through visual experiments."

## §2 Header and intro
Header left: "Studio Lesson Series® × Signal Press Systems". On load a fullscreen black-and-white pixel grid shrinks to a strip about 170px high. A narrow pixel strip stays fixed on the left edge.

## §3 Hero
"Grids — Signal Press Systems Season 03. 17 lectures. 4+ hours on grids and composition." / "Scroll to Explore" / giant "GRIDS S03" pinned and overlapping the list / vertical lettering "GRIDS".

## §4 Lecture index (number, title, duration; each row has a play button)
00 Trailer: About Grids, Season and Contents… 01:59 · 01 Introduction: About Grids, Season and Contents… 03:35 · 02 Composition pt. 1: Basics of Composition, Form, Format… 09:50 · 03 Composition pt. 2: Balance, Hierarchy, Consistency… 14:52 · 04 Composition pt. 3: Types of Composition, Rhythm, Contrast… 13:01 · 05 Gestalt Principles: Enclosure, Connection, Proximity, Closure… 12:17 · 06 Leading Lines: Phychology of Grid, Theory of Lines… 22:46 · 07 Visual Tension: Theory of Visual Tension with Examples… 08:12 · 08 Grid: What Grids Are, How They Work, Layouts… 10:19 · 09 Types of Grids: Column, Modular and Other Grid Systems… 22:16 · 10 Trends and Inspiration: Grid Systems Masters, Trends and Evolution… 05:49 · 11 Books and Sources: Essential Books and Useful Tools for Grids… 05:11 · 12 Grid Mistakes: Common Grid Mistakes and How to Avoid… 07:15 · 13 Secret Techniques: Our Secret Sauce for Better Design… 26:08 · 14 Works Deconstruction: Project Breakdowns, Grids & Composition… 34:51 · 15 Working on Project pt.1: Behind the Scenes of This Project… 31:02 · 16 Working on Project pt.2: Behind the Scenes of This Project… 34:03 · 17 Homework Assignment: Grid & Composition Assignments… 02:08 · 18 Working on Project pt.3: Behind the Scenes of This Project (Coming…) ~30:00

## §5 Pinned grid demo (after the list)
Steps "Set Up Columns", "Choose Gutter", "Add Margin", advancing with scroll; readout "4-COLUMN GRID / 10 PX GUTTER / 20 PX MARGIN" by default; three controls change columns, gutter and margin. Statement (cut off): "GRIDS ARE JUST TOOLS — POWERFUL …but these tools are…". A tiled black-and-white face photo placeholder where a white blob with fine grid lines follows the cursor.

## §6 About Project
"Grids began as the Signal Press Systems project in 2021 and has since been visited by more than 600,000 designers. It later became part of Studio Lesson Series, with Season 03 focused on grids, composition, visual tension, and other key design principles. This website celebrates the release of Season 03 through an experimental and interactive experience, continuing the original Grids idea: visually showing how grids work and sharing Signal Press Systems experience."

## §7 Offers
01 "Grids S03: 17 lectures and 4+ hours of content about grids." — "More About Season"
02 "All Season Pass: Three Signal Press Systems Seasons at a better price." — "Enroll Now"
03 "Free Education: A community for sharing design experience." — "Learn for Free"
04 "Creative Web Design Practice: 10 weeks, personalized feedback and live sessions." — "Enroll Now"

## §8 Footer
"Idea: Olena Orlenko" / "Design: Vadim Orlenko" / "Typography: OTF Signal Press Systems NG by Signal Press Systems" / "All rights reserved. ©2026 Signal Press Systems"; links "Instagram" and "signalpresssystems.example".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Pixel grid shrinks to a strip | load | verified |
| 2 | Wordmark pinned, list scrolls past | scroll | verified |
| 3 | Demo steps advance | scroll | verified |
| 4 | White blob follows the cursor | hover | verified |
| 5 | Row hover, control clicks | hover, input | unverified (built simply) |

Nothing moves continuously. With `prefers-reduced-motion` the strip starts small.

## Responsive
Not verified. Under 760px stack the offers and hide the vertical lettering.

## What Does Not Exist
Prices, forms, popups, cookie banner, newsletter, login, pagination, search, video player, audio, map, language or theme toggle, back-to-top.

## Build
One `index.html`, CSS grid patterns, sticky wordmark and demo, range inputs.

## Verify
- 19 rows with exact durations; demo defaults 4 / 10 / 20.
- No external requests.
