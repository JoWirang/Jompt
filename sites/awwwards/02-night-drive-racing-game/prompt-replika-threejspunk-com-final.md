# VoxelForge — Playable Night Driving Game (1:1 Replica Prompt)

## Role
You are a senior front-end developer and creative technologist who builds browser games: canvas rendering, HUDs and keyboard control with a rain-soaked neon look.

## Goal
Build a 1:1 replica of the screens of VoxelForge's one-page driving game "Voxel-Punk": loading screen, title screen and a driving view with HUD. One `index.html`. English copy verbatim.

## Rules
- Copy text and casing exactly. Keep "35", "60FPS", "SEASON 1", "50+ missions" and the order "1ST", "24TH", "7TH".
- The loader is a thin ring with a large segmented numeral and a status line — never a progress bar.
- "CONTINUE" is disabled while loading.
- The title screen is seen through a circular rain-on-glass lens — not a normal hero.
- One page, no navigation menu, footer or page scroll. Control list bottom-left, radio bottom-centre, standings and MAP bottom-right.
- Do not invent radio station names or credit links. Rain and road markings are live canvas effects; the city skyline and the car are labelled image placeholders.
- Do not name or load fonts; use generic stacks. No audio or video elements, no external requests.

---

# Replica Specification

## §1 Identity
VoxelForge — https://voxelforge.example — free browser driving game. Site of the Day 21 Nov 2026, 7.29/10; Developer Award 7.69/10. By Marlo Vessani (with Ketta). Description (verbatim): "Rain Run is a free-to-play racing game built with Three.js and WebGPU, featuring 50+ missions, garage customization, and a unique map view, all packed into a fast, lightweight experience."

## §2 Palette and type
Published: #B555C6 neon purple, #3F46DC electric blue. Black ground; neon magenta, purple, green and cyan city lights; a red car with pink light trails; white text. Wide-spaced uppercase technical sans, medium weight; blocky pixel numerals for the loading percent and wordmark.

## §3 Loading screen
Black. Thin circular progress ring, large "35". Percent goes 35 → 70. Status lines in order: "STREAMING MESHES" → "WIRING WORLD" → "COMPILING SHADERS". "CONTINUE" disabled.

## §4 Title screen
A circular lens in the centre slowly grows into a blurred, rain-streaked neon city. Centre: "VOXEL-PUNK — A rain-soaked city under neon." / "Chase every light. Own the night." / "Press ENTER to start". Corner marks "MARLO VESSANI" and "TURBO RAIN / 60FPS / SEASON 1". "CONTINUE" and "MAP" buttons.

## §5 Controls list (bottom-left)
"WASD DRIVE", "ARROWS STEER", "SPACE HAND BRAKE", "SHIFT NITRO", "R RESET", "ESC PAUSE", "M MAP", "L LIGHTS", "1/2/3/4 CHASE CAM", "C CAMERA MODE", "F FLIP CAR".

## §6 Radio (bottom-centre)
"NEON·FM", station "NEON NIGHTS", play/pause and volume. The game has 5 stations and a custom radio URL option; the other station names were not recorded.

## §7 Standings (bottom-right)
"RACE STANDINGS" with "1ST", "24TH", "7TH".

## §8 Driving view
HUD with live speed, gear, timer and minimap, driven by keyboard input over a canvas night road with neon buildings and a red car with pink trails. Exact HUD labels were not recorded. Full game logic, missions and garage are not replicated.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Loader ring, percent and status lines | load | verified |
| 2 | Lens grows into the rainy neon city | load | verified |
| 3 | 3D driving, drift, nitro, camera modes | keyboard | unverified (stand-in) |
| 4 | Live speed, gear, timer, minimap | auto | unverified (stand-in) |
| 5 | Map view from MAP / M | click, key | unverified (stand-in) |
| 6 | Hidden DOM menu ("DRIVE", "TOGGLE SOUND", "SETTINGS", "CREDITS", quality "LOW"–"ULTRA", "NIGHT CITY LAYOUT", "CHROMEHOLD") | — | never visible (not built) |

With `prefers-reduced-motion`: lens is already full size, rain is still, loader is short.

## Responsive
Only desktop was observed. On narrow screens hide the control list and standings behind the centre content, let ENTER be a tappable button, and never overflow horizontally.

## What Does Not Exist
Navigation, sub-pages, header, footer, long sections, forms, popups, cookie banner, newsletter, login, cart, prices, pagination, search, chat, back-to-top, language or theme toggle.

## Build
One self-contained `index.html`: a state machine (loading → title → driving), one canvas for rain, road and the placeholder boxes, DOM overlays for HUD and panels.

## Verify
- "CONTINUE" is disabled until loading ends, then Enter or CONTINUE starts driving.
- W accelerates, arrows steer, Shift boosts, Escape pauses, M opens the map.
- No external requests, no audio or video tags.
