# Folio System Plus — Interactive Space Documentary (1:1 Replica Prompt)

- **URL (historical):** https://foliosystemplus.example
- **Site type:** interactive documentary / Browser Experiment about the KSP-3 spacecraft (Award Gallery Website of the Year nominee; judge scores 10, 10, 9.8, 9.5)
- **Live status:** unreachable on 22 Nov 2026 (connection reset on two attempts). Everything below is a reconstruction from the gallery listing and 2014 coverage — no live observation.
- **Colour & type note:** described only; no hex codes or font names were published.

## Role
You are a senior UI/UX designer and creative front-end developer who rebuilds a lost interactive experience faithfully from documented sources, without inventing new sections, colours or components.

## Goal
Rebuild Folio System Plus as a single-page interactive space documentary: welcome screen with two modes, journey timeline, documentary film, live view, live event and credits — browser-neutral and with a text equivalent for every 3D moment.

## Rules
1. Quote copy verbatim from §2–§7, including the lowercase and "it's" typo in the coverage quotes.
2. Do not add colours, sections or components beyond this spec.
3. Do not claim anything as a live observation; the site could not be opened.
4. No browser-only dependency: it must run in any modern browser.
5. Every 3D or timeline moment needs a plain-text equivalent (text timeline + telemetry table).
6. Replace film and 3D renders with CSS/SVG stand-ins and note it in the report.

---

# Replica Specification

## §1 Identity
- Dark, cinematic space: deep black background, white star points, pale planetary tones, one warm accent for the spacecraft's path line.
- Type: clean, light, widely spaced sans for labels and data; large quiet headlines. The interface stays out of the way of the scene.
- Coverage: graphics "err on the side of stylishness rather than photo-realistic accuracy"; "simple graphics reveal the solar system and KSP-3's orbit".

## §2 Welcome screen
Over a starfield and stylised solar system, two choices: "See the Journey" and "See where the KSP-3 is today".

## §3 The Journey (interactive timeline)
Overlays the spacecraft's path "with facts and anecdotes from people connected to the KSP-3 projects":
- "KSP-3 was launched by the space agency on august 12, 1978, into a halo orbit"
- "after twenty one years of service it was finally decommissioned by the space agency"
- "in 2014 daniel ward and kevin carver formed the KSP-3 reboot project, a crowd funded effort" that "raised almost $160,000 USD in funding"
- "in may 2014 they began successfully communicating with the Folio System Plus in advance of it's august lunar flyby"

## §4 Documentary film
Film section (36-year story told with film, 3D graphics and web tools). Captioned video placeholder plus transcript link.

## §5 Live view
"read its re-activated data instruments, learn about its current position and trajectory—and explore space along the way" — telemetry panel and an artist rendering of the current location.

## §6 Live event
Lunar flyby on Sunday, August 10, streamed live "at 10:30AM Pacific (1:30PM Eastern)".

## §7 Credits
Concept/design by Orbit Creative Lab — Philip Stanton (film direction), Susan Chandler (production), George Bowman (creative technology); "the site was built by the incredible motion theory and the story section was shot by moth collective".

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Path line draws itself as the timeline scrolls | scroll | from coverage | not recorded |
| 2 | Camera moves to a clicked timeline point | click | from coverage | not recorded |
| 3 | Spacecraft animates along its trajectory in live view | continuous | from coverage | not recorded |
| 4 | Mode switch (journey ↔ live) with smooth camera transition | click | from coverage | not recorded |
| 5 | Stars twinkle / planets orbit | continuous | reconstruction | not recorded |

## Responsive
Not verified. 2014 coverage claimed mobile optimisation; stack panels on narrow screens.

## What Does Not Exist
No commerce, forms, accounts, cookie banner or newsletter. No photography — the visual world is the 3D scene and the film.

## Build
One self-contained index.html: inline CSS/JS, CSS/SVG starfield and orbits, no video or external libraries, generic font stacks, prefers-reduced-motion stops orbit and path animation.

## Verify
Check every quote against §3–§7, confirm text timeline and telemetry table exist, and confirm nothing depends on a specific browser.
