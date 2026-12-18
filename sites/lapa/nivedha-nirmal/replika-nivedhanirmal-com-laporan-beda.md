# Difference Report — Studio Vesper East (replica vs source)

- **Site type:** multidisciplinary designer portfolio
- **Observed:** 29 Nov 2026, desktop
- **Build compared:** index.html (one file; the Lumenpay project as an internal view)

| No. | Page | Section | Source | Replica | Fix needed | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Home | All | Exact colours and fonts from the stylesheet | Measured colour tokens, generic serif / sans-serif stacks | Swap in the real typefaces if licensed | Medium |
| 2 | Home | Hero | Retro TV showing a hand holding a yellow camera | Labelled CSS placeholder | Swap in the real artwork | Medium |
| 3 | Home | Load | Full-screen greeting preloader (~10 s) | Not built; loads straight to the homepage | None, the preloader is a loader | — |
| 4 | Home | Work | Stamp strip slides with scroll | Scroll-linked JS transform, no duration | None | — |
| 5 | Home | Work | Line of another script above "Lumenpay" | Not built (not transcribed) | Transcribe if re-observed | Low |
| 6 | Lumenpay | Top | Full-screen dark blue line artwork | Labelled CSS placeholder | Swap in the real artwork | Medium |
| 7 | Home | Header / button | Suspected hover effects | Only a simple colour change on "WORK WITH ME" | Verify hover behaviour first | Low |
| 8 | All | All | Separate project page URL | One file with a JS view | Split pages if packaging allows | Low |

## Already matching
All copy verbatim (hero, five stamps, CTA, footer, Lumenpay project text), the [sic] typo, the stamp-strip scroll motion, no preloader and no cookie banner.

## Still not observed
Click targets of [ABOUT] / [WORK] / [PLAY], "WORK WITH ME" and the other four stamps; hover behaviour; exact widths, padding and radii; tablet and mobile.
