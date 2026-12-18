# Vespera 22 — Independent-Publisher Advertising Collective Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, editorial agency sites with huge bold sans headlines, a single bright yellow accent, full-bleed motion imagery and looping marquees.

## Goal
Build a 1:1 replica of the Vespera 22 home page (vespera22.example), a fictional international advertising sales house that connects brands with independent publishers, as one self-contained `index.html`. English copy verbatim. The Publishers page is described for reference.

## Rules
- Copy text verbatim, including capitalisation quirks: "READY TO work TOGETHER!" and "READY TO join THE Vespera 22!".
- Colours: black page (#010101 / #000), white and faded white text, yellow #ffb703 for the "INDEPENDENT" highlight and buttons, cream #fef9e7, grey #9ca3af, light grey #e5e7eb. Headlines: very large heavy sans; body: plain sans (generic stacks).
- Measured CSS timings: Tailwind transition 150ms; button arrows 200ms cubic-bezier(.25,0,0,1); header icons 300ms with 300ms delay, cubic-bezier(.25,0,0,1); a generic 500ms. No keyframes exist on the source; marquee, carousel and reveals are script-driven.
- The hero is a looping video on the source: render it as a slowly panning CSS gradient stand-in (12 s cycle), no `<video>`.
- Do not build the French cookie banner (text recorded in What Does Not Exist only).
- Publisher logos are images with unreadable names: use neutral placeholder blocks. Only one case-study caption was readable; other carousel panels stay untitled.
- Text sizes seen: 12px, 16px, 22px, 34px, 110px, 134px. Radii 2px, 3px, 4px, 9999px. Breakpoints 768 / 1024.

---

# Replica Specification

## §1 Identity
Page title "Vespera 22". International advertising sales house linking brands with independent publishers; black home page with a full-screen hero.

## §2 Header
"Vespera 22" at left; "Vespera 22", "PUBLISHERS", "EXPERTISE", "CONTACT" at right; yellow button "GET YOUR MEDIA KIT". No visible hover change.

## §3 Hero
Full-screen moving image with centred headline "WE WORK WITH INDEPENDENT PUBLISHERS", the word "INDEPENDENT" highlighted yellow.

## §4 We are
"WE ARE" then "We are an international advertising sales house, shaping meaningful connections between brands and independent publishers." Smaller uppercase line: "WE ARE AN INTERNATIONAL ADVERTISING SALES HOUSE, SHAPING MEANINGFUL CONNECTIONS BETWEEN BRANDS AND INDEPENDENT PUBLISHERS."

## §5 DNA and logos
"Vespera 22 DNA" followed by a row of publisher logo placeholders.

## §6 Expertise
Markers "001", "002", "003", then items in reading order: "MANAGEMENT", "BRAND PARTNERSHIPS", "CREATIVE STUDIO", "PUBLISHER ACQUISITION", "MEDIA STRATEGY", "MEDIA PLANNING", "BRAND ACTIVATIONS", "CONTENT PRODUCTION", "CREATIVE DIRECTION", "MEDIA KIT", "REACH", "OUR CLIENTS", "CREATIVE STUDIO", "SOCIAL", "BRANDED CONTENT", "EVENTS", "CONTENT CREATION", "STRATEGY", "MEDIA PLANNING", "CREATIVE DIRECTION".

## §7 Case studies
"OUR CASE STUDIES", "ALL OUR EXPERTISE"; a full-width carousel that moves horizontally with scroll; readable caption "QUIET HARBOUR ©2023".

## §8 Join marquee
Repeating strip "JOIN Vespera 22" moving horizontally.

## §9 Brand call to action
"ARE YOU A BRAND?" / "READY TO work TOGETHER!" / button "GET YOUR MEDIA KIT".

## §10 Contact and footer
Marquee "SEND US AN EMAIL" (repeating); "hello@vespera22.example"; "13 RUE FICTIVE, 00000 VALMARIN — NORTHMERE"; "NETWORK", "NEWSLETTER", "©2024", "PRIVACY POLICY", "SITE BY STUDIO NOLA".

## §11 Reference: Publishers page
"PUBLISHERS" shown in yellow in the nav. "WE BRING TOGETHER ICONIC INDEPENDENT PUBLISHERS", "A GLOBAL NETWORK OF 50+ ICONIC AND EMERGING INDEPENDENT PUBLISHERS.", "(FRANCE, UK, GERMANY, ITALY, SPAIN, BELGIUM... AND MORE TO COME)", headline "WE SCOUT WORLDWIDE FOR RISING STARS" over a clothing-rack photo (revealed on scroll), "JOIN Vespera 22" strip, "ARE YOU A PUBLISHER?", "READY TO join THE Vespera 22!", then the same contact and footer.

## §8A Motion Table
| No | Element | Trigger | Status | Duration / Easing |
|---|---|---|---|---|
| 1 | Hero moving imagery, slow pan | automatic, continuous | verified | not recorded (stand-in 12 s) |
| 2 | Headings fade/rise; case carousel moves sideways on scroll | scroll | verified | not recorded (stand-in 600ms) |
| 3 | "JOIN Vespera 22" and "SEND US AN EMAIL" marquees | automatic, continuous | verified | not recorded (stand-in 20 s per loop) |
| 4 | Nav hover | hover | not observed (no visible change) | not recorded |
| 5 | Button arrows | hover | measured in CSS | 200ms cubic-bezier(.25,0,0,1) |

## Responsive
Only desktop was observed. Below 768px, stack expertise columns, scale headlines with viewport units and hide the secondary nav links.

## What Does Not Exist
No cookie banner in the build (source French banner: "CONTINUER SANS ACCEPTER", "ACCEPTER", "Préférences"). No `<h1>` tag on the source. No readable publisher names, no other case-study titles, no forms, no audio, no real video.

## Build
One `index.html`, inline CSS/JS, generic fonts, gradient and SVG imagery only, links point to "#". Marquees via CSS keyframes; reveals via IntersectionObserver; carousel translateX tied to scroll. Disable all motion under prefers-reduced-motion.

## Verify
"INDEPENDENT" is yellow; both capitalisation quirks intact; 20 expertise items in order; one caption "QUIET HARBOUR ©2023"; footer line exact; no `<video>`; no external resources.
