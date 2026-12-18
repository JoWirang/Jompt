# Atelier Nord West — Cinematographer Reel Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds one-screen film portfolios: a fullscreen reel with camera-style overlays, live clock and running timecode.

## Goal
Build a 1:1 replica of the portfolio of "Atelier Nord West, NSC", a fictional cinematographer in Port Ellery. One `index.html` with the player and a second view for Projects. English copy verbatim.

## Rules
- One fullscreen player: no footer and no other home sections. Scrolling keeps the reel looping.
- The clock and timecode are live values.
- No cookie banner, popup or modal. Hover shows no change.
- Every video and still is a labelled image placeholder; no video tags.
- No published colours or fonts in the observation: describe in words, use generic sans and mono. No external requests.

---

# Replica Specification

## §1 Loading splash
Brief: a percentage going "0%", "11%", "100%", with "Port Ellery, NM", "Cinematographer", "2.39:1", "FPS: 24".

## §2 Top bar
Left "Atelier Nord West, NSC". Centre clock "20:58 PST" "(Port Ellery)" (live, UTC−8). Right underlined "View Work", a timecode starting at "00:00:11" that advances every second, and a black menu button.

## §3 Player
Fullscreen reel on a dark ground with white focus brackets in the centre. Slides in order: "1 - 4" "Punchlines", "2 - 4" "Maker's Table", "3 - 4" "Brightbean", "4 - 4" "Mamma Rossi" — start on slide 2. Slide number and large title bottom-left; a small timeline with "02" "03" bottom-centre; a circular arrow, "Open" and "Instagram" bottom-right.

## §4 Projects view (from "View Work")
Same top bar. "Featured" "Projects", "Work" "(12)", "View" "1 | 2", "Filters +", then two stills: a party scene and a plated dish. No project titles.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Slides and timecode advance (8 s per slide is a stand-in) | auto | verified |
| 2 | Loading percentage | load | unverified (brief splash) |
| 3 | Hover on links | hover | no change observed |
| 4 | Reel keeps looping on scroll | scroll | unverified |

With `prefers-reduced-motion`: no splash and no automatic slide change; the arrow still advances.

## Responsive
Only desktop was checked. On narrow screens move the clock under the name and keep titles inside the viewport.

## What Does Not Exist
Login, age gate, cookie banner, popups, footer, extra home sections.

## Build
One `index.html`, inline CSS and JS, hash view for Projects.

## Verify
- Four slides rotate with the right numbers; clock shows UTC−8.
- No external requests, no video tags.
