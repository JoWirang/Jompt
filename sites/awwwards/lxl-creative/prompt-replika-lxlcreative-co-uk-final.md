# Sightline — Film and TV Creative Agency (1:1 Replica Prompt)

## Role
You are a front-end developer who builds cinematic agency sites: a draggable hero still, heavy cream capitals, an orange handwritten accent and warm full-bleed photography.

## Goal
Rebuild Sightline (sightline.example), a fictional film and TV creative agency (key art, social campaigns, unit, EPK, editorial, international), as one `index.html` with two hash-routed views: home and "Our Work".

## Rules
1. Copy text verbatim. Truncated paragraphs end where they were cut.
2. No loader, cookie banner, login or forms.
3. Photos and key art are labelled placeholders. The full-bleed video section shows a placeholder with a spinning ring and "Unable to play media."; no video or audio element.
4. Only "Work" navigates; other links and the "Sound" control do nothing observable.
5. Never write copy for the three unquoted "Why" accordions.

---

# Replica Specification

## §1 Colour and type (described)
Very dark brown-black, cream text, orange-red handwritten script for "sight", "Our" and "great", heavy cream capitals, small plain labels.

## §2 Home
1. Logo "Sightline"; nav "Work", "Services", "Sightline Studios", "About", "Contact".
2. Hero still with "DRAG" (first: a woman in a black leather jacket with two men behind; after dragging: a 17th-century banquet), "sight" in script and "line" in heavy capitals stacked below.
3. "REAL CRAFT.", "Real people.", "REAL RESULTS.", "We're Sightline, an award-winning film & TV creative agency working with the world's biggest studios and streamers.", "FIND OUT MORE".
4. "Featured Work", "We make posters, key art, and campaigns for the biggest films and TV shows.", "Check out Sightline".
5. Full-bleed film-set video section ("00:00 / 00:47", "00:00 / 01:05").
6. "Services": "KEY ART", "SOCIAL CAMPAIGNS", "UNIT", "EPK", "EDITORIAL", "INTERNATIONAL", "We work across all stages of production, from the first spark of an idea to the final deliverables.", "VIEW OUR SERVICES".
7. "THE SIGHTLINE WAY": "We're a team of passionate creatives, producers, and designers who love what we do. We bring energy, ideas, and a sense of fun to every project.", "FIND OUT MORE".
8. Projects: "HEIST" (Key Art, Unit, EPK, Social Campaigns; gold title, falling banknotes, city skyline), "THE GUEST IN BERTH 12" (Key Art, Unit, Social Campaigns), "THE RECRUIT" (Key Art), "EMBERBOY: THE BENT MAN" (Key Art, Unit); "View Work", "Featured", "Work", "VIEW ALL WORK".
9. "WHY SIGHTLINE?": "WE'RE COLLABORATIVE" ("We invest in people, not just projects. We believe in building long-term relationships with our clients and partners, and we're proud of the work we do together."), "WE CARE", "WE'RE CREATIVE", "WE'RE RELIABLE".
10. "WHAT OUR CLIENTS SAY": "Sightline are a fantastic team to work with. They are creative, reliable and always deliver." — "Toni Draper"; "BEST OF 2025", "THE GUEST IN BERTH 12", "Best of 2025".
11. "SIGHTLINE STUDIOS": "Our in-house studio is where the magic happens. From photography to post-production, we have everything under one roof.", "FIND OUT MORE".
12. "GOT A PRODUCTION COMING UP?", "LET'S DO SOMETHING", "great", "TOGETHER.", "Get in touch", "Get in touch →".
13. Footer "©2026. All rights reserved", "Privacy", "Photogram", "Network", "Sound".

## §3 Our Work
"Our" (script) "WORK"; "Filter projects by category": "All", "Key Art", "Social Campaigns", "Unit", "EPK", "Editorial", "International"; large "HEIST" key art with its categories, then partly visible further projects.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Hero photo slides to the next scene | drag right to left | verified |
| 2 | Loading ring on the video section | load | not observed |
| 3 | Accordion opens and the page jumps down | click | jump, not animated |
| 4 | Filter pill switches | click | instant |

## Responsive
Only desktop observed; stack on phones.

## Build
One `index.html`, inline CSS/JS. Reduced motion: instant hero swap, still ring.

## Verify
- Dragging the hero changes the scene; filtering marks the chosen pill.
