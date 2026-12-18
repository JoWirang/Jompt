# Klara Holm East — Artist & Creative Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior UI designer and creative front-end developer who rebuilds websites as faithful 1:1 replicas.

## Goal
Rebuild the Klara Holm East portfolio (https://klaraholmeast.example), a red, pixel-glitch artist portfolio with a Field Notes page, exactly as specified below. Build only from this specification.

## Rules
1. Copy text verbatim, including bracketed mono labels and Italian labels.
2. Keep truncated card texts truncated (ending in "…").
3. The lower sections and footer were not observed: do not build them.
4. Video is a still placeholder; no video element.
5. The bot-check page is not site content. No cookie banner build beyond nothing (the small strip was not opened).
6. Generic font stacks only.

---

# Replica Specification

## §1 Identity
- Name: Klara Holm East. English with Italian labels. Studio "Castelvento — Italy".

## §2 Palette
- Bright red #e32604 (dark red #a81c02), white, black (#0a0a0a), paper #f7f5f0, grey pixels (#d3d3d3, #676767).

## §3 Typography
- Huge bold condensed sans for the hero name (19.5vw); small monospace labels in square brackets (11–14px); blackletter for the video caption; serif for card body; pixel/block letters for "FIELD NOTES".

## §4 Homepage sections (in order)
1. Header bar: "[ NAME ] Klara Holm East", "[ MENU ] Index About Field Notes Contact", "[ STUDIO ] Castelvento — Italy", "[ LOCAL TIME ] 03:45:40" (ticks every second).
2. Hero (100vh, red): giant white "Klara Holm East"; H1 "Instinct, refined."; "ARTIST · DESIGNER · CREATIVE DEVELOPER"; "2026"; "BASE"; "PROTOCOLLI CREATIVI"; "[ SCROLL TO Klara Holm East IT ] 000" counter; white 3D asterisk; pixel video still bottom-right (≈25% width, 4/3).
3. Full-screen video still with blackletter caption "He was a b-boy named Coolnine".
4. Black section with wavy white lines and type diagram: "Cap height 1464", "x-height 1047", "Baseline", "Baseline 0", "Descender -465", giant "a".
5. Horizontal gallery "[ MY STORY — 1990 / 2026 ]": "…varuss [ 01 ]", "Passion [ 02 ]" (cat photo), "Glow-up [ 03 ]" (polaroid), "Protocolli Creativi Team [ 04 ]".

## §5 Field Notes view
- Opens black then red; big "FIELD NOTES", "[ FIELD NOTES — NOTES FROM THE LAB ]", "00", white asterisk of cubes; "[ 06 NOTES ] [ DRAG ]"; draggable horizontal cards:
  - [ 01 ] [ WEBSITE ] LENZ Klara Holm East — "Ohne Spur — a digital biography for my uncle"
  - [ 02 ] [ PLUGIN ] LOGIGATE — "A free WordPress login security plugin" — 01 NOV 2026 — READ →
  - [ 03 ] [ PLUGIN ] RITIRO… — "Online withdrawal for WooCommerce" — 01 NOV 2026
  - [ 05 ] [ BOOK ] THE BOOK — "AI coding for people who don't code" — 01 NOV 2026 — READ →
  - [ 06 ] [ BOOK ] SHOP + AI — "A book on AI agents for online shops" — 08 NOV 2026 — READ →

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
| --- | --- | --- | --- | --- |
| 1 | Red intro grid, then hero name | Load | Verified | not recorded |
| 2 | Name pixelates, video grows | Scroll | Verified | grain_shift 0.6s steps(8); gray_glitch 5s steps(1,end) |
| 3 | Scroll counter 000→100 | Scroll | Verified | scroll-linked |
| 4 | Blackletter caption fades in | Scroll | Verified | not recorded |
| 5 | Type diagram and My Story slide in; gallery moves sideways | Scroll | Verified | not recorded |
| 6 | Field Notes opens black then red | Load | Verified | not recorded |
| 7 | Nav underline | Hover | Not verified | not recorded |
| 8 | Hero mid-break on reload | Reload | Not verified | same as row 2 |

## Responsive
- Desktop observed only; mobile hero word 21vw.

## What Does Not Exist
- No video playback, no lower sections or footer, no forms, no sign-in.

## Build
- One self-contained index.html: homepage and Field Notes views, live clock, scroll counter, pixel glitch on scroll, horizontal gallery, draggable cards. Honour prefers-reduced-motion.

## Verify
- Clock ticks per second, counter reaches 100, Field Notes swaps views, all strings match.
