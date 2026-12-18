# SignalOps East — Hiring Platform Landing Page (1:1 Replica Prompt)

## Role
You are a senior front-end developer who rebuilds warm, photo-led SaaS landing pages exactly as observed, without adding or "improving" anything.

## Goal
Build a 1:1 replica of the SignalOps East homepage (signalopseast.example), a fictional all-in-one applicant tracking and hiring platform. One self-contained `index.html`, inline CSS and JS, no external assets, no `<video>`.

## Rules
- Copy text verbatim; keep "4.6/5", "3,000+ hires per year", "120+ countries", "Trusted by 10,000+ companies".
- Palette: cream #F5F2EE, warm darks #3B332C / #5B5048 / #564D3E, grey #9B9992, pinks and plums #F3A8D1, #834069, #7A3859, #652745, #5A313A. "Book a demo" is black in the header, pink in the scrolled pill.
- One neutral grotesque sans; the footer repeats the hero line in giant type. Generic font stacks only.
- Photos (people at a table with a pink-glowing laptop, phone on a desk, story cards) are CSS gradients and shapes. Customer names are fictional.
- Do not invent card descriptions, story text or form fields. Pricing is quote-only: no prices.
- Respect `prefers-reduced-motion`.

---

# Replica Specification

## §1 Identity
SignalOps East — SaaS applicant tracking system; dashboard behind login. Light theme, footer language picker "English (US)".

## §2 Header
Wordmark "SignalOps East". Menu: "Product" (opens a large panel with Product / Resources / Company columns incl. "Applicant tracking system", "SignalOps East AI", "Career site", "What's new", "Pricing"; Escape closes), "Customers", "Pricing", "Resources", "About". Right: "Log in", black "Book a demo", "Try for free". On scroll the header shrinks into a floating pill: "Menu", logo, pink "Book a demo".

## §3 Hero
Full-bleed photo. Bottom left: "For hiring people." Bottom right: "SignalOps East is the all-in-one hiring platform that helps you attract, hire and retain the best people — with less effort." Buttons "Book a demo" and "Try for free".

## §4 Logo row
Brightwell Aid, Grillhouse Co, Ledgerline, Northstar Motors, Softpaw, Tonewerk, Maison Lavande, Oatfield, Vireon Health.

## §5 Features
"The right hire can change everything." — "Hiring is hard. SignalOps East makes it easy." Cards "Attract", "Hire", "Retain" with tablet/phone product mockups.

## §6 Stories
"Stories from our customers." Horizontal scroll carousel: Lantern Cars, Glimmerpark (with Play button), Transitly, Actuon, Rivelle Hotels, RiverDot, Hale & Mercer, Six Grills, Paysure, Synthek, McAllister, Willow Care, Commons Living.

## §7 Stats, testimonial, security, about, CTA
Stats "4.6/5" (rating, PeerGrid badge), "3,000+ hires per year", "120+ countries". Testimonial "SignalOps East gives us the structure, efficiency and candidate experience we need to hire at scale." — "Head of Talent, global retailer"; the phrase "us the structure, efficiency" is highlighted pink. "Held to the highest security and privacy standards." (phone photo). "We're on a mission to help companies hire the best people." CTA "Ready to hire better?" with "Book a demo" / "Try for free".

## §7B Footer (pink)
Giant "For hiring people." Columns Product (Applicant tracking system, SignalOps East AI, Employer branding, Career site, Onboarding, Automation, Features, Integrations, Pricing), Customers, Resources (About us, Content hub, Help center, Partnerships, API documentation), Company (Careers, Customers, Contact, Book a demo), Legal. "English (US)". "© 2025 SignalOps East AB".

## §7C Pricing page (summary)
"Let us give you a quote." — "Schedule a call to get your custom quote." Card "Get a quote" (form fields not recorded), "Book a demo", "Trusted by 10,000+ companies".

## §8A Motion Table
| # | Motion | Trigger | Behaviour | Status |
|---|---|---|---|---|
| 1 | Header to floating pill | scroll | Full header collapses to pill with Menu / logo / pink Book a demo | Verified |
| 2 | Product mega panel | click / Escape | Opens and closes | Verified |
| 3 | Stories carousel | horizontal scroll | Cards scroll sideways | Verified |
| 4 | Play on story | click | Opens customer video in source; here a visual state only | Not verified |
| 5 | Scroll reveal | scroll | Not captured | Not observed |

## Responsive
Desktop observed. Under 900px hide the menu behind "Menu", stack hero copy, features and footer columns.

## What Does Not Exist
No public prices, no loader, no cookie banner, no video tag, no invented story text or form fields, no dark toggle.

## Build
One `index.html`; JS for the scroll pill, the Product panel with Escape, and the story carousel.

## Verify
- Pill header appears on scroll; Escape closes the Product panel.
- Figures exact; footer is pink with giant "For hiring people."
- No external requests.
