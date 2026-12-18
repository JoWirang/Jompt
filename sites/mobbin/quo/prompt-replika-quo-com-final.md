# BriefcaseOps East — AI business phone system homepage plus pricing page (1:1 Replica Prompt)

## Role
You are a front-end builder who recreates an observed web page exactly, as one static file, from the specification below.

## Goal
Build one self-contained `index.html` replicating the BriefcaseOps East homepage (briefcaseopseast.example; formerly CallNest) and, as a second view in the same file, its /pricing/ page, opened from the nav link "Pricing" and closed back to the homepage. All UI text is English and must be reproduced verbatim as quoted below. Observed live on 28 Nov 2026, desktop, homepage loaded twice (identical), scrolled down and back, hovered twice, second page visited. Text comes from screenshots only. No form was filled and no login was made. No cookie banner, pop-up or chat widget was visible.

## Rules
- Every quoted string verbatim. Truncated text ("40+ mins saved") stays truncated; never complete it.
- Colours in words: white background, black text, yellow-lime accent buttons and highlights, one black section for the customer story, bold dark sans-serif headings. Measured terminal tokens (reference): lime `#EDFC47` / `#E5F53D`, blue `#1A6EFF`, purple `#6439F5` / `#8361F7`, navy `#122142`, black `#000000` / `#0A0A0C`, warm background `#F7F5F2` / `#F3F1EE`, pale blue `#ECF6FF`.
- Typography: generic sans-serif stacks only (system-ui, -apple-system, "Segoe UI", Arial, sans-serif) for both headings and body. Display H1 4rem on desktop (3.5rem at the lower breakpoint).
- No external resources: no web fonts, images, video, iframes or scripts. Customer logos are built as text names only. The app mock-up and the videos ("See how it works (1:00)", "How to create a BriefcaseOps East account (2:16)") become labelled placeholders ("Video placeholder — …").
- Links and buttons with no in-file target get `data-dead` and do nothing. The announcement "X" is dead (does not close the bar).
- Header is sticky (position: sticky, top 0), not fixed.
- Build only the motion in §8A: the customer-logo marquee, 30s linear infinite. Do not build carousel slide changes. Respect `prefers-reduced-motion: reduce` (stop the marquee).
- Pricing numbers and "Save $…/year" labels were unreadable grey placeholder blocks: show grey blocks only, never quote a price.
- Do not tie pricing feature rows to a specific card; their placement was unreadable.

---

# Replica Specification

## §1 Identity
- Site: BriefcaseOps East (formerly CallNest); URL briefcaseopseast.example.
- Kind: AI business phone system (phone system, AI agent, AI receptionist). Language: English. No login or age gate.

## §2 Page order
Black announcement bar — navigation — hero — app mock-up — "BriefcaseOps East AI turns conversations into action" — customer-logo strip (marquee) — "Always say [yellow speech-bubble icon] with BriefcaseOps East" — "Businesses that grow with BriefcaseOps East" — "Money is on the line" — footer.

## §3 Announcement bar and navigation
- Black bar at the very top: "BriefcaseOps East Agent is here. Stop searching, start asking →" with "X" on the right.
- One-row nav: "BriefcaseOps East" / "Product" / "Solutions" / "Resources" / "Pricing" / "Log in" / "Talk to Sales" / button "Try for free".

## §4 Hero and app mock-up
- Full-width, centred large title: "The #1 phone system where people and AI work together".
- "4.7" with stars — "3,400+ reviews" — "Try for free" — "See how it works (1:00)" — "Available on iOS, Android, macOS, Windows, Web".
- Large app mock-up below: "Chats" / "Calls", contact "Mark Holden (410) 793-4326", call screen (placeholder panel with these labels).

## §5 AI section
"BriefcaseOps East AI turns conversations into action", cards in a grid: "AI agent answers every call" / "AI agent sells for you" / "AI agent books your appointments" / "Never lose a lead again" / "BriefcaseOps East Agent" / "Ask your AI anything".

## §6 Customer-logo strip
One row, logos cut off at the left and right edges, built as text names: "Basestack" / "Keller Wood Realty" / "1-800-HAUL-IT?" / "SeedRoster" / "Homecare Allies" / "Fieldstone Insurance" / "B&R" / "Shiftboard Care". Two identical sets for a seamless loop.

## §7 Phone features and integrations
- "Always say [yellow speech-bubble icon] with BriefcaseOps East" — the icon is a yellow CSS speech bubble between "say" and "with BriefcaseOps East".
- Feature cards: "Shared numbers" / "Phone menus" / "Call flows" / "Shared inbox".
- Integration panel "Connect BriefcaseOps East to your favorite apps": "Chatter" / "LeadHub" / "DealForce" / "Flowlink" / "Lexdesk" / "Email".

## §8 Customer story and final CTA
- Black section "Businesses that grow with BriefcaseOps East" with one story card "Rosa's story" and figures "375+" and "40+ mins saved" [truncated at the bottom edge in one screenshot]. Other card content unreadable — not built. Static, no slide change.
- White section "Money is on the line" with two cards side by side: black card "Try for free" — "Get 7 days of BriefcaseOps East free. No credit card required."; light card "Talk to Sales" — "Want to see BriefcaseOps East in action? Book a live demo with our team."

## §9 Footer
White, many columns:
- "Downloads": "Android" / "iOS" / "Mac" / "Windows".
- "Features": "AI receptionist" / "Answering service" / "Auto attendant" / "Call flow builder" / "Call routing" / "BriefcaseOps East MCP" / "BriefcaseOps East API" / "Nova AI agent" / "Call forwarding".
- "Resources": "Resource center" / "Trust Center" / "Customer stories" / "Webinars" / "Blog" / "Demo" / "Podcast" / "Press".
- "From the blog": "How to get a virtual phone number" / "How to get a second phone number" / "How to get a Canada phone number" / "The best NetVoice alternatives" / "How to get 2 phone numbers on 1 phone" / "Best SMS messaging services for small businesses" / "The best toll-free number service providers".
- "Audit SOC Certified" / "© 2026 BriefcaseOps East Technologies, Inc. All rights reserved."

## §10 Second view — /pricing/
- "Start your free trial" / "Try BriefcaseOps East risk-free for 7 days. Cancel anytime (we'll even remind you)." / "How to create a BriefcaseOps East account (2:16)" / toggle "Monthly" and "Yearly Pay less" (Yearly selected) / "All prices in USD" / "Applicable taxes and fees added at checkout".
- Three cards: "Starter" — "The essentials to get you and your team up and running"; "Business" — "For businesses looking for more call handling and automation features"; "Scale" — "Boost team efficiency with advanced automations and AI support". Price and "Save $…/year" shown as grey blocks.
- Feature rows seen on the page (not tied to cards): "One new or ported phone number (local or toll-free) per user" / "Calling and messaging to US and Canadian numbers*" / "Voicemail transcripts" / "AI call summaries and transcripts" / "Group calling" / "Custom ring orders" / "Call transfers" / "AI call tags" / "Dedicated onboarding support" / "Priority live chat and email support" / "Inbound phone support New".
- A control returns to the homepage.

## §11 Terminal inspection (reference only)
- Homepage HTTP 200, 242,712 bytes, 1.13 s. Two external CSS files (32,116 B base; 561,088 B site CSS, 1,764 rules) plus one inline style block with the marquee keyframes. A slider library was present with speed 500.
- Header: `position: sticky; top: 0; z-index: 999; background: #fff` — sticky confirmed, no transition.
- Breakpoints 479 / 767 / 991 / 1440 px. Radii .375rem, .625rem, .75rem, 999rem (pill). Text sizes 1rem, 1.125rem, .875rem, .75rem, .6875rem, 2rem, 2.5rem, 3rem, 4rem. Container max-width 1200px (large 1386px, xlarge 1752px).
- Marquee (mapped to §8A row 1): `@keyframes marqueeForwards { 0% { transform: translateX(0%) } 100% { transform: translateX(-100%) } }` with `animation: marqueeForwards 30s linear infinite` on both logo collections. A 20s rule at ≤991px belongs to the integrations panel, not the logo strip — do not use it.
- Terminal-only (not fills): story slider speed 500ms, autoplay off, loop on, centred slides; slider buttons `.3s`; dots `.1s`; story card shadow `.5s cubic-bezier(.19,1,.22,1)`; nav link hover `.3s`; buttons `.4s` / `.5s cubic-bezier(.19,1,.22,1)`; menu height `.5s`; lightbox spinner `.8s linear infinite`. No hero load/fade rule exists.

## §8A Motion Table
| # | Motion | Trigger | Status | Duration |
|---|---|---|---|---|
| 1 | Customer-logo strip scrolls horizontally (same logos at different positions between screenshots) | Runs on its own | VERIFIED | 30s, linear, infinite |
| 2 | Customer-story carousel: no change seen between screenshots | Runs on its own | NOT VERIFIED | not recorded |
| 3 | Header with announcement bar stays visible while scrolling (sticky, not motion) | Scroll | NOT VERIFIED | not recorded |
| 4 | Nav link "Pricing" gets a light grey pill background, no motion | Hover | NOT VERIFIED | not recorded |

Verified: 1. Not verified: 3. Hover on "Product" showed no dropdown or change.

## Responsive
Only desktop was checked; other sizes are not verified. Let grids and the CTA cards stack on narrow screens.
