# OrbitDesk Digital — Enterprise AI SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds enterprise SaaS landing pages 1:1: an off-white page with a large sans headline, an isometric layered hero graphic, a logo marquee, dark dot-matrix security panels, a horizontal use-case carousel, a delayed cookie dialog and a dark footer with a giant outline watermark.

## Goal
Build a 1:1 replica of the OrbitDesk Digital homepage, a fictional "AI-ready" infrastructure company that turns any company into a self-learning enterprise. One self-contained `index.html`. English copy verbatim.

## Rules
1. Copy text verbatim; keep every number ("three times", "two in five", "70%", "9%", "15 QUESTIONS", "5-minute").
2. No prices exist anywhere; do not invent any. /pricing redirects to the homepage.
3. Truncated sentences stay truncated (end with "…"); never complete them.
4. Generic font stacks only (sans for display and body, monospace for labels). No external resources, no `<video>`, no `<img>`; imagery as CSS gradients or inline SVG; the demo video becomes a labelled dark panel.
5. Respect `prefers-reduced-motion` (stop marquee and carousel auto-advance).
6. The cookie dialog exists on the source and appears after a short delay; it has no close "×".

---

# Replica Specification

## §1 Identity
"OrbitDesk Digital" — "Infrastructure that makes any company a self-learning enterprise." English, desktop observed at 1919×998. No loader. Pages: Homepage, Blog, Contact (only the homepage is built); /about and /careers share a 404 ("Not in the substrate.").

## §2 Global design
Off-white background (#FAFAF8), umber ink (#201613), warm greys (#DAD8CE, #524742), lavender accents (#BDB4F8, #A392F3), teal and green in the hero graphic. Dark umber/black for the security panel and footer. Small monospace uppercase labels.

## §3 Header (white, sticky; translucent blur over dark sections)
Left: blob-cluster logo mark + wordmark "OrbitDesk Digital". Centre: "Why OrbitDesk Digital", "Platform", "Perfect Knowledge", "Security", "Resources ⌄". Right: text link "Sign in", black button "Talk to our team →".

## §4 Hero
H1 "Infrastructure that makes any company a self-learning enterprise." Sub "One current, attributable account of how your business actually runs, rewritten by the work itself as the business changes." Buttons: black "Talk to our team →", outlined "See how it works". Right visual: isometric stack of four planes (dotted lavender top with the blob mark, teal, green, brown/grey); a vertical ruler labelled "NOW" (lavender tag) at the top and "LAST MONTH" lower. The graphic fades in after load.

## §5 Logo strip (marquee)
Left label "BUILT BY THE TEAM FROM": "Convexa", "VoxaLabs", "Cloudmark", "Processa", "Kindly", "Pigmenta", "Northgate College", "Fenbridge University", "Isis University". Right label "BACKED BY": "Cherrystone", "Smile Hub". Logos scroll continuously (36s linear infinite).

## §6 "You have already bought the AI. It cannot read your business."
Three articles:
1. "The data warehouse." — "Solved the numbers." / "Not the knowledge." — "It made structured data queryable. Most of what your company knows was never in a table." Tools: "Weave", "Frostline", "Brickworks". Image: paper folders scattered on a pale blue surface.
2. "A license for everyone." — "An assistant for everyone." / "A memory for no one." — "The right first move. It gave every person an assistant and the company no shared memory." Tools: "Copilotly", "ChatNova", "Geminar". Image: two colleagues at laptops in a sunlit office.
3. "A knowledge graph." — "Built once." / "True on the day it shipped." — "It reads from a snapshot and never writes back, so it is out of date until someone rebuilds it." Tools: "Gleamr", "Palantine", "Sinequo". Image: dense multicoloured data visualisation like a mountain range.

## §7 "A knowledge graph tells you what was true. OrbitDesk Digital tells you what is true."
Intro "Your context lives as files that the work itself writes to. Version history is free, updates are ins…". Comparison: "Knowledge Graph" tag "Stale" — "A knowledge graph is built once." / "Accurate on the day it shipped."; "OrbitDesk Digital" tag "Live" — "OrbitDesk Digital updates dynamically." / "Updated by the work itself." Chat example labelled "Chat" / "Sales Call Update": Q "Why is this rep converting at half the team average?" A "Follow-up lands outside the two-day window on two in five of their leads. The standard was tightened in April." Sources: "CRM", "Team chat", "Notes", "Mail", "Files", "/meetings/apr-pipeline-review.md", "LAST WRITTEN BY AE-TEAM", "WHEN 11 APR". Closing "Open any file behind that answer and you can see which version was read and who last changed it. No…"

## §8 Product demo
Label "Product demo"; large dark panel with dot-matrix glyphs and a "Play product demo video" button (does nothing).

## §9 "The first project pays for itself. The fifth is nearly free."
Intro "Find the data, clean it, agree what it means, get it past governance. Do that once in OrbitDesk Digital and no pr…". Left: "Find the data." / "Find the people." / "Find the system." / "What would take a year without OrbitDesk Digital takes weeks with it." / "Your first project isn't software. It is the first living process you build in OrbitDesk Digital. Once it is alive, the next project reuses it." / "OrbitDesk Digital is the difference between doing one AI pilot a quarter and ten a quarter." Right: chart — effort per project drops, value per unit effort climbs, crossing near project 2; labels "FIRST PROJECT", "SECOND PROJECT", "FIFTH PROJECT", "3x", "1".

## §10 Security & Governance (dark panel)
Eyebrow "Security & Governance". H2 "Governed from the layer where AI works." Intro "OrbitDesk Digital protects the files, tools, apps, and actions your AI depends on from one shared work layer. Acc…" Link "Explore Security". Dot-matrix padlock with "01 MANAGE", "Access scope read, call, and change", legend "PERMISSIONS" / "TOOL ACCESS" / "ROLE SCOPES". Items: "OrbitDesk Digital's permissions are the AI's permissions."; "Access control" — "Every read, call, and change the AI makes stays inside the role of the person using it. Tool access is explicit, not inherited, and can be narrowed to a single file."; "Attributability" — "Every answer is attributable to the source it came from, and every change is attributed to the person or system that made it."; "Data governance" — "Files are protected by default. Every change is timestamped and attributed, so you can see who wrote what, when, and what changed."; "Audit log" — "Every use of every tool, file, and workflow is logged, so you can see what the AI did, when, and why, and roll back if you need to."; "Privacy" — "Your data stays yours. OrbitDesk Digital never trains on it, and it is never sold or shared." Badges: "SOC 2 Type II", "ISO/IEC 27001", "GDPR", "ISO/IEC 42001", "Cyber Essentials Plus". Closing "Learn more about how OrbitDesk Digital protects your organisation."

## §11 "Three things OrbitDesk Digital can do."
Horizontal carousel, centre card active, side cards partly off-screen; auto-advance (9s dwell, 950ms transition).
- "Retail store intelligence." (button "Show Retail") — "The first three stores use the new format. If 70% of the stores that use it do not change, the rollout is not working. It shows what works, where, and how to roll it out."
- "Go-to-market intelligence." label "SALES" (default active) — "The top rep closes at three times the team average. OrbitDesk Digital reads every call, every email, and every deal, then writes it back to the file that every rep learns from."
- "Distributed operations intelligence." (button "Show Manufacturing") — "One plant runs 9% faster than the other. The…"

## §12 "Find out how AI-ready you actually are."
"Five minutes. No signup. No sales call." Items "01 How to use AI in my company…", "02 AI-ready…", "03 Which AI agent…". Steps "01 ANSWER 15 QUESTIONS", "02 SEE YOUR SCORE", "03 GET YOUR REPORT", "04 START WITH ONE PROJECT". Link "Take the 5-minute assessment", button "Talk to our team", black button "Start your assessment".

## §13 Footer (dark)
Columns — "Product": "Why OrbitDesk Digital", "Platform", "Perfect Knowledge", "Security", "Sign in". "Resources": "Getting Started", "AI-Readiness Assessment", "Blog", "Knowledge hub", "Customer Stories", "Compare OrbitDesk Digital". "Support": "Talk to our team", "System Status", "Trust", "Code of Conduct". "Contact": icon links only (Email, X, "in"). Badge "ISO 27001". Giant thin-outline watermark "OrbitDesk Digital". Legal bar: "©2026 OrbitDesk Digital. ALL RIGHTS RESERVED." — "PRIVACY POLICY", "TERMS AND CONDITIONS", "TERMS OF USE", "COOKIE POLICY", "COOKIE SETTINGS".

## §14 Cookie dialog
White card bottom-right with the logo mark: "We use necessary cookies to make our website work. We would also like to use cookies to provide certain website functions, improve website performance and for analytics. To learn more, see our cookies policy" ("cookies policy" underlined). Stacked: lavender pill "Accept all", white pills "Allow selection", "Reject All", plain text "Manage preferences". Any button hides it.

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing |
|---|---|---|---|---|
| 1 | Logo marquee | auto | continuous horizontal scroll | 36s linear infinite |
| 2 | Hero graphic entrance | load | fades/rises in | 0.7s cubic-bezier(.16,1,.3,1) |
| 3 | Section titles | scroll into view | fade-in-up | 0.6s cubic-bezier(.16,1,.3,1) |
| 4 | Use-case carousel | auto | advance with dwell bar | 950ms cubic-bezier(.65,0,.2,1), 9s dwell |
| 5 | Cookie dialog | load | appears after a short delay | not timed |
| 6 | Sticky header | scroll | translucent blur | not timed |
| 7 | Loader | — | none | — |

## Responsive
Only desktop observed. Breakpoints 640/768/1024/1280px; collapse to one column under 768px; H1 32px mobile / 40px+ desktop.

## What Does Not Exist
No loader, no pricing page or prices, no email/phone/address text, no close "×" on the cookie dialog, no About or Careers content.

## Build
One `index.html`, inline CSS and JS, no external URLs, links "#".

## Verify
All copy present in order; marquee and carousel move and stop under reduced motion; cookie dialog appears and hides on click; no external requests.
