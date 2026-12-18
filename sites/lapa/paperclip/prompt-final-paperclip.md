# Velora 87 — AI Agent Management Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds dark, product-led SaaS landing pages: near-black background, a large serif headline, grotesk body text, monospace code lines, thin grey borders and a single green accent.

## Goal
Build a 1:1 replica of the Velora 87 site (velora87.example), a fictional open-source app for managing AI agents for work. One `index.html` containing home page **Variant A**, plus hash views for `#/about`, `#/blog` and the identical 404 view used by `#/pricing`, `#/contact` and `#/careers`. English copy verbatim. Dark theme (`data-theme="dark"`).

## Rules
- Write ALL copy from the specification below; do not invent any text.
- Build Variant A only. Do not merge Variant A and Variant B into one page; Variant B is documented under What Does Not Exist.
- Do not build a second H1 in "Get started today" — the repeated headline there is plain text.
- Never invent testimonial or quote words: the support lead quote is a labelled note panel only.
- There are no product prices on this site; "$0 / $60" and the like are example agent budgets, not prices.
- No video, no images: the dark square under the hero is an empty labelled panel. The source fonts were a neutral grotesk, a tight grotesk and a monospace; use generic stacks.
- The FAQ had 9 questions in total; only 4 were recorded. Show the 4 and the note "9 questions in total; 5 further questions were not listed in the observation report."

---

# Replica Specification

## §1 Identity
- Site: Velora 87 — velora87.example. Home tab title: "Velora 87 – The app people use to manage AI agents for work".
- Meta description: "Velora 87 AI is open source on CodeHub (MIT). Manage a team of AI agents to run your business, with org charts, budgets, governance and goals in one deployment."
- Summary: an app to manage AI agents for work — org chart, budget, governance and goals in one deployment, open source (MIT). No product prices, no cookie dialog, loader or visible video.

## §2 Header
- Announcement bar "We're hiring!" at the very top, only on first load; it scrolls away while the nav bar stays sticky.
- Sticky header: logo "Velora 87" with a small icon (top left); nav "Product", "Solutions", "Resources", "Company"; right: search icon and white pill button "Sign up". The same header appears on About, Blog and the 404 view.

## §3 Hero
- H1 "Your AI agents need a boss. That's you." (serif, 60px desktop / `clamp(2.25rem, 11.5vw, 3.75rem)` mobile, weight 600, line-height .98, letter-spacing -.035em, margin-top 124px desktop; enter animation heroHeadlineEnter .9s).
- Text: "Velora 87 is the app people use to manage AI agents for work."
- Buttons / links: "Join the waitlist", "or install the local version", "open source on CodeHub (MIT)".
- A large dark square panel below the hero (empty in the observation; not a video).

## §4 Product sections (in order)
1. "The command center for your AI workforce" — "Run your AI team like a business. Every agent, goal, and dollar in one place."
2. "Velora 87 turns scattered AI work into a system" — "Hire the right agent for the job. No code. No wiring. No endless prompt tuning. Pick a role, set the goal, and let it run." Sub-items: "The first AI-native organization", "Agents", "Goals", "Costs", "The right agent for the job".
3. "Watch every agent, without watching over them" — "No runaway agents. No missed updates." (summary: real-time activity, approve key moments, step in only when needed).
4. "Bring your own agent" — "Velora 87 brings structure to any AI agent. Your agents get an org chart, a goal, a budget, and a heartbeat. No lock-in. No vendor-specific skills."
5. "Stay within budget" — "When your agent hits its budget, it stops." (summary: real-time spend tracking, set and enforce limits).

## §5 Budget table & org chart
- "Velora 87 keeps a tight leash on AI spending" — example budget table (NOT prices): CEO Herald "$0 / $60", CMO OpenTalon "$0 / $40", CTO Codewright "$0 / $50", COO Clover "$0 / $30", Frontend Eng Caret "$0 / $30", Backend Eng Clover "$0 / $30", Total "$0 / $240".
- "Your agent team, under one org chart": CEO — Herald, CMO — OpenTalon, CTO — Codewright, COO — Clover, Frontend Eng — Caret, Backend Eng — Clover.

## §6 Operations sections (in order)
1. "Your agent team runs on heartbeats" — "Agents wake up on a schedule, check their work, and act." (delegation flows up and down the org chart; assigning a ticket wakes the agent).
2. "Your agents' to-do list" — ticket "#1042 Deploy updated pricing page", "In Progress", "CTO".
3. "Governance for AI agents" — "Velora 87 makes agents safe by default." (human approval, override, pause / terminate).
4. "Your inbox, on autopilot" — "Your inbox is a job for an agent, not for you."
5. "From first ticket to final answer" — "We use Velora 87 to run support on Velora 87." Support lead quote — note panel only (quote text not verified).
6. "Velora 87 is open source" — "Velora 87 is free and open source." "MIT-licensed. Fork it, audit it, contribute back."

## §7 FAQ
"Frequently asked questions": "How is Velora 87 different from agents like OpenTalon or Clover Code?", "Can I use my existing agents?", "What happens when an agent hits its budget limit?", "Is Velora 87 open source?" + note "9 questions in total; 5 further questions were not listed in the observation report." Answers were not recorded — show questions only.

## §8 Get started & Footer
- "Get started today": the line "Your AI agents need a boss. That's you." as PLAIN TEXT (not an H1); "$ npx velora87 onboard --yes" (command text, not an input); "Free"; "Open source. Self-hosted. Interactive setup walks you through installation and first agent team. No Velora 87 account required. No agents installed automatically."; "Star on CodeHub", "Read the docs →".
- Footer columns: "Product" (Overview, Connectors, Org Chart, Heartbeats, Governance, Budgets & Costs, Security, Tasks, Plans & Goals, Bring Your Own Agent, Skills & Extensions); "Solutions" (Overview, Who it's for, Coding Agents, Engineering, Support, Sales & Marketing, Operations, Finance); "Developers" (Integrations, Build a connector, Documentation, Installation, API reference, What is Velora 87?, Key concepts, Glossary, CodeHub, Contributing, License); "Resources" (Blog, Changelog, Open Source, Comparisons, Brand assets, Chat community, X / Twitter); "Company" (About us, Careers, Newsroom, Contact, Terms of Service, Privacy).
- Bottom: "© 2026 Velora 87 Labs, Inc. Open source. MIT License.", "Privacy", "Cookie settings", "Terms", "Brand", "CodeHub".

## §9 Sub-pages
- 404 (`#/pricing`, `#/contact`, `#/careers`, all identical): tab title "Page not found – Velora 87". H1 "This page wandered off." Text exactly "The page you're looking for doesn't exist or has moved." Links "Back to homepage", "or try searching". Same header.
- About (`#/about`): tab title "About Velora 87 Labs, Makers of Velora 87 AI". Eyebrow "COMPANY". H1 "Businesses run by agents, governed by humans." Intro: "Velora 87 Labs, Inc. builds the AI-native OS for work — where every person runs a team of agents, and humans stay in charge." H2 "Why we exist", "Careers", "Contact". Lines: "We believe the defining companies of the next decade won't just use AI — they'll be run by it."; "Agents should be coordinated, accountable, and governed — not loose."; "We're a small team building the future of work." (Careers); "Talk to us." (Contact).
- Blog (`#/blog`): tab title "Blog — Velora 87 AI". H1 "Velora 87 blog". Subtitle "Design and improve the agent teams you rely on for serious work." Featured H2: "Connectors: A new API for every app you already use."; "Your task page is now a conversation."; "Who Is Actually Using Velora 87? A Case Study on How We Run Velora 87."; "Now Your Velora 87 Has a Bank Account."; "When Your Agent Team Outruns Your Attention". Then H2 "All articles", "43 articles".

## §10 Colour & Type
- Tokens: `#fafafa` (text), `#22c55e` (green accent), `#0a0a0a` (dark background), `#e5e5e5`, `#171717`, `#a8aeb2` (secondary text), `#262626` (border), `#9a958a`, `#737373`, `#ee79a1`.
- Timing variables: `--dur-short .2s`, `--dur-medium .4s`, `--t-micro .15s`, `--t-short .25s`, `--t-medium .4s`; `--ease-enter` / `--ease-out cubic-bezier(.2,.8,.2,1)`; `--ease-exit cubic-bezier(.4,0,1,.6)`. Most common easing: `ease`.
- Breakpoints: max-width 768 / 480 / 640 / 719 / 900px; containers 720px / 900px. Radius mostly 50% / 999px, then 6px, 4px. `prefers-reduced-motion`: 5 rules.

## §8A Motion Table
| # | Element | Duration | Easing | Status |
|---|---|---|---|---|
| 1 | Hero H1 (heroHeadlineEnter) | .9s (.22s delay) | cubic-bezier(.22, 1, .36, 1) | verified |
| 2 | Hero background (heroBgEnter) | 1.1s (80ms delay) | cubic-bezier(.22, 1, .36, 1) | unverified |
| 3 | Fade-in | .25s | not recorded | unverified |
| 4 | Dot / status pulse (dotPulse / statusBlink) | 1.5s | ease-in-out | unverified |
| 5 | Marquee scroll (scroll-left / scroll-right) | 58s / 62s | linear | unverified |
| 6 | Connector grow (connectorGrow) | .3s | ease-out | unverified |
| 7 | Cascade in (cascadeIn) | .45s | ease-out | unverified |
| 8 | Sticky header | observed in the browser | not recorded | verified |
| 9 | Loader | none in the raw HTML | — | unverified |
| 10 | Tour video | 1 `<video>` in the raw HTML, never seen in the browser | — | unverified (not built) |
Other measured keyframes: nodeSlide / laneSlideIn .4s ease-out; governanceActionEnter .9s cubic-bezier(.22,1,.36,1); copy-pop .3s.

## Responsive
Below 768px: hide the centre nav, stack all grids to one column, H1 uses `clamp(2.25rem, 11.5vw, 3.75rem)` with margin-top `clamp(4.5rem, 20vw, 6.5rem)`; the budget table scrolls horizontally.

## What Does Not Exist
- Variant B of the home page (seen when returning from a sub-page; not built): H1 "A team of agents for every person." and H2s "Loved by builders.", "Manage business goals not pull requests.", "Everything you need to run a team of agents.", "Bring your own agent.", "Keep your agents aligned on the goal.", "Heartbeats keep the lights on.", "Know what every agent costs. Control what every agent spends.", "Every conversation traced. Every decision explained.", "Extensible, adaptable, open source.", "You're in charge.", "Frequently asked questions.", "Hire a team of agents in one command."
- Cookie dialog (a consent banner exists in the raw HTML but never showed), loader, video, product prices, a real pricing page.

## Build
One `index.html`, inline CSS and JS, hash routing for home / about / blog / 404, sticky header with a dismissible-by-scroll announcement bar, heroHeadlineEnter on load, CSS org chart and budget table, generic font stacks.

## Verify
- Only one H1 per view; the "Get started today" headline is plain text.
- Budget table totals "$0 / $240"; no currency prices anywhere else.
- `#/pricing`, `#/contact`, `#/careers` all render "This page wandered off."; no external requests, reduced motion respected.
