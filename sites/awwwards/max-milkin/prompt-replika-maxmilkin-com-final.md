# Maren Lind Digital — Creative Developer Portfolio (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds minimal, uppercase-typography portfolio sites with a dark 3D stone at the centre of the hero.

## Goal
Build a 1:1 replica of the Maren Lind Digital portfolio (fictional creative front-end developer). One `index.html` with two views: the home page and an About page (hash route, header link "ABOUT", button "← BACK" returns home). English copy verbatim.

## Rules
- Copy text verbatim, including "LETS MAKE YOUR PROJECT SPECIAL" (no apostrophe), "2025 .All right reserved." and the footer line "fnsh •".
- Colours and fonts are described in words only: dull pale sage green with white text on the hero, near-black with white and pale grey text on About, Works and Expertise, pale sage with black text for Contact and the footer. Heavy condensed uppercase for the name and the hero line, widely spaced uppercase for section headings and labels such as "( WORKS. )" and "[ N.007 ]", plain sans for body text. Use generic stacks.
- The 3D stone is drawn with CSS or inline SVG (dark textured grey, soft shadow below, small dark pebbles along the bottom edge). No images, no canvas library, no external resources.
- Do NOT build the loader (counter and ring of letters). The replica shows the hero straight away.
- Do NOT build the Awards section, the circular text on About, any audio or cookie notice. The "AWARDS" header link does nothing.
- The center heading of Works is cut off on the left in the source ("...OME OF THE LATEST PROJECTS"); do not complete it.
- Edge items on the hero ("[ N.001 ]" top left, "+" top right, "dev •" and "06:15" bottom left, "EDITION_2.0" bottom right) are shown in the first-load state; the two top positions are estimates.
- Stand-in value, not measured: sections reveal on scroll over 0.6 s. Honour `prefers-reduced-motion`.
- Desktop only was observed; stack to one column on narrow screens.

---

# Replica Specification

## §1 Header (both views)
Fixed at the top: "Maren Lind Digital" on the left; navigation "ABOUT", "AWARDS", "WORKS", "EXPERTISE", "CONTACT". "WORKS" scrolls to `#works`, "EXPERTISE" and "CONTACT" to their sections.

## §2 Hero
Statement "MINIMALISM IS NOT EMPTINESS, IT'S ESSENCE." above the stone. After load the stone grows and the statement moves from beside it to above it over 3 s (ease out).

## §3 About section (home)
"IN CODE AND IN LIFE, I STRIVE TO KEEP ONLY WHAT MATTERS AND REMOVE THE REST. WHAT STAYS IS STRONGER, CLEARER, AND MORE MEANINGFUL." with edge items "[ N.002 ]", "06:16", "EDITION_2.0".

## §4 Works
"( WORKS. )", "[ N.007 ]". Seven projects: "ELSA VANTERN", "HALLOWAY", "BLOOM IN STEM", "NORA VESTRIN", "TWIN HARBOURS STUDIO", "MOSAIC OF CULTURES", "ROWAN ARCHITECTS". A very dark stone sits in the middle.

## §5 Expertise
"( EXPERTISE. )", "[ N.005 ]". List: "/ UX/UI DESIGN", "/ WEB DESIGN", "/ DEVELOPMENT", "/ 3D GRAPHICS", "/ LANDING PAGES", "/ CORPORATE WEBSITES", "/ PERSONAL BRAND SITES", "/ E-COMMERCE / ONLINE STORES", "/ SHOWCASE / AWARD WEBSITES", "/ NEWS & COMMUNITIES". Technology strip: "GSAP", "THREE.JS", "REACT", "REACT-THREE-FIBER", "BLENDER", "WORDPRESS".

## §6 Contact
"[ N.006 ]", "( CONTACT FORM. )", "LETS MAKE YOUR PROJECT SPECIAL". Fields "YOUR NAME*", "YOUR EMAIL*", "YOUR MESSAGE*", "YOUR BUDGET (USD)" with options "5K - 10K", "10K - 20K", "more". Button "CONFIRM". The form does not submit.

## §7 Footer
"ABOUT", "AWARDS", "WORKS", "EXPERTISE"; big name "Maren Lind Digital"; "Linkedup", "Signal", "Chatline"; "EMAIL:hello@marenlinddigital.example"; "CREATIVE FRONTEND DEVELOPER"; "2025 .All right reserved. Maren Lind Digital"; "Any reproduction, distribution, or use of the materials without permission is prohibited."; "WEBSITE DESIGN - WWW.NORAVESTRIN.EXAMPLE"; "fnsh •".

## §8 About view
"← BACK", "( ABOUT ME. )", "A CREATIVE FRONTEND DEVELOPER.", "Max, future frontend developer". Story column: "I WAS BORN IN VALMARIN, NORTHMERE. 'CITY OF IDEAS' IS AN INFORMAL NICKNAME FOR VALMARIN, EMPHASIZING ITS ROLE AS A CENTER OF SCIENCE, EDUCATION, AND INNOVATION."; "SINCE CHILDHOOD, I WAS DRAWN TO CREATING — THROUGH SKETCHES, RHYTHM, AND LITTLE EXPERIMENTS. LATER, THAT SPARK FOUND ITS VOICE IN MUSIC."; "MY STORY BEGAN WITH MUSIC: I PLAYED IN CLUBS, PRODUCED ELECTRONIC TRACKS, AND EVEN HAD SOME OF THEM FEATURED ON REGIONAL RADIO FOR EMERGING MUSICIANS."; "LATER, MY FATHER INTRODUCED ME TO WEB DEVELOPMENT, AND I REALIZED IT WAS THE PERFECT SPACE WHERE TECHNOLOGY MEETS ART." Large centre text "THE WORLD OF RHYTHM AND FLOW SHAPED MY UNDERSTANDING OF CREATIVITY — AS MOVEMENT, TIMING, AND EMOTION." Stats "100 + IMPLEMENTED PROJECTS", "2019" "2025". Closing "FOR ME, A WEBSITE IS NOT JUST CODE ON A SCREEN." and "SINCE 2020, I'VE BEEN DEDICATED TO BUILDING DIGITAL EXPERIENCES DEFINED BY SMOOTH ANIMATIONS, MINIMALISTIC INTERFACES, AND IMMERSIVE 3D." A black-and-white portrait (drawn placeholder) and the same footer, pale name on black.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Stone zooms in, hero text moves above it | after load | verified | 3 s, power3.out |
| 2 | Page transition to About: fade to near-black, then About appears | click ABOUT | verified | in 1.3 s, out 1.2 s |
| 3 | Fixed header while scrolling | scroll | unverified | n/a |
| 4 | Section reveal | scroll | stand-in | 0.6 s |
| 5 | Header link / logo hover | hover | no visible change | n/a |
| 6 | Circular text on About, loader | load | not built | n/a |

## Responsive
Desktop only observed; one column under 800 px.

## What Does Not Exist
Loader, Awards section, cookie notice, audio, circular text, form submission.

## Build
One `index.html`, inline CSS and JS, hash routing, no external resources, generic font stacks.

## Verify
- The seven project names and ten expertise items match exactly.
- ABOUT transitions to the About view and BACK returns home.
