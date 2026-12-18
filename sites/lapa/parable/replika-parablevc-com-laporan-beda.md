# Difference Report — Threadline Plus (replica vs observed site)

- **Address:** threadlineplus.example
- **Site type:** venture capital firm
- **Observation date:** 29 Nov 2026
- **Sources:** inspection report + the specification file in this folder
- **Build compared:** index.html (one file; homepage + essay view "Debuting Threadline Plus")

Format per item: No. | Page | Section | Observed site | Replica | Fix needed | Priority

## Known differences (recorded honestly — not observation errors)

| No. | Page | Section | Observed site | Replica | Fix needed | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | All sections | Exact colours and fonts from the site stylesheet | Measured colour tokens used; fonts use generic serif / sans-serif families | None until licensed fonts are available | Medium |
| 2 | Homepage | Hero | Illustration of tall towers and mountains above pink clouds | CSS gradient / inline SVG landscape stand-in | Replace with original artwork if available | Medium |
| 3 | Homepage | Testimonial carousel | Quote carousel with arrows (other quotes not observed) | First quote static with arrows; arrows do not move the quote | Re-observe and click the arrows if needed; do not build slides from guesses | Low |
| 4 | Homepage | Testimonial / Team / Essay | Text cut at the screenshot edge (quote start, TJ Marlow sentence, essay quote) | Visible fragments kept as-is, not completed | None — fragments are incomplete in the observation | — |
| 5 | Homepage | PORTFOLIO | "Stealth" appears 4× with different descriptions | "Stealth" built 4× as-is | None — verbatim | — |
| 6 | Homepage | All sections | Nav hover colour change; card hover pale blue fill (rows 2, 3 unverified) | No hover effects built | Re-observe and verify hover if needed | Low |
| 7 | Homepage | All sections | Rows suspected to fade in on scroll (row 4); clouds suspected to drift (row 5) | Sections are static; no animation built | Re-observe if needed | Low |
| 8 | All | All | Homepage + separate essay page | One index.html; essay "Debuting Threadline Plus" as an internal view | Split into separate files if packaging allows | Low |
| 9 | Homepage | Footer | Footer repeats the hero illustration | Same CSS/SVG landscape stand-in as the hero | Replace with original artwork if available | Medium |

## Already matching the observed site (verified against the specification)

- All text verbatim, including "To miracles shaping humanity.", "Parables create the future.", every PORTFOLIO card (Mindvault to "Stealth" / "Consumer biotech"), Prior Investments (Bidcast to Labframe), the NOVA ARKHIP, TELLURA testimonial, the Wren Halvorsen and TJ Marlow profiles, Philosophies of Threadline Plus I–VI, the ESSAYS list, "Forge" / "Hackathon for your life's work" / "Coming Soon", "Say hello if you've made it this far", and the captured part of the essay "Debuting Threadline Plus".
- Navigation: "ABOUT" / "PORTFOLIO" / "TEAM" / "PHILOSOPHY" / "ESSAYS" / "PROJECTS".
- Motion §8A: 0 verified — all 6 rows unverified, duration "not recorded"; no animation built.

## Not yet observed (kept unobserved — not guessed)

- Click behaviour of the testimonial arrows and the content of other quotes.
- Click behaviour of ABOUT / PORTFOLIO / TEAM / PHILOSOPHY / ESSAYS / PROJECTS and "Read More." in the philosophies.
- Full content of the essay "Debuting Threadline Plus" beyond the captured fragments.
- Duration / easing of §8A rows 1–6 (not recorded).
- Tablet and mobile: not verified.
- Terminal values (nav 0.5/0.3 s; card overlay 500/300 ms; carousel 0.6/0.8 s + 9 s autoplay) live only in the Notes under §8A and do not fill §8A.
