# Ridgeline 36 — Commercial Construction Firm Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, warm corporate sites with a fixed orange side strip, cream pages, uppercase mono copy and a giant cropped footer wordmark.

## Goal
Build a 1:1 replica of the Ridgeline 36 home page, a fictional specialist commercial construction firm. Tab title "Ridgeline 36 – Specialist commercial construction firm". English copy, verbatim. One `index.html`.

## Rules
- Copy verbatim; truncated texts end with "…" exactly where observed and are never completed.
- The homepage has NO H1: the first headline is an H2.
- The hero never rendered (blank cream field on load and reload): build an empty labelled panel with an honest note; do not invent a headline, copy or button.
- Photos are labelled CSS panels. No `<video>`, no `<img>`.
- No prices, no statistics, no testimonials. No loader, no cookie banner, no pop-up.
- Palette (measured tokens): orange #ff5226, off-white #f8f8f2, warm grey #d8d5c9, black #292728. Global easing cubic-bezier(0.55,0,0.1,1). Fonts: a geometric grotesque plus a mono companion; use generic stacks.
- The hamburger "Open menu" was never opened; its items are listed but unverified.

---

# Replica Specification

## §1 Identity
Wordmark "Ridgeline 36" top-left of the content area; small logo "R" at the bottom of the left strip. Hidden menu items: "About Us →", "Our Projects →", "Ridgeline 36 at Work →", "Contact →". No header CTA.

## §2 Left strip (header)
A narrow orange vertical strip fixed to the left edge, hamburger "Open menu" at top. It slides in (left, 1s) on load and stays fixed while scrolling.

## §3 Hero
Blank cream panel, full viewport height, labelled as unrendered.

## §4 Intro
H2 "Confidence in our people." + H2 "Confidence in construction." Copy "At Ridgeline 36, we're not afraid of complex projects. We empower our people to deliver expertise and craft…" Link "LEARN MORE →".

## §5 How we work
Label "HOW WE WORK"; four blocks with an image panel each:
- "Sharp focus. Adaptable expertise." — "WE THRIVE IN COMPLEX, HIGH-END RETAIL AND COMMERCIAL CONSTRUCTION PROJECTS, PARTICULARLY IN LIVE ENV…"
- "Collaboration. Consultation. Communication." — "WE BELIEVE TRANSPARENCY, CLEAR COMMUNICATION AND COLLECTIVE WISDOM LEAD TO BETTER, MORE ROBUST SOLUT…"
- "Trusted leaders. Empowered people." — "WE DON'T JUST BUILD GREAT PROJECTS: WE BUILD GREAT LEADERS. FROM THE OFFICE TO ONSITE, WE BELIEVE OU…"
- "Uplifting industry standards." — "WE'RE PROUD OF OUR HIGH RATES OF REPEAT BUSINESS AND CLIENT SATISFACTION. OUR STRONG REPUTATION RELI…"

## §6 Latest projects
Label "LATEST PROJECTS", link "SEE OUR PROJECTS →". Six cards (name only): "Northbank Central Retail Expansion", "Marrowfield Marketplace", "Seacliff Ferry Terminal", "299 Example Street", "Cherrymont Rise Shopping Centre", "Harbour Point – Field & Forage".

## §7 Ridgeline 36 at work
Featured: "Northbank Central Project Commencement" — "A significant milestone for Northbank Central's development project, with the official commencement…" — "15.10.2026" — "NEWS". Cards:
- "Seacliff Ferry Terminal | Excellence in Construction Awards" — "Ridgeline 36 Group are proud to announce that our Seacliff Ferry Terminal project received the Excellence i…" — "11.08.2026" — "NEWS"
- "Northbank Central Retail Expansion" — "We're proud to announce that Ridgeline 36 Group has been awarded the Northbank Central Retail Expansion pro…" — "21.07.2026" — "PROJECT ANNOUNCEMENT"
- "Greengrocer Belmore" — "Ridgeline 36 Group are excited to announce we have been awarded the Greengrocer Belmore redevelopment project in…" — "29.06.2026" — "PROJECT ANNOUNCEMENT"
- "Dale Chapel" — "Topped out at Dale Chapel. We're incredibly proud to have reached this major milestone in the deve…" — "06.05.2026" — "CONSTRUCTION UPDATE"

## §8 Footer
Contact block shown twice (pre-footer and footer): "VISIT US" — "22 EXAMPLE ST. NORTHBANK 0000"; "GET IN TOUCH" — "hello@ridgeline36.example" / "00 0000 0000" / "SNAPGRAM"; "JOIN US" — "hello@ridgeline36.example" / "LINKEDLINE"; "TENDERS" — "hello@ridgeline36.example" / "TENDER PORTAL". "© 2025 Ridgeline 36 PTY LTD", "TERMS & CONDITIONS", "PRIVACY POLICY". Then a giant orange block with a cream "Ridgeline 36" wordmark cropped at the viewport edge.

## §8A Motion Table
| # | Motion | Trigger | Timing | Status |
|---|---|---|---|---|
| 1 | Fixed orange strip, intro slide | load / scroll | left 1s cubic-bezier(0.55,0,0.1,1) | verified |
| 2 | Fade-in from translateY(100px) | scroll | opacity + transform .6s same curve | verified |
| 3 | Orange page-transition overlay | load | scaleX .5s same curve | verified |
| 4 | Intro H2 slides down from -110% | load | 1s same curve | from CSS |
| 5 | Menu overlay translateX(-100%) to 0 | click | .6s | not opened |
| 6 | Loader, cookie banner, pop-up | — | — | absent |

## Responsive
Only desktop ~1920px observed. Container up to 1440px; main breakpoint 900px: stack grids to one column.

## What Does Not Exist
H1 on the homepage, hero copy, prices, statistics, forms, loader, cookie banner, pop-up. /pricing, /blog and /careers are 404 ("Sorry, we can't seem to find what you're looking for.").

## Build
One self-contained `index.html`, inline CSS/JS, IntersectionObserver fade-ins, reduced-motion support.

## Verify
- No H1 on the page; two H2 intro lines; truncations intact.
- Contact block appears twice; giant cropped orange wordmark at the end.
- No `<video>`, `<img>` or external requests.
