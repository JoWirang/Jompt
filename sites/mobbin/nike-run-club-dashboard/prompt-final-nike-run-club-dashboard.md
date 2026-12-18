# OrbitConsole Run Club — iOS Run Dashboard (1:1 Replica Prompt)

## Role
You are a UI designer and front-end engineer who rebuilds mobile app screens exactly as captured. You do not guess, add or "improve" anything that is not in the specification.

## Goal
Build ONE self-contained `index.html` (inline CSS and inline SVG only) that replicates the single iOS run dashboard screen of "OrbitConsole Run Club" as shown on Mobbin (source: orbitconsole.example): a phone frame (about 390px wide, rounded corners) centred on a white page, showing a route map with a stats bottom sheet. All UI text stays in English, verbatim.

## Rules
- Exact replica, not a redesign. NO H1: stat boxes and map labels are statistic text and labels, not headings.
- The map and elevation chart are built from CSS panels / inline SVG and text — no map tiles, no images.
- Map labels cut off in the source are built exactly as cut ("ORTHEAST", "Joe's", "VENICE B…", "K"); full names are NOT guessed.
- The mouse-pointer arrow over the chart in the capture was the live browser pointer — do NOT build it.
- All numbers (miles, pace, elevation, BPM, chart axis) are statistics, NOT durations.
- Colours in words: pale grey/off-white map with a street grid and light green park areas; thick route gradient green/yellow → orange → red; white pills; black close circle with white "X"; white bottom sheet; bright blue selected stat box; blue chart line with a pale blue fill; faint grey skyline-like line behind it; black status bar and home indicator. Generic clean sans-serif font stack.
- No `<video>`, `<audio>`, `<iframe>`, `<img>` or external resources.
- No tab bar, app header, run title, date, distance, duration, calories, user name, Start/Pause/Stop, Share, Save or back button on the screen.
- Do NOT build Mobbin's page chrome (title, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tags "Dashboard", "Charts", "Tab", "See similar" pill, "Explore similar screens").
- The close "X" and the stat boxes with no observed target get `data-dead` and do nothing.
- All motion is unobserved: do not invent animations; include a `prefers-reduced-motion` rule.

---

# Replica Specification

## §1 Screen structure
- Tall portrait iPhone screenshot: a light standard-style map fills about the top two thirds; a white bottom sheet covers about the bottom third (stat boxes + elevation chart). Rounded top and bottom corners. Home indicator present.

## §2 Status bar
- Directly over the map: left "9:41" black bold (with a colon), immediately followed by a small black location-services arrow; right cellular signal (four rising bars), Wi-Fi fan and a horizontal battery (black outline, black fill). No battery percentage, no notch, no Dynamic Island.

## §3 Map
- Pale grey/off-white map with a street grid, light green park areas and small place icons. The route is a thick gradient line running from lower left to upper right, green/yellow at the start through orange to red at the end. A small green dot marks the start at the lower left.
- Top right, over the map: a black circle button with a white "X" (close). Just left of it a small white pill "2 mi", with a small red dot above it marking the route end.
- Mid-route: a small white pill "1 mi".
- Map labels exactly as shown (some faint/small): diagonal "SANTA MONICA BLVD" and "SAWTELLE" at the top; cut "ORTHEAST" and "Joe's" at the left edge; "OLYMPIC BLVD", "PICO", "SUNSET PARK"; centre-right a blue plane icon with blue "Santa Monica Airport (SMO)"; lower centre a green golf icon with "Penmar Golf Course"; lower right an orange/yellow icon with "Crate & Co Wholesale"; cut "VENICE B…" at the lower right edge; "MAR VISTA" on the right; a single letter "K" on the left edge.

## §4 Bottom sheet
- White panel with a small grey drag handle (short horizontal pill) centred on its top edge.
- Three stat boxes in a row:
  - Left: white box, light grey border — "15'11"" black bold, "Avg. Pace" grey below.
  - Centre: solid bright blue box (selected tab) — "36 ft" white bold, "Elevation" white below.
  - Right: white box, light grey border — "0" black bold, "BPM" grey below.
- Elevation chart on white: blue line with pale blue fill, rising from low on the left to higher on the right, with a fainter grey skyline-like line behind. X-axis labels "1" (centre, under the blue box) and "2" (right). Top right of the chart in blue: "192 ft" over "Max". Bottom left in blue: "14 ft" over "Min".
- Home indicator: a short thick black bar centred at the very bottom.

## §5 Text in reading order
- "9:41"; "X", "2 mi", "1 mi"; map labels as in §3; "15'11"", "Avg. Pace", "36 ft", "Elevation", "0", "BPM"; "192 ft", "Max", "14 ft", "Min", "1", "2".
- No forms (only the close "X" and the three stat tabs), no prices, no testimonials ("USD" ×0).

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
| --- | --- | --- | --- | --- |
| 1 | Status bar "9:41" + location arrow (static) | none | Unverified | not recorded |
| 2 | Map + gradient route (static) | none | Unverified | not recorded |
| 3 | Mile labels "1 mi" / "2 mi" + close "X" (static) | none | Unverified | not recorded |
| 4 | Map labels (static) | none | Unverified | not recorded |
| 5 | Stat boxes "15'11" Avg. Pace" / "36 ft Elevation" / "0 BPM" (static) | tap (not observed) | Unverified | not recorded |
| 6 | Elevation chart + "192 ft Max" / "14 ft Min" (static) | none | Unverified | not recorded |
| 7 | Home indicator (static) | none | Unverified | not recorded |
| 8 | 0 `<video>` in the build | none | Verified | not applicable |
| 9 | prefers-reduced-motion rule present (nothing to reduce) | user setting | Verified | not applicable |
| 10 | Loader (none on screen) | none | Verified | not applicable |

## Responsive
- Only the phone capture was observed. Keep the portrait phone frame centred at any width and scale it down on narrow screens. The meaning/unit of axis labels "1" and "2" cannot be determined from the image.
