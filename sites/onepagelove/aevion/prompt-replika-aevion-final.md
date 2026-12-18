# Lumen Craft 93 — Autonomous LiDAR inspection tech demo (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild existing pages faithfully; you do not redesign them.

## Goal
Rebuild the Lumen Craft 93 homepage (lumencraft93.example): a dark, one-page tech demo for an autonomous LiDAR drone inspection system, with a counting preloader, giant wordmark hero, six numbered sections with tabs, and a footer.

## Rules
- Copy text verbatim; do not paraphrase, change case, punctuation or numbers.
- Add nothing: no extra sections, pages, forms, popups or cookie banner.
- The preloader exists on the source: a white full-screen overlay with "Loading" and a counter 0→98.
- Replace the 3D drone model and the Solutions video with a static SVG/CSS illustration (no video element).
- Unopened tabs (Industry, Geospatial, Connection) are not filled with invented copy.

---

# Replica Specification

## §1 Identity
Lumen Craft 93 — lumencraft93.example. Title "Lumen Craft 93 — autonomous LiDAR inspection Lumen Craft 93". Non-commercial tech demo for LiDAR inspection of bridges, dams, power grids, wind turbines and solar farms. Single page plus a 404 template.
Palette (visual estimates): black #0A0A0A page, white #FFFFFF text and preloader, grey #8A8A8A secondary, dark grey #1A1A1A cards, LiDAR green accent #4ADE80, risk orange #F97316.
Type: large grotesque display for the wordmark and headings; regular sans body; monospace for bracket labels ("[ MAX RETURNS ]").

## §2 Preloader and header
Preloader: white overlay, small "Loading", big centred counter counting 0 → 48 → 78 → 84 → 98, then reveals the hero.
Header: logo "Lumen Craft 93" left; "Lidar Lumen Craft 93 Scanning"; "Tech Demo By Lumen Craft 93"; live clock "GMT 12:16 pm" (colon blinks, 2s); "menu" button right. Fixed badge "Web Honours" / "Site of the Day" on the right edge.
Menu overlay: "Gear", "Solutions", "Capabilities", "Software", "Contact", button "Get a Quote".

## §3 Hero
Giant wordmark "Lumen Craft 93" over the drone model. Headline "Autonomous LiDAR inspection systems." Subline "Precision that secures critical infrastructure." Button "Scroll Down". Subtext "Detecting cracks, deformations and structural risks before they become failures."

## §4 01 MISSION and 02 APPROACH
01 MISSION — "Infrastructure is failing silently." — "Critical assets — bridges, dams, power lines — are ageing faster than inspection teams can assess them."
02 APPROACH — "Autonomous flights, engineered for precision." — "Manual inspection is slow, expensive, and dangerous."

## §5 03 PAYLOAD — Gear
Heading "Gear". "Engineered around the SkyCorp Vantage L2 LiDAR payload." Stats: "5 returns" "[ MAX RETURNS ]"; "±2 cm" "[ DETECTION ACCURACY ]"; "450 m" "[ MAX RANGE ]".

## §6 04 SOLUTIONS
Heading "Solutions". Tabs "Energy" / "Infrastructure" / "Industry" / "Geospatial".
Energy: "Power grids, wind turbines, and solar arrays span thousands of acres." Stats "SCOPE 360°", "SCAN MODES 2", "COVERAGE 100 km²/day", "MAX ALTITUDE 500", "ACCURACY ±2 cm", "POINT RATE 240"; tags "WIND TURBINES", "SOLAR FARMS", "POWER LINES", "SUBSTATIONS"; media "Aerial LiDAR view of a solar farm spanning open terrain".
Infrastructure: "Bridges, tunnels, dams and road networks demand inspection cycles that traditional methods can no longer sustain." "Autonomous LiDAR scanning eliminates access risk and cuts survey time by up to 80%." Tags "BRIDGES", "TUNNELS", "DAMS", "ROADS"; media "Aerial LiDAR view of a dam spillway".

## §7 05 CAPABILITIES, 06 PLATFORM, footer
05 Capabilities — tabs "Scan" / "Connection" / "Compactness". Scan: "360°" "Full-hemisphere LiDAR capture at 240,000 points per second". Compactness: "42 cm" "Folds down to 42 cm and deploys in minutes".
06 PLATFORM — heading "Software" — "Our processing pipeline integrates directly with SkyCorp Mapper". Findings: "01 Structural Fault Zone" "Confidence threshold exceeded at 87%." "risk level: moderate"; "02 Sediment Drift" "risk level: low"; "03 Erosion Scarp" "Material loss tracked at 3 cm per week." "risk level: moderate". Static strip "[ Lumen Craft 93 ]" / "[ D:02 M:CIF ]".
Footer: "This website is a tech demo. Want something similar?" "Use our imagination to accelerate your brand, product or technology." "Contact Us". "Tech Stack": React framework, WebGL library, WebGL, utility CSS, headless CMS, edge hosting. "Lumen Craft 93 Services": "3D Design", "Motion Design", "Branding", "Marketing Design", "Product Design", "Creative Development". ""SkyCorp" and "Kestrel 2 Pro" are trademarks of SkyCorp Robotics Ltd." "© Lumen Craft 93 2026. All rights reserved".

## §8A Motion Table
| # | Motion | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Preloader counter 0→98 | load | not recorded | verified |
| 2 | Header clock colon blink | auto | 2s linear infinite | verified |
| 3 | Sections reveal on scroll | scroll | not recorded | verified |
| 4 | Solutions tab change | click | 150ms colours | verified |
| 5 | Solutions media crossfade | click | 300ms opacity | verified |
| 6 | Hero 3D rotation, video autoplay | auto | — | not confirmed, static |
| 7 | Marquee, typing, carousel | — | — | do not exist |
Reduced motion: skip the counter animation, no reveals, no blink.

## Responsive
Not recorded; stack stats and tabs below 820px, wordmark scales with viewport width.

## What Does Not Exist
No cookie banner, popup, form, prices, marquee, typing effect or carousel on the homepage; no loader on the 404 page.

## Build
One self-contained HTML file, inline CSS/JS, generic fonts, SVG/CSS illustrations instead of 3D and video.

## Verify
Compare section by section; log No. | Section | Reference | Replica | Fix | Priority.
