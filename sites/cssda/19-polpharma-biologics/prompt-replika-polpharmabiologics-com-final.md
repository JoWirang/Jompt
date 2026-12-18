# ArcadeNine Two — Biosimilar Company Profile (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer for corporate and life-science websites (information hierarchy, data tables, accessibility). You rebuild the ArcadeNine Two homepage (arcadeninetwo.example) 1:1 from the specification below.

## Goal
One self-contained homepage for a pure-play biosimilar developer and manufacturer: pinned chain-link pill nav, teal gradient hero with glass bubbles, stat row, "What we do" pillars, "The Lifecycle", a pipeline table, "The Team", "Insights", "Careers" and a footer. All hex values are visual estimates.

## Rules
- Copy text verbatim, including dates (dd/mm/yyyy), footnote asterisks and the em-dash patterns.
- Stats "2" and "12+" are static text — not animated counters. No preloader.
- The Lifecycle shows all four steps and their sub-items at once — it is not an accordion.
- Detail pages (pipeline programs, insights) are linked but not built.
- Add nothing: no forms, popups, cookie banner, newsletter, login, video, language or theme toggle.
- Headings are a large light serif; body and nav are small clean sans. Do not make headings bold.
- Photos (vials, team) are replaced by CSS stand-ins of the same composition.

---

# Replica Specification

## §1 Identity
ArcadeNine Two — arcadeninetwo.example — company profile of a global biosimilar developer and manufacturer; multi-page. Gallery "About": "ArcadeNine Two is a pure-play biosimilar company with an international track record." Gallery award: Website of the Day, 3 Nov 2026; final score 8.52 (UI 8.63, UX 8.45, innovation 8.47, 16 votes). Category: Services. Tags: Animated, Fullscreen, Parallax. English only, light theme.

## §2 Palette and Type
Hero gradient dark teal ~#0B3D3A at the edges to aqua ~#2E8C84 in the centre, white type, large translucent glass bubbles. "Contact" pill red ~#D92B2B–#E53935. Lower sections white ~#FFFFFF and very pale aqua ~#EAF6F3 with dark teal headings ~#0C3B38; status grey ~#6B7A78.

## §3 Header and Hero
- Header: logo "ArcadeNine Two"; connected pill nav Company (hover dropdown: About us, What we do; caret flips to "^"), Pipeline, Partnerships, Insights, Careers; red pill "Contact". Stays pinned on scroll.
- Hero: "Biosimilarity isn't discovered. It's engineered." / "Precision in every molecule." / label "OUR PURPOSE" / "We develop, manufacture, and deliver affordable biosimilars — with our partners, for patients worldwide." Bubbles do not drift at rest; on scroll the hero bubble zooms (grows) while the hero stays pinned-ish.

## §4 Stats and What We Do
- Stats: "2 — Approved biosimilars"; "12+ — Years of ArcadeNine Two expertise"; "Global — GMP · FDA · EMA · ICH"; "Operating from — Altmoor, Helvaria"; "Commercial Reach — EU · US · Emerging markets".
- "What we do": "We turn complex science into dependable medicines. Every step — from molecule to patient — is designed, built and delivered in-house."
- Pillars: 1 Cell Line Development — "Stable, high-yield cell lines engineered for long-term production." / 2 Process Development — "Robust, scalable processes that perform from lab to commercial scale." / 3 Clinical Development — "Trial design and execution that prove similarity with confidence." / 4 Commercial Manufacturing — "GMP production at scale, with quality built into every batch."

## §5 The Lifecycle
1 From science to structure (1.1 Sequence defined, 1.2 Structure mapped, 1.3 Expression tuned) · 2 From structure to process (2.1 Purification locked, 2.2 Formulation stable, 2.3 Scale-up validated) · 3 From process to proof (3.1 Trials designed, 3.2 Similarity demonstrated, 3.3 Regulators engaged) · 4 From proof to patients (4.1 Approval secured, 4.2 Launch prepared, 4.3 Access delivered).

## §6 Pipeline
Columns: Molecule, Reference product, Indication, Stage, Partners.
- Ranibizumab — Refavio — Ophthalmology — Commercialized* — Orvane / Meridian Pharma / Kalyx / TALVO
- Natalizumab — Neurelle — Neuroimmunology — Commercialized** — Orvane Global
- Vedolizumab — Gastrova — Gastro — Filed — Halden Kabe / Meridian Pharma
- Ocrelizumab — Myelora — Neuroimmunology — In development — TALVO / Meridian Pharma / Lumbra
- Guselkumab — Dermaxa — Immunology — In development — Meridian Pharma
Footnotes: "* First biosimilar of Refavio approved in the EU." / "** First biosimilar of Neurelle approved in the EU." / "*** In development."

## §7 Team, Insights, Careers, Footer
- Team: Elias Varga — SVP, Business Development & Strategy; Nora Lindqvist — Chief Scientific Officer; Owen Marsh — VP, Business Development; Ines Duarte — Head of Regulatory Affairs; Clara Weiss — Head of Medical Affairs; Felix Moreau — Head of Manufacturing; Adrian Kole — Head of Quality.
- Insights: "09/07/2026 — ArcadeNine Two and Talvo sign licensing agreement for Myelora biosimilar"; "03/06/2026 — Northtrial CRO to run Phase 1 trial of ArcadeNine Two' Myelora biosimilar"; "22/05/2026 — ArcadeNine Two and Tavern Health sign licensing agreement".
- Careers: "Want to build the future of ArcadeNine Two with us?" / "Explore open roles".
- Footer: "ArcadeNine Two — Global Biosimilar Developer & Manufacturer", "Office — Lindhaven, Helvaria", "hello@arcadeninetwo.example", "Made by Studio Lumen"; legal: Cookie center, Terms of use, Imprint, Privacy policy, Cookies policy, Code of conduct, Third-party code of conduct.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Instant hero | load | Hero visible immediately, no preloader | Verified |
| 2 | Bubbles at rest | idle | No drift | Verified |
| 3 | Static stats | load | No count-up | Verified |
| 4 | Hero bubble zoom | scroll | Bubble grows as you scroll; very smooth scrolling | Verified |
| 5 | Pinned pill nav | scroll | Stays at top | Verified |
| 6 | Company dropdown | hover | About us / What we do pills appear, caret flips | Verified |
| 7 | Section reveals, other hovers | scroll/hover | Not observed — keep subtle or none | Unobserved |

## Responsive
Not verified. On small screens collapse the pill nav into a horizontal scroll row, stack stats two per row, make the pipeline table horizontally scrollable.

## What Does Not Exist
No forms, popups, cookie banner, newsletter, login, cart, video player, language switcher, dark mode, pagination or back-to-top on the homepage.

## Build
Single `index.html`, inline CSS/JS, generic serif/sans stacks, CSS radial-gradient glass bubbles, semantic `<table>`, `prefers-reduced-motion` disables the bubble zoom.

## Verify
Strings present: "Biosimilarity isn't discovered. It's engineered.", all five stats, four pillars, the Lifecycle items, five pipeline rows and footnotes, seven team members, three insights, "Explore open roles", "hello@arcadeninetwo.example"; no external requests.
