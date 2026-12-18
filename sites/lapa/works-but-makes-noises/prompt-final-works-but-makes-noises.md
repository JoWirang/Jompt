# Ridgeline 84 — Design Podcast Homepage (1:1 Replica Prompt)

## Role
You are a front-end developer who rebuilds plain, content-first podcast sites: white page, black Arial text, one column, no decoration.

## Goal
Build a 1:1 replica of the Ridgeline 84 podcast homepage (https://ridgeline84.example). One `index.html`. The five sub-paths that were checked (pricing, about, blog, contact, careers) all return the same hosting-platform 404 page; reproduce it as a second view (`#/404`).

## Rules
- Copy text verbatim. English only.
- The homepage has NO H1 and NO header/nav. There is NO footer: after the host bios comes a blank white area about half a viewport tall.
- The player embed is a labelled panel, not an iframe. No `<video>`, no cookie dialog, no loader.
- There is no motion at all: the source CSS has no transition, animation or keyframe rule. Respect `prefers-reduced-motion` anyway.
- Do not build a per-visit request ID on the 404 view.

---

# Replica Specification

## §1 Identity
- Ridgeline 84 — a podcast by Tomas Reyes-Hollis and Iker Lindqvist "about design, creativity, and the beautiful chaos in between."
- Palette: pure white background, black text. Type: Arial / system-ui; sizes in vw (2vw, 2.5vw, 5vw). Breakpoints 991 / 767 / 479px.

## §2 Intro
- Circular logo (labelled panel "Ridgeline 84", 576×576 source image).
- Intro text (plain, not a heading): "A podcast about design, creativity, and the beautiful chaos in between."
- Links: "Listen on Orchard Podcasts", "Listen on Streamcast". Credits: "Music by Tidal Static", "Artwork by Odile Marsh".

## §3 Latest episode
- H2 "The Latest Episode"; H2 "Over-optimizing the creative process and designing your way out of the Valley of Sh*t"; "Feb 24, 2026"; "59:27".
- Player panel: "Streamcast Embed: Over-optimizing the creative process and designing your way out of the Valley of Sh*t", play control, "0:00 / 59:27". It stays at 0:00.

## §4 Episode list
1. "Founder mode? No. Founder feelings." — Feb 18, 2026 — 58:40
2. "In which designers talk about design systems" — Feb 10, 2026 — 55:33
3. "On the myth of a design career path" — Feb 3, 2026 — 53:24
4. "What is design?" — Jan 27, 2026 — 57:49
5. "Tidal Static: The music behind the noise" — Jan 20, 2026 — 42:39
6. "Odile Marsh: The artwork behind the noise" — Jan 13, 2026 — 43:28
7. "Design is a contact sport" — Jan 6, 2026 — 46:24
8. "Welcome to Ridgeline 84" — Dec 30, 2025 — 13:13

## §5 Your Hosts
- H2 "Your Hosts".
- H2 "Tomas Reyes-Hollis" — designer and entrepreneur ("Hushpaint", "Moxel", "Lumetta"); 77×77 avatar.
- H2 "Iker Lindqvist" — design director at "Framewright", "15+ years"; 77×77 avatar.
- Then a blank white area (~50vh). Nothing else.

## §6 404 view (sub-pages)
- Title "404: This page could not be found". H1 "This page doesn't exist"; "It may have been moved, removed, or never existed."; buttons "Go back", "VIEW DOCUMENTATION", "COPY DEBUG PROMPT"; label "404 NOT_FOUND". No nav, no footer.

## §8A Motion Table
| # | Element | Observation | Duration / easing |
|---|---|---|---|
| 1 | Logo / intro | static | none |
| 2 | Player | stays at 0:00 | none |
| 3 | Loader, video, cookie | none present | none |
| 4 | Images | 3 images briefly unavailable on first load, then decoded | none |
| 5 | Scroll | plain scroll | none |

## Responsive
Single column at every width; vw-based type, clamp it so it stays legible under 479px.

## What Does Not Exist
No header, nav, H1 or footer on the homepage; no animation; no cookie dialog; no video; no iframe; no request ID on the 404.

## Build
One self-contained `index.html`, inline CSS/JS, no external assets; imagery as CSS gradients; hash view `#/404` for the sub-pages.

## Verify
Homepage has zero H1 and no footer; 8 list episodes plus the latest; player shows "0:00 / 59:27"; the 404 view matches §6.
