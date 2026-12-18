# Civic Academy Group — 3D Space Holding Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer rebuilding a WebGL-style holding-company homepage as a faithful, self-contained static replica using CSS and SVG instead of 3D.

## Goal
Recreate the Civic Academy Group homepage: top bar, black-hole hero with an orange ring in a starfield, a long scroll through space, the "RENDERED LIVE" section, "Our companies" with two company cards and an orange cursor ring, the vote dialog with a live countdown, and the end-screen footer.

## Rules
- One `index.html`, inline CSS and JS only; no external fonts, images, scripts or requests; no WebGL, no video.
- Copy verbatim, including the cut-off sentence marked "[cut off]".
- No cookie modal: the footer states "No cookies are used on this website."
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Name: Civic Academy Group B.V. — https://civicacademy.example
- Type: Dutch holding company of a technology & AI company and a property-management company. English with NL / FR / EN switch.
- Palette: space black, white text, orange ring and nebula glow, small orange accents.
- Type: elegant serif for headlines, geometric sans for small uppercase labels (generic stacks).

## §2 Top bar
- "Civic Academy GROUP B.V."; links "COMPANIES" / "THE GROUP" / "CONTACT"; "NL" / "FR" / "EN".

## §3 Vote dialog
- "DESIGN AWARDS · NOMINEE" / "Vote for the Civic Academy website" / "Our group's website, built by civicacademy.example, is in the running for the UI, UX and Innovation awards. Public vote, no account needed." / "Voting ends: Monday 30 November, 7:35 am (CET)" / live countdown (e.g. "02 DAYS 04 HOURS 06 MIN 18 SEC", ticks every second) / "Later" closes it. Dialog transition .35s.

## §4 Hero
- Black hole with an orange ring in a starry sky.
- H1 "The moment everything aligns."
- "DUTCH HOLDING COMPANY · SINCE 2026"
- "Dutch holding company of civicacademy.example (technology & AI) and Hexuvium (property management)."
- Labels "Civic Academy" / "TECHNOLOGY & AI · NETHERLANDS" and "HEXUVIUM." / "PROPERTY MANAGEMENT · IRELAND · 100 %".
- Links "EXPERIENCE ORIGINS" / "OUR COMPANIES" / "EXPLORE THE UNIVERSE" / "DISCOVER".

## §5 Space scroll
- Long, slow scroll: the black hole grows to fill the screen, then the view passes into a nebula with streaking stars.
- "[cut off] B.V. aligns capital, governance and independent teams, in technology and property management."

## §6 Rendered live
- "RENDERED LIVE" / "Civic Academy" / "At the centre, one force: build, automate, last." / "EXPERIENCE ORIGINS →" / "EXPLORE THE UNIVERSE →".

## §7 Our companies
- "Our companies" / "TWO BODIES · ONE CENTRE" / "MOVE YOUR CURSOR: GRAVITY BENDS THE LIGHT. CLICK A COMPANY."
- Card "civicacademy.example" — "B2B appointment setting, software and digital products, branding and content, AI tools training."
- Card "Hexuvium Services Ltd" — "Short-term rental management on behalf of owners: listings, bookings, guests, upkeep."
- A 38px orange ring follows the cursor (opacity/border transitions .3s ease).

## §8 Footer end-screen
- "Civic Academy Group B.V. Dutch holding company, Havenstad." / "The universe is too big for small ambitions."
- "OUR COMPANIES": "civicacademy.example" — "Technology & AI"; "Hexuvium Services Ltd" — "Property Management".
- "THE GROUP": "The Group" / "Companies" / "The Universe" / "Contact"; "MENU"; "NL FR EN"; "Legal Notice"; "Privacy".
- "© 2026 Civic Academy Group B.V." / "KvK 00000000" / "Canal Row 420, 0000 XX, Havenstad" / "hello@civicacademy.example" / "Built entirely in 3D by civicacademy.example · The site is interactive — move your cursor, scroll, drag." / "No cookies are used on this website."

## §8A Motion Table
| # | Motion | Status | Duration / Easing |
|---|---|---|---|
| 1 | Scroll: black hole grows, passes into nebula | Verified | not recorded (scroll-linked) |
| 2 | Scroll: starfield streaks, view moves forward | Verified | not recorded (scroll-linked) |
| 3 | Mouse move: orange ring follows cursor | Verified | .3s ease (ring transitions) |
| 4 | Hover "OUR COMPANIES": underline + ring on cards | Not verified | not recorded |
| 5 | Vote countdown ticks down | Verified | 1s tick; dialog .35s |

## Responsive
- Desktop observed. Stack the company cards and hide the cursor ring on touch screens.

## What Does Not Exist
- No cookie modal on the homepage, no forms, no video. The middle Group/showcase/contact section was not observed and is not built. The external second page is documented only.

## Build
- Single `index.html`; CSS/SVG black hole scaled by scroll progress; JS countdown to the stated deadline.

## Verify
- Copy verbatim; countdown ticks; "Later" closes the dialog; ring follows the cursor; no network requests; reduced motion freezes scroll scaling.
