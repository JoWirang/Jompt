# Kestrel Works One — Carbon Measurement Technology Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark scientific product pages: oversized bold headings, pale-green label pills and clean data tables.

## Goal
Build a 1:1 replica of Kestrel Works One, a fictional atmospheric carbon-measurement company, as it was actually seen: a home view that never leaves its loading screen, and a fully rendered aMRV page. One `index.html`.

## Rules
- The home view shows only the black loader with a small white hexagonal leaf mark. Do not display any home-page copy.
- Keep the original quirks: "PREASSURE", "aMRV isn’t Just Better —It’s the Benchmark", "Made by ++", and the steps listed 04, 03, 02, 01.
- Keep both frequency claims ("every 10 seconds" and "every 30 minutes"); do not reconcile them.
- No prices, cookie banner or forms. No animation was confirmed on the aMRV page.
- The sensor photo is a labelled image placeholder. Words for colours, generic fonts; no external requests.

---

# Replica Specification

## §1 Home (loader)
Full black screen with the white hexagonal leaf. It never disappears; clicking it opens the aMRV page.

## §2 aMRV hero
"Atmospheric MRV", pale-green pill "OUR TECHNOLOGY", placeholder of a stack of dark sensor discs, "The Gold Standard of Carbon Measurement Operationalized", "Kestrel Works One brings the gold standard of carbon accounting—Atmospheric Monitoring, Reporting, and Verification (aMRV)—into real-world use.", "Scroll to discover".

## §3 The result
"THE RESULT — Real-Time, Defensible Data that Turns Climate Ambition into Measurable Performance." / "Built on WCA-Trusted Science, aMRV isn’t Just Better —It’s the Benchmark" / "What is aMRV & Why It Matters" / "Flawed inputs create data gaps and unverifiable claims." / "Kestrel Works One’s aMRV replaces estimation with evidence—capturing real-time GHG exchange through continuous, ecosystem-level measurement for climate strategies that can’t afford guesswork."
Pillars: "CONTINUOUS MONITORING — Sensor-based observation updated every 10 seconds"; "REGULATORY-GRADE REPORTING — Ecosystem-specific outputs aligned with global standards"; "TAMPER-PROOF VERIFICATION — Algorithmic processing, blockchain-secured, audit-ready".
Table: "MAIN TOWER / SENSOR TYPE / LAST MEASUREMENT": CO₂ "-1.042 ΜMOL M⁻² S⁻¹", H₂O "0.11 MM/H", CH₄ "803.4 NG M⁻² S⁻¹".

## §4 How it works
"Kestrel Works One’s aMRV Replaces Estimation with Evidence—Meeting Scientific and Regulatory Standards with Precision." / "Kestrel Works One’s Platform Extends from Field to Forest—Delivering Accuracy at Any Scale." / "HOW DOES AMRV WORK?"
- 04 "Seamless Scaling Across Landscapes — Field calibration and algorithms scale data—delivering site-specific carbon metrics."
- 03 "Precision-Calibrated Tower Coverage — Tower height is optimized to measure broad, representative ecosystem-level flux footprints up to hundreds of hectares."
- 02 "Gold-Standard Quantification — GHG exchange is calculated every 30 minutes using Eddy Covariance technology."
- 01 "High-Frequency Atmospheric Monitoring — Kestrel Works One’s towers record GHG signals 10x per second—capturing continuous ecosystem data."
Labels "FLUX PROCESSING / CARBON DIOXIDE FLUX / SOIL TEMP / PREASSURE".

## §5 Audiences and benefits
"Legacy MRV Frameworks Leave Too Much to Chance." / "FOR DEVELOPERS — Enables Credit Issuance Tied to Real Ecosystem Performance" / "FOR CORPORATIONS — Delivers Defensible Data for Insetting, Scope 3, and BVCM Strategies" / "BENEFITS — Why aMRV Is Trusted By Science and Stakeholders": 01 "SCIENTIFICALLY DEFENSIBLE — Based on WCA-aligned instruments and protocols for real-time data points"; 02 "OPERATIONALLY ACTIONABLE — Strategy and regulatory reporting-ready with regular 30-minute updates"; 03 "TAMPER-PROOF & TRANSPARENT — Blockchain-backed records—immutable from collection to compliance"; 04 "ECOSYSTEM-LEVEL PRECISION — Tracks complete carbon exchange across soil, vegetation, and atmosphere"; 05 "SCALABLE BY DESIGN — From single hectares to full regions—enterprise-grade carbon data at any scale".

## §6 Footer
"Port Ellery, Northmere", "Valmarin, Westland"; "SOLUTIONS / NATURE-BASED / SUPPLY CHAIN / OUR TECH / AMRV / BLOCKCHAIN / LINKEDIN / INSTAGRAM / RESOURCES / NEWS & MEDIA / RESEARCH & INSIGHTS / CASE STUDIES / LEGALS / PRIVACY POLICY / TERMS OF USE"; "© 2025 Kestrel Works One - All rights reserved"; "Made by ++".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Loader that never clears | load | verified |
| 2 | aMRV page renders at once | load | verified |
| 3 | Home to aMRV navigation | click | verified |
| 4 | Scroll animation on either page | scroll | unverified (not built) |

## Responsive
Only desktop was observed. Under 800px stack pillars, steps and benefits.

## What Does Not Exist
Prices, cookie banner, forms, cart, login, visible home-page content.

## Build
One `index.html`, loader overlay as the default view, hash view `#/amrv`.

## Verify
- No home copy is visible; step numbers run 04 to 01.
- No external requests.
