# EchoShift Works

- **URL:** https://echoshiftworks.example
- **Gallery:** OnePageGallery
- **Type:** App / Landing. By Dominik Martin
- **Author:** agot
- **Source:** DPS/prompt-library (02-sunstill)

---

You are a Senior UI/UX Designer and front-end developer. Rebuild the "EchoShift Works" Mac menubar app landing page exactly as described below. The whole page IS the product demo — one full-viewport simulated Mac desktop, no scrolling sections.

COLOURS: warm photographic light on a white wall (window-blind shadows); a frosted-glass panel; small legal links. (No hex codes were published — use warm photographic light on white.)

TYPOGRAPHY: large bold grotesque sans for "EchoShift Works" and headings, smaller sans for body; playful serif (Script Display B) for the large italic word "sunlight" in "The sunlight on your wall, right on your desktop" (Sans One for body).

LAYOUT (one viewport):
- Top-left: small "EchoShift Works" wordmark and headline "It's always the golden hour."
- Top-right: fake macOS menu bar (system logo, "EchoShift Works", Wi-Fi, battery, "Sat 21 June 17:30") — decorative only (aria-hidden, no hover states).
- Bottom-centre: frosted-glass (glassmorphism) control panel labelled "EchoShift Works" with subhead "Your new favorite way to chase the sun."
- Bottom-left: small "A note about the demo" note and "Lost?" link.
- Bottom-right: small legal links.
- The panel contains: 16 small rounded-square light-pattern thumbnails in a grid (e.g. "1 Sunlight", "2 Window Panes", "4 Venetian Blinds", "5 Rainy Window"), two iOS-style toggle switches ("Follow the sun", "Overcast"), a draggable time slider with a sun icon and labels "Sunrise 05:17 / Sunset 21:18 / 08:42".
- "Download on the Desktop App Store" button at the bottom.

ANIMATIONS & INTERACTIONS (required):
- Fully interactive rather than scrolled: dragging the time slider changes the sun angle, wall shadows and light in real time (including an "After 17:30" state); clicking a pattern thumbnail changes the projected light pattern on the wall; the toggles switch Follow-the-sun and Overcast modes.
- The slider MUST be a real range input: arrow keys change the time, with an accessible value ("17:30"). Toggles must be real switch controls; thumbnails need labels.

RESULT: one single-page interactive demo (HTML + CSS + JS). Do not add scrolling sections, colours, or components beyond this description.
