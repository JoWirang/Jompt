# Henrik Solberg — Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, cinematic, scroll-driven portfolio sites with red accents and script lettering.

## Goal
Build a 1:1 replica of the Henrik Solberg portfolio ("Henrik Solberg | Front-End Developer, UI/UX Designer & 3D Web Developer"), a fictional front-end developer, UI/UX designer and 3D web developer. One `index.html`, one long page plus a full-screen article overlay. English copy verbatim.

## Rules
- Colours and fonts are described in words only: black background; bright red, white and pale grey text; red-tinted photography; textured red for the activation overlay and the stats section; bold white or red uppercase sans headings; large red script for key words ("FEEL", "ENDING.", "UI-UX", "3D WEB", "LEGACY"); hand-written black numerals on red; small widely spaced white uppercase navigation. Use generic stacks. All imagery (face with radial red glow and thorn graphic, falling men, old television with static, red low-poly terrain, thorn wreath, phone with a lime-green finance app) is drawn with CSS or inline SVG.
- Activation overlay: build the passing behaviour only (a counter "000" to "100" on textured red with "CLICK ANYWHERE TO ACTIVATE THE EXPERIENCE", then the overlay leaves and the hero is revealed). The stuck-at-"000" behaviour is documented, not built.
- Copy typos stay: "viual exploration", lower-case "i" in the process steps, "AWARDS & RECOGNIZATIONS".
- Use the visual forms: stats "10+", "25+", "6+"; hero strip "TENSION x IMMERSION x IMPACT x"; navigation shown letter-spaced ("H O M E").
- Not built (page-text only or unconfirmed): the contact form, the second lorem ipsum sentence, the "CODEFORGE" work item, the journal card prefixes. Do not build a cookie banner.
- Scroll is heavily pinned: several scroll steps advance one pinned animation. Durations were not recorded; use plausible values and keep `prefers-reduced-motion` support.
- Only desktop was observed; stack to one column on narrow screens.

---

# Replica Specification

## §1 Activation overlay
Full-screen textured red, huge hand-written black counter "000" to "100", small black caps at bottom centre "CLICK ANYWHERE TO ACTIVATE THE EXPERIENCE" over two lines.

## §2 Header
Thorn logo top left (white). Navigation top right: "H O M E", "A B O U T", "S E R V I C E S", "W O R K", "B L O G", "C O N T A C T U S", "C L I P S T R E A M", "S N A P G R A M", "S H O W R E E L". "W O R K" and "CONTACT US" jump to their sections. A vertical red badge "W. Site of the Day" on the right edge.

## §3 Hero
A man's face over a red radial glow, a white thorn graphic over the eyes, giant white letters across the screen. Left text: "I create digital experiences that aren't just seen they're felt. From the first impression to the smallest interaction, I focus on making every experience clear, immersive, and memorable." Right: "VISUAL STORYTELLER", "UI/UX DESIGNER", "3D WEB DEVELOPER". Repeating strip "TENSION x IMMERSION x IMPACT x".

## §4 Marquee
"IT WAS ALWAYS GOING TO BE THIS WAY." giant, repeated, moving horizontally.

## §5 "THIS WILL FEEL DIFFERENT"
"FEEL" in big red script, rest bold red sans, with a red flame graphic. "I DON'T JUST BUILD WEBSITES I CREATE EXPERIENCES THAT PEOPLE ENJOY EXPLORING. FROM THE FIRST IMPRESSION TO THE SMALLEST INTERACTION, I CARE ABOUT THE DETAILS THAT MAKE A WEBSITE FEEL SMOOTH, MEMORABLE, AND WORTH COMING BACK TO."

## §6 Stats (textured red, black hand-written numerals)
"10+ EACH ONE DIFFERENT. EACH ONE DEMANDING SOMETHING SHARPER." / "25+ EACH ONE PUSHED BEYOND THE OBVIOUS." / "6+ LEARNING FAST. MOVING FASTER." (the numbers have no label).

## §7 Transition sentence
"Design attracts attention. Development brings it to life. I combine both to create websites that not only look exceptional but also feel fast, intuitive, and memorable."

## §8 Services
Cycles "UI-UX", "3D WEB", "LEGACY" in big red script with a red collage, red grid lines and a spiky red graphic. Skills: "UIUX", "3D Web development", "Problem Solver", "User Research", "Frontend Engineering", "Three.js/WebGL", "GSAP Animation", "Performance Optimization".

## §9 Story
"The fall was always part of the path. And from that point, everything began to rebuild with intention." with the falling-men image and a small old television with static. Then a lorem ipsum block: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius corrupti non ipsa molestiae voluptate".

## §10 Work
"Gallery", "CONTRIBUTION", "VIEW", "01". One confirmed item: "05", "FINANCE", "A futuristic finance platform combining glowing green visuals, intuitive dashboards, and seamless banking for modern users." with a hand holding a phone showing a lime-green finance app.

## §11 Process
"From the First Idea to the Final Frame Every Step Is Crafted to Create an Unforgettable Digital Experience." "Every project is approached with intention, not assumptions. Through strategy, design, and development, each stage is carefully crafted to create digital experiences that are visually striking, technically refined, and built to leave a lasting impression." A vertical red beam in the middle; four steps fade in either side as it advances:
- "Discovery — Every great story begins with understanding. i explore your vision, audience, and goals to uncover the foundation for an experience that feels authentic and unforgettable."
- "Creative Direction — Ideas take shape through thoughtful research, wireframes, viual exploration, motion concepts, and design systems. Every decision is intentional, ensuring the experience is both visually compelling and purpose-driven."
- "Digital Craftsmanship — With strategy and design in place, i transform concepts into immersive digital experiences. Every interaction, animation, and line of code is crafted for performance, accessibility, and lasting impact."
- "Launch & Evolution — A successful launch is only the beginning. i monitor performance, refine the experience, and continuously evolve the product to keep it relevant, engaging, and aligned with your business goals."

## §12 Visual Journal
"VISUAL JOURNAL". "A collection of design experiments, creative processes, front-end discoveries, and visual stories. Every project begins with an idea, evolves through exploration, and becomes an experience worth sharing." Cards: "Motion Beyond Animation" "July 1, 2026"; "The Psychology of Dark Interfaces" "June 14, 2026"; "Designing Experiences, Not Websites" "May 22, 2026". The first card opens the article overlay.

## §13 Awards
"AWARDS & RECOGNIZATIONS". "Forged in obsession, shaped in darkness, and recognized beyond the screen. These awards mark the moments when the work became impossible to ignore." Over red low-poly terrain, three cards cycle: red "Site of the Day. Sep 26, 2026 Henrik Solberg. By Henrik Solberg"; pale blue "Honors. Aug 19, 2026 Henrik Solberg. By Henrik Solberg"; purple "Developer Award. Sep 26, 2026 Henrik Solberg. By Henrik Solberg". Each is marked "Pinnacle winners" with a certificate line starting "2026 Official Certificate. The Pinnacle jury is proud to declare this website …" (cut off, not completed).

## §14 Ending
"EVERY GREAT STORY NEEDS A POWERFUL ENDING." with "ENDING." in red script and a red thorn wreath reading "LET'S BE CREATIVE".

## §15 Article overlay
Full-screen over the page, closed with an X at top left. "June 12, 2026", "Designing Through Motion", "Motion is more than animation—it is a storytelling tool that transforms ordinary interfaces into memorable digital experiences. Every transition, hover effect, and scroll interaction guides the user's attention while creating rhythm, emotion, and clarity. By carefully balancing timing, easing, and visual hierarchy, designers can make products feel intuitive, immersive, and alive. Thoughtful motion not only enhances usability but also builds stronger emotional connections between users and digital products, turning simple interactions into engaging journeys that leave a lasting impre" (cut off), signed "Henrik Solberg" in white script, beside a dark stone with a glowing red edge. The card says July 1 and the article June 12; keep both.

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Counter 000 to 100, overlay leaves, hero revealed | load | verified (flaky) |
| 2 | Hero letters, portrait and text fade in and sharpen | after overlay | verified |
| 3 | Marquee moves horizontally | load / scroll | verified |
| 4 | "THIS WILL FEEL DIFFERENT" slides and fades in, flame appears | scroll | verified |
| 5 | Stats appear on red | scroll | verified |
| 6 | Services panels crossfade and slide, grid lines expand | scroll | verified |
| 7 | Falling-men image swaps, TV static shown | scroll | verified |
| 8 | Work item swaps (05 FINANCE) | scroll / click WORK | verified |
| 9 | Process beam advances, steps fade in | scroll | verified |
| 10 | Award cards slide and rotate to centre | scroll | verified |
| 11 | Ending wreath grows into view | scroll / click CONTACT US | verified |
| 12 | Article overlay opens and closes | click card / X | verified |
| 13 | Hover on WORK link and first card | hover | unobserved |

## Responsive
Desktop only observed; one column under 800 px.

## What Does Not Exist
Cookie banner, separate second page, login, purchases, newsletter, search, labels for the three stats.

## Build
One `index.html`, inline CSS and JS, no external resources, generic font stacks, scroll-driven sections with simple observers.

## Verify
- Overlay counter finishes and reveals the hero.
- All twelve motions above exist; the article overlay closes with X.
- Copy and typos match exactly.
