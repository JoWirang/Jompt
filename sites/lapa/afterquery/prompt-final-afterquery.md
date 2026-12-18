# Halcyon Co Co — Expert AI Training Data Company (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds calm B2B AI company sites exactly: white page, serif headline, clean sans body, thin accents, logo strip and research cards.

## Goal
Build a static replica of the Halcyon Co Co site (fictional, https://halcyoncoco.example), an expert-data company for frontier AI. Six views in one `index.html`: Home, Pricing, About, Research (blog), Contact, Careers. Pricing and About are identical 404 pages on the source. English copy from the inspection report only; anything not recorded becomes a small note panel.

## Rules
- Copy text verbatim. The only price is "$35+ / hr" with the label "Average expert rate".
- No `<img>`, no `<video>`, no iframe, no cookie dialog, no loader. Visuals are labelled panels; research thumbnails and avatars render as solid black blocks (they were pending on the source).
- White background, serif (Georgia-like) H1, sans body, monospace small labels. Generic font stacks only.
- Hero reveal is staggered (H1, then subheading, then buttons). No other motion is required.
- The contact form does not send anything.

---

# Replica Specification

## §1 Identity
Halcyon Co Co — "Expert Data for Frontier AI". English, light theme. Desktop observed 28 Nov 2026.

## §2 Home
- Eyebrow "Expert Data for Frontier AI"; H1 "We teach machines how experts think."; subheading "The future of AI won't be trained on more data, it will be trained on better thinking."; buttons "Get data", "See how we work".
- "Trusted by the world's most ambitious teams": Northwind AI, Lumen Labs, Vertex AI Labs, Orbit Social, Atlas Mind, Riverbend Retail, Watchtower Data, Flowdesk, Brickfield, Cohesio, Quandary, Waypoint Router, Harmonia, Cognate (text logos).
- Problem H2 "AI researchers and enterprises are hitting walls with suboptimal data solutions." Note: crowdsourced annotators, synthetic data and in-house experts each have their own problems.
- Solution H2 "We turn real-world work into training data."
- Products (4 panels): "Coherence", "Deep Research Evals", "Deep Research Agent", "RL Environments".
- Price panel "$35+ / hr" — "Average expert rate".
- Stats: "6×" Higher win rate than average applicants; "4×" Less time to achieve target accuracy; "70%" Lower costs than building expert data in-house; "300+" Experts across data, code, & science; "90%+" Retention rates; "98th Percentile" average expert credentials.
- Research cards: "How To Solve Your RL Data Quality Problem: A Detailed Framework"; "When Self-Improvement Fails: Why RL Needs Genuine Curiosity"; "Beyond Self-Play: Why Frontier Models Need Human Expert Data".
- Careers banner "Come build the future of intelligence." — "View careers".
- Footer "Halcyon Co Co © 2026"; groups "Lab", "Company", "Social", "Terms & Policies" (links not recorded).

## §3 Pricing and About (404)
Title "Page Not Found – Halcyon Co Co". H1 "The page you are looking for can not be found". Text "This page has not been created yet, or the URL was typed incorrectly. Click here to return to the homepage." Buttons "Return to homepage", "Get data".

## §4 Research
Title "Research – Halcyon Co Co". H1 "Data quality makes all the difference."; subheading "Insights from building frontier data."; filters All, Machine Learning, AI Safety, RL Environments, Expert Data, Post-Training, Agentic AI, Safety. Cards: "How To Solve Your RL Data Quality Problem: A Detailed Framework" (4 min read, Nov 18, 2026); "Beyond Self-Play: Why Frontier Models Need Human Expert Data" (4 min read, Nov 5, 2026). Note: 8 images were pending; thumbnails and avatars appeared solid black.

## §5 Contact
Title "Contact – Halcyon Co Co". H1 "Contact us"; "We'd love to hear from you about how we can help with your AI data needs."; "Email us at" hello@halcyoncoco.example; "Visit us at" Bayport, CA. Form: Name, Company, Work email, Use case, Message; button "Send Message".

## §6 Careers
Title "Careers – Halcyon Co Co". H1 "Shape how AI learns."; "Behind our exceptional training data is an equally exceptional team."; founding team from Granite Partners, Meridian Advisory, Lane Street, Watchtower Data, Voltaic, Searchly, and top startups. "Search jobs", "All Jobs", "40 jobs". Job card "Software Engineer - Applied AI", Bayport, Full-time, "Apply now". Departments: Engineering (8), Growth (3), Internal Ops (6), Operations (12), Research (5), Revenue (5), Marketing (1). Benefits: Health insurance, 401(k), Daily meals, Commute covered, Wellness stipend.

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration / easing |
|---|---|---|---|---|---|
| 1 | Load | Hero H1, subheading, buttons | Staggered fade-up | Verified | .45s cubic-bezier(.23,.98,.56,1) |
| 2 | Idle | Logo strip | Marquee keyframes exist but unused on the homepage | CSS only | 32s / 64s linear |
| 3 | Idle | Caret | Blink | CSS only | 1.15s step-end infinite |
| 4 | Hover | Links and buttons | Opacity transition | CSS only | .3s cubic-bezier(.23,.98,.56,1) |
| 5 | Load | Video, loader, cookie dialog | None | Verified | — |

## Responsive
Breakpoints 810 / 1200 px; grids collapse to one column under 810px.

## What Does Not Exist
Images, video, iframe, loader, cookie dialog, prices other than "$35+ / hr", pricing and about copy.

## Build
One `index.html`, inline CSS/JS. Hash views `#pricing`, `#about`, `#research`, `#contact`, `#careers`; titles change per view. Research filters toggle an active state only. `prefers-reduced-motion` removes the reveal.

## Verify
- Hero reveals in order; stats and cards match.
- 404 views identical; forms do not send.
- No `<img>`/`<video>`/iframe; no external requests.
