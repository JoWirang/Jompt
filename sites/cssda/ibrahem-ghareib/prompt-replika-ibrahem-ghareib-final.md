# Studio Vesper Lab — Creative Director Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds black, typography-led personal portfolios for advertising creatives: huge all-caps display type, a fade-in after a brief black screen, a full-screen menu overlay, a showreel dialog, a list of award-winning campaigns and a four-step process section.

## Goal
Build a 1:1 replica of the Studio Vesper Lab home page, the fictional portfolio of Kasim, a Creative & Art Director and Scriptwriter who also directs AI-assisted film and art. One `index.html`. Tab title "I’m Kasim. An award-winning Creative & Art Director, and Scriptwriter." English copy verbatim, including typos. /about and /contact exist on the source; /pricing, /blog and /careers are a 404 ("404 Page", "OOPS, THIS MISIING. CHAPTER IS" [sic], "Let's get you back to where the real stories unfold.", "BACK TO THE MAIN PAGE"). Route them all to the top of home.

## Rules
- Copy every quoted string verbatim; never fix the original typos; no prices or currency anywhere.
- No forms, no branded preloader, no cookie banner, no carousel, marquee, counter or typing effect.
- The showreel is a dialog with an animated labelled panel (night city skyline, "0:00" / "1:00", muted), not a `<video>`.
- Project media are large dark blocks; Awards and Clients are logo grids drawn as neutral placeholders (names unreadable on the source).
- Colours (visual estimates): black #000000 background, white #ffffff text, gray #9ca3af secondary, dark gray #1f2937 media blocks. Fonts: bold all-caps sans for display, regular sans for body; generic stacks only.

---

# Replica Specification

## §1 Identity / Header
- "KASIM" link top left; "MENU" button top right.
- Menu overlay: "HERO PAGE", "PORTFOLIO", "ABOUT ME", "CONTACT", plus e-mail, phone, "INSTAGRAM" / "LINKEDIN" / "VIMEO".

## §2 Hero
- H1 "I’m Kasim. An award-winning Creative & Art Director, and Scriptwriter. I turn ideas into stories people remember. Let’s build something bold."
- Display lines "Some write." / "Some design." / "I TELL THE WHOLE STORY."; button "WATCH NOW" opens the showreel dialog.

## §3 Manifesto
- "THE BEST IDEAS DON’T FOLLOW A FORMULA, THEY BREAK ONE."

## §4 Selected Works
- "SELECTED WORKS" — "Advertising, ideas & other good stuff."; "+247M views, +250K media interactions".
- Campaigns: "THE KETTLEBELL - IRONFORM" "(11X AWARDS)", "LIKE A FISH - DEEPLENS" "(2X AWARDS)", "SANTA’S ORIGIN - MARKTPLATZ" "(12X AWARDS)", "NOAH - RAILNORD" "(4X AWARDS)", "MERKSTE SELBER! – BOTTLEBOX", "THANK YOU SKIN – SOFTSKIN"; each with "VIEW PROJECT" and "FEATURED ON".
- AI art-directed: "NIGHTLINE - AFTER DARK", "POLARIS", "GLOBAL COUNCIL - JUSTICE & CORRECTIONS SERVICE"; link "SEE ALL PROJECTS".

## §5 Stills & Motion
- "STILLS & MOTION" — "Ongoing visual work — stills, motion, and whatever the idea calls for."

## §6 Awards and Clients
- "AWARDS" logo grid; "CLIENTS" logo grid (images only).

## §7 About teaser
- "9 YEARS OF STORIES SHAPING AND BUILDING THAT LAST." / "CRAFTING IDEAS CAMPAIGNS," — "Trained at Harborline Ad School for concept and Art Direction, worked across Berlin, Prague, Stockholm, and Hamburg."

## §8 How I Work
- "HOW I WORK" / "HOW I BRING IDEAS TO LIFE" — "A QUICK LOOK INTO MY CREATIVE PROCESS—BECAUSE A GREAT IDEA IS JUST THE BEGINNING".
- "THE SPARK" (STEP 1), "CONCEPT DEVELOPMENT" (STEP 2), "ART DIRECTION & VISUAL STRATEGY" (STEP 3), "EXECUTION" (STEP 4).

## §9 Footer / CTA
- "LET’S CREATE PROJECTS THAT STAND OUT." — "Reach out for collaborations, commissions, or just to connect." — "+00 000 000 00 000" — "hello@studiovesperlab.example" — "INSTAGRAM" — "VIMEO" — "LINKEDIN" — "PRIVACY POLICY" — "WEBSITE DESIGN" — "ALL RIGHTS RESERVED".

## §8A Motion Table
| # | Motion | Trigger | Duration / Easing | Status |
|---|---|---|---|---|
| 1 | Content fades in after a brief black screen | Load / reload | 1.2s fade-in | Verified |
| 2 | Images reveal on scroll | Scroll | 1.2s fade-in | Verified |
| 3 | Menu overlay opens | Click "MENU" | 0.3s ease-in-out (transform) | Verified |
| 4 | Showreel dialog opens | Click "WATCH NOW" | 0.3s ease-in-out (transform) | Verified |
| 5 | Showreel plays muted, 1:00 | Dialog open | not recorded | Verified |
| 6 | "VIEW PROJECT", "SEE ALL PROJECTS", "FEATURED ON", footer links | Click | not recorded | Unverified |
| 7 | Branded preloader, cookie banner, carousel, marquee, counter, typing | — | — | Does not exist |

General transitions 0.19s / 0.2s / 0.3s / 0.5s ease-in-out; button icon hover 0.3s ease.

## Responsive
- Only desktop was observed. CSS breakpoints 1199px / 959px / 639px; stack the project list and steps on small screens.

## What Does Not Exist
- No pricing, forms, branded preloader, cookie banner or pop-ups (besides the menu and showreel dialogs), carousel, marquee, counters or typing effects.

## Build
- One self-contained `index.html`, inline CSS and JS, gradient placeholders for media, prefers-reduced-motion support, no external requests.

## Verify
- Black screen then 1.2s fade-in; MENU opens the overlay; WATCH NOW opens the showreel panel whose timer runs 0:00 to 1:00; all campaigns and steps appear in order.
