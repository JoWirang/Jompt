# RelayFlow — AI Operating Systems for Service Businesses (1:1 Replica Prompt)

## Role
You are a front-end developer who builds confident B2B software sites: dark cinematic hero, cream editorial sections and one copper accent.

## Goal
Replicate the home page and "/os" view of RelayFlow, a fictional company building operating systems for service firms. One `index.html`. English copy verbatim.

## Rules
- Copy exactly. The clipped customer name stays "QQLX". A garbled footer string seen in capture is not copy.
- "RelayFlow OS" turns copper on hover, with no dropdown. Buttons send nothing.
- The "/os" view shows only the same hero; nothing below it was seen.
- No cookie banner, popup or login.
- The hero video and logos are placeholders or plain text. Generic fonts; no external requests.

---

# Replica Specification

## §1 Palette
Near-black #0B0B0B, off-white #EDEBE7, darker off-white #DFDDD9, charcoal #272A2A, copper #CC6437.

## §2 Nav and hero
"RelayFlow", "RelayFlow OS", "INDUSTRIES", "COMPANY", "TALK TO US". Dark hero with slowly drifting blurred warm brown, orange and blue-grey shapes (a looping video) and a white star emblem: "BUILD THE BUSINESS AI MAKES POSSIBLE.", "RelayFlow builds operating systems that run your business and work alongside your team to ensure a successful AI Transformation.", "TALK TO OUR TEAM". On load: black with only the button, then the hero.

## §3 Statement
"The next twenty years belong to services businesses rebuilt from the ground up around AI." / "Your business. One operating system." / "Your business's knowledge, data, and operations turned into software. AI runs the operation with your team in control."

## §4 Operating system
"RelayFlow OS / A CONNECTED JOB", "FOLLOW THE WORK":
- "01 Estimate": "Plans and scope become a draft estimate. Your team reviews the price and the work promised."
- "02 Schedule": "Approved scope and crew availability become a schedule. The job carries its requirements forward."
- "03 Record work": "Field notes and completed work update the same job record. The office sees what happened."
- "04 Invoice": "Completed work and agreed terms become an invoice for review. Billing starts with the job record."
Dark diagram: "People direct", "AI does the work", "Records connect"; "Knowledge, decisions and work become one operating system."; "Start where work gets stuck. Connect the next workflow around it."; "EXPLORE RelayFlow OS ↗", "Construction ↗", "Field service ↗", "Distribution ↗".

## §5 Bootcamp
"FAST TO START. BUILT TO COMPOUND.", "Start with a three-day bootcamp.", "One workflow. Your data. Our engineers on site, building with your team.", "DISCUSS A BOOTCAMP ↗".
- "3 days": "THE BOOTCAMP", "A prototype on your data.", "Test it with your team on the work you actually do.", tags "PROTOTYPE", "YOUR DATA", status "PROTOTYPE / RUNNING ON YOUR DATA"
- "3 weeks": "THE FIRST WORKFLOW", "A working, integrated workflow.", "Connected to your systems. In daily use by your team.", tag "YOUR SYSTEMS", "LIVE WORKFLOW / INTEGRATED"
- "3 months": "THE BUSINESS", "Your full operating system.", "Connected across your business. Built around how you work.", tags "DATA", "INFRASTRUCTURE", "FULL OS / SHARED FOUNDATIONS"

## §6 Value
"ONE FOUNDATION. MORE POSSIBILITY.", "The value compounds.", "Each new workflow builds on the data, integrations and rules already in place. The model of your business deepens. The next improvement starts further ahead.", "We operate, maintain and improve the system with your team.", "FIRST WORKFLOW → FULL BUSINESS UNIT → CONNECTED & AUTOMATED BUSINESS → ALWAYS-ON, SELF-IMPROVING BUSINESS", "The clock starts on site, with scope and access agreed. You retain access to your application, data and infrastructure. We keep improving the system with you.", "HOW THE ENGAGEMENT RUNS ↗".

## §7 Proof
"These companies run on systems we built." "CUSTOMERS": SLATE-FIRE, ROOK, IONA, QQLX, KMN, OTI. "BACKED BY": Axelrow, HALVORSEN BRIGHT, COMMON SPARK. "OUR TEAM COMES FROM": MKG, Harbor Sloane, Pearwood, Cloudsail, Orbit, BRIGGS & COMPANY.
"HEAR FROM OUR PARTNERS →", "Hear from our partners":
- "01 / 04": "RelayFlow's system isn't just transformational for us—it's revolutionary." — "DANA KESSLER | ROOK COMMERCIAL, CFO"
- "02 / 04": "What sets RelayFlow apart is how fast they think and how fast they build."
- "03 / 04": "RelayFlow was so good we wanted them on our cap table."
- "04 / 04": "We're running on a 1973 hatchback and you're building us a race car."

## §8 Closing and footer
"Let's build your operating system.", "Become an AI-native business and see how AI can make a difference in 3 days.", "TALK TO OUR TEAM", "HOW A BUILD RUNS". Black footer: "RelayFlow", "START WITH A SINGLE WORKFLOW.", "IN DAILY USE IN 3 WEEKS", "TALK TO US", "JOIN US", "EST. 2025"; "INDUSTRIES": CONSTRUCTION, FIELD SERVICE, DISTRIBUTION, ANY INDUSTRY; "PLATFORM": RelayFlow OS, FORGEWORKS; "COMPANY": HOW WE WORK, BLOG, ABOUT, CAREERS, CONTACT; "NETWORK", "ECHO", "ALL RIGHTS RESERVED 2026©", "PRIVACY", "TERMS".

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Black with button, then hero | load | seen, not timed |
| 2 | Blurred shapes drift | idle | video content |
| 3 | Statement words fade in (0.65 s, 65 ms apart) | scroll | measured in code |
| 4 | "RelayFlow OS" turns copper | hover | seen |

With `prefers-reduced-motion`, no intro, drift or word fade.

## Responsive
Only desktop was checked. On phones the nav keeps "TALK TO US" and grids stack.

## What Does Not Exist
Cookie banner, popups, dropdowns, forms.

## Build
One `index.html`, hash view `#/os`.

## Verify
- Four steps, three horizons, four quotes.
- No external requests.
