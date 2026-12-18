# Aurelia Lab Group — Experimental Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds abrasive, HUD-framed experimental portfolios: black screens, tiny mono type, a glitching halftone figure and a portfolio told as a "case file".

## Goal
Build a 1:1 replica of the Aurelia Lab Group homepage (aurelialabgroup.example), the fictional portfolio of a digital designer and art director, titled "Aurelia Lab Group – Digital Designer". One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). The live site has four separate pages (Index, Work, Gallery, Error); the single file reproduces the Index page and the fixed bottom nav, with Work, Gallery and Error as lightweight in-page views.

## Rules
- Copy text verbatim, keep all-caps, and do NOT clean up the deliberate glitch characters: "HE WAS 0LOOKING FOR WHAT 3WAS HIDING", "A REASON0", "THE OB9VIOUS ANSWER".
- Colours (visual estimates): black `#000000` page, white `#FFFFFF` type and figure, saturated red `#FF1A1A` for the loading intro, the small clock dot and the Error page, cyan `#29E0E0` only on the Error band, grey `#8A8A8A` for small labels and the bottom-bar strip. Chromatic red/green/blue fringing and orange/blue halftone tint on the figure.
- Type: almost everything is tiny uppercase mono-like type (8–12px) with generous leading; the Error page uses a heavy black sans "404". Generic font stacks only.
- No hero buttons, no contact form, no email, no footer, no newsletter, no cookie banner.
- Imagery: the figure is a halftone-dot person (cap, sweatshirt, phone held to the face) drawn with inline SVG dots and RGB offset; Work thumbnails are dark gradient placeholders.
- Durations and easings were not verified; choose natural values and do not claim them as measured.
- Respect `prefers-reduced-motion` (no glitch flicker, no loader wait).

---

# Replica Specification

## §1 Identity
Brand "Aurelia Lab Group", title "Aurelia Lab Group – Digital Designer". Gallery description: "Aurelia Lab Group is a catalyst for catharsis through bold, quirky visual character. Built to crave the unknown, not repeat the known." Awards-gallery Site of the Day 29 Oct 2026, 7.44/10; developer score 6.76/10.

## §2 Loading Intro
Full-screen saturated red with a torn black edge rising from below like a curtain. Bottom-left HUD: "PROTOCOL 00039 / WARNING / NOT FOUND / 2026 // ETERNITY", counter "000" → "100" with a thin progress bar. Resolves after about 5 seconds into the black hero.

## §3 Fixed HUD Frame
- Top-left: dotted mini-map with a tiny white standing figure, live mouse readout "X 999" / "Y 999", then "ENEMY DETECTED MF //" and "I AM WATCHING YOU GET OUT".
- Top-right: awards list under "UI/UX DESIGNER // CONCEPTUALIST": "WEBCRAFT HONORABLE MENTION X1", "WEBCRAFT PRODUCT HONORS X1", "CSS SOTD X1", "STYLE AWARDS INNOVATION X1", "STYLE AWARDS UI X1", "PIXELRANK SITE OF THE DAY X1", "MOTIONLIB SOTD X1", "[14] IN TOTAL", "NOCTURNAL DREAM", "PIXEL HONORS SOTD X3", "ART DIRECTION // VISIONAIR". Entries fade in and out.
- Mid-left / mid-right coordinates: "47.1200° N //" and "019.4500° E //".
- Right edge: "SCROLL".

## §4 Sticky Figure
Centred halftone figure that stays sticky while the manifesto scrolls; it reacts to the mouse with a soft blue radial glow under the cursor and updates the X/Y readout.

## §5 Case File Manifesto
Heading "CASE FILE: THE MAN BEHIND THE IMAGE". Lines (verbatim, in order): "I'VE NEVER TAKEN IT SERIOUSLY." / "NO MATTER THE RELEVANCE OF THE PROJECT." / "I FOCUS ON THE ESSENCE," / "MAKING IT A CENTRAL THEME" / "OF THE VISUAL LANGUAGE." / "…AND EVERYTHING ELSE" / "IS JUST Aurelia Lab Group." Then: "Aurelia Lab Group WAS A DESIGNER. CREATIVE UI/UX, VISUAL SYSTEMS, MOTION." "THE KIND OF WORK WHERE EVERYTHING IS SUPPOSED TO HAVE A REASON0" "HE TOOK THAT PART SERIOUSLY." "PERHAPS TOO SERIOUSLY." "A SHAPE WAS NEVER JUST A SHAPE. TYPE WAS NEVER JUST TYPE." "HE HAD LITTLE INTEREST IN THE OB9VIOUS ANSWER." "HE WAS 0LOOKING FOR WHAT 3WAS HIDING." "ATTENTION IS NOT GIVEN." "IT IS TAKEN." "PRETTY THINGS DISAPPEAR QUICKLY." "HE WANTED SOMETHING WITH A PULSE." "DESIGN. PHOTOGRAPHY. IMAGE. INTERFACE." "DIFFERENT DISCIPLINES." "SAME INSTINCT." "FIND THE TENSION." "PUSH IT FURTHER." "KNOW WHEN TO STOP." "NOT DESIGN." "NOT PHOTOGRAPHY." "NOT EVEN THE IMAGE ITSELF." "THE MOMENT WHEN SOMETHING ORDINARY BECOMES IMPOSSIBLE TO IGNORE." "Aurelia Lab Group DOESN'T CREATE THINGS TO BE UNDERSTOOD." "HE CREATES THEM TO LEAVE A MARK." The manifesto ends in empty black space.

## §6 Fixed Bottom Bar
Left: "INDEX +  WORK +  GALLERY +  ERROR +". Right: red dot, "GMT+2" and a live clock ticking every second. Far right: white pill button "DON'T CONTACT ME" whose label only scrambles itself on click.

## §7 Other Pages
- Work: small halftone figure, then a three-column masonry grid of project screenshots with labels "2026 // // 001" onward (41 thumbnails seen live).
- Gallery: one tall dark monochrome image centred, "BACK" left and "NEXT" right.
- Error: bright red full screen, distorted black "404", heading "404 — you are lost. here's your ticket back home, my wayward son.", a cyan band; no bottom bar.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Glitch text | Continuous | Random digit substitutions flicker in manifesto lines | Verified |
| 2 | Live clock | Time | GMT+2 clock ticks every second | Verified |
| 3 | Loading intro | Load | Red screen, 000→100, torn edge rises, ~5s | Verified |
| 4 | Figure reacts to mouse | Pointer | Blue glow at cursor, X/Y readout updates | Verified |
| 5 | Awards list | Continuous | Entries fade in/out | Verified |
| 6 | Manifesto | Scroll | Text scrolls past the sticky figure | Verified |
| 7 | Contact button | Click | Label scrambles, nothing opens | Verified |

## Responsive
Only desktop was observed. On narrow screens keep the HUD in the corners, shrink the figure and keep the bottom bar on one wrapped line.

## What Does Not Exist
No prices, no contact details, no forms, no popups or modals, no cookie banner, no audio or video, no language switch, no dark/light toggle, no hero CTA, no search or pagination.

## Build
Single `index.html`, inline CSS and JS; inline SVG halftone figure; JS for the loader, clock, glitch flicker, mouse readout and view switching. Links use `#`.

## Verify
Loader resolves; clock ticks; glitch strings appear verbatim; bottom nav switches views; no external requests; reduced motion disables flicker and the loader wait.
