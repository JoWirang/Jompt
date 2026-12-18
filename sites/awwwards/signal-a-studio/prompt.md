# SyncHarbor Nine — Interface & Experience Design Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds severe, minimal editorial studio portfolios: off-white ground, black ink, thin rules, mixed bold sans / light serif / small mono type and hover-driven case previews.

## Goal
Build a 1:1 replica of the SyncHarbor Nine site (fictional, https://syncharbornine.example): an award-winning interface and experience design studio. One `index.html` with the home page and an About view (opened from "ABOUT THE STUDIO →", with a way back). English copy verbatim.

## Rules
- Copy text verbatim, including capitals and the source's quirks ("CRAFTMANSHIP", "BUILD FOR THE LASTING IMPACT", no full stop after the footer call line).
- Colour and type in words only: near-white / off-white ground, black text and thin black rules; colour appears only inside project imagery. Three type characters: small all-caps monospace (labels, nav, lists), very large bold all-caps sans (keywords, brand), large light serif with serif italic (other hero words, project names, statement, marquee). Generic font stacks, invented hex values.
- The showreel is a framed placeholder labelled "SHOWREEL" / "2026" / "COMING SOON" with no play controls. No `<video>`.
- No cookie banner, no forms, no login. No external resources. Imagery is CSS / inline SVG placeholders.
- Every hover effect needs a tap/keyboard equivalent and respects `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
SyncHarbor Nine, interface & experience design studio. Desktop observed (1919×998).

## §2 First-load header (before scrolling only)
"SyncHarbor Nine" (bold sans, left), "( S—A STUDIO )" (mono, centre), live clock in the "00 46 CET" format with "UTC/GMT +1", "LISBON", "OSLO" (mono, right), "MENU" (far right). After scrolling it is replaced by a pinned full-width nav table: "HOME / CASE STUDIES / ARCHIVE / ABOUT / CONTACT / FOLLOW".

## §3 Hero
Four-line headline mixing bold sans and light serif: "SyncHarbor Nine IS AN AWARD-WINNING INTERFACE & EXPERIENCE DESIGN STUDIO SPECIALIZED IN CRAFTING BESPOKE DIGITAL PRODUCTS." Fragmented mono subline split across narrow columns: "PURPOSE-LED CRAFTMANSHIP TAILORED TO CONNECT WITH YOUR AUDIENCE BUILD FOR THE LASTING IMPACT".

## §4 Showreel
Large black-framed box (pink 3D scene placeholder: pagoda, lucky cat, cherry blossom), labelled below "SHOWREEL" / "2026" / "COMING SOON".

## §5 Case Studies
"CASE STUDIES" — "BELOW, YOU CAN EXPLORE A SELECTION OF PROJECTS WE TAKE PARTICULAR PRIDE IN." Six tall rows: number, project name, "NOTABLE RECOGNITIONS" list, "PROJECT SCOPE" list.
- A — 1 MIRA HOLLOWAY — "GALLERY ONE: HONORABLE MENTION", "SITE ATLAS", "CSS LAUREL: SITE OF THE DAY" — "ART DIRECTION", "WEB DESIGN", "BRANDING", "WEB DEVELOPMENT"
- A — 2 LIVHAUS — "SITE ATLAS", "FOLIOHUB" — "ART DIRECTION", "BRAND DESIGN", "WEB DESIGN", "WEB DEVELOPMENT"
- A — 3 ADA KESTREL — "GALLERY ONE: SITE OF THE DAY", "SITE ATLAS", "MUSEFEED", "IT'S RATHER GOOD" — "ART DIRECTION", "WEB DESIGN", "WEB DEVELOPMENT"
- A — 4 TKTK — "RED LINE DESIGN AWARD", "A'FORM AWARD", "IF FORM AWARD" — "ART DIRECTION", "PRODUCT DESIGN"
- A — 5 ABRASIVE — "SITE ATLAS", "GALLERY ONE: HONORABLE MENTION" — "ART DIRECTION", "WEB DESIGN", "WEB DEVELOPMENT"
- A — 6 PIOTR TAMARA — "SITE ATLAS", "GALLERY ONE: SITE OF THE DAY" — "ART DIRECTION", "WEB DESIGN", "WEB DEVELOPMENT"
Then full-width link "EXPLORE SyncHarbor Nine ARCHIVE →".

## §6 About statement
Very large serif: "SyncHarbor Nine BUILDS METICULOUSLY CRAFTED DIGITAL EXPERIENCES THAT ELEVATE YOUR CREATIVE VISION, HELPING YOUR BRAND THRIVE IN A CROWDED WORLD." A horizontal rule follows the brand name; a small wireframe globe sits between "CROWDED" and "WORLD".

## §7 Industry Recognitions
"INDUSTRY RECOGNITIONS", list in the right half only: "GALLERY ONE SITE OF THE DAY × 4", "GALLERY ONE HONORABLE MENTION × 7", "RED LINE DESIGN AWARD WINNER - APP DESIGN", "A’ FORM AWARD BRONZE WINNER - INTERFACE DESIGN", "IF FORM AWARD BEST APP DESIGN", "FOLIOHUB × 6", "FOLIOHUB FOLIOHUB MAIN PAGE", "SITE ATLAS × 6", "IT'S RATHER GOOD FEATURED", "CRAFT ARTS FEATURED". Link "ABOUT THE STUDIO →".

## §8 Footer
Sitemap table "HOME" (black dot), "CASE STUDIES", "ARCHIVE", "ABOUT", "CONTACT", "FOLLOW". Row "FOLIOHUB" / "LISBON — OSLO" / "PRIVACY POLICY". Row "SyncHarbor Nine", "HOME / CASE STUDIES / ARCHIVE", "ABOUT / CONTACT", "SCHEDULE A DISCOVERY CALL". Mono blocks: "SyncHarbor Nine IS AN AWARD-WINNING INTERFACE & EXPERIENCE DESIGN STUDIO SPECIALIZED IN CRAFTING BESPOKE DIGITAL PRODUCTS." and "SCHEDULE AN INTRODUCTORY CALL TO DISCUSS YOUR NEXT IDEA AND LEARN MORE ABOUT HOW WE CAN HELP WITH YOUR PROJECT". Giant marquee cropped at both edges repeating "S—A" and "SyncHarbor Nine" in bold sans, serif and serif italic.

## §9 About view
"Our mission is to methodologically understand what is known, so that the new ideas can bravely express the meaning found in unknown." / "At the intersection of Art Direction and Product Design, SyncHarbor Nine blends creativity with strategic intent." Services "Art Direction", "Product Design", "Development", "Release", "Support". Phases "A — Discovery", "B — Definition", "C — Design". "We prioritize measurable impact on our client's goals but we also appreciate the value of the recognition that comes from releasing well-crafted work into the world."

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load / back to top | Mono text, hero subline | Text scramble from random glyphs to copy | Verified | not recorded; use 0.8 s |
| 2 | Hover / scroll-active | Case row | Floating preview follows cursor X, above cursor | Verified | use 0.4 s ease |
| 3 | Hover / scroll-active | Large project display name | Appears overlapping preview | Verified | use 0.4 s |
| 4 | Scroll | Header | First-load header swaps for pinned nav table | Verified | instant |
| 5 | Idle | Footer marquee | No movement seen in 4–10 s | Not verified | static |
| 6 | Hover | Recognition rows | No change | Verified | — |
| 7 | Time | Clock | Advances each minute | Verified | 60 s |

## Responsive
Desktop only observed. Under 1024px case rows stack into one column, preview shows inline on tap, nav table wraps.

## What Does Not Exist
Playable video, accent colour, cookie banner, forms, login, client-type labels.

## Build
One `index.html`, inline CSS/JS. Scramble via requestAnimationFrame, mousemove-driven preview, IntersectionObserver for the active row on scroll, hash view for About. `prefers-reduced-motion` disables scramble and preview motion.

## Verify
- All copy verbatim; six rows with recognitions and scope; recognitions list sits in the right half.
- Clock ticks; header swaps on scroll; About view opens and returns.
- No `<video>`, no external requests.
