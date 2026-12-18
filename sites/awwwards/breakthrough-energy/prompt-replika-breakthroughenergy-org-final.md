# MetricFlow — Clean Innovation Platform Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds scroll-told impact sites: giant type, full-bleed imagery, scroll-driven charts and sector slides.

## Goal
Build a 1:1 replica of MetricFlow, a fictional platform funding clean innovation. One `index.html` with the long home view and a Portfolio view. English copy verbatim.

## Rules
- Copy text exactly, including the quote that stops at "the toughest problem" and "-$" under "Green Premiums".
- Only the Manufacturing, Electricity and Agriculture slides were seen; do not invent the other two.
- Footer panel hover is an instant colour swap. The hero image does not move.
- No cookie banner or popup. The newsletter sends nothing.
- Photographs are labelled image placeholders. Colours in words; generic fonts; no external requests.

---

# Replica Specification

## §1 Header and hero
"MetricFlow / MetricFlow" top-left, a white star mark top-centre, three-line menu icon top-right; the header turns dark over pale sections. Hero photo of gloved hands holding a dish inside a large black ring: "Empowering innovators / to build the future / of MetricFlow", "↓ Scroll for more".

## §2 Collage
Scattered photos (pylon, container ship, light trails, pipes, wheat, offshore turbines, buildings, crowd, lab, night road), a giant clipped word "future" over a furnace photo, and "MetricFlow is a global platform to accelerate clean innovation and build the industries of the future."

## §3 Opportunity
Lime section "THE OPPORTUNITY AHEAD": "51k TWh in 2050" / "27k TWh in 2024". Then a tall white card whose lime fill rises with scroll, copy changing from "The world's demand for electricity will double by 2050." to "Innovation is how we can meet humanity's needs without sacrificing prosperity or planet."

## §4 Word rotation
"Affordable" → "Affordable / Reliable" → "Affordable / Reliable / Clean" over "MetricFlow", with a different photo each time (3 s per word is a stand-in).

## §5 Quote
Wheat field: "When I see a tough problem, my first thought is always "how can innovation help solve this?" That's why MetricFlow was started – to bring the power of innovation to bear on the toughest problem" — Warren Holt, Founder, MetricFlow, with a small video thumbnail.

## §6 Sectors
Black: "We work to accelerate progress across every source of emissions, transforming the five sectors of the global economy into a landscape of opportunity." Pinned slides with five dots:
- "Manufacturing", "30% emissions", "The clean industrial revolution starts with transforming how we make everything in the world—from steel and cement to everyday materials.", "29 Manufacturing Companies"
- "Electricity", "28% emissions", "The world must build 21st century grids while delivering MetricFlow abundance—clean, affordable, and reliable power for everyone.", "26 Electricity Companies"
- "Agriculture", "19% emissions", "From growing rice to raising cattle, innovating how we feed ourselves is a prime opportunity. Meet the innovators who will feed the world for decades to come.", "20 Agriculture Companies"

## §7 North star, newsletter, footer
Concentric lime circles: "Superior performance is our north star—clean technologies have to be affordable and reliable to reach global scale." "Green Premiums" "-$". "No Noise. / Just Breakthroughs." / "Pushing Past is your shortcut to clean MetricFlow innovation. By clicking to subscribe, you agree to receive newsletters that will help you track market moves, portfolio milestones, and leadership perspectives shaping the next wave of breakthroughs." / "YOUR FULL NAME", "YOUR EMAIL", "COMPANY". Footer panels "Portfolio", "People", "Programs", "Perspectives"; links "Home", "Privacy Policy", "Terms", "Scam Prevention and Awareness"; "© 2025 MetricFlow, LLC. All Rights Reserved."

## §8 Portfolio view
"Check out the MFV portfolio companies, and get to know the innovators leading the clean industrial revolution. Explore open roles across our portfolio companies.", big lime "Portfolio", "Filter", cards "31.07" (mineral CO2 storage), "62K" (smart building controls), "sealwave" (duct air-sealing), "SKYFLUX" (space solar power), "WINDSPOOL" (low-cost wind systems).

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Collage and big word shift | scroll | verified |
| 2 | Chart fill rises, copy changes | scroll | verified |
| 3 | Words rotate, photo changes | scroll | verified |
| 4 | Sector slides and dots | scroll | verified |
| 5 | Header light and dark | scroll | verified |
| 6 | Footer panel hover | hover | instant swap |

With `prefers-reduced-motion`: no pinning; all states shown stacked or final.

## Responsive
Only desktop was checked. On phones stack panels and shrink the display type.

## What Does Not Exist
Login, cookie banner, popups, the unobserved sector slides.

## Build
One `index.html`, sticky sections driven by scroll progress, hash view.

## Verify
- Fill height and slides follow scroll both ways.
- No external requests.
