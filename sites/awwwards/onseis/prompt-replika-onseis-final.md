# Rule & Space 10 — Independent Creative Studio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds warm, editorial studio sites on pale cream: big uppercase headings, typewriter-style justified body text, a handwritten gold script link and an engraved dark footer.

## Goal
Build a 1:1 replica of the Rule & Space 10 homepage (fictional studio, https://rulespace10.example), an independent creative studio building brands from scratch through design, digital and content. One `index.html`, English copy verbatim.

## Rules
- Copy verbatim, including capitals and the source spelling "JEWLERY". Summarised paragraphs stay short.
- The studio film becomes a labelled CSS panel with Play/Pause, Unmute, Fullscreen and a progress slider (no `<video>`). Photos are labelled panels.
- No external resources, generic stacks: bold rounded sans for the lowercase wordmark, uppercase sans headings, monospace for body, cursive for the "start a project" script.
- No loader, no cookie dialog, no prices.
- Palette (approximate): cream #F7F3EA, black #111111, dark brown #241A12, gold #C9A227, red-orange #D94F2B, white #FFFFFF.

---

# Replica Specification

## §1 Identity
Rule & Space 10, independent creative studio. English. Desktop observed.

## §2 Announcement bar and header
Black looping bar "NOW BOOKING DECEMBER · 2 SPOTS LEFT". Below, on cream: lowercase wordmark "Rule & Space 10" left; right "HOME", "PORTFOLIO", "THE STUDIO", "SERVICES", "EDITORIAL" (dropdown), "CONTACT", and gold script "start a project".

## §3 Hero
Split H1 "EVERYTHING YOUR BRAND NEEDS" (left) and "DONE RIGHT." (right); centred justified small-caps paragraph: an independent creative studio that builds brands from scratch and helps them grow through design, digital and content. Script "start a project". A looping strip of 12 projects with years: "MIDWAY LODGE • 2026", "480 GEMSTONE • 2026", "OUR PARABLE • 2026", "BOBBI HOOPS • 2026", "CONFLUENCE • 2026", "FUGUE • 2026", "CASA OLMEDA • 2025", "SMALLWORLD • 2025", "TERRA TEND • 2026", "UNPLUGGED SESSIONS • 2026", "SORA GOLF • 2024", "INWARD • 2024", above a staggered row of project images.

## §4 Portfolio
"TOLD DIFFERENT, EVERY TIME." — H2 "WE'RE VISUAL STORYTELLERS" — every brand has its own story, audience, personality and ambition; the job is finding what makes it different. Staggered three-column grid: Midway Lodge — CREATIVE — BRAND IDENTITY, ILLUSTRATION; 480 Gemstone — JEWLERY — BRAND IDENTITY, WEB DESIGN & DEVELOPMENT; Our Parable — APP; Bobbi Hoops — FITNESS & SPORTS, TECHNOLOGY; Confluence — PERSONAL BRAND; Fugue — INTERIOR DESIGN & ARCHITECTURE; Casa Olmeda — HOSPITALITY & TOURISM; Smallworld — FOOD & BEVERAGE; Terra Tend — INTERIOR DESIGN & ARCHITECTURE; Unplugged Sessions — COMMUNITIES; Sora Golf — COMMUNITIES, WELLNESS; Inward — FOOD & BEVERAGE. Link "view more projects".

## §5 Capabilities
"CAPABILITIES" — "FROM THE FIRST IDEA TO EVERYTHING THAT COMES AFTER." Groups: BRAND — "STRATEGY & POSITIONING • NAMING • BRAND IDENTITY • ART DIRECTION • PACKAGING • BRAND GUIDELINES"; DIGITAL — "WEB DESIGN • WEB DEVELOPMENT • E-COMMERCE • UX/UI • DIGITAL EXPERIENCES • ONGOING OPTIMIZATION"; CONTENT — "CREATIVE DIRECTION • PHOTOGRAPHY • VIDEO • CAMPAIGNS • SOCIAL CONTENT • DIGITAL & PRINT COLLATERAL"; ONGOING — "CREATIVE SUPPORT • BRAND MANAGEMENT • WEB UPDATES • CAMPAIGN SUPPORT • DESIGN & CONTENT • CREATIVE C…". Statement "WE'RE AN INDEPENDENT CREATIVE STUDIO, BRINGING BOLD IDEAS TO LIFE FOR BRANDS WORLDWIDE." Link "ABOUT US".

## §6 The Studio
H2 "THE STUDIO", "start a project", film panel (street scene) with gold script overlay "The starting point" and label "WHY WE STARTED Rule & Space 10"; controls and a progress slider that advances while in view.

## §7 Testimonials
"GOOD WORK. GOOD PEOPLE." Carousel "Reviews. Press an arrow key to show the next review." First review "STELLA MARIN - NORTHBANK": the team was great to work with, listened to feedback and had amazing ideas throughout; "view project". No auto-advance.

## §8 Case studies
"CASE STUDIES" — "MORE THAN MAKING THINGS LOOK GOOD." Featured: "EXPANDING THE EL MAREN UNIVERSE", "BRAND IDENTITY, WEB DESIGN & DEVELOPMENT", "read case study", large pale product panel.

## §9 Final CTA
"HAVE SOMETHING GOOD IN MIND?" — whether starting from scratch, changing direction or ready to make something better — "start a project".

## §10 Footer
Dark engraved texture, white text, white sunburst mark crossing the top edge. Left "WE'RE VISUAL STORYTELLERS" with five social icons. Centre "SITEMAP": HOME, PORTFOLIO, THE STUDIO, SERVICES, CASE STUDIES, JOURNAL, CONTACT. Right "GET IN TOUCH", "hello@rulespace10.example".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Auto | Announcement bar, project strip | Horizontal marquee loop | Verified | not timed; use 30 s linear |
| 2 | In view | Studio film | Plays muted, slider advances; pauses out of view | Verified | not timed |
| 3 | Click / arrow keys | Testimonials | Next/previous review | Verified (control) | 0.4 s |
| 4 | Scroll | Reveals | Not verified | Not verified | — |

## Responsive
Desktop observed; grids collapse to one column below 900px.

## What Does Not Exist
Loader, cookie dialog, prices, currency symbols.

## Build
One `index.html`, inline CSS and JS: marquees, film panel progress with play/pause, review carousel with arrow keys. `prefers-reduced-motion` stops marquees and progress.

## Verify
Copy matches including "JEWLERY"; no `<video>`, no external requests.
