# Aurelia Lab Systems — Scroll-Driven 3D Studio Site (1:1 Replica Prompt)

## Role
You are a creative front-end developer who builds black, cinematic one-page studio sites with sticky scroll scenes, using CSS and SVG where a WebGL canvas once ran.

## Goal
Rebuild Aurelia Lab Systems (a fictional one-person studio making real-time 3D for brands, aurelialabsystems.example) as one `index.html`: a single scrolling home page plus a custom 404 view (`#/pricing`, `#/blog`, `#/careers`). Title: "Aurelia Lab Systems · Real-time 3D for brands".

## Rules
- Copy text verbatim; keep counters "000 / 100"–"100 / 100" and "01/05"–"05/05".
- The WebGL canvas becomes CSS/SVG scenes. No video, no real WebGL.
- Use the final-load process wording ("The line", "The frame", "The material", "The detail", "The moment").
- Do not add social links, a copyright line, pricing, forms, popups or a cookie banner.
- The menu item "05 Contact" did not jump in the source; leave it that way. The keyboard-only "SKIP TO CONTACT" link does reach the contact block.
- Hex values are visual estimates; use generic sans stacks.

---

# Replica Specification

## §1 Identity
Fictional studio of one person, Teo, working from Port Selin: immersive web worlds, real-time 3D and shaders. Observed on desktop only.

## §2 Site map
Home; `/about` and `/contact` redirect home; `/pricing`, `/blog`, `/careers` show a 404 titled "Not found · Aurelia Lab Systems".

## §3 Colours
Black #000000 background; white #FFFFFF text and grid; pale grey #D8D8D8 secondary; dark glass grey #6E6E6E for the "A" mark; red #E02020 in one project artwork.

## §4 Typography
Large sans for headings and counter; sparse small stage labels.

## §5 Header (fixed)
"A" glass mark with "Aurelia Lab Systems" (label "Aurelia Lab Systems, home"), "Menu", pill button "BOOK A CALL", hidden-until-focus link "SKIP TO CONTACT".
Menu overlay: "01 Home", "02 Work", "03 Process", "04 Studio", "05 Contact", "Close menu".

## §6 Hero (sticky, scroll-driven)
A dark glass "A" standing on a wet salt flat crossed by a white grid, reflected below. Counter "000 / 100" to "100 / 100" with chromatic glitch lines while the mark forms. Stage labels "The line", "The frame", "The material", "The detail", "The moment" change with scroll. Down-arrow button "Scroll to work".

## §7 "Selected work" (sticky carousel, scroll-driven)
Counter "01/05" to "05/05", "VIEW", "Next project". Projects: "Chasing the Moment" (a curved film strip), "What If Vellum Had a Website" (black-and-white statue beside a red panel "QUIET IS LOUD"), "Gloopbot" (glossy black blob robot that changes shape), "AureliaChrome" (halftone clock disc), "The Archive of Unbuilt Things".

## §8 Studio statement
"A design studio for the moments a brand is met, felt, and not forgotten."

## §9 "How a moment is made"
Five steps: "The line", "The frame", "The material", "The detail", "The moment".

## §10 "One person, start to finish."
Teo, from Port Selin. Services "Immersive brand sites", "Real-time 3D and shaders", "Motion and sound".

## §11 Contact
Heading "Contact", label "Email", "hello@aurelialabsystems.example", "Book a call".

## §12 404 view
A large 3D "404" with a diamond as the "0", reflected on the salt flat; heading "This moment was never made."; button "BACK TO THE START".

## §8A Motion Table
| # | Motion | Trigger | Values | Status |
|---|---|---|---|---|
| 1 | Intro counter 000→100 with glitch lines | load | not recorded | verified |
| 2 | Hero stage changes | scroll | not recorded | verified |
| 3 | Work frames 01→05 | scroll | not recorded | verified |
| 4 | Film strip curves | scroll | not recorded | verified |
| 5 | Blob morphs | scroll | not recorded | verified |
| 6 | Menu clip-path open / close | click | 550ms cubic-bezier(.22,1,.36,1) / 420ms cubic-bezier(.55,0,.55,.2) | measured |
| 7 | Scroll arrow nudge | idle | 2.2s ease-in-out infinite | measured |
| 8 | Colour hovers | hover | 350ms | measured |

## Responsive
Desktop only observed; breakpoint at 600px. Common radii 10px, 14px, 50%. On phones the work caption moves under the artwork.

## What Does Not Exist
Video, popups, modals, marquee, typing effect, prices, social links, copyright line, cookie banner, pricing/blog/careers pages.

## Build
One `index.html`, inline CSS/JS, inline SVG scenes. Reduced motion: counter starts at 100 / 100, no glitch, arrow still.

## Verify
- Counter reaches 100 / 100; scrolling the hero walks the five stages and the work section walks 01/05 to 05/05.
- `#/pricing` shows the 404 with "BACK TO THE START".
