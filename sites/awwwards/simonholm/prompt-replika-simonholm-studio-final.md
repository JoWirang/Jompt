# Klara Holm — Brand Designer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds single-screen, film-led personal portfolios: a black preloader, one full-screen project slide, small white corner chrome and a live clock.

## Goal
Build a 1:1 replica of the Klara Holm portfolio (fictional, https://klaraholm.example): the site of Klara Holm Lind, a Northport-based brand designer. One `index.html`: preloader, home slide "Asterion" (01), and an About view (opened from "About", with a way back). English copy verbatim.

## Rules
- Copy text verbatim, including brackets and glyphs: "(100)", "[←] Prev", "Next [→]", "[↓] Scroll", "●".
- Only slide 01 was observed. Prev/Next are shown but do not change the slide; do not invent slides 02–06.
- Colour and type in words only: black preloader with white text; full-screen dark red and black fabric image with white text over it. Huge white project name bottom left; small white header and footer text. Generic font stacks, invented hex values.
- The fabric film is a CSS placeholder (slowly shifting folds). No `<video>`, no external resources, no cookie banner.
- Hover on "About" and "Next [→]" shows no change.

---

# Replica Specification

## §1 Identity
Klara Holm Lind, brand designer portfolio. English. Desktop observed.

## §2 Preloader
Black, white text: "(100)", "Klara Holm Lind", "Brand Designer", "Portfolio", "©2026".

## §3 Header
"Featured (06)", "Index (06)", "About", "hello@klaraholm.example", "+(45) 0000 0000".

## §4 Slide
Full-screen dark red and black fabric (folds moving, a hand/arm entering the frame). Huge "Asterion" with "(01)" bottom left. The page does not scroll.

## §5 Footer
"Brand Designer", live clock "● 03:53 (CET)" (format "● HH:MM (CET)"), "[←] Prev", "Next [→]", "Asterion", "(01)", "©2026", "Linkedin", "Instagram".

## §6 About view
"Hello, I'm Klara" with live clock "03:55 (CET)", "[↓] Scroll". "Take a deep dive into my life of layers & Shapes" — "A digital-first brand designer specializing in strategic visual communication and story-driven brand identities." "About" — "Hello, I'm Klara a Northport-based, award-winning brand designer creating story-driven, digital-first identities." / "My background is rooted in web development and digital design, and that combination still shapes how I think today. It gives me a practical understanding of how a brand needs to live, move, and perform in a constantly evolving digital world." / "A brand can be strategic, expressive, quiet, loud, emotional or simply helpful, depending entirely on the moment and the audience." / "That's why I'm drawn to identities built around a strong core, supported by a flexible brand universe that can shift, adapt, and feel as personal as the people they speak to." Text below this was cut off in the source: stop here.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Autoplay | Fabric film | Folds move, a hand enters | Verified | not recorded; use a 12 s cycle |
| 2 | Time | Live clock | Updates each minute, synced to the minute boundary, CET | Verified | 60 s |
| 3 | Load | Preloader "(100)" | Shows, then hides | Not verified | use 1.2 s |
| 4 | Hover | "About", "Next [→]" | No change | Not verified | — |

## Responsive
Desktop only observed. Under 768px the header wraps to two lines and the project name scales with vw.

## What Does Not Exist
Slides 02–06, scrollable content on home, cookie banner, forms, login.

## Build
One `index.html`, inline CSS/JS. Preloader removed after ~1.2 s. Clock via Intl with a CET zone, first tick aligned to the next minute then every 60 s. Hash view for About. `prefers-reduced-motion` stops the fabric animation and skips the preloader.

## Verify
- All copy verbatim; clock format "● HH:MM (CET)".
- Preloader hides; About opens and returns; Prev/Next do not change the slide.
- No `<video>`, no external requests.
