# RelayFlow Prime — AI documentation SaaS landing page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds sites exactly as observed, without adding, changing or "improving" anything.

## Goal
Build a 1:1 replica of the RelayFlow Prime homepage (relayflowprime.example), a fictional AI product that keeps product documentation up to date. One self-contained `index.html`, inline CSS and JS. Pricing and Blog pages exist but only the homepage is built here.

## Rules
- Copy text verbatim; where section copy was not recorded, keep short neutral placeholders.
- All-blue palette (royal blue to deep navy) with a small yellow accent (the "NEW" pill, the arrow chip on "Book a Demo", small 3D blocks). Pill buttons. Generic sans-serif stack only.
- The isometric 3D block stack under the hero is built with CSS transforms or inline SVG.
- Real third-party product names are replaced by fictional ones.
- No `<video>`, no external assets. Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
RelayFlow Prime. Published palette: #2E58B3, #436ECB, #76A2DE, #678DE5, #8CC1F8, #4E7BB9, #A0C3E6, #89A6C6, #3455C3, #001157. Yellow accent estimated (~#F5D547).

## §2 Header
Logo. Product (→ #product), Customers, Pricing, Docs. Right: "Log In" (blue pill), "Book a Demo" (white pill, yellow arrow chip).

## §3 Hero
Vertical dark-to-light blue gradient, faint "+" grid, vertical hairlines. Yellow pill "NEW": "RelayFlow Prime wrote its own docs. Read them". Headline "Finally, documentation your users can trust." Buttons "Book a Demo" + "Log In". Below: isometric stack of blue blocks with floating labels "Support ticket: Exports over 10k rows fail" and "Missing article: Export limits".

## §4 Trusted by
Fictional wordmarks: Atomly, OpsHarbor, Planloft, Changewell.

## §5 Ships faster
"Your product ships 4x faster" / "But your docs don't keep up". Four feature cards.

## §6 Case study
"+900% KB updates", "~70% AI support resolution".

## §7 Publish and integrations
Publish from a WYSIWYG editor, MCP, or Git. Integrations: Chatwave, Tickra, Lineal, Codehub, Helpdeskr, Salesloom, help center.

## §8 Testimonials carousel
Six stories; arrow keys and Previous / Next.

## §9 Built around how your team works
Product UI mockup: Inbox tabs Open 12 / Assigned 3 / Resolved 1 / Archived 1; ticket rows PL-963, PL-002, PL-1020 with priority chips.

## §10 Features, onboarding, security
Git-native, Customize-the-agent, MCP. Onboarding 01 Migrate / 02 Connect. Security badges SOC 2, GDPR.

## §11 FAQ
Accordion, first item expanded.

## §12 CTA and footer
Big type: "Every release leaves a gap in your docs. RelayFlow Prime fills it." Block "Ask AI about RelayFlow Prime" with generic assistant chips. Links: Home, Pricing, Integrations, Customer stories, Blog, Changelog, Book a demo; Security, FAQs; Legal — Privacy, Terms, Cookie, Trust Center.

## Pricing reference (snapshot 22 Nov 2026)
"Build docs that everyone trusts". Monthly/Yearly (Yearly = 2 months free). "Unlimited team members on every plan. No per-seat pricing." "Free for 30 days with every integration. No card to start." Starter $150/mo billed $1,800 yearly; Pro $500/mo billed $6,000 yearly; Enterprise Custom.

## §8A Motion Table
| # | Motion | Trigger | Behaviour |
|---|---|---|---|
| 1 | 3D block stack float | auto | Blocks bob gently, labels drift |
| 2 | Section reveal | scroll | Fade-up |
| 3 | Testimonial carousel | click/keys | Slides one story |
| 4 | Inbox tabs | click | Highlight moves, rows filter |
| 5 | FAQ accordion | click | Opens/closes |
| 6 | Button hover | hover | Arrow chip nudges |
Durations not measured.

## Responsive
Desktop observed. Under 900px stack all grids; the 3D stack scales down.

## What Does Not Exist
No video, audio, map or embeds, no theme toggle, no language switcher, no forms, popups, cookie banner or newsletter, no prices on the homepage, no pagination or filters. The logged-in app is not built.

## Build
One `index.html`, sections in order, inline CSS/JS.

## Verify
Check the gradient hero, NEW pill text, block stack labels, inbox counts and ticket IDs, FAQ default state and footer big type.
