# Axis Collective East — One-Screen Film Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds one-viewport agency sites: a full-screen looping film, a white emblem, one headline and one button.

## Goal
Rebuild the site of Axis Collective East, a fictional brand agency (axiscollectiveeast.example), as one `index.html`: the single-screen home, the film player and a red 404 (`#/pricing`, `#/about`, `#/blog`, `#/careers`). Title "Axis Collective East | Axis Collective East".

## Rules
- Nothing else exists: no header bar, footer, grid, cards, client logos or galleries. Scrolling shows nothing more.
- Videos are labelled placeholder panels with simple CSS colour shifts; no video or audio tags.
- Do not show "GET IN TOUCH" (present only in code).
- Keep the cookie bar; its buttons close it.
- Use a generic display serif for the headline.

---

# Replica Specification

## §1 Colours
Bright red #E30613 (404 and menu), white, black (cookie bar and player), warm orange, yellow, pink and skin tones in the film.

## §2 Home
Full-screen looping macro footage (iris, skin and hair, pink-orange streaks, two faces about to kiss). Left: white cherub emblem and headline "Axis Collective East". Centre-right: "WATCH FILM >". Bottom black bar: "We use cookies to understand how you use our site." with "ACCEPT" and "CUSTOMISE".

## §3 Hidden menu
A full red overlay listing "Selected Work", "Watch film" (highlighted white), "What We Do", "Our Studio" appeared once briefly after scrolling and could not be reproduced. Show it once, briefly, on the first scroll attempt; it closes on its own.

## §4 Film player
Black full screen with "PAUSE", "SOUND OFF", "FULLSCREEN", "CLOSE" and a progress bar; frames include a close-up kiss with red lipstick and hands in rain captioned "RAW" and "HONEST". It opens on a black frame first.

## §5 404
Title "Page not found - Axis Collective East"; red page "Page not found" with "BACK TO HOME".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero footage loops (placeholder) | load | verified |
| 2 | Film plays (placeholder) | click | verified |
| 3 | Blank first frame before footage | load | observed |
| 4 | Red menu flash | first scroll | observed once |
| 5 | Cookie button transitions | hover | 500ms cubic-bezier(.23,1,.32,1) |

## Responsive
Breakpoints 768px, 1024px: the headline and button stack at bottom centre.

## What Does Not Exist
Header, footer, loader, carousel, popup, marquee, prices, contact page.

## Build
One `index.html`, inline CSS/JS, hash 404. Reduced motion: static first frame, no menu flash.

## Verify
- "WATCH FILM >" opens the player and "CLOSE" returns to the hero.
