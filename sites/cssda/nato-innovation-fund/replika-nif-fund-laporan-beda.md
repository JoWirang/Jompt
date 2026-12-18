# Difference Report — Metrik

| No. | Element | Original | Build | Fix needed? |
|---|---|---|---|---|
| 1 | Hero reveal | Word / letter rise on load | Same timings in JS | No |
| 2 | Stat count-up | Rolling digits, 2.2s | Count-up to 30+ / 100+ / €1.1B | No |
| 3 | Co-investment figure | €1.1B, €1.12B, €1.51B, €1.52B across loads | €1.1B (load 1) | No — contradiction recorded |
| 4 | Cookie panel | Small bottom-left panel | Not built | No — deliberate |
| 5 | Invest tabs | Not clicked, no change seen | Simple click switch, Defence active | No |
| 6 | Highlights carousel | "1 / 5", no auto-play | Static card with counter | No |
| 7 | Truncated logo names | "...aerospace", "LAKI..." | Kept truncated | No |
| 8 | News typo | "Innvoation" | Kept verbatim | No |
| 9 | About page | Top view only, caught mid-animation | Second view in the same file | No |

## What Could Not Be Replicated (and why)
- Photos are not available as assets; CSS gradient placeholders are used.
- The first news card headline was partly covered by the cookie panel and is not completed.
- The real font is replaced by a generic sans stack.
