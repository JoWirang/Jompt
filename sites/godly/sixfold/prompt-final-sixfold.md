# Northstack House — AI Underwriting Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds clean B2B SaaS landing pages for regulated industries: white space, pink brand accents, quote cards, stat rows and report teasers.

## Goal
Build a 1:1 replica of Northstack House (https://northstackhouse.example), a fictional AI underwriting product for commercial P&C and life & health insurers. One `index.html` with hash views: home (`#/`, tab "Northstack House | AI for Insurance Underwriters"), careers (`#/careers`, tab "Careers | Work At Northstack House"), and one shared 404 view for `#/pricing`, `#/about`, `#/blog`, `#/contact` (tab "Not Found"). English copy verbatim.

## Rules
- Copy text verbatim. Truncated copy is built only up to the cut and marked "[truncated]"; never complete it. No prices exist anywhere.
- The 404 view has no H1 (its heading is an H3 "Page Not Found"), no header and no footer.
- Colours: white background, pale pink hero, deep pink trusted-by band, black text, black "Go Home" button. Measured tokens (reference): pink #db358c, pale pink #ffe8f4, off-white #fafafa, slate #2e3141. Generic font stacks only (measured faces "Grotesk O", "Studio Sans F", "Plex-style Mono" are reference only).
- Imagery is CSS/SVG placeholders (low-poly pink brain in a dotted circle; pink placeholder cards). No video element.
- The "Meet the AI Underwriter" frame is an empty pink box; build no grid or challenge inside it.
- The cookie dialog is present bottom-left on every view and stays open (static panel).

---

# Replica Specification

## §1 Identity
Name "Northstack House"; AI underwriting landing page; English; container max width 1280px; radius 6px.

## §2 Announcement bar and header
- Pink bar at the very top: "AI fluency lessons from PartnerCo Re and Empire Life Mutual's structured settlements team. Read the blog →"
- Header, not sticky: pink geometric mark + "Northstack House"; "Products" (dropdown, not opened), "Responsible AI", "Customers", "Resources" (dropdown, not opened); outlined button "Get Started".

## §3 Hero
Eyebrow "UNDERWRITING AI". H1 "The AI Brain Behind Better Underwriting". Copy "Northstack House is underwriting AI that already knows the job. What to look for. How to think through risk. What good underwriting looks like. Across commercial P&C and life and health, from day one." Button "Request Demo →". Right: large pale pink low-poly brain inside a faint dotted circle on a pale pink background.

## §4 Trusted-by band (deep pink)
"TRUSTED BY LEADING INSURERS" — "tessera", "SKYLINE SPECIALTY INSURANCE", "Warden", "ZERMATT", "APEX".

## §5 Customer quotes
1. "Underwriters adopt AI when it automates the parts of their job they're required to do" — "Liam Jonas", "CEO @Agency at Tessera Insurance".
2. "Northstack House enhances underwriting insight, consistency, speed of analysis and response" — "Andrew Robson", "Chairman & CEO @Skyline Specialty".
3. "Northstack House reduces underwriter review time by 50% for Warden" — "Andrew Holstein", "Head of Individual Markets Underwriting Transformation @Warden".
4. "Northstack House delivers insights to make fast and confident decisions, driving better engagement with brok" [truncated] — "Kristof Terlin", "Chief Executive Officer @Zermatt North America".
5. "We were searching for a solution that could deliver precision, and Northstack House has done just that and m" [truncated] — "Josh Fishman", "Head of Innovation @APEX".
Each with "See More" or "Case Study →".

## §6 Case-study feature
"This was our first use of AI in underwriting. With Northstack House, we can sustainably improve our response" [truncated] — "Tim Brosig", "Managing Director @exalis" — "Read Full Study →".

## §7 How it works
Label "HOW IT WORKS", H2 "Built for Every Line of Business".
- "PROPERTY & CASUALTY" — H3 "Every submission assessed, explained, and moved forward." — "An underwriting agent that arrives with deep expertise, learns each carrier's appetite, never forget" [truncated] — bullets "Reads complex documents such as loss runs, SOVs and more"; "Scores risk with explainable signals, every fact cited to source"; "Recommends the next best action to move each case forward"; "Evaluates appetite and portfolio fit on every submission" — "Explore P&C →".
- "LIFE & HEALTH" — H3 "Every case evaluated, with a rationale and next step." — "An AI agent that applies underwriting logic to complex case analysis and delivers a clear recommenda" [truncated] — bullets "Prescription histories, lab results, driving records assessed"; "Key impairments surfaced with a suggested next step"; "Rationale and recommendations aligned to underwriting guidelines"; "Governed AI, underwriters review and own the final call" — "Explore L&H →".

## §8 Results You'll See
"50%" "Improved Efficiency" — "The gathering, the chasing, the summarizing for every submission. Northstack House handles that layer automat" [truncated]; "15%" "Increased Quote to Bind Ratio" — "Underwriters spend time on the submissions most likely to bind, and more of the business they touch" [truncated]; "30%" "More GWP per Underwriter" — "Underwriter productivity improvements. Underwriters process more submissions without the manual work" [truncated].

## §9 Meet the AI Underwriter
Label "NEW P&C PRODUCT", H2 "Meet the AI Underwriter", "Learn more →", then an empty pink frame.

## §10 Built on Secure Foundations
Label "TRUSTED BY UNDERWRITERS", H2 "Built on Secure Foundations" (no supporting copy).

## §11 Reports
- H3 "Responsible AI Report" — "Northstack House's third annual look at how we build governance, fairness, and transparency into our product," [truncated]; "Five pillars of responsible AI, from human oversight to data governance"; "A look at Northstack House's AI Governance Program"; "New ground to cover as AI agents take on more work"; "Download Report →".
- H3 "The Future of Underwriting" — "New research from 543 underwriting executives and underwriters across the US and Europe on how AI is" [truncated]; "543 underwriters and executives surveyed"; "71% already use AI daily, not just piloting"; "99% of execs feel more optimistic about the industry"; "Download Report →".

## §12 Get to Know Northstack House Better
Label "RELEVANT RESOURCES", H2 "Get to Know Northstack House Better": "WSIX 2026"; "AI in Underwriting: Lessons from Leaders on What's Working"; "Q&A: The AI Underwriter for Life & Health"; each "Learn more", with pink placeholder images.

## §13 Footer
Heading "Underwriting AI for leading insurers"; "hello@northstackhouse.example"; "ProNet". Columns: RESOURCES ("About Us", "Content Hub", "Events", "FAQ", "Partners", "Responsible AI"); PRODUCTS ("Life & Health", "Property & Casualty"); OTHER ("Beyond the Policy", "Careers", "Contact", "2025 Recap"); LEGAL ("Security Commitments", "Privacy Policy", "Terms of Use"). "©2026 Northstack House AI, Inc. All rights reserved." No address or phone.

## §14 Cookie dialog (every view, bottom-left)
"This website uses cookies" — "We use cookies to analyze our traffic and improve your experience on our website. We may share infor" [truncated] — buttons "Accept all", "Decline all", "Show Details", link "Privacy Policy". Not dismissed during observation; the build may hide it on a button press for the session only.

## §15 404 view
H3 "Page Not Found", "The page you are looking for doesn't exist or has been moved", black button "Go Home". No header, no footer.

## §16 Careers view
H1 "The Pink Logo Insurers Trust"; eyebrow "CAREERS"; "We know AI. We know underwriting. We're building what comes next."; button "See Open Roles". "What You'd Work On" — "Northstack House is the AI brain for underwriting. It handles submissions at scale so underwriters can focus on the work that matters." — "Commercial Product", "Life & Health Product", each "Learn More". "The Everyday Energy" — "Build AI that users trust" — "Stay focused", "Feedback matters", "You run your work", "Show up right". "What We Offer": "Compensation & Equity" ("Competitive salary", "Equity for every full-time employee", "401(k) with employer match"), "Health & Wellness", "Work Environment" ("NYC office with flexible hybrid schedule (most people are in-office 3-4 days/week)", "Remote roles available across the US and UK"). "Open Job Positions": "Lead Product Manager" — "New York, NY"; "Senior Data Engineer" — "Remote", "Full Time"; "Senior Product Manager" — "New York, NY", "Full Time"; "VP, Product" — "New York, NY", "Full Time"; each "Apply Job". Same footer as home.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration / easing |
|---|---|---|---|---|
| 1 | Hero fade-in (H1 starts at opacity 0, 55px lower) | Load | Verified | not recorded (JS-driven) |
| 2 | Header scrolls away (not sticky) | Scroll | Verified | — |
| 3 | Cookie dialog appears bottom-left on every view | Load | Verified | not recorded |
| 4 | Sections reveal on scroll; pending images show as solid pink | Scroll | Verified | not recorded |
| 5 | Carousel | — | Does not exist | — |
| 6 | Hero video playback | — | Does not exist (static brain shown) | — |
| 7 | Loader | — | Does not exist | — |
| 8 | Other pop-ups | — | Does not exist | — |
| 9 | "Meet the AI Underwriter" frame content | Load | Not verified | — |
| 10 | Quote expansion ("See More") | Click | Not verified | — |
| 11 | "Products" / "Resources" dropdowns | Click | Not verified | — |
| 12 | "Request Demo" / "Get Started" destinations | Click | Not verified | — |
General measured transitions: .2s / .3s ease-in-out.

## Responsive
Only desktop (1919 × 998) observed. Breakpoints 991 / 767 / 479px: stack columns, H1 3.5rem → 3.25rem → 2.5rem.

## What Does Not Exist
Pricing, H1 on the 404 view, address or phone, loader, video, carousel, pop-ups other than the cookie dialog.

## Build
One self-contained `index.html`, inline CSS and JS, hash router, IntersectionObserver reveals (.6s, skipped under `prefers-reduced-motion`), CSS/SVG placeholders.

## Verify
- Home sections in order §2–§13; `#/careers` and the 404 routes render as specified with correct tab titles.
- Truncated texts end at the cut; no external requests.
