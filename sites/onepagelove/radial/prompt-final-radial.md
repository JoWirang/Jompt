# Ridgeline 352 — Science Infrastructure Landing Page (1:1 Replica Prompt)

## Role
Rebuild the Ridgeline 352 homepage as a faithful, self-contained single-file replica of the recorded observation (visual pass and terminal inspection, 29 Nov 2026, source recorded as https://ridgeline352.example). This is a reconstruction, not a redesign.

## Goal
Produce one `index.html` that reproduces the split dark-slate / teal hero, the fixed pill navigation, the about and programs blocks, the six opportunity areas, the careers list, the contact form and the footer, in the recorded order and with the recorded copy.

## Rules
- Use only this prompt and `spesifikasi-radial.md`; do not browse or copy source assets.
- Inline CSS and JavaScript only. No video, audio, iframes, external images, fonts, scripts or network requests. Imagery is CSS or inline SVG placeholders.
- Use a generic neo-grotesque system sans-serif stack; the named source font is not available.
- Do not invent prices, statistics, testimonials, email addresses, phone numbers or street addresses — none exist on the source.
- The form never submits.
- Support narrow widths, keyboard focus and `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Ridgeline 352 builds and funds shared infrastructure for science. It is presented as a division of Halden Group. Tab title on every page: `Ridgeline 352 — Science needs a new operating system.`
Palette tokens: `#1e1e1e` (dark text), `#344f51` (dark teal), `#c6e758` (lime asterisk), `#5e6a60`, `#3e5b63`, `#c7cdc8`; a dark slate hero panel and a blue logo mark.

## §2 Header
Fixed pill navigation that stays visible while scrolling. Blue asterisk logo + `Ridgeline 352` in blue. Links: `ABOUT`, `PROGRAMS`, `OPPORTUNITY AREAS`, `CAREERS`, `CONTACT`.

## §3 Hero
Split layout. Left: dark slate panel, large white H1 bottom-left `Science needs a new operating system.` and a `DISCOVER MORE` button (small blue square with a down arrow). Right top: abstract silver/teal strand image (placeholder). Right bottom: teal panel with a large lime asterisk. No sub-copy, tagline or second button.

## §4 About
H3 `ABOUT Ridgeline 352`. Summary: science is held back because tools, institutions and shared infrastructure have not kept pace; Ridgeline 352 builds and funds shared infrastructure for science, starting from what science needs.

## §5 Programs
H3 `Programs`. Summary: four core programs, with more in development; each tackles a different part of the bottleneck.
- `01.` `Prism` — the protein structure archive as a shared foundation model; structural biology data as a usable shared foundation; a collaboration funded and coordinated by Ridgeline 352. Links `VIDEO OVERVIEW`, `LEARN MORE`, `PRISM.EXAMPLE`.
- `02.` `The Stacks` — scientific publishing was not built for machines, open collaboration or the speed of modern research; experiments with sharing research and measuring downstream use. `LEARN MORE`, `STACKS.EXAMPLE`.
- `03.` `Open Kinetix` — predicting how small molecules behave in the body is fundamental to drug development, yet models and data are limited; Ridgeline 352 supports data generation and a platform. `LEARN MORE`, `OPENKINETIX.EXAMPLE`.
- `04.` `The Deliverome project` — precision medicine depends on delivering therapies to the right cells, yet most powerful therapies cannot reach them; the project will measure the data needed for delivery at scale. `LEARN MORE`, `DELIVEROME.EXAMPLE`.

## §6 Opportunity areas
H2 `Opportunity areas` + summary (six areas Ridgeline 352 is pursuing or exploring). Each with `LEARN MORE`:
`Foundations of AI for science`; `Open computational biology`; `AI-designed small molecule therapeutics`; `A unified theory of AI and science`; `Building a scientific commons`; `New modalities`.

## §7 Careers
`Careers` as large display text (not a semantic heading) followed by `(6)`. Summary: Ridgeline 352 is hiring; six full-time roles, all at `Bayview HQ`. Roles, each tagged `Bayview HQ` and `Full Time`:
`Halden Resident`; `General Prism Job Application`; `Principal/Senior Scientist, Ensemble–Function Mapping`; `Scientific Writer, Life Science (Ridgeline 352)`; `Principal/Senior Scientist, Structural Data Representation`; `Software Engineer, Biomolecular Structure Software`. Link `View all roles`.

## §8 Contact and footer
H3 `Contact`, link `Email Ridgeline 352` (no address shown), copy `If you are interested in joining us as a funder, collaborator, or team member, we would love to hear from you.` Form fields `Your name`, `Your email`, `Message`, button `Submit` (not sent).
Footer: `Ridgeline 352`; `Ridgeline 352 is a division of Halden Group`; links `About`, `Programs`, `Opportunity areas`, `Careers`, `Contact`, `TERMS & PRIVACY POLICY`; `© 2026 Ridgeline 352. ALL RIGHTS RESERVED.` No email, phone or address.

## §8A Motion Table

| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Site transitions | 0.2–0.4 s | ease / cubic-bezier(.25,.1,.25,1) | Verified |
| 2 | Site keyframes | none (22 `f-*` keyframes belong to a lightbox library only) | — | Verified |
| 3 | Site `animation` declarations | none | — | Verified |
| 4 | Loading splash: dark teal screen + lime asterisk on every load | not recorded | not recorded | Verified |
| 5 | Loader element in raw HTML | none | — | Verified |
| 6 | Header pill | position: fixed | — | Verified |
| 7 | Other motion | none observed | — | Verified |

## Responsive
Hero stacks vertically on narrow screens; program and opportunity grids collapse to one column; nav wraps into a compact pill. The source honours `prefers-reduced-motion: reduce` (3 rules).

## What Does Not Exist
No products, prices, statistics or testimonials. No video or iframes (`VIDEO OVERVIEW` is only a link label). No email address, phone or street address. Sub-pages (/pricing, /about, /blog, /contact, /careers) show the identical homepage hero with no redirect and no 404.

## Build
One self-contained `index.html`: fixed pill header, split hero with SVG strand placeholder and lime asterisk panel, sections in the order above, a short splash on load (skipped under reduced motion), inert form.

## Verify
Copy matches this prompt verbatim; section order matches; no external requests; the splash disappears quickly; layout works at 360 px; reduced motion disables transitions.
