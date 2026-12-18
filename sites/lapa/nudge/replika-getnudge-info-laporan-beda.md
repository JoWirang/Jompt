# Difference Report — OrbitDesk One (replica vs source)

- **Site type:** behavioural-health SaaS
- **Observed:** 26 Nov 2026, desktop
- **Build compared:** index.html (homepage plus Platform overview as a JS view)

| No. | Page | Section | Source | Replica | Fix needed | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Home | Hero image | Photo of a woman in a sunny bedroom with a phone mock | CSS scene with a phone mock (63% ring, check-in card) | Swap in real photography | Medium |
| 2 | Home | Care gap | Stack of phone screenshots | CSS phone outlines | Swap in real screens | Low |
| 3 | Home | Feature cards | Thumbnails above each card | Gradient thumbnails | Swap in real thumbnails | Low |
| 4 | Home | Carousel | Arrow behaviour not observed | Simple horizontal slide | Verify on source | Low |
| 5 | All | Header | Dropdown contents not observed | Chevrons only | Open dropdowns on source | Medium |
| 6 | All | Footer | Watercolour tree line | Soft CSS silhouette | Swap in real artwork | Low |
| 7 | All | Fonts | Licensed sans-serif | Generic stack | Swap if licensed | Low |
| 8 | Platform | Block pills | Small pill labels on seven blocks | Block names only (labels not captured) | Capture labels | Low |

## Already matching
All homepage and Platform copy, the five stats and disclaimer, the testimonial, footer columns, "OrbitDesk One Technologies LLC" with no copyright year.

## Still not observed
Dropdown contents, all button and link targets, carousel motion, tablet and mobile.
