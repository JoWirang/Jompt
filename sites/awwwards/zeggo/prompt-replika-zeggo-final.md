# RelayFlow Co — AI-IoT HVAC Platform Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds black, full-screen, scroll-driven landing pages with thin white wireframe illustrations and bold sans-serif headlines.

## Goal
Build a 1:1 replica of the RelayFlow Co site (fictional, https://relayflowco.example): a Singapore AI-IoT platform that unifies all HVAC brands into one system. One `index.html` with two views: the home page and a "Contact" view (opened from "Request Demo", with a way back). English copy verbatim.

## Rules
- Copy text verbatim, including "RelayFlow Co®" and the doubled item titles in Why Us ("Transformation Transformation").
- Colour and type in words only: black page, white text and white pill buttons with black text, red-orange accent for the logo, highlighted phrases and some wireframe lines, light grey body text. Bold sans-serif headings, mostly left aligned. Generic font stacks only.
- City blocks and room interiors are thin white wireframe line drawings (inline SVG). Brand logos are white text placeholders.
- No prices, no loader, no autoplay video, no carousel, no cookie dialog. No `<video>`, no external resources. The contact form is never submitted.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
RelayFlow Co, AI-IoT HVAC platform, Singapore. Company profile / landing page. Observed on desktop 1919×998. /contact loads; /pricing, /about, /blog and /careers are a black 404 template: giant white "404", "Page not found", "The page you're looking for doesn't exist or has been moved.", white pill "Back to Home".

## §2 Header (sticky)
Red-orange logo "RelayFlow Co®" top left; "Solutions" and "Request Demo" top right. A small "Scroll" indicator sits bottom right on most home viewports.

## §3 Hero
Full-screen black with a thin white wireframe of city blocks top right. H1 "Unified Platform for a Sustainable Future". Supporting line begins "Discover an advanced AI-powered solution tailored to enhance the performance and efficiency of your…". White pill "Request Demo".

## §4 Our Mission
Wireframe room interior with a ceiling AC unit, some red-orange lines. Heading "Our Mission". Text (summarised): integrate all HVAC brands into one unified system for complete control and optimal efficiency.

## §5 Benefits of Integrating RelayFlow Co with your HVAC Systems
Long pinned, scroll-driven section over a wireframe room; four numbered items: 01 "Energy Saving" — optimises performance, detects faults early, cuts wasted energy and service trips, lowers costs; 02 "Cost Reduction" — recommends cost-effective fault fixes and identifies when service is really needed; 03 "Bridging the Knowledge Gap" — no HVAC expertise needed, AI handles fault detection through optimisation; 04 "Zero-Human Intervention" — 24/7 monitoring, early fault detection and energy optimisation without manual input.

## §6 Why Us
Black, large white heading "Why Us", three items arranged diagonally: 01 "Transformation Transformation" — transform HVAC systems with an AI-IoT platform integrating AI monitoring and fault detection; 02 "Sustainability Sustainability" — reduce energy use and service trips to help reach sustainability goals; 03 "Continuity Continuity" — seamless, uninterrupted HVAC performance with 24/7 monitoring, early fault alerts and timely maintenance. Red-orange highlights: "AI-IoT platform", "sustainability goals", "uninterrupted HVAC performance".

## §7 Introducing RELAY-BOT
Heading "Introducing RELAY-BOT Your AI Technical Assistant". Text (summarised): a personal HVAC AI assistant giving real-time insight and precise fault diagnostics. Also "Explore Digital Twin Functionality" and "RelayFlow Co FlowHub creates a real-time virtual model of your HVAC systems." Dashboard labels: "Unit Health", "Gas Temp", "Suction", "EV Opening", "Cooling Capacity", "Liquid Temp".

## §8 Multi-brand compatibility for all your HVAC systems
White logo grid, 2 rows × 4 columns: "NORDAIR", "KELVO", "Auracool", "SORA THERMAL", "BRISKA", "HALVEN", "CORVA", "FROSTLINE DIRECT". Do not add more.

## §9 Integrating AI into your building's HVAC systems
Six numbered items in a two-column grid over a wireframe building interior: 01 "Early Fault Detection and Diagnosis"; 02 "Lifespan Prediction"; 03 "Digital Twin Visualization"; 04 "AI Engineer Assistant"; 05 "Predictive Maintenance"; 06 "System Optimization" — choose rule-based control or AI-based automation that adjusts the HVAC system.

## §10 Our Goal (closing CTA)
Label "Our Goal". Heading "Tailored AI-driven HVAC solutions to help you meet your sustainability goals." Sub-label "Centralized HVAC Management Platform". Text (summarised): see how smart HVAC can raise efficiency, cut costs and support sustainability goals — contact us for a personal demo. White pill "Request Demo Today".

## §11 Footer
"Optimize Your HVAC Systems Today", tagline "The one stop solutions for unifying all your HVAC systems", links "Home", "Solutions", "Contact Us", "Careers", "Email hello@relayflowco.example", "Phone +65 6000 0000", button "Contact Us", "© 2025 Copyright RELAYFLOW HOLDINGS PTE. LTD.", "Terms & Conditions", "Privacy Policy", "Designed by Studio Null", and a giant cropped red-orange "RelayFlow Co" wordmark at the very bottom.

## §12 Contact view
"Contact Us", "Reach out to our team", text (summarised): help exploring how RelayFlow Co integrates with existing HVAC systems across sites; button "Request Demo Today"; "Email hello@relayflowco.example", "Phone +65 6000 0000", "Address RELAYFLOW HOLDINGS PTE. LTD. 88 Example Road #02-220 Example Industrial Estate Singapore (400000)". Then "Request Demo" / "Talk to an Expert" form: pill radios "Industry *" — "Retail", "Construction", "Hospitality", "F&B", "Others"; "Full Name *" ("Your Name"), "Email *" ("Your Email"), "Phone *" ("Your Phone Number"), "Description of needs" ("Your Description"), button "Submit".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Wireframe changes viewpoint | Scroll | City/room wireframe shifts angle | not timed | Verified |
| 2 | Benefits pinned, text swaps | Scroll | Sticky section, items swap | not timed | Verified |
| 3 | Heading/text reveal | Scroll | Fade up on entry | delay 0.6s H1 / 1.0s subtext | Verified |
| 4 | Sticky header | Scroll | Header stays visible | 800ms cubic-bezier(.625,.05,0,1) | Verified |
| 5 | Logo grid | Load | Static | — | Verified |
| 6 | Button letter roll | Hover | Characters roll, 7ms stagger | 625ms cubic-bezier(.625,.05,0,1) | Not verified |
| 7 | Scroll indicator | Load | Line loops | 2s cubic-bezier(.77,0,.175,1) infinite | Verified (CSS) |
| 8 | Loader, autoplay video, carousel, cookie dialog | — | None | — | Does not exist |

## Responsive
Only desktop observed. Two-column grids collapse to one column under 768px; H1 27px base, 38px at 48rem, 56px at 64rem.

## What Does Not Exist
No prices or plans, no loader, no autoplay video, no carousel, no cookie dialog, no extra brand logos.

## Build
One self-contained `index.html`, inline CSS and JS, inline SVG wireframes, generic font stacks.

## Verify
All sections in order with verbatim copy; header sticky; Benefits pins and swaps items on scroll; Contact view opens and returns; form does not submit anywhere.
