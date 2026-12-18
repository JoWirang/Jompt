# Oakhaven Studio — Venture Fund Brand Site (1:1 Replica Prompt)

## Role
You are a front-end developer who builds loud black-and-white brand sites with hand-drawn red marks.

## Goal
Replicate the home page and the top of the About page of the fictional Oakhaven Studio. One `index.html`, English copy verbatim.

## Rules
- No cookie banner, popup or chat. Weather lines are static; the clock is live.
- Photos and 3D objects are labelled placeholders. Generic fonts, no external requests.

---

# Replica Specification

## §1 Look and chrome
Black ground, white giant type, red scribble circles and underlines, blackletter D and W, lime hover on viewer buttons. Fixed nav "DASHBOARD", "ABOUT", "D", "HYPEBOARD", "LET'S WORK"; bottom bar with a toggle "SHOOT THE SHIT", "MADEBYTAPE", icons; vertical "W." "Site of the Day".

## §2 Entrance and hero
Black, then a white rectangle, then the hero: "OAKHAVEN GOOD" with four overlapping objects (set one: chequered flag, branded tyre, sports car, black helmet with skull; set two: leather glove, black chess knight, white marble rock, jet engine). Left: local time, "Oakhaven Studio CLOUDY, 43°". Right: "VISIBILITY 6 MI", "WINDS WSW 4 MPH". "UNAPOLOGETICALLY BOLD", "VALMONT — NC".

## §3 Statements and viewer
1. "Oakhaven Studio is an (Ad)venture™ fund built around a simple belief: Hospitality is capital. We are an unruly group of creatives. Looking to shift the pendulum from what is → to what can be. We think different. We move different." — "LOGIQUE RESERVE", "FOOTBALL CLUB".
2. "Oakhaven Studio is unapologetically bold, driven by a rebellious spirit that thrives on being different. We're doers, thinkers, and disruptors, never afraid to take risks and push the limits." — "Oakhaven Studio GOOD IDEAS".
Framed viewer with corner marks and three round buttons: red and white race car, "CONCEPT VANTOR WRAP", "VANTOR", "LOGIQUE", "Racing".
3. "Our personality is defined by relentless ambition, always reaching for what others might call impossible. We're not afraid to disrupt the industry because we know that true greatness lives outside the lines."

## §4 Closing
"NEW BUSINESS", "LET'S WORK" with red underline, "THE MENTALITY", "MOONSICK", and a gallery: gym, woman on a boat, private jet, red neon sign, yacht, white car with jet, watch, black saloon, construction site, off-road vehicle.

## §5 About view
"WHAT WE DO"; "Oakhaven Studio is an (Ad)venture™ fund. We build brands, back ideas, and create experiences around the people, ideas, and opportunities we believe deserve to exist." (red underline under "(Ad)venture™ fund"); black-and-white jet wing photo; "UNAPOLOGETICALLY BOLD", "VALMONT — NC".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Entrance, 0.5 s fades, objects staggered 0.1 s | load | verified |
| 2 | Object sets swap every 6 s (stand-in) | idle | verified |
| 3 | Live clock | time | verified |
| 4 | Statements reveal (0.6 s stand-in) | scroll | verified |
| 5 | Red scribble appears instantly | hover nav | seen |

With `prefers-reduced-motion`: no entrance, swap or reveal.

## Responsive
Only desktop was checked. On phones the weather columns hide.

## What Does Not Exist
Cookie banner, car rotation, About content below the fold.

## Build
One `index.html`, hash view `#/about`.

## Verify
- Clock shows local time; no external requests.
