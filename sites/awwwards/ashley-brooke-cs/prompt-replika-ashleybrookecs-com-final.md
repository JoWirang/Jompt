# Studio Vesper — Creative Studio Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold editorial studio sites: giant elegant serif, one red-orange accent, curtain transitions and self-hiding navigation.

## Goal
Build a 1:1 replica of Studio Vesper (SVCS), a fictional creative studio. One `index.html` with "SVCS | Home" and "SVCS | About". English copy verbatim.

## Rules
- Copy capitals, dashes and years exactly, including "(SELECTED WORK 2020—2025)" and "© Studio Vesper CS 2025".
- Cut-off paragraphs stop where they were cut, marked "[…]".
- "PLAY" does nothing; do not build client hover previews or card hovers.
- No cookie banner, forms or popups.
- Work imagery is labelled placeholders. Described colours, generic serif and sans; no external requests.

---

# Replica Specification

## §1 Preloader, header, hero
Solid red-orange screen with a small white ring spinner bottom-right, then the red lifts like a curtain. A red vertical badge "W. Site of the Day" sits on the right edge. Header: red serif "SVCS", "Work", "Services", "About", "Create with us" (pale grey except the current page). Hero: giant red-orange serif "SVCS" and "Studio Vesper", "WE BUILD SYSTEMS THAT MAKE CREATIVITY SCALABLE.", "(Showreel)" "PLAY", "(Scroll)" "SCROLL TO EXPLORE".

## §2 Selected work and clients
"(SELECTED WORK 2020—2025)" "SELECTED WORK":
01 "LYREBIRD" — Branding, Campaign, Brand Strategy — "Lyrebird Rebrand"
02 "TOYHOUSE" — Campaign, Digital, Content, Social — "Dolly Ray"
03 "TOYHOUSE" — Campaign, Digital, Content, Social — "Blaze Wheels Giant Trucks Live"
"(The People We’ve Worked With)" "CLIENTS": KTA, Lulo, Toyhouse, MVX, NRB, Lyrebird, Sonara, Treads.

## §3 Process and services
"What do you think happens when a former PR Powerhouse turned Producer turned Creative Director builds a creative studio? […]" / "ABOUT US" / "(What Drives Us)" "Our Process": 01 Discovery, 02 Development, 03 Delivery / "(What We Do)" "OUR SERVICES": 01 Creative Direction, 02 Brand Strategy, 03 Content, 04 Production, 05 Social / "OUR PROCESS" "(What We Do)" "OUR SERVICES" / "(Our Special Sauce)" "We make the system so the creativity can actually ship. […]" / "Let’s make something that moves people."

## §4 Footer
"ABOUT", "SERVICES", "CONTACT", "Work", "Services", "About", "Business Enquiries", "hello@studiovesper.example", "Work with us", "hello@studiovesper.example", "© Studio Vesper CS 2025 • ALL RIGHTS RESERVED.", "SITE BY MARIN", "LINKEDIN".

## §5 About view
Giant black "ABOUT" / "HER EYES GLISTENED AS SHE SPOKE ABOUT BUILDING SYSTEMS" / "(About)" / "What happens when a former PR Powerhouse turned Producer turned Creative Director builds a creative […]" / "Things move, and they move fast." / "Studio Vesper never took a straight path. She learned by doing, producing, saying yes before she kne […]" / "Years in PR and production taught her how to see both the headline and the machinery behind it. She […]" / "Today, she leads a creative studio that believes clarity is the coolest currency. She finds genuine […]" / "Name / Studio Vesper", "ROLE / Creative Director", "LOCATION / P.E" / "(The Team)" "Ego is a counterproductive waste of time and is not allowed in this house" / "Our team is part strategist, part storyteller, part therapist, and full-time doer. We care about peo […]" / "Our structure is simple: a core leadership team across strategy, creative, and operations, surrounde […]" / "Clients get the clarity of an embedded team and the depth of a global creative bench." / marquee "EVERY GOOD IDEA NEEDS PEOPLE, PROCESS, AND SYSTEMS TO SHIP." shown twice / "Our" "We built a studio where output is not the only metric of success." / "At our house, how supported creatives feel as they create is just as important. Ours is a studio whe […]" / "Ours is a response to the freelance economy and the desire for more flexibility and fairness in the […]" / "It’s a new way of collaborating, where profit and accountability are shared and gatekeeping is a thi […]" / "We’re challenging the traditional agency structure because we’ve been in it long enough to know how […]" / "Mission" "We want to make important work, have a vision, and see it through." / "let’s create together".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Red preloader with spinner, curtain lifts | load | verified |
| 2 | Hero letters and tagline reveal; scroll cue moves | load | verified |
| 3 | Work cards and client names enter one by one | scroll | verified |
| 4 | Client marquee and About marquee | auto | verified |
| 5 | Header hides going down, returns going up | scroll | verified |
| 6 | Red wipe into About | click | verified |
| 7 | Hover previews, PLAY, card hover | — | unverified (not built) |

With `prefers-reduced-motion`: no preloader, wipe or marquee.

## Responsive
Only desktop was observed. Under 800px stack grids and wrap the navigation.

## What Does Not Exist
Cookie notice, login, forms, purchases.

## Build
One `index.html`, CSS marquees, IntersectionObserver reveals, hash view.

## Verify
- Header hides and returns; About appears after the red wipe.
- No external requests.
