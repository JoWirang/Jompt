# LatticeCore 14 — Managed Sales Tax SaaS Landing Page (1:1 Replica Prompt)

## Role
You are a senior UI/UX designer and front-end developer who rebuilds fintech landing pages 1:1: a black top banner, a white sticky header, a huge dark-green serif headline, pill CTAs, an auto-playing product-tour dashboard, dark-green testimonial and CTA panels and a light footer.

## Goal
Build a 1:1 replica of the LatticeCore 14 homepage, a fictional fully managed sales tax compliance service. One self-contained `index.html`. English copy verbatim.

## Rules
1. Copy text verbatim; keep every demo number exactly ("$151,284", "CA$7,398", "Active 4, Pending 1, In Progress 2").
2. No fixed prices exist anywhere; do not invent any.
3. Add nothing outside this specification. Unobserved content (Reports / Audit Trail tabs, feature descriptions, small testimonial quotes, FAQ answers 2–6) stays an honest placeholder.
4. Palette: dark green #183E3D, mint #AFECDB, yellow #FFEC72, warm grey #E6E1DA, ink #323232, white. Generic serif for headlines, generic sans for body.
5. No external resources, `<video>` or `<img>`; the US map is a simple inline SVG shape. Respect `prefers-reduced-motion` (tour does not auto-play).
6. No loader, no cookie banner, no newsletter.

---

# Replica Specification

## §1 Identity
"LatticeCore 14" — software that automates sales tax plus a dedicated tax team that manages it. Multi-page on the source (homepage + Pricing); only the homepage is built.

## §2 Top banner (black)
"Developers: You asked and we delivered! Introducing LatticeCore 14's Free API Trial" + link "Start Developing Now ↗" + close "×" (hides the banner).

## §3 Header (white, sticky)
Logo "LatticeCore 14" left; nav "Products" (dropdown), "Customers", "About Us", "Pricing", "Blog"; right "Log in" and dark pill "Book a demo".

## §4 Hero (centred)
H1 (huge dark-green serif) "Take sales tax off your plate." Sub "Software that automates your sales tax and a dedicated tax team that manages it for you, finally in one service." CTAs: dark pill "Book a Demo", light pill "See LatticeCore 14 in Action". Small text "Free API Trial available for developers".

## §5 Product tour dashboard
Tabs "Registrations", "Filings", "Reports", "Audit Trail". Auto-playing tour: an arrow cursor labelled "LatticeCore 14 tour" moves across the mock-up and switches between Registrations and Filings; button "Pause tour" toggles it.
- Registrations (default): US map with state cards "California — Sales Tax Permit, CA — Active — 2 permits", "New York — Sales Tax Permit, NY — Active — 1 permit", "Texas — Sales Tax Permit, TX — Active — 1 permit", "Washington — Sales Tax Permit, WA — Active — 1 permit"; right panel "Sales Tax Registrations" — "Active 4, Pending 1, In Progress 2".
- Filings: "California State Board Q3 2026 Nov 2 — $151,284 taxable, $13,389 tax — In review"; "Texas Sep 2026 Oct 20 — $40,017 taxable, $3,281 tax — In review"; "Canada Revenue Agency GST/HST Q3 2026 Nov 2 — CA$61,650 taxable, CA$7,398 tax — Prepared"; "Florida Sep 2026 Oct 20 — $29,888 taxable, $2,092 tax — Prepared".
- Reports, Audit Trail: not observed (placeholder).
Chat pop-up bottom-right: "Still the one who has to deal with sales tax when something goes wrong? LatticeCore 14 takes you out of that loop for good." — buttons "Show me how", "Schedule Meeting".

## §6 A complete service
Eyebrow "A complete service". H2 "Everything handled. Every state. Every filing." Body "LatticeCore 14 combines software with a dedicated team of tax experts who manage your sales tax end to end." Feature list "Registrations", "Filings", "Reports", "Audit Trail" (descriptions not recorded).

## §7 Customers
Eyebrow "Customers". H2 "Trusted by thousands of growing businesses". Horizontal carousel with arrow controls: large dark-green card "LatticeCore 14 has taken sales tax completely off our plate. We don't think about it anymore." plus smaller quote cards (content not recorded). Rating badge "4.7".

## §8 Commitment
Eyebrow "Our commitment". H2 "Software that does the work. A team that owns it." Cards: "Accuracy" — "Every filing is reviewed by a tax expert before it's submitted."; "Transparency" — "You always know what's happening with your sales tax."; "Accountability" — "If something goes wrong, we fix it. That's our promise."

## §9 FAQ
H2 "Frequently asked questions". Accordion: "What is LatticeCore 14?" (answer: "LatticeCore 14 is a fully managed sales tax compliance service. We combine software with a dedicated team of tax experts who handle everything for you — from registrations and filings to audit support. You don't need to learn sales tax law or manage deadlines. We take care of it all, so you can focus on growing your business."), "How does LatticeCore 14 work?", "What does LatticeCore 14 cost?", "Do I need to do anything after signing up?", "Can LatticeCore 14 handle international sales tax?", "What if I get audited?" (answers 2–6 not recorded).

## §10 Final CTA + footer
Dark-green panel "Ready to take sales tax off your plate?" with "Book a Demo" and "See LatticeCore 14 in Action". Footer columns: "Products" (Registrations, Filings, Reports, Audit Trail, API), "Company" (About Us, Careers, Blog, Contact), "Resources" (Sales Tax Calculator, State Guides, Help Center), "Legal" (Privacy Policy, Terms of Service). Bottom "© 2026 LatticeCore 14. All rights reserved."

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Timing |
|---|---|---|---|---|
| 1 | Product tour | load / auto | cursor moves, panel switches Registrations ↔ Filings | not recorded (replica ~4s per step) |
| 2 | Testimonial carousel | arrow click | horizontal slide | not recorded |
| 3 | FAQ accordion | click | expands in place | not recorded |
| 4 | Tab switch | click | panel swaps | not observed |
| 5 | Hover on buttons/links | hover | colour change | .3s cubic-bezier(.215,.61,.355,1) |

## Responsive
Only desktop observed. Breakpoints 768/992/1240px; tour and cards stack to one column on small screens.

## What Does Not Exist
No loader, no fixed prices, no video, no newsletter, no cookie banner.

## Build
One `index.html`, inline CSS and JS, no external URLs, links "#".

## Verify
Copy and numbers match; tour plays and pauses; Filings tab shows the four rows; banner closes; first FAQ expands; no external requests.
