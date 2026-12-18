# PX Rule & Space Prime — Retained Creative Department (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, typographic subscription-agency sites with marquee headings, scroll-scrubbed full-screen imagery and numbered FAQ blocks.

## Goal
Build a 1:1 replica of PX Rule & Space Prime (fictional, https://rulespaceprime.example), a retained creative department offering design by subscription. One `index.html` with the homepage and a second view "About". English copy verbatim.

## Rules
- Copy text verbatim, including the spelling clash "Get started" / "Get Started" and the typo "abd".
- Black page, pale grey/white text, thin pale rules, bright green dots for "Get started" and availability, a silver/chrome 3D "px" oval on About. Colours are described in words; use invented hex values.
- Labels: plain, slightly condensed uppercase sans. Marquee headings: large display. Generic font stacks only.
- The full-screen video sequence (grey sky, aircraft wing, blue thumbnail) is replaced by CSS gradient frames scrubbed by scroll. Work cards are labelled placeholders; do not invent project titles. No `<video>`, no external resources.
- No cookie banner, no loader.

---

# Replica Specification

## §1 Identity
PX Rule & Space Prime — "a retained creative department". English. Observed 27 Nov 2026 on desktop, homepage loaded twice, plus About.

## §2 Top bar
"px Rule & Space Prime" | "Index" "About" "Journal" "Get started" with a green dot. Shown twice; the second time letter-spaced, reading "Get Started".

## §3 Marquee
"PX Rule & Space Prime ● The Department ●" repeated 8 times, scrolling horizontally without end. Similar marquees: "● Works ●", "● Plans ●", "● FAQs ●".

## §4 Intro
"For companies ready to treat design like infrastructure, not decoration." / "PX Rule & Space Prime is a retained creative department — a senior design team embedded in your business. Brand, web, product, and marketing design — delivered with speed, seniority, and a system built to hold the standard. No hiring. No managing. No noise." / "Starting at $4,000/mo" / "Start your Rule & Space Prime" / "● Available now ●" / "● Available for Rule & Space Prime ●" / "Your design team, minus the overhead."

## §5 The Department
"PX Rule & Space Prime operates as a retained creative department for companies requiring dependable design output without the usual administrative drag. Brand, interface, content, and production requests are received, reviewed, and advanced through a clear working system, with senior direction applied where it counts and unnecessary ceremony kept firmly off the agenda."

## §6 Nº002 / WORKS
"Recent output from the department. Selected projects that demonstrate how the system delivers across brand, web, product, and campaign work. Every project enters the queue the same way: a brief, a priority, and a delivery date." Work cards are image placeholders with controls "CLICK TO CLOSE" and "HOLD TO SKIM".

## §7 Nº003 / PLANS
"Choose the package that fits your workload. Pause or cancel anytime."
- "Standard.PKG" — "$4,000 $3,500/mo" (first struck) — "One request at a time. Average 72-hour delivery. Unlimited brands. Unlimited users. Pause or cancel anytime." — "Start with Standard.PKG".
- "Pro.PKG" — "$6,500/mo" — "Double the requests. For brands ready to go zero to one & beyond." Features "Two requests at a time", "Average 72-hour delivery", "Framer and Webflow development", "Unlimited brands", "Unlimited users", "Art direction", "Pause or cancel anytime" — "Start with Pro.PKG".
- "Brand Sprint" — "From $12,000" — "A focused sprint for new brands and rebrands. Delivered in 2-4 weeks. A sprint to build your entire brand identity and give you all the required materials for your launch. Or update a brand that already exists and that wants a fresh perspective." — "Book your Brand Sprint".

## §8 FAQs (home, collapsed)
"001 GENERAL QUESTIONS": Nº001 "What exactly is PX Rule & Space Prime?", Nº002 "Who is PX Rule & Space Prime for?", Nº003 "What's the delivery process like?", Nº004 "How fast will I get my designs?", Nº005 "Is there a limit on design requests?", Nº006 "How do you handle larger projects?", Nº007 "Why not just hire a full-time designer?", Nº008 "How do I share feedback?", Nº009 "What if I'm not satisfied with the work?", Nº010 "Who are the designers?". Further groups "002 SCOPE OF WORK", "003 WORKFLOW & PROCESS", "004 BILLING & MEMBERSHIP", "005 FILES & OWNERSHIP". Answers stay closed on home.

## §9 Footer
"© 2026 PX Rule & Space Prime" / "CREST/TURN LTD." / "XX000000000" / "40 LANTERN AVE." / "HALVERN" / "ESTRAVIA" / "GMT +02:00" / "LinkedIn ↗" "Instagram ↗" "X ↗" "Get in Touch ↗" "Terms of Service ↗" "Privacy Policy ↗" / "Made for companies who treat design like infrastructure."

## §10 About view
Marquee "● About ●". "THE COMPANY" with the Department paragraph. Marquee "Department Heads" and the all-caps paragraph "THE DEPARTMENT IS OPERATED BY TWO APPOINTED HEADS. TOGETHER, THEY ARE RESPONSIBLE FOR DIRECTION, PRODUCTION, AND THE CONTINUED MAINTENANCE OF THE PX Rule & Space Prime STANDARD."
- "Arlo Venner" — "Co-founder & Art Director": "Software engineer turned Art Director. A decade inside Bitcoin and freedom tech — designing onboarding, identity, and data-heavy interfaces for systems built on principle. Founder of SPARKYARD, where structured Tournaments helped a wave of early-stage makers prototype, ship, and find their footing in an emerging ecosystem." Links "Arlo's Website ↗", "Arlo's LinkedIn ↗", "Arlo's X ↗".
- "Rowan Ashdale" — "Co-founder, Production & Creative Director": "Sixteen years building creative businesses across every major market. Five-time Awwwards juror. A body of work recognised globally — built on holding output to a standard most aren't willing to commit to." Links "Rowan's Website ↗", "Rowan's LinkedIn ↗", "Rowan's Instagram ↗".
- FAQs with answers: "What exactly is PX Rule & Space Prime?", "How fast will I get my designs?", "Do you offer refunds?" ("…we'll issue a 75% refund…"), "Who owns the work?" ("You do…"), "What tools does the department use?" ("…Jitter, After Effects, abd Final Cut Pro…").
- Chrome "px" oval placeholder.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | Load | Marquee headings | Horizontal loop | Verified | not measured; use 24 s linear |
| 2 | Scroll | Full-screen frames | Scrubbed by scroll position | Verified | scroll-linked |
| 3 | Scroll | Sections | Fade / slide in | Verified | not measured; use 0.6 s |
| 4 | Hover | "Get started" | Covered by overlay, no visible change | Not verified | — |
| 5 | Press and hold | Work card | Skim | Not verified | — |

## Responsive
Desktop only observed; plans and heads stack in one column under 900px.

## What Does Not Exist
No cookie banner, no autoplay audio, no forms, no invented work titles, no home FAQ answers.

## Build
One self-contained `index.html`, inline CSS/JS, `prefers-reduced-motion` stops marquees and scrubbing.

## Verify
Copy verbatim, prices exactly as listed, no external requests, About reachable and back.
