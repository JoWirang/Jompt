# SyncHarbor Systems — Space Control Company Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds cinematic, editorial aerospace landing pages: deep-space blacks, violet orbit lines, numbered sections and mono small-caps labels.

## Goal
Build a 1:1 replica of the SyncHarbor Systems homepage (`https://syncharborsystems.example`), a fictional space-control company ("SyncHarbor Systems CORP.") that builds VANTA satellites, mission software and space logistics, based in the fictional town of Harborview, CA. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`: space photos and renders become CSS/SVG panels).

## Rules
- Colours (visual estimates): black `#000000`, white `#FFFFFF`, violet accent `#7B4DFF` (orbit lines, buttons, the full stop of "Attitude."), pale lavender `#E8E0F5` (closing CTA and footer), green→yellow gradient `#7ED957 → #F5D90A` on key headline words ("galactic destiny", "Starkiln"), orange-brown `#B5651D` terrain.
- Type (generic stacks): huge bold geometric display headlines; small wide-tracked uppercase mono labels for section markers, tags and buttons; section numbers 001–006 with small square bullets, labels repeated on both viewport edges.
- No loader, no cookie dialog. Links colour transitions 100ms ease. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Name "SyncHarbor Systems". Other pages: /about, /contact, /careers load; /pricing and /blog show a custom 404 "This page is not in orbit." with a violet "GO BACK HOME" button.

## §2 Header
Wordmark left; nav "MISSION AREAS" (dropdown arrow), "ABOUT", "CAREERS", "NEWS", "LAB"; white button "GET IN TOUCH". After scrolling a small "COMING SOON" pill appears top-left above the logo.

## §3 Hero (001)
Full-bleed dark space image: blue/violet Earth limb across the centre, a crescent moon bottom-centre, a gold/silver satellite with solar panels bottom-right. Headline "Accelerating humanity's galactic destiny" ("galactic destiny" in the green→yellow gradient). Bottom-left "001" and "ORBIT WITH PURPOSE"; bottom-right "BUILDING THE FOUNDATIONAL INFRASTRUCTURE OF SPACE THROUGH VEHICLES, MISSION SOFTWARE, AND PAYLOADS".

## §4 Section 002 "A SPACE CONTROL COMPANY" / "WHAT WE ARE" (pinned, 4 states)
Black with thin violet orbit arcs and a starfield; content changes as you scroll:
(a) "Focused on three foundational missions." orbit diagram labelled GEO, GRAVEYARD, CISLUNAR, LEO, FACTORY, GROUND; "01 TACTICAL SPACE — 2 FLOWN"; "ORBITS NOT TO SCALE".
(b) "An economy that dwarfs any single planet's." — "Depots, factories, and refineries built across the solar system." big circle "EARTH'S ECONOMY" and a small violet dot "THE SPACE ECONOMY".
(c) "Accelerate the day the space economy sustains itself." / "Three things have to be true first, in this order." — "01 A SECURE DOMAIN", "02 INFRASTRUCTURE THAT SUSTAINS ITSELF", "03 ABUNDANCE FROM THE SOLAR SYSTEM" (labels MOON, NEAR-EARTH ASTEROID, REFINERY, SHIPYARD, RETURN, DEPOT).
(d) "Efficient fleet operations." — "SyncHarbor Systems's VANTA satellites and mission software can image space objects from any angle, on any orbit." orange/red hyperspectral cone, "RESOLVED", strip "THE NEXT GREAT SPACE PRIME MUST BE GREAT AT THE FOLLOWING": 01 DOMAIN AWARENESS, 02 RENDEZVOUS & ZERO-PROXIMITY OPS, 03 MULTI-VEHICLE AUTONOMY, 04 SPACE MOBILITY & LOGISTICS, 05 MANUFACTURING AT SCALE, 06 FLEET & CONSTELLATION MANAGEMENT.
Top-right labels "THREE MISSIONS / 2 FLOWN · 3 IN BUILD" and "FULL ARCHITECTURE / SELF-SUSTAINING".

## §5 Section 003 "MISSION AREAS" (white)
"What we do today and tomorrow. One integrated platform." / "ENGINEERED TOGETHER TO SENSE, PLAN, AND ACT AT SCALE. SyncHarbor Systems OPERATES THE COMPLETE INFRASTRUCTURE IN…". Tabs "TACTICAL SPACE" (selected, violet square marker), "MISSION SOFTWARE", "SPACE LOGISTICS"; manual carousel "Card 1 of 3" with arrows:
- "[01] Tactical Space" — "Highly maneuverable space missions, including space domain awareness and rendezvous proximity operations." tags SPACE DOMAIN AWARENESS, RPO, CONSTELLATION MANAGEMENT, SPACECRAFT.
- "[02] Mission Software" — "End-to-end mission planning consolidates the software stack across modeling & simulation. Ground & flight software." tags MISSION PLANNING, ASTRONAUTICS LIBRARY, SOFTWARE HOSTING.
- "[03] Space Logistics" — "Orbital transport, refueling, and servicing. These capabilities make long-duration space operations possible." tags LOGISTICS MISSION PLANNING, REFUELING, SERVICING.

## §6 Section 004 "PROOF OF EXECUTION"
Black band with a repeating marquee "004 PROOF OF EXECUTION"; pill "WHAT WE'VE DONE"; heading "Operating on orbit today". Four stats over parallax photos: "2 SATELLITES", "72k+ IMAGES", "2,481 MISSIONS", "21,256 ORBITS".

## §7 Section 005 "NEWS & ARTICLES"
"What's happening at SyncHarbor Systems" / "COMPANY ANNOUNCEMENTS, MEDIA UPDATES, AND INDUSTRY-LEADING PERSPECTIVES SHAPING THE TRAJECTORY OF THE FUTURE OF SPACE." / "All news". Cards: "SyncHarbor Systems X SAC — NOV 16, 2026"; "ARTICLE — AUG 26, 2026 — Multinational Space Exercise" ("SENTINEL | LIVE ON-ORBIT MANEUVER"); "PRESS RELEASE — MAY 6, 2026 — SyncHarbor Systems Recognized as Space-Based Interceptor Performer".

## §8 Section 006 "OUR DESTINY"
Giant gradient "Starkiln" over a violet asteroid landscape with a ring-shaped station and floating rocks. Telemetry labels: "MANEUVER WINDOW OPEN", "COLLISION PROBABILITY 0.002%", "AUTONOMOUS MODE ENABLED", "DEBRIS CLUSTER DETECTED", "ORBITAL SYNC ACTIVE" / "VELOCITY 7.66 KM/S", "TRACKING CONFIDENCE 99.2%", "ORBIT STABILITY VERIFIED", "RELATIVE DRIFT MINIMAL", "TELEMETRY LIVE". Copy: Starkiln is the culmination of every SyncHarbor capability to unlock resource extraction in the solar system — sending one, then dozens, into deep space to mine football-field-sized near-Earth asteroids for Earth's most valuable metals; now is the critical window to design, test and deploy it.
Closing quote over orange/blue terrain: "SyncHarbor Systems exists to make humanity's spacefaring future inevitable. As the orbital economy expands, the need for infrastructure scales with it. We're engineering for a more abundant future." — "Rowan Westfall", "CEO + CO-FOUNDER".

## §9 CTA and footer
Cream→lavender section, pill "TALK TO US", "Ready for your mission", black "CONTACT US". Footer: PRODUCTS (SATELLITES, SOFTWARE, PAYLOADS), MISSION AREAS (TACTICAL SPACE, MISSION SOFTWARE, SPACE LOGISTICS), COMPANY (ABOUT, CAREERS, NEWS, CONTACT), PROLINK / X / PHOTOGRAM / VIDEOTUBE, "© 2026 SyncHarbor Systems CORP. ALL RIGHTS RESERVED.", "TERMS & CONDITIONS", "PRIVACY POLICY", giant wordmark over a violet gradient with satellite and asteroid shapes.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Hero appears with no loader | Load | — | Verified |
| 2 | Section 002 pinned, 4 states | Scroll | scroll-driven | Verified |
| 3 | Stat photo parallax over headline | Scroll | scroll-driven | Verified |
| 4 | "004 PROOF OF EXECUTION" marquee | Auto | not recorded | Verified |
| 5 | Mission Areas manual carousel | Arrow click | not recorded | Verified |
| 6 | Carousel auto-advance | — | — | Not observed — none |
| 7 | Hover colour | Hover | 100ms ease | Not verified |

## Responsive
Desktop 1919×998 only. Under 900px stack stats 2×2, carousel one card, pinned section becomes stacked states.

## What Does Not Exist
No loader, cookie dialog, playing video, carousel autoplay, prices or street address.

## Build
One `index.html`, inline CSS/JS, CSS/SVG imagery, generic fonts, links `#` or `.example`.

## Verify
Pinned 002 cycles four states, carousel arrows work, marquee moves, gradients on "galactic destiny" and "Starkiln", reduced motion freezes motion.
