# Northbound Plus — Digital Agency (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds confident agency sites: a giant black wordmark on greige, a black project carousel with a custom "VIEW CASE STUDY" cursor, and a radiating services diagram.

## Goal
Build a 1:1 replica of Northbound Plus (fictional, https://northboundplus.example), a digital agency in Port Avery. Tab title "Move Fast. Build to Last | Northbound Plus Agency". One `index.html` with the homepage and a second view "About". English copy verbatim, including the French video label.

## Rules
- Copy text verbatim; truncated texts stop where the record stops. Do not invent a copyright line.
- Pale greige hero (#e1ddd7-like) with black text, white middle sections, black project area and footer bar. Hex values are estimates.
- Very large bold upright sans for the logo and headline, small capitals for nav, regular sans body. Generic font stacks only.
- Project images and the launch video are labelled CSS placeholders. No `<video>`, no external resources.
- The cookie banner exists only in page data and is not rebuilt. Keep a working "Stop animations" toggle.

---

# Replica Specification

## §1 Identity
Northbound Plus, digital agency. English. Observed 27 Nov 2026, desktop 1919×998.

## §2 Navigation
"Skip to main content", logo "Northbound Plus - Homepage", "WORK", "ABOUT", "SERVICES", "CAREERS", "CONTACT" (white pill that turns black with white text on hover, 0.3 s, 50 ms delay). "Stop animations" button and an accessibility icon top right.

## §3 Hero
"Move fast, build to last." — "Some say move fast, break things. Northbound Plus is a digital agency that believes we’ve broken enough things already."

## §4 Featured projects
"FEATURED PROJECTS". Filters "Website 8", "Mobile App 4", "Experiential 4", "E-commerce 4". Rows "KILN MODERNIZING AN ICONIC STREETWEAR BRAND PDM-1025", "EMBERWATCH HARNESSING REAL-TIME DATA TO CREATE THE ULTIMATE PREVENTION TOOL PSF-0325", "BRIGHTARC DENTAL BUILDING TRUST TO PROPEL A NEW PLAYER IN DENTISTRY PHD-0524". "SEE ALL WORK [19]". Carousel of six slides: "Brightarc Dental: 1/6", "Cellvane: 2/6", "Horizon 2040: 3/6", then the three again (4/6–6/6); slide caption "Cellvane" / "PCA" / "0325"; buttons "Previous slide", "Next slide"; custom cursor label "VIEW CASE STUDY".

## §5 About
"ABOUT" — "We help businesses navigate the digital-first economy with quick wins and long games.Because it’s by doing good that we do well." Link "SEE WHAT Northbound Plus IS ALL ABOUT". Button "Play video Northbound Plus vidéo de lancement".

## §6 Work
"WORK" — "Instead of adapting to change, we shape it." "SEE OUR WORK". "E-commerce DRIVE AND SUSTAIN GROWTH WITH PLATFORMS THAT MEAN BUSINESS.", "Mobile Apps BUILD PURPOSE-DRIVEN APPS THAT STICK.", "Websites DELIVER IMMEDIATE IMPACT. KEEP SCALING FROM THERE.", "Experiential CREATE MEMORABLE JOURNEYS, ONLINE AND OFF."

## §7 Services
"SERVICES" — "At the intersection of strategy and business, tech and design, we’ll create your best work yet." "SEE OUR CAPABILITIES". Diagram labels "STRATEGY & BUSINESS", "TECHNOLOGY" with thin lines radiating to a centre point.

## §8 Footer
"WORK", "ABOUT", "SERVICES", "CONTACT"; "Instagram", "LinkedIn", "Bluesky", "Awwwards" (each "(Opens in a new tab)"). "A" "220 HARBOUR LANE" "SUITE 100, PORT AVERY, QC, X0X 0X0"; "P" "+1 555 010-0199"; "E" button "hello@northboundplus.example" (copy to clipboard). "FRANÇAIS". "PRIVACY POLICY", "TERMS AND CONDITIONS", "COOKIES SETTINGS". Badges "partner agency website", "Bcorp" (certified b corp logo), "Fizz Studio".

## §9 About view
Title "About our digital agency | Northbound Plus". "[A POINT OF REFERENCE. A BETTER PERSPECTIVE.]", "[MEET Northbound Plus]", "At Northbound Plus, we understand the need to merge short-term gains with long-term growth. So we move rapidly,". Principles "Move fast.", "Build to last.", "Start with tech.", "Team up, think up.", "See beyond the storefront.", "Design responsibly." Stats "80 DIGITAL SPECIALISTS", "150 DAYS (AVERAGE TTM)", "200+ PROJECTS SHIPPED PER YEAR", "10+ AVERAGE YEARS OF EXPERIENCE", "93% TEAM RETENTION RATE". "[TEAM AND LEADERSHIP]": "CLAIRE VENNE PARTNER, PRESIDENT TJP-0113", "LUC TREMBLAIS PARTNER AND EXECUTIVE VICE PRESIDENT, STRATEGY AND INNOVATION TMS-1125", "ALBAN ROQUE PARTNER, HEAD OF PRODUCT TRP-1019", "THEO MARCHAND PARTNER, CHIEF CREATIVE OFFICER TNB-0314", "SIMON LAVIGNE PRINCIPAL STRATEGY DIRECTOR TMC-0716", "NOËL ARDEN EXECUTIVE CREATIVE DIRECTOR TJA-0716", "AUDREY BELLAMY GROUP ACCOUNT DIRECTOR TMD-0815", "ELISE FONTAINE-RUEL DIRECTOR, PROJECT MANAGEMENT OFFICE TJD-0516". "[AWARDS]" — "Turns out, when you focus on results, people notice. Now, that’s interesting." "The key to pivotal work? Good company." / "SEE OUR CLIENTS".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Page | Blank greige intro, then content | Verified | not timed; use 1.2 s |
| 2 | Load | Nav labels | Letter-by-letter reveal | Verified | not timed; use 0.04 s per letter |
| 3 | Scroll | Sections / diagram | Fade and wipe in, lines radiate to centre | Verified | opacity, not timed; use 0.8 s |
| 4 | Hover | CONTACT | White to black colour swap | Not verified as motion | 0.3 s, delay 50 ms |
| 5 | Click | Carousel arrows | Slide change | Not verified | — |

## Responsive
Desktop only observed; stack columns under 900px.

## What Does Not Exist
No copyright line, no forms, no login, no cookie banner in the build, no playing video.

## Build
One self-contained `index.html`, inline CSS/JS. "Stop animations" and `prefers-reduced-motion` both disable motion.

## Verify
Copy verbatim, About view reachable from nav and back, no external requests.
