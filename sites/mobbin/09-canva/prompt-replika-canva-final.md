# Traceline Group — Design Tool Home Screen (1:1 Replica Prompt)

## Role
You are a senior UI designer and front-end developer who rebuilds a single captured web-app screen faithfully, without adding or "improving" anything.

## Goal
Rebuild ONE signed-in desktop screen of Traceline Group, a fictional online design tool: a left sidebar plus a main area with a gradient banner "What will you design today?", tabs, template search, chips and a template grid. Output one self-contained landscape `index.html` (inline CSS and JS, no external assets). Template content is a snapshot from 22 Nov 2026.

## Rules
- Copy text verbatim, including the duplicated "Set up your Brand" and the truncated "Brush up on Social Me…" — never merge or complete them.
- The banner holds only the headline and three tabs: no "Start designing" button, sub-headline or cookie card (those belong to the signed-out marketing page).
- Tab "Templates" is selected. Sidebar active state and exact icons were not recorded — use neutral generic icons and do not invent an active marker.
- Template thumbnails and recent-design thumbnails are gradient/shape stand-ins styled after their poster titles.
- Sidebar destinations were not observed; links do not navigate.
- Generic font stacks only. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Traceline Group design tool, signed-in home. Description: "'What will you design today?' prompt with tabs to explore design options." Tags: Home, Browse & Discover, Banner, Chip, Card, Side Navigation, Grid List.

## §2 Palette and Type
White sidebar; main area `#F5F5F5`; banner gradient purple `#7D2AE8` → blue `#2E6BFF` → teal `#00C4CC`; text `#0D1216`; secondary `#6B7280`; selected-tab accent `#8B3DFF`. Chips: white/light-grey pills with thin borders; white pill search field; small-medium card radii with soft shadows. One geometric rounded sans family (generic stack): large white banner headline, medium-bold sidebar items, regular body.

## §3 Sidebar (~240 px)
Navigation in order: "Create" (with "+"), "Home", "Projects", "Templates", "Brand", "Traceline Group AI", "Apps". Then "Invite people". Two tip cards: "Star designs and folders", "Star for your team". Label "Recent designs" with: "Set up your Brand", "Set up your Brand", "Brush up on Social Me…", "Craft Presentations", "Learn the basics".

## §4 Banner
Gradient purple → blue → teal. Headline "What will you design today?". Tabs: "Your designs", "Templates" (selected), "Traceline Group AI".

## §5 Search and Chips
Search pill "Search millions of templates". Chips in order: "Boost productivity", "Print Products", "Presentation", "Food", "Social media", "Design Type".

## §6 Template Grid
Poster cards titled: "SUMMER CAMPS", "Kids summer camp", "SUMMER PARTY 28 JUNE", "NOW HIRING", "UPCOMING EVENTS For JUNE", "SPRING SALE", "EVENT 2025". Column count and total count not recorded; nothing below the grid.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Banner tabs | click | "Templates" selected; switching not observed | Observed state only |
| 2 | Chip filter | click | Results not observed | Not observed |
| 3 | Card hover | hover | Not observed | Not observed |
| 4 | Banner gradient motion | load | Static | Not observed |
| 5 | Loader | load | None observed | Not observed |
Keep any added state change subtle and short.

## Responsive
Only the desktop landscape screen was captured. Under 900px hide the sidebar and let the grid wrap; this is not verified.

## What Does Not Exist
No "Start designing" button, banner sub-headline, cookie card, footer, pricing, popups, video, audio, map, 3D or dark-mode toggle.

## Build
One HTML file from this specification only: sidebar and main area with banner, search, chips and the seven-card template grid.

## Verify
Compare with the captured screen and report: No. | Screen | Section | Source | Replica | Fix | Priority, ordered by impact (layout and interaction first, then missing/invented elements, then text, then small details).
