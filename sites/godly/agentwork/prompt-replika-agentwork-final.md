# BriefcaseOps Two — Company Brain SaaS (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds clean SaaS landing pages exactly, copying every line verbatim and animating only what was observed.

## Goal
Build a 1:1 replica of the BriefcaseOps Two homepage — a fictional "company brain" that connects a team's tools into one shared, searchable memory — plus its Pricing view, as ONE self-contained `index.html` (inline CSS and JS, no external assets). Tab title: "Company Brain: Everything Your Company Knows | BriefcaseOps Two". Language: English.

## Rules
1. Copy text verbatim; do not invent FAQ answers, logos or a testimonial surname.
2. Generic font stacks only. Colours are described in words below.
3. Implement only verified motion: hero blur-to-sharp fade-in, sticky bar appearing on scroll, section headings fading in, the MCP tile cycling its highlight. Durations were not recorded (except FAQ accordion 200ms ease-out from CSS); use neutral values.
4. No cookie banner, no popup, no prices on the homepage.
5. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
- Brand "BriefcaseOps Two" with a three-lobed mark (briefcaseopstwo.example). SaaS company-brain platform.
- Palette: white page, near-black text, grey sub-copy, large dark rounded search panel, pale grey section panels, one orange-bordered tile ("MCP — now live"), black pill buttons, small pale-grey pill labels, rounded corners everywhere.

## §2 Header
Logo left; "Solutions" (dropdown, contents not observed), "Pricing", "Blog", "Trust", "Log in". On scroll a sticky bar adds "Create account" and "Book a demo".

## §3 Hero
- Huge black heading "Company Brain: Everything Your Company Knows".
- "Your company has a brain. It just doesn't remember anything. BriefcaseOps Two connects everything your team already uses and turns it into one shared memory — so anyone can get an answer in seconds, with the source."
- Buttons "Create account", "Book a demo".
- Dark rounded panel titled "Search": prompt "Which client contracts are up for renewal in Q2?" and answer "Three client contracts are up for renewal in Q2:".
- Small text "Your knowledge, always connected"; a pale static concentric-circle graphic behind.

## §4 Trusted by teams at
Image-only logo row (neutral CSS marks, no names).

## §5 Why BriefcaseOps Two
"Your company's brain, finally online" — "BriefcaseOps Two connects the tools you already use — Chatter, Cloud Drive, Notepad, DealHub and 70+ more — into one shared memory. No extra work. No new habits."
Cards: "Search less, know more" / "Work happens in Chatter" / "From anywhere" with their lines.

## §6 MCP tile
"MCP — now live" (orange border) — "Plug your AI tools into your company brain" — "MCP" / "Model Context Protocol" / "BriefcaseOps Two's MCP server lets your AI tools — Quill, Caret, ChatBox and more — search your company brain directly. No extra setup. Connect once and every agent in your stack can find the answer."

## §7 Trust and integrations
- "AI answers that are wrong are worse than no answer" / "Your AI is only as good as the knowledge it can reach" + paragraph.
- "Your tools, finally speaking the same language" + paragraph about 70+ tools + a dense grid of tool names (fictional).
- "SOC 2 Type II" — "BriefcaseOps Two is SOC 2 Type II certified, GDPR compliant and EU-hosted." + paragraph; buttons "Read our security practices", "Open the Trust Center".

## §8 How it works, testimonial, CTA, FAQ
- "How BriefcaseOps Two works" / "Three steps to a smarter team": "01 Connect", "02 Ask", "03 Trust" with their lines.
- "It’s like onboarding a new hire who instantly knows everything." — "Jonas" / "Head of Engineering".
- "Get started in minutes" / "Try it free for 7 days" / "Connect your tools and start asking questions today." + both buttons.
- FAQ (closed): "What is a company brain?", "How does BriefcaseOps Two connect to my tools?", "Is my data used to train AI models?", "Which tools does BriefcaseOps Two integrate with?", "Can I try BriefcaseOps Two for free?", "What happens after the trial ends?".

## §9 Footer
"Briefcase Labs ApS" / "CVR: 00000000" / "Harbortown, Denmark"; columns Guides (What is a company brain?, AI knowledge bases, Gleaner alternatives), Solutions (Consulting, Agencies, Accounting, Software), Product (Sign up, Log in, Pricing, Changelog, Templates), Company (Blog, Press kit, Trust Center, Terms & conditions, Privacy policy); "© 2026 BriefcaseOps Two"; "Made in Harbortown, Denmark"; X, LinkedIn. Round black chat button bottom right.

## §10 Pricing view
"Pricing" — "Start with a 7-day free trial, then $15 per seat per month. Custom plans for organizations with advanced needs."
- Pro "$15/seat/mo" — "For teams ready to run on their own" — 7-day free trial, Unlimited chats, Unlimited integrations, 1GB storage/seat — "Get started".
- Enterprise "Custom pricing" — "For larger organizations with advanced requirements" — Concierge onboarding, Unlimited storage, Dedicated support, Service Level Agreement, Self-hosting — "Book a call".

## §8A Motion Table
| No. | Element | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Hero text + search panel blur-to-sharp | Load | Verified | not recorded |
| 2 | Sticky bar with CTA buttons | Scroll | Verified | not recorded |
| 3 | Section headings fade in | Scroll | Verified | not recorded |
| 4 | MCP tile highlight cycle | Load | Verified | not recorded |
| 5 | Nav "Pricing" opens Pricing | Click | Verified | — |
| 6 | Concentric graphic, dropdown, chat button, footer links | — | Not observed | — |
| 7 | FAQ accordion | Click | Not observed | 200ms ease-out (CSS) |

## Responsive
Desktop observed only. Build: cards and footer columns stack under 800px.

## What Does Not Exist
No cookie banner, no popup, no homepage prices, no FAQ answers, no logo names in the trust row.

## Build
One `index.html`; JS for the tool grid, reveal, sticky state, MCP cycle and the home/pricing view switch.

## Verify
Verbatim copy, Pricing view reachable, only the listed motions, no external requests.
