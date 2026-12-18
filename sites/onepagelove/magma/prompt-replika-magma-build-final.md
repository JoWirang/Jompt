# BeaconStack Studio — AI Services Agency Site (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds dark, editorial agency landing pages 1:1, with elegant serif headings, orange italic accents and quiet motion.

## Goal
Rebuild BeaconStack Studio (https://beaconstackstudio.example), an AI services agency ("Expert-trained AI Agents", proprietary AI infrastructures), as one self-contained `index.html`. English copy verbatim. The contact form section (#contact) stands in for a second page.

## Rules
1. Copy text verbatim, including cut-offs ("performan…") and the two recorded word-band lists.
2. Add nothing: no prices, no cookie banner, no login, no extra pages.
3. Colours (measured in CSS): near-black / dark navy ground (#000, #1f1d1e), off-white text (#fff), one accent — warm orange-yellow #ebb945 — for italic words, "Soon" and the lava imagery; a red trace gradient (#ff5050) on hairlines. Only one filled button: the dark "Submit your project".
4. Typography: elegant serif display with italic accents; light plain sans body. Use generic font stacks only.
5. Thin vertical hairlines run down the page.
6. The lava hero photo and all imagery are CSS-gradient placeholders. The form is static and sends nothing.
7. Durations were not recorded: use stand-ins (intro overlay 1.5s, reveal 0.6s, carousel 0.5s, marquee 30s linear loop) and disable them under `prefers-reduced-motion`.
8. Do not build the "Contact us" hover underline (not observed) and do not invent the "Product Design" paragraph.

---

# Replica Specification

## §1 Identity
BeaconStack Studio — turns operational know-how into proprietary AI infrastructure. H1 "Own your BeaconStack Studio". No prices anywhere.

## §2 Intro
On load only "BeaconStack Studio®" is shown centred on dark for a few seconds, then the hero fades in.

## §3 Header
"BeaconStack Studio®" | "Contact us" (→ #contact) | "AI Agents" / "Soon" (orange).

## §4 Hero (full screen, dark volcanic rock with glowing orange lava)
Badge "✨ Expert-trained AI Agents Coming Soon!" | H1 "Own your BeaconStack Studio" (very large, two lines) | "Transforming Operational Know-How into Proprietary AI Infrastructures through Automation, Custom Engineering, Expert-Trained AI Agents & Team Adoption" | "Here's How we can help →" | "Scroll to dig ↓".

## §5 Built on Convictions
"Built on Convictions" ("Convictions" italic) | "Increase your speed-to-market and eliminate manual debt by transforming business know-how into proprietary AI systems" | "Explore our services →".

## §6 Principles
"Own your BeaconStack Studio" | "Companies invest in rented software, while the ultimate valuation asset is expertise, processes and decision logic built over time, transformed into proprietary systems."
- "Liberate Individuals" — "Manual debt stalls teams. Eliminating manual friction allows people to focus on creativity, judgement and high-value work while AI handles operational overhead."
- "Encode Know-How" — "Software and AI models will evolve. Your company's unique operating way and business model must be encoded into executable workflows that can run and adapt."
- "Uncap Growth" — "Operational friction limits growth far more than market demand. Eliminating manual overload scales your revenue without proportional cost increases."

## §7 Moving word band
Two rows looping horizontally: "Logic — Know-How — Expertise — Business Logic" and "Automation — AI Agents — Engineering" (both recorded lists merged).

## §8 Tailored AI Systems
"Tailored AI Systems" — "Strategy, Workflow Automation & Change Management" — "Encode your know-how →"
- "01" "Audit & Blueprint" — "We map how your business actually works — the undocumented rules, decision logic and know-how that run your operations. We identify where manual debt kills your margins and design the architecture that encodes it."
- "02" "Custom Engineering" — "We build the right solution for your context — AI agents, automated workflows, custom backend systems, dashboards or full custom platforms. We choose the right tool for your business, not the fashionable one."
- "03" "Change management" — "New systems meet resistance. We manage the change — working with your teams to embed new workflows into their daily habits so adoption sticks and value compounds."

## §9 Reshaping Every Strata
"Reshaping" / "Every Strata" (orange italic) | "BeaconStack Studio dissolves silos and restores flow across your entire organization." | "Learn more about our expertise →" | carousel "1 / 4", "Previous slide" / "Next slide". Cards: "Core Expertise" — "Scale the specialized know-how of your senior practitioners into an institutional, accessible asset."; "Revenue Operations" — "Empower your team to focus on architecting complex deals and high-value relationships."; "Knowledge Systems" — "Unified organizational knowledge powering every team, workflow and AI agent."; "Professional Services" — "Scalable AI agents and workflows built around your expertise, methodologies and delivery processes."; "Product Design" (title only); "Operational Excellence" — "AI powered internal processes and operating model that improve execution, coordination and performan…".

## §10 Robust Stack & Security
"Robust Stack & Security" — "Technology architected to scale BeaconStack Studio with sovereignty, resilience, and control." Features: "Custom AI Infrastructure", "Intelligent Workflow Orchestration", "Human-in-the-Loop Validation", "Sovereign & GDPR/AI Act Compliant". Stack diagram labels: "Orchestration Layer" — "pipeline · auth · sequencer · event_bus · monitoring"; "integrations/" "Connect (sources)" "Data & Integrations" / "Normalize (context)" "Enrich & Route"; "Human review" "HITL"; "BeaconStack Studio/" "core.reason (context+yours)" "AI Layer" / "context.retrieve()" / "agent.execute()"; "infrastructure/" "app.respond()" "Endpoints & delivery" / "store.query(sovereign=True)" "Private · never shared" / "vault.protect(gdpr=True)" "Encrypted · GDPR compliant".

## §11 Secure your sovereignty + Contact (#contact)
"Secure your sovereignty." / "Let's architect your BeaconStack Studio" ("your BeaconStack Studio" orange italic) | "Driven by a powerful energy that redraws market landscapes, BeaconStack Studio is a discrete team. We operate beneath the surface and focus on building and execution."
Form: "First Name*", "Last Name*", "Email*", "Company*", "How can we help?", "Horizon": "Immediate Shift (< 1 month)", "Next Quarter (1 - 3 months)", "Strategic Roadmap (6+ months)"; "By clicking submit, I agree to the processing of personal data.*"; "Submit your project".

## §12 Footer
Huge faint "Own your BeaconStack Studio" | "BeaconStack Studio°" | "© 2026 Copyright. All Rights Reserved." | "Legal Notice" "Cookie Policy" "Privacy Policy" | "En" "Fr" | LinkedIn icon (inert).

## §8A Motion Table
| # | Motion | Trigger | Status |
|---|---|---|---|
| 1 | Intro: centred name, then hero fade | load | verified, duration not recorded |
| 2 | Scroll reveal of headings and cards | scroll | verified, duration not recorded |
| 3 | Word band marquee (JS-driven, speed factor 60, not seconds) | auto | verified, duration not recorded |
| 4 | "Contact us" hover underline | hover | not observed |
| 5 | Expertise carousel slide, "1 / 4" → "3 / 4" | click | verified, duration not recorded |

## Responsive
Only desktop 1919×998 observed. Breakpoints in CSS: 479px, 767px, 991px. Stack to one column under 800px.

## What Does Not Exist
Prices, cookie banner, login, separate services/expertise pages, Product Design paragraph.

## Build
One `index.html`, inline CSS/JS, carousel with counter, CSS marquee, IntersectionObserver reveal, static form with `preventDefault`.

## Verify
Counter cycles "1 / 4" … "4 / 4"; only orange accent; form sends nothing; no external requests.
