# SyncHarbor 20 — AI Coding Agent SaaS Landing (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds a crisp developer-tool SaaS landing: white page, mint-green moving announcement ticker, uppercase mono labels, dark buttons and large product mockups.

## Goal
Build a 1:1 replica of the fictional product SyncHarbor 20 (syncharbor20.example) and its AutoBots — 24x7 AI coworkers that live in the team chat app Huddle. One `index.html` with the homepage and a Pricing view (`#/pricing`). English copy verbatim; truncated fragments stay truncated.

## Rules
- Do not add pages, prices, stats or testimonials. The only quote is the one in §9.
- Product screenshots become neutral mockup panels built with CSS; no `<img>`, no `<video>`.
- Generic sans stack for text, generic monospace for labels; no web fonts.
- No loader, no cookie dialog, no popups. The desktop-app dialog exists but opens only on click.
- Tabs Design / Build / Test exist but only the Plan panel has recorded content.

---

# Replica Specification

## §1 Identity
SyncHarbor 20 — SaaS dev tool. Tab title "SyncHarbor 20. Build a self-driving company." Tokens: mint #aef0d9, mint-strong #b3f5e2 (ticker, mint buttons), teal #087f72, green #36d67e, red #ff4056, blue #6980ff, logo #efefeb, dark #0a0a0a / #121212. Container max 1280px, gutter clamp(20px,5.56vw,80px). H1 weight 500, clamp(40px,4.44vw,64px), line-height .9375, max-width 733px.

## §2 Ticker and header
- Mint announcement ticker (40s linear infinite, pauses on hover): "SyncHarbor 20 2.0 IS NOW HERE. INTRODUCING AUTOBOTS, 24/7 COWORKERS THAT LIVE IN HUDDLE." / "WATCH OUR FILM →" / "BOOK A FREE AUTOPILOT CAR RIDE IN BAYPORT." / "OPEN THE APP →".
- Sticky header 64px: logo left; nav "PRODUCT ▾", "PRICING", "ENTERPRISE", "MANIFESTO", "DOCS"; button "SIGN UP NOW".

## §3 Hero
Label "SyncHarbor 20 2.0". H1 "Build a self-driving company." Copy "24x7 coworkers that live in Huddle. Give AutoBots ongoing responsibilities while you set direction and do the creative work." Buttons "SIGN UP NOW" (mint), "TALK TO US", "DESKTOP APP". Large product mockup titled "Hire an AutoBot" with template cards: Custom AutoBot, On-call Assistant, Security Engineer, Build Engineer, Docs Writer, Latency Investigator, Migration Monitor, Rulekeeper, Marketing Analyst.

## §4 Logos
"Teams building on SyncHarbor 20": GIGAMOTE, BINLAB, DEEPRECALL, OCTAFORCE, AURELO, MERGELY, RQ7, MATHRIX, ROVENA, LEDGERBOOK.

## §5 AutoBots
Label "AUTOBOTS", H2 "Hire an AI employee with common sense". Chat-thread mockup left; right: "A goal and tools" — "Give it a KPI and role, and it connects to the data sources it needs"; "A budget" — "Provide a daily spend with specific models per task"; "A home in Huddle" — "Run it in its own channel, where it brings decisions to you."; "Works on high priority items" — "It decides where to make the most impact". Then "It manages its own work" — "It works on your selected project 24x7 and brings you in only when it needs your guidance or approva…". Button "HIRE YOUR FIRST AUTOBOT".

## §6 Senior employee
H2 "Each AutoBot thinks like a senior employee" with a line: for every job, an AutoBot plans, designs, builds, tests and reviews it. Tabs "Plan" (selected), "Design", "Build", "Test". Plan panel: "01" / "Turn your goal into a clear plan" / "Turns a request into a scoped plan…"; illustration first shows grey placeholder bars labelled "APPROACH" / "STEPS", then the plan mockup (opacity .35s + rise .5s). Button "SIGN UP NOW".

## §7 PR reviews and scheduled sessions
- Label "PR REVIEWS", H2 "Know which PRs need your eyes" — SyncHarbor 20 reviews every PR, scores merge risk and points at the lines that need attention. Points "PR opened by a teammate", "PR created by SyncHarbor 20". Button "SEE PR REVIEWS".
- Label "SCHEDULED SESSIONS", H2 "Put recurring work on a schedule or a trigger" — run tasks on a schedule (every Monday at 10:30) or on a trigger (a failed CI run). Sub-heads "Scheduled work", "Event-triggered work". Button "SEE AUTOMATIONS".

## §8 Platform
Label "PLATFORM", H2 "Your setup, models and tools carry into every session". Six cards with "LEARN MORE": Memory and Context — "Setup knowledge carries into every later session."; Cloud Execution — "Each session runs your repos and services on its own cloud machine."; Desktop and Access — "Check cloud work from the desktop app."; Multiplayer Collaboration — "Share, assign and hand off work across the team."; Models and Harnesses — "Pick a model family for each role, and bring a Quill or Cipher plan."; Skills and Integrations — "Bring your skills, instructions and connected tools into every session."

## §9 Customer story, apps, pricing teaser, final CTA
- Label "CUSTOMER STORY", H2 "A customer's Huddle request became a shipped feature" — a chat request became contract colour controls and logo placement, built by SyncHarbor 20 and reviewed at BinLab. Labels "The request", "The result". Quote: "“I think like everything, I usually try to do through SyncHarbor 20, if possible.”" — Jalen Tor, Co-Founder & CTO, BinLab. Button "WATCH THE STORY".
- H2 "Start on desktop, check in from your phone" — sessions keep running in the cloud after the laptop closes. Desktop App ("GET THE DESKTOP APP"), Web App ("OPEN THE WEB APP"), Mobile App ("OPEN ON MOBILE").
- H2 "“Practically free”" — bring your own subscription and pay machine hours plus model tokens when needed… Labels "BRING YOUR OWN SUBSCRIPTION", "QUILL", "CIPHER"; "Your own keys" — "Pay the model provider directly."; "SyncHarbor 20 credits" — "Tokens billed as you use them."; "Machine time" — "Billed by the hour, by machine size." Links "SEE PRICING", "TALK TO US".
- Label "YOUR NEXT STEP", heading (not h1) "Build a self-driving company." — connect a repo, hire your first AutoBot, give it one responsibility, see the result. "SIGN UP NOW", "TALK TO US", "DESKTOP APP".
- Footer: PRODUCT (Platform, AutoBots, PR reviews, Desktop App); COMPANY (Customers, Pricing, Manifesto, Talk to us); RESOURCES (Documentation, Support, Privacy, Trust Center, Terms); "24x7 coworkers that live in Huddle."; "© 2026 SyncHarbor 20".

## §10 Pricing view
Label "PRICING", H1 "Pay only for what you use", "Machine hours plus model tokens, from prepaid credits. Cover the tokens one of three ways." Columns: "Bring your own keys" ("Your Helix, Corvid or Lumen keys"), "SyncHarbor 20 tokens" ("Every model we run, no keys to manage."), "Quill or Cipher plan" ("Use the plan you already pay for."); rows MODELS, TOKEN COST, COMPUTE — compute "Billed by the hour, by machine size." Buttons "SIGN UP NOW", "TALK TO US". No dollar amounts.

## §8A Motion Table
| # | Motion | Trigger | Status | Timing |
|---|---|---|---|---|
| 1 | Announcement ticker scrolls | load | verified | 40s linear infinite, pause on hover |
| 2 | Plan illustration placeholder → plan mockup | load/view | verified | opacity .35s + rise .5s cubic-bezier(.215,.61,.355,1) .15s |
| 3 | Sections appear on scroll | scroll | verified | JS |
| 4 | Mockup caret blink | auto | from CSS | .8s step-end infinite |
| 5 | PRODUCT dropdown caret rotate | click | unobserved | .15s ease |
| 6 | Tabs colour change; panels switch instantly | click | unobserved | .15s ease |
| 7 | Desktop app dialog (backdrop rgba(0,0,0,.8)) | click | unobserved | none recorded |
| 8 | Link colour hover | hover | unobserved | .15s ease |

## Responsive
Desktop 1919×998 observed. Breakpoints 1100px and 720px: stack two-column sections, hide nav links.

## What Does Not Exist
Loader, cookie dialog, popups, dollar prices, stats counters; /about, /blog, /contact, /careers are black 404 pages ("404", "Page not found", "The page you are looking for does not exist or has moved.", "GO TO THE HOMEPAGE", "READ THE DOCS", "SEE PRICING").

## Build
One `index.html`, inline CSS and JS, hash route for Pricing, native `<dialog>` for the desktop app, CSS ticker. Reduced motion stops the ticker and reveals.

## Verify
- Ticker moves and pauses on hover; only Plan panel has content; one quote; pricing view has no amounts; no external URLs.
