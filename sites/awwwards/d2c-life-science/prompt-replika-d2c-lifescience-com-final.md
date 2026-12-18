# Solstice Works Collective — GMP Consultancy Scroll Story (1:1 Replica Prompt)

## Role
You are a creative front-end developer who builds scroll-driven consultancy sites: a block cube that falls apart into a platform, a turning DNA helix and uppercase mono text.

## Goal
Replicate the one-page site of Solstice Works Collective, a fictional life science quality consultancy, with its "Our Story" overlay. One `index.html`. English copy verbatim.

## Rules
- Copy exactly, including "RISKS MANAGEMENT" and "A ADEQUATELY SET".
- Service 03 shows its label only; its text was never captured. FAQ answers and "THE FOUNDERS" were never opened.
- Links in the contact panel have no hover change. No cookie banner.
- The cube and helix are simple CSS block geometry, labelled as 3D placeholders; photos are labelled placeholders. Generic fonts; no external requests.

---

# Replica Specification

## §1 Look
Dark grey-green #3D443D and #2A2F2A, pale sage #E6F6ED type and blocks, mid sage #717F71, pale grey-green sections #C7D1C9. Very large white headings, small uppercase mono body, 4px corners.

## §2 Intro, header, hero
Sage screen "PRECISION IN DATA, IMPACT IN CULTURE". A pale square logo top-left and "CONTACT US" pill top-right stay visible. A large cube of small blocks; "Solstice Works" / "Collective"; "VALMONT - FRANCE", "SCROLL TO DISCOVER", "DATA DRIVEN GMP. MEANINGFUL IMPACT."; "* WE DRIVE GMP EXCELLENCE BASED ON RISKS MANAGEMENT APPLIED TO COMPLIANCE AND ORGANIZATIONAL PROCESSES. THROUGH DATA-DRIVEN INSIGHTS AND HANDS-ON LEADERSHIP, WE EMPOWER ORGANIZATIONS TO MOVE BEYOND COMPLIANCE, OPTIMIZE OPERATIONS, AND CREATE LASTING IMPACT."

## §3 Change and platform
"CHANGING THE WAY QUALITY AND COMPLIANCE ARE MANAGED"; "WE HARNESS DATA-DRIVEN INSIGHTS TO TRANSFORM QUALITY INTO A STRATEGIC ADVANTAGE BY LEVERAGING DEEP GMP KNOWLEDGE AND OPERATIONAL EXCELLENCE."; outline buttons "OUR STORY", "THE FOUNDERS". The blocks flatten into a tiled platform with "75% OF RE-ENGAGEMENT RATE", "UP TO 10 PROJECTS IN PARALLEL", "STEP IN WITHIN 15 DAYS WHEN URGENT".

## §4 Services (one screen each, helix at right, "GET IN TOUCH")
- "01 AUDIT": "AUDIT TO REVEAL, CORRECT, AND STRENGTHEN"; "AUDITING IS A STRATEGIC LEVER THAT IDENTIFIES OPPORTUNITIES FOR IMPROVEMENT, SECURES PROCESSES AND GUARANTEES SUSTAINABLE COMPLIANCE."; "EVERY AUDIT IS CONCEIVED AS A PROACTIVE, STRUCTURED AND PERFORMANCE-ORIENTED PROCESS. WE ANALYZE QUALITY SYSTEMS IN DEPTH, IDENTIFY GAPS AND PROPOSE TARGETED, OPERATIONAL ACTION PLANS. THANKS TO OUR SECTOR-SPECIFIC EXPERTISE, WE DELIVER CONCRETE RECOMMENDATIONS, PRIORITIZED ACCORDING TO RESOURCES AND RISKS, ENABLING ROBUST PROCESSES IN LINE WITH THE LATEST STANDARDS."; "IN NEED FOR AN AUDIT?"
- "02 CONSULTING": "ADVISE TO TRANSFORM AND SUSTAIN"; "RELEVANT CONSULTING INFORMS STRATEGIC DECISIONS, ALIGNS QUALITY OBJECTIVES AND SUPPORTS BUSINESS CONTINUITY."; "OUR CONSULTING APPROACH IS BASED ON ACTIVE LISTENING TO OUR CUSTOMERS' CHALLENGES AND IN-DEPTH ANALYSIS OF THEIR ENVIRONMENTS. WE OFFER TAILOR-MADE SOLUTIONS, COMBINING REGULATORY EXPERTISE, DATA INTERPRETATION AND STRATEGIC VISION. WE SUPPORT THE IMPLEMENTATION OF ROBUST, HIGH-PERFORMANCE QUALITY SYSTEMS, DESIGNED TO GENERATE A LASTING IMPACT AND PERFECTLY ALIGNED WITH YOUR DEVELOPMENT AMBITIONS."; "IN NEED FOR A GMP CONSULTING?"
- "03 TRAINING"
- "04 PROJECT MGMT": "SERVICES ARE PART OF OUR DNA"; "EFFICIENT AND SECURE MANAGEMENT BASED ON A PROVEN METHODOLOGY, PROPRIETARY TOOLS AND CLEAR GOVERNANCE, OFFERS OUR CUSTOMERS RELIABLE DELIVERABLES, ON TIME AND IN ACCORDANCE WITH EXPECTATIONS."; "WORKLOAD, SCOPE RISKS AND CHANGES ARE CONTROLLED THROUGH PROPRIETARY TOOLS TEMPLATES AND A RISK BASED APPROACH FOR PRIORITY SETTING, INCLUDING BOTH RESOURCES AND COMPLIANCES ASPECTS. ALL IS MANAGED THROUGH A STRUCTURED COLLABORATION PLATFORM, ENSURING EASY ACCESS TO INFORMATION, AND SECURED DATA MANAGEMENT."; "GOVERNANCE COMBINES CORE TEAM FOR TASKS EXECUTION AND A ADEQUATELY SET STEERING COMMITTEE FOR SCOPE TIME AND COST DECISIONS WITH DOCUMENTED ESCALATIONS."; "IN NEED FOR PROJECT MGMT?"

## §5 FAQ, capsules, contact
"FREQUENTLY ASKED QUESTIONS", outline cube tiles at left; "HOW IS MY DATA MANAGED?", "HOW MANY CONSULTANTS WILL BE WORKING ON MY PROJECT?", "WHAT IS YOUR SCOPE OF ACTIVITY?", "WHAT ARE YOUR REFERENCES?", "WHAT ARE THE SKILLS OF THE Solstice Works Collective TEAM?", each "VIEW"; "FAQ CTR: 7", "SCROLL A LITTLE MORE". Two capsules with floating cubes merge into one, "[CONTACT]". Contact: "CLOSE", "READY TO GET TO WORK?", "LET'S GET IN TOUCH!", "EMAIL" "hello@solsticeworkscollective.example", "ADDRESS" "4 RUE DES TILLEULS" "99000 VALMONT" "EST - FRANCE", "PHONE" "(+33)0 00 00 00 00", "SOCIAL" "NETWORK", "[COPYRIGHT 2026 - Solstice Works Collective]", "LEGAL MENTIONS", "CARVED OUT OF PASSION BY PAPER LANTERN".

## §6 Our Story overlay (address unchanged)
Black-and-white photo of a modern office block at left with small pillar tiles beneath; "BACK TO THE HOMEPAGE", "OUR STORY", "Solstice Works Collective", "WHEN ADRIEN AND LUCAS MET 25 YEARS AGO, THEY SHARED A CONVICTION: QUALITY SHOULD BE A DRIVING FORCE, NOT A CONSTRAINT. DRIVEN BY A COMMON VISION, IN 2021 THEY CREATED Solstice Works Collective TO OFFER AN INNOVATIVE APPROACH, COMBINING FIELD EXPERTISE, THE POWER OF DATA AND HUMAN COMMITMENT."

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Cube turns, breaks apart, flattens into a platform | scroll | verified |
| 2 | Helix turns and grows until it fills the screen | scroll | verified |
| 3 | Two capsules join into one (0.6 s stand-in) | scroll | verified |

All other motion is scroll-linked with no measured duration. With `prefers-reduced-motion`: static shapes and stacked sections.

## Responsive
Only desktop was checked. On phones shapes sit behind the text.

## What Does Not Exist
Cookie banner, popups, FAQ answers, pillar names.

## Build
One `index.html`; a sticky first scene driven by scroll progress.

## Verify
- Scrolling back reassembles the cube.
- No external requests.
