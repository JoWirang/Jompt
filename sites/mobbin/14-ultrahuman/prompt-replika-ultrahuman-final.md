# SignalBoard Two — Mobile health-tracking dashboard screen (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer (visual hierarchy, design systems, accessibility). You rebuild one mobile app screen of SignalBoard Two exactly 1:1: layout, copy, colours, components and behaviour, without adding, changing or "improving" anything.

## Goal
Rebuild the SignalBoard Two home dashboard screen (smart-ring health app, captured in the ScreenVault gallery, observed 22 Nov 2026) as one self-contained portrait HTML page at phone width, without a phone frame, dark mode only. This is an app screen, not a website.

## Rules
- Copy text verbatim, keep uppercase labels uppercase. The cycle sub-line stays truncated: "Brain chemistry shifts, leading to a boost in…".
- Do not change numbers: "9:41", "SUN 6 JUL", "Cycle Day 7", "500 steps", "2 weeks".
- Add nothing: no sleep score, duration or cycle chart (the gallery description mentions them but the screen shows "No data"); no extra cards, popups or badges.
- Do not invent an active tab marker or extra status-bar icons.
- Keep status words centred, white and bold; explanations small and dim.
- When unsure, pick the version closest to the capture and do not invent.

---
# Replica Specification

## §1 Identity
SignalBoard Two — mobile health dashboard. Gallery description: "Dashboard displaying a sleep score of 83, sleep duration, and sleep cycles." (the captured state shows empty/locked cards instead). English; dark mode only; static content; no video, audio, maps or 3D.

## §2 Palette and Type
Background black #000000–#0A0A0A; cards dark grey #1A1A1A with thin outline #2E2E2E; primary text white; body text dim grey #8A8A8A; pale green #A8D5A2 only for "Follicular Phase"; small ring chart red #E5484D and green #4CAF7D; "+" button pale grey #C8C8C8; tab bar #0A0A0A. Clean sans-serif; small uppercase grey labels; status words white bold centred; medium rounded cards; round "+" button; no shadows.

## §3 Status Bar, Header and Date Row
"9:41" left. Header "SignalBoard Two" centred, small caps, grey. Date row: "SUN 6 JUL" (dim) left; "TODAY" (white bold) + chevron centre; target-like icon right.

## §4 Cycle Card
"Follicular Phase · Cycle Day 7" ("Follicular Phase" pale green). Sub-line truncated at the right edge: "Brain chemistry shifts, leading to a boost in…". Chevron right. Small red/green ring chart.

## §5 MOVEMENT Card
Label "MOVEMENT"; status "Locked"; text "Your movement index will be unlocked after one hour of waking up or minimum 500 steps."; running-person icon.

## §6 SLEEP and SLEEP DEBT Cards
"SLEEP": status "No data"; text "Not enough data to calculate index". "SLEEP DEBT": status "No data"; text "No sleep data available to compute debt for today."

## §7 SIGNAL AGE Card and CYCLE TRACKING Row
"SIGNAL AGE": status "Calibrating"; text "Signal Age is calibrating — needs a minimum of 2 weeks of Ring data to unlock."; hourglass icon. Row "CYCLE TRACKING" with a pale grey round "+" button.

## §8 Bottom Tab Bar
Five items, left to right: "RING", "METABOLISM", "HOME" (house icon, centre), "ZONES", "PROFILE". No active marker.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Ring chart fill | load | Static ring | Not observed |
| 2 | Date switch ("TODAY" chevron) | tap | Static | Not verified |
| 3 | Card expand (cycle chevron) | tap | Static | Not verified |
| 4 | "+" cycle tracking | tap | Behaviour unknown | Not verified |
| 5 | Tab switching | tap | Static, active tab unknown | Not verified |
| 6 | Hover | hover | Not applicable on touch | Not observed |
Source was a single static capture: build no animation from this table.

## Responsive
Observed only as one mobile portrait screen. Build phone width only; no tablet or desktop layout.

## What Does Not Exist
No web header, sidebar or footer; no light mode; no sleep score, duration or charts; no forms, purchase flow or prices; no popups, modals or cookie banners; no video, audio or maps; no loader.

## Build
One self-contained HTML file (inline CSS and JS), portrait phone width, black background, stacked cards, fixed dark tab bar. Icons as inline SVG or CSS shapes. System fonts only, no external requests.

## Verify
Compare replica and capture side by side. Report: No. | Screen | Section | Original | Replica | Fix needed | Priority (Critical/High/Medium/Low). Order by damage: architecture, typography and interaction model; missing or invented elements; paraphrased text or changed numbers; small spacing and colour details.
