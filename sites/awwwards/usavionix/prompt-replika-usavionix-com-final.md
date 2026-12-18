# Harbor Craft Studio — Autonomous Jet Drone Defense Site (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds cinematic, dark defense-tech product sites: a pinned drone sequence over monochrome aerial photography, HUD labels and sparse amber accents.

## Goal
Build a 1:1 replica of the Harbor Craft Studio homepage (harborcraftstudio.example), a fictional maker of jet-powered autonomous drone systems for defense, with its About page as a second in-page view. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`).

## Rules
- Copy text verbatim, keep all-caps, and keep the source's inconsistencies: homepage footer "© Harbor Craft Studio Inc.2026" (no space), About footer "© Harbor Craft Studio Inc. 2026" (with space); hero says "KESTREL ONE" while the menu lists "Kestrel".
- Numbers exactly: "250+ MPH", "200+ MI", "21+ HR", "2,500 FT".
- Colours (described, no hex published; use these estimates): black `#050505` and charcoal `#16181A` pages, white `#FFFFFF` type, pale grey `#9A9EA3` secondary text, warm amber `#F2A33A` used sparingly for threat labels, map dots and callout lines.
- Type: very large, tight, bold all-caps sans headings; small light body; large thin numerals; small all-caps labels. Generic font stacks only.
- Imagery: monochrome aerial photography (forest → mountains → night city) as CSS gradients; the black delta-wing drone as inline SVG.
- Do not add sections, forms, popups, cookie banners or newsletters. Durations were not recorded: choose natural values.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "Harbor Craft Studio". About tab title "Harbor Craft Studio | Advanced Jet Drone Systems for ISR & Defense". Observed 27 Nov 2026, desktop.

## §2 Preloader
Black screen, dark delta-drone silhouette, thin progress bar and the text "SLOW CONNECTION" (the source loads very slowly). Keep it short in the replica.

## §3 Header and Side Nav
Header: "Harbor Craft Studio" left, "Contact" and a hamburger right. The hamburger opens a right-side panel: "Harbor Craft Studio", "Kestrel", "Bastion AI", "VELA", "Meridian", "About Us", "A new chapter for the team — we're hiring.", "A new chapter for partners — we're hiring.", "© Harbor Craft Studio Inc.2026", "Notes", "Privacy Policy", "Terms of Use". Vertical side nav: "SPECS", "MISSION", "BASTION AI", "SYS ANALYSIS", "MISSION 04".

## §4 Hero
Black drone fades in slowly over aerial photography. Heading "Securing the skies with autonomous intelligence". Subtext "Meet the KESTREL ONE. The jet-powered autonomous system built for defense, designed to detect, classify, and respond to airborne threats." Buttons "SPECS", "SCROLL TO EXPLORE"; small label "SCROLL TO EXPLORE".

## §5 Intro and Missions
Heading "The next chapter of national security". Paragraph "The skies are changing. Cheap, fast, and hard-to-detect airborne threats are redefining how nations must think about airspace security. Our answer is a new class of autonomous, jet-powered drone systems. Built for speed, built to scale, built to defend." Then "One platform, many missions." with six cards:
(01) AUTONOMOUS INTERCEPTION — "KESTREL ONE engages fast-moving threats directly, intercepting them before they reach critical assets or population centers."
(02) PERSISTENT SURVEILLANCE — "KESTREL ONE maintains continuous, wide-area coverage, watching over vast territories and critical infrastructure with unblinking endurance."
(03) AREA DENIAL — "By creating a denied airspace, KESTREL ONE deters intrusions, forcing hostile aircraft to avoid protected zones."
(04) CRITICAL ASSET PROTECTION — "KESTREL ONE provides a permanent defensive shield for ports, energy facilities, data centers, and other strategic infrastructure."
(05) SWARM CAPABILITY — "Multiple KESTREL ONE aircraft operate together in synchronized formations, covering more ground and responding to coordinated threats as one."
(06) MISSION ADAPTABILITY — "KESTREL ONE rapidly adapts to evolving threats, reconfiguring in flight and applying lessons from every deployment."

## §6 The Problem
"THE PROBLEM" / "THE PROBLEM WITH TRADITIONAL AIR DEFENSE" / "The gap is growing between what airborne threats can do and what our defenses can handle. Current systems are slow to acquire targets, limited in coverage, and expensive to scale. Our adversaries are innovating faster than we are responding."

## §7 Specs
"SPECS" / "KESTREL ONE — THE NEXT GENERATION". Stats: "250+ MPH" Top Speed, "200+ MI" Range, "21+ HR" Endurance, "2,500 FT" Service Ceiling.

## §8 Pinned Sequence and Detection
Pinned while scrolling: the drone rotates and the backdrop moves forest → mountains → night city, with captions "Swarm and system coordination", "Mission presets", "Autonomy", "Command interface". Detection stage: amber labels sweep across — "THREAT DETECTED", "TARGET ACQUIRED", "THREAT PROFILE", "THREAT LEVEL // HIGH", "SYSTEM STATUS // ENGAGING".

## §9 Bastion AI
"BASTION AI" / "The central nervous system of the KESTREL ONE platform." / "Bastion AI is the embedded intelligence at the heart of every KESTREL ONE aircraft — built for the way autonomous systems are now developed." Features: "ONBOARD COMPUTE" — "Bastion runs directly on KESTREL ONE, enabling real-time decision-making at the edge, without dependence on a distant command center."; "SENSOR FUSION" — "Thermal imaging, radar, and vision data merge into a single, coherent picture of the airspace."; "ADAPTIVE THINKING" — "Bastion analyzes each threat and adapts its response — choosing when to engage, when to follow, and when to reposition."; "MISSION MEMORY" — "Every flight teaches the system. Bastion learns from each deployment, refining its strategies for the next mission." Steps "SYSTEM 01 // CLASSIFICATION", "SYSTEM 02 // DECISION", "SYSTEM 03 // EXECUTION", "SYSTEM 04 // LEARNING". A map with pulsing amber dots.

## §10 System Analysis and Mission Scenario
"SYSTEM ANALYSIS" / "SYSTEMS CHECK" boot lines: "BOOTING KESTREL ONE…", "BASTION AI ONLINE", "SWARM LINK ESTABLISHED", "THREAT DATABASE SYNCED", "MISSION SYSTEMS READY". "MISSION SCENARIO // INBOUND HOSTILE UAS" with "MISSION 01 — AUTONOMOUS INTERCEPTION" to "MISSION 06 — MISSION ADAPTABILITY" and "MISSION 04 — COORDINATED RESPONSE"; labels "SEQUENCE LOG", "SYSTEM CHECK".

## §11 Footer
"Harbor Craft Studio", "THE NEXT CHAPTER OF NATIONAL SECURITY", "Join the mission.", "CONTACT US", menu links, the two hiring lines, "© Harbor Craft Studio Inc.2026", "Notes", "Privacy Policy", "Terms of Use".

## §12 About View
"About" / "Advancing autonomy to protect nations, strengthen resilience, and shape the future of defense and critical infrastructure." / "The future of defense, emergency response, and infrastructure security will depend on autonomous systems capable of seeing, deciding, and acting faster than emerging threats." / "Harbor Craft Studio is building that future with dual-use autonomous platforms engineered for both military and critical civilian missions." Three blocks: "The Economics — Covering large areas and long distances with aircraft, crews, and patrols scales with every square mile. Intelligent autonomous coverage doesn't. The cost gap widens every year." "The Inflection — Onboard compute can now run serious models in the air. Intelligence no longer has to live in a command center on the other end of a link." "The Flywheel — Every flight feeds Meridian, our intelligence foundation. The system gets smarter with every deployment, and that advantage compounds." Then "Contact Us" and footer "© Harbor Craft Studio Inc. 2026".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Preloader | Load | Drone silhouette, thin bar, "SLOW CONNECTION" | Verified |
| 2 | Hero drone | Load | Slow fade-in | Verified |
| 3 | Pinned sequence | Scroll | Drone rotates, backdrop changes forest → mountains → night city | Verified |
| 4 | Threat labels | Scroll | Amber labels sweep across the screen | Verified |
| 5 | Map dots | Auto | Amber dots pulse | Verified |
| 6 | Menu panel | Click | Slides in from the right | Verified |
| 7 | Hover effects | Hover | Not observed; do not invent | Not verified |

## Responsive
Only desktop was observed. Under 800px hide the side nav, stack mission cards and stats in one column.

## What Does Not Exist
No cookie banner, no newsletter, no forms, no prices, no video player.

## Build
Single `index.html`, inline CSS and JS; inline SVG drone; CSS gradient landscapes; `#about` hash shows the About view. Links use `#`.

## Verify
Preloader clears; menu slides in; pinned drone rotates with scroll; stats verbatim; About view and footers keep the spacing difference; no external requests.
