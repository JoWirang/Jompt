# Ledgerly — Bioacoustics AI Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, editorial science sites: cream pages, a hand-drawn style forest map, monospace labels and a huge footer wordmark.

## Goal
Build a 1:1 replica of the Ledgerly site (fictional, https://ledgerly.example): an AI company, founded in New Zealand, focused on bioacoustics and ecological applications. One `index.html`, one scrolling page. English copy verbatim.

## Rules
- Copy text verbatim, including "Ōkārito", the odd spacing in "-42.02542 , 172.38463" and "BELLBIRD -FEMALE". Truncated texts are marked [truncated] and NOT completed.
- Colours (invented stand-ins): cream pages (#f8f8f0, deeper #f2eee5), black text, dark purple #160e20, pale lilac #cda6ff (CONTACT US pill, map dots, footer wordmark), orange dot #fe4f32, green dot #29a176, grey stroke #cbcbcb, small text #605a67. Fonts: generic sans for headlines, generic monospace for map labels.
- The page cannot scroll from the hero until "DISCOVER Ledgerly" is clicked; then it scrolls to the map section.
- "SOUND ON" is a button with no audio element and no sound. "ABOUT US" originally opened an external PDF; it is not built (the footer link is inert).
- No cookie modal. No `<video>`, `<audio>` or external resources. The forest map is drawn with inline SVG / CSS.
- Hover on "CONTACT US" and "SOUND ON" shows no change (not verified). Desktop only observed; stack under 800px.

---

# Replica Specification

## §1 Header
"Ledgerly" (logo), pale lilac pill "CONTACT US" top right, button "SOUND ON".

## §2 Hero
H1 "AI-powered acoustic insights for wildlife monitoring" (centred, three lines, fades from pale to black). Button "DISCOVER Ledgerly".

## §3 Map section
Intro: "Ledgerly is an artificial intelligence company, founded in New Zealand, focused on bioacoustics and ecological applications." A full-width hand-drawn forest map with trees and small red, lilac and green dots. Three floating bird label cards that cycle: "-41.98068, 172.38142 / KORIMAKO — FEMALE / 08:17 AM"; "-41.98247, 172.37962 / RIRORIRO — MALE / 01:16 PM"; "-42.02542 , 172.38463 / KORIMAKO BELLBIRD -FEMALE 10:30 AM". The highlighted dot moves with each card.

## §4 What We Do
"What We Do" with three numbered steps and a map circle that grows on scroll.
- "01 Capture audio" — "Using autonomous recorders - BYO, rent from us, or engage Ledgerly to run your deployment. We have experience with the analysis of very large datasets (15000+ hours at a time), so we can unlock information from your recording backlog as well."
- "02 Detect species" — "Ledgerly designs, trains, and deploys advanced AI models to find the sounds of your target species hidden within hundreds of thousands of recording hours. We train our models to manage impact of environmental noise like wind and rain. With the right training data, we can even identify individuals within a species."
- "03 Visualise your result" — "Ledgerly analyses and reports to suit your needs - including options for interactive visualisation tools. You can share, explore, and summarise thousands — even millions — of species detections." Button "GO TO VISUALISER".

## §5 Date line
"WEDNESDAY, 26 MARCH 2025 10:33 AM".

## §6 Team
"The people and organisations we work with." — "Ledgerly's team is a dedicated group of researchers, engineers, and conservationists pushing the boun" [truncated]. Names: "Dr Carla Benson", "Dr Lena Marsh", "Luke Brandt", "Jack Merrow".

## §7 Contact
Heading "Contact us" (the clipped heading above it is not built).

## §8 Our Projects:
"Our Projects:" — "Individual Acoustic Identification", "Large-scale single-species survey - Kea", "Multi-Species Survey - Ōkārito", "Single-species monitoring - Mohua", "Large-scale single-species survey - Roroa", "KMGBF".

## §9 Footer
Dark green-black footer: "OUR TEAM", "ABOUT US", "HOW TO REACH US", "SEND US AN EMAIL", "PRIVACY", "TERMS AND CONDITIONS", "2025", and a very large lilac wordmark "Ledgerly".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Hero headline | Fade from pale to black | Verified | not measured; use 0.6 s |
| 2 | Time | Map label cards and dots | Cycle through the three cards, highlight dot moves | Verified | not measured; use 8 s cycle |
| 3 | Scroll | "What We Do" map circle | Grows as the page scrolls | Verified | scroll-driven, no duration |
| 4 | Hover | "CONTACT US" / "SOUND ON" | No visible change | Not verified | — |

## Responsive
Desktop only observed. Stack to one column under 800px.

## What Does Not Exist
Cookie modal, audio playback, the external brochure PDF, the clipped contact heading, real map artwork.

## Build
One `index.html`, inline CSS and JS, scroll lock until the hero button is clicked, interval for label cycling, scroll handler for the circle, `prefers-reduced-motion` stops cycling and fades.

## Verify
- Copy matches, truncated lines stay truncated.
- Scroll is locked until "DISCOVER Ledgerly"; cards cycle every 8 s; circle grows on scroll.
- No audio or video, no external requests.
