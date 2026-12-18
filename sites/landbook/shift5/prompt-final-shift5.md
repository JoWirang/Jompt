# Beacon Labs One — Defense & Transportation Tech Company Site (1:1 Replica Prompt)

## Role
You are a front-end developer rebuilding the Beacon Labs One corporate homepage (operational intelligence for land, air and sea vehicles; B2B + government) exactly as specified.

## Goal
Produce a 1:1 replica of the homepage, with the /contact and /careers views, as one self-contained index.html that follows every section below in order.

## Rules
- Do not add pages, prices, statistics, testimonials or content that is not in this specification.
- All photos become labelled panels. No `<video>` and no `<img>` tags.
- Write real Unicode characters, never escaped literals. Currency stays as written; never convert it.
- Do not invent quote text that was not verified — build a note panel "quote text not verified" instead.
- Do not build an `<h1>` on a page that has no H1 on the source.
- Truncated copy stays truncated. Hex values are visual estimates only.

---

# Replica Specification

## §1 Identity
- Site name: Beacon Labs One — https://beaconlabsone.example (no redirect).
- Homepage tab title: "Op / Intelligence - Beacon Labs One". Language: English.
- Type: defense technology company — operational intelligence for ground, air and sea vehicles.
- Site map: / (homepage); /pricing, /about, /blog are 404 (blank dark-grey page, only the cookie dialog visible, H1 "404" only in page text); /contact/ (H1 "Get In Touch."); /careers/ (H1 "Careers.").
- Palette: bright orange (approx. #FF4D00) hero panel, orange-red CTA band (approx. #FF2E00); black "System Status" panel, footer and loader; light grey news cards and /contact, /careers pages (approx. #EDEDED). Black text on light, white/grey text on black.
- Typography: very large heavy black H1 ("Op" above "Intelligence" with a big slash "/"); uppercase card copy; monospace for the binary digits.

## §2 Loader
- Full-screen black screen + wireframe radar/crosshair-cube graphic in the centre + "LOADING..." below. First load lingered about a minute + 3 scroll steps; after reload it cleared within 10 seconds.

## §3 Header (sticky)
- Wordmark "Beacon Labs One" + chevron/arrow mark top left; pill "MENU" top right (alternate state "CLOSE" in page text). No other header links without opening the menu (menu not opened).

## §4 Hero
- H1 "Op / Intelligence"; H2 "Operational Intelligence for Every Vehicle, Every Fleet, Every Mission."; H3 "Powering actionable insights for America's defense and transportation systems."; link "Explore the platform." + big arrow.
- Black right panel: "System Status" + numbered list 01–10: GPS, RADAR, ENGINES, ELECTRICAL, FUEL, ELECTRONIC WARFARE, COUNTERMEASURES, ENVIRONMENTAL, COMMUNICATIONS, FLIGHT DATA LINKS, above a column of changing binary digits.
- Background: black-and-white photo that changes on scroll (commercial airliner over mountains → warship bow with "DD" visible → ground vehicle); orange panel and H1 letters scale/shift on scroll.

## §5 Hero News Cards (3, grey, H2)
- "Beacon Labs One Secures $99 Million Contract to Further Support Army Next Generation Command and Control" — "FIVE-YEAR CONTRACT EXPANDS Beacon Labs One'S ROLE FROM PROTOTYPING PARTNER TO NGC2 COMPONENT"
- "Beacon Labs One Recognized as One of Swift Ledger Most Innovative Companies of 2026" — "NAMED FOR DEFENSE TECH, JOINING LEADERS LIKE SEAWARD, ARDENT, AND TERRAFORGE ON THE LIST."
- "Beacon Labs One Launches Advanced RF-Enabled GPS Threat Detection" — "NEXT-GENERATION CAPABILITY DELIVERS EARLY WARNING OF GPS THREATS UP TO 200 NAUTICAL MILES AWAY WITH" (truncated).

## §6 Operational Intelligence Solutions (carousel, left/right arrows, 4 cards + "EXPLORE")
- "Cyber / EW" — "ANALYZE SERIAL BUS TRAFFIC AND RADIO FREQUENCY (RF) DATA TO FLAG THREATS IN NEAR REAL-TIME, EMPOWERING OPERATORS TO TAKE DECISIVE ACTION AND AVOID MISSION COMPROMISE."
- "Predictive Maintenance" — "TRANSFORM SERIAL BUS DATA INTO PROACTIVE MAINTENANCE INSIGHTS TO KEEP OPERATORS SAFE AND FLEETS MISSION-READY."
- "Fleet Compliance" — "PROCESS SECURITY LOG FILES FROM COMMERCIAL AIRCRAFT TO RAPIDLY IDENTIFY SECURITY INCIDENTS AND VERIFY COMPLIANCE WITH AVIATION REGULATIONS."
- "Research" — "SECURE YOUR MOST CRITICAL ASSETS AGAINST ADVANCED PERSISTENT THREATS THROUGH EXPERT-LED SECURITY ASS…" (truncated).

## §7 News / Insights Grid (1 featured + 12)
- Featured: "Beacon Labs One Secures $99 Million Contract to Further Support Army Next Generation Command and Control", "OCTOBER 15, 2026", "FIVE-YEAR CONTRACT EXPANDS Beacon Labs One'S ROLE FROM PROTOTYPING PARTNER TO NGC2 COMPONENT", link "READ MORE", photo of an armoured vehicle in dust/haze.
- "Unlocking the Operational Data Layer with Beacon Labs One", "NOVEMBER 18, 2026", "THE DEPARTMENT OF WAR'S WEAPON SYSTEM PLATFORMS OPERATE ACROSS COMPLEX NETWORKS OF INTERCONNECTED SYSTEMS AND THIRD-PARTY COMPONENTS, MAKING CYBERSECURITY A CRITICAL OPERATIONAL REQUIREMENT."
- "Industry Transformation: Frame & Sutter Analyst Interview with Dale Brennick", "OCTOBER 23, 2026", "RENA COSTAIN, COMMERCIAL AND PUBLIC SECURITY RESEARCH ANALYST, SAT DOWN WITH DALE BRENNICK, CEO OF Beacon Labs One, TO DISCUSS HOW OPERATIONAL INTELLIGENCE IS REVOLUTIONIZING DEFENSE AND COMMERCIAL TRANSPORTATION."
- "Unlocking Predictive Maintenance for Unsensored Systems", "AUGUST 21, 2026", "BY USING AVAILABLE SENSOR DATA TO DELIVER PREDICTIVE MAINTENANCE INSIGHTS, Beacon Labs One CLOSES THE READINESS GAP FOR THE WORLD'S MOST COMPLEX MACHINES".
- "Beacon Labs One Achieves Commercial Solutions for Classified (CSfC) Listing, Enhancing Data Protection for Defense Operations", "JUNE 30, 2026", "CSFC LISTING BUILDS ON NIAP FOUNDATION TO SUPPORT BROADER RANGE OF CLASSIFIED OPERATIONS".
- "Beacon Labs One Formalizes Executive Leadership Team Following Best Q1 in Company History", "JUNE 23, 2026", "DALE BRENNICK CONFIRMED AS PRESIDENT AND CEO; SENIOR LEADERS ELEVATED TO C-SUITE ROLES; AND OWEN TALLIS JOINS AS CHIEF GROWTH OFFICER."
- "Beacon Labs One and Glyph Technologies Announce Strategic Partnership to Advance Defense Platform Sustainment", "JUNE 17, 2026", "COMBINED CAPABILITIES AIM TO REDUCE UNPLANNED DOWNTIME, ELIMINATE SUSTAINMENT GAPS, IMPROVE OPERATIONAL READINESS".
- "Beacon Labs One and Ridgeline Partner to Deliver Next-Generation Security for Military and Government Vehicles", "MAY 14, 2026", "PARTNERSHIP COMBINES SOFTWARE-DEFINED VEHICLE ARCHITECTURE WITH OPERATIONAL TECHNOLOGY MONITORING TO PROTECT MISSION CRITICAL VEHICLES AGAINST CYBER AND PHYSICAL THREATS."
- "Sam Ortley, From Player to Coach", "MAY 12, 2026", "INSIDE Beacon Labs One: EMPLOYEE SPOTLIGHT".
- "Beacon Labs One Partners with Ardent Systems on Army's Next Generation Command and Control Initiative", "FEBRUARY 23, 2026", "OPERATIONAL INTELLIGENCE PLATFORM INTEGRATES WITH GRIDWEAVE MESH TO DELIVER NEAR REAL-TIME VEHICLE HEALTH INSIGHTS, IMPROVING ARMY COMMAND AND CONTROL DECISION-MAKING."
- "Beacon Labs One Appoints Vantor Defense Executive Dale Brennick as President and Interim CEO", "JANUARY 26, 2026", "COMPANY CO-FOUNDER JONAH PELL REMAINS INVOLVED AS FOUNDER AND BOARD MEMBER".
- "Near-Real-Time Data Powers Faster Fault and Threat Detection", "JANUARY 21, 2026", "AEROWING AND Beacon Labs One JOIN FORCES TO DETECT FAULTS AND INTRUSIONS AT MISSION SPEED."
- "Delivering Early-Warning for GPS Spoofing with Beacon Labs One's RF-Enabled Threat Detection", "JANUARY 16, 2026", "Beacon Labs One BUILT AN RF-BASED DETECTION METHOD TO RAPIDLY IDENTIFY EARLY WARNING INDICATORS OF GPS SPOOFING AND JAMMING."

## §8 CTA Band (orange-red, full-bleed)
- H2 "Ready to harness your Op / Intelligence?" + large outlined "( )" shape + email field + "CONTINUE" button (disabled) + hidden success text "Thanks. We'll be in touch shortly." and "THIS BOX WILL AUTOMATICALLY CLOSE IN5…" (truncated).
- Below the band: "GET IN TOUCH TO LEARN MORE.", "PHONE" "+1 555 010 0100", "GENERAL INQUIRIES" "hello@beaconlabsone.example", "PRESS" "hello@beaconlabsone.example". Sign-up row: "SIGN UP FOR UPDATES" + email field + "SUBSCRIBE".

## §9 Footer (black)
- Link "Platform"; heading "Solutions" (count "4") — "Cyber/EW", "Predictive Maintenance", "Compliance", "Research"; heading "About" (count "2") — "Company", "Careers", "Insights", "Contact".
- "FORGED IN AMERICA. FOR AMERICA." + small flag; "Beacon Labs One HQ", "100 EXAMPLE AVENUE,", "SUITE 1", "FAIRVIEW, ST 00000"; giant orange wordmark "Beacon Labs One"; legal links "LICENSE AGREEMENT", "PRIVACY POLICY", "TERMS OF USE". "©2026 Beacon Labs One, INC." exists in page text but was not seen rendered.

## §10 Subpages
- /contact: H1 "Get In Touch."; orange right panel with a wireframe triangle/cube, heading "Ready To Learn More About Beacon Labs One?" + "Beacon Labs One ENABLES SMARTER, FASTER DECISIONS THROUGH REAL-TIME DATA ACCESS, CONTEXTUAL INSIGHTS, AND ACTIONABLE ANALYTICS AT THE EDGE FOR COMMERCIAL AVIATION, RAIL, AND DEFENSE." Form "Contact Us": "FIRST NAME *", "LAST NAME *", "COMPANY / AGENCY *", "TITLE", "SUBJECT *" (options "Please select a subject", "General Inquiries", "Meeting Request", "Demo Request"), "MESSAGE *", checkbox "I AM A HUMAN", "SUBMIT", "THANKS. WE'LL BE IN TOUCH SHORTLY."
- /careers: H1 "Careers."; heading "Keeping the world's most critical systems secure." + "FORGED IN AMERICA. FOR AMERICA. WE'RE NOT JUST PROTECTING TODAY'S SYSTEMS THAT DEFEND NATIONS AND POWER ECONOMIES - WE'RE BUILDING THE DIGITAL OPERATING SYSTEM FOR TOMORROW'S FLEETS." + "Join us in building solutions that protect America's defense and transportation systems."
  - Values: "Mission-First Mindset." — "WE EXIST TO PROTECT THE SERVICEMEMBERS WHO DEFEND OUR NATION AND SECURE THE CRITICAL SYSTEMS THAT KEEP OUR ECONOMY MOVING."; "Relentless Innovation." — "WE'RE MOTIVATED BY THE CHALLENGE OF SOLVING THE TOUGHEST PROBLEMS FACING TRANSPORTATION AND DEFENSE INDUSTRIES."; "Data-Driven Precision" — "WE MAKE DECISIONS ROOTED IN DATA, GIVING OUR TEAM AND STAKEHOLDERS THE MOST INFORMED PERSPECTIVE POSSIBLE WHEN LIVES AND MISSIONS ARE ON THE LINE."
  - Quotes: Avery Lund (External Affairs), Harper Vale (Hardware Engineering), Morgan Reyes (Research), Adrian Kosta (Former Managed Services) — quote text not verified.
  - "BLO Culture" — "Culture at Beacon Labs One." — "WE ARE A GROUP OF DOERS FROM A VARIETY OF BACKGROUNDS ACROSS BOTH PUBLIC AND PRIVATE SECTORS. WE PRIDE OURSELVES ON HIRING LOW-EGO, HIGH-HORSEPOWER INDIVIDUALS." + link "See open roles."
  - Benefits: "Full Family Health Coverage" / "Medical Coverage", "Flexible Leave", "Parental Leave" (12 paid weeks), "Financial Benefits" (401(k) + employer match), "Health Benefits" (monthly FitPass credits).
  - Teams: "Product Engineering", "Value Engineering", "Go-to-Market", "General & Administrative".
  - Open Roles (each "Apply Now"): "Director of Government Affairs" (HQ), "Electrical Engineer" (HQ), "Electromechanical Engineer" (HQ), "Mechanical Engineer" (HQ), "Revenue Operations Specialist" (REMOTE/HQ), "Senior Procurement & Supply Chain Specialist" (HQ), "Senior Technical Project Manager" (HQ), "Solutions Engineer" (REMOTE/HQ), "Systems Engineer" (REMOTE/HQ), "Test Engineer" (HQ).

## §11 Cookie Dialog
- Black box fixed bottom left on every page: "Cookie Consent" + ACCEPT ALL / REJECT ALL / MANAGE PREFERENCES; it covers part of the content.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / Easing | Status |
|---|---|---|---|---|---|
| 1 | Black "LOADING..." loader | Load | Black screen + wireframe radar/cube + "LOADING..." | 1s steps(1) infinite (4 SVG frames, delays 0/−0.25/−0.5/−0.75s); no exit transition | Verified |
| 2 | Sticky header | Scroll | Wordmark + "MENU" pill always visible | not timed | Verified |
| 3 | B/W hero photo swap | Scroll | Airliner → warship → ground vehicle | not timed | Verified |
| 4 | H1 "Op / Intelligence" scale/shift | Scroll | Orange panel and H1 scale and move | not timed | Verified |
| 5 | Solution & news cards fade/slide in | Scroll | Cards fade to full in viewport | not timed | Verified |
| 6 | "System Status" binary digits change | Load / Scroll | Digit column changes | not timed | Verified |
| 7 | Orange CTA blur-in from below | Scroll | Band blurs in from below | not timed | Verified |
| 8 | Persistent cookie dialog | Load | Black box bottom left | not timed | Verified |
| 9 | "MENU" | Click | Not opened | — | Not verified |
| 10 | Solutions carousel arrows | Click | Not clicked | — | Not verified |
| 11 | "EXPLORE" / "READ MORE" | Click | Not clicked | — | Not verified |
| 12 | "CONTINUE" / "SUBSCRIBE" / "SUBMIT" | Click | Not clicked | — | Not verified |
| 13 | Pop-up / modal | — | None | — | Does not exist |
| 14 | Announcement bar | — | None | — | Does not exist |

## Responsive
- Only desktop (~1920×1000) observed. Measured breakpoints 750/749px, 1025px, 1280px; stack columns below 750px.

## What Does Not Exist
- No populated pricing/about/blog pages; no prices anywhere (only "$99 Million" and "200 NAUTICAL MILES"); no announcement bar, pop-up or modal; no contact details beyond the HQ address, phone and the two email lines; no visible "404" text on the 404 pages.

## Build
- One self-contained index.html, inline CSS/JS, generic font stacks, CSS/SVG placeholders for photos, views for Home / Contact / Careers, short loader, dismissable cookie dialog, prefers-reduced-motion respected.

## Verify
- All copy verbatim, truncations kept, no external requests, no media tags, motion disabled under reduced motion.
