# GridRunner West — Mobile Game Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds illustrated, parallax game landing pages.

## Goal
Build a 1:1 replica of the GridRunner West homepage (fictional, https://gridrunnerwest.example): a landing page for the mobile game GridRunner West and its expansion The Lost City. One `index.html`; all copy below is verbatim English.

## Rules
- Use only recorded copy. Screenshot captions, link destinations, max width and side padding were not recorded — do not invent them.
- Colour in words: pink-to-purple gradient sky, pale sun, layered sand dunes, pale sand trailer band, white press band, dark purple footer. Rounded geometric sans with generic fallback; very large spaced capital title.
- Illustrations are CSS shapes; screenshots are labelled placeholders. The trailer is an in-page embed area only — no `<video>`, nothing plays.
- No cookie banner (none observed). Email form is never submitted.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
GridRunner West, mobile game site, observed 30 Nov 2026 at 1919×998 desktop. Tab title not recorded.

## §2 Hero
Full-screen desert under pink-to-purple sky, pale sun, layered dunes, small snowboarder, balloons, drifting clouds, twinkling sky. Title "GridRunner West" (the two O letters blink as eyes), tagline "The next adventure awaits". Badges "Download on the App Market", "Download on the Desktop App Market", "GET IT ON Play Market". Awards: "Design Excellence Award Winner 2018", "Games Academy Nominee", "Indie Festival Finalist Excellence in Visual Arts", "Best Mobile Game", "App Market", "Best of 2018", "App of the Day", "Editor's Choice", "Best of the Best".

## §3 The Lost City
"The Lost City", "A hidden world", "An epic adventure", "The Lost City is available now".

## §4 Trailer
Pale sand band with "Watch the Trailer". Clicking reveals an embed area: "GridRunner West Trailer – Available Now on phone, tablet, smart TV & mobile!", "GridRunner West Adventure", "Watch on VideoHub", "Find it on Arcade Pass". Nothing plays.

## §5 Screenshots
Grid of six game screenshots, no captions.

## §6 Press quotes (white)
1. "The soundtrack by Joel Garret is a fantastic way to relax and unwind. The game is so beautiful that I can't wait for more."
2. "A master class in elegant, restrained, zen game design that never once raises its voice."
3. "A gorgeous-looking follow-up to GridRunner West Adventure."
4. "The most chill game of 2018."
5. "One of the best phone games of 2018."
6. "GridRunner West is a beautiful combination of exploration, puzzle-solving, and endless running."

## §7 Availability
"GridRunner West is available now, free to play on Arcade Pass", "Available now on App Market", "Available now on Play Market".

## §8 Footer (dark purple)
"Sign up to join the adventure.", input "Enter your email", "Submit"; links "Press kit – GridRunner West", "Press kit – The Lost City", "Merch Shop", "Get in touch", "Support", "Discover where it all began: GridRunner West Adventure"; "TEAM RUNNER".

## §8A Motion Table
| # | Motion | Timing | Status |
|---|---|---|---|
| 1 | Hero title appears on load (image load time) | not recorded | Not observed |
| 2 | Balloons bob (7s and 5s alternate ease-in-out), clouds drift 100s linear, sky twinkle 40s linear, title eyes blink 100ms closed / 1000–4000ms open | as listed | Verified |
| 3 | Store badge hover (0.2s transition, 1px press on active) | visual not captured | Not observed |
| 4 | Scroll parallax per layer + overlay fade tied to scroll | scroll-driven | Not observed as timed |
| 5 | "Watch the Trailer" opens embed | not recorded | Not observed |

## Responsive
Only desktop observed. One breakpoint at 780px: stack badges and grids.

## What Does Not Exist
No cookie banner, no playing video, no filled form, no separate bird or scarf animation (they move only with parallax).

## Build
One self-contained `index.html`, inline CSS and JS, radius 6px, text 18–25px.

## Verify
All copy verbatim; balloon, cloud, twinkle and blink timings match; reduced motion stops ambient motion and parallax.
