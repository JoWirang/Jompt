# Henrik Solberg Works — Personal portfolio, product designer & independent maker (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer. You rebuild existing pages faithfully; you do not redesign them.

## Goal
Rebuild the Henrik Solberg Works homepage (henriksolbergworks.example): a narrow, centred, single-column portfolio on warm white, with a fixed top-right nav, round portrait, career sections, a six-row Approach accordion and a floating layer of "visitor cursor" pins.

## Rules
- Copy verbatim; keep the truncated Lynxpay description truncated.
- "Work" is an in-page anchor (#work), not a separate page.
- Replace the portrait with a round labelled placeholder; no video.
- No loader, cookie banner or popup; add no sections.
- Colours and type follow the measured tokens below; use generic font stacks.

---

# Replica Specification

## §1 Identity
Henrik Solberg Works — "Henrik Solberg Works | Product Designer & Maker" — henriksolbergworks.example. English.
Tokens (light): ink #111111, ink-2 #2D2D2D, ink-3 #636464, ink-4 #8F9090, accent #056C5C, paper #F8F6F2, surface #ECEAE6, surface-2 #D4E1DC, border rgba(0,0,0,.1). Dark: ink #E9E6E0, paper #1D1C1A, surface #2A2927, accent #5AAB9C.
Type: grotesque sans; sizes 11/13/15/17/19/24px, hero 52px weight 600 line-height 1.05 letter-spacing -0.03em (36px on mobile). Radius 4/6/8px, 50% for avatar. Ease 120ms cubic-bezier(0.1,0.7,0.1,1).

## §2 Nav and hero
Fixed nav top-right (top 24px, right 24px): "Home", "About", "Work", moon icon (theme toggle).
Round portrait. H1 "Product Designer & Independent Maker". "I'm Henrik Solberg Works. I design software with the kind of care that comes from building and shipping real products myself." Buttons "Ask about me" (black) and "Email me".

## §3 Background and testimonial
"Background" — "I started in R&D, prototyping across social networks, touch interfaces, and smartphone operating systems, all emerging fields at the time. Since then I've designed for complex B2B domains: video infrastructure, knowledge management, legal contracts, global payroll compliance, and enterprise agentic AI. Each one meant getting fluent in a new domain quickly and designing for people whose work depends on getting it right."
Pale grey testimonial card (italic, draggable with tilt up to 10°): "Henrik Solberg Works has a very strong product mindset. He was an integral part of helping us ship two products, and hit the ground running on his first day." — "Mara Lindqvist — Head of Product, Lynxpay".

## §4 Recognition and Ventures
"Recognition" — "Work I shipped on my own started to get noticed. Artboard Inc funded it through multiple Fund for Makers grants and featured my plugins at their keynotes. Wordsmith brought me in to consult on embedding their product into designer workflows. Framekit invited me into the early access program for Slides plugins and featured the work in their launch to millions of users."
"Ventures" — "I run my own portfolio of products I design, build, and ship myself. In recent years mostly plugins for Framekit, Artboard Express, and Canvasly. Three platforms, three different APIs, three different review processes. I know what each one requires to get built, approved, and used at scale." Chips "12+ plugins", "300k+ users", "1k+ paying customers".

## §5 Work (#work)
Each entry with a small coloured company mark:
- "Lexa — Contract Management & Agentic Legal AI" / "Senior Product Designer (Contract)" / "Unified the design language across a fragmented multi-platform product. Built design systems for web and plugins. Designed AI-driven features for a CLM platform and an agentic legal AI product."
- "Lynxpay — Global Payroll & Compliance" / "Senior Product Designer (Full-time)" / "Designed flows for a payroll platform covering compliance, contracts, and benefits. Through multiple PM transitions, owned design quality"
- "K7 — Legal Contract Drafting & Collaboration" / "Senior Product Designer (Full-time)" / "Researched and designed how teams collaborate on contracts: version control, branching, change requests, and approvals. Heavy on problem definition and documentation before anything was built."
"Download my full CV as a PDF, or as Markdown for pasting into AI chats."

## §6 Approach accordion
"Approach". Row "01 I start with why" open: "Before building, I define the problem. Why this feature, who it serves, and what success looks like come first. I read support tickets, watch user sessions, and talk to customers until the problem is clear enough to own." Closed rows: "02 I think in systems", "03 I obsess over craft", "04 I ship with the team", "05 I write things down", "06 I use AI with care". Opens on click (200ms grid-rows).

## §7 Contact, Writing, Footer
"If this sounds like your team, let's talk. I'm based in Riverholm (CET) and open to remote product design work, full-time or contract. My email is hello@henriksolbergworks.example."
"Writing" — "Building Design Pal" — "I started Design Pal out of curiosity. I wanted to see what AI could do, and I assumed other designers would be interested. That's not who ended up using it."
Footer: "Home", "Worknet", "Email", "Privacy"; "Based in Riverholm, the Northlands".

## §8A Motion Table
| # | Trigger | Element | Motion | Status | Duration |
|---|---|---|---|---|---|
| 1 | auto | visitor cursor pins | appear after a pause, drift across the page with labels like "Port Alden, XA • 2d ago", "Millbrook, XB • 1d ago", "Saint-Corvin, XC • 4d ago", "Riverholm, NL • 23h ago" | verified | 600ms fade, 500ms start hold, replay at 0.5×, 3500ms end hold, 4 pins staggered 2200ms; desktop ≥681px only |
| 2 | hover | buttons | no visible change | not observed | 120ms |
| 3 | hover | work title | underline colour change, instant | not observed | — |
| 4 | click | Approach row | expands | measured | 200ms |
| 5 | scroll | nav | fixed | — | — |
| 6 | load | loader | none | confirmed absent | — |
Reduced motion: no cursor pins, no accordion transition.

## Responsive
Breakpoint 680px: hero 36px, column full width with 20px margins, pins disabled.

## What Does Not Exist
No loader, cookie banner, popup, separate Work page, video playback or "Back to top" text.

## Build
One self-contained HTML file with inline CSS/JS, generic font stacks, CSS/SVG only.

## Verify
Compare section by section; log No. | Section | Reference | Replica | Fix | Priority.
