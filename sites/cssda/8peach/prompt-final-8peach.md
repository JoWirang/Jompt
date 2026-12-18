# Vespera Digital — Brand Marketing Agency (1:1 Replica Prompt)

- **URL:** https://vesperadigital.example
- **Site type:** brand marketing agency (homepage + about + contact; pricing/blog/careers are 404)
- **Observed:** 29 Nov 2026 (visual + terminal inspection)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds websites 1:1 without adding, removing or "improving" anything.

## Goal
Rebuild the Vespera Digital homepage exactly as specified below — white page, peach accent, sticky header, layered H1, stats, projects, services, reviews, awards, FAQ and footer.

## Rules
1. Copy text verbatim, including case and arrows ("COLLABORATE ↘").
2. No prices on the homepage. FAQ answers were not observed — show questions only. Testimonial quotes were not verified — show names only.
3. Keep the sticky header (it turns translucent grey on scroll) and the two marquees.
4. Replace photos and the project video with peach gradient panels and note it in the report.
5. Do not invent unrecorded durations; use the measured ones in §8A.

---

# Replica Specification

## §1 Identity
- Tab title: "Vespera Digital — Brand Marketing Agency".
- Colours (measured): white background #fff; text #110e0c / #000; peach accents #f06f2c and #fe813f; greys #555, #9f9c9b.
- Type: one geometric sans for everything; uppercase display headings.

## §2 Header (sticky)
Logo "Vespera Digital" left; nav "Home", "About us", "Services", "Projects", "Reviews", "Contact us"; right "EN" (underlined) "UA" and button "COLLABORATE ↘".

## §3 Hero
- Service row with peach icons: "BRAND STRATEGY", "BRAND IDENTITY", "WEB DESIGN", "DEVELOPMENT", "PACKAGING DESIGN" (marquee, 30s linear, reverse).
- Layered H1 "BRAND MARKETING AGENCY Vespera Digital".
- Sub-copy: "We're a brand marketing agency that builds brands from scratch and guides them through growth, market entry, and transformation."
- Client logo strip (40s linear loop, cut off at the right edge): BRIGHT DESK, HUEFUL HOUSE, L'Atelier Moods, ЗЕЛЕНИЙ ДВІР, ORVEX, KLR studio, DECORA.
- Centre caption "( WHERE IT BEGINS )".

## §4 "Everything starts with a sketch"
Stats: "77+" DIGITAL PROJECTS / "7+" YEARS OF EXPERIENCE / "98%" LOYAL CLIENT BASE / "8+" INDUSTRIES / WORLDWIDE COLLABORATIONS / FROM STRATEGY TO LAUNCH.

## §5 "ABOUT US"
Short statement — not ordinary design or standard marketing; strategy first, then product, brand and a growing business — beside a video panel with "Toggle playback" / "Toggle sound".

## §6 "Projects"
8 cards: ORVEX (Brand identity), L'atelier Moods (Website Design), BRIGHT DESK (Brand strategy), KLR STUDIO (Packaging design), PIK Concept (Brand book), ORLOV.SOLUTIONS (Website design & development), AIRNEST (Packaging concept & design), ORVEX (Branding). Counter "01 / 08", link "More projects".

## §7 "SERVICES" and "WHY CHOOSE US"
- Five services as above, each with a short summary.
- Why choose us: "Strategy Before Creative", "Systems, Not Elements", "Built to Last", "Ideas That Become Assets".

## §8 "Trusted by clients"
Names: Anonymous (Executive, PIK CONCEPT), Mira Calloway, Oksana Brill, Nadia Fenwick, Stefan Orlov, Larisa, Олена Мирна, Taras Velyk. Counter "Review 2 / 8", link "More reviews".

## §9 "Our Awards & Recognitions"
FolioNet Top 1% 2025–2022 · RateHub Top 1000 Global · The Ledger Most Reviewed Global Leader · Award Gallery Website of the Day · Web Honours Site of the Day · Site Laurels of the Day.

## §10 "FAQ" and "PEACH WITH US"
- Six questions, answers not observed.
- "Email:", "Phone (Ukraine):", "Phone (US, CA):", "Want your business to grow or need more information?", "Contact our care team at hello@vesperadigital.example", button "GET A FREE BRAND CONSULTATION".

## §11 Footer
Columns "Based in" / "Services" / "Company" / "Industries" / "Contact"; "We build brands designed to grow, scale, and enter new markets."; hello@vesperadigital.example; +38 000 555 01 20; +1 555 010 3176; Toronto / Odesa / Warsaw; rating 5.0; "©2024–2026 Vespera Digital"; "Privacy Policy"; "Follow us on social media". Floating "Ask AI Assistant" button bottom right.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | clients-strip-loop | 40s | linear, infinite | verified |
| 2 | hero-marquee-loop | 30s | linear, infinite, reverse | verified |
| 3 | psm-* brand/pixel/stem | 4.286s | linear / cubic-bezier(.4,0,.2,1) | verified |
| 4 | pmd-draft-* sketch | 6s | linear, infinite | verified |
| 5 | transform / opacity transitions | .4s / .3s | ease | verified |
| 6 | hero loader element | not recorded | — | present in markup |
| 7 | Sticky header | — | — | observed |

## Responsive
Only desktop was observed. Stack grids to one column on narrow screens. The source ships prefers-reduced-motion rules (6) — honour them.

## What Does Not Exist
No pricing on the homepage, no cookie banner, no newsletter popup, no sign-in. /pricing, /blog and /careers show the same 404: "404" / "This page is out of season. The one you are looking for doesn't exist or has been moved." / "BACK HOME".

## Build
Self-contained index.html with inline CSS/JS, gradient imagery, generic font stack, no external requests.

## Verify
Scroll replica and source side by side; list differences by section with priority.
