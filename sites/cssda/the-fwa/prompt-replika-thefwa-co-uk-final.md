# Harbor Craft Two — Top 100 Wallpaper Gallery (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds full-screen art galleries: one wallpaper filling the viewport, typewriter-mono UI around the edges and a black index overlay.

## Goal
Build a 1:1 replica of "The HCT — Top 100 Harbor Craft Two" (harborcrafttwo.example) showing wallpaper № 028 "LICHEN HCT TRAIL", page title "Rowan | LICHEN HCT TRAIL — The HCT Top 100". One `index.html`, one non-scrolling screen plus an INDEX overlay on the same URL.

## Rules
- Copy text verbatim, uppercase as shown.
- No cookie banner, login or age gate. Play button and SOUND ON stay static (no audio).
- Colours: stage #060607, bone #efebe3, dim rgba(239,235,227,.52), faint rgba(239,235,227,.22), signal red #ff3b2f; label colours #1f4a5c / #8f1d21 / #ffd200; ribbon blue #3a7089.
- Fonts: a bold condensed grotesque sans for the title, a typewriter monospace (10px, letter-spacing .22em, uppercase) for UI (generic stacks).
- No video, no images: the artwork is an inline SVG / gradient illustration.

---

# Replica Specification

## §1 Identity
The HCT — Top 100 Harbor Craft Two: a gallery of the hundred best web wallpapers, one per screen. Current item № 028.

## §2 Ribbon
Diagonal blue ribbon top-left: "HCT" logo, "TOP 100", "028" in white mono.

## §3 Navigation
Top-right single row, mono: "THE HCT — TOP 100 Harbor Craft Two", "✶", "SEE THE BOOK ↗" (red/orange), "ABOUT", "INDEX", "SOUND ON", "FIT", "NEXT ↦".

## §4 Wallpaper
Full-screen anime-style illustration: a girl with long bright green hair and a red-white striped top crouching with a black pistol, grey-green background, a gold 3D "HCT" logo on the floor. Centre: outlined circular play button "▶".

## §5 Caption
Bottom-left: H1 "LICHEN HCT TRAIL" (huge bold white), then "2005" and "COPY LINK" in small grey mono. Bottom-right: "ROWAN | CANADA".

## §6 INDEX overlay
Black full-screen overlay. Header: "THE HCT — TOP 100 Harbor Craft Two · INDEX" / "· SEEN 0 OF 100" (left), "CLOSE ✕" (right). 7-column grid of 100 tiles labelled "№ 001" … "№ 100", label colour cycling dark blue / red / yellow per row group. Hovering tile № 066 shows "STITCHFIELD / 2007 · JAYEMVEE | USA" under it. Grid scrolls inside the overlay.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Wallpaper Ken Burns: enter scale 1.045→1.012, then drift 1.012→1.045 | enter 2.2s; drift 42s linear, delay 2.2s | cubic-bezier(.16,1,.3,1) | verified |
| 2 | Hover "NEXT ↦" | none visible | none | unverified |
| 3 | Hover "INDEX" | none visible | none | unverified |
| 4 | INDEX overlay open | no slide/fade observed (layer opacity .7s in CSS) | ease | unverified |

## Responsive
Breakpoints 900px / 640px: nav wraps to two lines, title shrinks via clamp, index grid drops to 4 then 3 columns.

## What Does Not Exist
Scrolling on the main screen, content below the fold, footer, audio, video playback, Editors' Pick stars on specific tiles, tile titles other than № 066.

## Build
One `index.html`, inline CSS/JS, Ken Burns animation on the wallpaper, INDEX overlay toggled by "INDEX" and "CLOSE ✕". Under prefers-reduced-motion the wallpaper shows without animation.

## Verify
- One full-screen wallpaper with ribbon, nav, play button, title and credit.
- INDEX opens a 7-column grid of 100 numbered tiles; № 066 shows its title on hover.
- No external requests, no media tags.
