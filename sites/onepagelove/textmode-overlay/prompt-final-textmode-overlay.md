# Ridgeline 982 — Browser Extension Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, technical, monospace-flavoured product sites: a pure black page, pixel/glyph typography, a numbered section rail, a live glyph-rendering demo, tabbed feature and FAQ panels, and slow lava-lamp gradients in the background.

## Goal
Build a 1:1 replica of the Ridgeline 982 site, the landing page of a fictional free and open-source browser extension that turns any visible canvas or video on the web into live text-mode (glyph) art. One `index.html` with the homepage. The sub-paths `/pricing`, `/about`, `/blog`, `/contact`, `/careers` show the same homepage hero (no 404) — build them as hash routes that show only the hero with a small note. Tab title everywhere: "Ridgeline 982 | Turn the web into Ridgeline 982". English copy verbatim.

## Rules
- Copy all labels verbatim, including the beer-bar headline puns ("SEE WHAT'S BEEN POURED.", "FROM TAP TO TAKEAWAY.", "THE WHOLE ROUND.", "SAME PINT. DIFFERENT GLASS.", "DON'T GO HOME YET.", "THE USUAL, PLEASE."), the emoticons "SOURCE =(" / "Ridgeline 982 =)", "(c) 2026", "V1.6.0", arrows "↗" (with and without a space: "INSTALL ↗" in the nav, "INSTALL↗" in the closing block).
- Longer body copy was summarised in the source notes: keep it summarised and short; do not invent quotes.
- The extension is free: show only the word "FREE"; no price and no currency code anywhere.
- One H1 per view: "TURN THE WEB INTO Ridgeline 982".
- A fixed "Analytics preferences" panel sits bottom-right on every view; it does not block scrolling. Buttons "Reject analytics" / "Allow analytics" just dismiss it (remember the choice in session storage).
- No loader, no video, no iframe, no images: the demo canvases are drawn with `<canvas>` and JS (glyph grid), everything else CSS/SVG.
- Colours: black background, white/near-white text, mid-grey secondary text, a single bright accent (acid green) for active states, and coloured lava blobs (magenta / orange / violet) blurred behind the workflow section. Fonts: a sans for headings and a pixel-style monospace for labels — generic stacks only.

---

# Replica Specification

## §1 Identity
- Name: Ridgeline 982 — "FREE + OPEN SOURCE" browser extension, "CANVAS + VIDEO / WEBGL2".
- Top left: "ridgeline982.example" and "V1.6.0".
- Navigation: "HOW IT WORKS", "FEATURES", "PRIVACY", "GITHUB ↗", button "INSTALL ↗".
- Right edge: a numbered section rail "INTRO" then "01"–"10".

## §2 Hero
- H1 "TURN THE WEB INTO Ridgeline 982" (glyph wave animation exists in CSS, 2.4s ease-in-out, paused by default).
- Buttons "ADD TO CHROME - FREE" and "CHOOSE ANOTHER BROWSER".
- Strip: "LOCAL PROCESSING | NO ACCOUNT | TXT / SVG / PNG / JSON".

## §3 SEE WHAT'S BEEN POURED.
Split demo: source on the left, live glyph rendering on the right ("SOURCE =(" / "Ridgeline 982 =)"). Controls: "8PX", "16PX", "32PX", "64PX", "GLYPH CLASSIC", "INVERT OFF", "MOTION PAUSE", "Ridgeline 982 ON", "100%". Caption: "Select a visible canvas or video. Render it live. Export the frame." A small live dot pulses (1.5s).

## §4 FROM TAP TO TAKEAWAY.
Three steps (H3): "SELECT", "SHAPE", "EXPORT" — pick visible media, tune it, export locally (summary). Lava gradients drift behind (18s cubic-bezier(.45,0,.2,1); ambient blobs 19–31s).

## §5 THE WHOLE ROUND.
Tabbed features [A]–[H], [A] selected with H3 "LIVE CONVERSION". Tabs cover: live conversion, isolated in-page panel, brightness/contour converters, font library, post-FX stack, per-site presets, open exports, local processing (summaries).

## §6 YOU'RE IN CHARGE NOW.
A mock control panel beside a fluid animated canvas.

## §7 YOUR PIXELS NEVER BECOME OUR DATA.
Privacy summary: processing is user-triggered and on-device, no account, no telemetry. Links "READ THE PRIVACY POLICY ↗", "INSPECT THE SOURCE ↗".

## §8 SAME PINT. DIFFERENT GLASS.
Browsers: Chrome, Edge, Firefox, Opera, Safari (source build); WebGL2 required.

## §9 DON'T GO HOME YET.
Links to five other tools from the same maker (names not recorded — use neutral labels "TOOL 01"–"TOOL 05").

## §10 THE USUAL, PLEASE.
FAQ tabs 01–06, 01 selected with H3 "WHAT CAN I CONVERT?". Topics: what can be converted, why some media fails, fonts/settings, supported font files, permissions, whether it is free (summaries).

## §11 Closing
H2 "MAKE THE NEXT FRAME Ridgeline 982"; buttons "INSTALL↗", "SOURCE BUILD↗".

## §12 Footer
"Ridgeline 982", "(c) 2026", "ridgeline982.example"; "COMMUNITY" — "GITHUB", "DISCORD"; "LEGAL" — "IMPRINT", "PRIVACY"; "MORE FROM Ridgeline 982" — "Ridgeline 982 ART EXPLORER", "Ridgeline 982.JS"; "PIXELGRAM TYPEFACE BY GLYPHWORKS"; "BUILT WITH" — "Ridgeline 982.JS". No email, address or phone.

## §13 Analytics preferences panel
Fixed bottom-right on every view: H2 "Analytics preferences"; short body (an analytics service is used to improve the site and only runs if allowed); link "Data protection policy"; buttons "Reject analytics" / "Allow analytics".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Video | none (0 video) | — | Verified |
| 2 | Images | none (0 img) | — | Verified |
| 3 | Analytics panel | fixed, no motion recorded | — | Verified |
| 4 | Loader | none | — | Verified |
| 5 | Hero glyph wave | 2.4s infinite (paused) | ease-in-out | Verified (CSS) |
| 6 | Fast transitions | .12s (state .18s, section .28s) | ease | Verified (CSS) |
| 7 | Demo + interface canvases | animated, not measured | — | Verified |
| 8 | Lava background | 18s infinite (ambient 19s–31s, some reverse) | cubic-bezier(.45,0,.2,1) | Verified (CSS) |
| 9 | Demo live pulse | 1.5s infinite | ease-in-out | Verified (CSS) |
| 10 | Reveal on scroll | opacity .7s | cubic-bezier(.22,1,.36,1) | Verified (CSS) |

## Responsive
Only desktop was observed. Hide the section rail and stack the demo split under 900px.

## What Does Not Exist
Loader, video, iframe, raster images, prices, account sign-up, email/address/phone, distinct sub-pages.

## Build
One `index.html` with inline CSS and JS: two `<canvas>` glyph renderers (demo and fluid panel) with working size/invert/motion toggles, tab switching for features and FAQ, the analytics panel, hash routes for sub-paths, IntersectionObserver for the rail highlight. Respect `prefers-reduced-motion` (canvases render one still frame; lava static). No external requests.

## Verify
- Black page, numbered rail, one H1, demo controls change glyph size and invert.
- Feature tabs [A]–[H] and FAQ 01–06 switch content; analytics panel visible bottom-right and dismissible.
- `#/about` shows the hero only; no `<video>`, no external requests.
