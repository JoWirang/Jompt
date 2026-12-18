# Beacon Labs 28 — Utility-Scale Geothermal Energy Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds calm, corporate energy-company homepages with a large photographic hero, advantage grids and team directories.

## Goal
Build a 1:1 replica of the Beacon Labs 28 homepage (fictional, https://beaconlabs28.example): a developer of utility-scale geothermal power. One `index.html`, home page only. English copy verbatim; long paragraphs summarised.

## Rules
- Copy headings and names verbatim; long body copy is summarised, never invented. No prices, stats, testimonials or contact details.
- Colour and type in words only: white background, dark green text, green accents, pale blue placeholder boxes for team portraits. Wide display sans for headings, neutral sans for body. Generic font stacks only.
- Photos are labelled CSS placeholders (hero geothermal plant at sunset, team portraits, partner background). No `<video>`, no external resources.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Beacon Labs 28, utility-scale geothermal energy. OnePageLove gallery. Sub-paths return a 404: H3 "Page Not Found", "The page you are looking for doesn't exist or has been moved", "Go Home".

## §2 Header
Logo "Beacon Labs 28"; nav Home / About Us / Our Technology / Projects / Investors / News / Contact Us.

## §3 Hero
Photo panel (geothermal plant at sunset). H1 "Baseload Energy. Designed for the Future." Sub "Geothermal at Utility Scale". Summary: Beacon Labs 28 develops utility-scale geothermal projects for clean, always-available power with no carbon emissions and large economic opportunity. Buttons "Learn More", "Contact Us".

## §4 Demand
H2 "Demand for 24/7 power is growing faster than supply." Summary: continuous demand outpaces supply; geothermal is a firm, always-on source.

## §5 Clean Baseload Power
H2 "Clean Baseload Power"; H3 "Geothermal as a Source"; H3 "A Utility-Scale Power Source" (summarised explanations).

## §6 The Beacon Labs 28 Advantage
Six H3: "Firm Power with no CO2 Emissions", "Leverage Legacy Geothermal and Oil and Gas Supply Chains", "No Fuel Required", "Modular Building Blocks", "Minimal Surface Footprint", "Bipartisan Support".

## §7 The Beacon Labs 28 team
H3 "Board and Advisors": Darren Ashby, Brent Alder, Dov Farrow, Isaak Garner, Niall Goodwin, Gideon Hale, Hal Ramsey, Jules Sauvin. H3 "Key Management": Karin Dale, Mark Heller, Stellan Jonas, Sandro Marin, Ewan O'Neill, Shane Platt, Laila Richter, PhD, Rhea Royce, Jonah Shaw. Portraits are pale blue placeholders.

## §8 Careers
H2 "Interested in joining the team?" + button "Click below to explore open roles".

## §9 Partner CTA
H2 "Ready to partner on the future of geothermal?" + "Contact Us" over a background image placeholder.

## §10 Footer
"Clean Baseload Power", nav links + LinkedIn, "© 2026 Beacon Labs 28. All Rights Reserved."

## §8A Motion Table
| # | Motion | Timing | Status |
|---|---|---|---|
| 1 | Vertical scroll strip | 12s linear infinite | Verified |
| 2 | Colour transition | 0.3s ease-in-out | Verified |
| 3 | Opacity / transform | 0.2s / 0.7s | Verified |
| 4 | Background-colour | 0.2s cubic-bezier(.625,.05,0,1) | Verified |
| 5 | Smooth scroll | JS-driven | Verified |
| 6 | Hero image appears after first scroll; portraits load progressively | not timed | Verified |

## Responsive
Breakpoints 900px and 640px: advantage and team grids collapse to two then one column; nav becomes a menu button.

## What Does Not Exist
No prices, stats, testimonials or contact details.

## Build
One self-contained `index.html`, inline CSS and JS, generic font stacks.

## Verify
Headings and names verbatim; advantages in a six-card grid; team in two groups; reduced motion stops the scrolling strip.
