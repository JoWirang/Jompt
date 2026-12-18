# Replica Specification — Cinder Press Nine (cinderpressnine.example)

## §1 Identity
Brand "Cinder Press Nine". Titles: "Cinder Press Nine — Studio", "About — Cinder Press Nine", "Contact — Cinder Press Nine", "Blog — Cinder Press Nine"; /pricing and /careers show a plain white 404 "Page not found" with "Return to the studio". Observed 27 Nov 2026 on desktop 1919×996. No cookie dialog.

## §2 Loader
"Loading the studio" with a progress bar counting to 100.

## §3 Header
Persistent minimal header: wordmark "Cinder Press Nine" top-left; nav "Studio", "About", "Contact", "Blog" top-right.

## §4 The Room
One dark full-viewport room with a three-part shelf wall (left, centre, right shelves). Objects: books, camera, vinyl record, plant, lamp, photo frame. A running flip clock on the wall shows Veldhaven local time (Central European time), updated every second. A crescent-moon toggle switches day/night mode. A "Return to overview" control resets the camera. Scrolling zooms and pans the camera along the same wall.

## §5 Archive Buttons (on room objects)
Short films: "The Remaster" (2026), "Night Drive" (2025), "Silent Echo" (2024). Albums / EPs: "Golden Hour" (2025), "Midnight Static" (2024), "Paper Suns" (2023). Book: "Rooms We Keep" (2025). Music videos: "Neon Rain" (2025), "Glass Garden" (2024). Commercials: "Lumen" (2025), "Atlas" (2024). Category labels: "Films", "Books", "Records", "Games".

## §6 About Panel
Dark panel on the left titled "ABOUT": a photographer, filmmaker and songwriter based in Veldhaven, working between film, music and photography. A still thumbnail "Reel · 01:43" (no video). Link "Contact".

## §7 Contact Panel
Right panel "Hi, How Are You" with a form: "Name", "Email", "Message", button "Send". Info "Veldhaven, Netherlands" and "hello@cinderpressnine.example".

## §8 Blog Panel
On the source the blog panel stayed visually blank; the page data lists 13 articles: "The Remaster" (19 May 2026), "Night Drive — Behind the Scenes" (02 Apr 2026), "Golden Hour — Album Notes" (14 Mar 2026), "Rooms We Keep — A Book" (28 Feb 2026), "Neon Rain — Music Video" (11 Jan 2026), "Silent Echo — Short Film" (05 Dec 2025), "Midnight Static — EP" (19 Nov 2025), "Lumen — Commercial" (03 Oct 2025), "Glass Garden — Music Video" (21 Sep 2025), "Paper Suns — EP" (08 Aug 2025), "Atlas — Commercial" (17 Jul 2025), "On Light and Rooms" (29 Jun 2025), "Veldhaven, After Dark" (12 May 2025).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Loader | Load | "Loading the studio", bar 0→100 | Verified |
| 2 | Camera | Scroll | Zoom and pan along the shelf wall | Verified |
| 3 | Flip clock | Time | Digits flip every second | Verified |
| 4 | Day/night toggle | Click | Room light switches to night blue | Verified |
| 5 | Return to overview | Click | Camera eases back to the full wall | Verified |
| 6 | Panels | Nav click | About slides from left, Contact from right | Not timed |

## Responsive
Only desktop was observed. On narrow screens the shelves stack and panels become full width.

## What Does Not Exist
No prices, no cookie dialog, no autoplay video, no individual archive pages, no newsletter.

## Build
Single `index.html`, inline CSS and JS; CSS 3D perspective room; form submits nowhere. Links use `#`.

## Verify
Loader clears; clock ticks; moon toggles night mode; scroll moves the camera; panels open and close; no external requests.
