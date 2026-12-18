# Final Prompt — 1:1 Replica of Pebble Craft Plus

## Role
You are a senior creative developer rebuilding **Pebble Craft Plus** — an award-winning design and engineering studio site built around a dreamy lavender 3D landscape — as a faithful, self-contained HTML5/CSS/JS replica.

## Goal
Rebuild the homepage 1:1 in hierarchy, copy, numbers, colours, layout, components and scroll behaviour — without adding, removing or "improving" anything. Copy text verbatim. Do not build the loader, the audio entry gate, the cookie banner or the AI-assistant chat. Replace the WebGL landscape and the morphing particle cloud with a pinned CSS/SVG scene whose particle cloud morphs between the observed shapes on scroll (NO `<video>`, NO WebGL libraries, NO external images). Technology: one self-contained HTML5 document with inline `<style>` and `<script>`.

## Rules
- Brand identity uses ONLY `Pebble Craft Plus`, the wordmark `pebble+` and `hello@pebblecraftplus.example`.
- Project names, award platforms and the city below are fictional stand-ins. Use them exactly as written.
- Preserve the published hex values `#000`, `#FF9398`, `#FFFFFF`. The lavender ground `#E8E0F2` is an observed area estimate.
- No timing values were measured; the durations in §8A are build stand-ins.

---

# Replica Specification — Pebble Craft Plus

- **URL:** `https://pebblecraftplus.example`
- **Site type:** design & engineering studio, founded 2018, two founders
- **Language:** English
- **Observation:** 22–23 Nov 2026, desktop 1919×998, full scroll down and back up. Entered "without audio"; cookie banner rejected.

## 1. Identity
- Site name: Pebble Craft Plus · wordmark `pebble+` (the `+` in violet)
- H1: `Where ambitious ideas become interfaces people remember`

## 2. Site Map
| Page | Status |
|---|---|
| Home `/` | Loaded, full scroll |
| About | Teaser only (`[ NEXT PAGE ]` + `About`), not opened — do not build |

## 3. Colour Palette
| Hex | Usage |
|---|---|
| `#E8E0F2` | Pale lavender ground, sky (estimate) |
| `#FFFFFF` | Text over the 3D scene, Awards background |
| `#000000` | Trophy, near-black type on flat sections |
| `#FF9398` | Coral-pink clouds, particle glow |
| `#7B3FE4` | Violet grass, purple pills, `TOTAL: 76` pill (estimate) |
| `#1B1530` | Near-black navy body text (estimate) |

## 4. Typography
- Display: thin high-contrast Didone-like serif (`"Didot", "Bodoni Moda", "Playfair Display", Georgia, serif`), very large, mostly uppercase; first word in serif italic (`Where`, `We`, `With`, `Of our`, `Let's`).
- Labels, eyebrows, sub-copy: monospace (`ui-monospace, "IBM Plex Mono", monospace`), uppercase, wide tracking, small.
- Nav and pills: small uppercase sans-serif.

## 5. General Layout
- Fixed header; one pinned full-screen scene carries sections 1–5 while the camera moves forward; then flat lavender sections; Awards on white; lavender footer.
- Glassy lavender pills with thin outline for `Let's talk`, `More about us`, `View all projects`, `Start project`.

## 6. Section Order
1. Hero · 2. Approach · 3. Vibes · 4. Design · 5. Our People (all on the pinned scene) · 6. What we do · 7. Some of our projects · 8. Awards & recognitions · 9. Stay in touch / footer · 10. Next-page teaser

## 7. Per-Section Spec

### Header (fixed)
`pebble+` left · `ABOUT` `WORK` `CONTACT` centre · dark-mode sun button, muted-speaker button, pill `Let's talk ↪` right. Fixed glossy purple/white swirl orb bottom-right (decorative).

### 1. Hero
- Eyebrow: `AWARD-WINNING WEBSITES AND DIGITAL PRODUCTS FOR THE BRANDS OF TOMORROW`
- H1 rendered as italic `Where` + `AMBITIOUS IDEAS / BECOME INTERFACES / PEOPLE REMEMBER`.
- Scene: lavender sky, pink clouds, violet grass field, calm lake, faceted rocks; particle cloud shaped like a small letter `e`.
- Bottom-left: `SCROLL TO EXPLORE ↓` and `©2026 Pebble Craft Plus —` / `BORN & RAISED IN UKRAINE`.

### 2. Approach
Pill `APPROACH` · H2 `We BUILD MORE THAN WEBSITES AND PRODUCTS` · mono `WE CREATE DIGITAL EXPERIENCES WHERE TECHNOLOGY AND CREATIVITY SPEAK THE SAME LANGUAGE`

### 3. Vibes
Pill `VIBES` · H2 `TECHNOLOGY AS Pebble Craft Plus` · mono `WE TURN CODE INTO FEELING, MOTION INTO MEANING, AND INTERACTION INTO MEMORY` · dark cylindrical tower; particles become a large sphere.

### 4. Design
Pill `DESIGN` · H2 `BEAUTY With A REASON` · mono `EVERY PIXEL HAS A REASON. WE DESIGN TO SOLVE REAL PROBLEMS AND CREATE VALUE` · particles form a heart above a purple blossom tree with two lounge chairs.

### 5. Our People
Pill `OUR PEOPLE` · mono `OUR BEST WORK ALWAYS COMES BACK TO ONE THING` · H2 `We BUILD WITH PEOPLE WHO CARE HOW THINGS FEEL` · particles form a ring reflected in the lake.

### 6. What we do (flat lavender)
- Pill `WHAT WE DO`; H2 `↪ We design and engineer digital products for ambitious teams — from launch sites to full-scale SaaS platforms. We start with why, then design and build the rest`; pill `More about us`.
- List: `(001) Marketing Websites`, `(002) Landing Pages & Launches`, `(003) Brand Identity Systems`, `(004) Product UX & Design`, `(005) Web Applications`, `(006) Mobile Applications`, `(007) E-commerce Platforms`, `(008) SaaS Dashboards`, `(009) Custom Motion & Animation`, `(010) 3D & Interactive Experiences`, `(011) Design Systems`, `(012) AI-Driven Interfaces`.

### 7. Some of our projects
- H2 `SOME Of our PROJECTS` spread full width; mono `A SELECTION OF PROJECTS WHERE DESIGN, TECHNOLOGY, AND STRATEGY COME TOGETHER`.
- 3-column staggered masonry, 8 cards (image panel, tags, title): `UI/UX / FRONTEND / WEBGL — Bloom Promo` (purple landscape), `UI/UX / FRONTEND / WEBGL — Flashpoint` (black, lime sphere), `UI/UX / FRONTEND / WEBGL — Sofia Lark` (laptop), `UI/UX / FRONTEND / E-COMMERCE — Relume by Coco` (charm bracelet), `UI/UX / FRONTEND / BACKEND — smp fnc.` (dashboard), `FRONTEND / CMS — Kasha Design` (café interior), `FRONTEND / WEB3 — Aurae` (gradient orb), `UI/UX / FRONTEND / CMS — Kairo Capital` (stone infinity sculpture).
- Pill `View all projects`.

### 8. Awards & recognitions (white)
- H2 `AWARDS & RECOGNITIONS`; mono `OUR WORK HAS BEEN RECOGNIZED BY LEADING DESIGN PLATFORMS AND TRUSTED BY CLIENTS WORLDWIDE`; purple pill `TOTAL: 76`.
- `PIXELHALL [34]`: `Studio of the year nominee 2X`, `Developer of the year nominee 1X`, `Mobile site of the year nominee 3X`, `Site of the day 5X`, `Developer Award 5X`, `Honorable mention 15X`, `Mobile of the week 3X`
- `CSS GUILD AWARDS [35]`: `Designer of the year nominee 1X`, `Site of the day 10X`, `Special Kudos 12X`, `UI, UX, Innovation 12X`
- `FOLIOHUB [4]`: `XD Gallery 2X`, `UI Gallery 2X`
- `CRAFT ARTS [2]`: `Featured 2X`
- `CODEDROP [1]`: `Featured 1X`
- A black trophy panel in the left column; link `More about us`.

### 9. Stay in touch / footer (lavender)
- Pill `STAY IN TOUCH`; H2 `Let's BUILD SOMETHING MEANINGFUL`; pill `Start project`; mono `HAVE AN IDEA, A PRODUCT, OR A VISION? WE'D LOVE TO HELP YOU BRING IT TO LIFE`.
- Columns: SOCIAL `[01] Pixelhall` `[02] Twitter / X` `[03] Instagram` `[04] Linkedin` `[05] Foliohub`; PAGES `[01] Home` `[02] About` `[03] Projects` `[04] Contact`; LOCATION `50000. BORN AND WORKING IN ORE CITY, UKRAINE`; E-MAIL `hello@pebblecraftplus.example` + `Copy email address` button.
- Bar: `© 2018-2026. All rights reserved` · `KEEP SCROLLING` · `Privacy Policy` · `Cookie settings`.

### 10. Next-page teaser
Purple grass strip, `(JUST CONTINUE TO REVEAL)`, `[ NEXT PAGE ]` + `About`.

## 8. Components & Interactions
- `Copy email address` copies the email and shows `Copied`.
- Service list: a `↪` tracker follows the hovered row.
- Dark-mode and sound buttons toggle their icon state only.

### §8A. Motion — Per-Animation Table
| # | Trigger | Element | Animation | Status | Duration |
|---|---|---|---|---|---|
| 1 | Scroll | Pinned scene, sections 1–5 | Camera moves forward; section copy swaps | Verified | not recorded; stand-in 600ms ease |
| 2 | Scroll | Particle cloud | Morph `e` → sphere → heart → ring | Verified | not recorded; stand-in 900ms |
| 3 | Load | Loader `000% OUT OF 100%` + entry gate | Counter, audio choice | Not built | — |
| 4 | Idle | Clouds, particles | Slow drift | Verified | not recorded; stand-in 20s loop |

## Responsive
- Not verified (desktop only). Stack masonry to 1 column and awards to 1 column under `760px`.

## What Does Not Exist
- No loader, no entry gate, no cookie banner, no AI chat panel, no About page build, no contact form.

## Build
- One `index.html`, inline CSS/JS; respect `prefers-reduced-motion`.

## Verify
- Award counts add to 76; the particle shape changes per pinned section; copy verbatim.
