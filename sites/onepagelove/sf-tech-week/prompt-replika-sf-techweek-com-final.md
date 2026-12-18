# Civic Academy North — One-Week Tech Event Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds friendly event landing pages: a hand-drawn line-art hero on a soft pink-to-peach gradient, a black sponsor strip and a simple FAQ.

## Goal
Build a 1:1 replica of the Civic Academy North homepage (civicacademynorth.example). One `index.html`. The "Schedule" link points to an external schedule page that showed "404 · Page Not Found" during observation; it is not built.

## Rules
- Copy text verbatim, including the footer year "© Civic Academy North 2022" even though the event is in 2026.
- No cookie banner, pop-up or chat widget. No prices anywhere. No audio, no video.
- Colours: ink #150e0a, page #ece8e1, pale pink #ffc5c0 to peach gradient, "Register" pill pale yellow #fff1c0, Hosting panel black with white text, thin black frame around the page.
- Fonts: a soft rounded display serif for the headline, a plain rounded sans for body (generic stacks).
- The hero illustration (sun, clouds, a suspension bridge, a city skyline, trees) is drawn in inline SVG with thin black lines. Sponsor logos are rendered as text.
- No verified motion in the source; keep the page static apart from default 200ms button transitions.

---

# Replica Specification

## §1 Identity
Civic Academy North — "A week of experiences bringing together the tech community in the heart of Harbor City." Dates "5/30 – 6/5 2026".

## §2 Top bar
Small "CA" logo left; links "Schedule", "FAQ", "Host event", "Organizers"; pale yellow pill "Register" top right.

## §3 Hero
Full-width line illustration over a pale pink-to-peach gradient. Small starburst icon above the date "5/30 – 6/5 2026" (bold), then the large bold centred headline "Civic Academy North" (39px mobile → 95px desktop, line-height 105%). Subheading "A week of experiences bringing together the tech community in the heart of Harbor City." Button "See event schedule".

## §4 Sponsor strip
Black bar with sponsor names: "Beaconfield", "Triad Ventures", "Cardwell", "K22", "Keystone | Ember", "Upper Deck", "Wingform", "TICKR", "Plain Metrics", "hopwise", "Drover", "Thesite", "wren", "SAGE", "cowork co", "+more".

## §5 About
Two columns. Left: "About" / "What it's all about". Right, three blocks:
- "Learning" — "The best week to be in Harbor City to learn from builders and operators of the world's most innovative companies, from startup founders to executives and operators."
- "Building" — "Civic Academy North is about builders. Ship, hack, connect and be inspired by those who are reshaping the future of technology."
- "Connecting" — "The best week to be in Harbor City to connect with the world class founders, operators and investors building the future of technology."

## §6 FAQ and Hosting
Left: "FAQ" with seven closed rows: "How do I attend?", "How do I get the most out of Academy Week?", "Are events free?", "I'm not a founder, investor, or tech employee. Can I still attend?", "Is there a central hub?", "Is there an official app?", "I have a question that's not listed here". Answers were never visible and are not built.
Right: black "Hosting" panel with "How do I host an event?", "How do I get my event listed on the website?", "Interested in hosting an event during Civic Academy North? Start by applying to host an event, and one of our organizers will review your event and let you know if it's been approved.", button "Apply to host". Below: "Have questions? Send us a message" / "Contact us".

## §7 Footer
Pale single row: "CAN", "Designed by Wingform", "© Civic Academy North 2022", and an unlabelled social icon.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Sponsor logos and top-left logo on load | image loading only | none | not observed |
| 2 | "Register" pill hover | no visible change | none | not observed |
| 3 | Button / body transitions (theme token) | 200ms | cubic-bezier(0.4, 0, 0.2, 1) | measured in CSS |
| 4 | Keyframes | none in CSS | none | verified |

## Responsive
Single breakpoint at 768px (mobile first): below it, About and FAQ/Hosting stack into one column, the headline drops to 39px, and nav links hide behind the logo and Register pill. Only desktop (1919×998) was observed.

## What Does Not Exist
Prices, cookie banner, pop-ups, chat widget, FAQ answers, "+" icons (blank in source), schedule page content, video, audio.

## Build
One `index.html`, inline CSS only (a tiny script is optional), inline SVG illustration, generic font stacks, pill radius 9999px. Respect prefers-reduced-motion.

## Verify
- Headline, date, subheading and all FAQ/Hosting strings match exactly.
- 16 sponsor names in the black strip.
- No external resources.
