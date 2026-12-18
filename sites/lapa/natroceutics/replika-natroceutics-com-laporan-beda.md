# Difference Report — Ridgeline 96 (replica vs source)

- **Site type:** company profile / landing page (nature-based supplements)
- **Observed:** 28 Nov 2026, desktop
- **Build compared:** index.html (one file; homepage and Products as separate views)

## Known differences

| No. | Page | Section | Source | Replica | Fix needed | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Home | Jellyfish video | Real video of jellyfish drifting in dark blue-green water | CSS stand-in with simple jellyfish shapes bobbing; PLAY / PAUSE pauses and resumes the motion | Swap in real footage if available | Medium |
| 2 | Home | Journey photos | Forest field photo and person in white outdoors | Gradient placeholders "[IMAGE] ..." | Swap in real photos | Medium |
| 3 | Home | Product tiles | Product bottle photos | Simple bottle placeholders | Swap in real photos | Low |
| 4 | Home | Marquee band | Repeating "Ridgeline 96®" (motion not verified) | Static repeating strip | Animate only once motion is confirmed | Medium |
| 5 | Home | First load | Dark green screen for about 5 s (loading wait) | No loading screen | Not a defect | Low |
| 6 | Products | Heading | Appears as a fragment then the full sentence | Full heading shown at once | Observe the reveal | Low |
| 7 | All | All | Exact colours and fonts from the stylesheet | Descriptive colours, generic sans-serif | Measure exact values if available | Medium |
| 8 | All | All | Separate URLs per page | One file with JS-switched views | Split into pages if packaging allows | Low |
| 9 | Home | Header | "LOCATE" dropdown contents | Label with arrow only (not observed) | Open the dropdown on the source | Medium |
| 10 | Home | Journey / tiles | "LEARN MORE" and tile link targets | Inert links (not observed) | Check targets | Low |
| 11 | Products | Category bar | Filter and Search behaviour | Static labels and field (not observed) | Observe behaviour | Medium |
| 12 | All | All | Exact durations / easings | Natural placeholder values | Measure if possible | Low |

## Already matching
All copy verbatim (hero, journey, regeneration, footer, 30 products, 7 pillars, category labels), header nav, three product tiles with the range button, footer credit "Website by Fernhollow".

## Still not observed
LOCATE contents; LEARN MORE and tile targets; filter and Search behaviour; a separate Products footer; all exact durations; tablet and mobile.
