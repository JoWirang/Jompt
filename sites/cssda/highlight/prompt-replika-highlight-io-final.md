# KinetixOps Craft — SaaS Runtime-Control Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds bold, high-contrast SaaS landing pages: a black outer frame holding a wide rounded white panel, very heavy sans headlines, dark dashboard widgets, auto-scrolling logo and footer marquees and a scroll-spy tab rail.

## Goal
Build a 1:1 replica of KinetixOps Craft (kinetixopscraft.example), a fictional release-control platform ("the runtime control layer for AI development"). One `index.html` with two views: the home page and Pricing (hash route `#/pricing`, opened from the "Pricing" nav link). English copy verbatim.

## Rules
- Copy text verbatim, including truncated strings exactly as cut: "sistant", "Emb...", "AI res...", "inapprop...", "updates you ca". Do not complete them.
- Palette (measured tokens): black #000 frame and footer, black-03 #191919, black-00 #2c2c2c / black-01 #282828 / black-02 #212121 for dashboard cards, white #fff panel, gray-01 #f8f8f8 and gray-02 #e6e6e6 for alternating pale sections, yellow-green #ebff38 demo button and big near-bottom panel, blue #405bff for the one highlighted hero word, pink #ff35a2, cyan #3dd6f5, purple #a34fde as chart accents. Pill colours: 01 #c7fa4c, 03 #ff9d29, 05 #e7e33e (02 and 04 not recorded; pick neutral tints).
- Type: one very heavy sans for headlines and the giant footer marquee (112px, weight 600, line-height 1.2), a regular sans for body. Real family names are unknown; use generic stacks only.
- Easing tokens: ease-out-expo cubic-bezier(.19,1,.22,1), ease-out-quart cubic-bezier(.165,.84,.44,1). General transitions .3s (transform, opacity, colour).
- The top dark pill is a site announcement bar, not a cookie banner. No cookie banner, popup, modal or loader. "Sign in" is a dead link.
- Photos and product screenshots are labelled placeholders drawn with CSS gradients.

---

# Replica Specification

## §1 Identity
KinetixOps Craft — SaaS / company profile, landing page for a release-control (runtime control layer) platform. Observed 30 Nov 2026 on desktop: two loads, full scroll, hover twice, the Pricing page and a final reload. Page language: English.

## §2 Announcement bar
Dark pill at the top of the white panel: "Meet us at CloudSummit Live and learn to automate your releases - Booth 1645 — Learn more".

## §3 Navigation
Black bar: wordmark "KinetixOps Craft"; links "Platform", "Solutions", "Resources", "Developers", "Pricing"; "Sign in"; yellow-green button "Book a demo →". No dropdown, colour change or fade was captured on hover.

## §4 Hero
- H1 "Move at AI speed. Release on autopilot." (very large, very heavy, dark on white, one word blue).
- Sub-text "The runtime control layer for AI development, de-risking releases, and enabling systems that heal and optimize themselves."
- Email field "Email address" + button "Book a demo →"; small line "Available in beta".

## §5 Dashboard cards
A dense horizontal strip of small dark cards under the hero, clipped at both edges as observed: "sistant", "Summarization", "Emb...", "Toxicity 0.1 -6.0%", "Model Distribution last 7d Atlas 6.1 Terra 55% Brio Lark 5.1 29% Brio Wren 5.5 10%", "Financial Analyst Agent All variations", "Satisfaction 86.8% -2.8%", "Avg. Satisfaction 91x". Cards enter with widgetFadeSlideIn .7s cubic-bezier(.22,.61,.36,1) and a per-card delay; a "Group By" card holds a pill row that loops left in 22s linear.

## §6 Logo row
"Hirevale", "kuvo", "SIGNALE", "Tova", "VESQUE", "hivecomb.example", "DELTARO", "zeeTA". Auto-scrolls left continuously (0.5 px per frame, about 30 px/s at 60 fps), looped, never pauses on hover; logos are 107×32.

## §7 Control every change in production.
- H2 "Control every change in production."
- Numbered pills "01" to "05"; the active pill follows the scroll (01 → 03 → 05).
- "Ship AI-built code with confidence." / "Progressively release changes and roll back instantly based on real-time impact." / "Learn more".
- Widget "Rollout duration 5% for 6 hours 25% for 12 hours".

## §8 Control and govern AI agents in production.
"Control and govern AI agents in production." / "Automatically keep agents on track, mitigating bad behavior and steering responses in real time." / widget "Add judge Accuracy Evaluates factual correctness of AI res... Toxicity Detects harmful, offensive, or inapprop...".

## §9 Observe all your code in production.
"Observe all your code in production." / "Find and fix issues fast with AI insights and real-user context." / "Agent observability" / "Platform Overview Demo".

## §10 Unified runtime control for code and agents.
"Unified runtime control for code and agents." / "Release software on autopilot." / "Release Autopilot ships and manages releases, automatically fixing broken deploys and rolling back failed releases — across your entire pipeline." / "Explore Release Autopilot".

## §11 Built for developers (big yellow-green panel)
"KinetixOps Craft" / "Built for developers" / "Control your code in production." / "Get a demo" / "Free trial" / "CodeHelm" / "AgentHelm".

## §12 Newsletter
"Inboxes love KinetixOps Craft." / "Get the latest on controlling code and agents in production, with tips, insights, and updates you ca".

## §13 Footer (black, white text)
Columns "COMPANY", "WHY US", "SUPPORT"; "©2026 Kinetix Holdings Co.". Giant marquee "Ready to take control in prod?" with a star separator: first centred, then sliding left and clipped at both edges ("eady to take control in prod? * Rea"). 1.5 px per frame, gap 24px, continuous; sticky at top 45vh inside an 800px-tall block, shown only at min-width 1025px.

## §14 Pricing view (`#/pricing`)
- H1 "Pricing for every stage."
- "Developer" — "One platform for features, agents, observability, and experiments." — "Get started free" — "$0" "per mo, forever" — "No credit card required" — "Features include:" "Unlimited seats, no per-seat fees", "Unlimited flags with targeting", "Agent configs & LLM-as-judge evals", "Observability for apps & LLMs", "A/B tests & multi-armed bandits", badge "NEW" "Release Autopilot" — "Usage limits and rates".
- "Foundation" — "Ship features and agents to production. Scale both without hitting a ceiling." — "Pay as you go" — "Everything in Developer, plus:" "Flag & experiment approval requests", "Unlimited projects & environments", "Pay as you go past the free limits", "Discounted annual billing", "Cumulus/Nimbus Marketplace billing available".
- "Enterprise" — "Full platform controls and security for engineering teams at scale." — "Get custom pricing" / "Get Enterprise trial" — "Custom pricing" — "Everything in Foundation, plus:" "SCIM provisioning & IdP team sync", "Custom roles & unlimited audit history", "Required approvals, scheduling, & workflows", "Bulk targeting & code references", "CSM & premium support".
- "Compare all features" / "Expand all"; resource links "Check out the blog.", "Explore our docs.", "Watch on demand.", "Connect at events.".

## §8A Motion Table
| # | Trigger | Element | Effect | Status | Value |
|---|---|---|---|---|---|
| 1 | Time | Logo row | Leftmost logo changes Hirevale → kuvo → Tova within one load | Verified | 0.5 px/frame auto-scroll, loop, no pause (duration not recorded) |
| 2 | Time | Footer marquee | Text centred, then slides left and clips at both edges | Verified | 1.5 px/frame, loop, gap 24px (duration not recorded) |
| 3 | Scroll | Pills 01–05 | Active pill moves 01 → 03 → 05 | Verified | scroll listener + rAF; active when section top ≤ 90 + (index−1)×height + 2; click scrolls smoothly |
| 4 | Load / time | Dashboard cards | Cards appear shifted; not isolated from scrolling | Not verified | widgetFadeSlideIn .7s cubic-bezier(.22,.61,.36,1) + per-card delay; inner pill row 22s linear infinite |
| 5 | Hover | Nav links and hero button | No dropdown, colour change or fade captured | Not verified | general .3s transitions only |

Verified: 3. Not verified: 2. Plugin speeds are pixels per frame, not seconds.

## Responsive
Only desktop was observed. Below 1025px hide the footer marquee (as the source does); below 900px stack sections to one column, wrap the nav and let pricing cards stack.

## What Does Not Exist
Cookie banner, popup, modal, loader; the small round "CO" cookie-settings button bottom-left (not built); hover effects on nav; working email form or sign-in; a separate integrations marquee ("Plug into your workflow with 80+ integrations", terminal-only); content behind "Sign in"; any measured max width, side padding or corner radius.

## Build
One `index.html`, inline CSS and JS only, no external requests, generic font stacks. Hash routing between home and `#/pricing`. Marquees driven by requestAnimationFrame at the per-frame speeds above; scroll-spy pills with a passive scroll listener; prefers-reduced-motion stops both marquees and the card entrance.

## Verify
- Announcement, H1, pill copy, footer marquee and all three pricing plans read verbatim.
- Logo row and footer marquee move left continuously; pills switch 01 → 03 → 05 while scrolling.
- `#/pricing` shows Developer $0, Foundation, Enterprise and "Compare all features".
- No `<video>`, `<audio>`, iframes or http(s) resources.
