# EchoShift Works — Interactive app landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds pages faithfully, without redesigning them.

## Goal
Rebuild https://echoshiftworks.example 1:1. EchoShift Works is a $1 Mac menu-bar app that shows the sun's path as light on your wall. The whole page IS the product demo: a full-viewport simulated Mac desktop. Hex values are visual estimates.

## Rules
- Copy text verbatim; do not fix, translate or reword anything.
- Add nothing that is not listed: no extra sections, headers, footers, banners, cookie notices.
- One full viewport, no scrolling.
- Keep interactions real: draggable time slider, working toggles, selectable pattern thumbnails, live clock.
- Uncaptured pattern names stay as numbered placeholders; never invent names.
- The external checkout is not built.

---

# Replica Specification

## §1 Identity
EchoShift Works — https://echoshiftworks.example — landing page for a $1 Mac menu-bar sunlight app. Main page + Legal (/legal). A /thanks/ page ("Lost your download link?") exists but its content was not captured. "Download for Mac · $1" goes to an external PayFlow checkout (not built). Static except the menu-bar clock and the wall light that follows the slider.

## §2 Palette (visual estimates)
Wall #ffffff; warm golden light #ffd98a → #ffc46b; warm grey blind shadows #8a7a66 (semi-transparent); frosted glass rgba(255,255,255,0.55) + blur; ink #111111; secondary #6e6e6e; menu bar rgba(255,255,255,0.6); toggle green #34c759.

## §3 Typography
Large bold grotesque sans for "EchoShift Works" and headings; small regular sans for labels; a big italic serif only for the word "sunlight" in "The sunlight on your wall, right on your desktop". Large radii on panel and thumbnails; soft glass shadows.

## §4 Layout (one viewport)
Top-left: wordmark + headline. Top-right: fake macOS menu bar. Bottom-centre: frosted control panel. Bottom-left: demo note + "Lost?". Bottom-right: legal links. Bottom: download button. Background: white wall with photographic warm light and window-blind shadows.

## §5 Menu bar
In order: system logo, "EchoShift Works", Wi-Fi icon, battery icon, "Sat 21 June 17:30". The clock is live; start from the observed snapshot.

## §6 Wordmark + headline
Small wordmark "EchoShift Works". Headline: "It's always the golden hour."

## §7 Wall demo
Light and shadow change in real time with the time slider. Related line: "The sunlight on your wall, right on your desktop" ("sunlight" in italic serif); exact position not captured.

## §8 Frosted control panel
Label "EchoShift Works". Subhead: "Your new favorite way to chase the sun." Grid of 16 small rounded thumbnails; captured names: "1 Sunlight", "2 Window Panes", "4 Venetian Blinds", "5 Rainy Window" (plus "Prism" seen live); others are placeholders. Two toggles: "Follow the sun", "Overcast". Time slider with sun icon and labels "Sunrise 05:17" / "Sunset 21:18" / "08:42".

## §9 Bottom elements
"Download on the Desktop App Store" at the bottom (relation to "Download for Mac · $1" unverified). Bottom-left: "A note about the demo" + link "Lost?". Bottom-right: small legal links (Legal).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | No preloader | load | Whole scene present on first paint | verified |
| 2 | "Follow the sun" | toggle on | Displayed time fast-forwards, sun patch moves | verified |
| 3 | Pattern thumbnail select | click | Selection ring moves, preview changes | verified |
| 4 | "Overcast" | toggle on | Scene turns grey/dim | verified |
| 5 | Time slider | drag | Sun angle, wall shadows and light update live, incl. after 17:30 | verified |
| 6 | Menu-bar clock | time | Ticks in real time | verified |
| 7 | Wall media | load | Shows "Unable to play media." (no playback) | verified |
| 8 | Scroll | scroll | Nothing happens; single viewport | verified |
| 9 | Hover "Download for Mac · $1" | hover | No visible change | verified |

## Responsive
Only desktop was observed. On narrow screens keep the same layers, stacking the panel under the headline; do not invent a mobile design.

## What Does Not Exist
No conventional header/hero/footer, no scroll sections, parallax or marquee, no forms, popups or cookie banner, no theme toggle, no audio, maps or embeds.

## Build
One self-contained HTML file with inline CSS/JS; light and shadows from CSS gradients. Respect prefers-reduced-motion.

## Verify
Compare side by side; log differences as No. | Section | Source | Replica | Fix | Priority, worst first (layout and interaction, then missing/invented elements, then copy, then fine detail).
