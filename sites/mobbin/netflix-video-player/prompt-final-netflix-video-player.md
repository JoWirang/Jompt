# Aperture Journal Co — iOS Video Player Controls (1:1 Replica Prompt)

## Role
You are a UI designer and front-end engineer who rebuilds mobile app screens exactly as captured. You do not guess, add or "improve" anything that is not in the specification.

## Goal
Build ONE self-contained `index.html` (inline CSS only) that replicates the single iOS video player screen of "Aperture Journal Co" as shown on Mobbin (source: aperturejournalco.example): a portrait phone frame (about 390px wide, rounded corners, dark bezel) centred on a white page. The player inside is landscape, shown rotated 90° counter-clockwise — build it AS DISPLAYED on Mobbin (vertical text reading bottom to top, horizontal pause bars). All UI text stays in English, verbatim.

## Rules
- Exact replica, not a redesign. Every icon and control is drawn with CSS or inline SVG; no images.
- No H1 on this screen ("Common People" is the episode title text, not a heading).
- Colours in words: solid black screen; all text and icons white; rating buttons dark charcoal grey circles; "Skip Intro" very dark grey fill with a thin light grey/white border; seek track dark grey; playhead and the "A" logo the same bright red; brightness track dark grey and white. Generic clean sans-serif font stack.
- No `<video>`, `<audio>`, `<iframe>`, `<img>` or external resources. The video area is a plain black frame.
- No iOS status bar at all (no time, signal, Wi-Fi, battery, notch or home indicator); no navigation or tab bar.
- The third small outline icon on the left edge is NOT named or given a function — only its shape is described.
- Do NOT add volume controls, a play button, elapsed time, episode/season numbers, subtitles, an "Up next" countdown, a back arrow, or any video imagery.
- Do NOT build Mobbin's page chrome (title, alt text, breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tags "Watching Video", "See similar" pill, "Explore similar screens").
- Controls with no observed target get `data-dead` and do nothing.
- All motion is unobserved: do not invent animations; include a `prefers-reduced-motion` rule.

---

# Replica Specification

## §1 Screen structure
- A static screenshot, not a playable video. The whole video area is solid black with the player controls over it.
- Orientation: the phone frame is portrait, the player inside is landscape rotated 90° counter-clockwise. All text runs vertically, read bottom to top, and the pause bars look horizontal. Rotating 90° clockwise restores the landscape reading (the right-hand vertical seek bar becomes a horizontal seek bar along the bottom).

## §2 Text in order, top to bottom as displayed
1. "57:35" — top right, small white digits, vertical.
2. "Skip Intro" — upper centre-right, white text on a dark rectangular button, vertical.
3. "Next Ep." 4. "Audio & Subtitles" 5. "Episodes" 6. "Speed (1x)" 7. "Clip" — right side, white, vertical.
8. "10" — inside the rewind circle. 9. "10" — inside the forward circle.
10. "Common People" — bottom left, white, vertical, in quotation marks (opening quote at the bottom end, closing quote at the top end).
- No other text: no elapsed time, no "00:00", no episode number, no season, no synopsis, no volume percentage.

## §3 Left edge
- Top-left corner: white "X" (close).
- Below it: white outline padlock icon (rectangular body with a small dot, shackle to its left as displayed) — orientation/screen lock.
- Below the padlock: a third small white outline icon, shaped like a small upright square above a horizontal bar/base (like an "L" or a small screen on a stand). Unlabelled and unnamed.
- Middle of the left edge: three dark charcoal circular buttons in a vertical column, each with a white outline thumb icon. Top to bottom: double thumbs-up (two overlapping thumbs), single thumbs-up, thumbs-down. Inset from the edge, about one button diameter of gap between them.

## §4 Centre controls
- Stacked vertically down the centre with lots of black space around: (a) white outline rewind circle with a counter-clockwise curved arrow and "10"; (b) large pause icon exactly centred — two thick white horizontal bars; (c) white outline forward circle with a clockwise curved arrow and "10".

## §5 Right edge
- "Skip Intro" button: dark grey/black rectangle with a thin light border, vertical white text, inset from the right edge, above the seek bar.
- Menu column of five evenly spaced items, each a white icon with its vertical label above it as displayed: "Next Ep." (triangle with vertical bar), "Audio & Subtitles" (rectangle with lines, caption box), "Episodes" (stacked rectangles/list), "Speed (1x)" (round gauge), "Clip" (scissors).
- Seek bar: a thin straight dark grey vertical track running almost the full height, from just below "57:35" to near the bottom. No red played portion. At its bottom end one solid red round playhead, wider than the track, just above the bottom edge. "57:35" is the only timecode.

## §6 Bottom left
- "Common People" title (quoted, vertical, white).
- Brightness control just above the logo: a small white sun icon (circle with short rays) at one end, then a slider track with rounded ends and no visible thumb — about two fifths dark grey and three fifths white.
- In the very bottom-left corner: a bright red "A" logo, shown sideways as displayed.
- No forms, prices or testimonials ("USD" ×0).

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
| --- | --- | --- | --- | --- |
| 1 | Centre controls (rewind "10" / pause / forward "10", static) | none | Unverified | not recorded |
| 2 | Left-edge rating buttons (static) | none | Unverified | not recorded |
| 3 | Right-edge menu ("Next Ep." / "Audio & Subtitles" / "Episodes" / "Speed (1x)" / "Clip", static) | none | Unverified | not recorded |
| 4 | Seek bar + red playhead (static; no played portion) | none | Unverified | not recorded |
| 5 | "Skip Intro" button (static) | none | Unverified | not recorded |
| 6 | "Common People" title + "A" logo + brightness control (static) | none | Unverified | not recorded |
| 7 | Transition between screens (single screen; not observed) | none | Unverified | not recorded |
| 8 | 0 `<video>` in the build (static black frame) | none | Verified | not applicable |
| 9 | prefers-reduced-motion rule present (nothing to reduce) | user setting | Verified | not applicable |
| 10 | Loader (none on screen) | none | Verified | not applicable |

## Responsive
- Only the phone capture was observed. Keep the portrait phone frame centred at any width and scale it down on narrow screens. Landscape and tablet layouts are not verified.
