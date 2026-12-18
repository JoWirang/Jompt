# Sable & Co Nine — Brand Architecture & Spatial Design Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds loud, poster-like studio sites: giant yellow wordmarks on black, full-bleed sections, pill buttons and endless marquees.

## Goal
Build a 1:1 replica of the Sable & Co Nine homepage (sableconine.example), a fictional studio for brand architecture, interior design and live experience based in Harbor City & Lindmark. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`), one long page.

## Rules
- Copy text verbatim; do not add sections, pages, forms, popups or newsletters beyond this specification. The source does show a persistent cookie notice; keep it.
- Colours (visual estimates): black `#000000`, white `#FFFFFF`, bright yellow `#FFDD00` (hero wordmark, starburst, contact band), deep navy `#1B2A6B` (services), pale blue `#BFD4F5` (organic blob), gold `#D9A441` and purple `#7A4FA3` (geometric shapes).
- Type: very large, bold, condensed uppercase sans for headings; regular sans for body; a yellow handwritten script for "about us.". Generic font stacks only.
- Photos become CSS gradient panels with the same composition; client logos become plain wordmarks of fictional clients.
- Durations were not measured: choose natural values and do not claim them as measured.
- Respect `prefers-reduced-motion` (stop marquees and the rotating headline).

---

# Replica Specification

## §1 Identity
Brand "Sable & Co Nine" with ®, an interlocking plus mark. Studio for brand architecture, interior design and live experience. Observed on desktop 1919×998, 27 Nov 2026. The five probed paths (/pricing, /about, /blog, /contact, /careers) show a plain white builder 404: "Page not found", "This page doesn't exist or has moved.", grey button "Back to home".

## §2 Header / Hero (black)
White logo top-left; white pill buttons top-right "WORK", "ABOUT", "JOBS". Giant yellow wordmark "Sable & Co Nine" cropped at the top and bottom of the viewport. Rotating headline "Sable & Co Nine Studio for interiors that last / thumb-stopping events / brand experiences in real life / outstanding spatial design". Bottom-left caption "Sable & Co Nine — Brand Architecture & Spatial Design Studio"; bottom-right "Harbor City & Lindmark". A yellow starburst on the right edge. Persistent cookie notice bottom-right: "We use cookies to personalize content, run ads, and analyze traffic. Read our Privacy Policy." with button "Okay".

## §3 Featured Image
Full-bleed photo of a branded booth with huge letters "NORTHPAY", caption "brand and product activations".

## §4 Intro (white)
Heading "From concept to execution. Ideas become spaces. Spaces become experiences." Copy "We are a Harbor City & Lindmark based studio for brand architecture, interior design and live experience — merging strategy, design and execution into one seamless process." Two photos beside it (event booth interior, warm interior with people).

## §5 Services (navy)
Heading "360° FULL SERVICE", copy "or just the degree you need." and "From the first spark to the finishing touches, we shape our process around your vision." A row of abstract shapes (gold circle, purple half circle, blue and gold verticals). Seven services inside a big pale-blue organic blob: "Brand Architecture", "Event & Brand Experiences", "Interior & Spatial Design" (bold black, active), "Retail & Hospitality", "Workplace & New Work", "Brand & Product Activations", "Strategy & Consulting".

## §6 Work — "WORK DONE"
Huge heading "WORK DONE". Black client strip (marquee): "fernwell", "KOVAR", "Intermate.", "Hollenbrau", "ClipStream", "Facet", "LUMENTA", "Solaro." and "VAULT". Five slightly rotated project cards: "FACET SUMMIT 2025" (Trade Shows), "DOJO" (Interior Design), "REFORMA x PEOPLE PEOPLE" (Interior Design), "CLIPSTREAM AWARDS" 2024 (Live Experience), "FERNWELL BUS" 2024 (Brand and Product Activations); button "More projects".

## §7 Social Banner
Repeating strip: "More Projects on Photogram", "More Inspiration on ClipStream", "More Information on WorkLink".

## §8 About Teaser (black)
"At Sable & Co Nine, we design spaces where brands take shape in the real world. From workplaces and retail to live experiences, we turn ideas into environments that people remember." Button "Learn more" and yellow script "about us.".

## §9 Contact Banner (yellow)
Giant black "GET IN TOUCH" where the "O" of "TOUCH" is a starburst; marquee "Get in touch — let's create spaces together."; button "GET IN TOUCH".

## §10 Footer (black, very tall)
Logo top-left, "WORK", "ABOUT", "JOBS" top-right; column "Links": "Contact", "Jobs", "Imprint", "Privacy Policy", "Cookie Settings"; three social icons bottom-left; "©Sable & Co Nine 2026", "Harbor City – Lindmark".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Loader | Load | None; hero appears immediately | Not present |
| 2 | Rotating hero headline | Auto | Phrases swap with a vertical slide | Verified |
| 3 | Client logo marquee | Auto | Infinite horizontal loop | Verified |
| 4 | GET IN TOUCH marquee | Auto | Infinite loop | Verified |
| 5 | Social strip marquee | Auto | Infinite loop | Verified |
| 6 | Card tilt / reveal | Scroll | Cards rotate slightly and fade up | Not verified |
| 7 | Service highlight | Hover | Item turns bold black, 200ms ease | Not verified |

## Responsive
Only desktop was observed. Under 800px: hero wordmark scales with viewport width, cards stack one per row, services list stays inside the blob.

## What Does Not Exist
No loader, no video player, no carousel controls, no contact form, no newsletter, no prices.

## Build
Single `index.html`, inline CSS and JS; gradients for photos; inline SVG for the logo mark and starburst; links use `#`.

## Verify
Headline rotates; three marquees loop; cookie notice dismisses on "Okay"; no external requests; reduced motion freezes motion.
