# Cinder Works 90 — Screen Time Homepage, iOS (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates a single captured mobile app screen faithfully from a written specification, adding nothing.

## Goal
Build one self-contained `index.html` that shows a single tall portrait phone screen (about 390px wide, rounded corners) centred on a plain white page: the black Cinder Works 90 home screen with today's screen time, focus stats, a usage chart, a "Block Now" button and a three-item tab bar. All UI text is English and must be copied verbatim.

## Rules
- Copy every UI string verbatim. Exactly one H1: "3h 37m" (the largest text on screen). "3h 37m", "80%", "3", "10h 38m" and "62% of your day" are statistics, not durations.
- Colours in words: solid jet-black background; white status bar and wordmark; pale green/grey "Today"; pale green share icon with a small pink/red dot; main number in a pale mint-green to pale cyan gradient; white/grey stat labels; chart bars with a pale mint top segment and a coral red bottom segment over a faint dot grid; "Block Now" pill with a pale yellow-green to pale cyan/blue horizontal gradient and black text; active tab white, inactive tabs grey; white home indicator.
- Generic system sans-serif stack; no web fonts.
- No external resources: no images, `<video>`, `<audio>`, `<iframe>`. Build the iridescent stone, app icons and tab icons with CSS/inline SVG.
- The first "MOST USED" app icon and the small "Time Offline" icon could not be identified: build them generic (a dark circle; a dark square with a pale moon/cloud-like mark). Do not guess app names; the other two "MOST USED" icons are a black letter logo and a gradient camera icon, built generic.
- Buttons and tabs have no target: mark them `data-dead`.
- Do NOT build the gallery attribution strip ("Cinder Works 90" + "curated by Mobbin"), Mobbin labels, the "See similar" pill or the gallery dimming overlay. Build the screen fully black.
- Do NOT build a search field, settings gear, back button, hamburger menu, notification bell, any date other than "Today", greeting/name, avatar, per-app time list, weekly/monthly view or "see more" link.
- No motion was observed; build static and include a `prefers-reduced-motion` rule.

---

# Replica Specification

## §1 Screen structure
- Tall portrait phone screenshot, solid jet-black throughout: iridescent stone illustration in the upper half; large "3h 37m" in the middle; a three-column stats row; bar chart; "Time Offline" row; full-width "Block Now" button; three-item tab bar; white home indicator near the bottom.

## §2 Status bar, header, tab bar
- Status bar (white on black): "9:41" far left; far right signal (four rising bars), Wi-Fi fan and battery (white outline, nearly full). No notch, no Dynamic Island, no carrier, location arrow, Bluetooth or alarm icons.
- App header below: large white wordmark "Cinder Works 90" on the left (the "O" drawn as a large open ring), smaller pale green/grey "Today" with a small down chevron; on the right a pale green share icon (square with an up arrow) with a small pink/red dot at its top right.
- Bottom tab bar (above the home indicator): left active — thick white ring icon above a bold white "Home"; centre inactive grey — stacked-layers icon with a small "+" badge above "Blocks"; right inactive grey — person outline in a rounded shape above "Profile".
- Home indicator: short thick white pill centred at the very bottom.

## §3 Screen body
- Hero: one large irregular pebble/teardrop-shaped stone on a small round flat black base, glossy and iridescent — translucent pale blue/white with green, orange, pink and gold patches — backlit by a soft teal-green halo fading into black; about a third of the screen width, centred.
- Main number below the stone, large and centred, mint-to-cyan gradient: "3h 37m"; directly under it, much smaller pale green/grey uppercase: "SCREEN TIME TODAY".
- Stats row, evenly spaced left–centre–right, white text: left "MOST USED" above three small round app icons in a row; centre "FOCUS SCORE" above a large "80%"; right "PICKUPS" above a large "3".
- Bar chart spanning nearly the full width: thin vertical bars of varying heights over a faint dot grid, each with a pale mint top segment and a coral red bottom segment; tallest in the morning (left), shorter towards evening (right), with some very short or empty dotted columns at the right. X-axis labels in small white/grey: "9 AM", "1 PM", "5 PM", "9 PM". No Y-axis labels, values or legend.
- "Time Offline" row: left a small dark square icon with a pale moon/cloud-like symbol, then white "Time Offline"; right on the same line white "10h 38m", and directly below it smaller pale grey "62% of your day".
- Call-to-action: full-width pill with rounded ends, pale yellow-green to pale cyan/blue gradient, black right-pointing play triangle followed by "Block Now".

## §4 Text (reading order, all seen)
- "9:41" — "Cinder Works 90", "Today" — H1 "3h 37m" — "SCREEN TIME TODAY", "MOST USED", "FOCUS SCORE", "80%", "PICKUPS", "3", "9 AM", "1 PM", "5 PM", "9 PM", "Time Offline", "10h 38m", "62% of your day", "Block Now", "Home", "Blocks", "Profile".

## §5 Forms, prices, testimonials, media
- No forms. No prices ("USD" ×0). No testimonials. 0 videos, 0 iframes, 0 `<img>`.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Status bar "9:41" (static) | none | Not verified | not recorded |
| 2 | Wordmark "Cinder Works 90" + "Today" (static) | none | Not verified | not recorded |
| 3 | Hero stone (static) | none | Not verified | not recorded |
| 4 | "3h 37m" + stats row (static) | none | Not verified | not recorded |
| 5 | Bar chart (static) | none | Not verified | not recorded |
| 6 | "Time Offline" row + "Block Now" button (static) | none | Not verified | not recorded |
| 7 | Tab bar + home indicator (static) | none | Not verified | not recorded |
| 8 | Video (none; 0 `<video>` in build) | — | Verified absent | not applicable |
| 9 | prefers-reduced-motion rule (present; nothing animates) | — | Verified | not applicable |
| 10 | Loader (none) | — | Verified absent | not applicable |

The downloaded stylesheet belongs to the Mobbin gallery page, so no screen durations could be measured.

## §12 Notes
- Mobbin gallery chrome (not built): title "Cinder Works 90 iOS Homepage", description "Cinder Works 90 showing daily screen time and focus score.", breadcrumb "Explore > Mobile > Screens", "Save"/"Copy", tags "Charts", "Dashboard", "Home", "Editing & Updating", "Reviewing & Rating", "Selecting & Choosing", "Starting & Completing", "See similar", "Explore similar screens".
- On the gallery page the "See similar" pill covers the centre of the bottom strip and a dimming overlay darkens the image while scrolling; both are gallery effects, not screen content.

## Responsive
- Only the portrait phone screen was observed. Keep the frame about 390px wide and centred; shrink to the viewport width on narrower screens.
