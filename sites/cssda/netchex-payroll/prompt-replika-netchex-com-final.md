# PulseGrid Works — Payroll & HR SaaS Product Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who builds polished B2B SaaS product pages: a warm gradient hero, alternating feature rows, proof strips, testimonials and a dense multi-column footer.

## Goal
Build a 1:1 replica of the PulseGrid Works payroll product page, a fictional payroll, tax and HR software company. One self-contained `index.html` (inline CSS and JS, no external assets, no `<video>`). Copy text verbatim. A second view "Pricing" (top only) lives in the same file.

## Rules
- Colours: primary blue `#2563EB`, dark blue `#1E3A8A`, text `#111827` / `#374151` / `#6B7280`, borders `#E5E7EB` / `#D1D5DB`, coral `#F87171`, lavender panel `#EEF2FF`. Hero is a coral-red to peach gradient; the H1 key words use `linear-gradient(86.55deg, #FEF9C3 15.53%, #F87171 89.81%)` text.
- Type: one rounded, plain sans stack ("Segoe UI", Roboto, Arial, sans-serif). H1 700, `clamp(2.55rem, 4.5vw, 4.25rem)`, line-height 1.125em. Generic stacks only.
- Radius: pills 9999px, cards 10–16px, large panels 32px. Container max-width 1230px.
- Transitions 120–200ms `cubic-bezier(0.4, 0, 0.2, 1)`; "Products" turns blue on hover.
- The cookie box on the source is NOT built. Text covered by it stays truncated ("You…", "Server | Scheduled 20…"). FAQ shows questions only.
- Illustrations (app mock, woman holding a card) are CSS placeholders. Logo strip is static.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
Brand "PulseGrid Works", English, no login or age gate. Product: payroll and tax software.

## §2 Header
Top bar: "Call Sales: (000) 555-0142", "Pricing", "Customer Support", "Login", "Contact". Main nav: logo "PulseGrid Works", "Products", "Who We Serve", "Why PulseGrid Works", "Partners", "Resources", "Mesh Teammates", button "Request Demo".

## §3 Hero
Two columns on the coral-to-peach gradient. Eyebrow "Payroll"; H1 "Payroll and Tax Software" (gradient words "Tax Software"); "Pay your team accurately, automate tax filing, and save up to 16 hours every week."; "From calculating taxes to direct deposits and real-time reporting, PulseGrid Works automates payroll from start to finish. You…"; link "Log in to PulseGrid Works →". Right: app mock with "Payment History", employee cards "Miller, Sara" / "Server | Scheduled 20…" / "Missing" / "Scheduled later" and "Smith, Rashad" / "Bartender" / "In at 3:58 pm", "Earnings $2,884.62", "2,031.22", "3/25 - 08/18/25", and a donut chart.

## §4 Logo Strip
"7,500+ organizations trust PulseGrid Works" with logos "OCEANIX", "JM Test Labs", "Bayou Health Access", "Ridgeview Health", "Taco Harbor", "Money Hill Co.".

## §5 Industries and Speed
"Paying Your Hourly and Salaried Teams Just Got Easier" / "PulseGrid Works is purpose-built for industries like yours." Then "Pay Them Right—Right On Time" / "Payroll Done in Minutes, Not Hours" with bullets "Automates tax calculations and filings", "Eliminates manual processes", "Delivers faster, more accurate payroll runs" and "With PulseGrid Works, you'll gain back hours every month, so you can focus on growing your business."

## §6 Visibility and Control
"Unparalleled Visibility" / "See readiness across all companies at a glance with countdown timers and progress bars." / "Complete Control" with a panel "Missing Punches" ("Notify Employee", "Notify Approver(s)", "Use scheduled time", "Go to Timecard") and two separate progress cards "66% Ready" and "90% Ready".

## §7 Complex Payroll and CTA Band
"Handle Complex Payroll with Ease" / "Every Way to Pay. One Powerful Platform". Band: "Want to see payroll and tax filing run for your team?" / "Tell us about your setup and we will show you how it works."

## §8 Features and Integrations
"Explore Payroll and Tax Features": "Expense Management", "Earned Wage Access", "Built-In Garnishment Management", "Employee Financial Wellness". "Works with the tools you already use": "DealDesk & PulseGrid Works", "ClubFlow Automation", "Harborline Retirement & PulseGrid Works", "HireRight Pro & PulseGrid Works", "Vestway & PulseGrid Works", "LedgerBooks & PulseGrid Works", "Taxwise & PulseGrid Works", "Block & Co. Tax & PulseGrid Works".

## §9 Testimonials
"Payroll Customer Testimonials". Card 1: "Dexon Streamlines Payroll & Benefits with PulseGrid Works", "15 min" "to run weekly payroll, down from 3–4 hours", "4 → 1" "four systems replaced by one platform". Card 2: "From Handling Payroll Internally to Letting Go of the Stress" — "Carla Simmons", "VP & Personnel Director, Maple Bank & Trust Co."; "Kalen Moreau", "Founder and CEO, Laughing Fox Bakery".

## §10 FAQ, Final CTA, Recognition
"Payroll FAQs" (questions only): "What is payroll software?", "What features does PulseGrid Works payroll include?", "How is PulseGrid Works different from other payroll providers?", "Can PulseGrid Works handle payroll taxes?", "Is it secure?", "Can I run payroll from anywhere?", "How long does the setup take?", "How do employees access their info?". CTA "Ready to save up to 16 hours every week?" / "We make payroll simple, accurate, and actually enjoyable." / "Talk to a Payroll Specialist". "RECOGNIZED BY CUSTOMERS AND REVIEWERS": "4.9/ 5", "4.5/ 5", "9/ 10", "4.7/ 5".

## §11 Footer
"100 Example Service Rd #2", "Harbourton, ST 00000", "SALES AND SUPPORT", "(000) 555-0142", "Contact Us". "SOLUTIONS": Payroll, Time & Attendance, Benefits, Recruit, Onboarding, Performance, Learning, Engagement, FlexPay, Scheduling, Reporting & Insights, Mesh, View all solutions. "INDUSTRIES": Automotive Dealerships, Food & Drink / QSRs, Hospitality, Healthcare, Manufacturing, Wellness & Fitness, Education, Route Owners, Pest Control, Lawn Care & Landscaping, Pool Service, View all industries. "SWITCHING FROM": Rival A, Rival B, Rival C, Rival D, Rival E, Rival F, Compare PulseGrid Works. "CUSTOMERS": Client Login, Customer Support, Payroll FAQs, Security. "COMPANY": About Us, Careers, Partners, Sponsorships. "RESOURCES": Blog, Customer Stories, Guides & Templates, Webinars & Events, Integrations. Bottom: "© 2026 PulseGrid Works. All Rights Reserved.", "NMLS 0000000", "Complaints", "Trust Center", "Privacy Policy", "Conditions of Use", "Agreements and Terms".

## §12 Pricing View (top only)
"Pricing Packages" / "Unlimited Payroll & Taxes. Support Built In." with cards "Core", "All-In", "Flex" (no prices observed).

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Duration / easing |
|---|---|---|---|---|
| 1 | Hero illustration / donut | — | Static in every capture | — |
| 2 | Logo strip | — | Static, logos cropped at edges | — |
| 3 | Nav hover | Hover | "Products" turns blue | 120ms cubic-bezier(0.4,0,0.2,1) |
| 4 | Progress cards | — | Two different cards, static values | — |
| 5 | Section reveal | Scroll | Not captured mid-transition; subtle fade | 200ms (not verified) |

## Responsive
Breakpoints 640 / 768 / 992 / 1230px; columns stack under 768px; footer becomes two columns.

## What Does Not Exist
No built cookie box, no FAQ answers, no prices, no video, no live chat widget.

## Build
One `index.html`; JS toggles the Pricing view and adds the reveal class on scroll.

## Verify
- H1 "Payroll and Tax Software" with gradient words; truncated hero sentence kept.
- "66% Ready" and "90% Ready" are two separate cards; ratings exact.
- No external requests or media tags.
