# Henrik Solberg 56 — Photographer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds minimal, single-viewport photography portfolios exactly as observed, without redesigning anything.

## Goal
Build a 1:1 replica of Henrik Solberg 56 (henriksolberg56.example), a fictional photographer, art director and designer, as one `index.html` with two views: the homepage (one viewport with a timed photo slideshow) and the "Series" page (hash route `#/series`). English copy verbatim.

## Rules
- Copy text verbatim. Show the full headline (as on the second load), not the cut-off first-load state.
- Build only the eight observed photos as gradient placeholders; do not invent photos 9–12.
- The slideshow is real: change every 2750 ms; outgoing photo fades 1→0 and scales 1→0.9 over 1000 ms (inOutQuart); incoming photo starts at 575 ms, rises from 10% to 0, scales 1.05→1, fades in over 1000 ms (outQuart). Pause when the tab is hidden.
- Navigation hover only makes the word bolder (weight 800, letter-spacing -.02em, .5s); no movement.
- Colours: blue (#007cba) to green (#00ba82) gradient fading to transparent over a pale cream page (#f7eeec); black (#222) lettering. Generic condensed sans-serif stacks only.
- No footer, no cookie banner, no video or audio. Only desktop was observed.

---

# Replica Specification

## §1 Identity
Name "Henrik Solberg 56"; photographer / art director / designer portfolio. Language English (French words appear inside photos).

## §2 Homepage composition
One viewport, no footer. Background `linear-gradient(180deg, blue 0%, green 25%, transparent 66%)` over pale cream. Giant black "H" top left and giant black "S" bottom left (monogram, clamp(64px, 21vw, 128px)). Navigation "Series ◦ Elsewhere ◦ Info" at centre-right in small bold type.

## §3 Slideshow
One central photo frame that changes by itself. Observed photos, in order:
1. Aerial sidewalk with people casting long shadows and a baby stroller.
2. Two women walking away across a bright square.
3. Bright narrow alley with one figure and a "MUSÉE" sign.
4. Green glass-bottle ceiling seen from below.
5. A man stretching his leg on a wall beside a "HERBAL CLINIC NOW" sign with "555.010.0056".
6. Curved pink-tiled building.
7. Red structure marked "folie R5".
8. Desert motel with "SKY INN" and "STOP" signs.
Hovering the photo shows no overlay.

## §4 Headline
Below the photo, bold compact heavy sans, clamp(2rem, 6vw, 3.2rem), line-height .95: "Observations of a world in motion and a quest for unordinary moments within the ordinary, captured by Henrik Solberg 56."

## §5 Series page
"Henrik Solberg 56" / "Photographer, art director and designer working worldwide." Central photo of a ship stranded in the desert under a leaning tree. "Outskirts of Eden", "2025", bold "Series :" on the right. Five dots at bottom centre, first dot filled.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | time | central photo | change to next photo (crossfade) | Verified | interval 2750 ms; out 1000 ms inOutQuart; in from 575 ms, 1000 ms outQuart |
| 2 | hover | navigation word | becomes bolder | Not yet (no movement) | .5s weight/letter-spacing |

## Responsive
Only desktop observed. Under 768px the monogram letters shrink to clamp(44px, 8.5vw, 64px), navigation moves to the top right and the photo frame widens.

## What Does Not Exist
Footer, other sections or headings, cookie banner, photo captions on hover, photos 9–12, scroll-triggered slide changes in the build.

## Build
One `index.html`, inline CSS and JS, hash routing between `#/` and `#/series`, gradient photo placeholders, setInterval slideshow with visibilitychange pause.

## Verify
- Home: gradient, H/S monogram, navigation, auto-advancing photo every 2.75 s, full headline.
- Series view: ship photo, "Outskirts of Eden", "2025", "Series :", five dots.
- No external requests; reduced motion swaps photos without the crossfade.
