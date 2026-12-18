# Arjun Mehta Systems — Photography / WebGL Single-Scene Portfolio (1:1 Replica Prompt)

## Role
Rebuild the Arjun Mehta Systems homepage (recorded as https://arjunmehtasystems.example, observed 30 Nov 2026 on a 1919×998 desktop viewport) as a faithful single-scene replica. This is a reconstruction, not a redesign.

## Goal
One self-contained `index.html`: a fullscreen dark scene with a large glossy morphing droplet in the centre, thin pale rain streaks and faint ripple rings in the lower half, and two small lines of white corner text.

## Rules
- Copy text verbatim; do not invent copy, slides or sections.
- Inline CSS and JavaScript only (canvas is allowed). No video, audio, iframes, external images, fonts, scripts or network requests. The source droplet is a WebGL noise shader; approximate it visually with CSS / SVG / canvas.
- Generic sans-serif stack only.
- Do not build the loading screen, the hidden slides 2/7–7/7, or the external social profile page.
- Respect `prefers-reduced-motion` (freeze the rain and morph).

---

# Replica Specification

## §1 Identity
- Name: Arjun Mehta Systems — photographer / digital artist portfolio built as one WebGL scene.
- Tab title: not recorded.

## §2 Site map
- Homepage only. The name link opens an external social profile in a new tab (documented only, not built).

## §3 Colours (described)
- Page: deep dark red gradient fading to near black (terminal: background `#111`).
- Corner text: white `#fff`.
- Droplet: dark and glossy, bright pale highlight and a warm orange-red rim.
- Rain: thin pale vertical streaks; faint pale ripple rings in the lower half.

## §4 Typography
Plain, light, narrow sans-serif; the name is all caps. Terminal: overlay text 64 px with `line-height: .75em`; artist section 32 px; at 768 px the sizes drop to 32 px / 12 px (another breakpoint at 1468 px).

## §5 Layout
One fullscreen scene with no scrolling page below it. Two small lines of white text only in the top corners; the rest of the screen is empty apart from the droplet in the centre.

## §6 Corner text (verbatim)
- Top left: `1/7 FISH BALLS`
- Top right: `Arjun Mehta Systems`, then a small camera icon and `PHOTOGRAPHER/DIGITALARTIST`

## §7 Centre scene
- One large glossy dark droplet / blob in the centre with a bright pale highlight and a warm orange-red edge; its shape keeps changing (tall teardrop, then rounder, then wider).
- Thin pale vertical rain streaks and faint pale ripple rings in the lower half; their positions shift continuously.
- No other text in the scene.

## §8 Interaction
- Click `Arjun Mehta Systems`: opens the external social profile in a new tab (navigation, not animation; in the replica link to `#`).
- Hover on name / role: no visible change in size, colour or underline (a 300 ms text-shadow transition exists in code but no glow was visible — do not build it).
- Scrolling three screens: no change, still `1/7 FISH BALLS`.
- No form, login, banner or popup.

## §8A Motion Table

| # | Motion | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Corner text fade-in (from y -100 / words from y 100) | Page load | Verified | 400 ms, 1 s delay, 10 ms stagger per word |
| 2 | Rain fall + ripple; droplet morph | Continuous | Verified | fall 300 ms + ripple 600 ms (0.9 s cycle); intro speed 3 s linear, opacity 2 s, ripple opacity 3 s; droplet morph autonomous |
| 3 | Scroll | Scrolling | Not observed (no change) | — |
| 4 | Hover on name / role | Hover | Not observed (no visible change) | — |
| 5 | Click on name | Click | Navigation only | — |
| 6 | Mouse-follow droplet | Pointer | Does not exist in code | — |

## Responsive
Only desktop was observed. Keep the scene fullscreen at all sizes; scale the corner text down at 768 px per the terminal values.

## What Does Not Exist
No loading screen in the build (the source shows a black loader with an unreadable line of text on each reload). No visible slides 2/7–7/7 (`2/7 OFFERINGS`, `3/7 TORI`, `4/7 OSAKA`, `5/7 STREET`, `6/7 RESTAURANT`, `7/7 REFRESH RATE`, `MORE...` exist only in page data). No mouse-follow, no cookie banner, no extra pages.

## Build
Single `index.html`: radial dark-red background, SVG or CSS droplet with animated border-radius morph and glossy gradients, canvas rain with ripple ellipses, corner text fading in after 1 s.

## Verify
Text matches verbatim; scene fills the viewport without scroll; rain and droplet animate and stop under reduced motion; no external requests.
