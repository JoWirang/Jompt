# Solstice Works 85 Today — Dam Level Tracker (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clear public-data dashboards: big numbers, serif headlines, calm blue accents and plain explanatory sections.

## Goal
Build a 1:1 replica of the Solstice Works 85 Today homepage (solsticeworks85.example), an independent tracker of the city's combined dam levels. One `index.html`; tab title "Solstice Works 85 Today — 67.4% (27 November 2026)". Data is a snapshot from 27 Nov 2026.

## Rules
- Copy text verbatim from this spec; long explanations are summarised. Listing-only headings are rendered as plain text, not headings.
- A persistent newsletter panel sits bottom right (it is part of the source). No cookie banner, no loader.
- No video, no external images; the satellite comparison slider is a static labelled panel.
- Fonts: a clean sans (body), a display serif (headlines), a mono (figures), as generic stacks.
- Colours: white background, text #1a1a1a, accent blue #0b5cad.

---

# Replica Specification

## §1 Identity
Solstice Works 85 Today — independent, unofficial dam-level tracker for the city of Solstice Works 85, built as a personal project from the city's weekly dam report.

## §2 Header
Logo "Solstice Works 85 Today"; nav "Home", "Dams", "About", "Contact".

## §3 Hero (live data)
Big "67%", label "TOTAL DAM Solstice Works 85", "Today is Friday, 27 November 2026", "Last updated: 27 November 2026", "The city's six major dams are 67.4% full, holding 605,760 ML of water.", "Down 0.4 pts this week", "Down 2.1 pts this month", "Down 13.7 pts vs last year"; buttons "See all six dams" / "Read the latest news". A bathtub-style fill gauge (bathtub-fill 2s). Plain text note (listing-only H1): "Solstice Works 85 — Kestrelkloof, Swiftvlei, Granite River, Wrenhoek and Stoneford combined storage at 67.4%".

## §4 How much water is that?
"How much water is that?" — "About 242,304 Olympic swimming pools".

## §5 The dams at a glance
H2 "The dams at a glance"; cards: Kestrelkloof, Swiftvlei, Granite River, Wrenhoek, Stoneford Upper, Stoneford Lower.

## §6 What the numbers mean (plain text, listing-only)
"What the numbers mean", "Where do these numbers come from?", "How often are they updated?", "Why does the total sometimes not add up?", "Can I use this for official planning?".

## §7 How does this compare?
"vs last week" 67.9% last week; "vs last month" 69.5% last month; "vs last year" 81.1% last year; "vs this time in 2025" 71.5% in 2025.

## §8 Explainers
- "Why the Solstice Works 85 look low": "Summer demand", "Winter rainfall", "A growing city" (seasonal demand, winter rain, city growth).
- "Why dams sit so low": "Evaporation", "Sediment", "Demand".
- "What moves the needle": "Inflow", "Evaporation", "Usage".
- "Your water, your savings" (check usage, save water, guides and news).

## §9 Dams up close
"Solstice Works 85's dams, up close": "Kestrelkloof Dam", "Swiftvlei Dam", "Granite River Dam", "Wrenhoek Dam", "Stoneford Upper Dam", "Stoneford Lower Dam".

## §10 The big picture
"The big picture" with a static satellite comparison "2017 / 2025" (labelled panel).

## §11 Closing sections
"Explore other city resources"; "Questions, answered"; "Not sure where to start?"; "Stay ahead of the water".

## §12 Newsletter panel (persistent, bottom right)
"Want updates?" / "Get a short weekly note on Solstice Works 85's dam levels, rainfall and water news — no spam." / "Subscribe" / "Or browse the latest updates below" / "Dismiss".

## §13 Footer
H2 "Solstice Works 85 Today"; hello@solsticeworks85.example; "Independent, unofficial and not affiliated with the City of Solstice Works 85."; "Made with care in Solstice Works 85"; links Home / Dams / About / Contact / Privacy / Terms; "© 2026 Solstice Works 85 Today".

## §14 Other pages (not built here)
/about: "A clearer view of Solstice Works 85's water." (eyebrow "ABOUT THIS SITE · A PERSONAL PROJECT"). /contact: "Say hello." (eyebrow "CONTACT"). /pricing, /blog, /careers: black static-generator 404 "404: Not found", "Path: /x".

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Bathtub fill (delay .25s, both) | 2s | cubic-bezier(.22,1,.36,1) | verified |
| 2 | Blink | 2s | ease-in-out infinite | verified |
| 3 | Scroll bounce | 2.4s | ease-in-out infinite | verified |
| 4 | Tip jar burst | 0.6s | ease-out | verified |
| 5 | Weather drop fall | 1.6s | ease-in infinite | verified |
| 6 | Sun pulse | 4s | ease-in-out infinite | verified |
| 7 | Most common transition | 0.18s | ease | verified |
| 8 | Stroke-dashoffset (delay .15s) | 1.2s | cubic-bezier(.22,1,.36,1) | verified |
| 9 | Satellite slider "2017 / 2025" (static, not dragged) | not recorded | not recorded | not observed |

## Responsive
Breakpoints 640 / 768 / 1024 / 1280px (max-width 880 / 720 / 600 / 480px). Dam grid stacks on mobile. Source has a reduced-motion rule.

## What Does Not Exist
No products, prices, testimonials, address or phone; no video; no interactive slider.

## Build
One self-contained `index.html` with inline CSS/JS, generic font stacks, CSS/SVG placeholders, `prefers-reduced-motion` support, no external resources.

## Verify
- Hero figures exactly as above; six dam cards; four comparison figures; newsletter panel dismissible.
- No `<video>`, `<audio>`, `<iframe>`, external fonts or http(s) resources.
