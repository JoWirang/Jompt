# Cinder Press 21 — Design Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, image-led studio portfolios: black page, white type, a huge mixed-style statement and a dense grid of colourful project tiles.

## Goal
Build a 1:1 replica of the Cinder Press 21 portfolio (wordmark "Cinder."), a fictional independent design studio. One `index.html` with two views: home and About (`#/about`). English copy verbatim.

## Rules
- Copy text verbatim, including "®", "™", the angle brackets in "<technology>" and the arrows "↗" / "→".
- Project titles are NOT visible in the grid; a caption appears under a tile only on hover, as an instant swap (no transition on the caption). The tile image scales to 1.05 over 500 ms and an overlay dims to 50% over 500 ms; a white overlay fades in over 300 ms.
- Section entrance: opacity 0 → 1 over 1s cubic-bezier(.165,.84,.44,1) when entering the viewport (not visible between loads; keep it subtle). "Start a Project ↗" scales 1.05 on hover over 300 ms.
- Header stays at the top while the grid scrolls. Hover on "About" shows no change.
- No cookie banner, no loader, no video.
- Colours (measured): background #000, text #fff, dark grey #1E1E1E, light #FAFAFA, grey #D0D0D0; grey pills; grey angle brackets. Font: a Swiss-style grotesk — use a generic sans stack plus a serif italic for "Cinder." and a script italic for "empathy". Hero size clamp(1.4rem,2vw,2.25rem) scaled up for the statement; radius 10px and pill 50px.

---

# Replica Specification

## §1 Identity
Cinder Press 21 — independent design studio. Wordmark "Cinder." (small serif italic). Footer "©2026 cinderpress21.example".

## §2 Header (fixed)
Top left "Cinder.", top right grey pill "About".

## §3 Hero statement
"Cinder® is a thoughtful design studio driving brands toward distinction with art, <technology>, and empathy." — "design studio" bold italic; "empathy" handwritten-style italic; angle brackets grey. Along the bottom edge: project photos with pills "✳ New", "✳ Update", "✳ New".

## §4 Project grid
Image-only colourful tiles (CSS gradients). Text inside the photos: "Cinder." , "P7" (on a snowboard), "IRON MERIDIAN" / "ASHFORD HALL" (station photo), "Ember" (on a small disc), "Cinder", "Skyward", "Rallier", "SWELL" / "EVERYTHINGS". Small grey pills "✳ New", "✳ Update" on some tiles.

## §5 Hover caption (alpaca tile)
Pills "Branding", "UI/UX"; "Wildlands" / "Alliance →"; "Uniting Icons for the" / "Regenerative Fund" / "For Wild Places". Disappears when the cursor leaves.

## §6 Footer
"Start a Project ↗" (large) and "©2026 cinderpress21.example".

## §7 About view
"Cinder® is an independent design studio with a decade of experience providing brand strategy, design systems, and campaign production." / "Forged in friendship™" / "by Milo Hartwell" / "& Felix Dorn." Back control shows only an arrow icon (no visible word).

## §8A Motion Table
| No. | Motion / Element | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | hero statement, no change between loads | load | NOT VERIFIED | candidate 1s cubic-bezier(.165,.84,.44,1) fade |
| 2 | header stays on top | scroll | NOT VERIFIED | not recorded |
| 3 | alpaca caption appears/disappears | hover | NOT VERIFIED (instant swap) | caption none; image scale 500 ms, overlay 500 ms / 300 ms |
| 4 | "About" hover, no change | hover | NOT VERIFIED | not recorded |
| 5 | switch to About view | click | NOT VERIFIED (instant) | not recorded |

## Responsive
Only desktop observed. Grid 4 → 2 → 1 columns at 1024px / 640px.

## What Does Not Exist
No visible grid titles without hover, no cookie banner, no loader, no video, no destination for tile clicks or "Start a Project ↗" (link to "#").

## Build
Single `index.html`, inline CSS/JS, generic font stacks, tiles as CSS gradients, no external resources, `prefers-reduced-motion` removes the fades and scaling.

## Verify
Captions only on hover; About view text verbatim with arrow-only back control; no external URLs.
