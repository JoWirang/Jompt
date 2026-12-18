# VantageGrid Plus — SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds product marketing sites exactly — copy, numbers, colours, layout and behaviour — without inventing or "improving" anything.

## Goal
Rebuild the VantageGrid Plus homepage (vantagegridplus.example), a production-visibility product that detects and triages app issues for engineers, product managers and designers. One self-contained `index.html` with inline CSS and JS; product panels, kanban and code diff drawn as static HTML/CSS mockups; logos as text wordmarks; no external assets.

## Rules
- Copy verbatim. Truncated copy stays truncated with its ellipsis — never complete it.
- Keep British spelling "behaviour" in the hero subhead (the feature body says "behavior" — keep both as recorded).
- Do not change numbers or dates: "1,521", "#120", "NOV 12, 2026".
- Detect/Triage/Resolve are tabs, not an accordion or carousel; their switching was not verified, so the panel stays on "Detect".
- The Inbox kanban and code diff are static mockups — no drag and drop, no editor.
- The statement "VantageGrid Plus finds issues in your app…" sits after "Trusted and funded by", not in the hero.
- Headline is bold serif with the word "that" in italic serif.
- Add nothing: no pricing, forms, popups, cookie banner, newsletter, language switch, theme toggle, preloader.

---

# Replica Specification

## §1 Identity
VantageGrid Plus — SaaS landing page, multi-page (home, role pages, Changelog, Resources/Company/Legal). Login and Get started lead to a gated app that is not built.

## §2 Palette & Type
White `#FFFFFF`; text `#111111`; secondary grey `#6B7280`; hero band gradient peach-pink `#FBE3D8` → lavender `#E4D9F8` → pale blue `#D8E9FA`; dark product panels `#0B1220`–`#111827`; diff green `#D9F2DF`, diff red `#FADCD9`; issue dots blue, green, orange; hairlines `#E5E7EB`. Three families (generic stacks): bold display serif (headline, logo word), clean sans (body, small-caps labels, menus), monospace (code, keyboard hints).

## §3 Header
"Skip to content" link first. Left: diamond-grid logo + "VantageGrid Plus" in serif. Centre: "Product", "Resources", "Company" dropdown buttons and "Contact". Right: "Login" with key hint "L"; pill "Get started" with key hint "G". Product dropdown: "For Engineers", "For Designers", "For Product Managers", "For Customer Support".

## §4 Hero
Pastel gradient band. Headline "Ship software that never breaks". Subhead "VantageGrid Plus empowers engineers, product managers and designers with real-time understanding of previous user behaviour and code context." Tabs "Detect", "Triage", "Resolve" over a dark product panel.

## §5 Trusted and funded by + Statement
Wordmarks in order: Earthforge Ventures, Z Accelerator, Northhost, Bay Compute, Deepwell, Folders, Oracleo, DF, HB (they drift left in a continuous marquee). Statement: "VantageGrid Plus finds issues in your app, understands what's happening, and owns resolution from first signal to fix."

## §6 Feature blocks
(a) "Learn about issues before your customers do" — "VantageGrid Plus continuously monitors your app and notices when behavior or outcomes change, before errors escalate or users report issues." Kanban columns "UNDER INVESTIGATION 2" and "ACTIVE 3" with cards: "#87 Users unable to export billing invoices — High, 1,521, Reasoning" / "#120 Broken password reset link — High, 2,122" / "#65 Payments falling for users in Brazil — Low, 340, Reasoning" / "#108 Onboarding emails not being delivered — Medium, 870" / "#95 Search results showing wrong products — Low, 109". Links: Full-stack understanding, User Tracking, Logging & Alerting, Session Replays, Predictive Analysis, Release Tracking.
(b) "Understand what's going wrong" — "VantageGrid Plus goes beyond logs, metrics, and traces. It finds the root cause and explains what's broken," Code mockup `buildResetLink` with a red and green diff line. Links: Zero-touch triage, Prioritization, User Impact, Team Routing, Root Cause Analysis.
(c) "Fix problems with confidence" — "VantageGrid Plus turns insight into action by suggesting fixes, linking them to your codebase, and tracking" (truncated). Quote by Corin Haldane, CTO, Deepwell: "Every hour spent chasing bugs is time away from building features that users actually want. VantageGrid Plus gives your team" (truncated). Links: Built for speed & teams of any size, Multiplayer Collaboration, SAML/OIDC SSO, Offline-first Architecture, SCIM Provisioning, Custom Roles & Permissions, Domain Whitelisting.

## §7 Security, Latest, CTA, Footer
- "Secure by design. Safe by default." + "Learn more". Badges "SOC 2 Type II — Completed" and "GDPR — Completed".
- "The Latest": "NOV 12, 2026 Make VantageGrid Plus your own — Every agent on the platform is continuously optimized to get faster, more accurate and cheaper with…" / "NOV 6, 2026 Desktop App — VantageGrid Plus is now available as a desktop app for DeskOS and PaneOS, with native notifications for new…" / "OCT 26, 2026 Command Menu — Press Cmd+K anywhere in VantageGrid Plus to find problems, jump to any page and run actions for the page yo…" + "See all releases".
- Closing CTA "Ship software that never breaks" + "Get started".
- "Ask about VantageGrid Plus on": AskBot, Assistant B, Querybot, Twinbot, Graspbot.
- Footer columns: Product (Engineers, Designers, Product Managers, Customer Support); Resources (Documentation, Security, Changelog, Blog, Download, Guides); Company (Request a demo, About, Careers, Chirper, Linkline, Chatdeck); Legal (Compliance, Terms of Service, Support Policy, Privacy Policy, Cookie Policy, Service Level Agreement, Data Processing Agreement).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Logo marquee | auto | Strip drifts left, about three logos per 5 s | Verified |
| 2 | Product dropdown | hover | White card opens under "Product" | Verified |
| 3 | Load | auto | No preloader; hero visible immediately | Verified |
| 4 | Quote blur reveal | scroll | Last line blur-to-sharp | Not confirmed |
| 5 | Section reveal | scroll | Sections appear on scroll; timing unknown | Not observed |
| 6 | Tabs | click | Switching not verified — keep Detect active | Not observed |
| 7 | L / G key hints | key | Function not verified | Not observed |

## Responsive
Viewport not recorded. Fallback: container ~1200px, features stack and nav collapses to logo + Get started under 860px.

## What Does Not Exist
No forms on the homepage, no popups/modals/cookie banner, no pricing, no video/audio/maps/3D, no language or theme toggle, no pagination. Role pages, Resources/Company dropdown contents and link URLs were not recorded.

## Build
Single `index.html` in the order: skip link → header → hero → logos → statement → features a/b/c → security → The Latest → closing CTA → Ask about → footer. Product dropdown on hover/focus, CSS marquee, reveal on scroll, `prefers-reduced-motion` disables motion.

## Verify
Compare side by side. Report No. | Section | Source | Replica | Fix | Priority (Critical/High/Medium/Low), from architecture/type down to small details.
