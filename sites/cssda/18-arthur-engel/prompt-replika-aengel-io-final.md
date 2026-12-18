# Mateo Cruz Group — Design Engineer Portfolio, Lite Version (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and creative front-end developer (portfolio sites, technical/HUD typography, motion). You rebuild the lite version of the Mateo Cruz Group portfolio (mateocruzgroup.example/lite) 1:1 from the specification below.

## Goal
One self-contained single page: a pinned full-screen hero on a dark grid with giant condensed type and HUD-style labels, an intro statement, an index list of six selected projects with "Visit" links, a LAB heading and a contact footer. The full 3D experience is not rebuilt — only the "View Full Experience" link to it. All hex values are visual estimates.

## Rules
- Copy text verbatim, including uppercase labels and the em-dash index rows.
- No header or menu exists — do not add one.
- LAB content, About content and footer details were not recorded: show headings/links only, do not invent copy.
- Projects link out ("Visit"); there are no project detail pages on this site.
- Corner radius ~0, no shadows; one tiny red status dot is the only accent.
- Preview images are stand-ins (monochrome leaf photo, pale wireframe arch) drawn with CSS/SVG.

---

# Replica Specification

## §1 Identity
Mateo Cruz Group — mateocruzgroup.example — portfolio of a design engineer. Gallery award: Website of the Day, 4 Nov 2026; final score 8.48 (UI 8.42, UX 8.46, innovation 8.55, 14 votes). Category: Portfolio. Tags: Animated, Fullscreen, Scroll. Gallery "About": "Fully immersive WebGPU experience with scroll-driven navigation, and a lite version for mobile devices."

## §2 Palette and Type
Black ~#000000–#0A0A0A with a faint dark grid (~#1A1A1A–#222222); white text; secondary labels light grey ~#9A9A9A–#BBBBBB; tiny red status dot ~#E02020; monochrome preview cards (~#CCCCCC–#E8E8E8). Display: huge heavy condensed grotesque (all caps). Labels: small uppercase letterspaced mono. Project titles: serif.

## §3 Hero (pinned, full screen)
- Top-left "000 — PORTFOLIO"; red status dot.
- Giant "Mateo Cruz Group"; beneath it "DESIGN ENGINEER"; loading line "FETCHING ASSETS".
- Barcode-like strip "mateocruzgroup.example"; bottom-left "MADE IN EARTH"; bottom-right big counter "0".
- Two small monochrome preview cards bottom-right: ".GLB / PLANTS" (black-and-white banana leaf), "ARCH // VARIANT 01" (pale wireframe arch).
- Link "View Full Experience" (full experience not built).
- The full experience shows a "Loading" / "TRANSCODING TEXTURES" bar and a counter "033 PORTFOLIO" → "100" → "Ready"; the lite build may echo this counter once on load.

## §4 Intro
"I render the noise into something you can feel. Crafting interactive worlds where design, code and motion breathe as one."
"Turning complex ideas into living, breathing digital worlds."

## §5 Selected Projects (index list)
Row pattern: NAME (serif) — NAME — WEBGL — YEAR, each with "Visit".
1. VERITY.AI — VERITY.AI — WEBGL — 2026
2. MESHMART — MESHMART — WEBGL — 2026
3. N3T.ONE — N3T.ONE — WEBGL — 2024
4. VERDANT — VERDANT — WEBGL — 2024
5. SOLARI — SOLARI — WEBGL — 2023
6. FLOW OF WORTH — FLOW OF WORTH — WEBGL — 2026
In the full experience the project viewer reads "01 / 06 VERITY.AI", "DISCOVER PROJECT ↘", "NEXT PROJECT".

## §6 LAB and Footer
"LAB" heading (content unrecorded). Footer links: "About", "Contact", "Legal notice".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Loading counter | load | 033 → 100 → Ready (full experience) | Verified |
| 2 | Hero at rest | idle | Static grid and type | Verified |
| 3 | Pinned hero | scroll | Hero stays pinned while content slides over | Lite claim, unverified |
| 4 | Project row hover | hover | Not observed — subtle underline at most | Unobserved |
| 5 | Ambient 3D, camera flight, portal | scroll | Full experience only — not rebuilt | Out of scope |

## Responsive
The lite version targets mobile: stack the hero labels, keep the giant type with clamp(), list rows wrap meta under the title.

## What Does Not Exist
No header/menu, no project detail pages, no forms, no cookie banner, no video, audio, map or 3D in the lite version, no language or theme toggle.

## Build
Single `index.html`, inline CSS/JS, generic font stacks, CSS grid background, SVG wireframe arch, `prefers-reduced-motion` skips the counter animation.

## Verify
Strings present: "000 — PORTFOLIO", "Mateo Cruz Group", "DESIGN ENGINEER", "FETCHING ASSETS", "MADE IN EARTH", ".GLB / PLANTS", "ARCH // VARIANT 01", "View Full Experience", intro lines, all six rows, "LAB", "Legal notice"; no external requests.
