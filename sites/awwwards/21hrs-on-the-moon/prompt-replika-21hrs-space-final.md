# Alder Systems — Interactive Lunar Documentary (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds cinematic documentary experiences: starfields, thin gold framing, draggable maps and scramble-in monospace labels.

## Goal
Build a 1:1 replica of "Alder Systems", a fictional interactive documentary about the fictional Selene 11 lunar landing of 1969. The giant word "Alder Systems" stands where the title word sits. One `index.html` with three views: hero, overview map and panorama story. English copy verbatim.

## Rules
- Write capitals literally in the HTML; do not use CSS text-transform.
- Keep "0HR", "21HR", "1969", "GALLERY 01"–"GALLERY 07", "PANORAMA 1"–"PANORAMA 5" and the doubled labels.
- Random characters seen mid-scramble are never final text.
- Do not invent sound, menus or label hover effects.
- The lunar photographs are labelled image placeholders, not drawings.
- No published hex or fonts: describe colours in words, use generic serif, sans and monospace. No external requests.

---

# Replica Specification

## §1 Identity
https://aldersystems.example. Black starfield, pale grey and white surface, thin gold lines and corner brackets, silver-white giant serif, small white monospace labels.

## §2 Loader
Black screen, a small white line icon of a lunar lander, then a thin white progress ring advancing slowly. No text or percentage. Shorten the original's very long wait to a few seconds.

## §3 Hero
Three small round icon buttons top-left (menu, sound, play), "MENU" top-right, gold brackets in the four corners. "21 HOURS ON THE" above giant "Alder Systems". "Navigate the lunar surface and explore the 21 hours that defined humanity's first lunar landing." Left "MISSION Selene 11", right "YEAR 1969". "SCROLL TO LAND" and "BEST EXPERIENCED WITH SOUND". The text fades in while an arc of lunar surface (placeholder) rises.

## §4 Overview map
A draggable lunar surface placeholder with labels: "LUNAR MODULE", "DOUBLE CRATER", "GALLERY 01" … "GALLERY 07", "PANORAMA 1" … "PANORAMA 5", "LUNAR SEISMOLOGY", "PRESIDENT CALL", "PLAQUE READING", "FLAG INSTALLMENT", "ONE SMALL STEP", "RANGING", "SOLAR WIND CAPTURE", "SOIL ANALYSIS", "DUST ANALYSIS", "LUNAR SEISMOLOGY AUDIO 5", "PRESIDENT CALL PRESIDENT CALL", "PLAQUE READING PLAQUE READING", "FLAG INSTALLMENT FLAG INSTALLMENT", "ONE SMALL STEP ONE SMALL STEP", "RANGING AUDIO 1", "SOLAR WIND CAPTURE AUDIO 2", "SOIL ANALYSIS AUDIO 3", "DUST ANALYSIS AUDIO 4". Bottom: a thin gold timeline "0HR" to "21HR" with a handle that drags and follows scroll.

## §5 Panorama story
Opened by "PANORAMA 1": "21 Hours on the Alder Systems", "TAP TO CONNECT IMAGES", "DRAG TO PAN", "PANORAMA 1", "LUNAR SEISMOLOGY", "AUDIO 5", "PRESIDENT CALL", "GALLERY 02", "PANORAMA 2", "0HR", "21HR". A wide draggable panorama placeholder (lander leg marked "NORTHMERE", white bag, footprints, crater) over a strip of small thumbnails.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Loader ring | load | verified |
| 2 | Hero fade-in, surface arc rises | load | verified |
| 3 | Landing transition | scroll | verified |
| 4 | Labels scramble in | enter map | verified |
| 5 | Timeline handle follows scroll | scroll | verified |
| 6 | Sound, label hover, menu | click, hover | unverified (not built) |

With `prefers-reduced-motion`: skip the loader, scramble and transition.

## Responsive
Only desktop was observed. On narrow screens keep dragging by touch and wrap the hero side labels.

## What Does Not Exist
Percent loader, login, captcha, forms, footer, 21 numbered stops.

## Build
One `index.html`, inline CSS and JS, pointer dragging, hash views.

## Verify
- Hero → map → panorama works; handle moves with the wheel.
- No external requests.
