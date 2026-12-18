# Bramble & Oak Collective

- **URL:** https://brambleoakcollective.example
- **Gallery:** SiteInspire
- **Type:** Publishing house / book e-commerce with an interactive 3D bookshelf. Categories: Technology; Books & Literature. No credits listed
- **Author:** agot
- **Source:** DPS/prompt-library (01-bramble-oak)

---

You are a Senior UI/UX Designer and front-end/WebGL developer. Rebuild the "Bramble & Oak Collective" publishing/bookstore website exactly as described below.

COLOURS: warm off-white / pale cream page ground; a soft peach-to-pink sky gradient inside the 3D scene; muted, desaturated book-spine colours — olive green, mustard yellow, deep blue, burgundy, grey and taupe. Text near-black. (No hex codes were published — use warm, muted tones that match.)

TYPOGRAPHY: large elegant serif for book titles and headings (italic serif in the marquee); small monospace, bracketed labels such as "[ NEW & FEATURED ]" and "[ ALL BOOKS ]". (No font names were published — use an elegant serif + monospace pairing that matches.)

LAYOUT (top → bottom):
1. Header: left "Bramble & Oak Collective" wordmark and a "Cart (0)" link; centre country selector "United States (ID)"; right "Library" link and theme switcher "Theme: Morning / Noon / Night" (Morning selected).
2. Hero — interactive 3D bookshelf: full-width, slow-panning 3D shelf of 21 books. Titles include *The Craft of Patient Invention* (front book), *The Roots of Good Work*, *Upkeep of All Things*, *The Quiet Ledger Almanac*, *The Making of Lantern Run, 1985–1993*. A marquee of book titles runs across the top of the scene. Bottom strip: "OPEN BOOK [+] VIEW DETAILS [+]".
3. Book detail overlay: selecting a book shows its cover large and diagonal (e.g. *Wanderer Letters*), with "+ Book details" and "+ Open book" pill buttons.
4. "Multimedia" section: grid of film, digital and podcast items with "Films", "Digital" and "Podcasts" tabs and cards for the documentary films.
5. Featured detail: a highlighted book (e.g. "Unspoken") with its description.
6. Library overlay (from the header): full-screen catalogue of books, films and podcasts, each with a play control; audiobook entries carry "Play" buttons.
7. Footer: "Get Updates" email field, a "Library" link, "Published by Bramble & Oak Collective". Keyboard shortcuts: "B" for bookshelf, "M" for multimedia, "Esc" for home — show a small hint under the shelf.

ANIMATIONS & INTERACTIONS (required):
- The bookshelf is a navigable 3D scene: books tilt and come forward on selection, the camera pans across the shelf, the title marquee drifts.
- The day-part theme switcher (Morning/Noon/Night) changes the scene's lighting/sky.
- Hovering a book reveals its detail/open controls.

ROBUSTNESS (required, a fix from the audit): render a static shelf image (or the first books as plain images) as FIRST PAINT, with the title marquee visible immediately; load the 3D scene after. If WebGL fails, the image-based shelf must still work fully. Check text contrast in all three themes.

RESULT: one single-page site with overlays (HTML + CSS + JS + WebGL). Do not add colours, sections, or components beyond this description.
