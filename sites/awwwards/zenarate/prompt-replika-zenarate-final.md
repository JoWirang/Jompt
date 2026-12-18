# Stackline Collective — Frontline Performance SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds airy white SaaS landing pages with a floating pill header, large serif headlines with single italic words, horizontal card carousels and a giant footer wordmark.

## Goal
Build a 1:1 replica of the Stackline Collective home page (fictional, https://stacklinecollective.example): a frontline performance platform for humans and AI used by customer experience teams. One `index.html`, the home page only. English copy verbatim.

## Rules
- Copy text verbatim, including the original typo "exellence" in the Evolve text.
- Colour and type in words only: white page, near-black text, pale yellow round logo mark, light grey pills and cards, grey secondary text, a dark full-bleed hero frame. Large serif headings with one italic word ("better", "found.", "loop", "answered."); small uppercase sans labels; monospace office clocks; huge serif footer wordmark. Generic font stacks only.
- Hero street scene, platform image, story photos, event background and insight images are labelled CSS placeholders. No `<video>`, no external resources.
- "$3M" is a client result, never a price. There are no prices anywhere.
- No cookie banner on the home page. Forms are never submitted.
- Support `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Stackline Collective, SaaS company profile / landing page: frontline performance platform for humans and AI. Observed on desktop 1919×998. /about and /contact load; /pricing, /blog and /careers show "404", "Page not found.".

## §2 Header (floating, sticky)
White pill bar: pale yellow round logo mark left; nav "Products", "In Practice", "Insights", "Customers", "Company" (all with dropdown arrows except "Customers"); right: "Sign In" and "Get a Demo" as separate white pills.

## §3 Hero
Full-bleed dark frame (street scene placeholder: a woman walking, a white car with motion blur, ivy-covered building). Small pill above the headline rotating: "AI AGENTS READY", "GAPS CLOSED", "CALLS RESOLVED", "SKILLS HONED", "CONVERSATIONS COACHED". White serif headline "Every customer experience, better than the last." ("better" italic). Outline pill "Get a Demo".

## §4 Trusted by
"Trusted by 200+ enterprise CX teams globally." A loose grid of 28 small grey rounded logo placeholders with no names.

## §5 Platform
Role pills: "TECHNOLOGY LEADER", "CUSTOMER SERVICE LEADER", "SALES ENABLEMENT LEADER", "QUALITY ASSURANCE LEADER", "DEVELOPMENT LEADER". Heading "The frontline performance platform for humans and AI". Tabs "Perform", "Analyze", "Evolve" (active tab large black serif italic, others grey), changing on scroll. Perform — prepare people to resolve every customer conversation the first time, every time. Analyze — understand every conversation, coach the right skills and prove what changed. Evolve — "Automate high-volume conversations and workflows with AI agents you can trust, trained to the same standard of exellence as your people." Buttons "Explore Perform", "Explore Analyze", "Explore Evolve". Large square image placeholder on the left.

## §6 Success stories
"Success stories from the customer experience teams." Button "View Customer Stories". Looping carousel of light grey cards with "Learn more": Clara Hale (Business & Consumer Services) — "I love to see the confidence level of our new hires."; Elian Wrenn (Travel & Hospitality) — "What impact has Stackline Collective made?"; Rowan Hart (Telecommunications) — "How do you prepare people for conversations they've never had before?"; Tessa Fern (Financial Services) — "Why does investing in human performance matter?"; Jules Harlow — "Why is Stackline Collective the right choice?"; Silas Bram (Healthcare & Insurance) — "Why do you consider Stackline Collective an innovative company?"; Kai Lund (Healthcare & Insurance) — "How has working with Stackline Collective been?"; Mira Holt (BPO Services) — "In what ways does Stackline Collective strengthen your brand experience?". Stat cards: "100% Routine calls handled by Evolve" (Joel Fane, Vice President, Revenue & Technology, Travel & Hospitality); "60+ sec Reduction in average handling time." (Sadie Lorn, Instructional Designer); "$3M Savings" (Business & Consumer Services — LawnCrest cut onboarding time 50%, saving over $3M); "32% decreased employee attrition" (Financial Services).

## §7 Event
Label "EVENT", heading "Join our much anticipated Innovation Summit." Button "View Event". Text (summarised): Summit 2027 explores customer experience, agentic learning and AI agent design, held at the Harbor Reserve Hotel in Lakeview, FL. Full-bleed background placeholder.

## §8 FAQ
"Your questions answered." Six "+" items: "Who uses Stackline Collective?"; "What are Stackline Collective's security certifications?"; "Do we have to buy all three products?"; "How long until we see results?"; "How is this different from what we already have?"; "What does Stackline Collective do?". Answers (summarised): training, quality/compliance, service, sales enablement and technology leaders; SOC 2 with PCI, HIPAA and GDPR support, redacted transcripts and role-based access; no, each product stands alone and most start with Perform; most customers see measurable movement within a quarter; one shared skill definition across training, QA and measurement; "the frontline performance platform for humans and AI".

## §9 Insights
"Discover our insights." Button "View Insights" plus previous/next arrows. Looping carousel of 12 cards with category labels: "2027 Stackline Collective Innovation Summit" (Events); "Starting With the End: Why Stackline Collective Rebranded" (Announcements); "How to Evaluate AI Simulation Training for Financial Services" (Guides & Reports); "How to Evaluate AI Simulation Training Software for Healthcare" (Guides & Reports); "A World Where Humans + AI Work as One" (Guides & Reports); "The Visibility Gap: Why Front-Line Supervisors Need More Than a Scoreboard" (Articles); "Stackline Collective Ranks No. 238 on the 2026 Meridian Technology Fast 500™, Marking Three Consecutive Years of Recognition" (Announcements); "Full Circle: An Executive Dinner for Learning Leaders" (Events); "How to evaluate AI agents for regulated contact centers: a buyer's guide" (Articles); "Stackline Collective Joins SkillsForward 2030 to Help Upskill 100,000 Banking and Fintech Professionals in GenAI Disciplines" (Announcements); "The 4 learning principles that build lasting frontline skills" (Articles); "Stackline Collective Unveils New Vision Built on One Simple Question for Human and AI Customer Service: Did the Problem Get Solved?" (Announcements).

## §10 Roles and industries
"Explore Roles and Industries." Roles: "DEVELOPMENT LEADER", "QUALITY ASSURANCE LEADER", "SALES ENABLEMENT LEADER", "CUSTOMER SERVICE LEADER", "TECHNOLOGY LEADER". Industries: "FINANCIAL SERVICES", "BPO SERVICES", "BUSINESS & CONSUMER SERVICES", "HEALTHCARE & INSURANCE", "TELECOMMUNICATIONS", "TRAVEL & HOSPITALITY".

## §11 Final CTA and footer
Faint "Get a Demo", then "Close the loop in frontline customer service delivery" ("loop" italic) with field "Email address" and "Submit". Office clocks: "PALO ALTO, USA 02:24 PM", "DENVER, USA 03:24 PM", "GURUGRAM, IN 03:54 AM", "MONTEVIDEO, UY 07:24 PM". Columns: Products — Perform, Analyze, Evolve; Resources — Insights, Customers, Events, Summit; Company — About, Glossary, Contact, Privacy & Terms; Socials — YouTube, LinkedIn. Giant black serif wordmark "Stackline Collective" cropped at the bottom.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing | Status |
|---|---|---|---|---|---|
| 1 | Hero pill rotates 5 phrases | Load | Phrase swaps in a loop | not timed | Verified |
| 2 | Platform tabs | Scroll | Perform → Analyze → Evolve | not timed | Verified |
| 3 | Story and insight carousels | Load / arrows | Cards loop | not timed | Verified |
| 4 | Reveal on scroll | Scroll | Panels fade in | not timed | Verified |
| 5 | FAQ accordion | Click "+" | Row opens | 600ms cubic-bezier(.625,.05,0,1) | Not verified |
| 6 | Page fade | Load | Fade in | 400ms cubic-bezier(.4,0,.2,1) | Verified (CSS) |
| 7 | Loader / spinner text | — | None | — | Does not exist |

## Responsive
H1 64px desktop, 40px ≤991px, 32px ≤479px; breakpoints 991/767/479px; carousels scroll horizontally on small screens.

## What Does Not Exist
No prices or plans, no pricing/blog/careers pages, no identified trusted-by logos, no playing video, no sign-in or checkout flow.

## Build
One self-contained `index.html`, inline CSS and JS, labelled CSS placeholders, generic font stacks.

## Verify
Sections in the order §2–§11, verbatim copy, rotating pill, scroll-linked tabs, working carousel arrows, FAQ toggles, no external requests.
